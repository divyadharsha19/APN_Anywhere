const express = require('express');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Create order from cart
router.post('/create', auth, async (req, res) => {
  try {
    const { shippingAddress, paymentMethod = 'COD' } = req.body;

    // Get user's cart
    const cart = await Cart.findOne({ user: req.user.id })
      .populate('items.product');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Validate stock and calculate totals
    let subtotal = 0;
    const orderItems = [];

    for (const item of cart.items) {
      const product = item.product;
      
      if (!product.isAvailable) {
        return res.status(400).json({ 
          message: `${product.name} is not available` 
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          message: `Insufficient stock for ${product.name}` 
        });
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
        total: itemTotal
      });

      // Update product stock
      await Product.findByIdAndUpdate(product._id, {
        $inc: { stock: -item.quantity }
      });
    }

    // Calculate order totals
    const shipping = subtotal > 500 ? 0 : 50; // Free shipping above ₹500
    const tax = subtotal * 0.05; // 5% tax
    const total = subtotal + shipping + tax;

    // Create order
    const order = new Order({
      user: req.user.id,
      items: orderItems,
      shippingAddress,
      orderTotal: {
        subtotal,
        shipping,
        tax,
        total
      },
      paymentMethod,
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
      statusHistory: [{
        status: 'Pending',
        timestamp: new Date(),
        note: 'Order placed successfully'
      }]
    });

    await order.save();

    // Clear cart
    cart.items = [];
    cart.totalItems = 0;
    cart.totalAmount = 0;
    await cart.save();

    // Update user's last purchases for reminders
    const user = await User.findById(req.user.id);
    for (const item of orderItems) {
      const existingPurchaseIndex = user.lastPurchases.findIndex(
        p => p.productId.toString() === item.product.toString()
      );

      const estimatedFinishDate = new Date();
      estimatedFinishDate.setDate(estimatedFinishDate.getDate() + (item.quantity * 30)); // Estimate 30 days per kg

      if (existingPurchaseIndex > -1) {
        user.lastPurchases[existingPurchaseIndex] = {
          productId: item.product,
          quantity: item.quantity,
          purchaseDate: new Date(),
          estimatedFinishDate
        };
      } else {
        user.lastPurchases.push({
          productId: item.product,
          quantity: item.quantity,
          purchaseDate: new Date(),
          estimatedFinishDate
        });
      }
    }
    await user.save();

    const populatedOrder = await Order.findById(order._id)
      .populate('items.product', 'name images')
      .populate('user', 'name email phone');

    res.status(201).json({ 
      order: populatedOrder, 
      message: 'Order placed successfully' 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's orders
router.get('/my-orders', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const orders = await Order.find({ user: req.user.id })
      .populate('items.product', 'name images')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Order.countDocuments({ user: req.user.id });

    res.json({
      orders,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / limit),
        totalOrders: total
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single order
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findOne({ 
      _id: req.params.id, 
      user: req.user.id 
    })
    .populate('items.product', 'name images')
    .populate('user', 'name email phone');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ order });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel order
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const order = await Order.findOne({ 
      _id: req.params.id, 
      user: req.user.id 
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (['Packed', 'Out for delivery', 'Delivered'].includes(order.status)) {
      return res.status(400).json({ 
        message: 'Cannot cancel order at this stage' 
      });
    }

    // Restore product stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity }
      });
    }

    order.status = 'Cancelled';
    order.statusHistory.push({
      status: 'Cancelled',
      timestamp: new Date(),
      note: 'Order cancelled by customer'
    });

    await order.save();

    res.json({ order, message: 'Order cancelled successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Repeat order
router.post('/:id/repeat', auth, async (req, res) => {
  try {
    const originalOrder = await Order.findOne({ 
      _id: req.params.id, 
      user: req.user.id 
    }).populate('items.product');

    if (!originalOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Add items to cart
    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    for (const item of originalOrder.items) {
      const product = item.product;
      
      if (product.isAvailable && product.stock >= item.quantity) {
        const existingItemIndex = cart.items.findIndex(
          cartItem => cartItem.product.toString() === product._id.toString()
        );

        if (existingItemIndex > -1) {
          cart.items[existingItemIndex].quantity += item.quantity;
        } else {
          cart.items.push({
            product: product._id,
            quantity: item.quantity
          });
        }
      }
    }

    await cart.save();

    res.json({ message: 'Items added to cart successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


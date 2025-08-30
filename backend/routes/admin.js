const express = require('express');
const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');
const Notification = require('../models/Notification');
const { adminAuth } = require('../middleware/auth');

const router = express.Router();

// Dashboard overview
router.get('/dashboard', adminAuth, async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'customer' });
    const lowStockProducts = await Product.countDocuments({
      $expr: { $lte: ['$stock', '$lowStockThreshold'] }
    });

    // Recent orders
    const recentOrders = await Order.find()
      .populate('user', 'name email')
      .populate('items.product', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    // Best selling products
    const bestSellers = await Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.product',
          totalSold: { $sum: '$items.quantity' },
          revenue: { $sum: '$items.total' }
        }
      },
      { $sort: { totalSold: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'products',
          localField: '_id',
          foreignField: '_id',
          as: 'product'
        }
      },
      { $unwind: '$product' }
    ]);

    // Monthly revenue
    const monthlyRevenue = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: new Date(Date.now() - 12 * 30 * 24 * 60 * 60 * 1000) }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          revenue: { $sum: '$orderTotal.total' },
          orders: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.json({
      stats: {
        totalProducts,
        totalOrders,
        totalUsers,
        lowStockProducts
      },
      recentOrders,
      bestSellers,
      monthlyRevenue
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all orders for admin
router.get('/orders', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const skip = (page - 1) * limit;

    const filter = {};
    if (status && status !== 'all') {
      filter.status = status;
    }

    const orders = await Order.find(filter)
      .populate('user', 'name email phone')
      .populate('items.product', 'name images')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Order.countDocuments(filter);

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

// Update order status
router.put('/orders/:id/status', adminAuth, async (req, res) => {
  try {
    const { status, note } = req.body;
    
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = status;
    order.statusHistory.push({
      status,
      timestamp: new Date(),
      note: note || `Status updated to ${status}`
    });

    if (status === 'Delivered') {
      order.actualDelivery = new Date();
    }

    await order.save();

    // Create notification for user
    const notification = new Notification({
      user: order.user,
      type: 'order_update',
      title: 'Order Status Updated',
      message: `Your order #${order.orderNumber} is now ${status}`,
      data: { orderId: order._id }
    });
    await notification.save();

    res.json({ order, message: 'Order status updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all products for admin
router.get('/products', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20, category, lowStock } = req.query;
    const skip = (page - 1) * limit;

    const filter = {};
    if (category && category !== 'all') {
      filter.category = category;
    }
    if (lowStock === 'true') {
      filter.$expr = { $lte: ['$stock', '$lowStockThreshold'] };
    }

    const products = await Product.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Product.countDocuments(filter);

    res.json({
      products,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / limit),
        totalProducts: total
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add new product
router.post('/products', adminAuth, async (req, res) => {
  try {
    const productData = req.body;
    
    const product = new Product(productData);
    await product.save();

    res.status(201).json({ product, message: 'Product added successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update product
router.put('/products/:id', adminAuth, async (req, res) => {
  try {
    const productData = req.body;
    
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      productData,
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ product, message: 'Product updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update product price and create price alerts
router.put('/products/:id/price', adminAuth, async (req, res) => {
  try {
    const { price } = req.body;
    
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const oldPrice = product.price;
    
    // Update market rate history
    product.marketRate = {
      current: price,
      previous: oldPrice,
      lastUpdated: new Date()
    };
    product.price = price;
    
    await product.save();

    // Create price alert notifications
    const users = await User.find({
      'priceAlerts.productId': product._id
    });

    for (const user of users) {
      const alert = user.priceAlerts.find(
        alert => alert.productId.toString() === product._id.toString()
      );

      let shouldNotify = false;
      let alertMessage = '';

      if (alert.alertType === 'increase' && price > oldPrice) {
        shouldNotify = true;
        alertMessage = `Price increased from ₹${oldPrice} to ₹${price}`;
      } else if (alert.alertType === 'decrease' && price < oldPrice) {
        shouldNotify = true;
        alertMessage = `Price decreased from ₹${oldPrice} to ₹${price}`;
      } else if (alert.alertType === 'both' && price !== oldPrice) {
        shouldNotify = true;
        alertMessage = price > oldPrice 
          ? `Price increased from ₹${oldPrice} to ₹${price}`
          : `Price decreased from ₹${oldPrice} to ₹${price}`;
      }

      if (shouldNotify) {
        const notification = new Notification({
          user: user._id,
          type: 'price_alert',
          title: `Price Alert: ${product.name}`,
          message: alertMessage,
          data: {
            productId: product._id,
            priceChange: { oldPrice, newPrice: price }
          }
        });
        await notification.save();
      }
    }

    res.json({ product, message: 'Price updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete product
router.delete('/products/:id', adminAuth, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all users
router.get('/users', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const users = await User.find({ role: 'customer' })
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await User.countDocuments({ role: 'customer' });

    res.json({
      users,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / limit),
        totalUsers: total
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


const express = require('express');
const Notification = require('../models/Notification');
const User = require('../models/User');
const Product = require('../models/Product');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get user notifications
router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 20, unreadOnly = false } = req.query;
    const skip = (page - 1) * limit;

    const filter = { user: req.user.id, isActive: true };
    if (unreadOnly === 'true') {
      filter.isRead = false;
    }

    const notifications = await Notification.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Notification.countDocuments(filter);
    const unreadCount = await Notification.countDocuments({
      user: req.user.id,
      isRead: false,
      isActive: true
    });

    res.json({
      notifications,
      unreadCount,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / limit),
        totalNotifications: total
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Mark notification as read
router.put('/:id/read', auth, async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { isRead: true },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    res.json({ notification, message: 'Notification marked as read' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Mark all notifications as read
router.put('/mark-all-read', auth, async (req, res) => {
  try {
    await Notification.updateMany(
      { user: req.user.id, isRead: false },
      { isRead: true }
    );

    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add price alert
router.post('/price-alert', auth, async (req, res) => {
  try {
    const { productId, alertType = 'both', threshold } = req.body;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const user = await User.findById(req.user.id);
    
    // Check if alert already exists
    const existingAlertIndex = user.priceAlerts.findIndex(
      alert => alert.productId.toString() === productId
    );

    const alertData = { productId, alertType, threshold };

    if (existingAlertIndex > -1) {
      user.priceAlerts[existingAlertIndex] = alertData;
    } else {
      user.priceAlerts.push(alertData);
    }

    await user.save();

    res.json({ message: 'Price alert added successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove price alert
router.delete('/price-alert/:productId', auth, async (req, res) => {
  try {
    const { productId } = req.params;

    const user = await User.findById(req.user.id);
    user.priceAlerts = user.priceAlerts.filter(
      alert => alert.productId.toString() !== productId
    );

    await user.save();

    res.json({ message: 'Price alert removed successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's price alerts
router.get('/price-alerts', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('priceAlerts.productId', 'name price images');

    res.json({ priceAlerts: user.priceAlerts });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Check for reminders (called by cron job or manually)
router.post('/check-reminders', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('lastPurchases.productId', 'name price images');

    const today = new Date();
    const reminders = [];

    for (const purchase of user.lastPurchases) {
      if (purchase.estimatedFinishDate <= today) {
        const product = purchase.productId;
        
        // Create reminder notification
        const notification = new Notification({
          user: req.user.id,
          type: 'reminder',
          title: 'Time to Restock!',
          message: `Your ${product.name} is about to finish. Buy again at ₹${product.price}/${product.unit}.`,
          data: { productId: product._id }
        });

        await notification.save();
        reminders.push(notification);

        // Update estimated finish date to avoid duplicate reminders
        purchase.estimatedFinishDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
      }
    }

    await user.save();

    res.json({ 
      message: `${reminders.length} reminders created`,
      reminders 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


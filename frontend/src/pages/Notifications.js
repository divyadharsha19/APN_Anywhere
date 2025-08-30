import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Bell, Plus, Trash2, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { 
  fetchNotifications, 
  fetchPriceAlerts, 
  addPriceAlert, 
  removePriceAlert,
  markAsRead,
  markAllAsRead 
} from '../store/slices/notificationSlice';
import { fetchProducts } from '../store/slices/productSlice';
import toast from 'react-hot-toast';

const Notifications = () => {
  const [activeTab, setActiveTab] = useState('notifications');
  const [showAddAlert, setShowAddAlert] = useState(false);
  const [alertForm, setAlertForm] = useState({
    productId: '',
    alertType: 'both',
    threshold: ''
  });

  const dispatch = useDispatch();
  const { 
    notifications, 
    priceAlerts, 
    unreadCount, 
    pagination, 
    isLoading 
  } = useSelector((state) => state.notifications);
  const { products } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchNotifications());
    dispatch(fetchPriceAlerts());
    dispatch(fetchProducts({ limit: 100 })); // Get all products for alert dropdown
  }, [dispatch]);

  const handleMarkAsRead = async (notificationId) => {
    try {
      await dispatch(markAsRead(notificationId)).unwrap();
    } catch (error) {
      toast.error('Failed to mark as read');
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await dispatch(markAllAsRead()).unwrap();
      toast.success('All notifications marked as read');
    } catch (error) {
      toast.error('Failed to mark all as read');
    }
  };

  const handleAddPriceAlert = async (e) => {
    e.preventDefault();
    
    if (!alertForm.productId) {
      toast.error('Please select a product');
      return;
    }

    try {
      await dispatch(addPriceAlert(alertForm)).unwrap();
      toast.success('Price alert added successfully');
      setShowAddAlert(false);
      setAlertForm({ productId: '', alertType: 'both', threshold: '' });
      dispatch(fetchPriceAlerts());
    } catch (error) {
      toast.error(error || 'Failed to add price alert');
    }
  };

  const handleRemovePriceAlert = async (productId) => {
    if (window.confirm('Are you sure you want to remove this price alert?')) {
      try {
        await dispatch(removePriceAlert(productId)).unwrap();
        toast.success('Price alert removed');
        dispatch(fetchPriceAlerts());
      } catch (error) {
        toast.error('Failed to remove price alert');
      }
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'price_alert':
        return <TrendingUp className="h-5 w-5 text-blue-500" />;
      case 'reminder':
        return <AlertCircle className="h-5 w-5 text-orange-500" />;
      case 'order_update':
        return <Bell className="h-5 w-5 text-green-500" />;
      default:
        return <Bell className="h-5 w-5 text-gray-500" />;
    }
  };

  const formatNotificationTime = (timestamp) => {
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffInHours = (now - notificationTime) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`;
    } else {
      return notificationTime.toLocaleDateString('en-IN');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Notifications & Alerts</h1>
        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Mark all as read ({unreadCount})
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('notifications')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'notifications'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Notifications
            {unreadCount > 0 && (
              <span className="ml-2 bg-red-500 text-white text-xs rounded-full px-2 py-1">
                {unreadCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('price-alerts')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'price-alerts'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Price Alerts ({priceAlerts.length})
          </button>
        </nav>
      </div>

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div>
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, index) => (
                <div key={index} className="card p-4 animate-pulse">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : notifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="h-24 w-24 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
              <p className="text-gray-600">
                You'll see price alerts, order updates, and reminders here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div
                  key={notification._id}
                  className={`card p-4 cursor-pointer transition-colors ${
                    !notification.isRead ? 'bg-blue-50 border-blue-200' : ''
                  }`}
                  onClick={() => !notification.isRead && handleMarkAsRead(notification._id)}
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className={`font-medium ${
                            !notification.isRead ? 'text-gray-900' : 'text-gray-700'
                          }`}>
                            {notification.title}
                          </h3>
                          <p className={`text-sm ${
                            !notification.isRead ? 'text-gray-700' : 'text-gray-600'
                          }`}>
                            {notification.message}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">
                            {formatNotificationTime(notification.createdAt)}
                          </span>
                          {!notification.isRead && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                        </div>
                      </div>
                      
                      {/* Price change details */}
                      {notification.type === 'price_alert' && notification.data?.priceChange && (
                        <div className="mt-2 flex items-center gap-2 text-sm">
                          <span className="text-gray-600">
                            ₹{notification.data.priceChange.oldPrice}
                          </span>
                          {notification.data.priceChange.newPrice > notification.data.priceChange.oldPrice ? (
                            <TrendingUp className="h-4 w-4 text-red-500" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-green-500" />
                          )}
                          <span className={`font-medium ${
                            notification.data.priceChange.newPrice > notification.data.priceChange.oldPrice
                              ? 'text-red-600'
                              : 'text-green-600'
                          }`}>
                            ₹{notification.data.priceChange.newPrice}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Price Alerts Tab */}
      {activeTab === 'price-alerts' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">
              Get notified when product prices change according to your preferences.
            </p>
            <button
              onClick={() => setShowAddAlert(true)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Price Alert
            </button>
          </div>

          {/* Add Price Alert Modal */}
          {showAddAlert && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Add Price Alert</h3>
                
                <form onSubmit={handleAddPriceAlert} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Product
                    </label>
                    <select
                      value={alertForm.productId}
                      onChange={(e) => setAlertForm({ ...alertForm, productId: e.target.value })}
                      className="input-field"
                      required
                    >
                      <option value="">Select a product</option>
                      {products.map((product) => (
                        <option key={product._id} value={product._id}>
                          {product.name} - ₹{product.price}/{product.unit}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Alert Type
                    </label>
                    <select
                      value={alertForm.alertType}
                      onChange={(e) => setAlertForm({ ...alertForm, alertType: e.target.value })}
                      className="input-field"
                    >
                      <option value="both">Price Increase or Decrease</option>
                      <option value="increase">Price Increase Only</option>
                      <option value="decrease">Price Decrease Only</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Threshold (Optional)
                    </label>
                    <input
                      type="number"
                      placeholder="Alert when price changes by this amount"
                      value={alertForm.threshold}
                      onChange={(e) => setAlertForm({ ...alertForm, threshold: e.target.value })}
                      className="input-field"
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowAddAlert(false)}
                      className="flex-1 btn-outline"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 btn-primary"
                    >
                      Add Alert
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Price Alerts List */}
          {priceAlerts.length === 0 ? (
            <div className="text-center py-12">
              <AlertCircle className="h-24 w-24 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No price alerts</h3>
              <p className="text-gray-600 mb-4">
                Set up price alerts to get notified when your favorite products' prices change.
              </p>
              <button
                onClick={() => setShowAddAlert(true)}
                className="btn-primary"
              >
                Add Your First Alert
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {priceAlerts.map((alert) => (
                <div key={alert.productId._id} className="card p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">
                        {alert.productId.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Current price: ₹{alert.productId.price}/{alert.productId.unit}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRemovePriceAlert(alert.productId._id)}
                      className="text-red-600 hover:text-red-700 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <span className={`badge ${
                      alert.alertType === 'increase' ? 'badge-error' :
                      alert.alertType === 'decrease' ? 'badge-success' : 'badge-info'
                    }`}>
                      {alert.alertType === 'increase' ? 'Price Increase' :
                       alert.alertType === 'decrease' ? 'Price Decrease' : 'Any Change'}
                    </span>
                    {alert.threshold && (
                      <span className="text-gray-600">
                        Threshold: ₹{alert.threshold}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Notifications;


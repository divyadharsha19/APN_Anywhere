import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Package, Truck, MapPin, Phone, User, CreditCard, Clock } from 'lucide-react';
import { fetchOrder, cancelOrder, repeatOrder } from '../store/slices/orderSlice';
import toast from 'react-hot-toast';

const OrderDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentOrder: order, isLoading } = useSelector((state) => state.orders);

  useEffect(() => {
    if (id) {
      dispatch(fetchOrder(id));
    }
  }, [dispatch, id]);

  const handleCancelOrder = async () => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await dispatch(cancelOrder(order._id)).unwrap();
        toast.success('Order cancelled successfully');
      } catch (error) {
        toast.error(error || 'Failed to cancel order');
      }
    }
  };

  const handleRepeatOrder = async () => {
    try {
      await dispatch(repeatOrder(order._id)).unwrap();
      toast.success('Items added to cart successfully!');
      navigate('/cart');
    } catch (error) {
      toast.error(error || 'Failed to repeat order');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'Confirmed':
        return 'text-blue-600 bg-blue-100';
      case 'Packed':
        return 'text-purple-600 bg-purple-100';
      case 'Out for delivery':
        return 'text-orange-600 bg-orange-100';
      case 'Delivered':
        return 'text-green-600 bg-green-100';
      case 'Cancelled':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const canCancelOrder = (status) => {
    return ['Pending', 'Confirmed'].includes(status);
  };

  const getProgressPercentage = (status) => {
    switch (status) {
      case 'Pending':
        return 20;
      case 'Confirmed':
        return 40;
      case 'Packed':
        return 60;
      case 'Out for delivery':
        return 80;
      case 'Delivered':
        return 100;
      case 'Cancelled':
        return 0;
      default:
        return 0;
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 rounded w-1/4 mb-8"></div>
          <div className="space-y-6">
            <div className="h-32 bg-gray-300 rounded"></div>
            <div className="h-48 bg-gray-300 rounded"></div>
            <div className="h-32 bg-gray-300 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <Package className="h-24 w-24 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Order not found</h2>
          <p className="text-gray-600 mb-8">
            The order you're looking for doesn't exist or you don't have permission to view it.
          </p>
          <Link to="/orders" className="btn-primary">
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate('/orders')}
          className="p-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Order #{order.orderNumber}
          </h1>
          <p className="text-gray-600">
            Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
      </div>

      {/* Order Status */}
      <div className="card p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
              {order.status}
            </span>
            {order.status !== 'Cancelled' && (
              <span className="text-sm text-gray-600">
                {order.status === 'Delivered' ? 'Delivered' : 'Estimated delivery'}: {' '}
                {order.status === 'Delivered' && order.actualDelivery
                  ? new Date(order.actualDelivery).toLocaleDateString('en-IN')
                  : order.estimatedDelivery
                  ? new Date(order.estimatedDelivery).toLocaleDateString('en-IN')
                  : '3-5 business days'
                }
              </span>
            )}
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={handleRepeatOrder}
              className="btn-outline"
            >
              Repeat Order
            </button>
            
            {canCancelOrder(order.status) && (
              <button
                onClick={handleCancelOrder}
                className="text-red-600 hover:text-red-700 font-medium px-4 py-2 border border-red-300 rounded-lg hover:bg-red-50"
              >
                Cancel Order
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        {order.status !== 'Cancelled' && (
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Order Confirmed</span>
              <span>Packed</span>
              <span>Out for Delivery</span>
              <span>Delivered</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${getProgressPercentage(order.status)}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Status History */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Order Timeline</h3>
          <div className="space-y-3">
            {order.statusHistory?.map((history, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-medium text-gray-900">{history.status}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(history.timestamp).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                  {history.note && (
                    <p className="text-sm text-gray-600 mt-1">{history.note}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Order Items */}
        <div className="card p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Items Ordered</h2>
          <div className="space-y-4">
            {order.items.map((item) => (
              <div key={item.product._id} className="flex gap-4 pb-4 border-b border-gray-200 last:border-b-0">
                <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                  {item.product.images?.[0]?.url && (
                    <img
                      src={item.product.images[0].url}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">
                    <Link
                      to={`/products/${item.product._id}`}
                      className="hover:text-primary-600"
                    >
                      {item.product.name}
                    </Link>
                  </h3>
                  <p className="text-sm text-gray-600">
                    ₹{item.price} × {item.quantity}
                  </p>
                  <p className="font-medium text-gray-900">
                    ₹{item.total.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary & Details */}
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="card p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>₹{order.orderTotal.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span>
                  {order.orderTotal.shipping === 0 ? 'Free' : `₹${order.orderTotal.shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span>₹{order.orderTotal.tax.toFixed(2)}</span>
              </div>
              {order.orderTotal.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{order.orderTotal.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="border-t pt-3">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₹{order.orderTotal.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="h-5 w-5 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-900">Shipping Address</h2>
            </div>
            <div className="text-gray-700">
              <p className="font-medium flex items-center gap-2">
                <User className="h-4 w-4" />
                {order.shippingAddress.name}
              </p>
              <p className="flex items-center gap-2 mt-1">
                <Phone className="h-4 w-4" />
                {order.shippingAddress.phone}
              </p>
              <div className="mt-2">
                <p>{order.shippingAddress.street}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}</p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <CreditCard className="h-5 w-5 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-900">Payment Information</h2>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method</span>
                <span className="font-medium">
                  {order.paymentMethod === 'COD' ? 'Cash on Delivery' : order.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Status</span>
                <span className={`badge ${
                  order.paymentStatus === 'Paid' ? 'badge-success' : 
                  order.paymentStatus === 'Failed' ? 'badge-error' : 'badge-warning'
                }`}>
                  {order.paymentStatus}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Need Help Section */}
      <div className="card p-6 mt-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Need Help?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/contact"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <Phone className="h-5 w-5 text-primary-600" />
            <div>
              <p className="font-medium text-gray-900">Contact Support</p>
              <p className="text-sm text-gray-600">Get help with your order</p>
            </div>
          </Link>
          
          <Link
            to="/contact"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <Truck className="h-5 w-5 text-primary-600" />
            <div>
              <p className="font-medium text-gray-900">Track Package</p>
              <p className="text-sm text-gray-600">Get delivery updates</p>
            </div>
          </Link>
          
          <Link
            to="/contact"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <Package className="h-5 w-5 text-primary-600" />
            <div>
              <p className="font-medium text-gray-900">Return/Exchange</p>
              <p className="text-sm text-gray-600">Return or exchange items</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;


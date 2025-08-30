import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Package, 
  Truck, 
  Clock, 
  CheckCircle, 
  XCircle,
  Search,
  Filter,
  Eye,
  Edit,
  Calendar
} from 'lucide-react';
import { 
  fetchOrders, 
  updateOrderStatus,
  updateDeliveryInfo 
} from '../../store/slices/orderSlice';
import toast from 'react-hot-toast';

const OrderFulfillment = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [estimatedDelivery, setEstimatedDelivery] = useState('');

  const dispatch = useDispatch();
  const { orders, pagination, isLoading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrders({ isAdmin: true, limit: 50 }));
  }, [dispatch]);

  const statusOptions = [
    { value: 'Pending', label: 'Pending', color: 'badge-warning' },
    { value: 'Confirmed', label: 'Confirmed', color: 'badge-info' },
    { value: 'Packed', label: 'Packed', color: 'badge-info' },
    { value: 'Out for delivery', label: 'Out for Delivery', color: 'badge-warning' },
    { value: 'Delivered', label: 'Delivered', color: 'badge-success' },
    { value: 'Cancelled', label: 'Cancelled', color: 'badge-error' }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'Confirmed':
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'Packed':
        return <Package className="h-4 w-4 text-purple-500" />;
      case 'Out for delivery':
        return <Truck className="h-4 w-4 text-orange-500" />;
      case 'Delivered':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'Cancelled':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    const statusOption = statusOptions.find(option => option.value === status);
    return statusOption ? statusOption.color : 'badge-info';
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    
    try {
      const updateData = {
        status: newStatus,
        statusNote: statusNote
      };

      if (estimatedDelivery) {
        updateData.estimatedDelivery = estimatedDelivery;
      }

      if (newStatus === 'Delivered') {
        updateData.actualDelivery = new Date();
      }

      await dispatch(updateOrderStatus({
        orderId: selectedOrder._id,
        ...updateData
      })).unwrap();

      toast.success('Order status updated successfully');
      setShowStatusModal(false);
      setSelectedOrder(null);
      setNewStatus('');
      setStatusNote('');
      setEstimatedDelivery('');
      dispatch(fetchOrders({ isAdmin: true, limit: 50 }));
    } catch (error) {
      toast.error(error || 'Failed to update order status');
    }
  };

  const openStatusModal = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setStatusNote('');
    setEstimatedDelivery(
      order.estimatedDelivery 
        ? new Date(order.estimatedDelivery).toISOString().split('T')[0]
        : ''
    );
    setShowStatusModal(true);
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer?.email?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    
    const matchesDate = dateFilter === 'all' || (() => {
      const orderDate = new Date(order.createdAt);
      const today = new Date();
      const diffTime = today - orderDate;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      switch (dateFilter) {
        case 'today':
          return diffDays <= 1;
        case 'week':
          return diffDays <= 7;
        case 'month':
          return diffDays <= 30;
        default:
          return true;
      }
    })();
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const getOrderPriority = (order) => {
    const daysSinceOrder = Math.ceil((new Date() - new Date(order.createdAt)) / (1000 * 60 * 60 * 24));
    
    if (order.status === 'Pending' && daysSinceOrder > 2) return 'high';
    if (order.status === 'Confirmed' && daysSinceOrder > 1) return 'medium';
    return 'normal';
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-l-4 border-red-500 bg-red-50';
      case 'medium':
        return 'border-l-4 border-yellow-500 bg-yellow-50';
      default:
        return '';
    }
  };

  // Mock orders data for demonstration
  const mockOrders = [
    {
      _id: '1',
      orderNumber: 'ORD-001',
      customer: { name: 'Rajesh Kumar', email: 'rajesh@example.com' },
      items: [
        { product: { name: 'Toor Dal' }, quantity: 2, price: 120 },
        { product: { name: 'Turmeric Powder' }, quantity: 1, price: 180 }
      ],
      orderTotal: { total: 420 },
      status: 'Pending',
      paymentMethod: 'COD',
      paymentStatus: 'Pending',
      createdAt: new Date(),
      shippingAddress: {
        name: 'Rajesh Kumar',
        street: '123 Main Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001'
      }
    },
    {
      _id: '2',
      orderNumber: 'ORD-002',
      customer: { name: 'Priya Sharma', email: 'priya@example.com' },
      items: [
        { product: { name: 'Moong Dal' }, quantity: 3, price: 95 }
      ],
      orderTotal: { total: 285 },
      status: 'Confirmed',
      paymentMethod: 'COD',
      paymentStatus: 'Pending',
      createdAt: new Date(Date.now() - 86400000), // 1 day ago
      shippingAddress: {
        name: 'Priya Sharma',
        street: '456 Park Avenue',
        city: 'Delhi',
        state: 'Delhi',
        pincode: '110001'
      }
    }
  ];

  const displayOrders = orders.length > 0 ? orders : mockOrders;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Fulfillment</h1>
        <p className="text-gray-600">
          Manage order processing, delivery status, and customer fulfillment
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Orders</p>
              <p className="text-2xl font-bold text-yellow-600">
                {displayOrders.filter(order => order.status === 'Pending').length}
              </p>
            </div>
            <Clock className="h-8 w-8 text-yellow-500" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Processing</p>
              <p className="text-2xl font-bold text-blue-600">
                {displayOrders.filter(order => ['Confirmed', 'Packed'].includes(order.status)).length}
              </p>
            </div>
            <Package className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Out for Delivery</p>
              <p className="text-2xl font-bold text-orange-600">
                {displayOrders.filter(order => order.status === 'Out for delivery').length}
              </p>
            </div>
            <Truck className="h-8 w-8 text-orange-500" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Delivered Today</p>
              <p className="text-2xl font-bold text-green-600">
                {displayOrders.filter(order => {
                  if (order.status !== 'Delivered') return false;
                  const deliveryDate = new Date(order.actualDelivery || order.createdAt);
                  const today = new Date();
                  return deliveryDate.toDateString() === today.toDateString();
                }).length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Orders
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search by order number, customer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Statuses</option>
              {statusOptions.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setDateFilter('all');
              }}
              className="btn-outline w-full"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, index) => (
              <div key={index} className="card p-6 animate-pulse">
                <div className="flex items-center space-x-4">
                  <div className="h-4 bg-gray-300 rounded w-1/4"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/6"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/6"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/6"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-12">
            <Package className="h-24 w-24 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
            <p className="text-gray-600">
              {searchTerm || statusFilter !== 'all' || dateFilter !== 'all'
                ? 'Try adjusting your filters to see more orders.'
                : 'Orders will appear here when customers place them.'}
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const priority = getOrderPriority(order);
            return (
              <div key={order._id} className={`card p-6 ${getPriorityColor(priority)}`}>
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          #{order.orderNumber}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {order.customer?.name} • {order.customer?.email}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {getStatusIcon(order.status)}
                        <span className={`badge ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>

                      {priority !== 'normal' && (
                        <span className={`badge ${
                          priority === 'high' ? 'badge-error' : 'badge-warning'
                        }`}>
                          {priority === 'high' ? 'Urgent' : 'Priority'}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Order Date</p>
                        <p className="font-medium">
                          {new Date(order.createdAt).toLocaleDateString('en-IN')}
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-600">Total Amount</p>
                        <p className="font-medium">₹{order.orderTotal.total}</p>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-600">Payment</p>
                        <p className="font-medium">
                          {order.paymentMethod} • {order.paymentStatus}
                        </p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-2">Items ({order.items.length})</p>
                      <div className="flex flex-wrap gap-2">
                        {order.items.slice(0, 3).map((item, index) => (
                          <span key={index} className="badge badge-info">
                            {item.product.name} × {item.quantity}
                          </span>
                        ))}
                        {order.items.length > 3 && (
                          <span className="badge badge-info">
                            +{order.items.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 mb-1">Shipping Address</p>
                      <p className="text-sm text-gray-900">
                        {order.shippingAddress.name}, {order.shippingAddress.street}, {' '}
                        {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 mt-4 lg:mt-0 lg:ml-6">
                    <button
                      onClick={() => openStatusModal(order)}
                      className="btn-primary flex items-center gap-2"
                    >
                      <Edit className="h-4 w-4" />
                      Update Status
                    </button>
                    
                    <button className="btn-outline flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Status Update Modal */}
      {showStatusModal && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Update Order Status - #{selectedOrder.orderNumber}
            </h3>
            
            <form onSubmit={handleStatusUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Current Status
                </label>
                <div className="flex items-center gap-2">
                  {getStatusIcon(selectedOrder.status)}
                  <span className={`badge ${getStatusColor(selectedOrder.status)}`}>
                    {selectedOrder.status}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New Status *
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="input-field"
                  required
                >
                  {statusOptions.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </div>

              {(newStatus === 'Out for delivery' || newStatus === 'Confirmed') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estimated Delivery Date
                  </label>
                  <input
                    type="date"
                    value={estimatedDelivery}
                    onChange={(e) => setEstimatedDelivery(e.target.value)}
                    className="input-field"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status Note
                </label>
                <textarea
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  className="input-field"
                  rows="3"
                  placeholder="Add a note about this status update (optional)"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowStatusModal(false);
                    setSelectedOrder(null);
                    setNewStatus('');
                    setStatusNote('');
                    setEstimatedDelivery('');
                  }}
                  className="flex-1 btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 btn-primary"
                >
                  Update Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderFulfillment;


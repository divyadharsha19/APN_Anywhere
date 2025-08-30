import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Users,
  Package,
  ShoppingCart,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  Calendar,
  BarChart3
} from 'lucide-react';
import { fetchAdminDashboard } from '../../store/slices/adminSlice';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { dashboardData, isLoading } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchAdminDashboard());
  }, [dispatch]);

  // Mock data for demonstration
  const mockDashboardData = {
    stats: {
      totalUsers: 1247,
      totalOrders: 856,
      totalProducts: 45,
      totalRevenue: 125000,
      newUsersToday: 12,
      ordersToday: 23,
      lowStockProducts: 8,
      pendingOrders: 15
    },
    recentOrders: [
      {
        _id: '1',
        orderNumber: 'ORD-001',
        customer: { name: 'Rajesh Kumar' },
        total: 1250,
        status: 'Pending',
        createdAt: new Date()
      },
      {
        _id: '2',
        orderNumber: 'ORD-002',
        customer: { name: 'Priya Sharma' },
        total: 850,
        status: 'Confirmed',
        createdAt: new Date()
      },
      {
        _id: '3',
        orderNumber: 'ORD-003',
        customer: { name: 'Amit Patel' },
        total: 2100,
        status: 'Packed',
        createdAt: new Date()
      }
    ],
    topProducts: [
      { name: 'Toor Dal', sales: 245, revenue: 29400 },
      { name: 'Moong Dal', sales: 198, revenue: 18810 },
      { name: 'Turmeric Powder', sales: 156, revenue: 28080 },
      { name: 'Red Chili Powder', sales: 134, revenue: 29480 },
      { name: 'Chana Dal', sales: 123, revenue: 10455 }
    ],
    lowStockProducts: [
      { name: 'Toor Dal', stock: 5, minStock: 20 },
      { name: 'Coriander Powder', stock: 3, minStock: 15 },
      { name: 'Garam Masala', stock: 8, minStock: 25 }
    ]
  };

  const data = dashboardData || mockDashboardData;

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'badge-warning';
      case 'Confirmed':
        return 'badge-info';
      case 'Packed':
        return 'badge-info';
      case 'Out for delivery':
        return 'badge-warning';
      case 'Delivered':
        return 'badge-success';
      case 'Cancelled':
        return 'badge-error';
      default:
        return 'badge-info';
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 rounded w-1/4 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="h-32 bg-gray-300 rounded"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-64 bg-gray-300 rounded"></div>
            <div className="h-64 bg-gray-300 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">
          Welcome back! Here's what's happening with your business today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Revenue */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">
                ₹{data.stats.totalRevenue.toLocaleString('en-IN')}
              </p>
              <p className="text-sm text-green-600 mt-1">
                +12% from last month
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        {/* Total Orders */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{data.stats.totalOrders}</p>
              <p className="text-sm text-blue-600 mt-1">
                {data.stats.ordersToday} orders today
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Total Users */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{data.stats.totalUsers}</p>
              <p className="text-sm text-purple-600 mt-1">
                {data.stats.newUsersToday} new today
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Total Products */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Products</p>
              <p className="text-2xl font-bold text-gray-900">{data.stats.totalProducts}</p>
              <p className="text-sm text-red-600 mt-1">
                {data.stats.lowStockProducts} low stock
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Package className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <button className="card p-4 hover:shadow-md transition-shadow text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Add Product</p>
              <p className="text-sm text-gray-600">Add new inventory</p>
            </div>
          </div>
        </button>

        <button className="card p-4 hover:shadow-md transition-shadow text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">View Orders</p>
              <p className="text-sm text-gray-600">{data.stats.pendingOrders} pending</p>
            </div>
          </div>
        </button>

        <button className="card p-4 hover:shadow-md transition-shadow text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Manage Users</p>
              <p className="text-sm text-gray-600">User management</p>
            </div>
          </div>
        </button>

        <button className="card p-4 hover:shadow-md transition-shadow text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Analytics</p>
              <p className="text-sm text-gray-600">View reports</p>
            </div>
          </div>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Recent Orders */}
        <div className="card">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {data.recentOrders.map((order) => (
                <div key={order._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">#{order.orderNumber}</p>
                    <p className="text-sm text-gray-600">{order.customer.name}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">₹{order.total}</p>
                    <span className={`badge ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <button className="w-full btn-outline">View All Orders</button>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="card">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Top Selling Products</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {data.topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary-600">
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-600">{product.sales} units sold</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">
                      ₹{product.revenue.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Alerts and Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Low Stock Alert */}
        <div className="card">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              <h2 className="text-lg font-semibold text-gray-900">Low Stock Alert</h2>
            </div>
          </div>
          <div className="p-6">
            {data.lowStockProducts.length === 0 ? (
              <p className="text-gray-600">All products are well stocked!</p>
            ) : (
              <div className="space-y-4">
                {data.lowStockProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-red-600">
                        Only {product.stock} units left (Min: {product.minStock})
                      </p>
                    </div>
                    <button className="btn-primary text-sm">
                      Restock
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sales Overview */}
        <div className="card">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Sales Overview</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Today's Sales</span>
                <span className="font-medium text-gray-900">₹12,450</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">This Week</span>
                <span className="font-medium text-gray-900">₹85,200</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">This Month</span>
                <span className="font-medium text-gray-900">₹3,25,800</span>
              </div>
              <div className="flex items-center justify-between pt-4 border-t">
                <span className="text-gray-600">Growth Rate</span>
                <div className="flex items-center gap-1">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="font-medium text-green-600">+12.5%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;



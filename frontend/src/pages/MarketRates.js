import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { TrendingUp, TrendingDown, Calendar, RefreshCw, BarChart3 } from 'lucide-react';
import { fetchMarketRates } from '../store/slices/productSlice';

const MarketRates = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [timeRange, setTimeRange] = useState('7d');
  
  const dispatch = useDispatch();
  const { marketRates, isLoading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchMarketRates({ category: selectedCategory, timeRange }));
  }, [dispatch, selectedCategory, timeRange]);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Pulses', label: 'Pulses' },
    { value: 'Spices', label: 'Spices' },
    { value: 'Grains', label: 'Grains' },
    { value: 'Oil Seeds', label: 'Oil Seeds' }
  ];

  const timeRanges = [
    { value: '1d', label: 'Today' },
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '3 Months' }
  ];

  const getPriceChangeColor = (change) => {
    if (change > 0) return 'text-red-600';
    if (change < 0) return 'text-green-600';
    return 'text-gray-600';
  };

  const getPriceChangeIcon = (change) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-red-600" />;
    if (change < 0) return <TrendingDown className="h-4 w-4 text-green-600" />;
    return <div className="h-4 w-4"></div>;
  };

  const formatPriceChange = (change) => {
    const sign = change > 0 ? '+' : '';
    return `${sign}₹${Math.abs(change).toFixed(2)}`;
  };

  const formatPercentageChange = (change) => {
    const sign = change > 0 ? '+' : '';
    return `${sign}${change.toFixed(2)}%`;
  };

  // Mock data for demonstration
  const mockMarketRates = [
    {
      _id: '1',
      name: 'Toor Dal',
      category: 'Pulses',
      currentPrice: 120,
      previousPrice: 115,
      priceChange: 5,
      percentageChange: 4.35,
      unit: 'kg',
      lastUpdated: new Date(),
      trend: 'up'
    },
    {
      _id: '2',
      name: 'Moong Dal',
      category: 'Pulses',
      currentPrice: 95,
      previousPrice: 98,
      priceChange: -3,
      percentageChange: -3.06,
      unit: 'kg',
      lastUpdated: new Date(),
      trend: 'down'
    },
    {
      _id: '3',
      name: 'Turmeric Powder',
      category: 'Spices',
      currentPrice: 180,
      previousPrice: 180,
      priceChange: 0,
      percentageChange: 0,
      unit: 'kg',
      lastUpdated: new Date(),
      trend: 'stable'
    },
    {
      _id: '4',
      name: 'Red Chili Powder',
      category: 'Spices',
      currentPrice: 220,
      previousPrice: 210,
      priceChange: 10,
      percentageChange: 4.76,
      unit: 'kg',
      lastUpdated: new Date(),
      trend: 'up'
    },
    {
      _id: '5',
      name: 'Chana Dal',
      category: 'Pulses',
      currentPrice: 85,
      previousPrice: 88,
      priceChange: -3,
      percentageChange: -3.41,
      unit: 'kg',
      lastUpdated: new Date(),
      trend: 'down'
    }
  ];

  const displayRates = marketRates?.length > 0 ? marketRates : mockMarketRates;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Market Rates</h1>
          <p className="text-gray-600">
            Live market prices for dhal, spices, and other commodities
          </p>
        </div>
        
        <div className="flex items-center gap-4 mt-4 sm:mt-0">
          <button
            onClick={() => dispatch(fetchMarketRates({ category: selectedCategory, timeRange }))}
            className="btn-outline flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
          
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="h-4 w-4" />
            Last updated: {new Date().toLocaleTimeString('en-IN')}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="input-field"
          >
            {categories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
        
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Time Range
          </label>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input-field"
          >
            {timeRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Market Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Products</p>
              <p className="text-2xl font-bold text-gray-900">{displayRates.length}</p>
            </div>
            <BarChart3 className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Price Increases</p>
              <p className="text-2xl font-bold text-red-600">
                {displayRates.filter(item => item.priceChange > 0).length}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-red-500" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Price Decreases</p>
              <p className="text-2xl font-bold text-green-600">
                {displayRates.filter(item => item.priceChange < 0).length}
              </p>
            </div>
            <TrendingDown className="h-8 w-8 text-green-500" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Stable Prices</p>
              <p className="text-2xl font-bold text-gray-600">
                {displayRates.filter(item => item.priceChange === 0).length}
              </p>
            </div>
            <div className="h-8 w-8 bg-gray-200 rounded-full flex items-center justify-center">
              <div className="h-4 w-4 bg-gray-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Market Rates Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Current Market Rates</h2>
        </div>
        
        {isLoading ? (
          <div className="p-6">
            <div className="animate-pulse space-y-4">
              {[...Array(5)].map((_, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="h-4 bg-gray-300 rounded w-1/4"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/6"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/6"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/6"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/6"></div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Current Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Previous Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Change
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    % Change
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trend
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {displayRates
                  .filter(item => selectedCategory === 'all' || item.category === selectedCategory)
                  .map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{item.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="badge badge-info">{item.category}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-gray-900 font-medium">
                        ₹{item.currentPrice}/{item.unit}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-gray-600">
                        ₹{item.previousPrice}/{item.unit}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`font-medium ${getPriceChangeColor(item.priceChange)}`}>
                        {formatPriceChange(item.priceChange)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`font-medium ${getPriceChangeColor(item.priceChange)}`}>
                        {formatPercentageChange(item.percentageChange)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getPriceChangeIcon(item.priceChange)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Market Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Insights</h3>
          <div className="space-y-4">
            <div className="p-4 bg-red-50 rounded-lg">
              <h4 className="font-medium text-red-900 mb-2">Price Alerts</h4>
              <p className="text-sm text-red-700">
                Toor Dal and Red Chili Powder prices have increased significantly in the last 7 days.
                Consider stocking up on these items.
              </p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-900 mb-2">Good Deals</h4>
              <p className="text-sm text-green-700">
                Moong Dal and Chana Dal prices have dropped. This might be a good time to purchase
                these items in bulk.
              </p>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Trends</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Pulses (Average)</span>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-red-500" />
                <span className="text-red-600 font-medium">+2.1%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Spices (Average)</span>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-red-500" />
                <span className="text-red-600 font-medium">+2.4%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Overall Market</span>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-red-500" />
                <span className="text-red-600 font-medium">+1.8%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm text-yellow-800">
          <strong>Disclaimer:</strong> Market rates are indicative and may vary based on quality, 
          location, and market conditions. Prices are updated regularly but may not reflect 
          real-time market fluctuations. Please verify current rates before making purchase decisions.
        </p>
      </div>
    </div>
  );
};

export default MarketRates;


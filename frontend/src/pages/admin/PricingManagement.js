import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  DollarSign, 
  Percent, 
  Plus, 
  Edit, 
  Trash2, 
  Calendar,
  Tag,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { 
  fetchProducts, 
  updateProduct,
  addDiscount,
  updateDiscount,
  removeDiscount
} from '../../store/slices/productSlice';
import toast from 'react-hot-toast';

const PricingManagement = () => {
  const [activeTab, setActiveTab] = useState('pricing');
  const [showPriceModal, setShowPriceModal] = useState(false);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedDiscount, setSelectedDiscount] = useState(null);
  
  const [priceForm, setPriceForm] = useState({
    newPrice: '',
    reason: ''
  });

  const [discountForm, setDiscountForm] = useState({
    name: '',
    description: '',
    type: 'percentage',
    value: '',
    minOrderAmount: '',
    maxDiscount: '',
    validFrom: '',
    validTo: '',
    isActive: true,
    applicableProducts: []
  });

  const dispatch = useDispatch();
  const { products, discounts, isLoading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts({ limit: 100 }));
  }, [dispatch]);

  // Mock discounts data
  const mockDiscounts = [
    {
      _id: '1',
      name: 'New Customer Discount',
      description: '10% off for first-time customers',
      type: 'percentage',
      value: 10,
      minOrderAmount: 500,
      maxDiscount: 200,
      validFrom: new Date('2024-01-01'),
      validTo: new Date('2024-12-31'),
      isActive: true,
      applicableProducts: [],
      usageCount: 45
    },
    {
      _id: '2',
      name: 'Bulk Purchase Discount',
      description: '₹100 off on orders above ₹1000',
      type: 'fixed',
      value: 100,
      minOrderAmount: 1000,
      validFrom: new Date('2024-01-01'),
      validTo: new Date('2024-12-31'),
      isActive: true,
      applicableProducts: [],
      usageCount: 23
    }
  ];

  const displayDiscounts = discounts?.length > 0 ? discounts : mockDiscounts;

  const handlePriceUpdate = async (e) => {
    e.preventDefault();
    
    if (!priceForm.newPrice || parseFloat(priceForm.newPrice) <= 0) {
      toast.error('Please enter a valid price');
      return;
    }

    try {
      await dispatch(updateProduct({
        id: selectedProduct._id,
        data: { 
          price: parseFloat(priceForm.newPrice),
          priceHistory: [
            ...(selectedProduct.priceHistory || []),
            {
              oldPrice: selectedProduct.price,
              newPrice: parseFloat(priceForm.newPrice),
              reason: priceForm.reason,
              updatedAt: new Date()
            }
          ]
        }
      })).unwrap();
      
      toast.success('Price updated successfully');
      setShowPriceModal(false);
      setSelectedProduct(null);
      setPriceForm({ newPrice: '', reason: '' });
      dispatch(fetchProducts({ limit: 100 }));
    } catch (error) {
      toast.error(error || 'Failed to update price');
    }
  };

  const handleDiscountSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (selectedDiscount) {
        await dispatch(updateDiscount({
          id: selectedDiscount._id,
          data: discountForm
        })).unwrap();
        toast.success('Discount updated successfully');
      } else {
        await dispatch(addDiscount(discountForm)).unwrap();
        toast.success('Discount created successfully');
      }
      
      setShowDiscountModal(false);
      setSelectedDiscount(null);
      resetDiscountForm();
    } catch (error) {
      toast.error(error || 'Failed to save discount');
    }
  };

  const handleDeleteDiscount = async (discountId) => {
    if (window.confirm('Are you sure you want to delete this discount?')) {
      try {
        await dispatch(removeDiscount(discountId)).unwrap();
        toast.success('Discount deleted successfully');
      } catch (error) {
        toast.error(error || 'Failed to delete discount');
      }
    }
  };

  const openPriceModal = (product) => {
    setSelectedProduct(product);
    setPriceForm({
      newPrice: product.price.toString(),
      reason: ''
    });
    setShowPriceModal(true);
  };

  const openDiscountModal = (discount = null) => {
    if (discount) {
      setSelectedDiscount(discount);
      setDiscountForm({
        name: discount.name,
        description: discount.description,
        type: discount.type,
        value: discount.value.toString(),
        minOrderAmount: discount.minOrderAmount?.toString() || '',
        maxDiscount: discount.maxDiscount?.toString() || '',
        validFrom: discount.validFrom ? new Date(discount.validFrom).toISOString().split('T')[0] : '',
        validTo: discount.validTo ? new Date(discount.validTo).toISOString().split('T')[0] : '',
        isActive: discount.isActive,
        applicableProducts: discount.applicableProducts || []
      });
    } else {
      setSelectedDiscount(null);
      resetDiscountForm();
    }
    setShowDiscountModal(true);
  };

  const resetDiscountForm = () => {
    setDiscountForm({
      name: '',
      description: '',
      type: 'percentage',
      value: '',
      minOrderAmount: '',
      maxDiscount: '',
      validFrom: '',
      validTo: '',
      isActive: true,
      applicableProducts: []
    });
  };

  const getPriceChangeIcon = (product) => {
    if (!product.priceHistory || product.priceHistory.length === 0) return null;
    
    const lastChange = product.priceHistory[product.priceHistory.length - 1];
    if (lastChange.newPrice > lastChange.oldPrice) {
      return <TrendingUp className="h-4 w-4 text-red-500" />;
    } else if (lastChange.newPrice < lastChange.oldPrice) {
      return <TrendingDown className="h-4 w-4 text-green-500" />;
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Pricing & Discount Management</h1>
        <p className="text-gray-600">
          Manage product prices and create discount offers for your customers
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('pricing')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'pricing'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Product Pricing
          </button>
          <button
            onClick={() => setActiveTab('discounts')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'discounts'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Discount Offers ({displayDiscounts.length})
          </button>
        </nav>
      </div>

      {/* Product Pricing Tab */}
      {activeTab === 'pricing' && (
        <div>
          <div className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Product Prices</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Current Price
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Updated
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price Trend
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {products.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="font-medium text-gray-900">{product.name}</div>
                          <div className="text-sm text-gray-500">{product.category}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-gray-900">
                            ₹{product.price}
                          </span>
                          <span className="text-sm text-gray-600">/{product.unit}</span>
                          {getPriceChangeIcon(product)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">
                          {product.updatedAt 
                            ? new Date(product.updatedAt).toLocaleDateString('en-IN')
                            : 'N/A'
                          }
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {product.priceHistory && product.priceHistory.length > 0 ? (
                          <div className="text-sm">
                            {product.priceHistory.slice(-3).map((change, index) => (
                              <div key={index} className="flex items-center gap-1 mb-1">
                                <span className="text-gray-600">
                                  ₹{change.oldPrice} → ₹{change.newPrice}
                                </span>
                                {change.newPrice > change.oldPrice ? (
                                  <TrendingUp className="h-3 w-3 text-red-500" />
                                ) : (
                                  <TrendingDown className="h-3 w-3 text-green-500" />
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-sm text-gray-500">No changes</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => openPriceModal(product)}
                          className="text-blue-600 hover:text-blue-700 font-medium"
                        >
                          Update Price
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Discounts Tab */}
      {activeTab === 'discounts' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">
              Create and manage discount offers to attract customers and boost sales.
            </p>
            <button
              onClick={() => openDiscountModal()}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Create Discount
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayDiscounts.map((discount) => (
              <div key={discount._id} className="card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      {discount.type === 'percentage' ? (
                        <Percent className="h-5 w-5 text-green-600" />
                      ) : (
                        <DollarSign className="h-5 w-5 text-green-600" />
                      )}
                    </div>
                    <span className={`badge ${
                      discount.isActive ? 'badge-success' : 'badge-error'
                    }`}>
                      {discount.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openDiscountModal(discount)}
                      className="text-blue-600 hover:text-blue-700 p-1"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteDiscount(discount._id)}
                      className="text-red-600 hover:text-red-700 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <h3 className="font-semibold text-gray-900 mb-2">{discount.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{discount.description}</p>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Discount:</span>
                    <span className="font-medium">
                      {discount.type === 'percentage' 
                        ? `${discount.value}%` 
                        : `₹${discount.value}`
                      }
                    </span>
                  </div>
                  
                  {discount.minOrderAmount && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Min Order:</span>
                      <span className="font-medium">₹{discount.minOrderAmount}</span>
                    </div>
                  )}
                  
                  {discount.maxDiscount && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Max Discount:</span>
                      <span className="font-medium">₹{discount.maxDiscount}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Valid Until:</span>
                    <span className="font-medium">
                      {new Date(discount.validTo).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Used:</span>
                    <span className="font-medium">{discount.usageCount || 0} times</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {displayDiscounts.length === 0 && (
            <div className="text-center py-12">
              <Tag className="h-24 w-24 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No discounts created</h3>
              <p className="text-gray-600 mb-4">
                Create your first discount offer to attract customers and boost sales.
              </p>
              <button
                onClick={() => openDiscountModal()}
                className="btn-primary"
              >
                Create Your First Discount
              </button>
            </div>
          )}
        </div>
      )}

      {/* Price Update Modal */}
      {showPriceModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Update Price - {selectedProduct.name}
            </h3>
            
            <form onSubmit={handlePriceUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Current Price
                </label>
                <div className="text-lg font-bold text-gray-900">
                  ₹{selectedProduct.price}/{selectedProduct.unit}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New Price (₹) *
                </label>
                <input
                  type="number"
                  value={priceForm.newPrice}
                  onChange={(e) => setPriceForm({ ...priceForm, newPrice: e.target.value })}
                  className="input-field"
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Reason for Change
                </label>
                <textarea
                  value={priceForm.reason}
                  onChange={(e) => setPriceForm({ ...priceForm, reason: e.target.value })}
                  className="input-field"
                  rows="3"
                  placeholder="e.g., Market rate increase, cost optimization, etc."
                />
              </div>

              {priceForm.newPrice && selectedProduct.price && (
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <span>Price Change:</span>
                    <span className={`font-medium ${
                      parseFloat(priceForm.newPrice) > selectedProduct.price 
                        ? 'text-red-600' 
                        : parseFloat(priceForm.newPrice) < selectedProduct.price
                        ? 'text-green-600'
                        : 'text-gray-600'
                    }`}>
                      {parseFloat(priceForm.newPrice) > selectedProduct.price && '+'}
                      ₹{(parseFloat(priceForm.newPrice) - selectedProduct.price).toFixed(2)}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowPriceModal(false);
                    setSelectedProduct(null);
                    setPriceForm({ newPrice: '', reason: '' });
                  }}
                  className="flex-1 btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 btn-primary"
                >
                  Update Price
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Discount Modal */}
      {showDiscountModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              {selectedDiscount ? 'Edit Discount' : 'Create New Discount'}
            </h3>
            
            <form onSubmit={handleDiscountSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Discount Name *
                </label>
                <input
                  type="text"
                  value={discountForm.name}
                  onChange={(e) => setDiscountForm({ ...discountForm, name: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={discountForm.description}
                  onChange={(e) => setDiscountForm({ ...discountForm, description: e.target.value })}
                  className="input-field"
                  rows="2"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Discount Type *
                  </label>
                  <select
                    value={discountForm.type}
                    onChange={(e) => setDiscountForm({ ...discountForm, type: e.target.value })}
                    className="input-field"
                    required
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (₹)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Discount Value *
                  </label>
                  <input
                    type="number"
                    value={discountForm.value}
                    onChange={(e) => setDiscountForm({ ...discountForm, value: e.target.value })}
                    className="input-field"
                    min="0"
                    step={discountForm.type === 'percentage' ? '1' : '0.01'}
                    max={discountForm.type === 'percentage' ? '100' : undefined}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Min Order Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={discountForm.minOrderAmount}
                    onChange={(e) => setDiscountForm({ ...discountForm, minOrderAmount: e.target.value })}
                    className="input-field"
                    min="0"
                  />
                </div>

                {discountForm.type === 'percentage' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Max Discount (₹)
                    </label>
                    <input
                      type="number"
                      value={discountForm.maxDiscount}
                      onChange={(e) => setDiscountForm({ ...discountForm, maxDiscount: e.target.value })}
                      className="input-field"
                      min="0"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Valid From *
                  </label>
                  <input
                    type="date"
                    value={discountForm.validFrom}
                    onChange={(e) => setDiscountForm({ ...discountForm, validFrom: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Valid To *
                  </label>
                  <input
                    type="date"
                    value={discountForm.validTo}
                    onChange={(e) => setDiscountForm({ ...discountForm, validTo: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={discountForm.isActive}
                  onChange={(e) => setDiscountForm({ ...discountForm, isActive: e.target.checked })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="isActive" className="ml-2 block text-sm text-gray-900">
                  Discount is active
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowDiscountModal(false);
                    setSelectedDiscount(null);
                    resetDiscountForm();
                  }}
                  className="flex-1 btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 btn-primary"
                >
                  {selectedDiscount ? 'Update' : 'Create'} Discount
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingManagement;


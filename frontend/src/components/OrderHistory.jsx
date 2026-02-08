import React, { useState, useEffect } from 'react';
import api from '../api/api';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await api.get('/orders');
        setOrders(response.data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const toggleOrder = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  if (loading) {
    return (
      <div className="container-responsive py-12 sm:py-16 md:py-20">
        <div className="animate-pulse">
          <div className="h-8 w-48 sm:h-10 sm:w-64 md:h-12 md:w-80 bg-gradient-to-r from-purple-200 to-pink-200 rounded-lg mx-auto mb-6"></div>
          <div className="h-4 w-64 sm:h-5 sm:w-80 md:h-6 md:w-96 bg-gray-200 rounded mx-auto mb-12"></div>
          
          <div className="space-y-4 sm:space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="h-6 w-32 bg-gray-200 rounded"></div>
                  <div className="h-4 w-24 bg-gray-200 rounded"></div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container-responsive py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="text-center max-w-md mx-auto animate-fade-in">
          <div className="h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 mx-auto rounded-full bg-gradient-to-r from-purple-50 to-pink-50 flex items-center justify-center mb-6 sm:mb-8">
            <svg className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h1 className="heading-2 text-gray-900 mb-3 sm:mb-4">No Orders Yet</h1>
          <p className="body-regular text-gray-600 mb-8 sm:mb-10">
            Your order history is empty. Start shopping to track your purchases here!
          </p>
          <button
            onClick={() => window.location.href = '/'}
            className="btn-primary px-6 sm:px-8 md:px-10 py-3 text-sm sm:text-base"
          >
            <svg className="h-5 w-5 mr-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-responsive py-6 sm:py-8 md:py-10 lg:py-12">
      {/* Header */}
      <div className="mb-6 sm:mb-8 md:mb-10 lg:mb-12 animate-fade-in">
        <h1 className="heading-2 text-gray-900 mb-3">Order History</h1>
        <p className="body-regular text-gray-600">
          Track and manage all your purchases in one place
        </p>
        
        {/* Stats Summary */}
        <div className="mt-4 sm:mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: 'Total Orders', value: orders.length, color: 'from-purple-500 to-pink-500' },
            { label: 'Total Spent', value: `$${orders.reduce((sum, order) => sum + order.totalAmount, 0).toFixed(2)}`, color: 'from-green-500 to-teal-500' },
            { label: 'Avg. Order', value: `$${(orders.reduce((sum, order) => sum + order.totalAmount, 0) / orders.length).toFixed(2)}`, color: 'from-blue-500 to-cyan-500' },
            { label: 'Items Total', value: orders.reduce((sum, order) => sum + order.items.length, 0), color: 'from-orange-500 to-yellow-500' },
          ].map((stat, index) => (
            <div 
              key={stat.label} 
              className="bg-white rounded-xl shadow-sm p-3 sm:p-4 animate-slide-down"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-600 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4 sm:space-y-6">
        {orders.map((order, index) => (
          <div 
            key={order._id} 
            className="card hover:shadow-xl transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Order Header - Always Visible */}
            <div 
              className="cursor-pointer p-4 sm:p-6"
              onClick={() => toggleOrder(order._id)}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gradient-to-r from-purple-50 to-pink-50 flex items-center justify-center flex-shrink-0">
                    <svg className="h-5 w-5 sm:h-6 sm:w-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900">
                      Order #{order._id.substring(0, 8).toUpperCase()}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      Placed on {new Date(order.orderDate).toLocaleDateString('en-US', { 
                        weekday: 'short',
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="text-right">
                    <div className="text-lg sm:text-xl md:text-2xl font-bold text-gradient">
                      ${order.totalAmount.toFixed(2)}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-500">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </div>
                  </div>
                  
                  <button className="ml-2 text-gray-400 hover:text-purple-600 transition-colors">
                    <svg 
                      className={`h-5 w-5 sm:h-6 sm:w-6 transform transition-transform duration-300 ${expandedOrder === order._id ? 'rotate-180' : ''}`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>
              
              {/* Status Bar */}
              <div className="mt-4 sm:mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs sm:text-sm font-medium text-gray-700">Order Status</span>
                  <span className="text-xs sm:text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    Delivered
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-green-500 to-teal-500 h-2 rounded-full w-full"></div>
                </div>
                <div className="flex justify-between mt-2">
                  {['Placed', 'Processing', 'Shipped', 'Delivered'].map((step, i) => (
                    <span key={step} className="text-xs text-gray-500">{step}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Details - Expandable */}
            {expandedOrder === order._id && (
              <div className="border-t border-gray-100 animate-slide-down">
                <div className="p-4 sm:p-6">
                  <h4 className="text-sm sm:text-base font-bold text-gray-900 mb-4 flex items-center">
                    <svg className="h-5 w-5 mr-2 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    Items in this order
                  </h4>
                  
                  {/* Mobile View - Card Layout */}
                  <div className="md:hidden space-y-4">
                    {order.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center p-3 bg-gray-50 rounded-lg">
                        <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center flex-shrink-0">
                          <svg className="h-6 w-6 sm:h-8 sm:w-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                          </svg>
                        </div>
                        <div className="ml-4 flex-1">
                          <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.itemId?.name || 'Product'}</p>
                          <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-gray-900">${((item.price || 0) * item.quantity).toFixed(2)}</p>
                          <p className="text-xs text-gray-500">${(item.price || 0).toFixed(2)} each</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Desktop View - Table Layout */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Product</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Price</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Quantity</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {order.items.map((item, itemIndex) => (
                          <tr key={itemIndex} className="hover:bg-gray-50">
                            <td className="px-4 py-4">
                              <div className="flex items-center">
                                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center mr-3">
                                  <svg className="h-5 w-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                  </svg>
                                </div>
                                <span className="text-sm font-medium text-gray-900">{item.itemId?.name || 'Product'}</span>
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <div className="text-sm text-gray-900">${(item.price || 0).toFixed(2)}</div>
                            </td>
                            <td className="px-4 py-4">
                              <div className="text-sm text-gray-900">{item.quantity}</div>
                            </td>
                            <td className="px-4 py-4">
                              <div className="text-sm font-bold text-purple-600">
                                ${((item.price || 0) * item.quantity).toFixed(2)}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Order Summary */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="text-sm text-gray-600">
                        <p className="mb-1">Need help with this order?</p>
                        <button className="text-purple-600 hover:text-purple-700 font-medium">
                          Contact Support →
                        </button>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 sm:w-64">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Subtotal</span>
                            <span className="font-medium">${order.totalAmount.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Shipping</span>
                            <span className="font-medium text-green-600">FREE</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Tax</span>
                            <span className="font-medium">$0.00</span>
                          </div>
                          <div className="border-t border-gray-200 pt-2 mt-2">
                            <div className="flex justify-between text-base font-bold">
                              <span>Total</span>
                              <span className="text-gradient">${order.totalAmount.toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pagination (Future Enhancement) */}
      {orders.length > 5 && (
        <div className="mt-8 sm:mt-10 md:mt-12 flex justify-center">
          <div className="flex items-center space-x-2">
            <button className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center justify-center text-sm font-medium">
              1
            </button>
            <button className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 text-sm font-medium">
              2
            </button>
            <button className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 text-sm font-medium">
              3
            </button>
            <button className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
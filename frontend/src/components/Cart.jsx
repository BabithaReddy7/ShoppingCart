import React, { useState, useEffect } from 'react';
import api from '../api/api';

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await api.get('/carts');
      setCart(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const removeFromCart = async (itemId) => {
    try {
      await api.delete(`/carts/${itemId}`);
      await fetchCart();
    } catch (error) {
      console.error('Error removing from cart:', error);
      alert('Failed to remove item from cart.');
    }
  };

  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) {
      await removeFromCart(itemId);
      return;
    }
    
    try {
      await api.put(`/carts/${itemId}`, { quantity: newQuantity });
      await fetchCart();
    } catch (error) {
      console.error('Error updating quantity:', error);
      alert('Failed to update quantity.');
    }
  };

  const checkout = async () => {
    try {
      setCheckoutLoading(true);
      await api.post('/orders');
      alert('🎉 Order placed successfully!');
      await fetchCart();
    } catch (error) {
      console.error('Error during checkout:', error);
      alert('Failed to place order.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] px-4">
        <div className="relative">
          <div className="h-16 w-16 xs:h-20 xs:w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-8 w-8 xs:h-10 xs:w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
              <svg className="h-4 w-4 xs:h-5 xs:w-5 sm:h-6 sm:w-6 md:h-6 md:w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
          </div>
        </div>
        <p className="mt-6 text-lg sm:text-xl md:text-2xl font-semibold text-gradient animate-pulse">
          Loading your cart...
        </p>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container-responsive py-8 sm:py-12 md:py-16 lg:py-20">
        <div className="text-center max-w-md mx-auto animate-fade-in">
          <div className="h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 mx-auto rounded-full bg-gradient-to-r from-purple-50 to-pink-50 flex items-center justify-center mb-6">
            <svg className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">Your cart is empty</h1>
          <p className="text-gray-600 mb-8 text-sm sm:text-base md:text-lg">
            Looks like you haven't added any items yet. Start shopping to fill your cart!
          </p>
          <button
            onClick={() => window.history.back()}
            className="btn-primary px-6 sm:px-8 md:px-10 py-3 text-sm sm:text-base"
          >
            <svg className="h-5 w-5 mr-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const total = cart.items.reduce((sum, item) => sum + (item.itemId.price * item.quantity), 0);

  return (
    <div className="container-responsive py-4 xs:py-6 sm:py-8 md:py-10">
      <div className="animate-fade-in">
        {/* Header */}
        <div className="mb-6 sm:mb-8 md:mb-10">
          <h1 className="heading-2 text-gray-900">Shopping Cart</h1>
          <p className="body-regular text-gray-600 mt-2">
            {cart.items.length} item{cart.items.length !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        <div className="flex flex-col xl:flex-row gap-6 sm:gap-8 md:gap-10">
          {/* Cart Items - Left Column */}
          <div className="xl:flex-1">
            {/* Mobile View: Card Layout */}
            <div className="lg:hidden space-y-4">
              {cart.items.map((item, index) => (
                <div 
                  key={item.itemId._id} 
                  className="card animate-slide-down"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start space-y-4 sm:space-y-0 sm:space-x-4 p-4">
                    <div className="h-16 w-16 xs:h-20 xs:w-20 sm:h-24 sm:w-24 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center flex-shrink-0">
                      <svg className="h-8 w-8 xs:h-10 xs:w-10 sm:h-12 sm:w-12 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h3 className="text-sm sm:text-base font-medium text-gray-900 truncate">
                          {item.itemId.name}
                        </h3>
                        <span className="text-sm sm:text-base font-bold text-purple-600 ml-2">
                          ${(item.itemId.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">Price: ${item.itemId.price.toFixed(2)}</p>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-3 space-y-3 sm:space-y-0">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateQuantity(item.itemId._id, item.quantity - 1)}
                            className="h-8 w-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                          >
                            <span className="text-gray-600">-</span>
                          </button>
                          <span className="text-sm sm:text-base font-medium min-w-[20px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.itemId._id, item.quantity + 1)}
                            className="h-8 w-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                          >
                            <span className="text-gray-600">+</span>
                          </button>
                        </div>
                        
                        <button
                          onClick={() => removeFromCart(item.itemId._id)}
                          className="text-red-500 hover:text-red-700 font-medium text-xs sm:text-sm flex items-center"
                        >
                          <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tablet & Desktop View: Table Layout */}
            <div className="hidden lg:block card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead>
                    <tr className="bg-gradient-to-r from-purple-50 to-pink-50">
                      <th scope="col" className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-medium text-gray-600 uppercase tracking-wider">
                        Product
                      </th>
                      <th scope="col" className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-medium text-gray-600 uppercase tracking-wider">
                        Price
                      </th>
                      <th scope="col" className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-medium text-gray-600 uppercase tracking-wider">
                        Quantity
                      </th>
                      <th scope="col" className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-medium text-gray-600 uppercase tracking-wider">
                        Total
                      </th>
                      <th scope="col" className="relative px-4 sm:px-6 py-3">
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {cart.items.map((item, index) => (
                      <tr 
                        key={item.itemId._id} 
                        className="hover:bg-gray-50 transition-colors duration-200"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center mr-3 sm:mr-4">
                              <svg className="h-5 w-5 sm:h-6 sm:w-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                              </svg>
                            </div>
                            <div className="text-sm sm:text-base font-medium text-gray-900 truncate max-w-[150px] sm:max-w-xs">
                              {item.itemId.name}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                          <div className="text-sm sm:text-base text-gray-900">${item.itemId.price.toFixed(2)}</div>
                        </td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => updateQuantity(item.itemId._id, item.quantity - 1)}
                              className="h-7 w-7 sm:h-8 sm:w-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                            >
                              <span className="text-gray-600">-</span>
                            </button>
                            <span className="text-sm sm:text-base font-medium min-w-[30px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.itemId._id, item.quantity + 1)}
                              className="h-7 w-7 sm:h-8 sm:w-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                            >
                              <span className="text-gray-600">+</span>
                            </button>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                          <div className="text-sm sm:text-base font-bold text-purple-600">
                            ${(item.itemId.price * item.quantity).toFixed(2)}
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-right">
                          <button
                            onClick={() => removeFromCart(item.itemId._id)}
                            className="text-red-500 hover:text-red-700 font-medium text-sm sm:text-base flex items-center"
                          >
                            <svg className="h-4 w-4 sm:h-5 sm:w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Order Summary - Right Column */}
          <div className="w-full xl:w-80 xl:max-w-96">
            <div className="card sticky top-6 sm:top-8">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Order Summary</h2>
              
              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm sm:text-base">Subtotal ({cart.items.length} items)</span>
                  <span className="font-medium text-gray-900 text-sm sm:text-base">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm sm:text-base">Shipping</span>
                  <span className="font-medium text-green-600 text-sm sm:text-base">FREE</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm sm:text-base">Tax</span>
                  <span className="font-medium text-gray-900 text-sm sm:text-base">Calculated at checkout</span>
                </div>
                
                <div className="border-t border-gray-200 pt-3 sm:pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg sm:text-xl font-bold text-gray-900">Total</span>
                    <span className="text-lg sm:text-xl font-bold text-gradient">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={checkout}
                disabled={checkoutLoading}
                className="btn-primary w-full py-3 sm:py-3.5 text-sm sm:text-base"
              >
                {checkoutLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="h-5 w-5 sm:h-6 sm:w-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Processing...
                  </div>
                ) : (
                  <>
                    <svg className="h-5 w-5 sm:h-6 sm:w-6 mr-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    Proceed to Checkout
                  </>
                )}
              </button>

              <div className="mt-4 sm:mt-6 text-center">
                <p className="text-xs sm:text-sm text-gray-500">
                  or{' '}
                  <button
                    onClick={() => window.history.back()}
                    className="text-purple-600 hover:text-purple-700 font-medium"
                  >
                    Continue Shopping
                  </button>
                </p>
              </div>

              {/* Security Badges */}
              <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
                <p className="text-xs sm:text-sm text-gray-500 text-center mb-3">Secure & Trusted</p>
                <div className="flex justify-center space-x-4">
                  <div className="h-6 w-10 sm:h-7 sm:w-12 bg-gradient-to-r from-purple-100 to-pink-100 rounded flex items-center justify-center">
                    <span className="text-xs font-bold text-purple-600">SSL</span>
                  </div>
                  <div className="h-6 w-10 sm:h-7 sm:w-12 bg-gradient-to-r from-purple-100 to-pink-100 rounded flex items-center justify-center">
                    <span className="text-xs font-bold text-purple-600">🔒</span>
                  </div>
                  <div className="h-6 w-10 sm:h-7 sm:w-12 bg-gradient-to-r from-purple-100 to-pink-100 rounded flex items-center justify-center">
                    <span className="text-xs font-bold text-purple-600">100%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
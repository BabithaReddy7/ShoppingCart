import React, { useState, useEffect } from 'react';
import api from '../api/api';

const ItemList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingItemId, setAddingItemId] = useState(null);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        const response = await api.get('/items');
        setItems(response.data);
      } catch (error) {
        console.error('Error fetching items:', error);
        alert('Failed to load products.');
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  const addToCart = async (itemId) => {
    try {
      setAddingItemId(itemId);
      await api.post('/carts', { itemId });
      alert('🎉 Item added to cart successfully!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add item to cart.');
    } finally {
      setAddingItemId(null);
    }
  };

  if (loading) {
    return (
      <div className="container-responsive py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="text-center animate-pulse">
          <div className="h-8 w-48 sm:h-10 sm:w-64 md:h-12 md:w-80 bg-gradient-to-r from-purple-200 to-pink-200 rounded-lg mx-auto mb-6"></div>
          <div className="h-4 w-32 sm:h-5 sm:w-40 md:h-6 md:w-48 bg-gray-200 rounded mx-auto mb-12"></div>
          
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 rounded-xl h-48 sm:h-56 md:h-64 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-3"></div>
                <div className="flex justify-between">
                  <div className="h-6 w-20 bg-gray-200 rounded"></div>
                  <div className="h-8 w-24 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-responsive py-6 sm:py-8 md:py-10 lg:py-12">
      {/* Hero Section */}
      <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16 animate-fade-in">
        <h1 className="heading-2 text-gray-900 mb-3 sm:mb-4">
          Discover Amazing Products
        </h1>
        <p className="body-large text-gray-600 max-w-2xl mx-auto">
          Browse our carefully curated collection of premium items designed to elevate your lifestyle
        </p>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8 md:mb-10">
        {[
          { label: 'Products', value: items.length },
          { label: 'Categories', value: '7+' },
          { label: 'Rating', value: '4.8⭐' },
          { label: 'Shipping', value: 'FREE' },
        ].map((stat, index) => (
          <div 
            key={stat.label} 
            className="card text-center p-3 sm:p-4 animate-slide-down"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gradient mb-1">{stat.value}</div>
            <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
        {items.map((item, index) => (
          <div 
            key={item._id} 
            className="card group animate-fade-in hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Product Image */}
            <div className="relative overflow-hidden rounded-xl mb-4">
              <div className="aspect-w-1 aspect-h-1 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 sm:h-52 md:h-56 object-cover object-center group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-48 sm:h-52 md:h-56 flex items-center justify-center">
                    <svg className="h-16 w-16 sm:h-20 sm:w-20 text-purple-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}
              </div>
              
              {/* Category Badge */}
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                  New
                </span>
              </div>
              
              {/* Quick Add Button */}
              <button
                onClick={() => addToCart(item._id)}
                disabled={addingItemId === item._id}
                className="absolute top-3 right-3 h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300"
                title="Add to cart"
              >
                {addingItemId === item._id ? (
                  <div className="h-4 w-4 sm:h-5 sm:w-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <svg className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                )}
              </button>
            </div>

            {/* Product Info */}
            <div className="p-3 sm:p-4">
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 mb-1 sm:mb-2 line-clamp-1">
                {item.name}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4 line-clamp-2 min-h-[2.5rem]">
                {item.description || 'Premium quality product with exceptional features.'}
              </p>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-gradient">
                    ${item.price.toFixed(2)}
                  </div>
                  <div className="flex items-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <svg 
                        key={i} 
                        className={`h-3 w-3 sm:h-4 sm:w-4 ${i < 4 ? 'text-yellow-400' : 'text-gray-300'}`}
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="text-xs text-gray-500 ml-1">(24)</span>
                  </div>
                </div>
                
                <button
                  onClick={() => addToCart(item._id)}
                  disabled={addingItemId === item._id}
                  className="btn-primary px-3 sm:px-4 py-2 text-xs sm:text-sm flex items-center whitespace-nowrap"
                >
                  {addingItemId === item._id ? (
                    <>
                      <div className="h-3 w-3 sm:h-4 sm:w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Adding...
                    </>
                  ) : (
                    <>
                      <svg className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      Add to Cart
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State (if no items) */}
      {items.length === 0 && (
        <div className="text-center py-16 sm:py-20 md:py-24">
          <div className="h-24 w-24 sm:h-32 sm:w-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-50 to-pink-50 flex items-center justify-center">
            <svg className="h-12 w-12 sm:h-16 sm:w-16 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <h2 className="heading-2 text-gray-900 mb-3">No Products Available</h2>
          <p className="body-regular text-gray-600 mb-8">Check back soon for new arrivals!</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-secondary px-6 py-3"
          >
            <svg className="h-5 w-5 mr-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh Products
          </button>
        </div>
      )}
    </div>
  );
};

export default ItemList;
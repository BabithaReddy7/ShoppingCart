import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import Login from './components/Login';
import ItemList from './components/ItemList';
import Cart from './components/Cart';
import OrderHistory from './components/OrderHistory';
import Navbar from './components/Navbar';

const AppContent = () => {
  const { isAuthenticated, loading } = useAuth();
  const [currentView, setCurrentView] = useState('items');

  const navigateTo = (view) => {
    setCurrentView(view);
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
        <div className="text-xl sm:text-2xl md:text-3xl font-semibold text-gradient animate-pulse">
          Loading Application...
        </div>
        <div className="mt-4 sm:mt-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      
      <main className="flex-grow container-responsive py-4 xs:py-6 sm:py-8 md:py-10 lg:py-12">
        <div className="animate-fade-in">
          {currentView === 'items' && <ItemList />}
          {currentView === 'cart' && <Cart navigateTo={navigateTo} />}
          {currentView === 'orders' && <OrderHistory />}
        </div>
      </main>

      <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200/50">
        <div className="container-responsive py-8 sm:py-10 md:py-12 lg:py-14">
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10">
            <div className="animate-slide-down" style={{ animationDelay: '100ms' }}>
              <h3 className="text-xs xs:text-sm sm:text-base font-semibold text-gray-600 tracking-wider uppercase mb-3 sm:mb-4">Shop</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li><a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">New Arrivals</a></li>
                <li><a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">Best Sellers</a></li>
                <li><a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">Sale</a></li>
                <li><a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">Categories</a></li>
              </ul>
            </div>
            <div className="animate-slide-down" style={{ animationDelay: '200ms' }}>
              <h3 className="text-xs xs:text-sm sm:text-base font-semibold text-gray-600 tracking-wider uppercase mb-3 sm:mb-4">Customer Service</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li><a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">Contact Us</a></li>
                <li><a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">Shipping & Returns</a></li>
                <li><a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">FAQ</a></li>
                <li><a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">Size Guide</a></li>
              </ul>
            </div>
            <div className="animate-slide-down" style={{ animationDelay: '300ms' }}>
              <h3 className="text-xs xs:text-sm sm:text-base font-semibold text-gray-600 tracking-wider uppercase mb-3 sm:mb-4">About</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li><a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">Our Story</a></li>
                <li><a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">Careers</a></li>
                <li><a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">Press</a></li>
                <li><a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">Sustainability</a></li>
              </ul>
            </div>
            <div className="animate-slide-down" style={{ animationDelay: '400ms' }}>
              <h3 className="text-xs xs:text-sm sm:text-base font-semibold text-gray-600 tracking-wider uppercase mb-3 sm:mb-4">Connect</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">Facebook</a>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.213c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                  <a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">Twitter</a>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  <a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">Newsletter</a>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                  <a href="#" className="text-xs xs:text-sm sm:text-base text-gray-500 hover:text-purple-600 transition-colors duration-200">GitHub</a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 sm:mt-12 md:mt-16 pt-6 sm:pt-8 border-t border-gray-200/50">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                  <svg className="h-4 w-4 sm:h-5 sm:w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <span className="text-lg sm:text-xl font-bold text-gradient">ShopEase</span>
              </div>
              
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                <a href="#" className="text-xs xs:text-sm text-gray-500 hover:text-purple-600 transition-colors duration-200">Privacy Policy</a>
                <a href="#" className="text-xs xs:text-sm text-gray-500 hover:text-purple-600 transition-colors duration-200">Terms of Service</a>
                <a href="#" className="text-xs xs:text-sm text-gray-500 hover:text-purple-600 transition-colors duration-200">Cookie Policy</a>
                <a href="#" className="text-xs xs:text-sm text-gray-500 hover:text-purple-600 transition-colors duration-200">Accessibility</a>
              </div>
              
              <div className="text-center sm:text-right">
                <p className="text-xs xs:text-sm text-gray-500">
                  &copy; {new Date().getFullYear()} ShopEase, Inc. All rights reserved.
                </p>
                <p className="text-xs xs:text-sm text-gray-400 mt-1">
                  Made with <span className="text-red-500">❤</span> for shoppers everywhere
                </p>
              </div>
            </div>
          </div>
          
          {/* Payment methods */}
          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-200/50">
            <p className="text-xs xs:text-sm text-gray-500 text-center mb-4">We accept</p>
            <div className="flex justify-center flex-wrap gap-3 sm:gap-4">
              {['visa', 'mastercard', 'paypal', 'apple-pay', 'google-pay'].map((method) => (
                <div key={method} className="h-8 w-12 sm:h-10 sm:w-16 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-xs font-medium text-gray-500 uppercase">{method}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
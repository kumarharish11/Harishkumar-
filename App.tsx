import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import CartDrawer from './pages/Cart';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import { StoreProvider } from './context/StoreContext';

const Footer: React.FC = () => (
  <footer className="bg-brand-900 text-brand-100 py-12">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h3 className="font-serif text-2xl mb-4">LUMIÈRE</h3>
        <p className="text-sm text-brand-300">Curating the world's finest olfactory experiences.</p>
      </div>
      <div>
        <h4 className="font-bold mb-4">Shop</h4>
        <ul className="space-y-2 text-sm text-brand-300">
          <li>Best Sellers</li>
          <li>New Arrivals</li>
          <li>Gift Sets</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-4">Support</h4>
        <ul className="space-y-2 text-sm text-brand-300">
          <li>Contact Us</li>
          <li>Shipping Policy</li>
          <li>Returns</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-4">Stay Connected</h4>
        <div className="flex space-x-4">
          {/* Social icons placeholders */}
          <div className="w-8 h-8 bg-brand-800 rounded-full"></div>
          <div className="w-8 h-8 bg-brand-800 rounded-full"></div>
        </div>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <StoreProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <CartDrawer />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
};

export default App;

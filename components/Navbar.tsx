import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, User as UserIcon, LogOut, LayoutDashboard } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Navbar: React.FC = () => {
  const { itemCount, setIsCartOpen, user, logout } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? "text-brand-800 font-semibold" : "text-gray-600 hover:text-brand-700";

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-brand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Mobile Menu Button */}
          <div className="flex items-center sm:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-500 hover:text-brand-700 focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center justify-center flex-1 sm:flex-none sm:justify-start">
            <Link to="/" className="font-serif text-2xl text-brand-900 tracking-wider">
              LUMIÈRE
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden sm:flex sm:space-x-8">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/shop" className={isActive('/shop')}>Shop</Link>
            <Link to="/about" className={isActive('/about')}>About</Link>
            {user?.isAdmin && (
               <Link to="/admin" className="text-emerald-700 font-medium flex items-center gap-1">
                 <LayoutDashboard size={16} /> Admin
               </Link>
            )}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <Link to="/shop" className="text-gray-400 hover:text-brand-600 hidden sm:block">
              <Search size={20} />
            </Link>
            
            <div className="relative group">
               {user ? (
                 <button onClick={logout} className="text-gray-600 hover:text-red-600 flex items-center gap-2" title="Logout">
                    <LogOut size={20} />
                    <span className="text-xs hidden md:block">{user.name}</span>
                 </button>
               ) : (
                 <Link to="/login" className="text-gray-600 hover:text-brand-700">
                   <UserIcon size={20} />
                 </Link>
               )}
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative text-gray-600 hover:text-brand-700"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="sm:hidden bg-white border-t border-gray-100">
          <div className="pt-2 pb-4 space-y-1">
            <Link to="/" className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-brand-50" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link to="/shop" className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-brand-50" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
            {user?.isAdmin && (
                <Link to="/admin" className="block px-4 py-2 text-base font-medium text-emerald-700 hover:bg-brand-50" onClick={() => setIsMobileMenuOpen(false)}>Admin Dashboard</Link>
            )}
            {user ? (
                <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-base font-medium text-red-600 hover:bg-red-50">Logout ({user.name})</button>
            ) : (
                <Link to="/login" className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-brand-50" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

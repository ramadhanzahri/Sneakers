import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, Moon, Sun, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export function Navbar({ isDarkMode, toggleDarkMode }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  const isHomePage = location.pathname === '/';
  const currentPath = location.pathname;

  // Helper to check if nav link should be active
  const isActive = (href: string) => {
    if (href === '/') return currentPath === '/';
    return currentPath.startsWith(href);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/', icon: null },
    { label: 'Dashboard', href: '/dashboard', icon: null },
    { label: 'Men', href: '/men', icon: null },
    { label: 'Women', href: '/women', icon: null },
    { label: 'Kids', href: '/kids', icon: null },
    { label: 'Sale', href: '/sale', icon: null },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled || !isHomePage
          ? 'bg-white/90 dark:bg-[#0f1117]/90 backdrop-blur-md border-outline-variant/30 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] py-4'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-8 flex justify-between items-center">
        {/* Brand Logo */}
        <Link
          to="/"
          className={`text-2xl font-extrabold tracking-tighter ${isScrolled || !isHomePage ? 'text-on-surface' : 'text-white'} transition-colors`}
        >
          SOLESTREET
        </Link>

        {/* Navigation Links (Desktop) */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                to={item.href}
                className={`font-sans tracking-tight text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95 ${
                  active
                    ? 'text-primary-container border-b-2 border-primary-container pb-1'
                    : isScrolled || !isHomePage
                      ? 'text-on-surface-variant hover:text-on-surface'
                      : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Trailing Icons */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-full hover:scale-105 transition-all duration-200 active:scale-95 ${
              isScrolled || !isHomePage ? 'text-on-surface-variant hover:text-on-surface hover:bg-surface-variant' : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className={`p-2 rounded-full hover:scale-105 transition-all duration-200 active:scale-95 relative ${
            isScrolled || !isHomePage ? 'text-on-surface-variant hover:text-on-surface hover:bg-surface-variant' : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}>
            <User size={20} />
          </button>

          <Link
            to="/cart"
            className={`p-2 rounded-full hover:scale-105 transition-all duration-200 active:scale-95 relative ${
              isScrolled || !isHomePage ? 'text-on-surface-variant hover:text-on-surface hover:bg-surface-variant' : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <ShoppingCart size={20} />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute top-0 right-0 bg-primary-container text-on-primary-container text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-full hover:scale-105 transition-all duration-200 active:scale-95 ${
              isScrolled || !isHomePage ? 'text-on-surface-variant hover:text-on-surface hover:bg-surface-variant' : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-surface border-b border-outline-variant/30 overflow-hidden"
          >
            <div className="px-8 py-4 flex flex-col space-y-4">
              {navLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={`font-sans tracking-tight text-base font-medium ${
                      active ? 'text-primary-container' : 'text-on-surface'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link to="/cart" className="font-sans tracking-tight text-base font-medium text-on-surface flex items-center gap-2">
                <ShoppingCart size={18} /> Cart ({totalItems})
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
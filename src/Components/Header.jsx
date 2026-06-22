import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import logo from "../assets/logo.png"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Navigation items exactly mapped to the Max Volume Content Document
  const navItems = [
    { title: 'Home', path: '/' },
    { title: 'The Problem', path: '/the-problem' },
    { title: 'The Company', path: '/the-company' },
    { title: 'Product Stage', path: '/product-stage' },
    { title: 'Who We Work With', path: '/who-we-work-with' },
  ];

  // Close mobile menu automatically when a route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-sm font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section - Matte, Non-shiny, Professional Engineering Aesthetic */}
          <Link to="/" className="flex items-center gap-2 group">
            <img src={logo} className='h-11' alt="" />
            <div className="flex flex-col mt-2">
              <span className="font-bold text-lg leading-none text-slate-900 tracking-tight">
                LANDWORTH
              </span>
              <span className="text-[10px] font-semibold text-slate-500 tracking-widest uppercase mt-0.5">
                Estates
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.title}
                to={item.path}
                className="text-[14px] font-medium text-slate-600 hover:text-[#2563eb] transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          {/* Reach Us / CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="/reach-us"
              className="bg-[#2563eb] text-white px-5 py-2.5 rounded text-[14px] font-medium hover:bg-blue-700 transition-colors shadow-sm inline-flex items-center justify-center"
            >
              Reach Us
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-md focus:outline-none transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown (Framer Motion) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 shadow-lg">
              <Link
                to="/"
                className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-[#2563eb] hover:bg-slate-50 rounded-md transition-colors"
              >
                Home
              </Link>
              {navItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.path}
                  className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-[#2563eb] hover:bg-slate-50 rounded-md transition-colors"
                >
                  {item.title}
                </Link>
              ))}
              <div className="pt-4 pb-2">
                <Link
                  to="/reach-us"
                  className="w-full flex justify-center bg-[#2563eb] text-white px-4 py-3 rounded text-base font-medium hover:bg-blue-700 transition-colors"
                >
                  Reach Us
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Menu, X, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function Navbar() {
  const pathname = usePathname();
  const { openApplyModal } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Programmes', href: '/programmes' },
    { name: 'Contact', href: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close sidebar on path change
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#002244]/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-[#003366] py-4 shadow-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-0.5 shadow-md group-hover:scale-105 transition-transform duration-200 overflow-hidden">
                <img src="/crest.png" alt="Venite University Crest" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="text-xl font-bold uppercase tracking-tight block text-white leading-none font-sans">
                  Venite
                </span>
                <span className="text-[10px] tracking-widest opacity-80 uppercase block mt-0.5 text-sky-400 font-semibold">
                  University
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative text-xs font-semibold uppercase tracking-wider transition duration-200 ${
                      isActive
                        ? 'text-sky-400'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-sky-400"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Action Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={openApplyModal}
                className="bg-sky-500 hover:bg-sky-400 text-white transition-all duration-300 px-6 py-2 rounded-full text-sm font-bold shadow-md hover:scale-[1.03] active:scale-[0.98]"
              >
                Apply Now
              </button>
            </div>

            {/* Mobile menu toggle */}
            <div className="flex md:hidden items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl border border-white/20 text-white bg-white/10 hover:bg-white/20 transition"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Sidebar) */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            />

            {/* Menu panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl flex flex-col z-10 border-l border-slate-100"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-slate-50">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center p-0.5 shadow-sm overflow-hidden">
                    <img src="/crest.png" alt="Crest" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <span className="text-base font-bold text-blue-950 tracking-wider block">VENITE</span>
                    <span className="text-[9px] font-bold text-sky-500 tracking-widest block -mt-1">UNIVERSITY</span>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Drawer Links */}
              <div className="flex-1 overflow-y-auto py-6 px-6 space-y-4">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl font-semibold transition ${
                        isActive
                          ? 'bg-sky-50 text-[#003366]'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-blue-950'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowRight className={`h-4 w-4 transition-transform duration-200 ${isActive ? 'translate-x-1 text-[#003366]' : 'text-slate-400'}`} />
                    </Link>
                  );
                })}
              </div>

              {/* Drawer Footer */}
              <div className="p-6 border-t border-slate-100 bg-slate-50">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    openApplyModal();
                  }}
                  className="w-full py-3 bg-[#003366] hover:bg-[#002244] text-white font-bold rounded-xl shadow-md transition flex items-center justify-center space-x-2"
                >
                  <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center p-0.5 overflow-hidden">
                    <img src="/crest.png" alt="Crest" className="w-full h-full object-contain" />
                  </div>
                  <span>Apply Now</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

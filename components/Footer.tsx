'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { GraduationCap, Mail, Send, Phone, MapPin, Clock, Facebook, Instagram, Linkedin, Twitter, Youtube, ArrowUp } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-[#f8fafc] text-slate-600 border-t border-slate-200">
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Logo & Vision */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-0.5 shadow-md border border-slate-100 group-hover:scale-105 transition-transform duration-200 overflow-hidden">
                <img src="/crest.png" alt="Venite University Crest" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="text-xl font-bold uppercase tracking-tight block text-[#003366] leading-none font-sans">
                  Venite
                </span>
                <span className="text-[10px] tracking-widest uppercase block mt-0.5 text-sky-600 font-semibold">
                  University
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500">
              Inspiring Innovation, Leadership, and Excellence. Venite University is a premier institution dedicated to cultivating global leaders and groundbreaking discoveries.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-lg bg-slate-200/60 hover:bg-[#003366] hover:text-white flex items-center justify-center transition duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-lg bg-slate-200/60 hover:bg-pink-600 hover:text-white flex items-center justify-center transition duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-lg bg-slate-200/60 hover:bg-blue-700 hover:text-white flex items-center justify-center transition duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-lg bg-slate-200/60 hover:bg-sky-500 hover:text-white flex items-center justify-center transition duration-200"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-lg bg-slate-200/60 hover:bg-red-600 hover:text-white flex items-center justify-center transition duration-200"
                aria-label="YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-[#003366] font-bold text-base uppercase tracking-wider mb-6 pb-2 border-b border-sky-500/20">
              Quick Links
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link href="/" className="hover:text-sky-600 transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-sky-600 transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/programmes" className="hover:text-sky-600 transition-colors duration-200">
                  Programmes
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sky-600 transition-colors duration-200">
                  Contact & Support
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-sky-600 transition-colors duration-200">
                  Admissions Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div>
            <h4 className="text-[#003366] font-bold text-base uppercase tracking-wider mb-6 pb-2 border-b border-sky-500/20">
              Contact Details
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-sky-500 mr-3 flex-shrink-0 mt-0.5" />
                <span>KM 2, Ayetoro Road, Iloro Ekiti, Ekiti State, Nigeria</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-sky-500 mr-3 flex-shrink-0" />
                <span>+234 (1) 555-0199</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-sky-500 mr-3 flex-shrink-0" />
                <span>admissions@venite.edu.ng</span>
              </li>
              <li className="flex items-start">
                <Clock className="h-5 w-5 text-sky-500 mr-3 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-slate-700">Office Hours:</span>
                  <span className="block text-xs">Mon - Fri: 8:00 AM - 5:00 PM</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="text-[#003366] font-bold text-base uppercase tracking-wider mb-6 pb-2 border-b border-sky-500/20">
              Newsletter
            </h4>
            <p className="text-sm leading-relaxed mb-4">
              Subscribe to get the latest research updates, academic event details, and campus news.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-white border border-slate-200 focus:border-sky-500 rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none transition duration-200 placeholder-slate-400 shadow-sm"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3.5 bg-[#003366] hover:bg-sky-600 text-white rounded-md transition duration-200 flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
              {error && <p className="text-xs text-red-500">{error}</p>}
              {subscribed && (
                <p className="text-xs text-emerald-600 font-semibold bg-emerald-50 p-2 rounded border border-emerald-200">
                  Subscribed successfully! Thank you.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Lower Footer section */}
      <div className="bg-white py-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] uppercase tracking-widest text-slate-400">
          <div>&copy; {currentYear} Venite University. All Rights Reserved.</div>
          <div className="flex gap-6 flex-wrap justify-center text-slate-500">
            <span className="text-[#003366] font-black">Admissions</span>
            <span>Library</span>
            <span>Student Portal</span>
            <Link href="/contact" className="hover:text-sky-600 transition-colors">
              Privacy Policy
            </Link>
          </div>
          <div className="flex gap-3 items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-600 font-bold">Admissions Open</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

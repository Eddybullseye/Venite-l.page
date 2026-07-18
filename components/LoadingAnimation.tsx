'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap } from 'lucide-react';

export default function LoadingAnimation() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 bg-slate-950 z-50 flex flex-col items-center justify-center text-center"
        >
          <div className="relative">
            {/* Spinning Rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
              className="w-24 h-24 rounded-full border-4 border-t-yellow-400 border-r-blue-900 border-b-yellow-400 border-l-blue-900"
            />
            {/* Centered Logo */}
            <div className="absolute inset-0 flex items-center justify-center text-yellow-400">
              <GraduationCap className="h-10 w-10 animate-bounce" />
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-6"
          >
            <h1 className="text-2xl font-bold tracking-widest text-white uppercase font-sans">
              Venite
            </h1>
            <p className="text-xs uppercase tracking-[0.3em] text-yellow-400 font-semibold mt-1">
              University
            </p>
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="h-1 bg-yellow-400 rounded-full mt-5"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, GraduationCap, Send, BookOpen, User, Mail, Phone, Calendar } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function ApplyModal() {
  const { isApplyModalOpen, closeApplyModal } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    programme: 'Computer Science',
    level: 'Undergraduate',
    startTerm: 'Fall 2026',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [trackingId, setTrackingId] = useState('');

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{8,15}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTrackingId(`VU-2026-${Math.floor(100000 + Math.random() * 900000)}`);
    }, 1800);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      programme: 'Computer Science',
      level: 'Undergraduate',
      startTerm: 'Fall 2026',
      notes: '',
    });
    setErrors({});
    setIsSubmitted(false);
    closeApplyModal();
  };

  return (
    <AnimatePresence>
      {isApplyModalOpen && (
        <div id="apply-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleReset}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col border border-slate-100"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#002244] to-[#003366] px-6 py-5 text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <GraduationCap className="h-7 w-7 text-sky-400" />
                <div>
                  <h3 className="text-xl font-bold tracking-tight">Application Portal</h3>
                  <p className="text-xs text-blue-200">Start your premium academic journey today</p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="p-1.5 rounded-full hover:bg-white/10 transition duration-200 text-blue-100 hover:text-white"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center">
                        <User className="h-4 w-4 mr-1.5 text-sky-600" /> Full Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm transition focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-slate-200 focus:border-[#003366] focus:ring-sky-100'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center">
                        <Mail className="h-4 w-4 mr-1.5 text-sky-600" /> Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm transition focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-slate-200 focus:border-[#003366] focus:ring-sky-100'
                        }`}
                        placeholder="johndoe@example.com"
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center">
                        <Phone className="h-4 w-4 mr-1.5 text-sky-600" /> Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm transition focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-slate-200 focus:border-[#003366] focus:ring-sky-100'
                        }`}
                        placeholder="+234 801 234 5678"
                      />
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>

                    {/* Study Level */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center">
                        <GraduationCap className="h-4 w-4 mr-1.5 text-sky-600" /> Level of Study
                      </label>
                      <select
                        value={formData.level}
                        onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-sky-100"
                      >
                        <option value="Undergraduate">Undergraduate</option>
                        <option value="Postgraduate (Masters)">Postgraduate (Masters)</option>
                        <option value="Postgraduate (PhD)">Postgraduate (PhD)</option>
                        <option value="Professional Certification">Professional Certification</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Programme */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center">
                        <BookOpen className="h-4 w-4 mr-1.5 text-sky-600" /> Programme of Choice
                      </label>
                      <select
                        value={formData.programme}
                        onChange={(e) => setFormData({ ...formData, programme: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-sky-100"
                      >
                        <option value="Computer Science">Computer Science</option>
                        <option value="Medicine">Medicine & Surgery</option>
                        <option value="Nursing">Nursing Science</option>
                        <option value="Pharmacy">Pharmacy</option>
                        <option value="Law">Law (LL.B)</option>
                        <option value="Accounting">Accounting</option>
                        <option value="Economics">Economics</option>
                        <option value="Engineering">Engineering (Civil/Mech/Elec)</option>
                        <option value="Mass Communication">Mass Communication</option>
                        <option value="MBA">MBA (Business Administration)</option>
                        <option value="MSc Computer Science">MSc Computer Science</option>
                        <option value="PhD Data Science">PhD Data Science</option>
                      </select>
                    </div>

                    {/* Entry Term */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center">
                        <Calendar className="h-4 w-4 mr-1.5 text-sky-600" /> Start Term
                      </label>
                      <select
                        value={formData.startTerm}
                        onChange={(e) => setFormData({ ...formData, startTerm: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-sky-100"
                      >
                        <option value="Fall 2026">Fall Semester (September 2026)</option>
                        <option value="Spring 2027">Spring Semester (January 2027)</option>
                        <option value="Summer 2027">Summer Semester (May 2027)</option>
                      </select>
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Academic Background & Notes
                    </label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-sky-100"
                      placeholder="Briefly state your academic background, honors, and any questions you have."
                    />
                  </div>

                  {/* Notice */}
                  <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    By submitting this form, you authorize Venite University to process your personal data in accordance with our Privacy Policy.
                  </p>

                  {/* Buttons */}
                  <div className="flex justify-end space-x-3 pt-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition duration-200"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-2.5 bg-gradient-to-r from-[#002244] to-[#003366] hover:from-[#001122] hover:to-[#002244] text-white font-semibold rounded-xl text-sm shadow-md transition duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Submit Application</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-10 px-4"
                >
                  <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-emerald-50 text-emerald-500 mb-6">
                    <CheckCircle className="h-12 w-12" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-2">Application Received!</h4>
                  <p className="text-slate-600 max-w-md mx-auto mb-6 text-sm">
                    Thank you, <span className="font-bold text-slate-800">{formData.name}</span>. Your application for <span className="font-bold text-slate-800">{formData.programme}</span> has been received successfully.
                  </p>

                  <div className="bg-sky-50 border border-sky-100/50 rounded-xl p-5 max-w-sm mx-auto mb-8">
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Your Application Reference</p>
                    <p className="text-xl font-mono font-bold text-[#003366] tracking-wider">{trackingId}</p>
                    <p className="text-xs text-slate-400 mt-2">Write down this reference ID to track your admission status.</p>
                  </div>

                  <p className="text-xs text-slate-500 max-w-sm mx-auto mb-6">
                    A confirmation email has been sent to <span className="font-semibold text-slate-700">{formData.email}</span>. Our Admissions Office will review your profile and contact you within 3-5 business days.
                  </p>

                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 bg-[#003366] hover:bg-[#002244] text-white text-sm font-semibold rounded-xl transition duration-200 shadow-md"
                  >
                    Done
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

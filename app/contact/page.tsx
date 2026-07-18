'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  HelpCircle,
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  User,
  MessageSquare,
} from 'lucide-react';

export default function ContactPage() {
  // Contact Form State
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'When do admissions close for the Fall 2026 semester?',
      a: 'Admissions applications for the Fall 2026 semester will remain active until August 31, 2026. Late applicants may be pushed to the Spring 2027 academic term.',
    },
    {
      q: 'Are your degree programmes internationally accredited?',
      a: 'Yes, all programmes at Venite University are fully accredited by the National Universities Commission (NUC). Additionally, our engineering, computing, clinical, and law schools carry independent professional board certifications.',
    },
    {
      q: 'Do you offer online or hybrid learning models?',
      a: 'While our undergraduate studies are primarily on-campus and highly practical, our postgraduate (MSc, MBA) and professional certification programmes offer flexible evening, weekend, and hybrid digital setups.',
    },
    {
      q: 'Can school fees be paid in multiple installments?',
      a: 'Absolutely. Parents or students may register for our flexible school fees installment plan, which splits tuition into up to three payments over the academic semester.',
    },
    {
      q: 'How do I apply for the Vice-Chancellor merit scholarship?',
      a: 'During the online application process, select "Apply for Scholarship" and upload your official high school transcripts and O-Level credits. Straight-A candidates are shortlisted automatically.',
    },
  ];

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = 'Your name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{8,15}$/.test(form.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!form.subject.trim()) newErrors.subject = 'Subject is required';
    if (!form.message.trim()) newErrors.message = 'Please write your message';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleFormReset = () => {
    setForm({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div className="relative w-full">
      {/* Page Header banner */}
      <section className="relative bg-gradient-to-r from-[#002244] to-[#003366] py-24 text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-15" style={{ backgroundImage: `url('https://picsum.photos/seed/contact-banner/1200/400')` }} />
        {/* Brand Crest Watermark */}
        <div className="absolute right-0 bottom-0 md:right-10 md:bottom-2 w-48 h-48 md:w-64 md:h-64 opacity-[0.06] pointer-events-none z-0 mix-blend-luminosity">
          <img src="/crest.png" alt="Venite University Crest" className="w-full h-full object-contain" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 pt-10">
          <span className="text-sky-400 text-xs sm:text-sm font-extrabold uppercase tracking-widest block font-mono">Connect With Us</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-sans tracking-tight">Contact & Support</h1>
          <p className="text-slate-200 text-base sm:text-lg font-light max-w-2xl mx-auto leading-relaxed">
            Reach our admissions, academic, or support departments. We are online and happy to assist you.
          </p>
        </div>
      </section>

      {/* 1. CONTACT GRID (Details & Form) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Details Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#003366] font-sans tracking-tight">University Contacts</h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Have questions about courses, dorm accommodations, tuition bills, or admissions? Reach our specialized helpdesks directly or drop a line through the form.
                </p>
              </div>

              {/* Cards list */}
              <div className="space-y-4">
                {/* Map Details */}
                <div className="bg-white/60 backdrop-blur-sm p-5 rounded-3xl border border-slate-200/50 flex items-start space-x-4 shadow-sm">
                  <div className="h-10 w-10 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-1">Campus Address</h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      KM 2, Ayetoro Road, Iloro Ekiti, Ekiti State, Nigeria
                    </p>
                  </div>
                </div>

                {/* Telephone Details */}
                <div className="bg-white/60 backdrop-blur-sm p-5 rounded-3xl border border-slate-200/50 flex items-start space-x-4 shadow-sm">
                  <div className="h-10 w-10 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-1">Phone Helpline</h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed block">
                      General: +234 (1) 555-0199
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed block">
                      Admissions: +234 (1) 555-0188
                    </p>
                  </div>
                </div>

                {/* Email Details */}
                <div className="bg-white/60 backdrop-blur-sm p-5 rounded-3xl border border-slate-200/50 flex items-start space-x-4 shadow-sm">
                  <div className="h-10 w-10 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-1">Electronic Mail</h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed block hover:text-sky-600">
                      admissions@venite.edu.ng
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed block hover:text-sky-600">
                      registry@venite.edu.ng
                    </p>
                  </div>
                </div>

                {/* Hours Details */}
                <div className="bg-white/60 backdrop-blur-sm p-5 rounded-3xl border border-slate-200/50 flex items-start space-x-4 shadow-sm">
                  <div className="h-10 w-10 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-1">Office Hours</h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      Monday - Friday: 8:00 AM - 5:00 PM UTC+1 <br />
                      Saturdays (Library Only): 9:00 AM - 2:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-3">Connect via social media</p>
                <div className="flex items-center space-x-3">
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className="h-10 w-10 bg-slate-100 hover:bg-[#003366] hover:text-white text-slate-500 rounded-xl flex items-center justify-center transition">
                    <Facebook className="h-4.5 w-4.5" />
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="h-10 w-10 bg-slate-100 hover:bg-pink-600 hover:text-white text-slate-500 rounded-xl flex items-center justify-center transition">
                    <Instagram className="h-4.5 w-4.5" />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="h-10 w-10 bg-slate-100 hover:bg-blue-700 hover:text-white text-slate-500 rounded-xl flex items-center justify-center transition">
                    <Linkedin className="h-4.5 w-4.5" />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noreferrer" className="h-10 w-10 bg-slate-100 hover:bg-sky-500 hover:text-white text-slate-500 rounded-xl flex items-center justify-center transition">
                    <Twitter className="h-4.5 w-4.5" />
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer" className="h-10 w-10 bg-slate-100 hover:bg-red-600 hover:text-white text-slate-500 rounded-xl flex items-center justify-center transition">
                    <Youtube className="h-4.5 w-4.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7 bg-white/60 backdrop-blur-sm rounded-3xl border border-slate-200/60 p-6 sm:p-8 relative shadow-sm">
              {!isSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Send an Inquiry</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center">
                        <User className="h-4 w-4 mr-1.5 text-sky-600" /> Your Full Name
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl bg-white border text-sm focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-red-400 focus:ring-red-150'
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
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl bg-white border text-sm focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-red-400 focus:ring-red-150'
                            : 'border-slate-200 focus:border-[#003366] focus:ring-sky-100'
                        }`}
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center">
                        <Phone className="h-4 w-4 mr-1.5 text-sky-600" /> Phone Number
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl bg-white border text-sm focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-red-400 focus:ring-red-150'
                            : 'border-slate-200 focus:border-[#003366] focus:ring-sky-100'
                        }`}
                        placeholder="+234 801 234 5678"
                      />
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center">
                        <MessageSquare className="h-4 w-4 mr-1.5 text-sky-600" /> Inquiry Subject
                      </label>
                      <input
                        type="text"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl bg-white border text-sm focus:outline-none focus:ring-2 ${
                          errors.subject
                            ? 'border-red-400 focus:ring-red-150'
                            : 'border-slate-200 focus:border-[#003366] focus:ring-sky-100'
                        }`}
                        placeholder="Admissions criteria, Tuition invoice, etc."
                      />
                      {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Your Message
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={5}
                      className={`w-full px-4 py-2.5 rounded-xl bg-white border text-sm focus:outline-none focus:ring-2 ${
                        errors.message
                          ? 'border-red-400 focus:ring-red-150'
                          : 'border-slate-200 focus:border-[#003366] focus:ring-sky-100'
                      }`}
                      placeholder="Write your detailed questions or remarks..."
                    />
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-[#003366] hover:bg-[#002244] text-white font-bold rounded-xl text-sm shadow-md transition duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12 px-4"
                >
                  <div className="inline-flex items-center justify-center h-16 w-16 bg-emerald-50 text-emerald-500 rounded-full mb-5">
                    <CheckCircle className="h-10 w-10" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Message Dispatched!</h4>
                  <p className="text-sm text-slate-500 max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you for reaching out, <span className="font-semibold text-slate-800">{form.name}</span>. Your message has been routed to our Support Department.
                  </p>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto mb-8">
                    We usually respond to standard web inquiries within 12-24 business hours. An automated copy of this submission was sent to your email.
                  </p>
                  <button
                    onClick={handleFormReset}
                    className="px-6 py-2 bg-[#003366] hover:bg-[#002244] text-white text-xs font-semibold rounded-xl transition"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. FREQUENTLY ASKED QUESTIONS (Accordion) */}
      <section id="contact-faq" className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-sky-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">Academic FAQs</span>
            <h2 className="text-3xl font-extrabold text-[#003366] font-sans tracking-tight">Frequently Asked Questions</h2>
            <p className="text-slate-500 text-sm">
              Quick insights on admissions timelines, fees payment, structural accreditation, and online study models.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-white/60 backdrop-blur-sm rounded-3xl border border-slate-200/60 overflow-hidden shadow-sm">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4.5 flex items-center justify-between text-left hover:bg-slate-50/50 transition duration-200"
                  >
                    <div className="flex items-start space-x-3.5">
                      <HelpCircle className="h-5 w-5 text-sky-600 mt-0.5 flex-shrink-0" />
                      <span className="font-bold text-slate-800 text-sm sm:text-base">{faq.q}</span>
                    </div>
                    <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-500 leading-relaxed border-t border-slate-100 bg-white">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. GOOGLE MAP PLACEHOLDER */}
      <section id="campus-map" className="w-full h-96 relative border-b border-slate-200/50">
        <iframe
          src="https://maps.google.com/maps?q=KM%202,%20Ayetoro%20Road,%20Iloro%20Ekiti,%20Ekiti%20State&t=&z=14&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer"
          title="Venite University Campus Map"
          className="absolute inset-0 grayscale contrast-[1.1]"
        />
        <div className="absolute top-6 left-6 z-10 bg-white p-4 rounded-2xl shadow-lg max-w-xs border border-slate-200/60 hidden sm:block">
          <p className="font-bold text-xs uppercase tracking-wider text-[#003366] mb-1">Senate House</p>
          <p className="text-slate-500 text-xs">
            KM 2, Ayetoro Road, Iloro Ekiti, Ekiti State, Nigeria. Admissions, Registrar, and Chancellor suites.
          </p>
        </div>
      </section>
    </div>
  );
}

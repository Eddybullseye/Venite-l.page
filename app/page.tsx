'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap,
  ArrowRight,
  BookOpen,
  Award,
  Users,
  Briefcase,
  Stethoscope,
  Cpu,
  Scale,
  Palette,
  Heart,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

// Simple StatCounter component
function StatCounter({ target, suffix = '', duration = 1500, className = "text-blue-900" }: { target: number; suffix?: string; duration?: number; className?: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, target, duration]);

  return (
    <div ref={elementRef} className={`text-3xl sm:text-4xl font-extrabold font-sans ${className}`}>
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export default function HomePage() {
  const { openApplyModal } = useApp();

  // Testimonials Carousel State
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const testimonials = [
    {
      name: 'Sarah Adebayo',
      role: 'Class of 2024, B.Sc. Computer Science',
      image: 'https://picsum.photos/seed/sarah/150/150',
      text: 'My four years at Venite University were truly transformative. The state-of-the-art innovation hubs and the guidance from world-class lecturers equipped me with the skills to land a software engineering role at a global tech firm immediately after graduation.',
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Alumnus, Faculty of Medicine',
      image: 'https://picsum.photos/seed/michael/150/150',
      text: 'The rigorous clinical training and emphasis on research at Venite University set the foundation for my career in healthcare. The modern simulation labs provided hands-on experience that was invaluable.',
    },
    {
      name: 'Amara Okafor',
      role: 'Final Year, Law Student',
      image: 'https://picsum.photos/seed/amara/150/150',
      text: 'Venite University teaches leadership, not just academics. Participating in the international moot court competitions and receiving support from dedicated mentors helped me realize my potential as a legal advocate.',
    },
  ];

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(slideInterval);
  }, [testimonials.length]);

  return (
    <div className="relative w-full">
      {/* 1. HERO SECTION */}
      <section
        id="home-hero"
        className="relative min-h-[95vh] flex items-center justify-center bg-gradient-to-br from-[#002244] via-[#003366] to-[#002244] overflow-hidden pt-20"
      >
        {/* Floating animated shapes background */}
        <div className="absolute inset-0 z-0 overflow-hidden opacity-35 pointer-events-none">
          <motion.div
            animate={{
              y: [0, -40, 0],
              x: [0, 30, 0],
              rotate: [0, 360, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 left-10 w-72 h-72 rounded-full bg-sky-500/20 blur-3xl"
          />
          <motion.div
            animate={{
              y: [0, 50, 0],
              x: [0, -25, 0],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, -180, 0],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/3 left-1/3 w-60 h-60 rounded-full bg-sky-400/10 blur-2xl"
          />
        </div>

        {/* Hero Background Image Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-25 z-0"
          style={{
            backgroundImage: `url('https://picsum.photos/seed/university/1920/1080')`,
          }}
        />

        {/* Large Brand Crest Background Watermark */}
        <div className="absolute right-0 bottom-0 lg:right-10 lg:bottom-10 w-80 h-80 md:w-[450px] md:h-[450px] lg:w-[500px] lg:h-[500px] opacity-[0.07] pointer-events-none z-0 mix-blend-luminosity">
          <img
            src="/crest.png"
            alt="Venite University Crest Watermark"
            className="w-full h-full object-contain animate-pulse"
            style={{ animationDuration: '12s' }}
          />
        </div>

        {/* Hero Grid Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 text-center lg:text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text details */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center space-x-2 bg-sky-500/15 border border-sky-500/30 px-4 py-1.5 rounded-full text-sky-400 text-xs sm:text-sm font-bold tracking-wide"
              >
                <Award className="h-4 w-4 text-sky-400" />
                <span>Ranked #1 for Innovation & Graduate Employability</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.7 }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight font-sans"
              >
                Welcome to <br />
                <span className="text-sky-300 italic underline decoration-sky-500/30 underline-offset-4">
                  Venite University
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed"
              >
                Inspiring Innovation, Leadership, and Excellence. We empower the next generation of global visionaries, scholars, and leaders through immersive learning.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 pt-4"
              >
                <Link
                  href="/programmes"
                  className="w-full sm:w-auto px-8 py-3.5 bg-sky-500 text-white font-bold rounded-xl shadow-lg hover:bg-sky-400 hover:scale-[1.02] transition-all duration-300 text-center flex items-center justify-center space-x-2 text-sm uppercase tracking-wide"
                >
                  <span>Explore Programmes</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  onClick={openApplyModal}
                  className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-xl shadow-lg hover:scale-[1.02] transition-all duration-300 text-center text-sm uppercase tracking-wide flex items-center justify-center"
                >
                  Apply Now
                </button>
              </motion.div>
            </div>

            {/* Visual banner/card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="lg:col-span-5 hidden lg:block"
            >
              <div className="relative p-3 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl overflow-hidden group">
                <div className="relative h-96 w-full rounded-2xl overflow-hidden">
                  <img
                    src="https://picsum.photos/seed/students/600/800"
                    alt="Venite University Campus life"
                    className="object-cover w-full h-full transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#002244] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-6 left-6 right-6 text-left">
                    <p className="text-sky-400 text-xs uppercase tracking-widest font-extrabold mb-1">Empowering Futures</p>
                    <h3 className="text-white text-xl font-bold font-sans">A vibrant student-centric campus life</h3>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT PREVIEW & STATISTICS */}
      <section id="about-preview" className="py-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Visual blocks */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-48 rounded-2xl overflow-hidden shadow-md">
                    <img src="https://picsum.photos/seed/class/300/400" alt="Classroom" className="w-full h-full object-cover" />
                  </div>
                  <div className="h-64 rounded-3xl overflow-hidden shadow-lg bg-[#003366] text-sky-400 p-6 flex flex-col justify-between border border-white/10">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md">
                      <div className="w-6 h-6 border-4 border-[#003366] rounded-sm rotate-45 flex items-center justify-center font-bold text-xs text-[#003366]">V</div>
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg mb-1">Global Standards</h4>
                      <p className="text-slate-200 text-xs">Curriculums aligned with elite global research institutions.</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="h-64 rounded-2xl overflow-hidden shadow-lg">
                    <img src="https://picsum.photos/seed/lab/300/400" alt="Lab" className="w-full h-full object-cover" />
                  </div>
                  <div className="h-48 rounded-2xl overflow-hidden shadow-md">
                    <img src="https://picsum.photos/seed/sports/300/400" alt="Sports" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-sky-500 text-white p-5 rounded-3xl shadow-xl font-bold text-center max-w-[160px] border-4 border-white">
                <span className="block text-3xl font-extrabold text-white">20+</span>
                <span className="text-[10px] uppercase tracking-wider text-sky-100 block mt-1">Years of Excellence</span>
              </div>
            </div>

            {/* Content info */}
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-sky-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">Who We Are</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003366] font-sans tracking-tight">
                  Nurturing Extraordinary Minds
                </h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Venite University is founded on the pillars of integrity, creative scholarship, and community leadership. Located in an expansive, technologically advanced campus environment, we offer an ideal ecosystem for active study, cutting-edge research, and collaborative breakthroughs.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Our distinct education model focuses on high employability and self-reliance, ensuring that our graduates do not just search for careers, but establish industries.
              </p>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 gap-6 p-6 bg-[#003366] rounded-3xl shadow-xl text-white">
                <div>
                  <StatCounter target={15000} suffix="+" className="text-white text-3xl sm:text-4xl" />
                  <p className="text-[10px] opacity-70 uppercase tracking-widest mt-1">Active Students</p>
                </div>
                <div>
                  <StatCounter target={500} suffix="+" className="text-white text-3xl sm:text-4xl" />
                  <p className="text-[10px] opacity-70 uppercase tracking-widest mt-1">Expert Lecturers</p>
                </div>
                <div>
                  <StatCounter target={50} suffix="+" className="text-white text-3xl sm:text-4xl" />
                  <p className="text-[10px] opacity-70 uppercase tracking-widest mt-1">Accredited Programmes</p>
                </div>
                <div>
                  <StatCounter target={95} suffix="%" className="text-white text-3xl sm:text-4xl" />
                  <p className="text-[10px] opacity-70 uppercase tracking-widest mt-1">Employability Rate</p>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center space-x-2 font-bold text-[#003366] hover:text-sky-600 transition duration-200 group"
                >
                  <span>Learn more about our core values</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED FACULTIES */}
      <section id="faculties" className="py-20 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-blue-50/40 via-slate-50 to-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-sky-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">Faculties</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003366] font-sans tracking-tight">
              Centers of Academic Rigor
            </h2>
            <p className="text-slate-500 text-sm sm:text-base">
              Our academic structure is composed of specialized faculties offering market-driven, internationally relevant curriculums designed to drive growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Faculty of Medicine */}
            <div className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5 flex flex-col justify-between text-left group">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
                  <Stethoscope className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-950 group-hover:text-sky-600 transition-colors">Medicine & Surgery</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Train in world-class research labs and state hospitals, mentored by active clinical specialists and healthcare leaders.
                </p>
              </div>
              <Link href="/programmes" className="mt-6 inline-flex items-center space-x-2 text-sm font-bold text-[#003366] hover:text-sky-600 group-hover:translate-x-1 transition-all">
                <span>Explore Faculty</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Faculty of Engineering */}
            <div className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5 flex flex-col justify-between text-left group">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
                  <Cpu className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-950 group-hover:text-sky-600 transition-colors">Engineering</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Design sustainable infrastructure, complex robotic systems, and green power solutions using deep mathematical rigor and testing.
                </p>
              </div>
              <Link href="/programmes" className="mt-6 inline-flex items-center space-x-2 text-sm font-bold text-[#003366] hover:text-sky-600 group-hover:translate-x-1 transition-all">
                <span>Explore Faculty</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Faculty of Computing */}
            <div className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5 flex flex-col justify-between text-left group">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-950 group-hover:text-sky-600 transition-colors">Computing & AI</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Master machine learning algorithms, cybersecurity defense, software systems architectures, and immersive data science tools.
                </p>
              </div>
              <Link href="/programmes" className="mt-6 inline-flex items-center space-x-2 text-sm font-bold text-[#003366] hover:text-sky-600 group-hover:translate-x-1 transition-all">
                <span>Explore Faculty</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Faculty of Business */}
            <div className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5 flex flex-col justify-between text-left group">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center font-bold">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-950 group-hover:text-sky-600 transition-colors">Business Administration</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Develop executive strategies, corporate finance oversight, market positioning expertise, and scalable modern startup ecosystems.
                </p>
              </div>
              <Link href="/programmes" className="mt-6 inline-flex items-center space-x-2 text-sm font-bold text-[#003366] hover:text-sky-600 group-hover:translate-x-1 transition-all">
                <span>Explore Faculty</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Faculty of Law */}
            <div className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5 flex flex-col justify-between text-left group">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                  <Scale className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-950 group-hover:text-sky-600 transition-colors">Law & Advocacy</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Analyze legal philosophy, jurisprudence, international corporate laws, and active litigation tactics.
                </p>
              </div>
              <Link href="/programmes" className="mt-6 inline-flex items-center space-x-2 text-sm font-bold text-[#003366] hover:text-sky-600 group-hover:translate-x-1 transition-all">
                <span>Explore Faculty</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Faculty of Arts */}
            <div className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5 flex flex-col justify-between text-left group">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center font-bold">
                  <Palette className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-950 group-hover:text-sky-600 transition-colors">Humanities & Creative Arts</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Express creative mastery in literature, media, digital design, and public communication while critically analyzing human systems.
                </p>
              </div>
              <Link href="/programmes" className="mt-6 inline-flex items-center space-x-2 text-sm font-bold text-[#003366] hover:text-sky-600 group-hover:translate-x-1 transition-all">
                <span>Explore Faculty</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CAMPUS LIFE GALLERY */}
      <section id="campus-life" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-sky-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">Campus Experience</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003366] font-sans tracking-tight">
              A Vibrant, Modern Environment
            </h2>
            <p className="text-slate-500 text-sm sm:text-base">
              Education at Venite extends beyond classrooms. Discover our modern sports complexes, innovative hub labs, rich libraries, and standard comfortable hostels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Gallery Item 1 */}
            <div className="relative group overflow-hidden rounded-3xl shadow-md h-72">
              <img src="https://picsum.photos/seed/sports-campus/500/400" alt="Sports Center" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002244] via-transparent to-transparent opacity-85" />
              <div className="absolute bottom-6 left-6 text-left text-white">
                <span className="text-xs font-bold text-sky-400 uppercase tracking-widest block mb-1">Athletics & Fitness</span>
                <h4 className="text-lg font-bold">Olympic-Standard Sports Arena</h4>
              </div>
            </div>

            {/* Gallery Item 2 */}
            <div className="relative group overflow-hidden rounded-3xl shadow-md h-72 md:col-span-1 lg:col-span-2">
              <img src="https://picsum.photos/seed/hub-campus/800/400" alt="Innovation Hub" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002244] via-transparent to-transparent opacity-85" />
              <div className="absolute bottom-6 left-6 text-left text-white">
                <span className="text-xs font-bold text-sky-400 uppercase tracking-widest block mb-1">Technology</span>
                <h4 className="text-xl font-bold">Venite Innovation & Robotics Hub</h4>
              </div>
            </div>

            {/* Gallery Item 3 */}
            <div className="relative group overflow-hidden rounded-3xl shadow-md h-72 md:col-span-1 lg:col-span-2">
              <img src="https://picsum.photos/seed/library-campus/800/400" alt="Library" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002244] via-transparent to-transparent opacity-85" />
              <div className="absolute bottom-6 left-6 text-left text-white">
                <span className="text-xs font-bold text-sky-400 uppercase tracking-widest block mb-1">Knowledge Centers</span>
                <h4 className="text-xl font-bold">24/7 Digital Library & Reading Halls</h4>
              </div>
            </div>

            {/* Gallery Item 4 */}
            <div className="relative group overflow-hidden rounded-3xl shadow-md h-72">
              <img src="https://picsum.photos/seed/hostels-campus/500/400" alt="Hostels" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002244] via-transparent to-transparent opacity-85" />
              <div className="absolute bottom-6 left-6 text-left text-white">
                <span className="text-xs font-bold text-sky-400 uppercase tracking-widest block mb-1">Student Housing</span>
                <h4 className="text-lg font-bold">Eco-Friendly Smart Hostels</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS CAROUSEL */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-[#002244] to-[#003366] text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url('https://picsum.photos/seed/pattern/1000/1000')` }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-sky-400 text-xs sm:text-sm font-extrabold uppercase tracking-widest block mb-3">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-sans tracking-tight mb-12">
            What Our Scholars Say
          </h2>

          <div className="relative min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {testimonials.map(
                (test, idx) =>
                  idx === currentTestimonial && (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      transition={{ duration: 0.5 }}
                      className="space-y-6"
                    >
                      <p className="text-lg sm:text-xl md:text-2xl italic font-light leading-relaxed text-slate-100 max-w-2xl mx-auto">
                        &ldquo;{test.text}&rdquo;
                      </p>

                      <div className="flex items-center justify-center space-x-4 pt-4">
                        <div className="h-14 w-14 rounded-full overflow-hidden border-2 border-sky-400 shadow-md">
                          <img src={test.image} alt={test.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="text-left">
                          <h4 className="text-base font-bold text-white">{test.name}</h4>
                          <p className="text-xs text-sky-400 font-semibold">{test.role}</p>
                        </div>
                      </div>
                    </motion.div>
                  )
              )}
            </AnimatePresence>
          </div>

          {/* Carousel Buttons */}
          <div className="flex items-center justify-center space-x-3 mt-10">
            <button
              onClick={() =>
                setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
              }
              className="p-2 rounded-full border border-white/20 hover:bg-white/10 hover:text-white transition"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5 text-sky-400" />
            </button>
            <div className="flex space-x-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                    idx === currentTestimonial ? 'bg-sky-400 w-6' : 'bg-white/30'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
              className="p-2 rounded-full border border-white/20 hover:bg-white/10 hover:text-white transition"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5 text-sky-400" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. LATEST NEWS */}
      <section id="news" className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-sky-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">Campus News</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003366] font-sans tracking-tight">
              Updates & Announcements
            </h2>
            <p className="text-slate-500 text-sm sm:text-base">
              Stay updated with academic timelines, breakthroughs, international events, and announcements from Venite.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* News 1 */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200/50 overflow-hidden text-left hover:shadow-md transition duration-300">
              <div className="h-48 relative overflow-hidden">
                <img src="https://picsum.photos/seed/summit/400/300" alt="Global Summit" className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-[#003366] text-sky-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Event
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center space-x-3 text-slate-400 text-xs font-semibold">
                  <span className="flex items-center"><Calendar className="h-3.5 w-3.5 mr-1" /> July 15, 2026</span>
                  <span className="flex items-center"><Clock className="h-3.5 w-3.5 mr-1" /> 10:00 AM</span>
                </div>
                <h3 className="text-lg font-bold text-slate-950 hover:text-sky-600 transition-colors">
                  Annual Global Innovation & Entrepreneurship Summit 2026
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Venite is hosting over 30 tech start-up founders and corporate researchers to speak on industrial AI deployment, green tech, and scale strategy.
                </p>
                <Link href="/programmes" className="inline-flex items-center text-sm font-bold text-sky-600 hover:text-[#003366]">
                  Read article <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Link>
              </div>
            </div>

            {/* News 2 */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200/50 overflow-hidden text-left hover:shadow-md transition duration-300">
              <div className="h-48 relative overflow-hidden">
                <img src="https://picsum.photos/seed/scholar/400/300" alt="Scholarship" className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-emerald-700 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Academic
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center space-x-3 text-slate-400 text-xs font-semibold">
                  <span className="flex items-center"><Calendar className="h-3.5 w-3.5 mr-1" /> June 28, 2026</span>
                  <span className="flex items-center"><Clock className="h-3.5 w-3.5 mr-1" /> All Day</span>
                </div>
                <h3 className="text-lg font-bold text-slate-950 hover:text-sky-600 transition-colors">
                  Vice-Chancellor Merit Scholarship Applications Extended
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  The senate has approved the extension of our prestigious fully-funded merit scholarships for undergraduate entries. Applications close end of August.
                </p>
                <Link href="/programmes" className="inline-flex items-center text-sm font-bold text-sky-600 hover:text-[#003366]">
                  Read article <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Link>
              </div>
            </div>

            {/* News 3 */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200/50 overflow-hidden text-left hover:shadow-md transition duration-300">
              <div className="h-48 relative overflow-hidden">
                <img src="https://picsum.photos/seed/researcher/400/300" alt="Research grant" className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-purple-900 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Research
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center space-x-3 text-slate-400 text-xs font-semibold">
                  <span className="flex items-center"><Calendar className="h-3.5 w-3.5 mr-1" /> June 10, 2026</span>
                  <span className="flex items-center"><Clock className="h-3.5 w-3.5 mr-1" /> 02:00 PM</span>
                </div>
                <h3 className="text-lg font-bold text-slate-950 hover:text-sky-600 transition-colors">
                  Venite Lab Clinches $2.5M Renewable Energy Research Grant
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Our Faculty of Engineering clean energy team has won a major research grant from the United Nations to prototype solar-thermal power storage cells.
                </p>
                <Link href="/programmes" className="inline-flex items-center text-sm font-bold text-sky-600 hover:text-[#003366]">
                  Read article <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION (CTA) */}
      <section id="cta" className="py-20 bg-gradient-to-r from-[#002244] via-[#003366] to-[#002244] text-white text-center relative overflow-hidden">
        {/* Abstract lights background */}
        <div className="absolute inset-0 opacity-15 mix-blend-color-dodge">
          <div className="w-96 h-96 bg-sky-400 rounded-full blur-3xl absolute -top-12 -left-12 animate-pulse" />
          <div className="w-96 h-96 bg-blue-400 rounded-full blur-3xl absolute -bottom-12 right-12" />
        </div>

        {/* Crest Watermark Background */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[450px] md:h-[450px] opacity-[0.05] pointer-events-none z-0 mix-blend-luminosity">
          <img src="/crest.png" alt="Venite University Crest Watermark" className="w-full h-full object-contain" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center p-1 shadow-lg mx-auto mb-4 overflow-hidden">
            <img src="/crest.png" alt="Venite University Crest" className="w-full h-full object-contain" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-sans tracking-tight">
            Join Venite University Today
          </h2>
          <p className="text-base sm:text-lg text-blue-100 font-light max-w-2xl mx-auto leading-relaxed">
            Take the bold step towards self-reliance, innovative leadership, and absolute professional success. Our admissions are currently open for the academic term.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
            <button
              onClick={openApplyModal}
              className="w-full sm:w-auto px-8 py-3.5 bg-sky-500 hover:bg-sky-400 text-white font-extrabold rounded-xl shadow-lg transition duration-300 transform hover:scale-[1.03] uppercase text-sm tracking-wide"
            >
              Apply Now
            </button>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-3.5 bg-transparent hover:bg-white/10 border border-white/20 text-white font-bold rounded-xl transition duration-300 uppercase text-sm tracking-wide"
            >
              Contact Admissions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

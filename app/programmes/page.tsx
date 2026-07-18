'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap,
  Clock,
  BookOpen,
  ArrowRight,
  Cpu,
  Heart,
  Stethoscope,
  Pill,
  Scale,
  TrendingUp,
  DollarSign,
  Briefcase,
  FileText,
  BadgeCheck,
  ChevronDown,
  Globe,
  Award,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function ProgrammesPage() {
  const { openApplyModal } = useApp();
  const [activeCategory, setActiveCategory] = useState<'undergrad' | 'postgrad' | 'certs'>('undergrad');
  const [openSection, setOpenSection] = useState<string | null>('requirements');

  const categories = [
    { id: 'undergrad', label: 'Undergraduate Programmes' },
    { id: 'postgrad', label: 'Postgraduate (MSc, MBA, PhD)' },
    { id: 'certs', label: 'Professional Certifications' },
  ];

  const undergraduatePrograms = [
    {
      name: 'B.Sc. Computer Science',
      faculty: 'Computing & AI',
      duration: '4 Years',
      icon: Cpu,
      color: 'bg-blue-50 text-blue-900',
      desc: 'Master the principles of software engineering, artificial intelligence algorithms, complex database design, and cloud architectures.',
    },
    {
      name: 'B.Sc. Nursing Science',
      faculty: 'Clinical Sciences',
      duration: '5 Years',
      icon: Heart,
      color: 'bg-red-50 text-red-600',
      desc: 'Gain deep clinical competence, maternal healthcare insights, and critical nursing practice skills through simulation labs and hospital rounds.',
    },
    {
      name: 'Medicine & Surgery (MBBS)',
      faculty: 'Clinical Sciences',
      duration: '6 Years',
      icon: Stethoscope,
      color: 'bg-emerald-50 text-emerald-600',
      desc: 'A premium, highly rigorous medical program covering advanced human anatomy, pharmacology, clinical surgery, and medical pathology.',
    },
    {
      name: 'Doctor of Pharmacy (Pharm.D)',
      faculty: 'Pharmaceutical Sciences',
      duration: '5 Years',
      icon: Pill,
      color: 'bg-amber-50 text-amber-600',
      desc: 'Study biochemistry, drug formulation mechanics, clinical pharmacokinetics, toxicology, and global pharmaceutical research.',
    },
    {
      name: 'LL.B. Law',
      faculty: 'Law & Advocacy',
      duration: '5 Years',
      icon: Scale,
      color: 'bg-purple-50 text-purple-600',
      desc: 'Establish a solid foundation in jurisprudence, constitutional frameworks, international commercial arbitration, and active litigation.',
    },
    {
      name: 'B.Sc. Accounting',
      faculty: 'Business Administration',
      duration: '4 Years',
      icon: TrendingUp,
      color: 'bg-indigo-50 text-indigo-600',
      desc: 'Acquire corporate auditing mastery, financial reporting standards, tax accounting, and modern digital asset management.',
    },
    {
      name: 'B.Sc. Economics',
      faculty: 'Business Administration',
      duration: '4 Years',
      icon: Globe,
      color: 'bg-sky-50 text-sky-600',
      desc: 'Analyze macro-economic modeling, econometric forecasting, public finance policies, and international trade behaviors.',
    },
    {
      name: 'B.Eng. Engineering (Civil/Mech/Elec)',
      faculty: 'Engineering',
      duration: '5 Years',
      icon: Cpu,
      color: 'bg-orange-50 text-orange-600',
      desc: 'Build structures, design complex robotic loops, and construct green electricity micro-grids using industrial-grade simulators.',
    },
    {
      name: 'B.Sc. Mass Communication',
      faculty: 'Arts & Media',
      duration: '4 Years',
      icon: BookOpen,
      color: 'bg-pink-50 text-pink-600',
      desc: 'Excel in digital journalism, corporate media relations, television production, public relations, and mass communication research.',
    },
  ];

  const postgraduatePrograms = [
    {
      name: 'Masters in Business Administration (MBA)',
      faculty: 'Business Administration',
      duration: '2 Years',
      icon: Briefcase,
      color: 'bg-indigo-50 text-indigo-600',
      desc: 'Designed for corporate executives and entrepreneurs seeking expertise in venture capital, organizational design, and global market strategies.',
    },
    {
      name: 'M.Sc. Computer Science',
      faculty: 'Computing & AI',
      duration: '1.5 Years',
      icon: Cpu,
      color: 'bg-blue-50 text-blue-900',
      desc: 'Advanced curriculum covering neural networks, big data architectures, quantum computing theory, and distributed server engineering.',
    },
    {
      name: 'M.Sc. Public Health',
      faculty: 'Clinical Sciences',
      duration: '1.5 Years',
      icon: Heart,
      color: 'bg-emerald-50 text-emerald-600',
      desc: 'Analyze epidemiology patterns, environmental health hazards, health policy design, and global pandemic response models.',
    },
    {
      name: 'Ph.D. Data Science & Machine Learning',
      faculty: 'Computing & AI',
      duration: '3 Years',
      icon: Cpu,
      color: 'bg-purple-50 text-purple-600',
      desc: 'Research-focused doctoral study aiming at inventing novel algorithms, training models, and publishing papers in peer-reviewed journals.',
    },
  ];

  const certPrograms = [
    {
      name: 'Executive Leadership & Strategy',
      faculty: 'Business School',
      duration: '6 Months',
      icon: BadgeCheck,
      color: 'bg-amber-50 text-amber-600',
      desc: 'Acquire high-impact strategic alignment skills, public speaking power, and corporate diplomacy from active Fortune-500 mentors.',
    },
    {
      name: 'Advanced Cybersecurity Systems (CEH)',
      faculty: 'Computing Center',
      duration: '6 Months',
      icon: Cpu,
      color: 'bg-slate-50 text-slate-900',
      desc: 'Hands-on training in ethical hacking practices, network security auditing, vulnerability detection, and defense mitigation.',
    },
    {
      name: 'Project Management Professional (PMP)',
      faculty: 'Business School',
      duration: '3 Months',
      icon: Briefcase,
      color: 'bg-blue-50 text-blue-900',
      desc: 'Master Agile methodologies, Scrum master standards, budget forecasting frameworks, and supply-chain logistics control.',
    },
  ];

  const getActivePrograms = () => {
    switch (activeCategory) {
      case 'undergrad':
        return undergraduatePrograms;
      case 'postgrad':
        return postgraduatePrograms;
      case 'certs':
        return certPrograms;
      default:
        return undergraduatePrograms;
    }
  };

  const infoAccordion = [
    {
      id: 'requirements',
      title: 'Admission Requirements',
      icon: FileText,
      content: (
        <div className="space-y-4 text-slate-600 text-sm">
          <p className="font-semibold text-slate-800">Undergraduate Admissions:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Minimum of 5 credits in O-Level (WAEC/NECO/GCE) including English Language and Mathematics at not more than two sittings.</li>
            <li>Official high school transcripts indicating high scores in relevant subjects.</li>
            <li>Acceptable score in national tertiary entrance exams or Venite internal aptitude assessments.</li>
          </ul>
          <p className="font-semibold text-slate-800 mt-4">Postgraduate Admissions:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>A Bachelor’s degree from a recognized institution with a minimum of Second Class Lower (2.2).</li>
            <li>Academic references, detailed curriculum vitae, and a compelling Statement of Purpose outlining research interests.</li>
          </ul>
        </div>
      ),
    },
    {
      id: 'process',
      title: 'Application Process',
      icon: Clock,
      content: (
        <div className="space-y-4 text-slate-600 text-sm">
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <span className="font-bold text-slate-800">Submit Online Form:</span> Click any &quot;Apply&quot; button or open the Portal to fill in personal and academic details.
            </li>
            <li>
              <span className="font-bold text-slate-800">Upload Credentials:</span> Provide high school transcripts, O-level certs, and certificates of identity.
            </li>
            <li>
              <span className="font-bold text-slate-800">Aptitude Review:</span> Shortlisted candidates are invited for brief physical or virtual academic interviews.
            </li>
            <li>
              <span className="font-bold text-slate-800">Offer Letter:</span> Successful applicants receive official admission offer packages via email.
            </li>
          </ol>
        </div>
      ),
    },
    {
      id: 'tuition',
      title: 'Tuition & Payment Information',
      icon: DollarSign,
      content: (
        <div className="space-y-4 text-slate-600 text-sm">
          <p>
            Venite University maintains a highly transparent, non-inflationary fee structure. Tuition covers lectures, laboratory gear, and campus high-speed Wi-Fi access.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><span className="font-semibold text-slate-800">Clinical Sciences:</span> $2,500 - $3,200 per Academic Year</li>
            <li><span className="font-semibold text-slate-800">Computing & Engineering:</span> $1,800 - $2,200 per Academic Year</li>
            <li><span className="font-semibold text-slate-800">Business & Humanities:</span> $1,200 - $1,500 per Academic Year</li>
          </ul>
          <p className="text-xs bg-slate-100 p-3 rounded-lg text-slate-500">
            *Fees can be paid in flexible installations of up to 3 installments per academic semester.
          </p>
        </div>
      ),
    },
    {
      id: 'scholarships',
      title: 'Scholarships & Financial Aid',
      icon: Award,
      content: (
        <div className="space-y-4 text-slate-600 text-sm">
          <p>
            We are dedicated to ensuring that financial obstacles do not stop exceptional scholars. Venite funds over $500,000 in scholarships annually.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <span className="font-semibold text-slate-800">VC Merit Award:</span> Covers 100% tuition for students entering with straight A O-Level outcomes.
            </li>
            <li>
              <span className="font-semibold text-slate-800">Innovation Grants:</span> Geared toward students with working technology prototypes or business registrations.
            </li>
            <li>
              <span className="font-semibold text-slate-800">Sports Excellence Award:</span> Dedicated to national/regional athletic representatives entering active varsity rosters.
            </li>
          </ul>
        </div>
      ),
    },
  ];

  return (
    <div className="relative w-full">
      {/* Page Header banner */}
      <section className="relative bg-gradient-to-r from-[#002244] to-[#003366] py-24 text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-15" style={{ backgroundImage: `url('https://picsum.photos/seed/prog-banner/1200/400')` }} />
        {/* Brand Crest Watermark */}
        <div className="absolute right-0 bottom-0 md:right-10 md:bottom-2 w-48 h-48 md:w-64 md:h-64 opacity-[0.06] pointer-events-none z-0 mix-blend-luminosity">
          <img src="/crest.png" alt="Venite University Crest" className="w-full h-full object-contain" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 pt-10">
          <span className="text-sky-400 text-xs sm:text-sm font-extrabold uppercase tracking-widest block font-mono">Academic Offerings</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-sans tracking-tight">Our Programmes</h1>
          <p className="text-slate-200 text-base sm:text-lg font-light max-w-2xl mx-auto leading-relaxed">
            Choose from a wide variety of accredited, industry-aligned undergraduate, postgraduate, and professional study courses.
          </p>
        </div>
      </section>

      {/* 1. INTERACTIVE STUDY DASHBOARD */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Toggles */}
          <div className="flex flex-wrap justify-center gap-3.5 mb-16 border-b border-slate-100 pb-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-6 py-3 rounded-xl text-sm font-bold tracking-wide transition shadow-sm ${
                  activeCategory === cat.id
                    ? 'bg-[#003366] text-white shadow-md'
                    : 'bg-white/60 border border-slate-200 hover:bg-slate-100 text-slate-600'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid Layout of active items */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="wait">
              {getActivePrograms().map((prog, idx) => {
                const Icon = prog.icon;
                return (
                  <motion.div
                    key={prog.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="bg-white/60 backdrop-blur-sm border border-slate-200/60 p-6 sm:p-8 rounded-3xl flex flex-col justify-between hover:shadow-md transition duration-300 relative group overflow-hidden"
                  >
                    <div className="space-y-4">
                      {/* Meta information */}
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-sky-600 uppercase tracking-widest block bg-sky-50 px-2.5 py-1 rounded-md border border-sky-100/30">
                          {prog.faculty}
                        </span>
                        <div className="flex items-center text-slate-400 text-xs font-semibold space-x-1.5">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          <span>{prog.duration}</span>
                        </div>
                      </div>

                      {/* Icon & Title */}
                      <div className="flex items-center space-x-3 pt-2">
                        <div className={`h-11 w-11 rounded-xl flex items-center justify-center flex-shrink-0 ${prog.color}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="font-bold text-slate-900 text-lg leading-snug group-hover:text-sky-600 transition-colors">
                          {prog.name}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-slate-500 leading-relaxed pt-2">
                        {prog.desc}
                      </p>
                    </div>

                    {/* Apply Button */}
                    <div className="mt-8 pt-4 border-t border-slate-200/40 flex justify-end">
                      <button
                        onClick={openApplyModal}
                        className="px-5 py-2.5 bg-white border border-slate-200 text-[#003366] hover:bg-[#003366] hover:text-white text-xs font-bold rounded-xl transition duration-200 shadow-sm flex items-center space-x-2"
                      >
                        <span>Apply For Entry</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 2. ADMISSIONS DETAILED MANUAL (Accordion + Panel) */}
      <section id="admission-manual" className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-sky-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">Guidebook</span>
            <h2 className="text-3xl font-extrabold text-[#003366] font-sans tracking-tight">
              Admissions & Financial Guide
            </h2>
            <p className="text-slate-500 text-sm">
              Detailed breakdown of entry procedures, credential lists, transparent school fees, and our VC scholarship schemes.
            </p>
          </div>

          {/* Accordion Layout */}
          <div className="space-y-4">
            {infoAccordion.map((item) => {
              const Icon = item.icon;
              const isOpen = openSection === item.id;

              return (
                <div
                  key={item.id}
                  className="bg-white/60 backdrop-blur-sm rounded-3xl border border-slate-200/60 overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setOpenSection(isOpen ? null : item.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50/50 transition"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="h-10 w-10 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-base sm:text-lg">{item.title}</h3>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-slate-100 bg-white">
                          {item.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Support callout */}
          <div className="bg-gradient-to-r from-[#002244] to-[#003366] text-white rounded-3xl p-8 mt-12 shadow-lg border border-white/10 flex flex-col sm:flex-row items-center justify-between space-y-6 sm:space-y-0 text-center sm:text-left">
            <div>
              <h4 className="text-lg font-bold text-white">Need Personal Counsel?</h4>
              <p className="text-xs text-blue-200 mt-1 max-w-md">
                Our active admissions counselor is online to guide you on courses, scholarships, and installment structures.
              </p>
            </div>
            <button
              onClick={openApplyModal}
              className="px-6 py-2.5 bg-sky-500 hover:bg-sky-400 text-white text-sm font-extrabold rounded-xl shadow-md transition duration-250"
            >
              Consult Counsel
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

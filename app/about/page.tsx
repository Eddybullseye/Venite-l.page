'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  History,
  Target,
  Compass,
  Award,
  BookOpen,
  Lightbulb,
  Award as IconAward,
  Users,
  GraduationCap,
  ShieldAlert,
  Search,
  Layout,
  Smartphone,
  Code,
  FileCode,
  CheckCircle,
  Cpu,
  TrendingUp,
} from 'lucide-react';

export default function AboutPage() {
  const coreValues = [
    { name: 'Integrity', desc: 'Upholding absolute honesty, transparency, and ethical conduct in all academic, professional, and communal relationships.', icon: ShieldAlert, color: 'text-sky-600 bg-sky-50 border border-sky-100/50' },
    { name: 'Innovation', desc: 'Fostering a creative ecosystem that encourages bold, unorthodox questions, scientific breakthroughs, and industrial designs.', icon: Lightbulb, color: 'text-sky-600 bg-sky-50 border border-sky-100/50' },
    { name: 'Excellence', desc: 'Committing to the highest standards of research, scholarly publication, student-centric instruction, and professional output.', icon: Award, color: 'text-sky-600 bg-sky-50 border border-sky-100/50' },
    { name: 'Leadership', desc: 'Nurturing self-confident global citizens capable of ethical influence, strategic decision-making, and profound social impact.', icon: Users, color: 'text-sky-600 bg-sky-50 border border-sky-100/50' },
  ];

  const highlights = [
    { title: 'Modern Classrooms', desc: 'Equipped with smart interactive screens, ergonomic seats, air filtration systems, and full hybrid connectivity solutions.' },
    { title: 'Research & Innovation', desc: 'Supporting active multi-million dollar grants in biotechnology, machine learning models, and renewable thermal cells.' },
    { title: 'Qualified Lecturers', desc: 'Over 85% of our staff hold PhDs from elite Ivy League and European research institutes with active industrial practices.' },
    { title: 'Scholarships & Grants', desc: 'Offering extensive need-blind academic merit scholarships, sports awards, and student-parent financial relief plans.' },
    { title: 'Student Support Services', desc: '24/7 mental wellness counseling, academic peer tutoring, career preparation workshops, and active internship placement desks.' },
    { title: 'Incubation Hubs', desc: 'Providing seed capital, business registration support, and dedicated workspaces for student-owned startups.' },
  ];

  const timelineSteps = [
    {
      step: 'Step 1',
      title: 'Requirement Analysis',
      icon: Search,
      bg: 'bg-sky-50 text-sky-700 border-sky-200/50',
      details: [
        'Understand client requirements & institutional vision',
        'Identify core pages: Home, About, Programmes, Contact',
        'Plan core interactive features and form validations',
      ],
    },
    {
      step: 'Step 2',
      title: 'Planning & Site Mapping',
      icon: Layout,
      bg: 'bg-sky-50 text-sky-700 border-sky-200/50',
      details: [
        'Structure flat site wireframes and navigation flow',
        'Formulate color schemes: Premium deep navy and sky blue',
        'Establish typographic scale (Inter & Space Grotesk)',
      ],
    },
    {
      step: 'Step 3',
      title: 'UI/UX Visual Craft',
      icon: Smartphone,
      bg: 'bg-sky-50 text-sky-700 border-sky-200/50',
      details: [
        'Layout modern glassmorphic card designs',
        'Plan mobile-responsive grids & hamburger overlay sidebars',
        'Ensure accessible text contrasts (WCAG AA compliant)',
      ],
    },
    {
      step: 'Step 4',
      title: 'Frontend Development',
      icon: Code,
      bg: 'bg-sky-50 text-sky-700 border-sky-200/50',
      details: [
        'Structure markup with semantic HTML5 elements',
        'Style visual identity using Tailwind CSS & custom utilities',
        'Code interactive features: Carousels, stats trackers, apply modal',
      ],
    },
    {
      step: 'Step 5',
      title: 'Rigorous Testing',
      icon: CheckCircle,
      bg: 'bg-sky-50 text-sky-700 border-sky-200/50',
      details: [
        'Execute cross-browser checks: Chrome, Safari, Edge, Firefox',
        'Validate form inputs & regex checks for phones and emails',
        'Audit performance metrics & image lazy-load parameters',
      ],
    },
    {
      step: 'Step 6',
      title: 'Deployment & Maintenance',
      icon: FileCode,
      bg: 'bg-sky-50 text-sky-700 border-sky-200/50',
      details: [
        'Prepare clean production builds using Next.js framework',
        'Integrate git version control and deploy on secure Cloud environments',
        'Establish documentation scripts for future scaling',
      ],
    },
  ];

  return (
    <div className="relative w-full">
      {/* Page Header banner */}
      <section className="relative bg-gradient-to-r from-[#002244] to-[#003366] py-24 text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-15" style={{ backgroundImage: `url('https://picsum.photos/seed/about-campus/1200/400')` }} />
        {/* Brand Crest Watermark */}
        <div className="absolute right-0 bottom-0 md:right-10 md:bottom-2 w-48 h-48 md:w-64 md:h-64 opacity-[0.06] pointer-events-none z-0 mix-blend-luminosity">
          <img src="/crest.png" alt="Venite University Crest" className="w-full h-full object-contain" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 pt-10">
          <span className="text-sky-400 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">Institutional Profile</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-sans tracking-tight">About Venite University</h1>
          <p className="text-slate-200 text-base sm:text-lg font-light max-w-2xl mx-auto leading-relaxed">
            Discover our historical roots, core principles, and the development timeline of our digital platform.
          </p>
        </div>
      </section>

      {/* 1. UNIVERSITY OVERVIEW (History, Mission, Vision, Values) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual banner */}
            <div className="lg:col-span-5 relative h-[500px] rounded-3xl overflow-hidden shadow-xl">
              <img src="https://picsum.photos/seed/about-history/600/800" alt="Venite Senate Building" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002244]/90 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <span className="text-sky-400 font-extrabold text-xs uppercase tracking-widest block mb-1">Our History</span>
                <p className="text-lg font-bold">Rooted in heritage, branching into futuristic discoveries.</p>
              </div>
            </div>

            {/* Narrative details */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-extrabold text-[#003366] font-sans tracking-tight">History & Milestones</h2>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  Venite University was founded near the turn of the century by a committee of visionaries, pioneering industrial researchers, and distinguished scholars who desired to establish a model higher education center. The goal was simple: to construct a premium university where theoretical research merges seamlessly with active enterprise.
                </p>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  Over the past two decades, Venite has evolved from a small campus to an expansive hub serving thousands of local and international students. We have consistently set records in scientific innovations, legal advocacy, and clinical healthcare studies, cementing our spot as a premier educational light on the continent.
                </p>
              </div>

              {/* Vision & Mission Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
                <div className="space-y-3 p-6 bg-slate-50/50 rounded-3xl border border-slate-200/50">
                  <div className="h-10 w-10 bg-[#003366] text-sky-400 rounded-lg flex items-center justify-center font-bold">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Our Mission</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    To cultivate exceptional leaders, generate groundbreaking research, and deploy transformative systems that drive industrial self-reliance and community growth.
                  </p>
                </div>

                <div className="space-y-3 p-6 bg-slate-50/50 rounded-3xl border border-slate-200/50">
                  <div className="h-10 w-10 bg-[#003366] text-sky-400 rounded-lg flex items-center justify-center font-bold">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Our Vision</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    To be a leading global research university, celebrated for our creative educational approach, high graduate employability, and scientific leadership.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Core Values block */}
          <div className="mt-20">
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
              <span className="text-sky-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">Core Values</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#003366] font-sans tracking-tight">The Principles That Guide Us</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {coreValues.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <div key={idx} className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 border border-slate-200/50 hover:shadow-md transition duration-350">
                    <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-4 ${val.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{val.name}</h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{val.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE VENITE UNIVERSITY */}
      <section className="py-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-50/40 via-slate-50 to-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Context details */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <span className="text-sky-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">Why Venite</span>
                <h2 className="text-3xl font-extrabold text-[#003366] font-sans tracking-tight">A Premier Choice for Academic Pioneers</h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                We believe that premium tertiary education must adapt to the challenges of the future. Our learning design departs from memorization to emphasize hands-on problem solving, technological competence, and ethical entrepreneurship.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/80 p-5 rounded-3xl border border-slate-200/40 text-center shadow-sm">
                  <span className="block text-2xl sm:text-3xl font-extrabold text-[#003366] font-sans">95%</span>
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-1 block">Employment</span>
                </div>
                <div className="bg-white/80 p-5 rounded-3xl border border-slate-200/40 text-center shadow-sm">
                  <span className="block text-2xl sm:text-3xl font-extrabold text-[#003366] font-sans">1:15</span>
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-1 block">Staff-Ratio</span>
                </div>
              </div>
            </div>

            {/* Highlights Grid */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {highlights.map((high, idx) => (
                  <div key={idx} className="bg-white/70 backdrop-blur-sm p-6 rounded-3xl shadow-sm border border-slate-200/50 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-slate-950 text-base mb-2">{high.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{high.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WEBSITE DEVELOPMENT PROCESS TIMELINE */}
      <section id="dev-timeline" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-sky-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">Development Process</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003366] font-sans tracking-tight">How this Platform was Developed</h2>
            <p className="text-slate-500 text-sm sm:text-base">
              Explore the detailed frontend engineering milestones, design logic, and structural analysis utilized to craft this responsive university portal.
            </p>
          </div>

          {/* Timeline Grid (Step cards with connector line) */}
          <div className="relative">
            {/* Vertical middle line for large screens */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#003366]/10 -translate-x-1/2 hidden lg:block" />

            <div className="space-y-12 lg:space-y-20 relative">
              {timelineSteps.map((step, idx) => {
                const Icon = step.icon;
                const isEven = idx % 2 === 0;

                return (
                  <div
                    key={idx}
                    className={`flex flex-col lg:flex-row items-center ${
                      isEven ? 'lg:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Empty space filler column for visual symmetry */}
                    <div className="w-full lg:w-1/2" />

                    {/* Timeline Center Badge */}
                    <div className="relative z-10 flex items-center justify-center h-12 w-12 rounded-full bg-[#003366] border-4 border-white shadow-md text-sky-400 my-4 lg:my-0 lg:-mx-6 font-bold">
                      <Icon className="h-5 w-5" />
                    </div>

                    {/* Timeline Card */}
                    <div className="w-full lg:w-1/2 px-0 lg:px-10">
                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        className="bg-white/60 backdrop-blur-sm border border-slate-200/60 p-6 sm:p-8 rounded-3xl shadow-sm text-left relative"
                      >
                        {/* Step Marker Badge */}
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border mb-4 uppercase tracking-widest ${step.bg}`}>
                          <span>{step.step}</span>
                        </div>

                        <h3 className="text-xl font-bold text-slate-900 mb-4">{step.title}</h3>

                        <ul className="space-y-2.5 text-slate-500 text-sm">
                          {step.details.map((detail, dIdx) => (
                            <li key={dIdx} className="flex items-start">
                              <span className="h-2 w-2 rounded-full bg-[#003366] mr-2.5 mt-2 flex-shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PLATFORM BLUEPRINT & HEADINGS ALIGNMENT */}
      <section id="platform-engineering" className="py-20 bg-slate-50 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-sky-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block font-mono">Platform Blueprint</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003366] font-sans tracking-tight">How this Website is Created</h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Our engineering paradigm is structured so that the digital architecture mirrors the physical institutional layout. Below is an exhaustive breakdown of how each core page is created, following the respective navigation headings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Home Card */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-md transition duration-300">
              <div className="flex items-center space-x-3.5 mb-4">
                <div className="h-10 w-10 bg-[#003366]/5 text-[#003366] rounded-xl flex items-center justify-center font-bold">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-sky-600 font-extrabold block">Page Heading 1</span>
                  <h3 className="text-lg font-bold text-slate-900 font-sans">Welcome to Venite University</h3>
                </div>
              </div>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                Engineered as the dynamic landing stage. Built using a grid of interactive widgets, reactive scroll-based animations, real-time responsive counting indicators, responsive bento boxes for campus highlights, and a fully stylized Testimonials slider.
              </p>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="text-[10px] uppercase tracking-wider text-[#003366] font-bold block mb-1">Key Technologies:</span>
                <p className="text-xs text-slate-600 font-mono">React Hooks, motion/react (Framer Motion), StatCounter module, Bento Grids</p>
              </div>
            </div>

            {/* About Card */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-md transition duration-300">
              <div className="flex items-center space-x-3.5 mb-4">
                <div className="h-10 w-10 bg-[#003366]/5 text-[#003366] rounded-xl flex items-center justify-center font-bold">
                  <Lightbulb className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-sky-600 font-extrabold block">Page Heading 2</span>
                  <h3 className="text-lg font-bold text-slate-900 font-sans">About Venite University</h3>
                </div>
              </div>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                Designed as the comprehensive academic and engineering guide. Built using glassmorphic core-value blocks, a high-fidelity CSS-grid development timeline, and this custom-tailored architectural narrative detailing the platform&apos;s creation.
              </p>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="text-[10px] uppercase tracking-wider text-[#003366] font-bold block mb-1">Key Technologies:</span>
                <p className="text-xs text-slate-600 font-mono">CSS Timeline Grid, Glassmorphism backdrop-blur, SVGs, Lucide-react vectors</p>
              </div>
            </div>

            {/* Programmes Card */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-md transition duration-300">
              <div className="flex items-center space-x-3.5 mb-4">
                <div className="h-10 w-10 bg-[#003366]/5 text-[#003366] rounded-xl flex items-center justify-center font-bold">
                  <Layout className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-sky-600 font-extrabold block">Page Heading 3</span>
                  <h3 className="text-lg font-bold text-slate-900 font-sans">Our Programmes</h3>
                </div>
              </div>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                Formulated as a high-density, interactive study explorer. Powered by active state toggles to filter courses dynamically, and responsive overlays showing duration, tuition, and accreditation tiers without page refreshes.
              </p>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="text-[10px] uppercase tracking-wider text-[#003366] font-bold block mb-1">Key Technologies:</span>
                <p className="text-xs text-slate-600 font-mono">Dynamic filtering array, AnimatePresence transitions, Modal overlays, JSON schemas</p>
              </div>
            </div>

            {/* Contact Card */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-md transition duration-300">
              <div className="flex items-center space-x-3.5 mb-4">
                <div className="h-10 w-10 bg-[#003366]/5 text-[#003366] rounded-xl flex items-center justify-center font-bold">
                  <Smartphone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-sky-600 font-extrabold block">Page Heading 4</span>
                  <h3 className="text-lg font-bold text-slate-900 font-sans">Contact & Support</h3>
                </div>
              </div>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                Programmed as the primary lead-capture and gateway center. Integrates custom form states with real-time regular expression validations (for secure telephone numbers and emails) and a live interactive maps view using clean embedded iframe endpoints.
              </p>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="text-[10px] uppercase tracking-wider text-[#003366] font-bold block mb-1">Key Technologies:</span>
                <p className="text-xs text-slate-600 font-mono">Regex Form validators, Iframe Embed engines, responsive input fields, State checkers</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

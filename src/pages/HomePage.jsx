import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring, useInView } from 'framer-motion'
import {
  Mail, Phone, MapPin, Award, BookOpen, GraduationCap,
  Briefcase, Calendar, FileText, ExternalLink, Menu, X,
  ShieldCheck, Sparkles, Zap, Target, Star, ArrowRight,
  ChevronUp, Search, SlidersHorizontal, Building2, Sigma,
  Activity, Beaker, Layers, ChevronLeft,
  ChevronRight, Globe, Users, FlaskConical, Hash, Moon, Sun,
} from 'lucide-react'
import { ZoomImage } from '../components/Lightbox'
import {
  IITPEmblem, AdminBuilding, PillarMotif, LighthouseMotif,
  MathEquations, IntegralOrbit, PulseNode, PhasePortrait, BellCurve, ResearchNetwork,
} from '../components/Motifs'
import { DarkModeContext, useDark } from '../context/DarkModeContext'
import { facultyData, FACULTY_PHOTO, FACULTY_PHOTO_WEBP } from '../data/facultyData'
import { useCountUp } from '../hooks/useCountUp'
import { gradFor, bgFor, tagFor, pageVariants } from '../utils/styleHelpers'
import { ScrollProgressBar } from '../components/ScrollProgressBar'
import { MetricCard } from '../components/MetricCard'
import { FlipResearchCard } from '../components/FlipResearchCard'
import { PubItem } from '../components/PubItem'
import { DetailModal } from '../components/DetailModal'
import { CampusFooter } from '../components/CampusFooter'
import { SectionDots } from '../components/SectionDots'
import { StudentAvatar } from '../components/StudentAvatar'
import { ResearchDiagram } from '../diagrams'
import { CommandPalette } from '../components/CommandPalette'

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [activeSection, setActiveSection] = useState('home')
  const [globalSearch, setGlobalSearch] = useState('')
  const [selectedItem, setSelectedItem] = useState(null)
  const [dark, setDark] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const t = setInterval(() => setCurrentSlide(p => (p + 1) % facultyData.slides.length), 5000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      for (const s of ['home', 'about', 'research', 'portfolio', 'contact']) {
        const el = document.getElementById(s)
        if (el) { const r = el.getBoundingClientRect(); if (r.top <= 120 && r.bottom >= 120) { setActiveSection(s); break } }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = ['Home', 'About', 'Research', 'Portfolio', 'Contact'].map(l => ({ label: l, id: l.toLowerCase(), href: `#${l.toLowerCase()}` }))

  const q = globalSearch.toLowerCase()
  const fRes = facultyData.researchAreas.filter(a => a.title.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q) || a.tags.some(t => t.toLowerCase().includes(q)))
  const fPub = facultyData.publications.filter(p => p.title.toLowerCase().includes(q) || p.venue.toLowerCase().includes(q))
  const fAw = facultyData.awards.filter(a => a.title.toLowerCase().includes(q) || a.body.toLowerCase().includes(q))
  const allStudents = [
    ...facultyData.students.current.phd,
    ...facultyData.students.current.mtech,
    ...facultyData.students.current.msc,
    ...facultyData.students.placed.phd,
    ...facultyData.students.placed.mtech,
    ...facultyData.students.placed.msc,
  ]
  const fSt = allStudents.filter(s => s.name.toLowerCase().includes(q) || s.topic.toLowerCase().includes(q))
  const total = fRes.length + fPub.length + fAw.length + fSt.length

  return (
    <DarkModeContext.Provider value={dark}>
    <motion.div {...pageVariants} className={`min-h-screen ${dark ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'} antialiased selection:bg-indigo-500 selection:text-white transition-colors duration-300`}>
      <ScrollProgressBar />
      <SectionDots active={activeSection} dark={dark} />

      {/* ── NAV ── */}
      <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`sticky top-[3px] z-50 backdrop-blur-xl border-b shadow-sm px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${dark ? 'bg-slate-950/95 border-slate-800' : 'bg-white/95 border-slate-200/80'}`}>
        <div className="max-w-7xl mx-auto flex justify-between h-18 items-center gap-4 py-4">
          <motion.div className="flex items-center space-x-3 cursor-pointer group shrink-0" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} whileHover={{ scale: 1.02 }}>
            <IITPEmblem size={44} className="rounded-2xl shadow-md" />
            <div>
              <span className={`font-black text-lg block tracking-tight transition-colors ${dark ? 'text-white group-hover:text-indigo-400' : 'text-slate-900 group-hover:text-indigo-600'}`}>Dr. P. K. {facultyData.shortName}</span>
              <span className={`text-[10px] font-bold uppercase tracking-widest ${dark ? 'text-slate-400' : 'text-slate-600'}`}>IIT Patna · Mathematics</span>
            </div>
          </motion.div>

          {/* Search bar — click anywhere to open command palette */}
          <div
            className="hidden md:flex w-full max-w-xs relative cursor-pointer"
            onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))}
          >
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={15} />
            <input
              type="text"
              placeholder="Search…"
              readOnly
              className={`w-full pl-10 pr-4 py-2.5 font-medium rounded-2xl border placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 focus:border-indigo-400 transition-all text-sm shadow-sm cursor-pointer ${dark ? 'bg-slate-800 text-slate-100 border-slate-700' : 'bg-slate-50 text-slate-800 border-slate-200 focus:bg-white'}`}
            />
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item, idx) => (
              <motion.a key={item.id} href={item.href} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} whileHover={{ y: -2 }}
                className={`relative px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${activeSection === item.id ? 'text-indigo-500' : dark ? 'text-slate-400 hover:text-indigo-400 hover:bg-slate-800' : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'}`}>
                {activeSection === item.id && <motion.div layoutId="navpill" className={`absolute inset-0 rounded-xl border ${dark ? 'bg-slate-800 border-indigo-800' : 'bg-indigo-50 border-indigo-200'}`} transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
                <span className="relative z-10">{item.label}</span>
              </motion.a>
            ))}
            {/* Dark mode toggle */}
            <motion.button onClick={() => setDark(d => !d)} whileHover={{ y: -2 }} whileTap={{ scale: 0.9 }}
              className={`ml-1 p-2 rounded-xl border transition-all ${dark ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'}`}
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </motion.button>
          </div>

          <motion.button className={`md:hidden p-2 hover:bg-slate-100 rounded-xl transition-colors ${dark ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-600'}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)} whileTap={{ scale: 0.9 }} aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen}>
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className={`md:hidden fixed inset-x-0 top-[67px] border-b z-40 shadow-xl overflow-hidden transition-colors ${dark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="p-4 flex flex-col gap-1">
              <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                <input type="text" placeholder="Search…" value={globalSearch} onChange={e => setGlobalSearch(e.target.value)} className={`w-full pl-9 pr-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:border-indigo-400 ${dark ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-200'}`} />
              </div>
              {navItems.map(item => (
                <a key={item.id} href={item.href} onClick={() => setMobileMenuOpen(false)} className={`px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeSection === item.id ? 'bg-indigo-600/10 text-indigo-500 border border-indigo-500/20' : dark ? 'text-slate-400 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-50'}`}>{item.label}</a>
              ))}
              <button onClick={() => setDark(d => !d)} className={`mt-2 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all ${dark ? 'text-amber-400 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-50'}`}>
                {dark ? <Sun size={15} /> : <Moon size={15} />}{dark ? 'Light mode' : 'Dark mode'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── MAIN CONTENT ── */}
      <main id="main-content">

      {/* ── HERO ── */}
      <section id="home" className="relative overflow-hidden pt-16 pb-24"
        style={{ background: 'linear-gradient(135deg, #1a2b6b 0%, #0f2167 30%, #0e3a8c 60%, #0c5fa8 85%, #0891b2 100%)' }}>
        <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 30% 40%, rgba(99,102,241,0.15), transparent 60%)' }} />
        <MathEquations className="pointer-events-none absolute inset-0 w-full h-full text-sky-400/15" />
        <ResearchNetwork
  className="pointer-events-none absolute inset-0 w-full h-full opacity-7"
/>
        <PulseNode className="pointer-events-none absolute top-12 right-12 w-20 hidden lg:block opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <AnimatePresence mode="wait">
                <motion.div key={currentSlide} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.4 }}
                  className="inline-flex items-center px-4 py-2 rounded-full text-xs font-bold bg-white/10 text-sky-200 border border-sky-400/30 mb-8 backdrop-blur-sm gap-2">
                  <Sigma size={11} />{facultyData.slides[currentSlide].title}
                </motion.div>
              </AnimatePresence>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-white leading-[1.05] mb-5 text-balance">
                Dr. Prashant<br />Kumar{' '}
                <span className="relative">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-300 via-cyan-300 to-indigo-300">{facultyData.shortName}</span>
                  <motion.svg viewBox="0 0 200 12" className="absolute -bottom-2 left-0 w-full" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 0.8 }}>
                    <motion.path d="M0 6 Q100 0 200 6" stroke="url(#uline)" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 0.8 }} />
                    <defs><linearGradient id="uline" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#7dd3fc" /><stop offset="1" stopColor="#818cf8" /></linearGradient></defs>
                  </motion.svg>
                </span>
              </motion.h1>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                <p className="text-xl text-sky-300 font-bold mb-2">{facultyData.designation}</p>
                <p className="text-base text-blue-100/80 mb-3">{facultyData.department}, {facultyData.institution}</p>
                <p className="text-sky-200/70 italic text-lg mb-8">{facultyData.tagline}</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-wrap gap-3">
                <motion.a href="#contact" whileHover={{ y: -3, scale: 1.03 }} whileTap={{ scale: 0.97 }} className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-bold shadow-xl shadow-indigo-900/40 hover:shadow-2xl transition-shadow">
                  <Sparkles size={17} className="group-hover:rotate-12 transition-transform" />Get in Touch
                </motion.a>
                <motion.a href="#portfolio" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 text-white font-bold rounded-xl border border-white/20 hover:bg-white/20 backdrop-blur-sm transition-all">
                  <BookOpen size={17} />Publications
                </motion.a>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-8 pt-8 border-t border-white/10">
                <a href={facultyData.contact.website} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-sky-300 hover:text-white font-bold transition-colors">
                  <Globe size={12} /> iitp.ac.in/~pksri <ExternalLink size={10} />
                </a>
                <span className="flex items-center gap-1.5 text-xs text-sky-300/70"><Mail size={12} /> {facultyData.contact.email}</span>
              </motion.div>
            </div>
            <motion.div className="relative flex justify-center" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}>
              <IntegralOrbit className="pointer-events-none absolute inset-0 w-full h-full opacity-40 text-sky-300" />
              <motion.div className="absolute w-72 h-72 lg:w-88 lg:h-88 rounded-full border border-sky-400/30" animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} />
              <motion.div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-3xl overflow-hidden border-4 border-sky-400/50 bg-white shadow-2xl shadow-sky-900/60" animate={{ y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
                <picture className="w-full h-full">
                  <source srcSet="/pksri.webp" type="image/webp" />
                  <img
                    src={facultyData.image}
                    alt={facultyData.name}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                    width="320"
                    height="380"
                  />
                </picture>
              </motion.div>
              <motion.div initial={{ opacity: 0, scale: 0.8, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: 0.8, type: 'spring' }}
                className="absolute -bottom-4 -right-2 lg:right-0 bg-white rounded-2xl shadow-xl border border-slate-200 px-4 py-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center"><Award size={16} className="text-white" /></div>
               <div><p className="text-xs font-black text-slate-900">NASI Elected</p><p className="text-[10px] text-slate-500">JB Shukla Award 2023</p></div>
              </motion.div>
            </motion.div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-20">
            {facultyData.metrics.map((m, idx) => <MetricCard key={idx} m={m} idx={idx} />)}
          </div>
        </div>
      </section>

      {/* ── INLINE SEARCH RESULTS (legacy bar) ── */}
      <AnimatePresence>
        {globalSearch && (
          <motion.section initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="bg-slate-50 border-b border-slate-200 py-10 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-bold text-slate-500 flex items-center gap-2"><SlidersHorizontal size={14} /> {total} result{total !== 1 ? 's' : ''} for "{globalSearch}"</span>
                <button onClick={() => setGlobalSearch('')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800">Clear</button>
              </div>
              {total === 0 ? <p className="text-slate-600 font-medium">No results found.</p> : (
                <div className="grid lg:grid-cols-2 gap-8">
                  {fRes.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-3 flex items-center gap-1.5"><Zap size={12} /> Research Areas</h4>
                      {fRes.map(r => <button key={r.title} onClick={() => navigate('/research')} className="w-full text-left p-4 bg-white border border-slate-200 rounded-xl hover:border-indigo-400 transition-colors"><p className="font-bold text-slate-900 text-sm">{r.title}</p><p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{r.desc}</p></button>)}
                    </div>
                  )}
                  {fPub.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-3 flex items-center gap-1.5"><FileText size={12} /> Publications</h4>
                      {fPub.slice(0, 5).map(p => <button key={p.id} onClick={() => setSelectedItem({ kind: 'publication', data: p })} className="w-full text-left p-4 bg-white border border-slate-200 rounded-xl hover:border-emerald-400 transition-colors"><p className="font-bold text-slate-900 text-sm line-clamp-2">{p.title}</p><p className="text-xs text-slate-500 mt-0.5">{p.venue} ({p.year})</p></button>)}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── ABOUT ── */}
      <section id="about" className={`py-24 relative overflow-hidden transition-colors duration-300 ${dark ? 'bg-slate-900' : 'bg-white'}`}>
        <PillarMotif className="pointer-events-none absolute right-6 top-6 w-28 text-indigo-100 hidden md:block" />
        <BellCurve className="pointer-events-none absolute left-4 bottom-8 w-40 opacity-50 hidden md:block" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-indigo-200" />
            <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${dark ? 'text-indigo-400' : 'text-indigo-600'}`}>About</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-indigo-200" />
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className={`lg:col-span-2 rounded-3xl border p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
              <h2 className={`text-xl font-black mb-5 flex items-center gap-2 ${dark ? 'text-white' : 'text-slate-900'}`}><Building2 size={20} className="text-indigo-500" /> About Dr. Srivastava</h2>
              <p className={`leading-relaxed text-base text-pretty ${dark ? 'text-slate-300' : 'text-slate-700'}`}>{facultyData.biography}</p>
              <div className="mt-6 grid sm:grid-cols-3 gap-4">
                <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 text-center"><FlaskConical size={20} className="text-indigo-500 mx-auto mb-2" /><p className="text-xs font-black text-indigo-700 uppercase tracking-wide">Focus</p><p className="text-xs text-indigo-600 mt-1">Math Bio & Dynamics</p></div>
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-center"><Users size={20} className="text-emerald-500 mx-auto mb-2" /><p className="text-xs font-black text-emerald-700 uppercase tracking-wide">Lab</p><p className="text-xs text-emerald-600 mt-1">8 PhD Graduates</p></div>
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 text-center"><Globe size={20} className="text-amber-500 mx-auto mb-2" /><p className="text-xs font-black text-amber-700 uppercase tracking-wide">Reach</p><p className="text-xs text-amber-600 mt-1">Global Placements</p></div>
              </div>
              <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-indigo-50 to-cyan-50 border border-indigo-100">
                <p className="text-sm text-indigo-900 font-medium leading-relaxed"><strong className="text-indigo-700">PhD Opportunity:</strong> Looking for motivated students with GATE or external funding (UGC/CSIR). Write to <span className="font-mono text-indigo-600">pksri@iitp.ac.in</span></p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className={`rounded-3xl border p-8 hover:-translate-y-1 hover:shadow-xl hover:border-indigo-300 transition-all duration-300 ${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
              <h3 className={`text-sm font-bold uppercase tracking-widest mb-7 flex items-center gap-2 ${dark ? 'text-slate-400' : 'text-slate-500'}`}><Briefcase size={16} /> Career</h3>
              <div className="space-y-5 border-l-2 border-slate-100 pl-5 ml-1">
                {facultyData.experience.map((exp, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="relative">
                    <div className={`absolute -left-[29px] top-1.5 w-3.5 h-3.5 rounded-full border-4 border-white shadow-md ${exp.current ? 'bg-gradient-to-br from-indigo-600 to-cyan-500' : 'bg-slate-300'}`} />
                    <h4 className={`font-black text-sm leading-snug ${dark ? 'text-white' : 'text-slate-900'}`}>{exp.role}</h4>
                    <p className="text-xs font-bold text-indigo-500 mt-0.5">{exp.place}</p>
                    <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{exp.duration}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── RESEARCH ── */}
      <section id="research" className={`py-24 border-y relative overflow-hidden transition-colors duration-300 ${dark ? 'bg-slate-950 border-slate-800' : 'bg-gradient-to-br from-slate-50 via-white to-indigo-50/50 border-slate-200'}`}>
        <PhasePortrait className="pointer-events-none absolute right-4 top-4 w-52 opacity-40 hidden md:block" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-purple-200" />
            <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${dark ? 'text-purple-400' : 'text-purple-600'}`}>Research</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-purple-200" />
          </div>
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>Research Focus Areas</h2>
              <p className={dark ? 'text-slate-400 mt-1' : 'text-slate-500 mt-1'}>Flip any card to dive deeper</p>
            </div>
            <motion.button onClick={() => navigate('/research')} whileHover={{ y: -2 }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors text-sm">
              All Areas <ArrowRight size={15} />
            </motion.button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {facultyData.researchAreas.map((area, i) => (
              <motion.div key={area.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                <FlipResearchCard area={area} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section id="portfolio" className={`py-24 relative overflow-hidden transition-colors duration-300 ${dark ? 'bg-slate-900' : 'bg-white'}`}>
        <MathEquations className="pointer-events-none absolute right-0 top-0 w-1/3 h-full text-indigo-200/40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-200" />
            <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${dark ? 'text-cyan-400' : 'text-cyan-700'}`}>Portfolio</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-200" />
          </div>
          <h2 className={`text-3xl sm:text-4xl font-black mb-1 tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>Academic Portfolio</h2>
          <p className={`mb-12 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>Click any item to expand details</p>
          <div className="space-y-8">
            {/* PUBLICATIONS */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`rounded-3xl border shadow-sm overflow-hidden ${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
              <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-indigo-50/60 to-cyan-50/60 flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-100 rounded-xl"><FileText size={20} className="text-indigo-600" /></div>
                  <div><h3 className={`text-lg font-black ${dark ? 'text-white' : 'text-slate-900'}`}>Selected Publications</h3><p className="text-xs text-slate-500">{facultyData.publications.length} total — showing recent</p></div>
                </div>
                <motion.button onClick={() => navigate('/portfolio/publications')} whileHover={{ y: -2 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-700">
                  All Publications <ArrowRight size={14} />
                </motion.button>
              </div>
              <div className="p-6 space-y-3">
                {facultyData.publications.slice(0, 5).map(pub => <PubItem key={pub.id} pub={pub} onClick={setSelectedItem} highlight={pub.year >= 2024} />)}
              </div>
            </motion.div>
            {/* AWARDS */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`rounded-3xl border shadow-sm overflow-hidden ${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
              <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-amber-50/60 to-orange-50/60 flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-amber-100 rounded-xl"><Award size={20} className="text-amber-600" /></div>
                  <div><h3 className={`text-lg font-black ${dark ? 'text-white' : 'text-slate-900'}`}>Awards & Honors</h3><p className="text-xs text-slate-500">{facultyData.awards.length} recognitions</p></div>
                </div>
                <motion.button onClick={() => navigate('/portfolio/awards')} whileHover={{ y: -2 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-700">
                  All Awards <ArrowRight size={14} />
                </motion.button>
              </div>
              <div className="p-6 grid md:grid-cols-2 gap-4">
                {facultyData.awards.slice(0, 4).map((aw, idx) => {
                  const Icon = aw.icon
                  return (
                    <motion.button key={idx} initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.06 }} whileHover={{ y: -4, scale: 1.01 }}
                      onClick={() => setSelectedItem({ kind: 'award', data: aw })}
                      className={`text-left p-5 rounded-2xl border flex items-start gap-4 transition-all duration-300 cursor-zoom-in ${aw.highlight ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 hover:border-amber-400 hover:shadow-lg hover:shadow-amber-100' : 'bg-white border-slate-200 hover:border-amber-300 hover:shadow-md'}`}>
                      <div className={`p-2.5 rounded-xl shrink-0 shadow-md ${aw.highlight ? 'bg-gradient-to-br from-amber-400 to-amber-600' : 'bg-gradient-to-br from-slate-400 to-slate-600'} text-white`}><Icon size={20} /></div>
                      <div>
                        <span className={`text-xs font-black px-2.5 py-1 rounded-full ${aw.highlight ? 'bg-amber-200 text-amber-900' : 'bg-slate-100 text-slate-600'}`}>{aw.year}</span>
                        <h4 className="font-black text-slate-900 text-sm mt-2 leading-snug">{aw.title}</h4>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">{aw.body}</p>
                      </div>
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>
            {/* STUDENTS */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`rounded-3xl border shadow-sm overflow-hidden ${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
              <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-purple-50/60 to-pink-50/60 flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-purple-100 rounded-xl"><GraduationCap size={20} className="text-purple-600" /></div>
                  <div><h3 className={`text-lg font-black ${dark ? 'text-white' : 'text-slate-900'}`}>Lab Members & Alumni</h3><p className="text-xs text-slate-500">{facultyData.students.current.phd.length + facultyData.students.placed.phd.length} PhD · {facultyData.students.current.mtech.length + facultyData.students.placed.mtech.length} MTech · {facultyData.students.current.msc.length + facultyData.students.placed.msc.length} MSc</p></div>
                </div>
                <motion.button onClick={() => navigate('/portfolio/students')} whileHover={{ y: -2 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-700">
                  All Members <ArrowRight size={14} />
                </motion.button>
              </div>
              <div className="p-6 grid md:grid-cols-3 gap-4">
                {[
                  { label: 'PhD Students', items: facultyData.students.current.phd.slice(0, 3), accent: 'indigo' },
                  { label: 'MTech Students', items: facultyData.students.current.mtech, accent: 'cyan' },
                  { label: 'MSc Students', items: facultyData.students.current.msc, accent: 'emerald' },
                ].map(({ label, items, accent }) => (
                  <div key={label} className={`p-4 rounded-2xl border ${accent === 'indigo' ? 'bg-indigo-50/50 border-indigo-100' : accent === 'cyan' ? 'bg-cyan-50/50 border-cyan-100' : 'bg-emerald-50/50 border-emerald-100'}`}>
                    <h4 className="font-black text-slate-900 text-xs mb-3 flex items-center gap-2 uppercase tracking-wide">
                      <span className={`w-1.5 h-3 rounded-sm ${accent === 'indigo' ? 'bg-indigo-600' : accent === 'cyan' ? 'bg-cyan-600' : 'bg-emerald-600'}`} />{label}
                    </h4>
                    <div className="space-y-2">
                      {items.map((s) => (
                        <motion.button key={s.name} whileHover={{ x: 3 }} onClick={() => setSelectedItem({ kind: 'student', data: s })}
                          className="w-full text-left bg-white p-2.5 rounded-xl border border-slate-200 flex items-center gap-2.5 hover:border-indigo-300 hover:shadow-sm transition-all cursor-zoom-in">
                          <StudentAvatar name={s.name} size={34} className={`rounded-full ring-2 ${accent === 'indigo' ? 'ring-indigo-100' : accent === 'cyan' ? 'ring-cyan-100' : 'ring-emerald-100'} shrink-0`} />
                          <div className="flex-1 min-w-0"><p className="font-bold text-slate-900 text-xs truncate">{s.name}</p><p className="text-[10px] text-slate-500 truncate">{s.status}</p></div>
                        </motion.button>
                      ))}
                      {items.length === 0 && <p className="text-xs text-slate-400 text-center py-2">None currently</p>}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            {/* MEMBERSHIPS */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`rounded-3xl border shadow-sm overflow-hidden ${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
              <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-emerald-50/60 to-teal-50/60 flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-100 rounded-xl"><Globe size={20} className="text-emerald-600" /></div>
                  <h3 className={`text-lg font-black ${dark ? 'text-white' : 'text-slate-900'}`}>Professional Memberships</h3>
                </div>
              </div>
              <div className="p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {facultyData.memberships.map((m, idx) => (
                  <motion.div key={idx} initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }} whileHover={{ y: -3 }}
                    className="p-4 bg-white rounded-xl text-sm font-bold text-slate-700 border border-slate-200 flex items-center gap-3 hover:border-indigo-300 hover:shadow-md transition-all">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 shrink-0" /><span className="line-clamp-2">{m}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 relative overflow-hidden text-white"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 40%, #0c5fa8 80%, #0891b2 100%)' }}>
        <AdminBuilding className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[480px] opacity-10" stroke="#93c5fd" />
        <LighthouseMotif className="pointer-events-none absolute right-6 bottom-4 w-28 text-sky-300/50 hidden md:block" />
        <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(99,102,241,0.2), transparent 60%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs font-semibold text-sky-400 uppercase tracking-[0.2em]">Contact</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-2 tracking-tight">Get in Touch</h2>
          <p className="text-sky-200/70 mb-12">Mathematical Modeling Lab, IIT Patna</p>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: facultyData.contact.email, link: `mailto:${facultyData.contact.email}` },
                { icon: Phone, label: 'Phone', value: facultyData.contact.phone },
                { icon: MapPin, label: 'Office', value: facultyData.contact.office },
                { icon: Globe, label: 'Website', value: 'iitp.ac.in/~pksri', link: facultyData.contact.website },
              ].map(({ icon: Icon, label, value, link }, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ x: 4 }}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white/8 border border-white/15 hover:bg-white/15 transition-all backdrop-blur-sm">
                  <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg shrink-0"><Icon size={18} /></div>
                  <div>
                    <p className="text-xs text-sky-300/70 font-black uppercase tracking-widest mb-0.5">{label}</p>
                    {link ? <a href={link} target="_blank" rel="noreferrer" className="text-white font-bold hover:text-sky-300 transition-colors text-sm break-all">{value}</a> : <p className="text-white font-medium text-sm">{value}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-3xl p-8 bg-white/8 border border-white/15 backdrop-blur-md hover:bg-white/12 transition-all">
              <div className="flex items-center gap-2 mb-4"><GraduationCap size={18} className="text-sky-300" /><span className="text-xs font-black text-sky-300 uppercase tracking-widest">Prospective Students</span></div>
              <h3 className="text-xl font-black text-white mb-3">Join the Lab</h3>
              <p className="text-sky-100/80 text-sm leading-relaxed mb-6">The lab welcomes self-motivated PhD candidates (GATE or external funding required) and MTech/MSc students in mathematical modeling, epidemiology, nonlinear dynamics, and applied mathematics.</p>
              <div className="space-y-3">
                {['Mathematical Biology & Epidemiology', 'Predator-Prey Systems', 'HIV & Viral Dynamics', 'Optimal Control', 'Nonlinear Dynamics'].map((area, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-sky-100/80"><div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />{area}</div>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-xl bg-white/8 border border-white/15 flex items-start gap-3">
                <Calendar size={16} className="text-cyan-300 shrink-0 mt-0.5" />
                <p className="text-xs text-sky-100/80 font-medium">{facultyData.contact.hours}</p>
              </div>
              <motion.a href={`mailto:${facultyData.contact.email}`} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-bold shadow-xl hover:shadow-2xl transition-shadow text-sm">
                <Mail size={16} /> Write to pksri@iitp.ac.in
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      </main>
      <CampusFooter dark={dark} />
      <DetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />

      {/* ── COMMAND PALETTE — renders as a portal overlay, Ctrl+K to open ── */}
      <CommandPalette
        facultyData={facultyData}
        onSelectItem={setSelectedItem}
        navigate={navigate}
      />
    </motion.div>
    </DarkModeContext.Provider>
  )
}

/* ──────────────────────────────────────────────────────────────
   RESEARCH PAGE
   ──────────────────────────────────────────────────────────── */

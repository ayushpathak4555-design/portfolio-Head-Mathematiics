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

export default function ResearchPage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedArea, setSelectedArea] = useState(null)
  const filtered = facultyData.researchAreas.filter(a =>
    a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase())))
  return (
    <motion.div {...pageVariants} className="min-h-screen bg-slate-50 flex flex-col">
      <ScrollProgressBar />
      <MathEquations className="pointer-events-none fixed inset-0 w-full h-full text-indigo-200/40 pointer-events-none" />
      <main>
      <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1 relative">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4">
          <div className="flex items-center gap-3">
            <IITPEmblem size={44} className="rounded-2xl shadow-md shrink-0" />
            <div><h1 className="text-3xl font-black text-slate-900">Research Areas</h1><p className="text-slate-500 text-sm mt-0.5">Flip cards for details · {filtered.length} clusters</p></div>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
              <input type="text" placeholder="Search cluster…" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2.5 w-52 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm" />
            </div>
            <motion.button onClick={() => navigate('/')} whileHover={{ y: -2 }} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-bold shadow-md text-sm">← Back</motion.button>
          </div>
        </div>
        {filtered.length === 0
          ? <div className="text-center py-20 bg-white rounded-3xl border border-slate-200"><p className="text-slate-400 font-bold">No clusters match.</p></div>
          : <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((area, i) => (
                <motion.div key={area.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                  <FlipResearchCard area={area} onClick={setSelectedArea} />
                </motion.div>
              ))}
            </div>
        }
      </div>
      </main>
      <AnimatePresence>
        {selectedArea && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedArea(null)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden w-full max-w-2xl max-h-[88vh] flex flex-col relative z-10">
              {/* Custom diagram in modal header */}
              <div className="relative h-56 overflow-hidden bg-white">
                <ResearchDiagram title={selectedArea.title} className="w-full h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                <button onClick={() => setSelectedArea(null)} className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all" aria-label="Close"><X size={18} /></button>
                <div className="absolute bottom-5 left-6 text-white flex items-center gap-3">
                  <div className={`p-2.5 bg-gradient-to-br ${gradFor(selectedArea.color)} rounded-xl shadow-lg`}>{React.createElement(selectedArea.icon, { size: 22 })}</div>
                  <h2 className="text-2xl font-black">{selectedArea.title}</h2>
                </div>
              </div>
              <div className="p-6 overflow-y-auto flex-1 space-y-5">
                <div><h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2">Summary</h4><p className="text-slate-700 text-sm leading-relaxed">{selectedArea.desc}</p></div>
                <div><h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2">Deep Dive</h4><p className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">{selectedArea.details}</p></div>
                <div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2">Tags</h4>
                  <div className="flex flex-wrap gap-2">{selectedArea.tags.map((t, i) => <span key={i} className={`text-xs font-bold px-3 py-1.5 rounded-lg border uppercase tracking-wider ${tagFor(selectedArea.color)}`}>{t}</span>)}</div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100"><BookOpen size={16} className="text-slate-400" /><span className="text-sm font-bold text-slate-600">{selectedArea.papers} peer-reviewed papers in this area</span></div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <CampusFooter />
    </motion.div>
  )
}

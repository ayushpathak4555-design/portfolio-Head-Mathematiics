import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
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

export default function PortfolioPage() {
  const navigate = useNavigate()
  const { section } = useParams()
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('latest')
  const [selectedItem, setSelectedItem] = useState(null)
  const [pubFilter, setPubFilter] = useState('all')

  const tabs = [
    { id: 'publications', label: 'Publications', icon: FileText },
    { id: 'awards', label: 'Awards', icon: Award },
    { id: 'students', label: 'Students', icon: GraduationCap },
    { id: 'memberships', label: 'Memberships', icon: Globe },
  ]

  const renderContent = () => {
    if (section === 'publications') {
      const filtered = facultyData.publications
        .filter(p => (pubFilter === 'all' || p.type === pubFilter) && (p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.venue.toLowerCase().includes(searchTerm.toLowerCase())))
        .sort((a, b) => sortBy === 'latest' ? b.year - a.year : 0)
      return (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3 flex-wrap">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input type="text" placeholder="Search publications…" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-9 pr-4 py-2 w-full border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 bg-slate-50" />
            </div>
            <div className="flex gap-2">
              {['all', 'journal', 'conference'].map(f => (
                <button key={f} onClick={() => setPubFilter(f)} className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${pubFilter === f ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'} capitalize`}>{f}</button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
              <SlidersHorizontal size={14} />
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-indigo-400">
                <option value="latest">Newest first</option>
                <option value="default">Default</option>
              </select>
            </div>
          </div>
          <div className="space-y-3">{filtered.map(pub => <PubItem key={pub.id} pub={pub} onClick={setSelectedItem} highlight={pub.year >= 2024} />)}</div>
          {filtered.length === 0 && <p className="text-center py-12 text-slate-400 font-medium">No publications match.</p>}
        </div>
      )
    }
    if (section === 'awards') {
      const filtered = facultyData.awards.filter(a => a.title.toLowerCase().includes(searchTerm.toLowerCase()))
      return (
        <div className="space-y-4">
          <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} /><input type="text" placeholder="Search awards…" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-9 pr-4 py-2 w-full sm:w-64 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 bg-white shadow-sm" /></div>
          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map((aw, idx) => {
              const Icon = aw.icon
              return (
                <motion.button key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.04 }} whileHover={{ y: -4, scale: 1.01 }}
                  onClick={() => setSelectedItem({ kind: 'award', data: aw })}
                  className={`text-left p-5 rounded-2xl border flex items-start gap-4 transition-all cursor-zoom-in ${aw.highlight ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 hover:border-amber-400 hover:shadow-lg' : 'bg-white border-slate-200 hover:border-amber-300 hover:shadow-md'}`}>
                  <div className={`p-2.5 rounded-xl ${aw.highlight ? 'bg-gradient-to-br from-amber-400 to-amber-600' : 'bg-gradient-to-br from-slate-300 to-slate-500'} text-white shrink-0 shadow-md`}><Icon size={20} /></div>
                  <div>
                    <span className={`text-xs font-black px-2.5 py-1 rounded-full ${aw.highlight ? 'bg-amber-200 text-amber-900' : 'bg-slate-100 text-slate-600'}`}>{aw.year}</span>
                    <h4 className="font-black text-slate-900 text-sm mt-2 leading-snug">{aw.title}</h4>
                    <p className="text-xs text-slate-500 mt-1">{aw.body}</p>
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>
      )
    }
    if (section === 'students') {
      const filterStudents = (arr) => arr.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.topic.toLowerCase().includes(searchTerm.toLowerCase())
      )
      const { current, placed } = facultyData.students
      return (
        <div className="space-y-10">
          <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} /><input type="text" placeholder="Search students…" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-9 pr-4 py-2 w-full sm:w-64 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 bg-white shadow-sm" /></div>

          {/* ── CURRENT MEMBERS ── */}
          <div>
            <h3 className="text-base font-black text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Current Members
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Current PhD */}
              <div className="bg-indigo-50/50 rounded-xl p-4 border border-indigo-100">
                <h4 className="font-black text-indigo-700 text-sm mb-3 flex items-center gap-2"><GraduationCap size={14} /> PhD Scholars ({filterStudents(current.phd).length})</h4>
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {filterStudents(current.phd).map((s) => (
                    <motion.button key={s.name} whileHover={{ y: -2 }} onClick={() => setSelectedItem({ kind: 'student', data: s })}
                      className="w-full text-left bg-white rounded-xl border border-indigo-200 p-3 hover:shadow-md transition-all cursor-zoom-in">
                      <div className="flex items-center gap-3">
                        <StudentAvatar name={s.name} size={38} className="rounded-full ring-2 ring-indigo-200 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-slate-800 text-sm truncate">{s.name}</p>
                          <p className="text-xs text-indigo-600 truncate">{s.topic}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">{s.placement}</p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                  {filterStudents(current.phd).length === 0 && <p className="text-xs text-slate-400 text-center py-4">No match</p>}
                </div>
              </div>
              {/* Current MTech */}
              <div className="bg-cyan-50/50 rounded-xl p-4 border border-cyan-100">
                <h4 className="font-black text-cyan-700 text-sm mb-3 flex items-center gap-2"><Users size={14} /> MTech Students ({filterStudents(current.mtech).length})</h4>
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {filterStudents(current.mtech).map((s) => (
                    <motion.button key={s.name} whileHover={{ y: -2 }} onClick={() => setSelectedItem({ kind: 'student', data: s })}
                      className="w-full text-left bg-white rounded-xl border border-cyan-200 p-3 hover:shadow-md transition-all cursor-zoom-in">
                      <div className="flex items-center gap-3">
                        <StudentAvatar name={s.name} size={38} className="rounded-full ring-2 ring-cyan-200 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-slate-800 text-sm truncate">{s.name}</p>
                          <p className="text-xs text-cyan-700 truncate">{s.topic}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">{s.status}</p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                  {filterStudents(current.mtech).length === 0 && <p className="text-xs text-slate-400 text-center py-4">No match</p>}
                </div>
              </div>
              {/* Current MSc */}
              <div className="bg-emerald-50/50 rounded-xl p-4 border border-emerald-100">
                <h4 className="font-black text-emerald-700 text-sm mb-3 flex items-center gap-2"><BookOpen size={14} /> MSc Students ({filterStudents(current.msc).length})</h4>
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {filterStudents(current.msc).map((s) => (
                    <motion.button key={s.name} whileHover={{ y: -2 }} onClick={() => setSelectedItem({ kind: 'student', data: s })}
                      className="w-full text-left bg-white rounded-xl border border-emerald-200 p-3 hover:shadow-md transition-all cursor-zoom-in">
                      <div className="flex items-center gap-3">
                        <StudentAvatar name={s.name} size={38} className="rounded-full ring-2 ring-emerald-200 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-slate-800 text-sm truncate">{s.name}</p>
                          <p className="text-xs text-emerald-600 truncate">{s.topic}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">{s.status}</p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                  {filterStudents(current.msc).length === 0 && <p className="text-xs text-slate-400 text-center py-4">No match</p>}
                </div>
              </div>
            </div>
          </div>

          {/* ── ALUMNI / PLACED ── */}
          <div>
            <h3 className="text-base font-black text-slate-800 mb-4 flex items-center gap-2">
              <Star size={15} className="text-amber-500" /> Alumni & Placed
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {/* PhD Alumni */}
              <div className="bg-indigo-50/30 rounded-xl p-4 border border-indigo-100">
                <h4 className="font-black text-indigo-600 text-sm mb-3 flex items-center gap-2"><GraduationCap size={14} /> PhD Alumni ({filterStudents(placed.phd).length})</h4>
                <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                  {filterStudents(placed.phd).map((s) => (
                    <motion.button key={s.name} whileHover={{ x: 3 }} onClick={() => setSelectedItem({ kind: 'student', data: s })}
                      className="w-full text-left bg-white rounded-lg border border-slate-200 p-2 hover:border-indigo-300 hover:shadow-sm transition-all cursor-zoom-in">
                      <p className="font-bold text-slate-800 text-xs">{s.name}</p>
                      <p className="text-[10px] text-indigo-600 truncate">{s.topic.substring(0, 45)}</p>
                      <p className="text-[9px] text-slate-400 truncate">{s.placement}</p>
                    </motion.button>
                  ))}
                </div>
              </div>
              {/* MTech Alumni */}
              <div className="bg-cyan-50/30 rounded-xl p-4 border border-cyan-100">
                <h4 className="font-black text-cyan-700 text-sm mb-3 flex items-center gap-2"><Users size={14} /> MTech Alumni ({filterStudents(placed.mtech).length})</h4>
                <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                  {filterStudents(placed.mtech).map((s) => (
                    <motion.button key={s.name} whileHover={{ x: 3 }} onClick={() => setSelectedItem({ kind: 'student', data: s })}
                      className="w-full text-left bg-white rounded-lg border border-slate-200 p-2 hover:border-cyan-300 hover:shadow-sm transition-all cursor-zoom-in">
                      <p className="font-bold text-slate-800 text-xs">{s.name}</p>
                      <p className="text-[10px] text-cyan-700 truncate">{s.topic}</p>
                      <p className="text-[9px] text-slate-400 truncate">{s.placement}</p>
                    </motion.button>
                  ))}
                </div>
              </div>
              {/* MSc Alumni */}
              <div className="bg-emerald-50/30 rounded-xl p-4 border border-emerald-100">
                <h4 className="font-black text-emerald-600 text-sm mb-3 flex items-center gap-2"><BookOpen size={14} /> MSc Alumni ({filterStudents(placed.msc).length})</h4>
                <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                  {filterStudents(placed.msc).map((s) => (
                    <motion.button key={s.name} whileHover={{ x: 3 }} onClick={() => setSelectedItem({ kind: 'student', data: s })}
                      className="w-full text-left bg-white rounded-lg border border-slate-200 p-2 hover:border-emerald-300 hover:shadow-sm transition-all cursor-zoom-in">
                      <p className="font-bold text-slate-800 text-xs">{s.name}</p>
                      <p className="text-[10px] text-emerald-600 truncate">{s.topic}</p>
                      <p className="text-[9px] text-slate-400 truncate">{s.placement}</p>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    }
    if (section === 'memberships') {
      const filtered = facultyData.memberships.filter(m => m.toLowerCase().includes(searchTerm.toLowerCase()))
      return (
        <div className="space-y-4">
          <div className="relative mb-6"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} /><input type="text" placeholder="Search networks…" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-9 pr-4 py-2 w-full sm:w-64 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 bg-white shadow-sm" /></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {filtered.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 bg-white rounded-2xl border-2 border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 shrink-0" /><span className="font-bold text-slate-700">{m}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )
    }
    return <div className="text-center py-20 bg-white rounded-3xl border border-slate-200"><h2 className="text-2xl font-black text-slate-900">Section not found</h2></div>
  }

  const sectionMeta = {
    publications: { label: 'Publications', color: 'indigo', icon: FileText },
    awards: { label: 'Awards & Honors', color: 'amber', icon: Award },
    students: { label: 'Students & Alumni', color: 'purple', icon: GraduationCap },
    memberships: { label: 'Memberships', color: 'emerald', icon: Globe },
  }
  const meta = sectionMeta[section] || { label: section, color: 'indigo', icon: FileText }

  return (
    <motion.div {...pageVariants} className="min-h-screen bg-slate-50 flex flex-col">
      <ScrollProgressBar />
      <MathEquations className="pointer-events-none fixed inset-0 w-full h-full text-indigo-200/30" />
      <main>
      <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1 relative">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <IITPEmblem size={44} className="rounded-2xl shadow-md shrink-0" />
            <div><h1 className="text-3xl font-black text-slate-900">{meta.label}</h1><p className="text-slate-500 text-sm mt-0.5">Click any card for full details</p></div>
          </div>
          <motion.button onClick={() => navigate('/')} whileHover={{ y: -2 }} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-bold shadow-md text-sm">← Back Home</motion.button>
        </div>
        <div className="flex gap-2 mb-8 overflow-x-auto pb-1 scrollbar-hide">
          {tabs.map(tab => {
            const Icon = tab.icon
            return (
              <motion.button key={tab.id} whileHover={{ y: -2 }} onClick={() => navigate(`/portfolio/${tab.id}`)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${section === tab.id ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300'}`}>
                <Icon size={15} />{tab.label}
              </motion.button>
            )
          })}
        </div>
        {renderContent()}
      </div>
      </main>
      <CampusFooter />
      <DetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </motion.div>
  )
}

/* ──────────────────────────────────────────────────────────────
   ROOT
   ──────────────────────────────────────────────────────────── */

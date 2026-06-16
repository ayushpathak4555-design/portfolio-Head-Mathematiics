import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, X, ArrowRight, Activity, FileText, Award, GraduationCap, Hash,
  Target, Beaker, ShieldCheck, Sigma, Layers,
} from 'lucide-react'
import { useDark } from '../context/DarkModeContext'
import { fuzzyScore, Highlighted } from '../utils/fuzzyScore'

const CATEGORY_META = {
  research:    { label: 'Research',    Icon: Activity,      color: '#4f46e5', bg: '#eef2ff' },
  publication: { label: 'Publication', Icon: FileText,      color: '#059669', bg: '#ecfdf5' },
  award:       { label: 'Award',       Icon: Award,         color: '#d97706', bg: '#fffbeb' },
  student:     { label: 'Student',     Icon: GraduationCap, color: '#7c3aed', bg: '#f5f3ff' },
  nav:         { label: 'Navigate',    Icon: Hash,          color: '#0891b2', bg: '#ecfeff' },
}

const RESEARCH_ICONS_MAP = {
  'Mathematical Epidemiology': Activity,
  'Predator–Prey & Ecological Dynamics': Target,
  'Within-Host Viral Dynamics (HIV)': Beaker,
  'Optimal Control & Vaccination': ShieldCheck,
  'Nonlinear Dynamics & Bifurcations': Sigma,
  'Coding Theory (CCC / ZCCS)': Layers,
}

function buildSearchIndex(facultyData) {
  const items = []
  ;['Home', 'About', 'Research', 'Portfolio', 'Contact'].forEach(s => {
    items.push({ kind: 'nav', id: `nav-${s}`, primary: `Go to ${s}`, secondary: `Scroll to ${s.toLowerCase()} section`, action: 'scroll', target: s.toLowerCase() })
  })
  facultyData.researchAreas.forEach(area => {
    items.push({ kind: 'research', id: `r-${area.title}`, primary: area.title, secondary: area.desc, searchText: `${area.title} ${area.desc} ${area.tags.join(' ')} ${area.details}`, action: 'navigate', target: '/research', icon: RESEARCH_ICONS_MAP[area.title] })
  })
  facultyData.publications.forEach(pub => {
    items.push({ kind: 'publication', id: `p-${pub.id}`, primary: pub.title, secondary: `${pub.venue} · ${pub.year}`, searchText: `${pub.title} ${pub.venue} ${pub.year}`, action: 'modal', data: pub, year: pub.year })
  })
  facultyData.awards.forEach((aw, i) => {
    items.push({ kind: 'award', id: `a-${i}`, primary: aw.title, secondary: `${aw.year} · ${aw.body}`, searchText: `${aw.title} ${aw.body} ${aw.year}`, action: 'modal', data: aw, icon: aw.icon })
  })
  const allStudentsFlat = [
    ...facultyData.students.current.phd,
    ...facultyData.students.current.mtech,
    ...facultyData.students.current.msc,
    ...facultyData.students.placed.phd,
    ...facultyData.students.placed.mtech,
    ...facultyData.students.placed.msc,
  ]
  allStudentsFlat.forEach((s, i) => {
    items.push({ kind: 'student', id: `s-${i}`, primary: s.name, secondary: `${s.topic} · ${s.placement}`, searchText: `${s.name} ${s.topic} ${s.placement}`, action: 'modal', data: s })
  })
  return items
}

function PaletteResultRow({ item, isActive, onSelect, positions, dark }) {
  const meta = CATEGORY_META[item.kind] || CATEGORY_META.nav
  const RowIcon = item.icon || meta.Icon
  const ref = useRef(null)
  useEffect(() => { if (isActive && ref.current) ref.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }, [isActive])
  return (
    <button ref={ref} onClick={onSelect} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: '10px 16px', background: isActive ? (dark ? '#1e293b' : '#f0f0ff') : 'transparent', border: 'none', borderLeft: isActive ? `3px solid ${meta.color}` : '3px solid transparent', cursor: 'pointer', textAlign: 'left', transition: 'background 0.1s' }}>
      <span style={{ flexShrink: 0, width: 32, height: 32, borderRadius: 8, background: meta.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <RowIcon size={16} color={meta.color} />
      </span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontSize: 13, fontWeight: 500, color: dark ? '#e2e8f0' : '#1e293b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', lineHeight: 1.4 }}>
          <Highlighted text={item.primary} positions={positions?.primary || []} />
        </span>
        {item.secondary && (
          <span style={{ display: 'block', fontSize: 11, color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: 1 }}>
            <Highlighted text={item.secondary} positions={positions?.secondary || []} />
          </span>
        )}
      </span>
      <span style={{ flexShrink: 0, fontSize: 10, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: meta.color, background: meta.bg, padding: '2px 7px', borderRadius: 4 }}>
        {meta.label}
      </span>
      {isActive && <ArrowRight size={14} color={meta.color} style={{ flexShrink: 0 }} />}
    </button>
  )
}

export function CommandPalette({ facultyData, onSelectItem, navigate }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const inputRef = useRef(null)
  const dark = useDark()
  const index = useMemo(() => buildSearchIndex(facultyData), [facultyData])

  const openPalette = useCallback(() => { setOpen(true); setQuery(''); setActiveIdx(0) }, [])
  const closePalette = useCallback(() => { setOpen(false); setQuery('') }, [])

  useEffect(() => {
    const handler = e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); open ? closePalette() : openPalette() }
      if (e.key === 'Escape' && open) closePalette()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, openPalette, closePalette])

  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 50) }, [open])

  const results = useMemo(() => {
    if (!query.trim()) {
      const navItems = index.filter(i => i.kind === 'nav').map(item => ({ item, score: 1, positions: {} }))
      const recentPubs = index.filter(i => i.kind === 'publication').sort((a, b) => (b.year || 0) - (a.year || 0)).slice(0, 4).map(item => ({ item, score: 1, positions: {} }))
      return [...navItems, ...recentPubs]
    }
    const scored = []
    for (const item of index) {
      const searchText = item.searchText || `${item.primary} ${item.secondary || ''}`
      const primaryResult = fuzzyScore(query, item.primary)
      const secondaryResult = fuzzyScore(query, searchText)
      const best = primaryResult ? { score: primaryResult.score * 2, positions: { primary: primaryResult.positions } } : secondaryResult ? { score: secondaryResult.score, positions: {} } : null
      if (best) scored.push({ item, ...best })
    }
    return scored.sort((a, b) => b.score - a.score).slice(0, 14)
  }, [query, index])

  const grouped = useMemo(() => {
    const order = ['nav', 'research', 'publication', 'award', 'student']
    const map = {}
    for (const r of results) { if (!map[r.item.kind]) map[r.item.kind] = []; map[r.item.kind].push(r) }
    return order.flatMap(k => map[k] ? [{ kind: k, items: map[k] }] : [])
  }, [results])

  const flatResults = grouped.flatMap(g => g.items)
  useEffect(() => setActiveIdx(0), [results])

  const handleSelect = item => {
    closePalette()
    if (item.action === 'scroll') { const el = document.getElementById(item.target); if (el) el.scrollIntoView({ behavior: 'smooth' }); else if (navigate) navigate('/') }
    else if (item.action === 'navigate') { if (navigate) navigate(item.target) }
    else if (item.action === 'modal') { if (onSelectItem) onSelectItem({ kind: item.kind, data: item.data }) }
  }

  const handleKeyDown = e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIdx(i => Math.min(i + 1, flatResults.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIdx(i => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter' && flatResults[activeIdx]) { e.preventDefault(); handleSelect(flatResults[activeIdx].item) }
  }

  const kbdStyle = { background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 4, padding: '1px 5px', fontFamily: 'monospace', fontSize: 10 }

  return (
    <AnimatePresence>
      {open && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 80 }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closePalette} style={{ position: 'absolute', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(8px)' }} />
          <motion.div initial={{ opacity: 0, y: -24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.97 }} transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 620, background: dark ? '#0f172a' : 'white', borderRadius: 16, boxShadow: '0 32px 64px rgba(0,0,0,0.22), 0 0 0 1px rgba(0,0,0,0.06)', overflow: 'hidden', display: 'flex', flexDirection: 'column', maxHeight: '70vh' }}>
            {/* Input */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderBottom: `1px solid ${dark ? '#1e293b' : '#f1f5f9'}` }}>
              <Search size={18} color="#94a3b8" style={{ flexShrink: 0 }} />
              <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} onKeyDown={handleKeyDown} placeholder="Search papers, awards, students, areas…"
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: 15, color: dark ? '#e2e8f0' : '#1e293b', background: 'transparent', fontFamily: 'inherit' }} />
              {query && <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }} aria-label="Clear search"><X size={15} color="#94a3b8" /></button>}
              <button onClick={closePalette} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex', alignItems: 'center', borderRadius: 6 }} title="Close (Esc)"><X size={16} color="#94a3b8" /></button>
            </div>
            {/* Results */}
            <div style={{ overflowY: 'auto', flex: 1 }}>
              {flatResults.length === 0 && query
                ? <div style={{ padding: '40px 20px', textAlign: 'center', color: '#94a3b8', fontSize: 14 }}>No results for "{query}"</div>
                : grouped.map(({ kind, items }) => {
                  const meta = CATEGORY_META[kind]
                  return (
                    <div key={kind}>
                      <div style={{ padding: '8px 16px 4px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: meta.color, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <meta.Icon size={11} />{meta.label}
                      </div>
                      {items.map(({ item, positions }) => {
                        const flatIdx = flatResults.findIndex(r => r.item.id === item.id)
                        return <PaletteResultRow key={item.id} item={item} isActive={flatIdx === activeIdx} onSelect={() => handleSelect(item)} positions={positions} dark={dark} />
                      })}
                    </div>
                  )
                })
              }
            </div>
            {/* Footer */}
            <div style={{ borderTop: `1px solid ${dark ? '#1e293b' : '#f1f5f9'}`, padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 16, fontSize: 11, color: '#94a3b8', background: dark ? '#0f172a' : 'white' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><kbd style={kbdStyle}>↑↓</kbd>navigate</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><kbd style={kbdStyle}>↵</kbd>select</span>
              <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4 }}><kbd style={kbdStyle}>⌘K</kbd>toggle</span>
              {flatResults.length > 0 && <span style={{ color: '#cbd5e1' }}>{flatResults.length} result{flatResults.length !== 1 ? 's' : ''}</span>}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

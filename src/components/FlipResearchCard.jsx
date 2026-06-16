import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useDark } from '../context/DarkModeContext'
import { ResearchDiagram } from '../diagrams'
import { gradFor, tagFor } from '../utils/styleHelpers'

export const FlipResearchCard = React.memo(function FlipResearchCard({ area, onClick }) {
  const [flipped, setFlipped] = useState(false)
  const dark = useDark()
  const Icon = area.icon
  const grad = gradFor(area.color)
  const tag = tagFor(area.color)
  return (
    <div className="relative h-72 cursor-pointer perspective-1000" onClick={() => { setFlipped(f => !f); onClick && onClick(area) }} style={{ perspective: '1000px' }}>
      <motion.div animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} style={{ transformStyle: 'preserve-3d', position: 'absolute', inset: 0 }}>
        {/* FRONT */}
        <div className={`absolute inset-0 rounded-2xl border overflow-hidden shadow-sm hover:shadow-xl transition-shadow ${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`} style={{ backfaceVisibility: 'hidden' }}>
          {/* ← Custom SVG diagram replacing stock photo */}
          <div className="h-36 relative overflow-hidden bg-white">
            <ResearchDiagram title={area.title} className="w-full h-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
            <div className={`absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center shadow-lg`}>
              <Icon size={20} className="text-white" />
            </div>
            <div className="absolute top-3 right-3 bg-white/90 text-xs font-bold px-2 py-1 rounded-lg text-slate-700">{area.papers} papers</div>
          </div>
          <div className="p-4">
            <h3 className={`font-black text-base leading-snug mb-2 ${dark ? 'text-white' : 'text-slate-900'}`}>{area.title}</h3>
            <div className="flex flex-wrap gap-1.5">
              {area.tags.map((t, i) => <span key={i} className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider border ${tag}`}>{t}</span>)}
            </div>
            <p className="mt-2 text-xs text-indigo-500 font-bold flex items-center gap-1">Flip for details <ChevronRight size={12} /></p>
          </div>
        </div>
        {/* BACK */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${grad} p-5 flex flex-col justify-between shadow-xl`} style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <div>
            <h3 className="font-black text-white text-base mb-3 leading-snug">{area.title}</h3>
            <p className="text-white/85 text-xs leading-relaxed line-clamp-6">{area.details}</p>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/60 text-xs font-bold">{area.papers} peer-reviewed papers</span>
            <ChevronLeft size={14} className="text-white/60" />
          </div>
        </div>
      </motion.div>
    </div>
  )
})

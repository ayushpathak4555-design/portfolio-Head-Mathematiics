import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { useDark } from '../context/DarkModeContext'

export const PubItem = React.memo(function PubItem({ pub, onClick, highlight }) {
  const ref = useRef(null)
  const dark = useDark()
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const typeColor = pub.type === 'journal' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-purple-100 text-purple-700 border-purple-200'
  return (
    <motion.button ref={ref} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4 }} onClick={() => onClick({ kind: 'publication', data: pub })}
      className={`w-full text-left p-5 rounded-2xl border flex justify-between items-start gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg cursor-zoom-in ${highlight ? (dark ? 'bg-indigo-950/50 border-indigo-700 hover:border-indigo-500' : 'bg-indigo-50 border-indigo-300 hover:border-indigo-500') : (dark ? 'bg-slate-800/80 border-slate-700 hover:border-indigo-600' : 'bg-white border-slate-200 hover:border-indigo-400 hover:shadow-md')}`}>
      <div className="flex gap-4 flex-1">
        <div className="flex flex-col items-center gap-1 shrink-0 mt-0.5">
          <span className={`text-lg font-black tabular-nums leading-none ${dark ? 'text-slate-600' : 'text-slate-300'}`}>{pub.year}</span>
          <div className={`w-px flex-1 min-h-[16px] ${dark ? 'bg-slate-700' : 'bg-slate-200'}`} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2 flex-wrap"><span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase border ${typeColor}`}>{pub.type}</span></div>
          <p className={`font-bold text-sm leading-snug ${dark ? 'text-slate-100' : 'text-slate-900'}`}>{pub.title}</p>
          <p className={`text-xs mt-1.5 font-medium italic ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{pub.venue}</p>
        </div>
      </div>
      <ExternalLink size={16} className={`shrink-0 mt-1 ${dark ? 'text-slate-600' : 'text-slate-300'}`} />
    </motion.button>
  )
})

import React from 'react'
import { motion } from 'framer-motion'

export function SectionDots({ active, dark }) {
  const sections = ['home', 'about', 'research', 'portfolio', 'contact']
  return (
    <div className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3">
      {sections.map(s => (
        <button key={s} onClick={() => document.getElementById(s)?.scrollIntoView({ behavior: 'smooth' })} className="group relative flex items-center justify-end gap-2" aria-label={s}>
          <motion.span className={`text-xs font-bold px-2 py-0.5 rounded-md shadow border opacity-0 group-hover:opacity-100 transition-opacity capitalize whitespace-nowrap ${dark ? 'bg-slate-800 text-slate-200 border-slate-700' : 'bg-white/90 text-slate-600 border-slate-200'}`}>{s}</motion.span>
          <motion.div animate={{ scale: active === s ? 1.3 : 1, backgroundColor: active === s ? '#4f46e5' : dark ? '#475569' : '#cbd5e1' }} transition={{ duration: 0.2 }} className="w-2.5 h-2.5 rounded-full" />
        </button>
      ))}
    </div>
  )
}

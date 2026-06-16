import React from 'react'
import { motion } from 'framer-motion'
import { ChevronUp } from 'lucide-react'
import { IITPEmblem, AdminBuilding, MathEquations } from './Motifs'
import { facultyData } from '../data/facultyData'

export function CampusFooter({ dark }) {
  return (
    <footer className="relative overflow-hidden border-t border-sky-900/40 pt-16 pb-8 px-4 sm:px-6 lg:px-8 text-slate-200"
      style={{ background: 'linear-gradient(135deg, #0c1445 0%, #0f2167 40%, #0e3a8c 70%, #0891b2 100%)' }}>
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(56,189,248,0.12), transparent 70%)' }} />
      <MathEquations className="pointer-events-none absolute inset-0 w-full h-full text-sky-300 opacity-20" />
      <AdminBuilding className="pointer-events-none absolute right-6 top-10 w-56 opacity-20 hidden lg:block" stroke="#38bdf8" />
      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <IITPEmblem size={56} className="shadow-lg rounded-xl" />
              <div>
                <p className="font-black text-sm text-white leading-tight">Indian Institute of Technology Patna</p>
                <p className="text-xs text-sky-300">Bihta, Patna, Bihar 801106</p>
              </div>
            </div>
            <p className="text-xs text-blue-100/70 leading-relaxed max-w-sm">Personal academic portfolio of Dr. Prashant K Srivastava — Mathematical Modeling Lab, Dept. of Mathematics, IIT Patna.</p>
          </div>
          <div className="space-y-3">
            <p className="text-xs font-black text-sky-300 uppercase tracking-widest">Navigate</p>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
              {['Home', 'About', 'Research', 'Portfolio', 'Contact'].map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} className="text-blue-100/80 hover:text-sky-300 font-medium transition-colors">{l}</a>
              ))}
            </div>
          </div>
          <div className="relative space-y-4">
            <p className="text-xs font-black text-sky-300 uppercase tracking-widest">Mathematical Modeling Lab</p>
            <p className="text-xs text-blue-100/70 leading-relaxed">Research in epidemiology, predator-prey dynamics, within-host viral models, optimal control, and nonlinear dynamics.</p>
            <motion.button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="absolute right-0 bottom-0 p-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg" whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} aria-label="Scroll to top">
              <ChevronUp size={16} />
            </motion.button>
          </div>
        </div>
        <div className="border-t border-sky-700/50 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-medium text-sky-200/50">
          <p>© {new Date().getFullYear()} {facultyData.institution}. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">
            <a href={facultyData.contact.website} target="_blank" rel="noreferrer" className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 font-bold hover:opacity-80">iitp.ac.in/~pksri</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

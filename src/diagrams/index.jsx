import React from 'react'
import { SIREpidemiologyDiagram } from './SIREpidemiologyDiagram'
import { PhaseDiagram } from './PhaseDiagram'
import { PredatorPreyDiagram } from './PredatorPreyDiagram'
import { HIVDiagram } from './HIVDiagram'
import { OptimalControlDiagram } from './OptimalControlDiagram'
import { CodingTheoryDiagram } from './CodingTheoryDiagram'

const DIAGRAM_MAP = {
  'Mathematical Epidemiology':            React.memo(SIREpidemiologyDiagram),
  'Nonlinear Dynamics & Bifurcations':    React.memo(PhaseDiagram),
  'Predator–Prey & Ecological Dynamics':  React.memo(PredatorPreyDiagram),
  'Within-Host Viral Dynamics (HIV)':     React.memo(HIVDiagram),
  'Optimal Control & Vaccination':        React.memo(OptimalControlDiagram),
  'Coding Theory (CCC / ZCCS)':           React.memo(CodingTheoryDiagram),
}

export const ResearchDiagram = React.memo(function ResearchDiagram({ title, className = 'w-full h-full' }) {
  const Diagram = DIAGRAM_MAP[title]
  if (!Diagram) return <div className={`${className} bg-slate-50 flex items-center justify-center`}><span className="text-xs text-slate-400">{title}</span></div>
  return <div className={className}><Diagram /></div>
})

import { useMemo, useState } from 'react'
import { programs } from '../data/programs.js'
import ProgramCard from '../components/ProgramCard.jsx'

export default function Programs(){
  const [filter, setFilter] = useState('All')
  const regions = ['All', ...Array.from(new Set(programs.flatMap(p => p.regions)))]
  const view = useMemo(()=>{
    if (filter==='All') return programs
    return programs.filter(p => p.regions.includes(filter))
  }, [filter])

  return (
    <main className="container" style={{padding:'20px 0 32px'}}>
      <h1>Programs & Impact</h1>
      <div className="badgelist" style={{marginTop:8}}>
        {regions.map(r => (
          <button key={r} className="chip" onClick={()=>setFilter(r)} aria-pressed={filter===r}>{r}</button>
        ))}
      </div>
      <div className="grid" style={{marginTop:14}}>
        {view.map(p => <ProgramCard key={p.id} program={p} />)}
      </div>
    </main>
  )
}

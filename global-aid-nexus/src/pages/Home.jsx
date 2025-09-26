import { impact } from '../data/site.js'
import { formatNumber } from '../utils/format.js'
import { Link } from 'react-router-dom'
import { programs } from '../data/programs.js'
import ProgramCard from '../components/ProgramCard.jsx'

export default function Home(){
  const top = programs.slice(0,3)
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1>From Crisis to Recovery, We Stand With Every Community</h1>
          <p className="sub">Global Aid Nexus connects donors, experts, and volunteers to deliver faster, smarter humanitarian aid.</p>
          <div style={{display:'flex', gap:10, marginTop:12}}>
            <Link to="/get-involved" className="btn primary">Donate / Volunteer</Link>
            <Link to="/programs" className="btn ghost">Explore Programs</Link>
          </div>
          <div className="kpis">
            <div className="kpi"><div className="big">{formatNumber(impact.meals)}</div><div className="muted">Meals Served</div></div>
            <div className="kpi"><div className="big">{formatNumber(impact.shelters)}</div><div className="muted">Shelters Built</div></div>
            <div className="kpi"><div className="big">{formatNumber(impact.volunteers)}</div><div className="muted">Volunteers</div></div>
            <div className="kpi"><div className="big">{formatNumber(impact.water_kits)}</div><div className="muted">Water Kits Delivered</div></div>
          </div>
          <div className="hero-media" role="img" aria-label="Abstract world map visualization"></div>
        </div>
      </section>

      <section className="container" style={{padding:'16px 0 32px'}}>
        <h2>Featured Programs</h2>
        <div className="grid" style={{marginTop:12}}>
          {top.map(p => <ProgramCard key={p.id} program={p} />)}
        </div>
      </section>

      <section className="container notice">
        This is a demo site. Replace images and copy with your own content. No real donations are processed.
      </section>
    </main>
  )
}

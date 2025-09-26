import { Link } from 'react-router-dom'

export default function ProgramCard({ program }){
  return (
    <article className="card">
      <figure className="img">
        <img src={program.cover} alt="" loading="lazy"/>
      </figure>
      <div className="body">
        <h3 style={{margin:'0 0 4px'}}>{program.name}</h3>
        <p className="muted" style={{margin:0}}>{program.blurb}</p>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:10}}>
          <div className="badgelist">
            {program.regions.slice(0,3).map(r => <span key={r} className="chip">{r}</span>)}
          </div>
          <Link to={`/program/${program.id}`} className="btn ghost">Explore</Link>
        </div>
      </div>
    </article>
  )
}

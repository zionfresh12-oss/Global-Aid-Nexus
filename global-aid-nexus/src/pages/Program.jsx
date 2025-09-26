import { useParams, Link } from 'react-router-dom'
import { programs } from '../data/programs.js'

export default function Program(){
  const { id } = useParams()
  const p = programs.find(x => x.id === id)
  if (!p) return <main className="container" style={{padding:'20px 0'}}><h1>Program not found</h1></main>

  return (
    <main className="container" style={{padding:'20px 0 32px'}}>
      <figure className="img" style={{height:260}}>
        <img src={p.cover} alt="" style={{height:'100%', objectFit:'cover'}}/>
      </figure>
      <h1 style={{marginTop:12}}>{p.name}</h1>
      <p className="muted">{p.blurb}</p>
      <div className="sep"></div>
      <h3>What We Do</h3>
      <ul>
        {p.details.map((d,i) => <li key={i}>{d}</li>)}
      </ul>
      <div className="sep"></div>
      <div className="badgelist">
        {p.regions.map(r => <span key={r} className="chip">{r}</span>)}
      </div>
      <div style={{marginTop:14}}>
        <Link to="/get-involved" className="btn primary">Support This Program</Link>
      </div>
    </main>
  )
}

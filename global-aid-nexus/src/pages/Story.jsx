import { useParams } from 'react-router-dom'
import { stories } from '../data/stories.js'

export default function Story(){
  const { id } = useParams()
  const s = stories.find(x => x.id === id)
  if (!s) return <main className="container" style={{padding:'20px 0'}}><h1>Story not found</h1></main>

  return (
    <main className="container" style={{padding:'20px 0 32px'}}>
      <figure className="img" style={{height:260}}>
        <img src={s.cover} alt="" style={{height:'100%', objectFit:'cover'}}/>
      </figure>
      <h1 style={{marginTop:12}}>{s.title}</h1>
      <p style={{whiteSpace:'pre-wrap'}} className="muted">{s.body}</p>
    </main>
  )
}

import { stories } from '../data/stories.js'
import StoryCard from '../components/StoryCard.jsx'

export default function Stories(){
  return (
    <main className="container" style={{padding:'20px 0 32px'}}>
      <h1>Stories & Updates</h1>
      <p className="muted">Real people, real change — field notes and community voices.</p>
      <div className="grid" style={{marginTop:12}}>
        {stories.map(s => <StoryCard key={s.id} story={s} />)}
      </div>
    </main>
  )
}

import { Link } from 'react-router-dom'

export default function StoryCard({ story }){
  return (
    <article className="card">
      <figure className="img">
        <img src={story.cover} alt="" loading="lazy"/>
      </figure>
      <div className="body">
        <h3 style={{margin:'0 0 4px'}}>{story.title}</h3>
        <p className="muted" style={{margin:0}}>{story.excerpt}</p>
        <div style={{display:'flex', justifyContent:'flex-end', marginTop:10}}>
          <Link to={`/story/${story.id}`} className="btn ghost">Read</Link>
        </div>
      </div>
    </article>
  )
}

import { useState } from 'react'

export default function Contact(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')

  const submit = (e) => {
    e.preventDefault()
    alert('Thanks for reaching out! (Demo: no message sent)')
  }

  return (
    <main className="container" style={{padding:'20px 0 32px'}}>
      <h1>Contact Us</h1>
      <section className="card" style={{padding:16, marginTop:12}}>
        <form onSubmit={submit}>
          <div className="row">
            <div>
              <label htmlFor="name">Full Name</label>
              <input id="name" className="input" value={name} onChange={e=>setName(e.target.value)} required/>
            </div>
            <div>
              <label htmlFor="email">Email</label>
              <input id="email" type="email" className="input" value={email} onChange={e=>setEmail(e.target.value)} required/>
            </div>
          </div>
          <div style={{marginTop:10}}>
            <label htmlFor="msg">Message</label>
            <textarea id="msg" rows="5" className="input" value={msg} onChange={e=>setMsg(e.target.value)} required/>
          </div>
          <button className="btn primary" style={{marginTop:12}}>Send</button>
        </form>
      </section>
      <section className="card" style={{padding:16, marginTop:16}} aria-label="Map">
        <h3>Our Global Offices</h3>
        <div className="hero-media" role="img" aria-label="World map with highlighted regions"></div>
        <p className="muted" style={{marginTop:8}}>Map placeholder. Integrate a real map widget in production.</p>
      </section>
    </main>
  )
}

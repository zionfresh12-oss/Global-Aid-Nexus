import { useMemo, useState } from 'react'

export default function GetInvolved(){
  const [amount, setAmount] = useState(50)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Volunteer')

  const impact = useMemo(()=>{
    const meals = Math.floor(amount / 2)
    const water = Math.floor(amount / 5)
    return { meals, water }
  }, [amount])

  const submit = (e) => {
    e.preventDefault()
    alert('Thanks! This is a demo — no real payment or signup is processed.')
  }

  return (
    <main className="container" style={{padding:'20px 0 32px'}}>
      <h1>Get Involved</h1>
      <p className="muted">Donate or volunteer — every action creates a ripple of impact.</p>

      <section className="card" style={{padding:16, marginTop:12}}>
        <h3>Donate (Demo)</h3>
        <label htmlFor="amt">Donation Amount: ${amount}</label>
        <input id="amt" type="range" min="5" max="500" value={amount} onChange={e=>setAmount(+e.target.value)} />
        <div className="badgelist" style={{marginTop:8}}>
          <span className="chip">{impact.meals} meals</span>
          <span className="chip">{impact.water} water kits</span>
        </div>
        <button className="btn primary" style={{marginTop:10}} onClick={()=>alert('Demo: no payment processed')}>Proceed to Donate</button>
      </section>

      <section className="card" style={{padding:16, marginTop:16}}>
        <h3>Volunteer Signup (Demo)</h3>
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
            <label htmlFor="role">How would you like to help?</label>
            <select id="role" className="input" value={role} onChange={e=>setRole(e.target.value)}>
              <option>Volunteer</option>
              <option>Fundraise</option>
              <option>Partner</option>
            </select>
          </div>
          <div style={{marginTop:10}}>
            <label htmlFor="msg">Message (optional)</label>
            <textarea id="msg" rows="4" className="input" placeholder="Tell us about your skills or availability..."></textarea>
          </div>
          <button className="btn primary" style={{marginTop:12}}>Submit</button>
        </form>
      </section>
    </main>
  )
}

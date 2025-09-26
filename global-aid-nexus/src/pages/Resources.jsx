export default function Resources(){
  const items = [
    {name:'Emergency Prep Checklist (PDF)', href:'#'},
    {name:'First Aid Quick Guide (PDF)', href:'#'},
    {name:'Water Purification Methods (PDF)', href:'#'},
    {name:'Volunteer Safety Brief (PDF)', href:'#'}
  ]
  return (
    <main className="container" style={{padding:'20px 0 32px'}}>
      <h1>Resources</h1>
      <p className="muted">Guides and checklists to help you prepare and respond.</p>
      <table className="table" style={{marginTop:12}}>
        <thead><tr><th>Title</th><th>Action</th></tr></thead>
        <tbody>
          {items.map((it,i)=>(
            <tr key={i}>
              <td>{it.name}</td>
              <td><a className="btn ghost" href={it.href} onClick={(e)=>{e.preventDefault(); alert('Demo: file not available');}}>Download</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}

import { NavLink, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Programs from './pages/Programs.jsx'
import Program from './pages/Program.jsx'
import GetInvolved from './pages/GetInvolved.jsx'
import Stories from './pages/Stories.jsx'
import Story from './pages/Story.jsx'
import About from './pages/About.jsx'
import Resources from './pages/Resources.jsx'
import Contact from './pages/Contact.jsx'

function Header(){
  return (
    <header aria-label="Primary">
      <div className="container nav">
        <div className="brand">
          <span className="badge" aria-hidden>GAN</span>
          <div>
            <div>Global Aid Nexus</div>
            <small className="sub">Connecting Compassion With Action</small>
          </div>
        </div>
        <NavLink to="/" className={({isActive})=>isActive?'active':undefined}>Home</NavLink>
        <NavLink to="/programs" className={({isActive})=>isActive?'active':undefined}>Programs</NavLink>
        <NavLink to="/stories" className={({isActive})=>isActive?'active':undefined}>Stories</NavLink>
        <NavLink to="/get-involved" className={({isActive})=>isActive?'active':undefined}>Get Involved</NavLink>
        <NavLink to="/resources" className={({isActive})=>isActive?'active':undefined}>Resources</NavLink>
        <NavLink to="/about" className={({isActive})=>isActive?'active':undefined}>About</NavLink>
        <NavLink to="/contact" className={({isActive})=>isActive?'active':undefined}>Contact</NavLink>
      </div>
    </header>
  )
}

function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        © {new Date().getFullYear()} Global Aid Nexus — Demo informational site.
      </div>
    </footer>
  )
}

export default function App(){
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/program/:id" element={<Program />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/story/:id" element={<Story />} />
        <Route path="/get-involved" element={<GetInvolved />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

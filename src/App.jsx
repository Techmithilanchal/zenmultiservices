

import './App.css'
import { useEffect } from 'react'
import { NavLink, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Product from './pages/Product.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Project from './pages/Project.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  function closeNav() {
    const root = document.documentElement
    root.classList.remove('nav-open')
  }

  useEffect(() => {
    function handleDocClick(e) {
      const root = document.documentElement
      if (!root.classList.contains('nav-open')) return
      const target = e.target
      // if click is inside nav-bar or nav-toggle, ignore
      if (target.closest && target.closest('.nav-bar')) return
      // otherwise close
      root.classList.remove('nav-open')
    }

    function handleKey(e) {
      if (e.key === 'Escape') {
        document.documentElement.classList.remove('nav-open')
      }
    }

    document.addEventListener('click', handleDocClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('click', handleDocClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  return (
    <div className="app">
      <header className="site-header">
        <nav className="nav-bar">
          <div className="nav-left">
            <div className="nav-logo">
              <NavLink to="/" onClick={closeNav} style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
                <img src="/zen-logo.png" alt="Zen Multi Services Logo" className="logo-img" />
                <span className="logo-text">ZEN MULTI SERVICES</span>
              </NavLink>
            </div>
          </div>

          <button
            className="nav-toggle"
            aria-label="Toggle navigation"
            onClick={(e) => {
              const root = document.documentElement
              root.classList.toggle('nav-open')
            }}
          >
            <span />
            <span />
            <span />
          </button>

          <ul className="nav-list">
            <li>
              <NavLink to="/" onClick={closeNav} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/product" onClick={closeNav} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                Product
              </NavLink>
            </li>
            <li>
              <NavLink to="/project" onClick={closeNav} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                Project
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" onClick={closeNav} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" onClick={closeNav} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/product/:productId" element={<ProductDetail />} />
          <Route path="/project" element={<Project />} />
          <Route path="/project/:projectId" element={<ProjectDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App

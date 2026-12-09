import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'

const navItems = [
  ['/', 'HOME'],
  ['/about', 'ABOUT'],
  ['/services', 'SERVICES'],
  ['/work', 'WORK'],
  ['/insights', 'INSIGHTS'],
]

const logos = {
  '/': 'sulispace-y.svg',
  '/about': 'sulispace-c.svg',
  '/services': 'sulispace-c.svg',
  '/work': 'sulispace-k.svg',
  '/insights': 'sulispace-y.svg',
  '/contact': 'sulispace-m.svg',
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <header className="site-header">
      <div className="shell nav-shell">
        <Link className="brand" to="/" aria-label="SULIspace home">
          <img src={`/image/svg/${logos[location.pathname] || 'sulispace-y.svg'}`} alt="SULIspace" />
        </Link>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
        <nav id="main-navigation" className={`main-nav ${open ? 'is-open' : ''}`}>
          <div className="nav-links">
            {navItems.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'}>
                {label}
              </NavLink>
            ))}
          </div>
          {location.pathname !== '/contact' && (
            <Link className="outline-button nav-cta" to="/contact">
              LET'S TALK <span aria-hidden="true">↗</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}

function Hero({ eyebrow = 'INDEPENDENT CREATIVE STUDIO · INDIA / EVERYWHERE', title, lead }) {
  return (
    <section className="hero-section">
      <div className="shell">
        <small>{eyebrow}</small>
        <h1>{title}</h1>
        <div className="hero-footer">
          <p>{lead || 'We are SULI SPACE — an independent creative design studio blending artistic thinking, strategic insights and intentional digital experiences.'}</p>
          <Link className="outline-button light" to="/work">
            OUR WORK <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

function WhatWeAre() {
  return (
    <section className="intro-section">
      <div className="shell">
        <small>1 / WHAT WE ARE</small>
        <div className="intro-grid">
          <h2>Not just a design<br />studio.<br /><em>A space for ideas</em><br />to take shape.</h2>
          <div className="intro-copy">
            <img src="/image/svg/art-ux.svg" alt="Art, UI and UX" />
            <p>We believe great design lives at the intersection of creativity, clarity and purpose. From understanding people to shaping brands and designing digital experiences, we turn complex ideas into meaningful outcomes.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const items = [
    ['Brand strategy', 'Finding the clear idea at the heart of your brand.'],
    ['Visual identity', 'Building distinctive systems that stay recognisable everywhere.'],
    ['Digital experience', 'Creating thoughtful interfaces that feel simple and human.'],
  ]
  return (
    <section className="services-section">
      <div className="shell">
        <small>2 / WHAT WE DO</small>
        <div className="accordion">
          {items.map(([title, copy], index) => (
            <details key={title} open={index === 0}>
              <summary>
                <span><b>0{index + 1}</b> {title}</span>
                <span className="plus" aria-hidden="true">+</span>
              </summary>
              <p>{copy}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Page({ title, eyebrow, lead, contact = false }) {
  return (
    <>
      {contact ? (
        <section className="contact-section">
          <div className="shell">
            <small>START A CONVERSATION</small>
            <h1>{title}</h1>
            <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
              <label>
                Your name
                <input name="name" type="text" placeholder="Name" required />
              </label>
              <label>
                Email address
                <input name="email" type="email" placeholder="hello@example.com" required />
              </label>
              <label>
                Tell us about the project
                <textarea name="message" placeholder="A few words about your idea" rows="4" required />
              </label>
              <button className="outline-button" type="submit">SEND MESSAGE <span aria-hidden="true">↗</span></button>
            </form>
          </div>
        </section>
      ) : (
        <Hero eyebrow={eyebrow} title={title} lead={lead} />
      )}
      {!contact && <WhatWeAre />}
      {!contact && <Services />}
    </>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Page title={<>Good design doesn't<br />just look <em>different.</em><br />It makes a difference.</>} />} />
          <Route path="/about" element={<Page title={<>We make ideas<br /><em>feel inevitable.</em></>} eyebrow="ABOUT SULISPACE" />} />
          <Route path="/services" element={<Page title={<>From first thought<br />to <em>finished form.</em></>} eyebrow="SERVICES" />} />
          <Route path="/work" element={<Page title={<>Selected work.<br /><em>Meaningful outcomes.</em></>} eyebrow="OUR WORK" />} />
          <Route path="/insights" element={<Page title={<>Notes on design,<br /><em>culture and clarity.</em></>} eyebrow="INSIGHTS" />} />
          <Route path="/contact" element={<Page title={<>Let's make<br /><em>something meaningful.</em></>} contact />} />
          <Route path="*" element={<Page title={<>Page not found.<br /><em>Let's go home.</em></>} />} />
        </Routes>
      </main>
    </>
  )
}

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { navLinks, site, socialLinks } from '../data/site.js'
import { hoverSpring, spring, useScrollToHash } from '../lib/motion.js'
import { Appear, Button, Logo } from './Ui.jsx'

function Header() {
  const [open, setOpen] = useState(false)
  const { key } = useLocation()
  useEffect(() => setOpen(false), [key])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <motion.header className="header" initial={{ opacity: 0.001, y: -150 }} animate={{ opacity: 1, y: 0 }} transition={spring(1)}>
      <motion.nav
        className={`nav ${open ? 'is-open' : ''}`}
        aria-label="Main"
        initial={false}
        animate={{ height: open ? 'auto' : 60, backgroundColor: open ? 'rgba(241, 235, 224, 1)' : 'rgba(241, 235, 224, 0)' }}
        transition={{ ...hoverSpring, backgroundColor: { duration: 0.2 } }}
      >
        <div className="nav-bar">
          <Logo onClick={() => setOpen(false)} />
          <button className="nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <i /><i /><i />
          </button>
        </div>
        <motion.div id="menu" className="nav-items" inert={!open} initial={false} animate={{ x: open ? 0 : 48 }} transition={hoverSpring}>
          {navLinks.map((l) => (
            <Link key={l.label} className="t-body" to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <Button to="/appointment">Request Appointment</Button>
        </motion.div>
      </motion.nav>
    </motion.header>
  )
}

function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      <Appear className="footer-top">
        <div className="footer-brand">
          <Logo />
          <p className="t-small balance">{site.tagline}</p>
        </div>
        <div className="footer-col">
          <h2 className="t-eyebrow">Quick links</h2>
          {navLinks.map((l) => <Link key={l.label} className="t-small" to={l.to}>{l.label}</Link>)}
          <Link className="t-small" to="/appointment">Book</Link>
        </div>
        <div className="footer-col">
          <h2 className="t-eyebrow">Social</h2>
          {socialLinks.map((l) => <a key={l.label} className="t-small" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}
        </div>
        <div className="footer-col">
          <h2 className="t-eyebrow">Visit</h2>
          <a className="t-small" href={site.mapUrl} target="_blank" rel="noreferrer">{site.address}</a>
          <a className="t-small" href={site.phoneLink}>{site.phone}</a>
          <a className="t-small" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </Appear>
      <Appear className="footer-line" />
      <Appear className="footer-bottom t-small">
        <p>{site.copyright}</p>
        <p>{site.credit}</p>
      </Appear>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useScrollToHash()
  return (
    <>
      <Header />
      <div key={pathname}>
        <Outlet />
        <Footer />
      </div>
    </>
  )
}

import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import FaqItem from '../components/Faq.jsx'
import Icon from '../components/Icon.jsx'
import Testimonials from '../components/Testimonials.jsx'
import { Appear, Button, ZoomPhoto } from '../components/Ui.jsx'
import Video from '../components/Video.jsx'
import services from '../data/services.json'
import { faqs, team, values } from '../data/site.js'
import { hoverSpring, spring, usePageMeta } from '../lib/motion.js'

export default function Home() {
  usePageMeta(
    'Vetz | Thoughtful Veterinary Care in Austin',
    'Calmer visits, clear communication, and thoughtful everyday care for dogs and cats. Book a visit at Vetz.',
  )
  return (
    <main>
      <section className="hero">
        <div className="hero-photo"><img src="/images/hero.png" alt="Veterinarian examining a happy golden retriever" fetchPriority="high" /></div>
        <div className="hero-fade" />
        <Appear className="hero-inner">
          <div className="hero-copy">
            <h1 className="t-h1">Exceptional<br />veterinary care<br />for a healthier,<br />happier life.</h1>
            <p className="t-intro muted balance">A modern veterinary clinic dedicated to compassionate, high-quality care for your pets at every stage of life.</p>
            <div className="hero-buttons">
              <Button to="/appointment">Book Appointment</Button>
              <Button to="/#services" variant="outline">Our Services</Button>
            </div>
          </div>
        </Appear>
      </section>

      <motion.div className="values" initial={{ opacity: 0, y: 150 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px 150px 0px' }} transition={spring(1)}>
        {values.map((v) => (
          <div className="value" key={v.title}>
            <span className="value-icon"><Icon name={v.icon} size={44} stroke={1.5} /></span>
            <div>
              <p className="t-text">{v.title}</p>
              <p className="t-small muted balance">{v.text}</p>
            </div>
          </div>
        ))}
      </motion.div>

      <section id="services" className="section">
        <Appear className="heading">
          <p className="t-eyebrow muted">Our services</p>
          <h2 className="t-h2">Comprehensive care<br />for every life stage.</h2>
          <p className="t-intro muted">From preventive wellness to advanced treatment, we provide<br />essential veterinary services to keep your pet healthy and thriving.</p>
        </Appear>
        <Appear className="cards">
          {services.map((s) => (
            <Link className="card" to={`/services/${s.slug}`} key={s.slug}>
              <div className="card-photo"><ZoomPhoto src={s.image} /></div>
              <div className="card-copy">
                <h3 className="t-lead">{s.cardName}</h3>
                <p className="t-body muted">{s.cardText}</p>
                <motion.span className="card-arrow arrow" whileHover={{ y: -4 }} transition={hoverSpring} aria-hidden="true">→</motion.span>
              </div>
            </Link>
          ))}
        </Appear>
      </section>

      <section id="team" className="section team">
        <Appear className="team-intro">
          <p className="t-eyebrow muted">Our team</p>
          <h2 className="t-h2">Meet our<br />veterinary team.</h2>
          <p className="t-intro muted">A caring and experienced team committed to the health, comfort, and long-term well-being of your pet.</p>
        </Appear>
        {team.map((p) => (
          <Appear className="vet" key={p.name}>
            <div className="vet-photo"><ZoomPhoto src={p.image} alt={`Portrait of ${p.name}`} /></div>
            <div className="vet-caption">
              <h3 className="t-lead">{p.name}</h3>
              <p className="t-eyebrow muted">{p.role}</p>
            </div>
          </Appear>
        ))}
      </section>

      <div className="section"><Testimonials /></div>

      <section className="section video-section">
        <Appear className="heading">
          <h2 className="t-h2">A closer look at care.</h2>
          <p className="t-body muted">Watch the video and discover more about caring for the pets who make our lives brighter.</p>
        </Appear>
        <Video />
      </section>

      <section id="faq" className="section">
        <Appear className="heading">
          <p className="t-eyebrow muted">FAQ</p>
          <h2 className="t-h2">Frequently asked questions.</h2>
        </Appear>
        <Appear className="faq">
          {faqs.map((f) => <FaqItem key={f.q} {...f} />)}
        </Appear>
      </section>

      <section className="section visit-section">
        <div className="visit">
          <Appear className="visit-photo"><ZoomPhoto src="/images/visit-cat.jpg" /></Appear>
          <div className="visit-copy">
            <p className="t-eyebrow">Visit us</p>
            <h2 className="t-h2">Ready to give your pet <br className="wide-only" />the best care?</h2>
            <p className="t-text balance">Book an appointment today and let our professional team take care of the rest.</p>
            <Button to="/appointment" variant="light">Book Appointment</Button>
          </div>
        </div>
      </section>
    </main>
  )
}

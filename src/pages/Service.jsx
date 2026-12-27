import { Link, useParams } from 'react-router-dom'
import { Appear, Button, ZoomPhoto } from '../components/Ui.jsx'
import services from '../data/services.json'
import { usePageMeta } from '../lib/motion.js'
import NotFound from './NotFound.jsx'

function ServicePage({ service: s }) {
  usePageMeta(`${s.title} | Vetz`, s.summary)
  return (
    <main>
      <Appear className="service">
        <div className="service-heading">
          <Link className="t-lead back" to="/#services"><span className="arrow">←</span> Back</Link>
          <h1 className="t-h1">{s.title}</h1>
          <p className="t-lead muted">{s.meta}</p>
        </div>
        <div className="service-content">
          <div className="service-photo"><ZoomPhoto src={s.image} alt={s.alt} eager /></div>
          <div className="service-text">
            <p className="t-body muted">{s.summary}</p>
            <Button to="/appointment">Request Appointment</Button>
          </div>
        </div>
      </Appear>
      <Appear as="section" className="details">
        {[s.about, s.visit].map((b) => (
          <div className="details-block" key={b.title}>
            <h2 className="t-h3">{b.title}</h2>
            {b.body.map((p) => <p className="t-body muted" key={p}>{p}</p>)}
          </div>
        ))}
      </Appear>
    </main>
  )
}

export default function Service() {
  const { slug } = useParams()
  const service = services.find((s) => s.slug === slug)
  return service ? <ServicePage service={service} /> : <NotFound />
}

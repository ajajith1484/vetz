import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue } from 'motion/react'
import { testimonials } from '../data/site.js'
import { Appear, ZoomPhoto } from './Ui.jsx'

const count = testimonials.length
const slide = { type: 'spring', stiffness: 200, damping: 40, mass: 1 }
const mod = (i) => ((i % count) + count) % count

const Chevron = ({ d }) => (
  <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)

export default function Testimonials() {
  const box = useRef(null)
  const x = useMotionValue(0)
  const [width, setWidth] = useState(0)
  const [index, setIndex] = useState(0) // keeps counting, so the loop never rewinds
  const current = mod(index)

  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => setWidth(box.current.offsetWidth))
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])

  const indexRef = useRef(index)
  indexRef.current = index
  useEffect(() => { x.set(-indexRef.current * width) }, [width, x])

  const go = (next) => {
    setIndex(next)
    animate(x, -next * width, slide)
  }

  const onDragEnd = (_, { offset, velocity }) => {
    const far = Math.abs(offset.x) > width / 2 || Math.abs(velocity.x) > 300
    go(far ? index - Math.sign(offset.x) : index)
  }

  return (
    <Appear className="slideshow" ref={box} role="region" aria-roledescription="carousel" aria-label="Pet parent testimonials">
      <div className="slideshow-window">
        <motion.ul className="slideshow-track" style={{ x }} drag="x" dragMomentum={false} onDragEnd={onDragEnd}>
          {[-3, -2, -1, 0, 1, 2, 3].map((o) => {
            const i = index + o
            const t = testimonials[mod(i)]
            return (
              <li key={i} className="slide" style={{ left: `${i * 100}%` }} aria-hidden={o !== 0}>
                <div className="slide-photo"><ZoomPhoto src={t.image} alt={t.alt} /></div>
                <div className="slide-fade" />
                <div className="slide-copy">
                  <p className="t-quote">{t.quote}</p>
                  <p className="t-body muted" aria-hidden="true">—</p>
                  <p className="t-lead">{t.name}</p>
                  <p className="t-eyebrow muted">{t.role}</p>
                </div>
              </li>
            )
          })}
        </motion.ul>
      </div>
      <div className="slideshow-arrows">
        <motion.button type="button" aria-label="Previous" whileTap={{ scale: 0.9 }} onClick={() => go(index - 1)}><Chevron d="M22.5 12.5 15 20l7.5 7.5" /></motion.button>
        <motion.button type="button" aria-label="Next" whileTap={{ scale: 0.9 }} onClick={() => go(index + 1)}><Chevron d="m17.5 12.5 7.5 7.5-7.5 7.5" /></motion.button>
      </div>
      <div className="slideshow-dots">
        {testimonials.map((t, i) => (
          <button key={t.name} type="button" aria-label={`Show testimonial ${i + 1}`} aria-current={i === current} onClick={() => go(index + i - current)}><i /></button>
        ))}
      </div>
    </Appear>
  )
}

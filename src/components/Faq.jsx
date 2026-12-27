import { useId, useState } from 'react'
import { motion } from 'motion/react'
import { ease } from '../lib/motion.js'
import Icon from './Icon.jsx'

export default function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className="faq-item" onClick={() => setOpen(!open)}>
      <h3>
        <button type="button" className="faq-row" aria-expanded={open} aria-controls={id}>
          <span className="t-lead">{q}</span>
          <span className="faq-toggle"><Icon name={open ? 'minus' : 'plus'} size={17} /></span>
        </button>
      </h3>
      <motion.div id={id} className="faq-answer" inert={!open} initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }} transition={ease}>
        <p className="t-text muted">{a}</p>
      </motion.div>
    </div>
  )
}

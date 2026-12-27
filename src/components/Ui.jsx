import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { hoverSpring, spring } from '../lib/motion.js'
import Icon from './Icon.jsx'

// Rises 150px and fades in once, as soon as the page opens.
export function Appear({ as = 'div', children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag initial={{ opacity: 0.001, y: 150 }} animate={{ opacity: 1, y: 0 }} transition={spring(1.5)} {...rest}>
      {children}
    </Tag>
  )
}

// Photo that fills its parent and grows slightly under the pointer.
export function ZoomPhoto({ src, alt = '', className = '', position, eager = false }) {
  return (
    <motion.div className={`zoom ${className}`} whileHover={{ scale: 1.02 }} transition={hoverSpring}>
      <img src={src} alt={alt} style={position && { objectPosition: position }} loading={eager ? 'eager' : 'lazy'} draggable={false} />
    </motion.div>
  )
}

function ButtonContent({ children, arrow }) {
  return (
    <>
      <span className="t-button">{children}</span>
      {arrow && <span className="btn-arrow arrow" aria-hidden="true">→</span>}
    </>
  )
}

export function Button({ to, variant = 'fill', arrow = true, className = '', children, ...rest }) {
  const cls = `btn btn-${variant} ${className}`
  if (to) return <Link className={cls} to={to} {...rest}><ButtonContent arrow={arrow}>{children}</ButtonContent></Link>
  return <button className={cls} {...rest}><ButtonContent arrow={arrow}>{children}</ButtonContent></button>
}

export function Logo({ onClick }) {
  return (
    <Link className="logo" to="/" aria-label="Vetz home" onClick={onClick}>
      <Icon name="paw" size={28} />
      <span>VETZ</span>
    </Link>
  )
}

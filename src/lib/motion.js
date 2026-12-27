import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { animate } from 'motion/react'

export const spring = (duration) => ({ type: 'spring', bounce: 0.2, duration })
export const hoverSpring = spring(0.4)
export const ease = { type: 'tween', duration: 0.4, ease: [0.44, 0, 0.56, 1] }

// Smooth scroll to a section, or to the top when a new page opens.
export function useScrollToHash() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (!target) {
      window.scrollTo(0, 0)
      return
    }
    const offset = window.innerWidth >= 810 ? 60 : 0
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, top)
      return
    }
    const run = animate(window.scrollY, top, {
      type: 'spring',
      stiffness: 500,
      damping: 50,
      restDelta: 1,
      onUpdate: (y) => window.scrollTo(0, y),
    })
    const stop = () => run.stop()
    window.addEventListener('wheel', stop, { passive: true, once: true })
    window.addEventListener('touchstart', stop, { passive: true, once: true })
    return () => {
      stop()
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchstart', stop)
    }
  }, [pathname, hash, key])
}

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]').content =
      description || 'Compassionate veterinary care for pets in Austin, Texas. Explore Vetz services and meet our veterinary team.'
  }, [title, description])
}

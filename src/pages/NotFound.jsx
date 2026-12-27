import { motion } from 'motion/react'
import { Appear, Button } from '../components/Ui.jsx'
import { hoverSpring, usePageMeta } from '../lib/motion.js'

export default function NotFound() {
  usePageMeta('Page Not Found | Vetz')
  return (
    <main>
      <Appear className="lost">
        <div className="lost-copy">
          <p className="t-eyebrow">404 / A small detour</p>
          <h1 className="t-h1">A little off the beaten path.</h1>
          <p className="t-lost muted">The page you’re looking for has moved or no longer exists. Let’s get you and your pet back home.</p>
          <Button to="/">Back to Home</Button>
        </div>
        <div className="lost-photos">
          <motion.img whileHover={{ y: -4 }} transition={hoverSpring} src="/images/hero.png" alt="Veterinarian greeting a golden retriever" />
          <motion.img whileHover={{ y: -4 }} transition={hoverSpring} src="/images/visit-cat.jpg" alt="A resting tabby cat" />
        </div>
      </Appear>
    </main>
  )
}

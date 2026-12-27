import { useState } from 'react'
import { motion } from 'motion/react'
import { site } from '../data/site.js'
import { hoverSpring } from '../lib/motion.js'
import { Appear } from './Ui.jsx'

export default function Video() {
  const [playing, setPlaying] = useState(false)
  return (
    <Appear className="video">
      {playing ? (
        <iframe
          title="Clinic video"
          src={`https://www.youtube-nocookie.com/embed/${site.videoId}?iv_load_policy=3&rel=0&modestbranding=1&playsinline=1&autoplay=1`}
          allow="accelerometer; autoplay; encrypted-media; fullscreen; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <>
          <img src="/images/video-cat.jpg" alt="" loading="lazy" />
          <motion.button type="button" className="video-play t-lead" whileHover={{ scale: 1.02 }} transition={hoverSpring} onClick={() => setPlaying(true)}>
            Play video
          </motion.button>
        </>
      )}
    </Appear>
  )
}

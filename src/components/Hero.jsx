import { useEffect, useState } from 'react'
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { useRef } from 'react'
import CloudBackground from './CloudBackground.jsx'
import { profile, heroStats } from '../data.js'

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const motionVal = useMotionValue(0)
  const rounded = useTransform(motionVal, (v) => Math.round(v))
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (inView) {
      const controls = animate(motionVal, value, { duration: 1.6, ease: 'easeOut' })
      const unsub = rounded.on('change', (v) => setDisplay(v))
      return () => {
        controls.stop()
        unsub()
      }
    }
  }, [inView, value, motionVal, rounded])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  )
}

function useTyping(words, speed = 80, pause = 1400) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

export default function Hero() {
  const typed = useTyping(['AWS', 'Kubernetes (EKS)', 'Terraform', 'Jenkins CI/CD', 'DevOps'])

  return (
    <section id="top" className="relative min-h-screen flex items-center pt-16">
      <CloudBackground />

      <div className="relative max-w-6xl mx-auto px-6 py-20 w-full">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-success text-sm mb-4"
        >
          $ status --check
          <span className="ml-2 px-2 py-0.5 rounded bg-success/10 border border-success/30 text-success">available for opportunities</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-display font-bold tracking-tight"
        >
          Hi, I'm <span className="text-accent">{profile.name}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-xl md:text-2xl font-mono text-blue h-8"
        >
          Cloud Engineer working with{' '}
          <span className="text-aws">{typed}</span>
          <span className="animate-blink text-aws">|</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 max-w-2xl text-textsub text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <a
            href={profile.resumeUrl}
            className="glow-hover px-6 py-3 rounded-xl bg-blue text-white font-medium border border-blue/50"
          >
            Download Resume
          </a>
          <a
            href="#projects"
            className="glow-hover px-6 py-3 rounded-xl glass text-textmain font-medium"
          >
            View Projects
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="glow-hover px-6 py-3 rounded-xl glass text-textmain font-medium"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="glow-hover px-6 py-3 rounded-xl glass text-textmain font-medium"
          >
            LinkedIn
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {heroStats.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5 glow-hover">
              <div className="text-3xl font-mono font-bold text-accent">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="text-sm text-textsub mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

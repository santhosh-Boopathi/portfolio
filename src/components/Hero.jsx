import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import CloudBackground from './CloudBackground.jsx'
import { profile } from '../data.js'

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
  const typed = useTyping(['AWS', 'Kubernetes (EKS)', 'Terraform', 'ArgoCD GitOps', 'Jenkins CI/CD'])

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
          Cloud / DevOps Engineer working with{' '}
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
      </div>
    </section>
  )
}

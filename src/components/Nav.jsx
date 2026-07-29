import { useState } from 'react'
import { motion } from 'framer-motion'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#terminal', label: 'Terminal' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-mono text-accent font-semibold tracking-tight">
          santhosh<span className="text-textsub">@</span>cloud<span className="text-blue">:~$</span>
        </a>

        <div className="hidden md:flex items-center gap-8 font-mono text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-textsub hover:text-accent transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden text-textmain font-mono border border-white/10 rounded px-3 py-1"
          aria-label="Toggle menu"
        >
          {open ? 'x' : '≡'}
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-1 px-6 pb-4 font-mono text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 text-textsub hover:text-accent">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  )
}

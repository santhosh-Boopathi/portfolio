import { useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data.js'

export default function Contact() {
  const [status, setStatus] = useState('idle')

  function handleSubmit(e) {
    e.preventDefault()
    // No backend wired up yet — this just opens the visitor's email client
    // pre-filled with their message. Swap this for Formspree / EmailJS / your
    // own API route if you want it to send silently.
    const form = new FormData(e.target)
    const subject = encodeURIComponent(`Portfolio contact from ${form.get('name')}`)
    const body = encodeURIComponent(`${form.get('message')}\n\nFrom: ${form.get('name')} (${form.get('email')})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('sent')
  }

  return (
    <section id="contact" className="relative py-28 border-t border-white/5 bg-bgsecondary/30">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="font-mono text-accent text-sm mb-2">$ curl -X POST /contact</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold">Contact</h2>
          <p className="text-textsub mt-3">{profile.location}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-8 space-y-4"
          >
            <div>
              <label className="text-sm text-textsub block mb-1" htmlFor="name">Name</label>
              <input id="name" name="name" required className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-textmain outline-none focus:border-accent" />
            </div>
            <div>
              <label className="text-sm text-textsub block mb-1" htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-textmain outline-none focus:border-accent" />
            </div>
            <div>
              <label className="text-sm text-textsub block mb-1" htmlFor="message">Message</label>
              <textarea id="message" name="message" required rows={4} className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-textmain outline-none focus:border-accent" />
            </div>
            <button type="submit" className="glow-hover w-full px-6 py-3 rounded-xl bg-blue text-white font-medium border border-blue/50">
              Send Message
            </button>
            {status === 'sent' && <p className="text-success text-sm">Opening your email client…</p>}
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass rounded-2xl p-8 space-y-4 h-fit"
          >
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-textmain hover:text-accent transition-colors">
              <span className="font-mono text-textsub">email</span> {profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-textmain hover:text-accent transition-colors">
              <span className="font-mono text-textsub">github</span> {profile.github.replace('https://', '')}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-textmain hover:text-accent transition-colors">
              <span className="font-mono text-textsub">linkedin</span> {profile.linkedin.replace('https://', '')}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

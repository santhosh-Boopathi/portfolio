import { motion } from 'framer-motion'
import { experience, certifications } from '../data.js'

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 border-t border-white/5 bg-bgsecondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-accent text-sm mb-2">$ git log --oneline --author=santhosh</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold">Experience</h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            {experience.map((e, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5 }}
                className="glass rounded-2xl p-8 glow-hover"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold text-textmain">{e.title}</h3>
                  <span className="font-mono text-sm text-accent">{e.period}</span>
                </div>
                <p className="text-aws font-mono text-sm mt-1">{e.company}</p>
                <ul className="mt-4 space-y-2">
                  {e.points.map((p, j) => (
                    <li key={j} className="flex gap-3 text-textsub text-sm">
                      <span className="text-success mt-1">▸</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-8 h-fit"
          >
            <h3 className="font-mono text-sm text-textsub uppercase tracking-wide mb-4">Certifications</h3>
            <div className="space-y-3">
              {certifications.map((c) => (
                <div key={c.name} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-sm text-textmain">{c.name}</span>
                  <span
                    className={`text-xs font-mono px-2 py-0.5 rounded-full border ${
                      c.status === 'Planned'
                        ? 'bg-blue/10 border-blue/30 text-blue'
                        : 'bg-success/10 border-success/30 text-success'
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

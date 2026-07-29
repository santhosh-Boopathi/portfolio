import { motion } from 'framer-motion'
import { about } from '../data.js'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function About() {
  return (
    <section id="about" className="relative py-28 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp}
          className="mb-12"
        >
          <p className="font-mono text-accent text-sm mb-2">$ cat about.md</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold">About Me</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            className="glass rounded-2xl p-8"
          >
            <p className="text-textsub leading-relaxed text-lg">{about.summary}</p>

            <div className="mt-6">
              <h3 className="text-textmain font-semibold mb-2">Experienced in</h3>
              <div className="flex flex-wrap gap-2">
                {about.experienced.map((s) => (
                  <span key={s} className="px-3 py-1 rounded-full text-sm bg-blue/10 border border-blue/30 text-blue">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-textmain font-semibold mb-2">Strong understanding of</h3>
              <div className="flex flex-wrap gap-2">
                {about.strong.map((s) => (
                  <span key={s} className="px-3 py-1 rounded-full text-sm bg-accent/10 border border-accent/30 text-accent">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            className="relative pl-6"
          >
            <div className="absolute left-2 top-2 bottom-2 w-px bg-white/10" />
            {about.timeline.map((t, i) => (
              <div key={i} className="relative pl-6 pb-8 last:pb-0">
                <div className="absolute -left-[calc(1.5rem+1px)] top-1.5 w-3 h-3 rounded-full bg-accent border-2 border-bgprimary" />
                <p className="font-mono text-xs text-textsub uppercase tracking-wide">{t.year}</p>
                <h4 className="text-lg font-semibold text-textmain mt-1">{t.title}</h4>
                <p className="text-textsub text-sm mt-1">{t.place}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

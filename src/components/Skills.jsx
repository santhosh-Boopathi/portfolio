import { motion } from 'framer-motion'
import { skillGroups } from '../data.js'

function Bar({ name, level }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-textmain">{name}</span>
        <span className="text-textsub font-mono">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-blue to-accent"
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 border-t border-white/5 bg-bgsecondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-accent text-sm mb-2">$ kubectl get skills --all-namespaces</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold">Skills</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass rounded-2xl p-6 glow-hover"
            >
              <h3 className="font-mono text-aws text-sm mb-4 uppercase tracking-wide">{group.category}</h3>
              {group.skills.map((s) => (
                <Bar key={s.name} name={s.name} level={s.level} />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

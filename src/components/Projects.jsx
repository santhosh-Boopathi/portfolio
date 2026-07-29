import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../data.js'

const statusColor = {
  Completed: 'bg-success/10 border-success/30 text-success',
  'Completed / Ongoing Support': 'bg-success/10 border-success/30 text-success',
  'In Progress': 'bg-aws/10 border-aws/30 text-aws',
  Planned: 'bg-blue/10 border-blue/30 text-blue',
}

function ArchFlow({ steps }) {
  return (
    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
      {steps.map((s, i) => (
        <span key={i} className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-textmain">{s}</span>
          {i < steps.length - 1 && <span className="text-textsub">→</span>}
        </span>
      ))}
    </div>
  )
}

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="glass rounded-2xl p-6 glow-hover"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold text-textmain">{project.title}</h3>
        <span className={`shrink-0 text-xs font-mono px-2 py-1 rounded-full border ${statusColor[project.status] || ''}`}>
          {project.status}
        </span>
      </div>

      <p className="text-textsub mt-3">{project.description}</p>

      <div className="mt-4">
        <ArchFlow steps={project.architecture} />
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {project.stack.map((t) => (
          <span key={t} className="text-xs px-2 py-1 rounded-full bg-white/5 border border-white/10 text-textsub">
            {t}
          </span>
        ))}
      </div>

      <button
        onClick={() => setOpen((o) => !o)}
        className="mt-5 text-sm font-mono text-accent hover:text-blue transition-colors"
      >
        {open ? '- collapse details' : '+ expand details'}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-5 mt-5 border-t border-white/10 space-y-4 text-sm">
              <div>
                <h4 className="text-textmain font-semibold mb-1">Problem</h4>
                <p className="text-textsub">{project.problem}</p>
              </div>
              <div>
                <h4 className="text-textmain font-semibold mb-1">Solution</h4>
                <p className="text-textsub">{project.solution}</p>
              </div>
              <div>
                <h4 className="text-textmain font-semibold mb-1">AWS Services Used</h4>
                <div className="flex flex-wrap gap-2">
                  {project.services.map((s) => (
                    <span key={s} className="text-xs px-2 py-1 rounded-full bg-aws/10 border border-aws/30 text-aws">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-textmain font-semibold mb-1">Challenges</h4>
                <ul className="list-disc list-inside text-textsub space-y-1">
                  {project.challenges.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-textmain font-semibold mb-1">Outcome</h4>
                <p className="text-textsub">{project.outcome}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <p className="font-mono text-accent text-sm mb-2">$ terraform state list</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold">Featured Projects</h2>
          <p className="text-textsub mt-3 max-w-2xl">
            Real infrastructure work from GrayQuest, Finneva, and internal Shellkode accounts. Status badges reflect
            actual project state — nothing here is presented as finished unless it is.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

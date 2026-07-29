import { motion } from 'framer-motion'
import { profile } from '../data.js'

// NOTE: These are placeholder numbers. Wire this up to the GitHub REST API
// (e.g. https://api.github.com/users/<username>) if you want live data,
// or just edit the numbers below by hand.
const stats = [
  { label: 'Public Repos', value: '—' },
  { label: 'Followers', value: '—' },
  { label: 'Contributions (last yr)', value: '—' },
]

export default function GithubSection() {
  return (
    <section id="github" className="relative py-28 border-t border-white/5 bg-bgsecondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="font-mono text-accent text-sm mb-2">$ gh api /users/santhosh-b</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold">GitHub Activity</h2>
          <p className="text-textsub mt-3 max-w-xl">
            Placeholder numbers — plug in your GitHub username in <code className="text-accent">src/data.js</code> and
            wire this section to the GitHub API for live stats.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-6 text-center glow-hover">
              <div className="text-3xl font-mono font-bold text-accent">{s.value}</div>
              <div className="text-sm text-textsub mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl p-6">
          <p className="font-mono text-xs text-textsub mb-3">contribution heatmap (placeholder)</p>
          <div className="grid grid-cols-26 gap-1" style={{ gridTemplateColumns: 'repeat(26, minmax(0, 1fr))' }}>
            {Array.from({ length: 26 * 7 }).map((_, i) => {
              const intensity = Math.random()
              const bg =
                intensity > 0.85 ? 'bg-success' : intensity > 0.6 ? 'bg-success/60' : intensity > 0.35 ? 'bg-success/25' : 'bg-white/5'
              return <div key={i} className={`aspect-square rounded-sm ${bg}`} />
            })}
          </div>
        </div>

        <div className="mt-8 text-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="glow-hover inline-block px-6 py-3 rounded-xl glass text-textmain font-medium font-mono"
          >
            View GitHub Profile →
          </a>
        </div>
      </div>
    </section>
  )
}

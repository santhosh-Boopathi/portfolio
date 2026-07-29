import { motion } from 'framer-motion'

const reasons = [
  { title: 'Production EKS Operations', desc: 'Run and troubleshoot live production Kubernetes clusters, not just tutorials.' },
  { title: 'CI/CD Pipeline Design', desc: 'Build Jenkins pipelines with Kaniko, Helm, and per-environment deploy stages.' },
  { title: 'Infrastructure as Code', desc: 'Terraform-managed AWS infrastructure across multiple accounts and modules.' },
  { title: 'Secrets & IAM Security', desc: 'IRSA, OIDC, and External Secrets Operator to remove static credentials.' },
  { title: 'Incident Troubleshooting', desc: 'Diagnosed real production issues: CrashLoopBackOff, stuck Helm releases, Ingress failures.' },
  { title: 'Monitoring & Observability', desc: 'Prometheus, Grafana, Grafana Alloy, and CloudWatch for actionable visibility.' },
]

export default function WhyHireMe() {
  return (
    <section id="why-hire-me" className="relative py-28 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-accent text-sm mb-2">$ helm list --why</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold">Why Hire Me?</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass rounded-2xl p-6 glow-hover"
            >
              <div className="w-10 h-10 rounded-lg bg-blue/10 border border-blue/30 flex items-center justify-center font-mono text-blue mb-4">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="font-semibold text-textmain mb-2">{r.title}</h3>
              <p className="text-textsub text-sm">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

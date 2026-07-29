import { motion } from 'framer-motion'

export default function CloudBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 dot-grid opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bgprimary/40 to-bgprimary" />

      {/* floating architecture nodes */}
      <motion.div
        className="absolute top-24 left-[10%] w-24 h-24 rounded-2xl bg-blue/10 border border-blue/20"
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-40 right-[15%] w-16 h-16 rounded-full bg-aws/10 border border-aws/20"
        animate={{ y: [0, 16, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
      <motion.div
        className="absolute bottom-24 left-[20%] w-20 h-20 rounded-xl bg-success/10 border border-success/20"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="absolute bottom-32 right-[25%] w-12 h-12 rounded-lg bg-accent/10 border border-accent/20"
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      />

      {/* connecting lines suggestion */}
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <line x1="15%" y1="20%" x2="45%" y2="45%" stroke="#3B82F6" strokeWidth="1" />
        <line x1="80%" y1="25%" x2="55%" y2="45%" stroke="#38BDF8" strokeWidth="1" />
        <line x1="25%" y1="80%" x2="45%" y2="55%" stroke="#22C55E" strokeWidth="1" />
      </svg>
    </div>
  )
}

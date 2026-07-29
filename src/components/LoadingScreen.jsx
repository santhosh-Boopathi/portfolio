import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const bootLines = [
  '$ initializing cluster connection...',
  '$ authenticating (IRSA)... ok',
  '$ fetching node groups... ok',
  '$ mounting profile: santhosh-b',
  '$ status: READY',
]

export default function LoadingScreen({ onDone }) {
  const [visible, setVisible] = useState(true)
  const [lineIndex, setLineIndex] = useState(0)

  useEffect(() => {
    if (lineIndex < bootLines.length) {
      const t = setTimeout(() => setLineIndex((i) => i + 1), 260)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setVisible(false)
      onDone?.()
    }, 350)
    return () => clearTimeout(t)
  }, [lineIndex, onDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] bg-bgprimary flex items-center justify-center px-6"
        >
          <div className="w-full max-w-md font-mono text-sm text-success">
            {bootLines.slice(0, lineIndex).map((line, i) => (
              <div key={i} className="mb-1 text-textsub">
                <span className="text-success">{line}</span>
              </div>
            ))}
            <span className="inline-block w-2 h-4 bg-accent animate-blink align-middle" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

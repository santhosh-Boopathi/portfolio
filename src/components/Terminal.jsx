import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { profile, terminalCommands, projects } from '../data.js'

const HELP_TEXT = [
  'Available commands:',
  '  help         show this list',
  '  whoami       who am I',
  '  role         current role',
  '  skills       core skills',
  '  focus        current focus areas',
  '  experience   quick experience summary',
  '  projects     list featured projects',
  '  contact      how to reach me',
  '  clear        clear the terminal',
]

function runCommand(cmd) {
  const c = cmd.trim().toLowerCase()
  switch (c) {
    case 'help':
      return HELP_TEXT
    case 'whoami':
      return [terminalCommands.whoami]
    case 'role':
      return [terminalCommands.role]
    case 'skills':
      return terminalCommands.skills
    case 'focus':
      return terminalCommands.focus
    case 'experience':
      return [
        'Cloud Engineer @ Shellkode',
        'Supporting GrayQuest Finance, Finneva, SBFC',
        'EKS/ECS, Terraform, Jenkins CI/CD — ap-south-1',
      ]
    case 'projects':
      return projects.map((p) => `${p.title}  [${p.status}]`)
    case 'contact':
      return [`email: ${profile.email}`, `linkedin: ${profile.linkedin}`, `github: ${profile.github}`]
    case '':
      return []
    default:
      return [`command not found: ${c} (try "help")`]
  }
}

export default function Terminal() {
  const [history, setHistory] = useState([
    { type: 'output', lines: ['Welcome. Type "help" to see available commands.'] },
  ])
  const [input, setInput] = useState('')
  const scrollRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [history])

  function handleSubmit(e) {
    e.preventDefault()
    const cmd = input.trim()
    if (cmd.toLowerCase() === 'clear') {
      setHistory([])
      setInput('')
      return
    }
    const output = runCommand(cmd)
    setHistory((h) => [...h, { type: 'input', lines: [cmd] }, { type: 'output', lines: output }])
    setInput('')
  }

  return (
    <section id="terminal" className="relative py-28 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <p className="font-mono text-accent text-sm mb-2">$ ssh santhosh@portfolio</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold">Try the Terminal</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="flex items-center gap-2 bg-[#1a1f2e] px-4 py-3 border-b border-white/10">
            <span className="w-3 h-3 rounded-full bg-red-500/70" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <span className="w-3 h-3 rounded-full bg-green-500/70" />
            <span className="ml-3 font-mono text-xs text-textsub">santhosh@cloud-shell — bash</span>
          </div>

          <div ref={scrollRef} className="bg-[#0d1117] font-mono text-sm p-5 h-80 overflow-y-auto">
            {history.map((entry, i) => (
              <div key={i} className="mb-1">
                {entry.type === 'input' ? (
                  <div className="text-textmain">
                    <span className="text-success">santhosh@cloud</span>
                    <span className="text-textsub">:</span>
                    <span className="text-blue">~</span>
                    <span className="text-textsub">$ </span>
                    {entry.lines[0]}
                  </div>
                ) : (
                  entry.lines.map((line, j) => (
                    <div key={j} className="text-textsub pl-0">
                      {line}
                    </div>
                  ))
                )}
              </div>
            ))}

            <form onSubmit={handleSubmit} className="flex items-center">
              <span className="text-success">santhosh@cloud</span>
              <span className="text-textsub">:</span>
              <span className="text-blue">~</span>
              <span className="text-textsub">$&nbsp;</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent outline-none text-textmain caret-accent"
                autoComplete="off"
                spellCheck={false}
                aria-label="Terminal input"
              />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

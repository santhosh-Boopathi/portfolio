import { profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-textsub font-mono">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p>Built with React + Vite + Tailwind · Hosted on GitHub Pages</p>
      </div>
    </footer>
  )
}

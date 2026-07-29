import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: base must match your GitHub repo name for GitHub Pages project sites.
// If your repo is github.com/<user>/portfolio, keep base: '/portfolio/'
// If you deploy to a user/org page (github.com/<user>/<user>.github.io), set base: '/'
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
})

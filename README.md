# Santhosh B — Cloud Engineer Portfolio

A React + Vite + Tailwind + Framer Motion portfolio, styled as a cloud-infrastructure dashboard.

## Before you deploy

1. Open `src/data.js` and replace the placeholders:
   - `email`, `github`, `linkedin`
   - `resumeUrl` — drop your resume PDF at `public/resume.pdf` (or link to Drive)
2. If your repo name is **not** `portfolio`, edit `base` in `vite.config.js` to match:
   ```js
   base: '/YOUR-REPO-NAME/'
   ```
   If deploying as a user site (`your-username.github.io`), set `base: '/'`.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages — Option A (GitHub Actions, recommended)

Already set up in `.github/workflows/deploy.yml`. Just:
1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` — it builds and deploys automatically.

## Deploy to GitHub Pages — Option B (manual, gh-pages package)

```bash
npm run deploy
```
This builds the project and pushes `dist/` to a `gh-pages` branch. Then in **Settings → Pages**, set the source branch to `gh-pages`.

See the full step-by-step in the chat response.

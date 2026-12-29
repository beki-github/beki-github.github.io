# Bereket Endale — Portfolio Archive

Minimalist editorial print portfolio built with **Astro + Content Collections**. Every project is a single Markdown file, and your profile/experience/skills live in clean JSON files so updating is effortless.

## Local Development

```bash
npm install
npm run dev
```

## Updating Content Dynamically

- **Add a new project:** Create a new `.md` file inside `src/content/projects/` (copy an existing file as a template). Set `featured: true` to show it on the home page.
- **Edit profile / links / tagline:** Edit `src/data/profile.json`.
- **Add experience, education, or certifications:** Edit `src/data/experience.json`.
- **Update technical skills:** Edit `src/data/skills.json`.
- **Replace downloadable CV:** Overwrite `public/Bereket-Endale-CV.pdf`.

## Free Deployment

### Option A: Vercel (Easiest)
1. Push this folder to a GitHub repo.
2. Import the repo at `vercel.com` → framework auto-detected as **Astro** → click **Deploy**.

### Option B: Netlify
1. Push to GitHub → import at `netlify.com` → build command `npm run build`, publish directory `dist`.

### Option C: GitHub Pages
1. Uncomment `site` and `base` in `astro.config.mjs` if deploying to `https://beki-github.github.io/<repo-name>`.
2. Run `npm run build` and publish `dist/` via GitHub Actions.

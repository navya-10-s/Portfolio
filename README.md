# Navyanshi Solanki — Portfolio
live link- https://portfolio-navyanshi.vercel.app/

A personal developer portfolio built with React, Vite, and Tailwind CSS.

## 1. Install dependencies

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

This starts a local dev server (usually at `http://localhost:5173`) with hot reload.

## 3. Build for production

```bash
npm run build
```

This outputs a production-ready build into the `dist/` folder. To preview that build locally:

```bash
npm run preview
```

## 4. Adding your resume PDF

The "Download Resume" button links to `/Navyanshi-Solanki-Resume.pdf`. Your uploaded resume has already
been placed at `public/Navyanshi-Solanki-Resume.pdf`, so the button works out of the box. To replace it
later, just overwrite that file (keep the same filename, or update `resumeFile` in
`src/data/portfolioData.js` if you rename it).

## 5. Adding GitHub / live demo links to projects

Open `src/data/portfolioData.js` and fill in the empty `github` and `demo` fields for each project in the
`projects` array. Leave a field as an empty string `''` to hide that button — no need to touch any
component code.

## 6. Fix the GitHub profile link

Your resume lists `gigithub.com/navya-10-s`, which isn't a valid domain (it's most likely meant to be
`github.com/navya-10-s`). It's kept exactly as written in `src/data/portfolioData.js` under `personal.github`
so nothing was invented — update it there once you confirm your real GitHub URL.

## 7. Deploying on Vercel

1. Push this project to a GitHub repository (see step 8 below).
2. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
3. Click **Add New → Project**, then select your repository.
4. Vercel auto-detects Vite. Confirm these settings (they should be filled in automatically):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. Vercel will install dependencies, build the project, and give you a live URL.
6. Every time you push to your main branch afterward, Vercel redeploys automatically.

## 8. Connecting your GitHub repo to Vercel (from scratch)

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

Then follow step 7 above to import that repository into Vercel.

## Project structure

```
src/
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Experience.jsx
    Projects.jsx
    Skills.jsx
    Education.jsx
    Certifications.jsx
    Contact.jsx
    Footer.jsx
  data/
    portfolioData.js   # all personal content lives here
  hooks/
    useReveal.js        # scroll fade-in animation hook
  App.jsx
  main.jsx
  index.css
public/
  Navyanshi-Solanki-Resume.pdf
  favicon.svg
index.html
tailwind.config.js
vite.config.js
postcss.config.js
package.json
```

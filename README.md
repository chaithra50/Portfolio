# Chaithra B H: Developer Portfolio
React + TypeScript + Tailwind CSS + Framer Motion + Lucide.

## Run in VS Code
1. Install Node.js 18+ from https://nodejs.org
2. File > Open Folder > select this folder
3. Terminal > New Terminal, then:
   npm install
   npm run dev
4. Open http://localhost:5173

## Make it yours
- Photo: put `profile.jpg` in `public/` (it appears automatically; the CBH monogram shows until then).
- Repo / live links: in `src/data.ts`, add `repo: "https://github.com/chaithra50/..."` and `live: "https://..."` to a project.
- Contact form: create a free form at https://formspree.io, copy the ID, then copy `.env.example` to `.env` and set `VITE_FORMSPREE_ID=yourid`. Without it, the form opens the visitor's mail app.
- Resume: replace `public/Chaithra_BH_Resume.pdf`.

## Deploy
Vercel: push to GitHub, import the repo at vercel.com (Vite is auto-detected). Add VITE_FORMSPREE_ID under Environment Variables.
Netlify: build command `npm run build`, publish directory `dist`, add the same env variable.

## Test checklist
- [ ] Nav links scroll to sections; mobile menu opens/closes
- [ ] Resume downloads; GitHub and LinkedIn open in new tabs
- [ ] View Details opens modal; Esc closes it
- [ ] Contact form shows validation errors, then success/error
- [ ] Theme toggle persists after refresh
- [ ] Back-to-top appears after scrolling
- [ ] /anything-else shows the 404 page

# Portfolio

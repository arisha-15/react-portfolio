# Arisha Shahid — Portfolio (React + Vite)

## Run it

```bash
npm install
npm run dev      # then open the link it prints (usually http://localhost:5173)
npm run build    # makes the dist/ folder for Netlify
```

Note: Vite has no `npm start`. Use `npm run dev`.

## Where things are

```
index.html                 fonts and page title
src/
  data/content.js          ALL your text, projects, skills, links. Edit this first.
  index.css                all styles, light and dark theme colours
  utils.js                 3D tilt helper
  App.jsx                  theme state, scroll animations, page order
  components/
    Navbar, ThemeToggle, Hero, Projects, Skills, Stack,
    Process, Education, About, Faq, Contact, Footer
```

## Quick edits (all in src/data/content.js)

- `linkedin` and `instagram`: paste your profile links and they appear in the footer.
- `skills[].level`: add a number like 85 to show a percentage on that row.
- Images: copy your site's images into `public/images`, then set `site = ""`.

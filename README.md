# vijaykumaringle.github.io

Personal portfolio site for **Vijaykumar Ingle** — Principal Software Engineer & AI Systems Architect based in Pune, India.

Live site: [https://vijaykumaringle.github.io](https://vijaykumaringle.github.io)

## What's Inside

- **`index.html`** — Semantic HTML5 portfolio with SEO metadata, Open Graph tags, JSON-LD `Person` schema, and accessible navigation.
- **`style.css`** — Custom Vanilla CSS design system featuring Dark (Warm Graphite) and Light (Editorial Linen) themes, responsive layouts, subtle surface grain, and Google Fonts (`Plus Jakarta Sans`, `Newsreader`, `JetBrains Mono`).
- **`script.js`** — Lightweight, dependency-free JavaScript for:
  - Persistent dark/light theme toggle (`localStorage` + `prefers-color-scheme`)
  - Responsive mobile navigation drawer
  - Active section scroll spy & reduced-motion-aware reveal animations
  - Interactive project category filtering (`All`, `AI & Agents`, `Developer Tools`, `Enterprise`)
  - One-click email copy with accessible status announcements
  - Progressive GitHub API hydration for public repository count (with static fallback)
- **`assets/`** — Local portrait avatar (`profile.jpg`) and monogram favicon (`favicon.svg`).
- **`Archive/`** — Previous iteration preserved for historical reference.

## Local Preview

No build step required. Serve the root directory with any static server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

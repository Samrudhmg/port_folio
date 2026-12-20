# Samrudh M — Portfolio

Personal portfolio built with [Astro](https://astro.build). Static output, no UI framework at runtime: about 4 kB of vanilla TypeScript for the interactions.

## Commands

| Command           | Action                                      |
| ----------------- | ------------------------------------------- |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run build`   | Build the production site to `./dist/`      |
| `npm run preview` | Preview the production build locally        |

## Editing content

All text lives in two files. Edit them; the components don't need changes.

- `src/data/site.ts`: profile, about text, projects, education, contact details
- `src/data/skills.ts`: skill groups and icons (from [simple-icons](https://simpleicons.org))

To add a project, drop a screenshot in `src/assets/`, import it in `site.ts`, and add an entry to `PROJECTS` with an `accent` color.

## Structure

```
src/
  components/   Nav, Hero, Marquee, About, Projects, Skills, Education, Contact, Icon
  data/         Site content
  layouts/      Page shell: fonts, animated backdrop, cursor, progress bar
  scripts/      main.ts: scroll reveals, stacking cards, counters, magnetic buttons
  styles/       global.css: color tokens, type, buttons
  pages/        index.astro
```

All animations respect `prefers-reduced-motion`.

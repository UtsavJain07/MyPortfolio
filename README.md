# Utsav Jain · Portfolio

Personal portfolio of Utsav Jain, AI engineer: agentic AI systems, RAG applications and the LLM evaluations that decide when they're ready to ship.

## Develop

Needs Node 18 or newer.

```bash
npm install
npm run dev       # local dev server (http://localhost:5173)
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build locally
```

## Where things live

| What | File |
|---|---|
| Profile, links, about, metrics, skills, experience, projects, stack, hero console | `src/data.ts` |
| What the 3D avatar says (greeting, about, what I do) | `src/avatar/narrator.ts` |
| Project thumbnails (1000×625 JPG) | `public/images/projects/` |
| Resume PDF | `public/Utsav_Jain_Resume.pdf` (replace it with a file of the same name) |
| Page title, description, social tags | `index.html` |

Facts must match the latest resume (`ResumeDec26/v7/Utsav_Jain_Resume`): don't round numbers, name models by family only, and call the NDA project only "Greenfield RL Environments".

## Deploy

Not deployed yet. It's a static Vite site, so any static host works. On Vercel or Netlify, use build command `npm run build` and output directory `dist`. `@vercel/analytics` in `src/main.tsx` only reports on Vercel; remove it if you deploy elsewhere.

## License

All rights reserved. See [LICENSE](LICENSE): no part of this site may be used, copied or redistributed without written permission.

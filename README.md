# anypath

The site behind anypath.link: a small index, an archive of Pune race history, a page of
links at /ak, and a handful of short links that redirect.

Static HTML and CSS, no build step. One edge function (`middleware.js`) answers the short
links and the "no link called x" page, because the live site answers those from the edge
rather than from files.

## What is here

- `index.html`: the index of everything on the site.
- `ak.html`: the links page, served at /ak.
- `archive.html`: the archive index, served at /archive.
- `archive/<slug>.html`: one page per race, served at /archive/<slug>.
- `ak-bg.webp`, `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`: the images the pages use.
- `middleware.js`: the five short links and the 404 page that names the path asked for.
- `vercel.json`: rewrites /ak, /archive and /archive/<slug> to their files.
- `baseline.txt`: every route, its status, its redirect target and a body hash, recorded from the
  live site before this rebuild. Use it to check that a change to this repo changed nothing else.

## Short links

/aakash, /birthdays, /metro, /pune and /runners redirect. They live in `middleware.js`, not in
`vercel.json`, so they keep the `x-anypath: edge` header and the `no-store` cache rule the live
site sends.

## Run it locally

    python3 -m http.server 8000

Then open <http://localhost:8000>. The rewrites and the short links only exist on Vercel, so
locally you will open /ak.html and /archive.html directly.

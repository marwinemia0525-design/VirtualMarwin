# Phase 1 baseline (before any code change)

Branch `redesign/phase-1` at c59f23c (origin/main, unchanged). Captured 2026-11-18 on a Linux scratch copy (see Method).

## Method and limits

- Built with `vite build` and served with `vite preview` from a scratch Linux copy (`npm ci`), because the repo `node_modules` holds Windows-only binaries. Source is identical to the branch.
- Browser: headless Chromium from the `@sparticuz/chromium` npm package. Lighthouse 12+ mobile defaults (simulated slow 4G, 4x CPU), 3 runs each, median reported.
- The VM CPU is slow (TBT about 7 s), so absolute Performance scores are only comparable with other runs on this same setup, not with PageSpeed Insights.
- External hosts are unreachable from the VM (Clarity, Calendly, Drive, LinkedIn, Loom). The one console error per page is the blocked `clarity.ms` script (HTTP 407 from the sandbox proxy).

## Lighthouse mobile (median of 3)

| Page | Performance | Accessibility | SEO | Best practices | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| / | 65 | 100 | 100 | 96 | 636 ms | 0.016 | 7073 ms |
| /case-studies/healthcare-front-desk | 59 | 98 | 100 | 96 | 3566 ms | 0.016 | 7091 ms |

Performance range across runs: home 63 to 66, Healthcare 55 to 59.

## CLS finding

The plan states homepage CLS is 0.89. I could not reproduce that here. Measured baseline: Lighthouse 0.016; applied slow-4G + 4x CPU throttling with a full scroll-through: mobile 0.016, desktop 0.013. The only shifts seen were the hero photo block and a tiny SVG. So the CLS gate (below 0.1) passes at baseline already, and this setup cannot show an improvement from 0.89. Need the source of the 0.89 figure (PageSpeed URL, CrUX field data, or Clarity) to reproduce it.

## Build sizes (vite build)

- JS total: 807,503 B raw, 269,606 B gzip, 41 chunks
- CSS total: 100,991 B raw, 17,187 B gzip
- eager chunk `index.js`: 211,633 B raw, 68,962 B gzip
- eager chunk `motion.js`: 130,646 B raw, 43,821 B gzip
- eager chunk `react.js`: 161,765 B raw, 52,782 B gzip

## Lint and types

- `tsc --noEmit`: 0 errors (tsconfig.app.json), 0 errors (tsconfig.node.json)
- `eslint .`: 12 errors, 8 warnings across 111 files; per-file detail in `eslint.json`

## Routes (9), per viewport

| Route | Width | Console errors | Page errors | Hidden at first paint | Horizontal overflow | Doc height |
|---|---|---|---|---|---|---|
| / | 1440 | 1 | 0 | 331 | False | 9857 |
| / | 390 | 1 | 0 | 331 | False | 14087 |
| /roi | 1440 | 1 | 0 | 0 | False | 900 |
| /roi | 390 | 1 | 0 | 0 | False | 1464 |
| /case-studies/dwinvideo | 1440 | 1 | 0 | 0 | False | 3318 |
| /case-studies/dwinvideo | 390 | 1 | 0 | 0 | False | 4741 |
| /case-studies/ai-receptionist | 1440 | 1 | 0 | 0 | False | 3563 |
| /case-studies/ai-receptionist | 390 | 1 | 0 | 0 | False | 4823 |
| /case-studies/healthcare-front-desk | 1440 | 1 | 0 | 0 | False | 7766 |
| /case-studies/healthcare-front-desk | 390 | 1 | 0 | 0 | False | 13706 |
| /case-studies/content-pipeline | 1440 | 1 | 0 | 0 | False | 4942 |
| /case-studies/content-pipeline | 390 | 1 | 0 | 0 | False | 7527 |
| /case-studies/ecommerce-reconciliation | 1440 | 1 | 0 | 0 | False | 5223 |
| /case-studies/ecommerce-reconciliation | 390 | 1 | 0 | 0 | False | 7523 |
| /case-studies/invoice-reconciliation | 1440 | 1 | 0 | 0 | False | 6304 |
| /case-studies/invoice-reconciliation | 390 | 1 | 0 | 0 | False | 9454 |
| /case-studies/vapi-ghl-sync | 1440 | 1 | 0 | 0 | False | 5040 |
| /case-studies/vapi-ghl-sync | 390 | 1 | 0 | 0 | False | 7346 |

## Keyboard (60 Tab presses, 1440px)

- Home: 60 tab stops, 60 with a visible ring; without ring: []
- Healthcare: 58 tab stops, 58 with a visible ring; without ring: []

## Head tags and static files

- Home title: `Automate With Marwin | AI Workflow & Automation Specialist`; canonical `https://marwinai.com/`; 20 meta tags; JSON-LD hash `4c61c83cf0953696`
- File hashes in `hashes.txt` (sitemap.xml, llms.txt, robots.txt, index.html)

## Saved files
- `screenshots/` 9 routes x 1440 and 390 (JPEG, full page, scrolled through first so lazy content is rendered)
- `text/` rendered text (body and main) for all routes, plus link lists for each route
- `capture-p*.json`, `lighthouse-*.json`, `cls-home-*.json`, `build.json`, `eslint.json`, `tsc.json`

# Phase 1 gate results

Branch `redesign/phase-1`. Same method and limits as `plans/baseline/BASELINE.md` (Linux scratch copy, headless Chromium, Lighthouse mobile defaults, 3 runs, median). Absolute scores are only comparable with the baseline on this same setup. Run-to-run spread is wide on this VM, so treat the performance numbers as "no lower than baseline", not as an exact gain.

| Gate | Result | Numbers |
|---|---|---|
| Build, no new tsc or eslint errors | Pass | `npm run build` ok. tsc 0 errors (app and node). eslint 12 errors, 8 warnings, identical per file to baseline (112 files vs 111, the new file `OpsDiagram.tsx` is clean). |
| No console errors on home and Healthcare | Pass | 1 per page, same as baseline: blocked `clarity.ms` (HTTP 407 from the VM proxy). 0 page errors, 0 failed same-origin requests. |
| Home CLS below 0.1 | Pass | Lighthouse 0 (median). Probe with slow 4G and 4x CPU plus scroll: mobile 0, desktop 0.001. Baseline was 0.016. |
| Performance no lower than baseline | Pass | Home 71 (final runs 71, 71, 83; an earlier set gave 72 to 90) vs 65 (baseline runs 63 to 66). Healthcare 74 (runs 69 to 75) vs 59 (baseline runs 55 to 59). |
| LCP no worse than baseline + 10% | Pass | Home 621 ms vs 636 ms. Healthcare 638 ms vs 3566 ms. |
| Body text contrast at least 4.5:1 | Pass | Computed: ink on void 16.70, ink-soft on void 7.45, ink-soft on card 7.10, ink-faint on void 5.99, ink-faint on raised 5.62, accent on void 9.33, button ink on accent 8.44. Lighthouse accessibility 100 on home (color-contrast audit clean). |
| Keyboard, focus visible, no `cursor: none` | Pass | Home 59 of 59 tab stops show a ring. Healthcare 58 of 58. 0 elements with `cursor: none`. The `html.has-custom-cursor` CSS block is removed. |
| Content visible on first paint | Pass | Elements hidden at first paint: home 0 (baseline 331), all other routes 0. |
| Title, meta, OG, canonical, JSON-LD, sitemap, llms.txt unchanged | Pass | All 9 routes: title, canonical, meta set and JSON-LD hash identical to baseline. sitemap.xml, llms.txt, robots.txt sha256 identical. `index.html` differs only in the font preload lines. |
| All 9 URLs still load | Pass | 200 on all 9 routes on `vite preview`. |
| Contact, booking, email, LinkedIn, CV, ROI links | Pass (by href), not click-tested | Home keeps the same Calendly, Drive CV, LinkedIn, mailto, tel, Upwork and `/roi` hrefs. External hosts are unreachable from the VM, so I checked exact href equality, not that the pages open. Formspree endpoint constant unchanged. |
| Copy check | Pass, with listed differences | See below. |

## Copy check

- Homepage case study block: 49 of 49 baseline lines (7 cards x title, text, 4 steps, CTA) present, in the same order. 0 changed.
- Testimonials: all text lines present. Not carried over: the three avatar initials (KRV, AL, RC), which were decoration.
- Healthcare page body: 123 lines vs 125 baseline. The only difference is the two floating widget labels `Download CV` and `ROI Calculator` (FloatingCV and FloatingROI are unmounted). 0 changes to page text.
- The other six case study pages: same two floating labels gone, nothing else.
- Added copy I wrote (no dashes): section sub line "Case studies and live infrastructure, filtered by who needs to see them first.", heading "Systems in Production", filter labels, audience and tool chips, hero proof line.
- Dashes: no new en or em dash written. Carried over unchanged from existing data: `2025 — Present`, `2017 — 2024`, seven certification titles, and the RJ Villamer role line.

## Fix made during gating

First Healthcare run showed CLS 0.208 (baseline 0.016): the Exo 2 700 heading swapped in late and re-wrapped the page. Added a preload for `exo-2-latin-700-normal.woff2` in `index.html`. After the fix: Healthcare CLS 0.013. Counts as one gate attempt that did not fail the Phase 1 gate list (the CLS gate applies to the homepage).

## Update

The Self-Hosted n8n Instance card and its Render link were removed after Marwin confirmed there is no live Render instance. The grid now holds the 7 case studies. `OpsDiagram` keeps an unused `pulse` variant.

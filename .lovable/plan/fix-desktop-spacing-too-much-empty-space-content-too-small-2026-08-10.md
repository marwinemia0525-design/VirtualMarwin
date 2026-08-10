# Fix desktop spacing: too much empty space, content too small

On wide desktop (1280px+), content is capped at 1152px (`container-narrow` = `max-w-6xl`), leaving large side margins, and section vertical padding is generous. This makes the layout feel sparse and the content small.

## Changes

1. **Widen the content container (`src/index.css`)**
   - `container-narrow`: `max-w-6xl` → `max-w-7xl` (1280px). Cards, grids, and case studies fill more of the viewport; paragraph text keeps its existing `max-w-2xl` cap so line length stays readable.

2. **Tighten vertical rhythm (`src/index.css`)**
   - `section-padding`: `py-14 sm:py-20 md:py-28` → `py-12 sm:py-16 md:py-20 lg:py-24`. Less vertical air between sections on desktop without crowding mobile.

3. **Scale up the hero on large screens (`src/components/Hero.tsx`)**
   - Profile photo: `lg:w-[19rem] lg:h-[19rem]` → `lg:w-[22rem] lg:h-[22rem] xl:w-[24rem] xl:h-[24rem]` so the portrait reads larger on desktop.
   - Bump the H1: `lg:text-5xl` → `lg:text-6xl` (xl stays `6xl`) so the headline fills more of the column.

## Not changing
No rebrand, no color changes, no layout restructure. Mobile sizing untouched. Sections keep their existing internal grid layouts.

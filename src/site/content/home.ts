/**
 * Home page copy. The hero pairs a thin line with a bold one; the bold line is sized in `cqi` in
 * features/home/hero/hero.css so it fills the column: re-measure it when you change the words.
 */
export const homeHero = {
  headlineThin: 'I automate the busywork',
  headlineBold: 'in service businesses.',
  subhead: 'Automation consultant for agencies and service businesses. 50+ workflows built, 2,600+ executions.',
  cta: { label: 'Get in touch', to: '/#contact' },
}

/**
 * The statement under the hero: words light up as the page scrolls, each keyword lands bold and
 * moves the tracker. A string is plain words; `{ key }` is a keyword. Keep four keywords.
 * This is the validated "what sets me apart" line, word for word.
 */
export type ManifestoPart = string | { key: string }

export const homeManifesto = {
  eyebrow: 'Judgment earned on the floor',
  parts: [
    'What sets me apart is where that',
    { key: 'instinct' },
    'comes from: I spent 7+ years running full branch',
    { key: 'operations,' },
    'budgets, staff, collections, and reporting, before I ever touched a workflow tool. I know what a business actually needs',
    { key: 'automated,' },
    'because I used to be the one drowning in the',
    { key: 'manual' },
    'version of the work.',
  ] satisfies ManifestoPart[],
}

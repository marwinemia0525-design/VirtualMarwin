import type { ComponentType } from 'react'
import { HeroSection } from './hero/HeroSection'
import { ToolsStrip } from './stack/ToolsStrip'
import { HomeCards } from './cards/HomeCards'

/**
 * The Home page, in scroll order: a minimal hero, the tools strip, the five page cards.
 * The old long-page sections (Work, Automation, Services, Proof, Manifesto, About, Contact) now run as
 * the bodies of their own pages in src/site/features/pages.
 */
export type HomeSection = { id: string; Component: ComponentType }

export const homeSectionList: HomeSection[] = [
  { id: 'hero', Component: HeroSection },
  { id: 'stack', Component: ToolsStrip },
  { id: 'cards', Component: HomeCards },
]

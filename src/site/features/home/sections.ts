import type { ComponentType } from 'react'
import { AboutSection } from './about/AboutSection'
import { HeroSection } from './hero/HeroSection'
import { AutomationSection } from './automation/AutomationSection'
import { ManifestoSection } from './manifesto/ManifestoSection'
import { ServicesSection } from './services/ServicesSection'
import { WorkSection } from './work/WorkSection'
import { ProofSection } from '@/site/features/proof/ProofSection'
import { ContactSection } from '@/site/features/contact/ContactSection'

/** The Home page, in scroll order. Each section renders its own <section id> so /#<id> works. */
export type HomeSection = { id: string; Component: ComponentType }

export const homeSectionList: HomeSection[] = [
  { id: 'hero', Component: HeroSection },
  { id: 'work', Component: WorkSection },
  { id: 'automation', Component: AutomationSection },
  { id: 'services', Component: ServicesSection },
  { id: 'proof', Component: ProofSection },
  { id: 'manifesto', Component: ManifestoSection },
  { id: 'about', Component: AboutSection },
  { id: 'contact', Component: ContactSection },
]

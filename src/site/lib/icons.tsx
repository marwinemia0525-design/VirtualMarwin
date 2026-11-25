import type { ComponentType, SVGProps } from 'react'
import {
  ArrowRight as LArrowRight,
  ArrowUpRight as LArrowUpRight,
  BadgeCheck,
  BellRing,
  Box,
  Briefcase as LBriefcase,
  AlertCircle,
  Calculator as LCalculator,
  CalendarCheck as LCalendarCheck,
  FileDown,
  Workflow,
  CheckCircle as LCheckCircle,
  Send,
  Phone as LPhone,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock as LClock,
  Compass as LCompass,
  FileText as LFileText,
  Github,
  Heart as LHeart,
  Hourglass as LHourglass,
  Layers,
  Linkedin,
  Mail,
  Menu,
  MapPin as LMapPin,
  Moon as LMoon,
  ShieldCheck as LShieldCheck,
  Trophy as LTrophy,
  User as LUser,
  Video,
  X as LX,
  XCircle as LXCircle,
  Zap,
  Home,
  MessageCircleQuestion,
  Quote,
  type LucideProps,
} from 'lucide-react'

/**
 * The template used Phosphor icons. This keeps its names and `size` / `weight` props on top of
 * lucide-react (already a dependency), so no new package is needed. `weight` only changes stroke width.
 */
export type IconProps = Omit<LucideProps, 'ref'> & { weight?: 'light' | 'regular' | 'bold' | 'fill' }
export type Icon = ComponentType<IconProps>

const wrap =
  (Glyph: ComponentType<LucideProps>): Icon =>
  ({ weight = 'regular', strokeWidth, ...rest }) => (
    <Glyph strokeWidth={strokeWidth ?? (weight === 'bold' ? 2.4 : weight === 'fill' ? 2.1 : weight === 'light' ? 1.25 : 1.75)} {...rest} />
  )

export const ArrowRight = wrap(LArrowRight)
export const ArrowUpRight = wrap(LArrowUpRight)
export const BellRinging = wrap(BellRing)
export const Briefcase = wrap(LBriefcase)
export const Calculator = wrap(LCalculator)
export const CalendarCheck = wrap(LCalendarCheck)
export const FileArrowDown = wrap(FileDown)
export const FlowArrow = wrap(Workflow)
export const CheckCircle = wrap(LCheckCircle)
export const CaretDown = wrap(ChevronDown)
export const CaretLeft = wrap(ChevronLeft)
export const CaretRight = wrap(ChevronRight)
export const Clock = wrap(LClock)
export const Compass = wrap(LCompass)
export const Cube = wrap(Box)
export const Envelope = wrap(Mail)
export const EnvelopeSimple = wrap(Mail)
export const FileText = wrap(LFileText)
export const GithubLogo = wrap(Github)
export const Heart = wrap(LHeart)
export const Hourglass = wrap(LHourglass)
export const House = wrap(Home)
export const Lightning = wrap(Zap)
export const LinkedinLogo = wrap(Linkedin)
export const List = wrap(Menu)
export const MapPin = wrap(LMapPin)
export const Moon = wrap(LMoon)
export const PaperPlaneTilt = wrap(Send)
export const Phone = wrap(LPhone)
export const Question = wrap(MessageCircleQuestion)
export const Quotes = wrap(Quote)
export const SealCheck = wrap(BadgeCheck)
export const ShieldCheck = wrap(LShieldCheck)
export const Stack = wrap(Layers)
export const Trophy = wrap(LTrophy)
export const User = wrap(LUser)
export const VideoCamera = wrap(Video)
export const WarningCircle = wrap(AlertCircle)
export const X = wrap(LX)
export const XCircle = wrap(LXCircle)

/** Upwork has no glyph in lucide; a plain briefcase stands in for it. */
export type SvgProps = SVGProps<SVGSVGElement>

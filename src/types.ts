export type SlideId =
  | 'cover' | 'opening' | 'overview' | 'numbers' | 'network' | 'projects'
  | 'support' | 'systems' | 'challenges' | 'roadmap' | 'conclusion' | 'closing'

export interface Heading {
  title?: string
  sub?: string
}

export interface Metric {
  label?: string
  value?: number | string | null
}

export interface Project {
  title?: string
  category?: string
  description?: string
  status?: string
  date?: string
  image?: string
  highlights?: string[]
}

export interface TeamMember {
  name?: string
  image?: string
  newMember?: boolean
  tag?: string
}

export interface ChartPoint {
  name?: string
  v?: number
}

type Pair = string[]

export interface SupportData extends Heading {
  note?: string
  categories?: ChartPoint[]
  trend?: ChartPoint[]
  stats?: Metric[]
}

export interface ThankYouTranslation {
  language: string
  phrase: string
  lang: string
  dir?: 'ltr' | 'rtl'
}

export interface PresentationData {
  order: { id: SlideId; visible: boolean }[]
  missing?: string
  cover?: { department?: string; title?: string; team?: string; period?: string; image?: string }
  opening?: Heading & { period?: string }
  overview?: Heading & { items?: Pair[]; team?: TeamMember[] }
  numbers?: Heading & { items?: Metric[] }
  network?: Heading & { items?: Pair[] }
  projects?: Heading & { items?: Project[] }
  support?: SupportData
  systems?: Heading & { items?: Pair[] }
  challenges?: Heading & {
    items?: { challenge?: string; impact?: string; solution?: string; outcome?: string }[]
  }
  roadmap?: Heading & {
    items?: { title?: string; description?: string; period?: string; status?: string }[]
  }
  conclusion?: Heading & { message?: string }
  closing?: Heading & { message?: string; translations?: ThankYouTranslation[] }
}

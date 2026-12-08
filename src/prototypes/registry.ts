import type { ComponentType } from 'react'
import { lazy } from 'react'

export type Prototype = {
  slug: string
  title: string
  summary: string
  component: ComponentType
}

export const prototypes: Prototype[] = [
  {
    slug: 'example',
    title: 'Example',
    summary: 'Starter page. Copy this folder to begin a new prototype.',
    component: lazy(() => import('./example/Page')),
  },
  {
    slug: 'hk-refined',
    title: 'HK refined',
    summary: 'The Leyard HK homepage, section for section, done as a calm 2026 corporate site. Mega-menus, landmark slider, EN/AR.',
    component: lazy(() => import('./hk-refined/Page')),
  },
]

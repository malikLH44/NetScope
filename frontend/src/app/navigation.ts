import {
  ArrowLeftRight,
  LayoutDashboard,
  Network,
  Server,
  Shield,
  ShieldAlert,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type NavigationItem = {
  label: string
  path: string
  icon: LucideIcon
  description: string
}

export const navigationItems: NavigationItem[] = [
  {
    label: 'Overview',
    path: '/',
    icon: LayoutDashboard,
    description: 'Global state of the observed environment.',
  },
  {
    label: 'Network Topology',
    path: '/topology',
    icon: Network,
    description:
      'Interactive map of Kubernetes entities and observed communications.',
  },
  {
    label: 'Network Flows',
    path: '/flows',
    icon: ArrowLeftRight,
    description: 'Explore flow records collected from Hubble.',
  },
  {
    label: 'Security Center',
    path: '/security',
    icon: ShieldAlert,
    description: 'Security events and suspicious network activity.',
  },
  {
    label: 'Infrastructure',
    path: '/infrastructure',
    icon: Server,
    description: 'State of the Kubernetes components.',
  },
  {
    label: 'Network Policies',
    path: '/policies',
    icon: Shield,
    description: 'Inspect and analyse network access rules.',
  },
]
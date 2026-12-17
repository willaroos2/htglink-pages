import {
  BriefcaseBusiness,
  ChartColumn,
  HandCoins,
  HandHeart,
  Handshake,
  HeartPulse,
  Languages,
  Megaphone,
  TrendingUp,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'
import type { CommunityGoal } from '@/domain/types'

export const GOAL_ICONS: Record<CommunityGoal, LucideIcon> = {
  'Education and awareness': Megaphone,
  'Capacity building': TrendingUp,
  'Service delivery': HandHeart,
  'Health outcomes': HeartPulse,
  'Language access': Languages,
  'Community engagement': UsersRound,
  'Workforce support': BriefcaseBusiness,
  'Data and evaluation': ChartColumn,
  'Funding and sustainability': HandCoins,
  'Partnerships and networks': Handshake,
}

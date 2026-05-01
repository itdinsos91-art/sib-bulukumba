'use client'

import {
  Lightbulb,
  Building,
  CheckCircle,
  Award,
  Rocket,
  LucideIcon,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface StatisticCardProps {
  icon: 'Lightbulb' | 'Building' | 'CheckCircle' | 'Award' | string
  value: string
  label: string
  trend?: {
    value: string
    positive: boolean
  }
  color?: 'primary' | 'secondary' | 'tertiary'
}

const iconMap: Record<string, LucideIcon> = {
  Lightbulb,
  Building,
  CheckCircle,
  Award,
  Rocket,
}

const colorClasses = {
  primary: 'border-t-4 border-primary',
  secondary: 'border-t-4 border-secondary',
  tertiary: 'border-t-4 border-amber-500',
}

const iconBgColors = {
  primary: 'bg-blue-50 text-primary',
  secondary: 'bg-blue-50 text-primary',
  tertiary: 'bg-amber-50 text-amber-600',
}

export default function StatisticCard({
  icon,
  value,
  label,
  trend,
  color = 'primary',
}: StatisticCardProps) {
  const Icon = iconMap[icon] || Lightbulb

  return (
    <Card className={`${colorClasses[color]} shadow-sm transition-all hover:shadow-md`}>
      <CardContent className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${iconBgColors[color]}`}>
            <Icon className="h-6 w-6" />
          </div>
          {trend && (
            <div
              className={`flex items-center gap-1 text-xs font-semibold ${
                trend.positive ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {trend.value}
            </div>
          )}
        </div>
        <div className="text-3xl font-bold text-primary">{value}</div>
        <p className="mt-1 text-xs font-semibold uppercase text-slate-500">
          {label}
        </p>
      </CardContent>
    </Card>
  )
}

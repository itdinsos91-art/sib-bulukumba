'use client'

import Link from 'next/link'
import { ArrowRight, Lightbulb, Award } from 'lucide-react'
import { Badge as BadgeUI } from '@/components/ui/badge'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface InnovationCardProps {
  innovation: {
    id: string
    title: string
    slug: string
    description: string
    category: string
    opd: string
    imageUrl?: string
    badge?: string
  }
}

export default function InnovationCard({ innovation }: InnovationCardProps) {
  const categoryColors: Record<string, string> = {
    Digital: 'bg-blue-100 text-blue-800',
    Kesehatan: 'bg-green-100 text-green-800',
    Pendidikan: 'bg-purple-100 text-purple-800',
    Environment: 'bg-emerald-100 text-emerald-800',
    Administrasi: 'bg-slate-100 text-slate-800',
    Sosial: 'bg-amber-100 text-amber-800',
    Governance: 'bg-indigo-100 text-indigo-800',
  }

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all hover:shadow-xl">
      <div className="relative h-48 overflow-hidden">
        {innovation.imageUrl ? (
          <img
            src={innovation.imageUrl}
            alt={innovation.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
            <Lightbulb className="h-12 w-12 text-slate-400" />
          </div>
        )}
        <div className="absolute left-4 top-4">
          <BadgeUI
            className={cn(
              'text-[10px] font-bold uppercase tracking-wider',
              categoryColors[innovation.category] || categoryColors.Governance
            )}
          >
            {innovation.category}
          </BadgeUI>
        </div>
      </div>
      <CardContent className="flex flex-grow flex-col p-6">
        <p className="mb-2 text-xs font-semibold text-amber-600 uppercase">
          {innovation.opd}
        </p>
        <h3 className="mb-3 text-lg font-semibold text-primary group-hover:text-secondary transition-colors">
          {innovation.title}
        </h3>
        <p className="text-sm text-slate-600 line-clamp-3">
          {innovation.description}
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between border-t border-slate-100 p-6 pt-4">
        {innovation.badge && (
          <div className="flex items-center gap-1 text-amber-600">
            <Award className="h-4 w-4" />
            <span className="text-xs font-semibold">{innovation.badge}</span>
          </div>
        )}
        <Link href={`/innovations/${innovation.slug}`}>
          <Button variant="ghost" className="gap-2 text-primary hover:bg-primary hover:text-white">
            Detail
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}

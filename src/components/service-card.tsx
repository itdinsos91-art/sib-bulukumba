'use client'

import Link from 'next/link'
import { ArrowRight, IdCard, Rocket, Briefcase, School, HeartPulse } from 'lucide-react'
import { Badge as BadgeUI } from '@/components/ui/badge'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface ServiceCardProps {
  service: {
    id: string
    name: string
    slug: string
    description: string
    category: string
    opd: string
    imageUrl?: string
  }
}

const categoryIcons: Record<string, any> = {
  'Kesehatan': HeartPulse,
  'Perizinan': Briefcase,
  'Pendidikan': School,
  'Kependudukan': IdCard,
}

const categoryColors: Record<string, string> = {
  'Kesehatan': 'text-blue-600 bg-blue-50',
  'Perizinan': 'text-green-600 bg-green-50',
  'Pendidikan': 'text-purple-600 bg-purple-50',
  'Kependudukan': 'text-amber-600 bg-amber-50',
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = categoryIcons[service.category] || Rocket

  return (
    <Card className="flex h-full flex-col transition-all hover:shadow-lg">
      <CardContent className="flex flex-grow flex-col p-6">
        <div
          className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${categoryColors[service.category] || 'bg-slate-100 text-slate-600'}`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-primary">
          {service.name}
        </h3>
        <p className="mb-4 flex-grow text-sm text-slate-600 line-clamp-3">
          {service.description}
        </p>
        <div className="flex items-center justify-between border-t border-slate-50 pt-4">
          <BadgeUI className="text-xs bg-secondary/10 text-secondary">
            {service.opd}
          </BadgeUI>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Link href={`/public-services/${service.slug}`} className="w-full">
          <Button className="w-full gap-2 bg-primary hover:bg-primary/90">
            Akses Layanan
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}

// Service Card Component
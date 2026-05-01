'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import InnovationCard from '@/components/innovation-card'
import StatisticCard from '@/components/statistic-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, ArrowRight, Sparkles, Loader2 } from 'lucide-react'

interface Statistics {
  innovations: {
    total: number
    byStatus: {
      'Uji Coba': number
      'Implementasi': number
      'Selesai': number
    }
    byCategory: Array<{ category: string; count: number }>
  }
  opds: {
    total: number
    top: Array<{ opd: string; count: number }>
  }
  badges: {
    total: number
  }
}

interface Innovation {
  id: string
  title: string
  slug: string
  description: string
  category: string
  opd: string
  status: string
  imageUrl?: string | null
  badge?: string | null
  totalScore?: number | null
  feedbackCount: number
  author: {
    name: string | null
    role: string
    opd?: string | null
  }
  createdAt: Date
  updatedAt: Date
  _count: {
    evaluations: number
    documents: number
  }
}

export default function Home() {
  const [stats, setStats] = useState<any[]>([])
  const [featuredInnovations, setFeaturedInnovations] = useState<Innovation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        // Fetch statistics
        const statsResponse = await fetch('/api/public/statistics')
        const statsData = await statsResponse.json()

        if (statsData.success) {
          const { innovations, opds, badges } = statsData.statistics

          // Calculate implemented count (Selesai + Implementasi)
          const implementedCount =
            innovations.byStatus['Selesai'] + innovations.byStatus['Implementasi']

          // Build stats array
          const newStats = [
            {
              icon: 'Lightbulb',
              value: innovations.total.toString(),
              label: 'Total Inovasi',
              trend: { value: '+12%', positive: true },
              color: 'tertiary' as const,
            },
            {
              icon: 'Building',
              value: opds.total.toString(),
              label: 'OPD Terlibat',
              color: 'primary' as const,
            },
            {
              icon: 'CheckCircle',
              value: implementedCount.toString(),
              label: 'Terimplementasi',
              color: 'secondary' as const,
            },
            {
              icon: 'Award',
              value: badges.total.toString(),
              label: 'Penghargaan Nasional',
              color: 'tertiary' as const,
            },
          ]

          setStats(newStats)
        } else {
          console.error('Failed to fetch statistics:', statsData.error)
        }

        // Fetch featured innovations
        const innovationsResponse = await fetch(
          '/api/public/innovations?featured=true&limit=3'
        )
        const innovationsData = await innovationsResponse.json()

        if (innovationsData.success) {
          setFeaturedInnovations(innovationsData.innovations)
        } else {
          console.error('Failed to fetch innovations:', innovationsData.error)
        }
      } catch (err) {
        console.error('Error fetching data:', err)
        setError('Gagal memuat data. Silakan refresh halaman.')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative h-[640px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              alt="Bulukumba Landscape"
              className="h-full w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7afc8mgJ0I5W6ueEkllYZcPMg-ozaYTBraxZKwW0QgTw34xV7Gr7c0jBdc5KZyhxaZAvUavspy88uMATb2Ep6GH-8mnA78EYci5l1_mCXWpWB_wyiewGATiM9IrNfg6LbxLpzpuyJjFt_Z-TYNJjhYzyDCwgAz-vCVSKlE7TMNj3_OuuP8zhYCts9jP2ogBfO7u0GFGDHMsvK7XENkR0MaLL2yXgLffNLtL86l_73rZ3QjletMupc6CAHhydw5e2q5quV0L24pzo"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-primary/85 to-primary/65" />
          </div>
          <div className="relative z-10 mx-auto max-w-4xl px-8 text-center text-white">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-4 py-2 backdrop-blur-sm">
              <Sparkles className="h-5 w-5 text-amber-400" />
              <span className="text-sm font-semibold">
                Kabupaten Terinovatif 2026
              </span>
            </div>
            <h1 className="mb-6 font-h1 text-h1">
              Kabupaten Bulukumba: Spirit of Pinisi
            </h1>
            <p className="mb-10 max-w-2xl text-lg text-slate-200">
              Mendorong akselerasi tata kelola pemerintahan yang efektif, efisien,
              dan transparan melalui inovasi yang berkelanjutan.
            </p>
            <div className="relative mx-auto max-w-2xl rounded-xl bg-white p-2 shadow-2xl">
              <Search className="absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-slate-400" />
              <Input
                className="border-none pl-12 pr-4"
                placeholder="Cari data inovasi, layanan publik, atau instansi..."
              />
              <Button className="bg-amber-500 hover:bg-amber-600 text-white rounded-lg">
                CARI
              </Button>
            </div>
          </div>
        </section>

        {/* Statistics Grid */}
        <section className="relative z-20 -mt-16 mx-auto max-w-7xl px-8">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-40 rounded-xl bg-white/80 backdrop-blur-sm animate-pulse"
                />
              ))}
            </div>
          ) : stats.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <StatisticCard key={index} {...stat} />
              ))}
            </div>
          ) : (
            <div className="text-center text-slate-600 py-8">
              Gagal memuat statistik
            </div>
          )}
        </section>

        {/* Featured Innovations */}
        <section className="mx-auto max-w-7xl px-8 py-24">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="text-h2 text-h2 text-primary mb-2">
                Inovasi Unggulan
              </h2>
              <p className="text-body-md text-slate-600">
                Highlight inovasi terkini dari berbagai instansi Pemerintah
                Kabupaten Bulukumba
              </p>
            </div>
            <Link href="/innovations">
              <Button className="gap-2 text-primary hover:bg-primary hover:text-white">
                Lihat Semua Galeri
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-96 rounded-xl bg-white/80 backdrop-blur-sm animate-pulse"
                />
              ))}
            </div>
          ) : featuredInnovations.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredInnovations.map((innovation) => (
                <InnovationCard key={innovation.id} innovation={innovation} />
              ))}
            </div>
          ) : (
            <div className="text-center text-slate-600 py-12">
              <Loader2 className="mx-auto h-12 w-12 animate-spin mb-4" />
              <p>Belum ada inovasi untuk ditampilkan</p>
            </div>
          )}
        </section>

        {/* Call to Action Section */}
        <section className="bg-secondary-fixed py-20">
          <div className="mx-auto max-w-7xl px-8">
            <div className="flex flex-col items-center justify-between gap-12 md:flex-row">
              <div className="max-w-2xl">
                <h2 className="text-h2 text-h2 text-primary mb-4">
                  Punya Ide Inovasi?
                </h2>
                <p className="text-body-lg text-on-secondary-fixed-variant">
                  Kami mengundang seluruh ASN dan masyarakat Bulukumba untuk
                  berkontribusi dalam membangun daerah melalui ide-ide kreatif
                  dan solutif.
                </p>
              </div>
              <div className="flex gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Submit Inovasi
                </Button>
                <Button size="lg" variant="outline">
                  Panduan Inovasi
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import StatisticCard from '@/components/statistic-card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { TrendingUp, CheckCircle, Award, Rocket, MenuBook, TrendingDown } from 'lucide-react'

// Mock data - will be replaced with API calls
const stats = [
  {
    icon: 'Lightbulb',
    value: '1,248',
    label: 'TOTAL INOVASI',
    trend: { value: '+12%', positive: true },
    color: 'tertiary' as const,
  },
  {
    icon: 'Building',
    value: '42',
    label: 'OPD AKTIF',
    color: 'primary' as const,
  },
  {
    icon: 'CheckCircle',
    value: '88.4',
    label: 'INDEKS KEPUASAN',
    trend: { value: 'Sangat Baik', positive: true },
    color: 'tertiary' as const,
  },
  {
    icon: 'Rocket',
    value: '76%',
    label: 'IMPLEMENTASI',
    color: 'primary' as const,
  },
]

const yearlyData = [
  { year: '2020', value: '240', height: '24' },
  { year: '2021', value: '310', height: '31' },
  { year: '2022', value: '480', height: '48' },
  { year: '2023', value: '720', height: '72' },
  { year: '2024', value: '1248', height: '100' },
]

const categoryData = [
  { name: 'Digital & IT', percentage: 45, color: 'bg-blue-500' },
  { name: 'Sosial Budaya', percentage: 30, color: 'bg-amber-500' },
  { name: 'Tata Kelola', percentage: 25, color: 'bg-slate-400' },
]

const topAgencies = [
  { name: 'Dinas Kesehatan', innovations: 124, percentage: 85 },
  { name: 'Dinas Kependudukan & Capil', innovations: 98, percentage: 70 },
  { name: 'Dinas Pendidikan', innovations: 82, percentage: 60 },
  { name: 'Kecamatan Ujung Bulu', innovations: 54, percentage: 45 },
]

export default function StatisticsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 md:px-12 py-10">
        {/* Header Section */}
        <div className="mb-12">
          <h1 className="font-h1 text-h1 mb-2 text-primary">
            Statistik Inovasi Daerah
          </h1>
          <p className="max-w-2xl text-body-lg text-slate-600">
            Transparansi data perkembangan inovasi di Kabupaten Bulukumba.
            Memantau pertumbuhan, performa instansi, dan kategori layanan publik
            secara real-time.
          </p>
        </div>

        {/* Key Metrics Grid */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <StatisticCard key={index} {...stat} />
          ))}
        </div>

        {/* Charts Layout */}
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Innovation Growth Chart */}
          <div className="col-span-1 lg:col-span-2 rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="font-h3 text-h3 text-primary">
                Tren Pertumbuhan Inovasi
              </h3>
              <div className="flex gap-2">
                <Button size="sm" className="bg-primary text-white">
                  5 Tahun
                </Button>
                <Button size="sm" variant="outline" className="border-slate-200">
                  Tahunan
                </Button>
              </div>
            </div>
            <div className="relative h-[300px] flex items-end justify-between gap-4 border-b border-slate-200 px-4 pb-8">
              {yearlyData.map((data, index) => (
                <div
                  key={data.year}
                  className="group flex flex-1 cursor-pointer flex-col items-center gap-2"
                >
                  <div className="relative w-full">
                    <div
                      className={`rounded-t-lg bg-blue-500/10 transition-all group-hover:bg-blue-500/20`}
                      style={{ height: `${data.height}%` }}
                    >
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                        {data.value}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-slate-500 font-mono">{data.year}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Distribution */}
          <div className="col-span-1 rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <h3 className="font-h3 text-h3 mb-8 text-primary">
              Kategori Inovasi
            </h3>
            <div className="mb-8 flex justify-center">
              <div className="relative h-48 w-48 rounded-full border-[16px] border-slate-100">
                <div className="absolute inset-0 h-48 w-48 rounded-full border-[16px] border-primary border-r-transparent border-b-transparent -rotate-45" />
                <div className="absolute inset-0 h-48 w-48 rounded-full border-[16px] border-amber-500 border-l-transparent border-t-transparent border-r-transparent rotate-45" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">3 Utama</div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      Layanan Publik
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              {categoryData.map((category) => (
                <div key={category.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`h-3 w-3 rounded-full ${category.color}`} />
                    <span className="text-sm font-medium">{category.name}</span>
                  </div>
                  <span className="text-sm font-mono font-bold">
                    {category.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Performing Agencies */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 items-stretch">
          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="font-h3 text-h3 text-primary">
                Instansi Terproduktif
              </h3>
              <Button variant="link" className="p-0 text-xs font-bold text-primary">
                Lihat Semua
              </Button>
            </div>
            <div className="space-y-6">
              {topAgencies.map((agency, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm font-semibold">
                    <span>{agency.name}</span>
                    <span className="text-primary">{agency.innovations} Inovasi</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <Progress
                      value={agency.percentage}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievement Card */}
          <div className="relative overflow-hidden rounded-xl border-0 bg-primary text-white">
            <img
              alt="Bulukumba Excellence"
              className="absolute inset-0 h-full w-full object-cover mix-blend-overlay opacity-30"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdVEk32u7vur4BaV3zlZLK5603SAl-SCZxZeJx2gJ-XXfrPk-wXOJCpkewH24m5OpApCQqqrrwdyzf3nh7Ul-S7rwct4AvFgsRzKI97j7hBbG9NGp1306nP5GkfoCtSD1pM1X14BymfIyKVhxuIcqyMrHe4NGmtdnUeH5PECeQpMQZxPN_L4BYFgbFPxkXeUFaY4E2VtmhJTYSc4KOJ8oOARgq285kvmVmwlNC8iLVk-i-xkDbjMjAEF434cOYRqu1iH6vXbJ2pUt0"
            />
            <div className="relative z-10 p-8">
              <div className="mb-4 inline-block rounded-full bg-amber-500 px-3 py-1 text-[10px] font-black uppercase tracking-tighter">
                Pencapaian 2024
              </div>
              <h3 className="mb-4 text-2xl font-bold">
                Kabupaten Paling Inovatif di Sulawesi Selatan
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-slate-200">
                Penghargaan diberikan atas keberhasilan mengintegrasikan lebih dari
                200 layanan publik ke dalam platform digital satu pintu selama kurun
                waktu 12 bulan terakhir.
              </p>
              <Button className="bg-white text-primary hover:bg-slate-50 shadow-xl">
                Baca Selengkapnya
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

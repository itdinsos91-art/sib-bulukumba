'use client'

import { useState } from 'react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import ServiceCard from '@/components/service-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, MapPin, Rocket, CheckCircle, ArrowRight, Star } from 'lucide-react'

// Mock data - will be replaced with API calls
const services = [
  {
    id: '1',
    name: 'E-Sehat Bulukumba',
    slug: 'e-sehat-bulukumba',
    description:
      'Pendaftaran antrean puskesmas dan RSUD secara online. Hindari kerumunan dan pantau jadwal dokter secara real-time dari ponsel Anda.',
    category: 'Kesehatan',
    opd: 'Dinas Kesehatan',
    updatedAt: 'Update 2024',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDw1jNbNoHV8poFKj7iSjPgRiXZnWsglJbHDiy4HM8-FkqiPJF-4J_OCRk2Bol1JmPEzWAChB2io5yUjTXwZ_OUNXgh6OGP8vs9zVLC4-gAhRKaErtiBhkgaIjNaxb5FqGiWjJvp_l_lK7k43bWgQytufli5FXXkkm16Lo_q7MHbFtB5K2EYG612rAat66pQJdaAup-lpf-AKBM5HegAr95APl087Ot--Msi4W1dH_jupQfeTUVho184xwG1ClTESsTItV76xLEc28',
  },
  {
    id: '2',
    name: 'Sipedas Online',
    slug: 'sipedas-online',
    description:
      'Sistem Pelayanan Administrasi Kependudukan Terintegrasi. Urus KTP, KK, dan Akta dari rumah.',
    category: 'Kependudukan',
    opd: 'Disdukcapil',
    updatedAt: 'Update 2024',
  },
  {
    id: '3',
    name: 'OSS-RBA Bulukumba',
    slug: 'oss-rba-bulukumba',
    description:
      'Perizinan Berusaha Berbasis Risiko untuk UMKM dan investor secara transparan dan cepat.',
    category: 'Perizinan',
    opd: 'DPMPTSP',
    updatedAt: 'Update 2024',
  },
  {
    id: '4',
    name: 'Smart School',
    slug: 'smart-school',
    description:
      'Portal integrasi data pendidikan, PPDB online, dan monitoring capaian belajar siswa se-Bulukumba.',
    category: 'Pendidikan',
    opd: 'Disdikbud',
    updatedAt: 'Update 2024',
  },
]

export default function PublicServicesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', 'Kesehatan', 'Perizinan', 'Kependudukan', 'Pendidikan']

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      searchQuery === '' ||
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory =
      selectedCategory === 'all' || service.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 md:px-12 py-12">
        {/* Hero Section */}
        <header className="mb-16">
          <div className="mb-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h1 className="font-h1 text-h1 mb-4 text-primary">
                Layanan Publik Digital
              </h1>
              <p className="text-body-lg text-slate-600">
                Direktori komprehensif layanan pemerintah Kabupaten Bulukumba yang
                telah bertransformasi melalui inovasi digital untuk kemudahan
                masyarakat.
              </p>
            </div>
            <div className="flex gap-2">
              <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
                <div className="mb-1 flex items-center gap-2 text-amber-600">
                  <Rocket className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Inovasi Aktif
                  </span>
                </div>
                <div className="text-2xl font-bold text-primary">42+</div>
              </div>
            </div>
          </div>
        </header>

        {/* Search & Filter Bar */}
        <section className="mb-12 sticky top-20 z-40 border-b border-slate-100 bg-background/80 py-4 backdrop-blur-md">
          <div className="flex flex-col gap-4 items-center md:flex-row">
            <div className="relative w-full md:flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <Input
                className="border-slate-200 pl-12"
                placeholder="Cari layanan berdasarkan nama, kategori, atau instansi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2 w-full overflow-x-auto pb-2 md:w-auto md:pb-0">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  className={
                    selectedCategory === category
                      ? 'bg-primary hover:bg-primary/90'
                      : 'border-slate-200'
                  }
                  onClick={() => setSelectedCategory(category)}
                >
                  {category === 'all' ? 'Semua' : category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Content Grid */}
        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Featured Card Large */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-all hover:shadow-lg">
            <div className="flex flex-col md:flex-row">
              <div className="relative h-64 overflow-hidden md:w-1/2 md:h-auto">
                <img
                  alt="Layanan Kesehatan Digital"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  src={services[0]?.imageUrl || ''}
                />
                <div className="absolute left-4 top-4 rounded-full bg-amber-500 px-3 py-1 text-[10px] font-bold uppercase text-white tracking-wider">
                  Unggulan
                </div>
              </div>
              <div className="flex flex-col justify-between p-8 md:w-1/2">
                <div>
                  <p className="mb-3 text-sm text-blue-900">
                    Kesehatan & Kesejahteraan
                  </p>
                  <h3 className="mb-3 font-h3 text-h3 text-primary">
                    {services[0]?.name}
                  </h3>
                  <p className="mb-6 text-slate-600 leading-relaxed">
                    {services[0]?.description}
                  </p>
                </div>
                <Button className="w-fit gap-2 bg-primary hover:bg-primary/90">
                  Buka Portal Layanan
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Service Cards */}
          {filteredServices.slice(1).map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Map Section */}
        <div className="rounded-3xl border border-slate-100 bg-slate-50 p-8 md:p-12">
          <div className="mb-8 flex flex-col items-center gap-12 lg:flex-row">
            <div className="lg:w-1/2">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-yellow-100 px-4 py-1.5 text-sm font-bold text-yellow-800">
                <Star className="h-4 w-4" />
                <span>Layanan Terdekat</span>
              </div>
              <h2 className="font-h2 text-h2 mb-6 text-primary">
                Temukan Kantor Layanan Publik
              </h2>
              <p className="mb-8 text-slate-600 leading-relaxed">
                Gunakan peta interaktif kami untuk menemukan titik lokasi layanan
                publik, kantor kecamatan, dan pusat kesehatan di seluruh penjuru
                Kabupaten Bulukumba.
              </p>
              <div className="mb-10 space-y-4">
                <div className="flex gap-4">
                  <div className="text-primary">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <p className="font-medium text-slate-600">
                    Navigasi Rute Tercepat
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="text-primary">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <p className="font-medium text-slate-600">
                    Jam Operasional & Kontak Langsung
                  </p>
                </div>
              </div>
              <Button className="bg-primary hover:bg-primary/90 px-8 py-4 shadow-lg">
                <MapPin className="mr-2 h-5 w-5" />
                Lihat Peta Interaktif
              </Button>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="rotate-2 rounded-2xl border border-white bg-white p-4 shadow-xl transition-transform hover:rotate-0">
                <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-200">
                  <img
                    alt="Peta Layanan Bulukumba"
                    className="h-full w-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfukXOpZ0dl00WF9VorQ9kU_3LXIAIWGg0zTL2ip83l2gU0MlSssNka0euWgGj3VBx5JP12Saj8cafyok577OwWTV4uqEwi3wF3Wg7Te4Lw03HwWbNRc4BHHBlUT6MsN5FIDOgbGcAMa0mvb3FPgfgUQK32LWnaMieu6mE3s_s0di1GqcutTIvdcVot5JNrjqU0KBaSMmxXvrYsOTE65dN8Pb0ceT2SBPi6mj25T-39bXh30Pe4XE2H6AFKLCwRg9SLYr94ONf1mg"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-primary/20">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-primary shadow-xl">
                      <MapPin className="h-8 w-8" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Load More */}
        <div className="mt-16 flex justify-center">
          <Button variant="outline" className="gap-2">
            Tampilkan Layanan Lainnya
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  )
}

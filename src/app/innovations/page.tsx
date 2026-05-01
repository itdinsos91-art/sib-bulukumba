'use client'

import { useState } from 'react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import InnovationCard from '@/components/innovation-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, SlidersHorizontal, Star } from 'lucide-react'

// Mock data - will be replaced with API calls
const innovations = [
  {
    id: '1',
    title: 'Sistem Monitoring Ibu & Anak (SI-MOMMY)',
    slug: 'si-mommy',
    description:
      'Aplikasi berbasis seluler untuk memantau tumbuh kembang anak dan kesehatan ibu hamil secara real-time guna menekan angka stunting di Bulukumba.',
    category: 'Kesehatan',
    opd: 'Dinas Kesehatan',
    status: 'Implementasi',
    badge: 'TOP 45 KIPP',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCFPS9siyRN9mff05HNfFNbzKbfZo1kqyTMEE0efoPi316Dbehia_uxsGh-LGjA9yG1ICc9xfWCFRASdY19syou96sF0-WL5KdrnPVXXsXiTU97NsLRdZfVwu5M3MoM6rVbaC8x5BKYVt1p864ld22FwuNyz3tCCI6JtCHcdn9O4OwZqYdAW4vJRLe-AnTl1s_97xPOsqIsJ3AQ2z0kqKw8LaHczjPP1ZslvWCTsiwsPkZieVs3B5iikeV00hjM7gMXSzCZ-4Y-Xyw',
  },
  {
    id: '2',
    title: 'Program E-Trash Bulukumba Smart',
    slug: 'e-trash-bulukumba',
    description:
      'Inovasi pengelolaan sampah berbasis komunitas dengan sistem reward digital yang dapat dikonversi menjadi saldo e-wallet bagi warga yang aktif memilah sampah.',
    category: 'Environment',
    opd: 'Dinas Lingkungan Hidup',
    status: 'Implementasi',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDwUQLhMG1SZgLvWMK-GNy5rfZGZ1qR9kiqZo82KNzgvafJ_-Z_8Brxd4YWCVu214KDp2hI03LZa8CjqzDopkD04Uy1WnY8cQ3oB4zJ8apqOyZWd_y7ylcyrDpgP-meOW-h07xbvKUfB4T0YWrTFlR9Y0ui6Lyx3olFCFeVpWxqD-TYYGpuJV9KQxcXzYXAm-iT6fvKI6impMc8UPIXyn2O2ZPJwfXMJYe33b8kV6RkUbDECyoG28QkhMFX6iMZu6RdJXGK9u6Prw',
  },
  {
    id: '3',
    title: 'Sistem Keamanan Data Terpadu',
    slug: 'sistem-keamanan-data',
    description:
      'Platform terpadu untuk perlindungan data pemerintah dan data masyarakat dengan enkripsi end-to-end dan audit trail lengkap.',
    category: 'Digital',
    opd: 'Diskominfo',
    status: 'Uji Coba',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDruatlgJGkx7YGjcefIodqUIo-S0ncdNoaEZtBDEtwxyBPZjelq8HFsU1IFQzsgLHpgBWxu6D0HsvXklneLwIh6AqhGQ7_vhTEJBrMzOF3XPydo8BLyb1CP3N_UcsYQvtC8qkITjvie1YV3omEc_xOsvsYE47WxdbvKeiNopknkoy-ZtHDe0jKXoNFSMCsmLzLKWWDTdsWzneRURsWeqmddyrE9nvg-L3DmNmO1M9JVfvMY9-eVT0jbYKWGFtOwaXq7EsYx9o-5P0',
  },
  {
    id: '4',
    title: 'Si-Dokter Pintar',
    slug: 'si-dokter-pintar',
    description:
      'Sistem integrasi data kesehatan terpadu untuk percepatan pelayanan medis di puskesmas.',
    category: 'Kesehatan',
    opd: 'Dinas Kesehatan',
    status: 'Implementasi',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDPJQzSmnar8j806LF1Cr1f6L1h8SB72U6iNI6btbudxsZxSMZe5mz3JQ4cW7OvFZ0kJe3MlwCL75Eg2llYCjxIpNA6mYZEq1L4P6G5lxzGC0fh8tx5MBASwKIwowArnjI5GI6Rxd45odagxmvCFje2ZXZxdtQ0i_38mr5SVCsxSd_mog-dIN8v38oZw7C0Ywd0z5-4clloDAr0IY5CALTVKdTegYG_6dCvMGbt9-FEkBSSGYqKo-owunXQwcH3kFsdBPScmb58_LI',
  },
  {
    id: '5',
    title: 'Layar Pinisi Edu',
    slug: 'layar-pinisi-edu',
    description:
      'Platform pembelajaran digital berbasis kearifan lokal untuk siswa di seluruh wilayah kabupaten.',
    category: 'Pendidikan',
    opd: 'Dinas Pendidikan',
    status: 'Implementasi',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDH-0ZzVoDo1DV_GUR2tuwDSE0_wV7fHJJ4FOA1ujGTYr_yNetfOxSA_SS5l9-SToshWYi3EUeC7RmgY0AcA791cmed37NWcNF9A-_amsZZaWkHPrsl1hPs1AcEvOgXWagNz9GoFdOEfRrRt3YYdt9Qt5a0Yb4j36antJPSzvsL-jGkYRffNaQDZo3y1m1lFaBMPmeHXixmkfIaQarcrnySYSmiyrL8S5ADmurwlOzw3QVJp_j73tveNiyGU6rdo_jAG-OJNPHVkNI',
  },
  {
    id: '6',
    title: 'E-Panrita Office',
    slug: 'e-panrita-office',
    description:
      'Transformasi persuratan digital tanpa kertas (paperless) untuk meningkatkan efisiensi birokrasi.',
    category: 'Administrasi',
    opd: 'Sekretariat Daerah',
    status: 'Implementasi',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCZ20CsefUK_LIBlJm_DBKEnoOBlp4wjtI9rOZ-pAl_qbAcxmDzA1DzgMyEhzQNdg69TJAV_kYA8qJg_Dyv748d1oM2Nk0uCCSRt8Za4MvsVr8ClkQrU3SDtq3GNAbco0kynDfZZA_Mp0fIiVkpx3IJRqsZCj7-2ULC68RrBc4x2qov55AfXQj5LdQlqQj_LZP-XI_pXuNw2ODu7S3nVtAsDgd720CNlJ798aMpuZEvv8rBjsGvyrgYnh22k_Igz5BttS2WQjQuq_M',
  },
]

export default function InnovationsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedOPD, setSelectedOPD] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')

  const categories = [
    'all',
    'Digital',
    'Kesehatan',
    'Pendidikan',
    'Environment',
    'Administrasi',
    'Sosial',
    'Governance',
  ]

  const opds = [
    'all',
    'Dinas Kesehatan',
    'Dinas Pendidikan',
    'Dinas Lingkungan Hidup',
    'Diskominfo',
    'Sekretariat Daerah',
    'Bappeda',
  ]

  const statuses = ['all', 'Implementasi', 'Uji Coba', 'Selesai']

  const filteredInnovations = innovations.filter((innovation) => {
    const matchesSearch =
      searchQuery === '' ||
      innovation.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      innovation.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory =
      selectedCategory === 'all' || innovation.category === selectedCategory

    const matchesOPD = selectedOPD === 'all' || innovation.opd === selectedOPD

    const matchesStatus =
      selectedStatus === 'all' || innovation.status === selectedStatus

    return matchesSearch && matchesCategory && matchesOPD && matchesStatus
  })

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="bg-primary py-20 px-6 md:px-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-amber-500 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-blue-300 blur-3xl" />
          </div>
          <div className="relative z-10 mx-auto max-w-[1280px]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-3 py-1 border border-amber-500/30">
              <Star className="h-5 w-5 text-amber-400" />
              <span className="text-sm font-bold text-amber-400 uppercase tracking-wider">
                Kabupaten Terinovatif 2026
              </span>
            </div>
            <h1 className="font-h1 text-h1 mb-6 text-white">
              Galeri Inovasi Daerah
            </h1>
            <p className="max-w-2xl text-body-lg text-blue-100">
              Katalog lengkap terobosan dan solusi kreatif Pemerintah Kabupaten
              Bulukumba dalam meningkatkan efisiensi pelayanan publik dan tata
              kelola pemerintahan yang transparan.
            </p>
          </div>
        </section>

        {/* Search & Filter Bar */}
        <section className="mx-auto max-w-[1280px] px-6 md:px-12 -mt-10 mb-12 relative z-20">
          <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-xl">
            <div className="grid grid-cols-1 gap-6 items-end md:grid-cols-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  CARI INOVASI
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <Input
                    className="border-slate-200 pl-10"
                    placeholder="Masukkan kata kunci..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  KATEGORI
                </label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category === 'all' ? 'Semua Kategori' : category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  OPD
                </label>
                <Select value={selectedOPD} onValueChange={setSelectedOPD}>
                  <SelectTrigger className="border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {opds.map((opd) => (
                      <SelectItem key={opd} value={opd}>
                        {opd === 'all' ? 'Semua OPD' : opd}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-4">
                <div className="flex-1 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">
                    STATUS
                  </label>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="border-slate-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status === 'all' ? 'Semua Status' : status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button className="bg-primary hover:bg-primary/90 px-4">
                  <SlidersHorizontal className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Innovation Grid */}
        <section className="mx-auto max-w-[1280px] px-6 md:px-12 mb-16">
          <div className="mb-8 flex items-center justify-between">
            <h3 className="font-h3 text-h3 text-primary">
              Daftar Inovasi Terkini
            </h3>
            <p className="text-body-md text-slate-600">
              Menampilkan{' '}
              <span className="font-bold text-primary">
                {filteredInnovations.length}
              </span>{' '}
              dari {innovations.length} inovasi
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredInnovations.map((innovation) => (
              <InnovationCard key={innovation.id} innovation={innovation} />
            ))}
          </div>
          {filteredInnovations.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-slate-500">Tidak ada inovasi yang ditemukan.</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}

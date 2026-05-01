'use client'

import { useState } from 'react'
import { Search, Bell, HelpCircle, Settings, LogOut, Support, TrendingUp, AlertTriangle, Download, ShowChart, Wallet, Visibility, Lightbulb, MonitorPlay, PlusCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function MonitoringPage() {
  const [activeTab, setActiveTab] = useState('monitoring')

  const navItems = [
    { id: 'ringkasan', label: 'Ringkasan' },
    { id: 'proyek', label: 'Proyek Inovasi' },
    { id: 'analitik', label: 'Analitik Data' },
    { id: 'laporan', label: 'Laporan Publik' },
    { id: 'pengaturan', label: 'Pengaturan Sistem', active: true },
  ]

  const projects = [
    {
      name: 'Digitalisasi Pasar Tradisional',
      progress: 85,
      color: 'bg-[#002045]',
      description: 'Tahap Akhir: Integrasi Payment Gateway',
    },
    {
      name: 'Sistem Irigasi Pintar Pinisi',
      progress: 42,
      color: 'bg-[#cba72f]',
      description: 'Tahap Berjalan: Instalasi Sensor di Lahan',
    },
    {
      name: 'Dashboard Wisata Bahari',
      progress: 12,
      color: 'bg-[#ba1a1a]',
      description: '⚠️ Delay: Pengadaan Perangkat Keras',
      hasAlert: true,
    },
  ]

  const innovations = [
    {
      name: 'Bulukumba Mobile Health',
      description: 'Sistem Pendaftaran Puskesmas Online',
      instansi: 'Dinas Kesehatan',
      startDate: '12 Jan 2024',
      progress: 75,
      status: 'On Track',
      statusColor: 'bg-green-100 text-green-800',
      dotColor: 'bg-green-500',
    },
    {
      name: 'E-Retribusi Pasar Sentral',
      description: 'Digitalisasi Penagihan Retribusi',
      instansi: 'Diskoperindag',
      startDate: '05 Feb 2024',
      progress: 45,
      status: 'Delay',
      statusColor: 'bg-yellow-100 text-yellow-800',
      dotColor: 'bg-[#D4AF37]',
    },
    {
      name: 'Smart Waste Management',
      description: 'Optimasi Rute Armada Sampah',
      instansi: 'DLHK Bulukumba',
      startDate: '10 Mar 2024',
      progress: 15,
      status: 'Urgent',
      statusColor: 'bg-red-100 text-red-800',
      dotColor: 'bg-red-500',
    },
    {
      name: 'Portal Budaya Kajang',
      description: 'Arsip Digital Sejarah Ammatoa',
      instansi: 'Dinas Pariwisata',
      startDate: '15 Apr 2024',
      progress: 30,
      status: 'On Track',
      statusColor: 'bg-green-100 text-green-800',
      dotColor: 'bg-green-500',
    },
  ]

  const recommendations = [
    {
      title: 'Percepat Verifikasi Anggaran',
      description: '3 Proyek di Diskoperindag tertunda karena verifikasi dokumen keuangan yang lambat di BPKAD.',
      color: 'border-blue-400 bg-blue-50',
      textColor: 'text-blue-800',
      subtextColor: 'text-blue-700',
    },
    {
      title: 'Monitor Kendala Teknis',
      description: 'Sistem Irigasi Pintar memerlukan dukungan teknis tambahan untuk integrasi sensor lapangan.',
      color: 'border-orange-400 bg-orange-50',
      textColor: 'text-orange-800',
      subtextColor: 'text-orange-700',
    },
  ]

  const getStatusBadge = (status: string, color: string, dotColor: string) => (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor} mr-1.5`}></span>
      {status}
    </span>
  )

  return (
    <div className="min-h-screen bg-[#f7fafc] flex">
      {/* Sidebar */}
      <nav className="fixed left-0 top-0 h-full w-64 bg-[#1A365D] flex flex-col py-6 border-r border-white/10 shadow-2xl z-50">
        <div className="px-6 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
              <Lightbulb className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-white font-bold tracking-wider uppercase text-sm leading-tight">
                Kab. Bulukumba
              </h2>
              <p className="text-slate-300/80 text-xs font-medium">Portal Inovasi</p>
            </div>
          </div>
        </div>
        <div className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href="#"
              className={`flex items-center gap-3 px-4 py-3 transition-all duration-200 rounded-lg text-sm ${
                item.active
                  ? 'bg-white/10 text-white border-l-4 border-[#D4AF37] font-semibold rounded-r-lg'
                  : 'text-slate-300/80 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.id === 'pengaturan' && <Settings className="h-5 w-5" />}
              <span className="font-public-sans">{item.label}</span>
            </a>
          ))}
        </div>
        <div className="mt-auto px-4 py-6 border-t border-white/10 space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-300/80 hover:text-white hover:bg-white/5 transition-all duration-200 rounded-lg text-sm">
            <Support className="h-4 w-4" />
            <span className="font-public-sans">Bantuan</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-white/5 transition-all duration-200 rounded-lg text-sm">
            <LogOut className="h-4 w-4" />
            <span className="font-public-sans">Keluar</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="ml-64 min-h-screen">
        {/* Top App Bar */}
        <header className="flex justify-between items-center px-6 h-16 w-full bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 text-sm" />
              <Input
                className="pl-10 pr-4 py-1.5 rounded-full border-slate-200 text-sm focus:ring-2 focus:ring-[#002045] focus:border-transparent transition-all w-64 bg-slate-50"
                placeholder="Cari inovasi..."
              />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
                <HelpCircle className="h-5 w-5" />
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
                <Settings className="h-5 w-5" />
              </button>
            </div>
            <div className="h-8 w-[1px] bg-slate-200"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right">
                <p className="text-xs font-bold text-[#002045] leading-tight">Admin Utama</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Super Administrator</p>
              </div>
              <img
                alt="Admin User Avatar"
                className="w-10 h-10 rounded-full object-cover border-2 border-[#002045]/10"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuqWbKiH7KTz2msIeAEUyh3qrQdX-lKoTc5uJ07Mn0nsYmxUDeiMJ-WUOvEPzWGKHliJXRf7InG0jtTTcp6uBWGcxMZPLWsTba65OCIO3Q3MmRyRbPv3KkQglQAO1RHPzxVanWPs0td-5oZ2xjQ8eWZxEH7Y5at2Ln9TXJCeh6FxHEKT8EuBYmFHtLlBFjRmBF1xskRRnnm72lnkb9mN8dOjyxHQ7NJlk1X3zttMobRKaBnGudfNsoB5e-VEzh1bZJyI6aiz4mCjE"
              />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 space-y-4">
          {/* Page Header */}
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-bold text-[#002045]">Monitoring Implementasi</h1>
              <p className="text-slate-500 mt-1">Pengawasan real-time kemajuan program inovasi pasca-seleksi.</p>
            </div>
            <Button className="bg-[#1A365D] text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-semibold shadow-md active:scale-95 transition-all">
              <Download className="h-4 w-4" />
              Unduh Laporan Komprehensif
            </Button>
          </div>

          {/* Dashboard Stats Bento Grid */}
          <div className="grid grid-cols-12 gap-6">
            {/* Key Metrics */}
            <div className="col-span-12 lg:col-span-4 grid grid-cols-2 gap-6">
              <div className="col-span-1 bg-white p-6 rounded-xl shadow-[0_2px_4px_rgba(26,54,93,0.1)] border-t-2 border-[#002045]">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">AKTIF</p>
                <h2 className="text-3xl font-bold text-[#002045]">24</h2>
                <p className="text-xs text-green-600 font-medium flex items-center gap-1 mt-2">
                  <TrendingUp className="h-3 w-3" />
                  +12% Bulan ini
                </p>
              </div>
              <div className="col-span-1 bg-white p-6 rounded-xl shadow-[0_2px_4px_rgba(26,54,93,0.1)] border-t-2 border-[#cba72f]">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">URGENT</p>
                <h2 className="text-3xl font-bold text-red-500">03</h2>
                <p className="text-xs text-red-500 font-medium flex items-center gap-1 mt-2">
                  <AlertTriangle className="h-3 w-3" />
                  Butuh Tindakan
                </p>
              </div>
              <div className="col-span-2 bg-[#002045] text-white p-6 rounded-xl shadow-lg relative overflow-hidden group">
                <div className="relative z-10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    TOTAL ANGGARAN TEREALISASI
                  </p>
                  <h2 className="text-2xl font-bold mb-4">Rp 4.2M</h2>
                  <div className="mt-4 bg-white/10 rounded-full h-2 w-full overflow-hidden">
                    <div className="bg-[#D4AF37] h-full" style={{ width: '68%' }}></div>
                  </div>
                  <p className="text-xs mt-2 text-slate-300">68% dari total pagu tahunan</p>
                </div>
                <Wallet className="absolute -right-4 -bottom-4 h-24 w-24 text-white/5 group-hover:scale-110 transition-transform duration-700" />
              </div>
            </div>

            {/* Trend Chart Section */}
            <div className="col-span-12 lg:col-span-8 bg-white p-6 rounded-xl shadow-[0_2px_4px_rgba(26,54,93,0.1)]">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-[#002045] flex items-center gap-2">
                  <ShowChart className="h-5 w-5 text-[#cba72f]" />
                  Tren Implementasi Bulanan
                </h3>
                <div className="flex gap-2">
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <span className="w-3 h-3 rounded-full bg-[#002045]"></span> Target
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <span className="w-3 h-3 rounded-full bg-[#cba72f]"></span> Realisasi
                  </span>
                </div>
              </div>
              <div className="h-48 flex items-end justify-between px-2 gap-4">
                {/* Simplified Chart Visual */}
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full relative flex items-end justify-center gap-1">
                    <div className="w-3 bg-slate-100 rounded-t h-24"></div>
                    <div className="w-3 bg-[#002045] rounded-t h-20"></div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">JAN</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full relative flex items-end justify-center gap-1">
                    <div className="w-3 bg-slate-100 rounded-t h-28"></div>
                    <div className="w-3 bg-[#002045] rounded-t h-24"></div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">FEB</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full relative flex items-end justify-center gap-1">
                    <div className="w-3 bg-slate-100 rounded-t h-32"></div>
                    <div className="w-3 bg-[#002045] rounded-t h-32"></div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">MAR</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full relative flex items-end justify-center gap-1">
                    <div className="w-3 bg-slate-100 rounded-t h-36"></div>
                    <div className="w-3 bg-[#002045] rounded-t h-36"></div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">APR</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full relative flex items-end justify-center gap-1">
                    <div className="w-3 bg-slate-100 rounded-t h-40"></div>
                    <div className="w-3 bg-[#cba72f] rounded-t h-40"></div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">MEI</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full relative flex items-end justify-center gap-1">
                    <div className="w-3 bg-slate-100 rounded-t h-36"></div>
                    <div className="w-3 bg-[#cba72f] rounded-t h-40"></div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">JUN</span>
                </div>
              </div>
            </div>
          </div>

          {/* Active Major Projects Progress */}
          <Card className="bg-white p-6 rounded-xl shadow-[0_2px_4px_rgba(26,54,93,0.1)] border-l-4 border-[#D4AF37]">
            <CardContent className="p-0">
              <h3 className="text-xl font-semibold text-[#002045] mb-6">Proyek Utama Berjalan</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.map((project, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-slate-700">{project.name}</span>
                      <span className="text-sm font-bold text-[#002045]">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2.5">
                      <div className={`${project.color} h-2.5 rounded-full`} style={{ width: `${project.progress}%` }}></div>
                    </div>
                    <p className={`text-xs ${project.hasAlert ? 'text-red-500 font-medium' : 'text-slate-500'}`}>
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Innovations Monitoring Table */}
          <Card className="bg-white rounded-xl shadow-[0_2px_4px_rgba(26,54,93,0.1)] overflow-hidden">
            <CardContent className="p-0">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-semibold text-[#002045]">Daftar Pantauan Inovasi</h3>
                <div className="flex gap-2">
                  <Select>
                    <SelectTrigger className="text-sm border-slate-200 rounded-lg py-1.5 focus:ring-[#002045] focus:border-[#002045]">
                      <SelectValue placeholder="Semua Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem>Semua Status</SelectItem>
                      <SelectItem>On Track</SelectItem>
                      <SelectItem>Delay</SelectItem>
                      <SelectItem>Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="text-sm border-slate-200 rounded-lg py-1.5 focus:ring-[#002045] focus:border-[#002045]">
                      <SelectValue placeholder="Filter Departemen" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem>Filter Departemen</SelectItem>
                      <SelectItem>Dinas Kesehatan</SelectItem>
                      <SelectItem>Dinas Pendidikan</SelectItem>
                      <SelectItem>Diskoperindag</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold text-[#002045] uppercase tracking-wider">
                        Nama Inovasi
                      </th>
                      <th className="px-6 py-4 text-xs font-bold text-[#002045] uppercase tracking-wider">
                        Instansi Pengusul
                      </th>
                      <th className="px-6 py-4 text-xs font-bold text-[#002045] uppercase tracking-wider">
                        Mulai Projek
                      </th>
                      <th className="px-6 py-4 text-xs font-bold text-[#002045] uppercase tracking-wider">
                        Progress
                      </th>
                      <th className="px-6 py-4 text-xs font-bold text-[#002045] uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-4 text-xs font-bold text-[#002045] uppercase tracking-wider text-right">
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {innovations.map((innovation, index) => (
                      <tr key={index} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-800">{innovation.name}</span>
                            <span className="text-xs text-slate-500">{innovation.description}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">{innovation.instansi}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{innovation.startDate}</td>
                        <td className="px-6 py-4">
                          <div className="w-24 bg-slate-100 rounded-full h-1.5 mt-1">
                            <div
                              className={`h-1.5 rounded-full ${
                                innovation.status === 'On Track'
                                  ? 'bg-green-500'
                                  : innovation.status === 'Delay'
                                  ? 'bg-[#D4AF37]'
                                  : 'bg-red-500'
                              }`}
                              style={{ width: `${innovation.progress}%` }}
                            ></div>
                          </div>
                          <span
                            className={`text-[10px] font-bold mt-1 block ${
                              innovation.status === 'On Track'
                                ? 'text-green-600'
                                : innovation.status === 'Delay'
                                ? 'text-[#cba72f]'
                                : 'text-red-500'
                            }`}
                          >
                            {innovation.progress}%
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(innovation.status, innovation.statusColor, innovation.dotColor)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-[#002045] hover:text-[#1960a3] p-1 rounded-full hover:bg-slate-100 transition-all">
                            <Visibility className="h-5 w-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center text-sm">
                <span className="text-slate-500 italic">Menampilkan 4 dari 24 Inovasi Aktif</span>
                <div className="flex gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="px-3 py-1 border-slate-300 hover:bg-white text-slate-600"
                    disabled
                  >
                    Sebelumnya
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="px-3 py-1 bg-[#002045] text-white border-[#002045] hover:bg-[#002045]"
                  >
                    1
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="px-3 py-1 border-slate-300 hover:bg-white text-slate-600"
                  >
                    2
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="px-3 py-1 border-slate-300 hover:bg-white text-slate-600"
                  >
                    3
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="px-3 py-1 border-slate-300 hover:bg-white text-slate-600"
                  >
                    Berikutnya
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contextual Insights Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-white p-6 rounded-xl shadow-[0_2px_4px_rgba(26,54,93,0.1)]">
              <CardContent className="p-0">
                <h4 className="font-bold text-[#002045] mb-4 flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-[#cba72f]" />
                  Rekomendasi Manajerial
                </h4>
                <div className="space-y-4">
                  {recommendations.map((rec, index) => (
                    <div key={index} className={`p-3 border-l-4 rounded-r-lg ${rec.color}`}>
                      <p className={`text-sm font-semibold ${rec.textColor}`}>
                        {rec.title}
                      </p>
                      <p className={`text-xs ${rec.subtextColor} mt-1`}>
                        {rec.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#1A365D] p-6 rounded-xl shadow-lg relative overflow-hidden flex flex-col justify-center">
              <CardContent className="p-0 relative z-10">
                <h4 className="text-white font-bold mb-2">Ingin Memulai Monitoring Baru?</h4>
                <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                  Pilih inovasi dari daftar seleksi pemenang untuk mulai menetapkan milestone dan target capaian
                  implementasi.
                </p>
                <Button className="bg-[#D4AF37] text-[#1A365D] font-bold px-6 py-2 rounded-lg hover:bg-[#c4a132] transition-colors flex items-center gap-2 w-fit">
                  <PlusCircle className="h-5 w-5" />
                  Tambah Inovasi Baru
                </Button>
              </CardContent>
              <MonitorPlay className="absolute -right-8 -top-8 h-40 w-40 text-white/5 pointer-events-none" />
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

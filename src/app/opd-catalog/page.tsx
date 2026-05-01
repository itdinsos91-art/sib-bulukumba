'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Search,
  Download,
  Plus,
  Visibility,
  ChevronRight,
  Close,
  AutoAwesome,
  Psychology,
  Notifications,
  HelpOutline,
  Settings,
  Logout,
  Building,
  Folder,
  Dashboard,
  Insights,
  ClipboardList,
  LibraryBooks,
  VerifiedUser,
  Stars,
  History,
  ChevronLeft,
  ChevronRight as ChevronRightIcon
} from 'lucide-react'

const innovations = [
  {
    id: '#2024-DK-01',
    year: '2024',
    name: 'Digitalisasi Rekam Medis Puskesmas (E-MEDIS)',
    description: 'Inovasi pelayanan kesehatan berbasis cloud',
    score: 89.4,
    category: 'Pelayanan Publik',
    aiSuggested: true,
    status: 'Selesai',
    statusColor: 'green'
  },
  {
    id: '#2024-DK-04',
    year: '2024',
    name: 'GEMA PENTING (Gerakan Masyarakat Peduli Stunting)',
    description: 'Sistem monitoring nutrisi balita terintegrasi',
    score: null,
    category: 'Urusan Sosial',
    aiSuggested: true,
    status: 'Proses',
    statusColor: 'blue'
  },
  {
    id: '#2023-DK-12',
    year: '2023',
    name: 'AMBULANCE HEBAT 24/7',
    description: 'Respon cepat gawat darurat terpadu',
    score: 94.2,
    category: 'Pelayanan Publik',
    aiSuggested: false,
    status: 'Selesai',
    statusColor: 'green'
  },
  {
    id: '#2023-DK-15',
    year: '2023',
    name: 'SIM-KIA Terintegrasi',
    description: 'Sistem informasi manajemen kesehatan ibu dan anak',
    score: 72.5,
    category: 'Tata Kelola',
    aiSuggested: true,
    status: 'Uji Coba',
    statusColor: 'amber'
  }
]

export default function OpdCatalogPage() {
  const [showAiAlert, setShowAiAlert] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)

  const getStatusBadge = (status: string, color: string) => {
    const colorClasses = {
      green: 'bg-green-100 text-green-700',
      blue: 'bg-blue-100 text-blue-700',
      amber: 'bg-amber-100 text-amber-700'
    }
    const dotColors = {
      green: 'bg-green-500',
      blue: 'bg-blue-500',
      amber: 'bg-amber-500'
    }

    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${colorClasses[color as keyof typeof colorClasses]}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${dotColors[color as keyof typeof dotColors]}`}></span>
        {status}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-center px-6 h-16 bg-white border-b border-slate-200 shadow-sm z-40">
        <div className="flex items-center gap-4">
          <span className="text-lg font-extrabold tracking-tight text-primary uppercase">
            Sistem Inovasi Bulukumba
          </span>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4">
            <Link href="/opd-catalog/new-innovation" className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium text-sm transition-all active:opacity-80">
              Ajukan Inovasi
            </Link>
            <div className="flex items-center gap-2 text-slate-500">
              <Notifications className="w-5 h-5 cursor-pointer hover:text-primary transition-colors" />
              <HelpOutline className="w-5 h-5 cursor-pointer hover:text-primary transition-colors" />
            </div>
          </div>
          <div className="flex items-center gap-3 border-l pl-6 border-slate-200">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-primary">Dinas Kesehatan</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Admin Satker</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
              <span className="text-primary font-bold text-sm">DK</span>
            </div>
          </div>
        </div>
      </header>

      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 h-full flex flex-col pt-16 w-64 bg-white border-r border-slate-200 z-30">
        <div className="p-6 flex flex-col gap-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg">
              <Building className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-primary text-sm leading-tight">OPD Bulukumba</h4>
              <p className="text-[11px] text-slate-500">Administrator SIB</p>
            </div>
          </div>
          <nav className="space-y-1">
            <Link href="/dashboard" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:text-primary transition-all rounded-r-full">
              <Dashboard className="w-5 h-5" />
              <span className="font-medium text-sm">Dashboard</span>
            </Link>
            <Link href="/opd-catalog" className="bg-slate-100 text-primary border-l-4 border-amber-500 flex items-center gap-3 px-4 py-3 rounded-r-lg">
              <Folder className="w-5 h-5 fill-current" />
              <span className="font-semibold text-sm">Katalog Inovasi</span>
            </Link>
            <Link href="/opd-monitoring" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:text-primary transition-all rounded-r-full">
              <Insights className="w-5 h-5" />
              <span className="font-medium text-sm">Monitoring Aktif</span>
            </Link>
            <Link href="/opd-monitoring" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:text-primary transition-all rounded-r-full">
              <ClipboardList className="w-5 h-5" />
              <span className="font-medium text-sm">Logbook Mingguan</span>
            </Link>
            <Link href="/opd-regulations" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:text-primary transition-all rounded-r-full">
              <LibraryBooks className="w-5 h-5" />
              <span className="font-medium text-sm">Pusat Regulasi</span>
            </Link>
          </nav>
        </div>
        <div className="mt-auto p-6 border-t border-slate-100">
          <a className="text-slate-600 flex items-center gap-3 px-4 py-2 hover:text-primary transition-all">
            <Settings className="w-5 h-5" />
            <span className="font-medium text-sm">Pengaturan</span>
          </a>
          <a className="text-red-600 flex items-center gap-3 px-4 py-2 hover:bg-red-50 transition-all rounded-lg mt-2">
            <Logout className="w-5 h-5" />
            <span className="font-medium text-sm">Keluar</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 pt-20 px-8 pb-12 flex-1">
        <div className="max-w-7xl mx-auto">
          {/* AI Duplicate Detection Alert */}
          {showAiAlert && (
            <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-4 shadow-sm animate-pulse">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
                <AutoAwesome className="w-5 h-5 text-amber-700" />
              </div>
              <div className="flex-1">
                <h5 className="text-sm font-bold text-amber-900 flex items-center gap-2">
                  AI Duplicate Detection
                  <span className="px-2 py-0.5 bg-amber-200 text-[10px] rounded-full uppercase tracking-tighter">
                    Active Analysis
                  </span>
                </h5>
                <p className="text-xs text-amber-800 mt-1">
                  Kami menemukan kemiripan tinggi (87%) antara pengajuan baru <b>"E-MEDIS Mobile"</b> dengan inovasi <b>#2024-DK-01</b> yang sudah ada. Harap tinjau kembali untuk menghindari duplikasi data.
                </p>
              </div>
              <button 
                onClick={() => setShowAiAlert(false)}
                className="text-amber-900 hover:bg-amber-200 p-1 rounded transition-colors"
              >
                <Close className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <nav className="flex items-center gap-2 text-xs text-slate-500 mb-2 uppercase tracking-widest font-semibold">
                <span>Internal</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-primary font-bold">Katalog Inovasi</span>
              </nav>
              <h1 className="text-4xl font-bold text-primary">Katalog Inovasi Internal</h1>
              <p className="text-slate-600 mt-1">Daftar seluruh inisiatif dan inovasi yang diajukan oleh OPD Dinas Kesehatan.</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 border border-slate-300 bg-white px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all">
                <Download className="w-4 h-4 text-primary" />
                Ekspor Data OPD
              </button>
              <Link href="/opd-catalog/new-innovation" className="bg-primary text-primary-foreground px-5 py-2 rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg shadow-primary/20">
                <Plus className="w-4 h-4" />
                Tambah Baru
              </Link>
            </div>
          </div>

          {/* Advanced Search & Filter Section */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="md:col-span-1">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Pencarian Semantik AI
                  </label>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 rounded">
                    <Psychology className="w-3 h-3" />
                    POWERED
                  </span>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-500" />
                  <input 
                    type="text"
                    placeholder="Cari makna, misal: 'kesehatan ibu'..."
                    className="w-full pl-10 pr-4 py-2 border border-blue-100 bg-blue-50/30 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-blue-400"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Tahun Pelaksanaan
                </label>
                <select className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 outline-none appearance-none bg-white">
                  <option>Semua Tahun</option>
                  <option>2024</option>
                  <option>2023</option>
                  <option>2022</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Status Inovasi
                </label>
                <select className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 outline-none appearance-none bg-white">
                  <option>Semua Status</option>
                  <option>Selesai</option>
                  <option>Proses</option>
                  <option>Uji Coba</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Kategori Bidang
                </label>
                <select className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 outline-none appearance-none bg-white">
                  <option>Semua Kategori</option>
                  <option>Pelayanan Publik</option>
                  <option>Tata Kelola Pemerintahan</option>
                  <option>Urusan Sosial</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table View */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="px-6 py-4 text-[13px] font-bold uppercase tracking-wider border-r border-white/10">
                      ID / Tahun
                    </th>
                    <th className="px-6 py-4 text-[13px] font-bold uppercase tracking-wider border-r border-white/10">
                      Nama Inovasi
                    </th>
                    <th className="px-6 py-4 text-[13px] font-bold uppercase tracking-wider border-r border-white/10 text-center">
                      Score Index
                    </th>
                    <th className="px-6 py-4 text-[13px] font-bold uppercase tracking-wider border-r border-white/10">
                      Kategori
                    </th>
                    <th className="px-6 py-4 text-[13px] font-bold uppercase tracking-wider border-r border-white/10 text-center">
                      Status
                    </th>
                    <th className="px-6 py-4 text-[13px] font-bold uppercase tracking-wider text-right">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {innovations.map((item, index) => (
                    <tr 
                      key={item.id} 
                      className={`hover:bg-slate-50 transition-colors group ${index % 2 === 1 ? 'bg-slate-50/30' : ''}`}
                    >
                      <td className="px-6 py-5">
                        <span className="block font-mono text-primary font-bold">{item.id}</span>
                        <span className="text-xs text-slate-500">{item.year}</span>
                      </td>
                      <td className="px-6 py-5">
                        <p className="font-bold text-slate-800 leading-tight">{item.name}</p>
                        <p className="text-xs text-slate-500 mt-1">{item.description}</p>
                      </td>
                      <td className="px-6 py-5 text-center">
                        {item.score !== null ? (
                          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border-4 border-amber-200 text-amber-600 font-bold text-sm bg-white">
                            {item.score}
                          </div>
                        ) : (
                          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border-4 border-slate-100 text-slate-400 font-bold text-sm bg-white italic">
                            N/A
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex flex-col gap-1 items-start">
                          <span className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded uppercase">
                            {item.category}
                          </span>
                          {item.aiSuggested && (
                            <span className="flex items-center gap-1 text-[9px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">
                              <AutoAwesome className="w-2.5 h-2.5" />
                              AI SUGGESTED
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-5 text-center">
                        {getStatusBadge(item.status, item.statusColor)}
                      </td>
                      <td className="px-6 py-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-slate-400 hover:text-primary transition-all">
                            <Visibility className="w-4 h-4" />
                          </button>
                          <a href="#" className="text-xs font-bold text-primary hover:underline">
                            {item.status === 'Selesai' ? 'Detail' : 'Lihat Laporan'}
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 bg-slate-50 flex items-center justify-between border-t border-slate-200">
              <p className="text-xs text-slate-500">Menampilkan 1-4 dari 28 Inovasi</p>
              <div className="flex items-center gap-1">
                <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-300 text-slate-400 hover:bg-white disabled:opacity-50" disabled>
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-primary text-white text-xs font-bold">
                  1
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-300 text-slate-600 hover:bg-white text-xs font-bold">
                  2
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-300 text-slate-600 hover:bg-white text-xs font-bold">
                  3
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-300 text-slate-600 hover:bg-white">
                  <ChevronRightIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Dashboard Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center">
                <VerifiedUser className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <p className="text-[11px] text-slate-500 uppercase font-bold tracking-widest">
                  Inovasi Tervalidasi
                </p>
                <h4 className="text-3xl font-bold text-primary">18</h4>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4">
              <div className="w-14 h-14 bg-amber-50 rounded-full flex items-center justify-center">
                <Stars className="w-7 h-7 text-amber-600" />
              </div>
              <div>
                <p className="text-[11px] text-slate-500 uppercase font-bold tracking-widest">
                  Rata-rata Skor
                </p>
                <h4 className="text-3xl font-bold text-primary">82.5</h4>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4 border-l-4 border-l-amber-500">
              <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center">
                <History className="w-7 h-7 text-slate-600" />
              </div>
              <div>
                <p className="text-[11px] text-slate-500 uppercase font-bold tracking-widest">
                  Pengajuan Terakhir
                </p>
                <h4 className="text-sm font-bold text-primary">12 Okt 2024</h4>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Meta */}
      <footer className="ml-64 px-8 py-6 text-slate-400 text-xs border-t border-slate-200 flex justify-between items-center mt-auto">
        <p>© 2024 Pemerintah Kabupaten Bulukumba - Bappeda Litbang</p>
        <div className="flex items-center gap-4">
          <a className="hover:text-primary transition-colors" href="#">Panduan Penggunaan</a>
          <a className="hover:text-primary transition-colors" href="#">Kebijakan Privasi</a>
        </div>
      </footer>
    </div>
  )
}

'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Download,
  RefreshCw,
  Search,
  ChevronRight,
  ChevronLeft,
  ArrowRight
} from 'lucide-react'

// Statistics data
const statistics = [
  {
    id: 1,
    label: 'TOTAL ANTREAN',
    value: '24',
    subtitle: 'Proposal',
    borderColor: 'border-primary',
    bgColor: 'bg-white'
  },
  {
    id: 2,
    label: 'KOMPLEKSITAS TINGGI',
    value: '08',
    subtitle: 'Butuh Atensi',
    borderColor: 'border-[#D4AF37]',
    bgColor: 'bg-white'
  },
  {
    id: 3,
    label: 'RATA-RATA PREDIKSI AI',
    value: '78.5',
    subtitle: 'Baseline',
    borderColor: 'border-secondary-container',
    bgColor: 'bg-white'
  },
  {
    id: 4,
    label: 'TARGET PENYELESAIAN',
    value: '3 Hari',
    subtitle: '',
    borderColor: 'border-primary-container',
    bgColor: 'bg-primary-container',
    isDark: true
  }
]

// Innovation proposals data
const innovations = [
  {
    id: 1,
    name: 'SIPP-BULU (Sistem Informasi Perizinan Terpadu)',
    category: 'Tata Kelola Pemerintahan',
    opd: 'DPMPTSP Kab. Bulukumba',
    complexity: 'High',
    complexityColor: 'bg-error-container text-error',
    aiScore: 88.4
  },
  {
    id: 2,
    name: 'Posyandu Digital Terintegrasi',
    category: 'Pelayanan Publik',
    opd: 'Dinas Kesehatan',
    complexity: 'Medium',
    complexityColor: 'bg-tertiary-fixed text-on-tertiary-container',
    aiScore: 76.2
  },
  {
    id: 3,
    name: 'Layanan Antar Obat Cepat',
    category: 'Pelayanan Publik',
    opd: 'RSUD H. Andi Sulthan Daeng Radja',
    complexity: 'Low',
    complexityColor: 'bg-secondary-fixed text-on-secondary-fixed-variant',
    aiScore: 62.8
  },
  {
    id: 4,
    name: 'Sistem Pantau Harga Pasar Pinisi',
    category: 'Inovasi Daerah Lainnya',
    opd: 'Dinas Perdagangan',
    complexity: 'Medium',
    complexityColor: 'bg-tertiary-fixed text-on-tertiary-container',
    aiScore: 81.5
  },
  {
    id: 5,
    name: 'Saba-Saba (Satu Balita Satu Pohon)',
    category: 'Inovasi Daerah Lainnya',
    opd: 'Kecamatan Gantarang',
    complexity: 'Low',
    complexityColor: 'bg-secondary-fixed text-on-secondary-fixed-variant',
    aiScore: 55.1
  }
]

export default function EvaluatorQueuePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [opdFilter, setOpdFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('highest')

  return (
    <div className="min-h-screen bg-background">
      {/* SideNavBar */}
      <aside className="h-screen w-64 fixed left-0 top-0 z-50 bg-[#1A365D] border-r border-white/10 shadow-xl flex flex-col h-full py-6 font-['Public_Sans'] text-sm font-medium">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center overflow-hidden">
              <img
                alt="Logo"
                className="w-8 h-8"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkdQJXfqtXKRAXZ9L9VCjfzTSvdtNIkYYhxv5o6N0Fk0BTE5kMZFlE6NP7G8SlnePm-nj3dmQ9-sEc81uC9GZKNikyK-NzeoAqGAzkG8P7LQZt_L884LV6iMdS5EeNp6b70bck1Hg9mC0OlvWZiUG6bLbHoW9AMMr4Xhng3m7-cxwaMmxXAXD69kzC6HidH1F1utYOQc3A1KG5Np60FRjU-8deFRjRq8ug52sPANym9wh20GAW04yc3U_c2ABqywkW7Xsv6AU80Ws"
              />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white leading-tight">Evaluator Hub</h2>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">Digital Governance</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          <Link href="/evaluator-dashboard" className="text-slate-300 hover:bg-white/5 px-6 py-3 flex items-center gap-3 transition-colors cursor-pointer active:opacity-90">
            <span className="material-symbols-outlined">dashboard</span>
            <span>Dashboard</span>
          </Link>
          <Link href="/evaluator-dashboard/queue" className="bg-white/10 text-white border-l-4 border-[#D4AF37] px-6 py-3 flex items-center gap-3 cursor-pointer active:opacity-90">
            <span className="material-symbols-outlined">assignment_turned_in</span>
            <span>Tugas Penilaian</span>
          </Link>
          <Link href="/evaluator-dashboard/sentiment" className="text-slate-300 hover:bg-white/5 px-6 py-3 flex items-center gap-3 transition-colors cursor-pointer active:opacity-90">
            <span className="material-symbols-outlined">psychology</span>
            <span>Analisis Sentimen</span>
          </Link>
          <Link href="/evaluator-dashboard/reports" className="text-slate-300 hover:bg-white/5 px-6 py-3 flex items-center gap-3 transition-colors cursor-pointer active:opacity-90">
            <span className="material-symbols-outlined">history_edu</span>
            <span>Riwayat Skor</span>
          </Link>
        </nav>

        <div className="px-4 mt-auto">
          <button className="w-full bg-[#D4AF37] hover:bg-[#B8962D] text-[#1A365D] font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all transform active:scale-95 shadow-lg">
            <span className="material-symbols-outlined">menu_book</span>
            <span>Buka Panduan Penilaian</span>
          </button>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 space-y-1">
          <a className="text-slate-300 hover:bg-white/5 px-6 py-3 flex items-center gap-3 transition-colors cursor-pointer">
            <span className="material-symbols-outlined">help_outline</span>
            <span>Bantuan</span>
          </a>
          <Link href="/" className="text-slate-300 hover:bg-white/5 px-6 py-3 flex items-center gap-3 transition-colors">
            <span className="material-symbols-outlined">logout</span>
            <span>Keluar</span>
          </Link>
        </div>
      </aside>

      {/* Main Canvas */}
      <main className="ml-64 min-h-screen">
        {/* TopAppBar Shell */}
        <header className="sticky top-0 w-full flex justify-between items-center px-8 py-3 h-16 bg-white border-b border-slate-200 shadow-sm z-40 font-['Public_Sans'] antialiased">
          <div className="flex items-center gap-8">
            <h1 className="text-xl font-extrabold tracking-tight text-[#1A365D]">Portal Inovasi Bulukumba</h1>
            <div className="relative w-80">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                search
              </span>
              <input
                className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-slate-200 rounded-full text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="Cari inovasi atau OPD..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all">
              <span className="material-symbols-outlined">help</span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all">
              <span className="material-symbols-outlined">apps</span>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-1 rounded-lg transition-all">
              <div className="text-right">
                <p className="text-sm font-bold text-[#1A365D]">Dr. Andi Syamsul</p>
                <p className="text-[10px] text-slate-500">Tim Penilai Utama</p>
              </div>
              <img
                alt="Profile"
                className="w-10 h-10 rounded-full border-2 border-primary-fixed-dim"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYLn3IaCS8Wus5Imlm4tlBInYr76OrN5IUhs05GndaQAvv9IEhmZZbuKLu4oWCDQuGAZWbMruO2RXjdgNTvMpGe7jf_aGOgXAHl4hs7-Zgrf0kAnoTtE71BMTp9erA_Z8dYkkNlDCXH_YR3gAKB4SOGXLV_Ojd3pdzykP2qnlI1JbWuLW_K-cQWJ_FfCM3OHPG_ZeWznI-Q_rkJ9VUI9DPmFHKmK0mbrlrAtiV5V-ViSnwg_TG-KuoOLCL_srtB_srDd6b_lOgu-o"
              />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 max-w-[1400px] mx-auto">
          {/* Header Section */}
          <div className="flex justify-between items-end mb-8">
            <div>
              <nav className="flex items-center gap-2 text-xs text-slate-500 mb-2 font-label-caps uppercase tracking-wider">
                <Link className="hover:text-primary transition-colors" href="/evaluator-dashboard">
                  Dashboard
                </Link>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span className="text-primary font-bold">Antrean Penilaian</span>
              </nav>
              <h2 className="text-h2 font-h2 text-primary">Antrean Penilaian Inovasi</h2>
              <p className="text-body-md text-on-surface-variant mt-1">
                Gunakan analisis AI untuk mempercepat proses review dan baseline skoring.
              </p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl font-semibold text-primary hover:shadow-md transition-all">
                <span className="material-symbols-outlined">file_download</span>
                <span>Ekspor Rekap</span>
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-semibold hover:shadow-lg transform active:scale-95 transition-all">
                <span className="material-symbols-outlined">refresh</span>
                <span>Update Prediksi AI</span>
              </button>
            </div>
          </div>

          {/* Bento Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {statistics.map((stat) => (
              <div
                key={stat.id}
                className={`${stat.bgColor} p-6 rounded-2xl shadow-sm border-l-4 ${stat.borderColor} relative overflow-hidden group`}
              >
                <div className="relative z-10">
                  <p className="text-label-caps text-slate-500 mb-1">{stat.label}</p>
                  <div className="flex items-baseline gap-2">
                    <span className={`text-3xl font-extrabold ${stat.isDark ? 'text-white' : 'text-primary'}`}>
                      {stat.value}
                    </span>
                    {stat.subtitle && (
                      <span className="text-xs font-medium text-slate-400">{stat.subtitle}</span>
                    )}
                  </div>
                </div>
                {stat.id === 4 && (
                  <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-white/10 text-[100px] group-hover:scale-110 transition-transform">
                    speed
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Filter & Search Bar */}
          <div className="bg-white p-6 rounded-2xl shadow-sm mb-6 flex flex-wrap items-center gap-4 border border-slate-100">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">
                Kategori OPD
              </label>
              <select
                className="w-full bg-surface-container-low border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary"
                value={opdFilter}
                onChange={(e) => setOpdFilter(e.target.value)}
              >
                <option value="all">Semua OPD (24)</option>
                <option value="dinkes">Dinas Kesehatan</option>
                <option value="disdik">Dinas Pendidikan</option>
                <option value="gantarang">Kecamatan Gantarang</option>
              </select>
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">
                Kategori Inovasi
              </label>
              <select
                className="w-full bg-surface-container-low border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="all">Semua Kategori</option>
                <option value="tata_kelola">Tata Kelola Pemerintahan</option>
                <option value="pelayanan">Pelayanan Publik</option>
                <option value="lainnya">Inovasi Daerah Lainnya</option>
              </select>
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">
                Urutan AI Score
              </label>
              <select
                className="w-full bg-surface-container-low border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="highest">Skor Tertinggi ke Terendah</option>
                <option value="lowest">Skor Terendah ke Tertinggi</option>
              </select>
            </div>
            <div className="pt-5">
              <button className="p-2.5 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors">
                <span className="material-symbols-outlined">tune</span>
              </button>
            </div>
          </div>

          {/* Table Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="px-6 py-4 text-left text-label-caps font-bold">INFO INOVASI</th>
                  <th className="px-6 py-4 text-left text-label-caps font-bold">OPD / INSTANSI</th>
                  <th className="px-6 py-4 text-center text-label-caps font-bold">KOMPLEKSITAS AI</th>
                  <th className="px-6 py-4 text-center text-label-caps font-bold">PREDIKSI SKOR AI</th>
                  <th className="px-6 py-4 text-right text-label-caps font-bold">AKSI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {innovations.map((innovation) => (
                  <tr key={innovation.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="font-bold text-[#1A365D] block mb-0.5">{innovation.name}</span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">category</span>
                          {innovation.category}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm font-medium text-slate-600">{innovation.opd}</td>
                    <td className="px-6 py-5 text-center">
                      <span className={`px-3 py-1 ${innovation.complexityColor} rounded-full text-[10px] font-bold uppercase tracking-wider`}>
                        {innovation.complexity}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <div className="inline-flex items-center gap-2">
                        <span className="text-lg font-data-mono font-bold text-primary">{innovation.aiScore}</span>
                        <span className="material-symbols-outlined text-tertiary text-sm">auto_awesome</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <Link href={`/evaluator-dashboard/detail/${innovation.id}`} className="px-4 py-1.5 bg-primary-container text-white rounded-lg text-sm font-bold hover:bg-primary transition-all inline-block">
                        Buka Detail
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="px-6 py-4 bg-slate-50 flex justify-between items-center border-t border-slate-100">
              <span className="text-xs font-medium text-slate-500">Menampilkan 1-5 dari 24 Inovasi</span>
              <div className="flex gap-2">
                <button className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 cursor-not-allowed">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button className="w-8 h-8 rounded-lg bg-primary text-white text-xs font-bold">1</button>
                <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50">
                  2
                </button>
                <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50">
                  3
                </button>
                <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50">
                  4
                </button>
                <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50">
                  5
                </button>
                <button className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* AI Insight Section */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-[#F0F4F8] p-8 rounded-3xl border border-[#D1D9E0] relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary-container rounded-lg">
                    <span className="material-symbols-outlined text-white">psychology_alt</span>
                  </div>
                  <h3 className="text-h3 text-primary">Insight AI Evaluator</h3>
                </div>
                <p className="text-body-md text-slate-700 leading-relaxed mb-6">
                  AI mendeteksi <strong>35% proposal</strong> memiliki skor prediksi di atas 85. Proposal dari <strong>Dinas Kesehatan</strong> secara statistik memiliki tingkat kelengkapan dokumen teknis yang paling tinggi bulan ini. Direkomendasikan untuk meninjau kategori &quot;Tata Kelola&quot; terlebih dahulu karena memiliki rata-rata kompleksitas{' '}
                  <strong>High</strong>.
                </p>
                <div className="flex gap-4">
                  <div className="px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-200">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Akurasi Prediksi</p>
                    <p className="text-xl font-bold text-primary">94.2%</p>
                  </div>
                  <div className="px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-200">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Kecepatan Review</p>
                    <p className="text-xl font-bold text-primary">+12% Faster</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-12 -bottom-12 opacity-5 pointer-events-none">
                <span className="material-symbols-outlined text-[300px]">smart_toy</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-center text-center">
              <div className="w-16 h-16 bg-tertiary-fixed rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-on-tertiary-container text-3xl">
                  lightbulb
                </span>
              </div>
              <h4 className="font-bold text-[#1A365D] mb-2">Tips Penilaian Cepat</h4>
              <p className="text-sm text-slate-500 mb-6">
                Klik icon <span className="material-symbols-outlined text-sm">auto_awesome</span> pada tabel untuk melihat breakdown alasan AI memberikan skor prediksi tersebut.
              </p>
              <button className="w-full py-3 bg-slate-100 text-primary font-bold rounded-xl hover:bg-slate-200 transition-all">
                Pelajari Logic AI
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="px-8 py-12 mt-12 bg-surface-container-lowest border-t border-slate-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <img
                alt="Bulukumba Logo"
                className="w-12 h-12 grayscale opacity-50"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJDzK8FQz9vUiDT05xemPHg35d_QPWRu_zl-b7HiZw-hNYuLtTYjWXI2mMCU335y9vGNSeCC7UpzG4vJohmDe921Q7FaI_G4dYTJ14jESXVHZou0HaHGpBY75FIJwiyU6YPV7EAblbJ_PEtcgvkDvcB-exUFucVSqvVHwg8crIgGh0OalkzqVm2M3GFeW4Yk1ICpbOqZhLQt77OmKYGpTPs2-CU9dWO3EwyDbZPPpwmOdq6zPrfqyl59G18Rvx2Nygmuw3OfPClgo"
              />
              <div>
                <p className="text-sm font-bold text-slate-400">Pemerintah Kabupaten Bulukumba</p>
                <p className="text-xs text-slate-400">Portal Inovasi Digital & Governance v2.4.0</p>
              </div>
            </div>
            <div className="flex gap-8 text-xs font-bold text-slate-400 uppercase tracking-widest">
              <a className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</a>
              <a className="hover:text-primary transition-colors cursor-pointer">Documentation</a>
              <a className="hover:text-primary transition-colors cursor-pointer">Support</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Download, TrendingUp, ChevronRight, Search, Notifications, Settings, LogOut, CirclePlus } from 'lucide-react'

// Mock data for innovations with sentiment
const innovations = [
  {
    name: 'E-Puskesmas Bulukumba',
    institution: 'Dinas Kesehatan',
    category: 'Pelayanan Publik',
    icon: 'health_and_safety',
    iconColor: 'bg-blue-100 text-primary',
    totalFeedback: 1240,
    sentimentScore: 94,
    sentimentBar: 94,
    status: 'Sangat Positif',
    statusColor: 'bg-green-100 text-green-700'
  },
  {
    name: 'Pajak Daerah Online',
    institution: 'Bapenda',
    category: 'Tata Kelola',
    icon: 'account_balance',
    iconColor: 'bg-amber-100 text-tertiary',
    totalFeedback: 856,
    sentimentScore: 88,
    sentimentBar: 88,
    status: 'Sangat Positif',
    statusColor: 'bg-green-100 text-green-700'
  },
  {
    name: 'Beasiswa Pinisi Digital',
    institution: 'Dinas Pendidikan',
    category: 'Pendidikan',
    icon: 'school',
    iconColor: 'bg-blue-100 text-primary',
    totalFeedback: 620,
    sentimentScore: 82,
    sentimentBar: 82,
    status: 'Positif',
    statusColor: 'bg-blue-100 text-blue-700'
  },
  {
    name: 'Si-Lacak Logistik Tani',
    institution: 'Dinas Pertanian',
    category: 'Ekonomi',
    icon: 'local_shipping',
    iconColor: 'bg-slate-100 text-slate-600',
    totalFeedback: 412,
    sentimentScore: 75,
    sentimentBar: 75,
    status: 'Netral',
    statusColor: 'bg-slate-200 text-slate-700'
  }
]

// Monthly sentiment trend data
const monthlyData = [
  { month: 'Jan', value: 65 },
  { month: 'Feb', value: 72 },
  { month: 'Mar', value: 68 },
  { month: 'Apr', value: 85 },
  { month: 'Mei', value: 78 },
  { month: 'Jun', value: 92 }
]

// Keywords
const keywords = [
  { text: 'Mudah', color: 'bg-primary text-white' },
  { text: 'Transparan', color: 'bg-blue-100 text-primary' },
  { text: 'Membantu', color: 'bg-amber-50 text-tertiary' },
  { text: 'Cepat', color: 'bg-primary-container text-white' },
  { text: 'Inovatif', color: 'bg-slate-100 text-slate-600' },
  { text: 'Sangat Baik', color: 'bg-blue-50 text-secondary' },
  { text: 'Lambat', color: 'bg-red-50 text-error' },
  { text: 'Efektif', color: 'bg-slate-100 text-slate-500' },
  { text: 'Aksesibel', color: 'bg-blue-100 text-primary' },
  { text: 'Puas', color: 'bg-amber-100 text-tertiary-fixed-dim' }
]

export default function EvaluatorSentimentPage() {
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [timeFilter, setTimeFilter] = useState('6bulan')
  const [searchQuery, setSearchQuery] = useState('')

  const handleExportPDF = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* SideNavBar */}
      <aside className="hidden md:flex h-screen w-72 fixed left-0 top-0 bg-[#1A365D] text-white shadow-xl z-50 flex flex-col py-6 border-r border-white/10 font-['Public_Sans'] text-sm">
        <div className="px-8 mb-10 flex items-center gap-4">
          <img
            alt="Logo Bulukumba"
            className="w-10 h-10 object-contain"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHgHJ-dNX1E-ynqvbhCudzr5pGSlQ75PD_szJLn7EsvEQiy5eWq2Cl5pD01RzXloCVfLbUYQxwByYpbdLawxj19SZoFferbXNvAj0zjHSVCm-ZntA7VEEtcR4YN7o4ncVLLKaRzCZLOa3OefqROOtUuDz4LcbLETDGBLY1jPGIuzoZeVpxI8ro1RL_yx-rx5Lrq_0L1GeOkYN_CIAhHy7oAB8H-SQxeiLUNimDiXT60OSJ7FtjbWNEyVJUdIiwP149HOCGcFXDig"
          />
          <div>
            <div className="text-white font-black tracking-tight text-lg uppercase">Tim Penilai</div>
            <div className="text-blue-100/70 text-xs">Kab. Bulukumba</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          <Link href="/evaluator-dashboard" className="text-blue-100/70 hover:text-white px-6 py-4 flex items-center gap-3 hover:bg-white/5 transition-all duration-300 hover:translate-x-1">
            <span className="material-symbols-outlined">dashboard</span>
            <span>Dashboard</span>
          </Link>
          <Link href="/evaluator-dashboard/queue" className="text-blue-100/70 hover:text-white px-6 py-4 flex items-center gap-3 hover:bg-white/5 transition-all duration-300 hover:translate-x-1">
            <span className="material-symbols-outlined">lightbulb</span>
            <span>Daftar Inovasi</span>
          </Link>
          <Link href="/evaluator-dashboard/sentiment" className="bg-white/10 text-amber-400 border-l-4 border-amber-400 font-bold px-6 py-4 flex items-center gap-3 transition-all duration-300">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: 'FILL 1' }}>
              analytics
            </span>
            <span>Analisis Sentimen</span>
          </Link>
          <Link href="/evaluator-dashboard/reports" className="text-blue-100/70 hover:text-white px-6 py-4 flex items-center gap-3 hover:bg-white/5 transition-all duration-300 hover:translate-x-1">
            <span className="material-symbols-outlined">fact_check</span>
            <span>Penilaian</span>
          </Link>
          <Link href="/evaluator-dashboard/reports" className="text-blue-100/70 hover:text-white px-6 py-4 flex items-center gap-3 hover:bg-white/5 transition-all duration-300 hover:translate-x-1">
            <span className="material-symbols-outlined">description</span>
            <span>Laporan Tahunan</span>
          </Link>
        </nav>

        <div className="px-6 py-4">
          <button className="w-full bg-amber-400 hover:bg-amber-500 text-[#1A365D] font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors">
            <CirclePlus className="w-5 h-5" />
            Tambah Inovasi Baru
          </button>
        </div>

        <div className="mt-auto border-t border-white/10 pt-4">
          <a className="text-blue-100/70 hover:text-white px-6 py-4 flex items-center gap-3 hover:bg-white/5 transition-all duration-300">
            <span className="material-symbols-outlined">settings</span>
            <span>Pengaturan</span>
          </a>
          <Link href="/" className="text-blue-100/70 hover:text-white px-6 py-4 flex items-center gap-3 hover:bg-white/5 transition-all duration-300">
            <span className="material-symbols-outlined">logout</span>
            <span>Keluar</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <main className="ml-0 md:ml-72 min-h-screen">
        {/* TopAppBar */}
        <header className="sticky top-0 w-full flex justify-between items-center px-8 h-16 z-40 bg-white shadow-sm border-b border-slate-200 font-['Public_Sans'] antialiased">
          <div className="flex items-center gap-4">
            <span className="text-lg font-bold text-[#1A365D] uppercase tracking-wider">Analisis Sentimen Inovasi</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                className="pl-10 pr-4 py-1.5 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-[#1A365D] w-64"
                placeholder="Cari analisis..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-4 text-slate-500">
              <button className="hover:bg-slate-50 p-2 rounded-full transition-colors relative">
                <Notifications className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
              </button>
              <div className="h-6 w-[1px] bg-slate-200"></div>
              <div className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 px-2 py-1 rounded-lg transition-colors">
                <div className="text-right hidden md:block">
                  <p className="text-xs font-bold text-[#1A365D]">Bpk. Hardian</p>
                  <p className="text-[10px] text-slate-500">Penilai Utama</p>
                </div>
                <img
                  alt="Foto Profil Penilai"
                  className="w-8 h-8 rounded-full border-2 border-[#1A365D]/20"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3CtXRBivySjVbYbc4tTvYUhVaW7DOLD0jmgmFDBwLLnpHUDlEuAsgaW_OKwuMnYEyGnZFdCCffoKoWk6GnK3hyrR7a5CLIbS2SlHWzW-5nMhD6t3zVvtWK91WOD3SsxXUeO7Vl7oK_04e4kf74SvEb9bXuEEvbaVWmtdzs_jVGtxYLx4iGlx7TgVSNC-GaQtMFJvIqTKPGRFkHdRX_2WEOmZkuVwWjkdcSLMFmxDT6_PHqFe0OqK8ZnW6SaWNujEyRPccerpJJXs"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 max-w-[1280px] mx-auto space-y-8">
          {/* Filters Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="font-h1 text-h3 text-primary">Dashboard Sentimen Publik</h1>
              <p className="text-on-surface-variant font-body-md">Data feedback masyarakat terhadap inovasi daerah 2024</p>
            </div>
            <div className="flex gap-3">
              <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200 flex items-center gap-2">
                <span className="material-symbols-outlined text-slate-400 text-sm">category</span>
                <select
                  className="border-none bg-transparent text-sm font-medium focus:ring-0 cursor-pointer"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <option value="all">Semua Kategori</option>
                  <option>Pelayanan Publik</option>
                  <option>Tata Kelola</option>
                  <option>Ekonomi Kreatif</option>
                </select>
              </div>
              <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200 flex items-center gap-2">
                <span className="material-symbols-outlined text-slate-400 text-sm">calendar_today</span>
                <select
                  className="border-none bg-transparent text-sm font-medium focus:ring-0 cursor-pointer"
                  value={timeFilter}
                  onChange={(e) => setTimeFilter(e.target.value)}
                >
                  <option value="6bulan">6 Bulan Terakhir</option>
                  <option value="3bulan">3 Bulan Terakhir</option>
                  <option value="1tahun">1 Tahun Terakhir</option>
                </select>
              </div>
              <button
                onClick={handleExportPDF}
                className="bg-primary text-white px-6 py-2 rounded-xl font-bold text-sm shadow-md hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export PDF
              </button>
            </div>
          </div>

          {/* Sentiment Overview Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Sentiment Card (Large) */}
            <div className="lg:col-span-2 bg-white rounded-xl p-8 shadow-sm border border-slate-100 flex flex-col justify-between relative overflow-hidden">
              <div className="z-10">
                <h3 className="text-on-surface-variant font-label-caps uppercase mb-6">Ringkasan Sentimen Global</h3>
                <div className="flex items-end gap-4 mb-8">
                  <span className="text-h1 text-h1 text-primary">78.4%</span>
                  <div className="mb-2 flex items-center text-green-600 font-bold text-sm bg-green-50 px-2 py-0.5 rounded-full">
                    <TrendingUp className="w-3 h-3" />
                    4.2%
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="w-20 text-xs font-bold text-slate-500">Positif</span>
                    <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: '78.4%' }}></div>
                    </div>
                    <span className="w-12 text-xs font-bold text-right">78.4%</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="w-20 text-xs font-bold text-slate-500">Netral</span>
                    <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-slate-300 rounded-full" style={{ width: '15.2%' }}></div>
                    </div>
                    <span className="w-12 text-xs font-bold text-right">15.2%</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="w-20 text-xs font-bold text-slate-500">Negatif</span>
                    <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-error rounded-full" style={{ width: '6.4%' }}></div>
                    </div>
                    <span className="w-12 text-xs font-bold text-right">6.4%</span>
                  </div>
                </div>
              </div>
              {/* Decorative Background Graphic */}
              <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
                <span className="material-symbols-outlined text-[200px]">forum</span>
              </div>
            </div>

            {/* Word Cloud Replacement / Top Keywords Bento */}
            <div className="lg:col-span-2 bg-white rounded-xl p-8 shadow-sm border border-slate-100">
              <h3 className="text-on-surface-variant font-label-caps uppercase mb-6">Top Keywords (Public Voice)</h3>
              <div className="flex flex-wrap gap-3 content-start h-full">
                {keywords.map((keyword, index) => (
                  <span
                    key={index}
                    className={`${keyword.color} rounded-full font-medium hover:scale-105 transition-transform cursor-default select-none`}
                    style={{
                      padding: keyword.text === 'Cepat' ? '12px 16px' : keyword.text === 'Inovatif' || keyword.text === 'Efektif' ? '12px 10px' : '20px 12px',
                      fontSize: keyword.text === 'Cepat' ? '18px' : keyword.text === 'Inovatif' || keyword.text === 'Efektif' ? '12px' : '14px'
                    }}
                  >
                    {keyword.text}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sentiment Trends Chart Section */}
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h3 className="text-on-surface-variant font-label-caps uppercase mb-1">Tren Sentimen Bulanan</h3>
                  <p className="text-xs text-slate-400">Fluktuasi persepsi 6 bulan terakhir</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-blue-600"></span>
                    <span className="text-xs font-bold text-slate-600">Positif</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-slate-300"></span>
                    <span className="text-xs font-bold text-slate-600">Netral</span>
                  </div>
                </div>
              </div>

              {/* Chart Placeholder Visualization */}
              <div className="relative h-64 w-full flex items-end justify-between px-4 pb-8 border-b border-slate-100">
                <div className="absolute inset-0 flex flex-col justify-between py-8">
                  <div className="border-t border-slate-100 w-full h-[1px]"></div>
                  <div className="border-t border-slate-100 w-full h-[1px]"></div>
                  <div className="border-t border-slate-100 w-full h-[1px]"></div>
                </div>

                {/* Bar representation */}
                <div className="flex flex-col items-center gap-2 z-10 w-full">
                  <div className="w-full flex justify-around items-end h-48">
                    {monthlyData.map((item, index) => (
                      <div key={index} className="group relative flex flex-col items-center">
                        <div
                          className="w-12 bg-blue-600 rounded-t-lg transition-all duration-500 hover:brightness-110"
                          style={{ height: `${item.value}%` }}
                        ></div>
                        <span className="mt-2 text-xs font-bold text-slate-500 uppercase">{item.month}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Top Innovations List */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="text-on-surface-variant font-label-caps uppercase">Inovasi dengan Sentimen Tertinggi</h3>
              <button className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                Lihat Semua <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="px-8 py-4 font-bold text-sm">NAMA INOVASI</th>
                    <th className="px-6 py-4 font-bold text-sm">KATEGORI</th>
                    <th className="px-6 py-4 font-bold text-sm text-center">TOTAL FEEDBACK</th>
                    <th className="px-6 py-4 font-bold text-sm">SKOR SENTIMEN</th>
                    <th className="px-6 py-4 font-bold text-sm">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {innovations.map((innovation, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg ${innovation.iconColor} flex items-center justify-center`}>
                            <span className="material-symbols-outlined">{innovation.icon}</span>
                          </div>
                          <div>
                            <p className="font-bold text-sm text-[#1A365D]">{innovation.name}</p>
                            <p className="text-xs text-slate-400">{innovation.institution}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded">{innovation.category}</span>
                      </td>
                      <td className="px-6 py-5 text-center text-sm font-bold text-slate-700">{innovation.totalFeedback}</td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 w-24 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${innovation.sentimentBar >= 80 ? 'bg-green-500' : innovation.sentimentBar >= 70 ? 'bg-blue-500' : 'bg-slate-400'}`}
                              style={{ width: `${innovation.sentimentBar}%` }}
                            ></div>
                          </div>
                          <span className={`text-xs font-black ${innovation.sentimentBar >= 80 ? 'text-green-600' : innovation.sentimentBar >= 70 ? 'text-blue-600' : 'text-slate-600'}`}>
                            {innovation.sentimentScore}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`px-3 py-1 ${innovation.statusColor} rounded-full text-[10px] font-bold uppercase tracking-wider`}>
                          {innovation.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="p-8 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-400">© 2024 Pemerintah Kabupaten Bulukumba - Portal Inovasi Terpadu</p>
        </footer>
      </main>
    </div>
  )
}

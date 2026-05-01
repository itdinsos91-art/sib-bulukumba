'use client'

import React from 'react'
import Link from 'next/link'
import { FileDownload, Printer, FormatListNumbered, FilterList } from 'lucide-react'

// Mock data for innovations
const innovations = [
  {
    rank: 1,
    name: 'Sistem Antrean Puskesmas Digital',
    year: 'Tahun Inovasi: 2023',
    category: 'Pelayanan Publik',
    institution: 'Dinas Kesehatan',
    score: 96.4,
    status: 'Unggul',
    statusColor: 'bg-green-100 text-green-700'
  },
  {
    rank: 2,
    name: 'E-Pasar Desa Bulukumba',
    year: 'Tahun Inovasi: 2024',
    category: 'Ekonomi Masyarakat',
    institution: 'DPMD',
    score: 92.1,
    status: 'Unggul',
    statusColor: 'bg-green-100 text-green-700'
  },
  {
    rank: 3,
    name: 'Dashboard Pantau Banjir Real-Time',
    year: 'Tahun Inovasi: 2024',
    category: 'Lingkungan Hidup',
    institution: 'BPBD',
    score: 88.7,
    status: 'Sangat Baik',
    statusColor: 'bg-blue-100 text-blue-700'
  },
  {
    rank: 4,
    name: 'Aplikasi Literasi Sekolah Menengah',
    year: 'Tahun Inovasi: 2023',
    category: 'Pendidikan',
    institution: 'Dinas Pendidikan',
    score: 85.3,
    status: 'Sangat Baik',
    statusColor: 'bg-blue-100 text-blue-700'
  }
]

export default function EvaluatorReportsPage() {
  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* SideNavBar */}
      <aside className="no-print hidden md:flex h-screen w-64 fixed left-0 top-0 z-50 bg-[#1A365D] border-r border-white/10 shadow-xl flex flex-col py-6">
        <div className="px-6 mb-8">
          <h1 className="text-lg font-bold text-white">Evaluator Hub</h1>
          <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Digital Governance</p>
        </div>

        <nav className="flex-1 space-y-1">
          <Link href="/evaluator-dashboard" className="text-slate-300 hover:bg-white/5 px-6 py-3 flex items-center gap-3 transition-colors">
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </Link>
          <Link href="/evaluator-dashboard/queue" className="text-slate-300 hover:bg-white/5 px-6 py-3 flex items-center gap-3 transition-colors">
            <span className="material-symbols-outlined">assignment_turned_in</span>
            Tugas Penilaian
          </Link>
          <Link href="/evaluator-dashboard/reports" className="bg-white/10 text-white border-l-4 border-[#D4AF37] px-6 py-3 flex items-center gap-3">
            <span className="material-symbols-outlined">history_edu</span>
            Riwayat Skor
          </Link>
          <Link href="/evaluator-dashboard/sentiment" className="text-slate-300 hover:bg-white/5 px-6 py-3 flex items-center gap-3 transition-colors">
            <span className="material-symbols-outlined">psychology</span>
            Analisis Sentimen
          </Link>
        </nav>

        <div className="px-4 mt-auto">
          <button className="w-full bg-white/10 hover:bg-white/20 text-white text-xs py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
            <span className="material-symbols-outlined text-sm">menu_book</span>
            Buka Panduan Penilaian
          </button>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10">
          <a className="text-slate-300 hover:bg-white/5 px-6 py-2 flex items-center gap-3 transition-colors">
            <span className="material-symbols-outlined">help_outline</span>
            Bantuan
          </a>
          <Link href="/" className="text-slate-300 hover:bg-white/5 px-6 py-2 flex items-center gap-3 transition-colors">
            <span className="material-symbols-outlined">logout</span>
            Keluar
          </Link>
        </div>
      </aside>

      {/* Main Canvas */}
      <main className="ml-0 md:ml-64 min-h-screen">
        {/* TopAppBar */}
        <header className="no-print sticky top-0 w-full flex justify-between items-center px-6 py-3 h-16 bg-white border-b border-slate-200 shadow-sm z-40">
          <div className="flex items-center gap-4">
            <span className="text-xl font-extrabold tracking-tight text-[#1A365D]">Portal Inovasi Bulukumba</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <button className="p-2 text-slate-500 hover:text-[#1A365D] hover:bg-slate-50 rounded-full transition-all active:scale-95 duration-150">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <button className="p-2 text-slate-500 hover:text-[#1A365D] hover:bg-slate-50 rounded-full transition-all active:scale-95 duration-150">
                <span className="material-symbols-outlined">help</span>
              </button>
              <button className="p-2 text-slate-500 hover:text-[#1A365D] hover:bg-slate-50 rounded-full transition-all active:scale-95 duration-150">
                <span className="material-symbols-outlined">apps</span>
              </button>
            </div>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-primary">Dr. Andi Wijaya</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">Evaluator Utama</p>
              </div>
              <img
                alt="Evaluator Profile Picture"
                className="h-10 w-10 rounded-full border-2 border-slate-100 object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwddA_1ajcsU2RtfdaCyInkPFIhyeZp9KsNZn4eEYOADvflWI1n6PJtPCCfpX7WE5yoKg6JEoHioBSNeNWwIeFpStMkBo8CQ53O1lm3nU1Wc0I5yTgug3T96JFMpdmmMr0b1djS7fUqAaWCXmevHM8mUkcFfxNdXKyCs2xPEtL98WRR4tqOYUyaozwtLOJ-z_4LzCkT-HSjS0xHSDEc_Qo2CsYTwRXf9k9Z8hw2AE7F_co0xfvoX13x0SFGcuLCtGdviaJfQMVMqM"
              />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 max-w-[1280px] mx-auto">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <nav className="flex text-xs font-label-caps text-outline mb-2 uppercase tracking-widest">
                <span>Laporan</span>
                <span className="mx-2">/</span>
                <span className="text-primary font-bold">Hasil Penilaian Akhir</span>
              </nav>
              <h2 className="font-h2 text-h2 text-primary">Rekapitulasi Hasil Penilaian</h2>
              <p className="font-body-md text-on-surface-variant mt-1">
                Laporan komprehensif efektivitas inovasi daerah periode 2023/2024.
              </p>
            </div>
            <div className="no-print flex gap-3">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-outline-variant text-primary font-semibold rounded-lg hover:bg-surface-container-low transition-all shadow-sm active:scale-95">
                <FileDownload className="w-4 h-4" />
                Export Excel
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white font-semibold rounded-lg hover:shadow-lg transition-all active:scale-95"
              >
                <Printer className="w-4 h-4" />
                Cetak PDF
              </button>
            </div>
          </div>

          {/* Bento Grid Stats & AI Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* AI Analytics Card */}
            <div className="lg:col-span-2 bg-white rounded-xl border-t-4 border-tertiary shadow-sm p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                <span className="material-symbols-outlined text-9xl">psychology</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-tertiary-fixed p-2 rounded-lg">
                  <span className="material-symbols-outlined text-tertiary">auto_awesome</span>
                </div>
                <h3 className="font-h3 text-h3 text-primary">AI Insight: Ringkasan Strategis</h3>
              </div>
              <div className="relative z-10">
                <p className="font-body-lg text-on-surface mb-4 leading-relaxed">
                  Berdasarkan data penilaian Anda, tahun ini menunjukkan tren signifikan pada{' '}
                  <span className="font-bold text-secondary">Sektor Digitalisasi Pelayanan Publik</span>{' '}
                  dengan peningkatan kualitas rata-rata sebesar 14% dibanding tahun sebelumnya. Inovasi berbasis data memiliki tingkat skalabilitas yang jauh lebih tinggi, sementara sektor pemberdayaan ekonomi mulai menunjukkan integrasi teknologi yang lebih matang.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/50">
                    <span className="block text-xs font-label-caps text-outline mb-1 uppercase">Top Performer Sektor</span>
                    <span className="font-bold text-primary">Transformasi Digital</span>
                  </div>
                  <div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/50">
                    <span className="block text-xs font-label-caps text-outline mb-1 uppercase">Saran AI</span>
                    <span className="font-bold text-primary">Fokus pada Replikasi</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary Scores */}
            <div className="space-y-6">
              <div className="bg-primary text-white p-6 rounded-xl shadow-lg flex flex-col justify-between h-full">
                <div>
                  <span className="text-white/60 text-xs font-label-caps uppercase tracking-widest">Total Inovasi Dinilai</span>
                  <div className="text-4xl font-extrabold mt-1">42</div>
                </div>
                <div className="mt-4 border-t border-white/10 pt-4 flex justify-between items-end">
                  <div>
                    <span className="text-white/60 text-[10px] uppercase">Rata-rata Skor</span>
                    <div className="text-xl font-bold">84.5</div>
                  </div>
                  <div className="text-right">
                    <span className="material-symbols-outlined text-tertiary-fixed text-3xl">military_tech</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ranking Table Section */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-h3 text-primary flex items-center gap-2">
                <FormatListNumbered className="w-5 h-5" />
                Peringkat Inovasi Tertinggi
              </h3>
              <div className="no-print flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-sm text-slate-600">
                <FilterList className="w-4 h-4" />
                Urutkan: Skor Tertinggi
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-primary font-bold text-xs uppercase tracking-wider">
                    <th className="px-6 py-4">Rank</th>
                    <th className="px-6 py-4">Nama Inovasi</th>
                    <th className="px-6 py-4">Kategori</th>
                    <th className="px-6 py-4">Instansi</th>
                    <th className="px-6 py-4 text-center">Skor Akhir</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {innovations.map((innovation) => (
                    <tr key={innovation.rank} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-5">
                        {innovation.rank === 1 ? (
                          <div className="w-8 h-8 rounded-full bg-tertiary-fixed text-tertiary font-extrabold flex items-center justify-center">
                            {innovation.rank}
                          </div>
                        ) : (
                          <span className="text-center font-bold text-slate-400">{innovation.rank}</span>
                        )}
                      </td>
                      <td className="px-6 py-5">
                        <span className="font-bold text-primary block">{innovation.name}</span>
                        <span className="text-xs text-outline italic">{innovation.year}</span>
                      </td>
                      <td className="px-6 py-5 text-sm">{innovation.category}</td>
                      <td className="px-6 py-5 text-sm">{innovation.institution}</td>
                      <td className="px-6 py-5 text-center">
                        <span className="font-data-mono font-bold text-lg text-secondary">{innovation.score}</span>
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
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 text-center">
              <button className="text-primary font-bold text-sm hover:underline no-print">
                Tampilkan Semua 42 Inovasi
              </button>
            </div>
          </div>

          {/* Footer for Print */}
          <div className="print-only hidden mt-12 print:block">
            <div className="grid grid-cols-2 gap-24">
              <div className="text-center">
                <p className="text-sm mb-16">Kepala Dinas Komunikasi & Informatika</p>
                <p className="font-bold underline">H. Daud Kahal, S.Sos, M.Si</p>
                <p className="text-xs">NIP. 19680312 198803 1 008</p>
              </div>
              <div className="text-center">
                <p className="text-sm mb-16">
                  Bulukumba, 24 Mei 2024
                  <br />
                  Ketua Tim Penilai
                </p>
                <p className="font-bold underline">Dr. Andi Wijaya</p>
                <p className="text-xs">NIP. 19750505 200003 1 001</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Navigation Shell */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-slate-200 flex justify-around items-center h-16 px-4 no-print z-50">
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px] font-medium">Beranda</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-[#1A365D]">
          <span className="material-symbols-outlined">assignment_turned_in</span>
          <span className="text-[10px] font-bold">Laporan</span>
        </button>
        <div className="bg-primary text-white p-3 rounded-full -mt-10 shadow-lg border-4 border-white">
          <span className="material-symbols-outlined">add</span>
        </div>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">history_edu</span>
          <span className="text-[10px] font-medium">Skor</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-medium">Profil</span>
        </button>
      </nav>
    </div>
  )
}

'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeft, Save, Send, Download, ZoomIn, Fullscreen, MenuBook } from 'lucide-react'

// Mock proposal data
const proposalData = {
  id: 'BLK-2024-0892',
  title: 'Pinisi Digital: Integrasi Layanan Publik Satu Pintu Berbasis AI',
  quote: '"Membangun kedaulatan data dan efisiensi birokrasi melalui platform terpadu untuk masyarakat Bulukumba."',
  category: 'TATA KELOLA PEMERINTAHAN',
  innovator: 'Dinas Komunikasi & Informatika',
  date: '12 Oktober 2023',
  status: 'TERVERIFIKASI'
}

const criteria = [
  {
    id: 1,
    title: '1. Kemudahan Replikasi & Keberlanjutan',
    maxScore: 100,
    aiSuggestion: 88,
    rationale: 'Dokumen teknis sangat mendalam. Struktur API modular memudahkan daerah lain di Bulukumba untuk mengadopsi modul serupa tanpa perubahan infrastruktur mayor.',
    userScore: 85
  },
  {
    id: 2,
    title: '2. Efisiensi Biaya & Dampak Ekonomi',
    maxScore: 100,
    aiSuggestion: 94,
    rationale: 'Prediksi penghematan APBD mencapai 30% dari efisiensi server terpusat.',
    userScore: null
  },
  {
    id: 3,
    title: '3. Kualitas Partisipasi Masyarakat',
    maxScore: 100,
    aiSuggestion: 75,
    rationale: 'Kurangnya data pendukung terkait kuesioner awal publik. Rekomendasi: minta verifikasi data partisipasi warga.',
    userScore: null
  }
]

export default function InnovationDetailPage() {
  const params = useParams()
  const [scores, setScores] = useState<{ [key: number]: number }>({ 1: 85 })
  const [notes, setNotes] = useState('')

  const calculateTotalScore = () => {
    const scoredItems = Object.entries(scores).filter(([_, value]) => value !== undefined && value !== null)
    if (scoredItems.length === 0) return 0

    const sum = scoredItems.reduce((acc, [_, value]) => acc + (value as number), 0)
    return parseFloat((sum / scoredItems.length).toFixed(1))
  }

  const totalScore = calculateTotalScore()

  const handleScoreChange = (id: number, value: string) => {
    const numValue = value ? parseInt(value) : 0
    setScores(prev => ({
      ...prev,
      [id]: numValue > 100 ? 100 : numValue
    }))
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* TopAppBar */}
      <header className="sticky top-0 w-full flex justify-between items-center px-6 py-3 h-16 bg-white border-b border-slate-200 shadow-sm z-40 font-['Public_Sans'] antialiased">
        <div className="flex items-center gap-4">
          <span className="text-xl font-extrabold tracking-tight text-[#1A365D]">Portal Inovasi Bulukumba</span>
          <div className="h-6 w-px bg-slate-200 mx-2"></div>
          <nav className="hidden md:flex gap-6">
            <Link href="/evaluator-dashboard" className="text-slate-500 font-medium hover:text-[#1A365D] hover:bg-slate-50 transition-all active:scale-95 duration-150">
              Dashboard
            </Link>
            <Link href="/evaluator-dashboard/queue" className="text-[#1A365D] font-semibold border-b-2 border-[#D4AF37] hover:text-[#1A365D] hover:bg-slate-50 transition-all active:scale-95 duration-150">
              Tugas Penilaian
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-slate-500 cursor-pointer hover:bg-slate-50 p-1 rounded transition-colors">
              notifications
            </span>
            <span className="material-symbols-outlined text-slate-500 cursor-pointer hover:bg-slate-50 p-1 rounded transition-colors">
              help
            </span>
            <span className="material-symbols-outlined text-slate-500 cursor-pointer hover:bg-slate-50 p-1 rounded transition-colors">
              apps
            </span>
          </div>
          <img
            alt="Evaluator Profile Picture"
            className="h-9 w-9 rounded-full object-cover border-2 border-primary-container"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6tS5Xdxeok0ldqcK7jTY5ihcx22zYhRQIh5U5YfnLqhNk583DSaimINQqzzqaPmluiFgRan0NS6FICE7BhtM3D2lR0_kP2AUirWFLF8vyDvX_ZuKVpjo7mHoqaxD_WMzrtXe8EjfzAWEIDGpT6zyEt_bSY1JFfAv8hkrAKk-oYK2fV7g1oR_6pBJLgnNqbK1BFH5zQKOpkVCTq20OiF-jxWkKU21UuUFEhckI4K9I5tS1IicS0khvVMyrvfGfk4F2ghOduxVSvtE"
          />
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Left Side: Proposal Details (60%) */}
        <section className="w-full md:w-3/5 overflow-y-auto bg-surface p-4 md:p-6 scrollbar-hide">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-label-caps text-on-surface-variant mb-4">
              <Link href="/evaluator-dashboard/queue" className="hover:text-primary transition-colors">
                DAFTAR PENILAIAN
              </Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="text-primary font-bold">DETAIL PROPOSAL</span>
            </nav>

            {/* Proposal Header Card */}
            <div className="bg-surface-container-lowest rounded-xl shadow-sm p-4 md:p-6 border-t-2 border-tertiary-container">
              <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-2">
                <span className="px-3 py-1 bg-primary-container text-on-primary-container text-xs font-bold rounded-full inline-block">
                  KATEGORI: {proposalData.category}
                </span>
                <div className="text-right">
                  <p className="text-xs text-on-surface-variant font-medium">ID INOVASI</p>
                  <p className="font-data-mono text-primary">{proposalData.id}</p>
                </div>
              </div>
              <h1 className="font-h2 text-h2 text-primary mb-2">{proposalData.title}</h1>
              <p className="text-body-lg text-on-surface-variant leading-relaxed italic mb-6">{proposalData.quote}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-md border-t border-surface-variant pt-md">
                <div>
                  <p className="text-xs text-on-surface-variant font-medium">INOVATOR</p>
                  <p className="font-bold text-on-surface">{proposalData.innovator}</p>
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant font-medium">TANGGAL PENGAJUAN</p>
                  <p className="font-bold text-on-surface">{proposalData.date}</p>
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant font-medium">STATUS DOKUMEN</p>
                  <span className="flex items-center gap-1 text-green-600 font-bold">
                    <span className="material-symbols-outlined text-[18px]">verified</span>
                    {proposalData.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Latar Belakang Section */}
            <div className="bg-surface-container-lowest rounded-xl shadow-sm p-4 md:p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">description</span>
                <h3 className="font-h3 text-h3 text-primary">Latar Belakang & Deskripsi</h3>
              </div>
              <div className="space-y-4 text-on-surface leading-loose">
                <p>
                  Kabupaten Bulukumba saat ini menghadapi tantangan fragmentasi layanan digital di berbagai OPD. Masyarakat harus mengunduh lebih dari 15 aplikasi berbeda untuk mengurus administrasi kependudukan, perizinan, hingga laporan kesehatan. Hal ini menciptakan inefisiensi dan beban kognitif bagi warga.
                </p>
                <p>
                  Inovasi &quot;Pinisi Digital&quot; hadir untuk mengonsolidasikan seluruh layanan tersebut ke dalam satu ekosistem berbasis cloud dengan asisten virtual bertenaga AI. Sistem ini tidak hanya mempermudah akses, tetapi juga mengotomatisasi pemrosesan data di tingkat backend, mengurangi waktu tunggu layanan dari 3 hari menjadi hanya 24 jam.
                </p>
              </div>
            </div>

            {/* Document Viewer Placeholder */}
            <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
              <div className="bg-primary px-4 md:px-md py-2 md:py-sm flex justify-between items-center text-white">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined">picture_as_pdf</span>
                  <span className="font-medium text-sm md:text-base">Dokumen_Teknis_Final_V2.pdf</span>
                </div>
                <div className="flex items-center gap-2 md:gap-4">
                  <button className="hover:bg-white/10 p-1 rounded transition-colors">
                    <ZoomIn className="w-5 h-5" />
                  </button>
                  <button className="hover:bg-white/10 p-1 rounded transition-colors">
                    <Download className="w-5 h-5" />
                  </button>
                  <button className="hover:bg-white/10 p-1 rounded transition-colors">
                    <Fullscreen className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="aspect-[4/5] bg-surface-dim relative group">
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
                  <img
                    alt="PDF Document Preview"
                    className="w-4/5 h-4/5 object-cover rounded shadow-2xl opacity-80"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoEydkU12ACbzAxLRxQIEgvoQY0rH_VD_glF47k1EOftjrbe6y11NK6pyWh33_CZRwTyT5uPuxIIVmeY11KsZBUYJgAcbC33CK3qgSUeYXuVbaw0XNPjbwlqmPBPXSmHFplLZxl4Iwa__4N9ZyhuXjfsf5ZG1wQ7-7AR0XV3zRjWEpFim7HyUBy0RStUzzNe6OrsAIqb_xaxDoVaGjlR-BRjRPgQuvHN-NayVK0NyppaoY68a1YbtUe46Rjp-SvQQ159WWd0EIEbA"
                  />
                  <button className="bg-white/90 backdrop-blur-sm px-4 md:px-6 py-3 rounded-full shadow-lg border border-primary/20 flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform">
                    <MenuBook className="w-5 h-5 text-primary" />
                    <span className="font-bold text-primary">Klik untuk Membaca Seluruh Dokumen</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Side: Assessment Panel (40%) */}
        <aside className="hidden md:block w-2/5 border-l border-surface-variant bg-surface-container-low flex flex-col">
          {/* AI Analysis Tabs */}
          <div className="p-4 md:p-md space-y-4 md:space-y-md flex-1 overflow-y-auto scrollbar-hide">
            {/* Section 1: AI Sentiment & Integrity */}
            <div className="bg-white rounded-xl shadow-sm p-4 border border-outline-variant">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: 'FILL 1' }}>
                      psychology
                    </span>
                  </div>
                  <h4 className="font-bold text-on-surface">AI Sentiment & Integrity</h4>
                </div>
                <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded">
                  ONLINE
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <p className="text-[10px] text-on-surface-variant font-bold mb-1">SENTIMEN PROPOSAL</p>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-500">sentiment_very_satisfied</span>
                    <span className="text-sm font-bold text-green-700">92% Positif</span>
                  </div>
                  <p className="text-[10px] mt-1 text-on-surface-variant italic">Optimis & berorientasi solusi</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <p className="text-[10px] text-on-surface-variant font-bold mb-1">PLAGIARISME / KEMIRIPAN</p>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-blue-500">target</span>
                    <span className="text-sm font-bold text-on-surface">4.2% Rendah</span>
                  </div>
                  <p className="text-[10px] mt-1 text-on-surface-variant italic">Otentik & Inovasi Baru</p>
                </div>
              </div>
            </div>

            {/* Section 2: AI Scoring Suggestions (IGA Criteria) */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: 'FILL 1' }}>
                  stars
                </span>
                <h4 className="font-bold text-on-surface">Penilaian Kriteria IGA</h4>
              </div>

              {/* Criteria Items */}
              {criteria.map((criterion) => (
                <div key={criterion.id} className="bg-white rounded-xl shadow-sm border border-outline-variant overflow-hidden">
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="text-sm font-bold text-primary w-2/3 leading-tight">{criterion.title}</h5>
                      <div className="flex flex-col items-end">
                        <input
                          className="w-16 h-10 text-center font-bold text-lg rounded-lg border-outline-variant focus:border-secondary focus:ring-secondary transition-all"
                          type="number"
                          min="0"
                          max="100"
                          value={scores[criterion.id] || ''}
                          onChange={(e) => handleScoreChange(criterion.id, e.target.value)}
                          placeholder="..."
                        />
                        <span className="text-[10px] text-on-surface-variant mt-1">Skor Maks: {criterion.maxScore}</span>
                      </div>
                    </div>
                    {/* AI Rationale Box */}
                    <div className={`mt-4 bg-tertiary-container/10 border-l-4 border-tertiary p-3 rounded-r-lg ${scores[criterion.id] ? 'opacity-100' : 'opacity-60'}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="material-symbols-outlined text-[16px] text-tertiary">auto_awesome</span>
                        <p className="text-[10px] font-extrabold text-tertiary tracking-wider uppercase">
                          AI SUGGESTION: {criterion.aiSuggestion}/100
                        </p>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        {criterion.rationale}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Catatan Evaluator */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-on-surface">Catatan Evaluator (Opsional)</label>
                <textarea
                  className="w-full rounded-xl border-outline-variant bg-white p-3 text-sm focus:border-primary focus:ring-primary transition-all"
                  placeholder="Tuliskan masukan untuk inovator di sini..."
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                ></textarea>
              </div>
            </div>
          </div>

          {/* Sticky Footer Action */}
          <div className="p-4 md:p-md bg-white border-t border-surface-variant shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-on-surface-variant font-medium">TOTAL SKOR RATA-RATA</p>
              <p className="text-2xl font-extrabold text-primary">
                {totalScore}
                <span className="text-sm text-on-surface-variant">/100</span>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button className="px-4 md:px-6 py-3 rounded-xl border border-primary text-primary font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2 text-sm">
                <Save className="w-5 h-5" />
                Simpan Draft
              </button>
              <button className="px-4 md:px-6 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary-container shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 text-sm">
                <Send className="w-5 h-5" />
                Review & Kirim Nilai
              </button>
            </div>
          </div>
        </aside>
      </main>

      {/* Floating Navigation Bar (Mobile only) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.1)] flex justify-around items-center h-16 z-50">
        <div className="flex flex-col items-center gap-1 text-[#D4AF37]">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: 'FILL 1' }}>
            description
          </span>
          <span className="text-[10px] font-bold">Proposal</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">rate_review</span>
          <span className="text-[10px] font-bold">Nilai</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">psychology</span>
          <span className="text-[10px] font-bold">AI</span>
        </div>
      </div>
    </div>
  )
}

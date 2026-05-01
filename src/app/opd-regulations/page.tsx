'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Search,
  Download,
  Eye,
  Phone,
  Mail,
  ChevronRight,
  Sparkles,
  Book,
  CheckCircle,
  Folder,
  FileText,
  MenuBook,
  ChevronDown,
  Send,
  X,
  HelpCircle,
  PhoneCall,
  MessageSquare,
  Video,
  Settings,
  Logout,
  Building,
  Dashboard,
  Insights,
  ClipboardList,
  LibraryBooks,
  Bell,
  QuestionMarkCircle
} from 'lucide-react'

const regulations = [
  {
    id: 1,
    title: 'PERBUP No. 12 Tahun 2023',
    description: 'Pedoman Pelaksanaan Inovasi Daerah Kabupaten Bulukumba',
    type: 'perbup',
    aiSummary: 'Menetapkan kriteria 17 indikator kematangan inovasi, kewajiban pelaporan berkala bagi OPD, dan mekanisme pemberian penghargaan (Innovation Award) tingkat kabupaten.'
  },
  {
    id: 2,
    title: 'PERDA No. 5 Tahun 2021',
    description: 'Sistem Pemerintahan Berbasis Elektronik (SPBE)',
    type: 'perda',
    aiSummary: 'Dasar hukum integrasi data antar OPD, standar keamanan siber untuk aplikasi inovasi publik, dan kewajiban interoperabilitas sistem informasi daerah.'
  }
]

const quickQuestions = [
  '"Bagaimana indikator penilaian IGA?"',
  '"Berapa lama tahap uji coba inovasi?"',
  '"Definisi inovasi daerah menurut PERDA"'
]

const faqs = [
  {
    question: 'Bagaimana kriteria inovasi yang dapat diajukan ke SIB?',
    answer: 'Inovasi harus memiliki nilai kebaruan, memberikan manfaat bagi masyarakat atau peningkatan kinerja organisasi, dapat direplikasi, dan telah diuji coba minimal 1 tahun.'
  },
  {
    question: 'Kapan batas akhir pengisian Logbook Mingguan?',
    answer: 'Logbook mingguan wajib diisi setiap hari Jumat paling lambat pukul 16.00 WITA untuk memantau progres mingguan inovasi OPD Anda.'
  },
  {
    question: 'Apakah inovasi yang belum berjalan bisa didaftarkan?',
    answer: 'Bisa didaftarkan sebagai "Inisiatif", namun untuk penilaian IGA, inovasi tersebut minimal harus dalam tahap "Uji Coba" atau "Penerapan".'
  }
]

export default function OpdRegulationsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-slate-50">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-center px-6 h-16 bg-white border-b border-slate-200 shadow-sm z-40">
        <div className="flex items-center gap-4">
          <span className="text-lg font-extrabold tracking-tight text-primary uppercase">
            Sistem Inovasi Bulukumba
          </span>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-full border border-slate-200">
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input 
              className="bg-transparent border-none focus:ring-0 text-sm w-64 outline-none"
              placeholder="Cari regulasi..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-50 transition-colors rounded-full relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-50 transition-colors rounded-full">
              <HelpCircle className="w-5 h-5" />
            </button>
            <Link href="/opd-catalog/new-innovation" className="px-4 py-2 bg-primary text-white rounded-lg font-semibold text-sm hover:opacity-90 transition-all">
              Ajukan Inovasi
            </Link>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-primary">BAPPEDA</p>
                <p className="text-[10px] text-slate-500">Admin Utama</p>
              </div>
              <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-primary/20 bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold text-xs">DK</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 h-full flex flex-col pt-16 z-30 bg-white border-r border-slate-200 w-64">
        <div className="p-6 flex items-center gap-4 border-b border-slate-100 mb-4">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Building className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-bold text-primary leading-tight">OPD Bulukumba</h4>
            <p className="text-xs text-slate-500">Administrator SIB</p>
          </div>
        </div>
        <nav className="flex-1 px-2 space-y-1">
          <Link href="/dashboard" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:text-primary transition-all duration-200 ease-in-out">
            <Dashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>
          <Link href="/opd-catalog" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:text-primary transition-all duration-200 ease-in-out">
            <Folder className="w-5 h-5" />
            <span>Katalog Inovasi</span>
          </Link>
          <Link href="/opd-monitoring" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:text-primary transition-all duration-200 ease-in-out">
            <Insights className="w-5 h-5" />
            <span>Monitoring Aktif</span>
          </Link>
          <Link href="/opd-monitoring" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:text-primary transition-all duration-200 ease-in-out">
            <ClipboardList className="w-5 h-5" />
            <span>Logbook Mingguan</span>
          </Link>
          <Link href="/opd-regulations" className="bg-slate-100 text-primary border-l-4 border-amber-500 flex items-center gap-3 px-4 py-3 transition-all duration-200 ease-in-out">
            <LibraryBooks className="w-5 h-5 fill-current" />
            <span className="font-semibold">Pusat Regulasi</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-100 space-y-1">
          <a className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-all">
            <Settings className="w-5 h-5" />
            <span>Pengaturan</span>
          </a>
          <a className="text-red-600 flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-all">
            <Logout className="w-5 h-5" />
            <span>Keluar</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 pt-20 min-h-screen">
        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          {/* Page Header Section */}
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold text-primary mb-2">Pusat Regulasi & Panduan</h1>
              <p className="text-lg text-slate-500 max-w-2xl">
                Akses semua dokumen hukum, peraturan bupati, dan pedoman teknis untuk mendukung ekosistem inovasi di lingkungan Pemerintah Kabupaten Bulukumba.
              </p>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
              <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">AI Assistant Online</span>
            </div>
          </div>

          {/* AI Knowledge Assistant Section */}
          <div className="mb-12">
            <div className="bg-white rounded-2xl p-6 shadow-sm border-l-4 border-l-blue-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-primary">Asisten AI Pusat Regulasi</h3>
                  <p className="text-xs text-slate-500 italic">Bertanya apa saja mengenai PERDA dan PERBUP Inovasi</p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="relative">
                  <input 
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-base shadow-inner bg-slate-50 outline-none"
                    placeholder="Contoh: Apa saja syarat pengajuan inovasi digital?"
                    type="text"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-6 py-2 rounded-lg font-bold text-sm hover:opacity-90 transition-all">
                    Tanya AI
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {quickQuestions.map((question, index) => (
                    <button key={index} className="text-xs text-left p-3 rounded-lg border border-dashed border-slate-200 hover:bg-slate-50 transition-colors text-slate-600">
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bento Grid Layout for Resources */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
            {/* Main Documents Section */}
            <div className="col-span-12 lg:col-span-8 space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <FileText className="w-6 h-6 text-amber-600" />
                    <h2 className="text-xl font-semibold text-primary">Regulasi Utama</h2>
                  </div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Update Terakhir: Jan 2024</span>
                </div>
                <div className="space-y-4">
                  {regulations.map((reg) => (
                    <div key={reg.id} className="group flex flex-col p-4 bg-slate-50 rounded-lg border border-transparent hover:border-blue-200 hover:shadow-md transition-all">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-red-50 rounded flex items-center justify-center">
                            <FileText className="w-6 h-6 text-red-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-primary">{reg.title}</h4>
                            <p className="text-xs text-slate-500">{reg.description}</p>
                          </div>
                        </div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 text-primary hover:bg-blue-50 rounded">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-primary hover:bg-blue-50 rounded">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-4 p-3 bg-blue-50/50 rounded-lg border border-blue-100/50 flex items-start gap-3">
                        <Sparkles className="w-4 h-4 text-blue-600 mt-0.5" />
                        <div className="text-sm leading-relaxed text-slate-600 italic">
                          <strong className="text-blue-600 font-bold">Ringkasan AI:</strong> {reg.aiSummary}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Content */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              {/* Help Center Card */}
              <div className="bg-primary p-6 rounded-xl shadow-lg text-white">
                <h3 className="text-xl font-semibold mb-4">Pusat Bantuan</h3>
                <p className="text-sm text-blue-200 mb-6">
                  Butuh bantuan teknis atau konsultasi regulasi inovasi? Hubungi tim admin BAPPEDA.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-blue-800/30 p-3 rounded-lg border border-blue-400">
                    <PhoneCall className="w-5 h-5" />
                    <div>
                      <p className="text-xs opacity-70">Hotline Teknis</p>
                      <p className="font-bold">(0413) 21000</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-blue-800/30 p-3 rounded-lg border border-blue-400">
                    <Mail className="w-5 h-5" />
                    <div>
                      <p className="text-xs opacity-70">Email Support</p>
                      <p className="font-bold">inovasi@bulukumbakab.go.id</p>
                    </div>
                  </div>
                </div>
                <button className="w-full mt-6 py-3 bg-amber-400 text-blue-900 font-bold rounded-lg hover:bg-amber-300 transition-colors">
                  Kirim Tiket Bantuan
                </button>
              </div>

              {/* Statistics Card */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h4 className="font-bold text-primary mb-4">Ringkasan Dokumen</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-500">Total Regulasi</span>
                      <span className="font-bold text-primary">24 File</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-500">Panduan Teknis</span>
                      <span className="font-bold text-primary">12 File</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Guidelines Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all">
              <Book className="w-6 h-6 text-blue-600 mb-2" />
              <h4 className="text-lg font-semibold text-primary mb-2">Panduan Teknis SIB</h4>
              <p className="text-sm text-slate-500 mb-4">
                Tutorial lengkap penggunaan dashboard, input data inovasi, dan pelaporan mingguan.
              </p>
              <button className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:underline">
                Unduh Panduan <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all">
              <CheckCircle className="w-6 h-6 text-blue-600 mb-2" />
              <h4 className="text-lg font-semibold text-primary mb-2">Kriteria Penilaian</h4>
              <p className="text-sm text-slate-500 mb-4">
                Indikator penilaian kematangan inovasi untuk Innovative Government Award (IGA).
              </p>
              <button className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:underline">
                Lihat Kriteria <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* FAQ Section */}
          <section className="max-w-5xl mx-auto mb-10">
            <div className="text-center mb-6">
              <span className="text-xs font-bold text-blue-600 uppercase mb-2 block tracking-wider">Pertanyaan Umum</span>
              <h2 className="text-3xl font-bold text-primary">FAQ Pengajuan Inovasi</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <button 
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-bold text-primary">{faq.question}</span>
                    <ChevronDown 
                      className={`transition-transform ${expandedFaq === index ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 pb-5 text-sm text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="relative rounded-2xl overflow-hidden bg-blue-800 p-10 text-center">
            <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-blue-600 to-blue-900"></div>
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-white mb-4">Masih memiliki pertanyaan terkait regulasi?</h2>
              <p className="text-blue-200 mb-8 max-w-2xl mx-auto text-lg">
                Tim BAPPEDA siap membantu memberikan asistensi regulasi dan teknis penginputan inovasi setiap jam kerja.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="px-8 py-4 bg-amber-400 text-blue-900 font-bold rounded-xl hover:scale-105 transition-transform flex items-center justify-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Konsultasi Langsung
                </button>
                <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-blue-900 transition-all">
                  Lihat Semua Video Panduan
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Info */}
        <footer className="p-6 lg:p-10 border-t border-slate-200 mt-10 text-center text-slate-500 text-sm">
          <p>© 2024 Pemerintah Kabupaten Bulukumba - Badan Perencanaan Pembangunan, Penelitian dan Pengembangan Daerah (BAPPEDA)</p>
        </footer>
      </main>
    </div>
  )
}

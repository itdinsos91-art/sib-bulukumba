'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Notifications,
  HelpOutline,
  Settings,
  Logout,
  Building,
  Dashboard,
  Folder,
  Insights,
  ClipboardList,
  LibraryBooks,
  Visibility,
  Send,
  Info,
  Description,
  Attachment,
  Lightbulb,
  AutoAwesome,
  EditNote,
  RefreshCw,
  FactCheck,
  Bolt,
  CheckCircle,
  Clock,
  SupportAgent,
  Upload,
  ImagePlus,
  X,
  Sparkles,
  ChevronRight
} from 'lucide-react'

export default function NewInnovationPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showAISuggestion, setShowAISuggestion] = useState(false)

  const steps = [
    { id: 1, title: 'Data Umum', subtitle: 'Identitas utama inovasi' },
    { id: 2, title: 'Deskripsi Inovasi', subtitle: 'Narasi dan esensi program' },
    { id: 3, title: 'Dokumentasi', subtitle: 'Berkas dan bukti visual' }
  ]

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
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex items-center gap-6">
              <Link href="/dashboard" className="text-slate-500 hover:text-blue-900 font-medium transition-colors">
                Dashboard
              </Link>
              <span className="text-blue-900 font-semibold border-b-2 border-amber-500 pb-1">
                Ajukan Inovasi
              </span>
              <Link href="/opd-catalog" className="text-slate-500 hover:text-blue-900 font-medium transition-colors">
                Katalog
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <Notifications className="w-5 h-5 text-slate-500 cursor-pointer hover:bg-slate-50 p-2 rounded-full transition-colors" />
            <HelpOutline className="w-5 h-5 text-slate-500 cursor-pointer hover:bg-slate-50 p-2 rounded-full transition-colors" />
            <div className="h-8 w-8 rounded-full overflow-hidden border border-slate-200 ml-2 bg-primary/10 flex items-center justify-center">
              <span className="text-primary font-bold text-xs">DK</span>
            </div>
          </div>
        </div>
      </header>

      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 h-full flex flex-col pt-16 z-30 bg-white border-r border-slate-200 w-64 hidden md:flex">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Building className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-bold text-primary leading-tight">OPD Bulukumba</p>
            <p className="text-xs text-slate-500">Administrator SIB</p>
          </div>
        </div>
        <nav className="flex-1 py-4">
          <Link href="/dashboard" className="text-slate-600 flex items-center gap-3 px-6 py-3 hover:bg-slate-50 hover:text-primary transition-all duration-200">
            <Dashboard className="w-5 h-5" />
            Dashboard
          </Link>
          <Link href="/opd-catalog" className="text-slate-600 flex items-center gap-3 px-6 py-3 hover:bg-slate-50 hover:text-primary transition-all duration-200">
            <Folder className="w-5 h-5" />
            Katalog Inovasi
          </Link>
          <Link href="/opd-monitoring" className="text-slate-600 flex items-center gap-3 px-6 py-3 hover:bg-slate-50 hover:text-primary transition-all duration-200">
            <Insights className="w-5 h-5" />
            Monitoring Aktif
          </Link>
          <Link href="/opd-monitoring" className="text-slate-600 flex items-center gap-3 px-6 py-3 hover:bg-slate-50 hover:text-primary transition-all duration-200">
            <ClipboardList className="w-5 h-5" />
            Logbook Mingguan
          </Link>
          <Link href="/opd-regulations" className="text-slate-600 flex items-center gap-3 px-6 py-3 hover:bg-slate-50 hover:text-primary transition-all duration-200">
            <LibraryBooks className="w-5 h-5" />
            Pusat Regulasi
          </Link>
          <div className="bg-slate-100 text-primary border-l-4 border-amber-500 flex items-center gap-3 px-6 py-3 transition-all duration-200">
            <span className="w-5 h-5" />
            <span className="font-semibold text-sm">Ajukan Inovasi</span>
          </div>
        </nav>
        <div className="p-4 border-t border-slate-100">
          <a className="text-slate-600 flex items-center gap-3 px-6 py-3 hover:text-primary transition-colors">
            <Settings className="w-5 h-5" />
            Pengaturan
          </a>
          <a className="text-red-600 flex items-center gap-3 px-6 py-3 hover:bg-red-50 transition-colors">
            <Logout className="w-5 h-5" />
            Keluar
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-6 md:pl-72 lg:pr-80 max-w-[1600px] mx-auto">
        {/* Header Section */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <nav className="flex mb-2 text-xs font-semibold text-slate-500 gap-2 uppercase tracking-widest">
              <span>Inovasi</span>
              <span>/</span>
              <span className="text-primary font-bold">Pengajuan Baru</span>
            </nav>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-bold text-primary">Ajukan Inovasi Baru</h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-100 text-blue-900 text-[10px] font-bold uppercase tracking-wider shadow-lg shadow-blue-500/20">
                <AutoAwesome className="w-3 h-3 animate-pulse" />
                AI Enhanced
              </span>
            </div>
            <p className="text-base text-slate-600 max-w-2xl mt-2">
              Daftarkan inisiatif terobosan Anda dengan bantuan Smart Assistant untuk hasil yang lebih kompetitif di tingkat nasional.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-2.5 rounded-lg border border-primary text-primary font-semibold text-sm hover:bg-slate-50 transition-all flex items-center gap-2">
              <Visibility className="w-4 h-4" />
              Pratinjau
            </button>
            <button 
              onClick={() => setShowSuccess(true)}
              className="px-8 py-2.5 rounded-lg bg-primary text-white font-semibold text-sm hover:shadow-lg active:scale-95 transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Submit Inovasi
            </button>
          </div>
        </div>

        {/* Form Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Stepper Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-1.5 h-8 bg-amber-400 rounded-full"></div>
                <h4 className="text-xl font-semibold text-primary">Tahapan Pengisian</h4>
              </div>
              <div className="space-y-6 relative">
                <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-slate-100"></div>
                {steps.map((step, index) => (
                  <div key={step.id} className="relative flex gap-4 items-start group">
                    <div className={`z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-white transition-colors ${
                      step.id === currentStep ? 'bg-primary text-white' : 
                      step.id < currentStep ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      {step.id}
                    </div>
                    <div>
                      <p className={`text-sm font-semibold ${
                        step.id === currentStep ? 'text-primary' : 
                        step.id < currentStep ? 'text-amber-600' : 'text-slate-400'
                      } group-hover:text-primary transition-colors`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-slate-400">{step.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* National Scoring Card */}
            <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6">
              <h5 className="text-sm font-bold text-primary mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                Prediksi Skor Nasional
              </h5>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-bold text-primary">0</span>
                <span className="text-slate-400 text-sm font-medium pb-1">/ 100</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-4">
                <div className="bg-blue-600 h-full w-[10%]"></div>
              </div>
              <p className="text-[10px] text-slate-500 leading-tight">
                Lengkapi narasi Latar Belakang dan Tujuan untuk melihat prediksi skor berdasarkan indikator IGA (Innovative Government Award).
              </p>
            </div>
          </div>

          {/* Right: Form Content */}
          <div className="lg:col-span-9 space-y-6">
            {/* Section 1: Data Umum */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-8 py-6 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <Info className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary">Bagian 1: Data Umum</h3>
                </div>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-primary mb-2">
                    Judul Inovasi <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input 
                      type="text"
                      className="w-full rounded-lg border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all px-4 py-2.5 text-sm pr-12"
                      placeholder="Contoh: Digitalisasi Layanan Adminduk Mandiri"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-700" title="Saran judul dari AI">
                      <AutoAwesome className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Berikan judul yang singkat, padat, dan mencerminkan solusi yang ditawarkan.
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">
                    Kategori Inovasi <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full rounded-lg border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all px-4 py-2.5 text-sm">
                    <option value="">Pilih Kategori</option>
                    <option value="pelayanan_publik">Pelayanan Publik</option>
                    <option value="tata_kelola">Tata Kelola Pemerintahan</option>
                    <option value="ekonomi_kreatif">Ekonomi Kreatif</option>
                    <option value="lingkungan">Lingkungan & Energi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">OPD Pengusul</label>
                  <input 
                    type="text"
                    className="w-full rounded-lg bg-slate-100 border-slate-200 text-slate-500 px-4 py-2.5 text-sm cursor-not-allowed"
                    disabled
                    value="Dinas Komunikasi Informatika dan Persandian"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Deskripsi Inovasi */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden relative">
              <div className="px-8 py-6 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-50 rounded-lg">
                    <Description className="w-5 h-5 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary">Bagian 2: Deskripsi Inovasi</h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold px-2 py-1 bg-emerald-50 rounded">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                    AI ACTIVE
                  </span>
                </div>
              </div>
              <div className="p-8 space-y-8">
                {/* Latar Belakang */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-semibold text-primary">
                      Latar Belakang <span className="text-red-500">*</span>
                    </label>
                    <span className="text-[10px] text-slate-400 font-mono">0 / 1000 Karakter</span>
                  </div>
                  <div className="relative group">
                    <textarea 
                      className="w-full rounded-lg border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all px-4 py-3 text-sm min-h-[120px]"
                      placeholder="Jelaskan permasalahan utama yang mendasari lahirnya inovasi ini..."
                      rows="4"
                    ></textarea>
                    <div className="absolute bottom-4 right-4 flex gap-2">
                      <button 
                        onClick={() => setShowAISuggestion(!showAISuggestion)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-100 text-blue-900 rounded-lg text-xs font-bold hover:bg-blue-200 transition-all shadow-sm"
                      >
                        <Lightbulb className="w-3.5 h-3.5" />
                        Saran Ide
                      </button>
                    </div>
                  </div>
                  {showAISuggestion && (
                    <div className="mt-3 p-3 bg-blue-50/50 border border-blue-100 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-blue-600 flex items-center gap-1">
                          <AutoAwesome className="w-3.5 h-3.5" />
                          REKOMENDASI AI
                        </span>
                        <button 
                          onClick={() => setShowAISuggestion(false)}
                          className="text-blue-400 hover:text-blue-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-blue-900 leading-relaxed italic">
                        "Coba tambahkan data spesifik mengenai persentase keluhan masyarakat di semester terakhir untuk memperkuat urgensi inovasi ini."
                      </p>
                    </div>
                  )}
                </div>

                {/* Tujuan & Manfaat Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative group">
                    <label className="block text-sm font-semibold text-primary mb-2">
                      Tujuan Inovasi <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <textarea 
                        className="w-full rounded-lg border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all px-4 py-3 text-sm min-h-[100px]"
                        placeholder="Hasil akhir apa yang ingin dicapai?"
                        rows="3"
                      ></textarea>
                      <button className="absolute bottom-3 right-3 text-slate-300 group-hover:text-blue-500 transition-colors" title="Bantu tuliskan tujuan">
                        <AutoAwesome className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">
                      Manfaat Inovasi <span className="text-red-500">*</span>
                    </label>
                    <textarea 
                      className="w-full rounded-lg border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all px-4 py-3 text-sm min-h-[100px]"
                      placeholder="Dampak positif bagi masyarakat atau instansi?"
                      rows="3"
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3: Dokumentasi */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-8 py-6 border-b border-slate-50 bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-50 rounded-lg">
                    <Attachment className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary">Bagian 3: Dokumentasi</h3>
                </div>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* File Upload 1: Proposal */}
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">
                    Upload Proposal (PDF) <span className="text-red-500">*</span>
                  </label>
                  <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-slate-50 transition-all cursor-pointer group">
                    <Upload className="w-10 h-10 text-slate-400 mx-auto mb-3 group-hover:text-blue-500 transition-colors" />
                    <p className="text-sm font-semibold text-primary">Klik untuk unggah atau seret file</p>
                    <p className="text-xs text-slate-500 mt-1">Maksimal ukuran file 10MB (Format: PDF)</p>
                  </div>
                </div>
                {/* File Upload 2: Supporting Photos */}
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">
                    Foto Pendukung / Infografis
                  </label>
                  <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-slate-50 transition-all cursor-pointer group">
                    <ImagePlus className="w-10 h-10 text-slate-400 mx-auto mb-3 group-hover:text-blue-500 transition-colors" />
                    <p className="text-sm font-semibold text-primary">Tambahkan Gambar</p>
                    <p className="text-xs text-slate-500 mt-1">Hingga 5 foto (Format: JPG, PNG)</p>
                  </div>
                </div>
              </div>
              <div className="px-8 pb-8">
                <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-blue-900">Komitmen Keaslian Data</p>
                    <p className="text-xs text-blue-800 leading-relaxed">
                      Dengan mengirimkan form ini, saya menyatakan bahwa data inovasi yang diajukan adalah benar, orisinal, dan merupakan hasil inisiatif OPD terkait tanpa adanya unsur plagiarisme.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions Mobile View */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 md:hidden">
              <button 
                onClick={() => setShowSuccess(true)}
                className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg"
              >
                Submit Sekarang
              </button>
              <button className="w-full py-4 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl">
                Simpan Draft
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* AI Smart Refine Floating Sidebar */}
      <aside className="fixed top-20 right-6 w-72 h-[calc(100vh-120px)] bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 flex flex-col hidden lg:flex overflow-hidden">
        {/* AI Sidebar Header */}
        <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-primary to-blue-700 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">Digital Assistant</span>
              <button className="text-blue-200 hover:text-white transition-colors">
                <Settings className="w-4 h-4" />
              </button>
            </div>
            <h4 className="text-white font-bold text-lg flex items-center gap-2">
              <AutoAwesome className="w-5 h-5" />
              Smart Refine
            </h4>
          </div>
        </div>

        {/* AI Sidebar Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Action Group 1: Narration */}
          <div className="space-y-3">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Narasi & Kualitas</p>
            <button className="w-full p-3 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 rounded-xl flex items-center gap-3 transition-all group text-left">
              <div className="p-2 bg-white rounded-lg shadow-sm text-blue-600 group-hover:scale-110 transition-transform">
                <EditNote className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-primary">Professionalize</p>
                <p className="text-[10px] text-slate-500">Ubah gaya bahasa lebih formal</p>
              </div>
            </button>
            <button className="w-full p-3 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 rounded-xl flex items-center gap-3 transition-all group text-left">
              <div className="p-2 bg-white rounded-lg shadow-sm text-blue-600 group-hover:scale-110 transition-transform">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-primary">Redundancy Check</p>
                <p className="text-[10px] text-slate-500">Hapus kalimat berulang</p>
              </div>
            </button>
          </div>

          {/* Action Group 2: Analysis */}
          <div className="space-y-3">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Analisis Strategis</p>
            <button className="w-full p-3 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 rounded-xl flex items-center gap-3 transition-all group text-left">
              <div className="p-2 bg-white rounded-lg shadow-sm text-blue-600 group-hover:scale-110 transition-transform">
                <FactCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-primary">Predict Scoring</p>
                <p className="text-[10px] text-slate-500">Analisis berdasarkan kriteria IGA</p>
              </div>
            </button>
          </div>

          {/* Real-time Feedback Area */}
          <div className="mt-4 p-4 rounded-xl bg-blue-50/50 border border-blue-100">
            <div className="flex items-center gap-2 mb-2">
              <Bolt className="w-4 h-4 text-primary" />
              <span className="text-[11px] font-bold text-primary">Status Analisis</span>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-[10px] text-slate-600">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                Kelengkapan data umum: Baik
              </li>
              <li className="flex items-center gap-2 text-[10px] text-slate-600">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                Deskripsi butuh penguatan data
              </li>
            </ul>
          </div>
        </div>

        {/* AI Sidebar Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50">
          <button className="w-full py-2.5 bg-primary text-white text-xs font-bold rounded-lg shadow-md hover:bg-blue-600 transition-all flex items-center justify-center gap-2">
            <AutoAwesome className="w-4 h-4" />
            Run Full Analysis
          </button>
        </div>
      </aside>

      {/* Success Feedback Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center">
          <div className="bg-white rounded-2xl p-10 max-w-md w-full text-center shadow-2xl mx-4">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-primary mb-2">Inovasi Berhasil Diajukan!</h2>
            <p className="text-slate-600 mb-8">
              Terima kasih atas kontribusi Anda. Tim kurator akan meninjau pengajuan Anda dalam waktu 3x24 jam kerja.
            </p>
            <div className="space-y-3">
              <Link 
                href="/opd-catalog"
                className="block w-full py-3 bg-primary text-white font-bold rounded-lg hover:shadow-lg transition-all"
              >
                Lihat Status Pengajuan
              </Link>
              <Link 
                href="/dashboard"
                className="block w-full py-3 bg-white text-slate-600 font-semibold rounded-lg hover:bg-slate-50 transition-all"
              >
                Kembali ke Dashboard
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Floating Help / Chat */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-amber-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group">
        <SupportAgent className="w-6 h-6" />
        <span className="absolute right-full mr-4 px-3 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Butuh Bantuan?
        </span>
      </button>
    </div>
  )
}

'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Search,
  Download,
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
  TrendingUp,
  Visibility,
  Edit,
  Lightbulb,
  CheckCircle,
  Clock,
  ImagePlus,
  Save,
  MoreVert,
  Upload,
  Psychology,
  SmartToy,
  History,
  BarChart3,
  AlertTriangle,
  MoreHorizontal,
  Sparkles,
  Warning,
  ReportProblem,
  Activity
} from 'lucide-react'

const activeProjects = [
  {
    id: 1,
    name: 'E-Sambat Bulukumba',
    category: 'Pelayanan Publik',
    startDate: '12 Jan 2024',
    progress: 85,
    status: 'On Track',
    statusColor: 'green',
    aiPrediction: '25 Mar 2024',
    atRisk: false
  },
  {
    id: 2,
    name: 'Portal Desa Mandiri',
    category: 'Ekonomi Desa',
    startDate: '05 Feb 2024',
    progress: 42,
    status: 'Behind',
    statusColor: 'red',
    aiPrediction: 'Risiko Terlambat 14 Hari',
    atRisk: true
  }
]

const timeline = [
  { phase: 'Persiapan', period: 'Jan 2024', status: 'completed', description: 'Selesai 100%' },
  { phase: 'Pengembangan', period: 'Feb 2024', status: 'completed', description: 'Selesai 100%' },
  { phase: 'Uji Coba Lapangan', period: 'Mar 2024', status: 'current', description: 'Fase saat ini: Mengalami kendala pada integrasi API.', team: 3 },
  { phase: 'Launching', period: 'Apr 2024', status: 'pending', description: '' }
]

const recentActivities = [
  { type: 'upload', title: 'Foto logbook baru diunggah', project: 'E-Sambat Bulukumba', time: '2 jam yang lalu' },
  { type: 'warning', title: 'Kendala Teknis dilaporkan', project: 'Portal Desa Mandiri', time: '5 jam yang lalu' },
  { type: 'ai', title: 'AI Risk Prediction Updated', project: 'System', time: '10 menit yang lalu' }
]

export default function OpdMonitoringPage() {
  const [logbookStatus, setLogbookStatus] = useState<'sesuai' | 'terhambat'>('terhambat')
  const [showAiAssistant, setShowAiAssistant] = useState(false)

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
              placeholder="Cari inovasi..."
              type="text"
            />
          </div>
          <Link href="/opd-catalog/new-innovation" className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-800 transition-all cursor-pointer">
            Ajukan Inovasi
          </Link>
          <div className="flex items-center gap-3">
            <Notifications className="w-5 h-5 text-slate-500 cursor-pointer hover:bg-slate-50 p-2 rounded-full transition-colors" />
            <HelpOutline className="w-5 h-5 text-slate-500 cursor-pointer hover:bg-slate-50 p-2 rounded-full transition-colors" />
            <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 bg-primary/10 flex items-center justify-center">
              <span className="text-primary font-bold text-xs">DK</span>
            </div>
          </div>
        </div>
      </header>

      {/* SideNavBar */}
      <nav className="fixed left-0 top-0 h-full flex flex-col pt-16 z-30 bg-white border-r border-slate-200 w-64">
        <div className="p-6 flex items-center gap-4 border-b border-slate-50">
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg">
            <Building className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-bold text-primary text-sm">OPD Bulukumba</p>
            <p className="text-xs text-slate-500">Administrator SIB</p>
          </div>
        </div>
        <div className="flex-1 py-4 flex flex-col gap-1">
          <Link href="/dashboard" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:text-primary transition-all duration-200 ease-in-out font-medium text-sm">
            <Dashboard className="w-5 h-5" /> Dashboard
          </Link>
          <Link href="/opd-catalog" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:text-primary transition-all duration-200 ease-in-out font-medium text-sm">
            <Folder className="w-5 h-5" /> Katalog Inovasi
          </Link>
          <Link href="/opd-monitoring" className="bg-slate-100 text-primary border-l-4 border-amber-500 flex items-center gap-3 px-4 py-3 font-medium text-sm">
            <Insights className="w-5 h-5 fill-current" /> Monitoring Aktif
          </Link>
          <Link href="/opd-monitoring" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:text-primary transition-all duration-200 ease-in-out font-medium text-sm">
            <ClipboardList className="w-5 h-5" /> Logbook Mingguan
          </Link>
          <Link href="/opd-regulations" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:text-primary transition-all duration-200 ease-in-out font-medium text-sm">
            <LibraryBooks className="w-5 h-5" /> Pusat Regulasi
          </Link>
        </div>
        <div className="p-4 border-t border-slate-100">
          <Link href="/settings" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 hover:text-primary transition-all font-medium text-sm mb-1">
            <Settings className="w-5 h-5" /> Pengaturan
          </Link>
          <a className="text-red-600 flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-all font-medium text-sm">
            <Logout className="w-5 h-5" /> Keluar
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pl-64 pt-20 min-h-screen pb-12">
        <div className="p-6 max-w-7xl mx-auto space-y-6">
          {/* Page Header */}
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-4xl font-bold text-primary">Monitoring Inovasi Aktif</h1>
              <p className="text-base text-slate-500 mt-1">Pantau progres dan kelola implementasi inovasi secara real-time.</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-slate-200 rounded-lg flex items-center gap-2 hover:bg-slate-100 transition-colors text-xs font-bold uppercase tracking-wider">
                <Download className="w-4 h-4" /> EXPORT LAPORAN
              </button>
            </div>
          </div>

          {/* Dashboard Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column */}
            <div className="col-span-12 lg:col-span-8 space-y-6">
              {/* AI Risk Prediction Summary */}
              <div className="bg-gradient-to-r from-primary to-blue-800 text-white p-6 rounded-xl shadow-lg border border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer opacity-20"></div>
                <div className="relative z-10 flex items-start gap-4">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <Psychology className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-sm">AI Risk Prediction: 2 Proyek Berisiko Tinggi</h4>
                      <span className="bg-amber-400 text-amber-900 text-[10px] px-2 py-0.5 rounded-full font-bold">SMART ANALYSIS</span>
                    </div>
                    <p className="text-xs opacity-90 leading-relaxed mb-3">
                      Model AI memprediksi keterlambatan 14 hari pada <strong>Portal Desa Mandiri</strong> karena hambatan integrasi API yang berulang.
                    </p>
                    <div className="bg-white/10 rounded-lg p-3 border border-white/5">
                      <h5 className="text-[10px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Lightbulb className="w-3.5 h-3.5" /> Rekomendasi Mitigasi AI
                      </h5>
                      <ul className="text-[11px] space-y-1 opacity-90 italic">
                        <li>• Jadwalkan audit teknis darurat dengan tim IT desa (Probabilitas sukses: 82%)</li>
                        <li>• Gunakan mockup data sementara untuk melanjutkan testing frontend.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Projects Table Card */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 border-b border-slate-50 flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-primary">Proyek Inovasi Berjalan</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span> 4 On-Track
                    </div>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
                        <th className="px-4 py-3">Nama Inovasi</th>
                        <th className="px-4 py-3">Kategori</th>
                        <th className="px-4 py-3">Progres & Prediksi AI</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {activeProjects.map((project) => (
                        <tr 
                          key={project.id}
                          className={`hover:bg-slate-50/50 transition-colors ${project.atRisk ? 'bg-red-50/10 hover:bg-red-50/20' : ''} ${project.atRisk ? 'border-l-4 border-red-500' : ''}`}
                        >
                          <td className="px-4 py-4">
                            <div className="font-semibold text-primary">{project.name}</div>
                            <div className="text-[11px] text-slate-400 flex items-center gap-1">
                              Dimulai: {project.startDate}
                              {project.atRisk && <Warning className="w-4 h-4 text-red-500" />}
                            </div>
                          </td>
                          <td className="px-4 py-4 text-xs font-medium text-slate-600">{project.category}</td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                                <div 
                                  className={`${project.atRisk ? 'bg-red-500' : 'bg-blue-600'} h-full`}
                                  style={{ width: `${project.progress}%` }}
                                ></div>
                              </div>
                              <span className={`font-mono text-xs ${project.atRisk ? 'text-red-500' : 'text-blue-600'}`}>
                                {project.progress}%
                              </span>
                            </div>
                            <div className={`mt-1 flex items-center gap-1 text-[10px] ${project.atRisk ? 'text-red-500' : 'text-green-600'} font-medium italic`}>
                              <Sparkles className="w-3 h-3" />
                              {project.atRisk ? `AI: ${project.aiPrediction}` : `Prediksi Selesai: ${project.aiPrediction}`}
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`px-2 py-1 ${
                              project.statusColor === 'green' 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-red-100 text-red-700'
                            } rounded-md text-[10px] font-bold uppercase`}>
                              {project.status}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <button className={`p-2 hover:bg-slate-100 rounded-full ${project.atRisk ? 'text-primary font-bold' : 'text-slate-400'}`}>
                              {project.atRisk ? <Edit className="w-4 h-4" /> : <Visibility className="w-4 h-4" />}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Weekly Logbook Section with Smart Assistant */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 space-y-6 relative overflow-hidden">
                {/* Smart Assistant Header */}
                <div className="absolute top-0 right-0 px-4 py-2 bg-gradient-to-l from-primary/10 to-transparent flex items-center gap-2">
                  <SmartToy className="w-4 h-4 text-primary" />
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wider">AI Assistant Active</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <History className="w-5 h-5 text-amber-800" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary">Logbook Mingguan (Minggu ke-12)</h3>
                </div>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Pilih Proyek Inovasi</label>
                      <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-blue-500 transition-all outline-none">
                        <option>E-Sambat Bulukumba</option>
                        <option selected>Portal Desa Mandiri</option>
                        <option>Sistem Antrean Digital RSUD</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Status Capaian Minggu Ini</label>
                      <div className="flex gap-2">
                        <button 
                          type="button"
                          onClick={() => setLogbookStatus('sesuai')}
                          className={`flex-1 py-3 px-2 border rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                            logbookStatus === 'sesuai' 
                              ? 'border-blue-600 bg-blue-50 text-blue-900' 
                              : 'border-slate-200 text-slate-500 hover:border-blue-600 hover:text-blue-600'
                          }`}
                        >
                          <CheckCircle className="w-4 h-4" /> Sesuai
                        </button>
                        <button 
                          type="button"
                          onClick={() => setLogbookStatus('terhambat')}
                          className={`flex-1 py-3 px-2 border rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                            logbookStatus === 'terhambat' 
                              ? 'border-red-500 bg-red-50 text-red-700' 
                              : 'border-slate-200 text-slate-500 hover:border-red-500 hover:text-red-600'
                          }`}
                        >
                          <Clock className="w-4 h-4" /> Terhambat
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Detail Update Mingguan</label>
                      <button type="button" className="flex items-center gap-1 text-[11px] font-bold text-primary hover:underline group">
                        <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" /> Generate Draft with AI
                      </button>
                    </div>
                    <div className="relative">
                      <textarea 
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-blue-500 transition-all outline-none min-h-[120px]"
                        placeholder="Input poin-poin (bullet points) di sini untuk didraft oleh AI..."
                      ></textarea>
                      <div className="absolute bottom-3 right-3 flex gap-2">
                        <span className="text-[10px] text-slate-400 italic">Ketik poin, lalu klik 'Generate Draft'</span>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Tantangan & Kendala</label>
                      <textarea 
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-blue-500 transition-all outline-none"
                        placeholder="Sebutkan kendala jika ada..."
                        rows="2"
                      ></textarea>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Unggah Foto Progres</label>
                      <div className="border-2 border-dashed border-slate-200 rounded-lg h-[92px] flex flex-col items-center justify-center text-slate-400 hover:bg-slate-50 cursor-pointer transition-all">
                        <ImagePlus className="w-6 h-6" />
                        <span className="text-[10px] font-bold mt-1">PNG, JPG up to 5MB</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end gap-4 pt-2">
                    <button type="reset" className="px-4 py-3 text-sm font-bold text-slate-500 hover:text-primary uppercase tracking-wider">
                      Reset
                    </button>
                    <button type="submit" className="px-8 py-3 bg-primary text-white rounded-lg font-bold text-sm hover:shadow-lg transition-all shadow-md flex items-center gap-2">
                      <Save className="w-4 h-4" /> SIMPAN LOGBOOK
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Right Column */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              {/* AI Progress Analysis Chart Card */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-semibold text-primary text-sm">AI Progress Analysis</h3>
                  </div>
                  <BarChart3 className="w-4 h-4 text-primary" />
                </div>
                <div className="space-y-4">
                  <div className="h-40 bg-slate-50 rounded-lg flex items-end justify-between px-4 py-2 border border-slate-100 relative group">
                    <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                      <Activity className="w-20 h-20" />
                    </div>
                    <div className="w-4 bg-slate-200 h-1/4 rounded-t-sm" title="W1"></div>
                    <div className="w-4 bg-slate-200 h-2/4 rounded-t-sm" title="W2"></div>
                    <div className="w-4 bg-slate-200 h-3/4 rounded-t-sm" title="W3"></div>
                    <div className="w-4 bg-slate-300 h-2/5 rounded-t-sm" title="W4"></div>
                    <div className="w-4 bg-primary h-4/5 rounded-t-sm relative" title="W5 (Current)">
                      <div className="absolute -top-1 left-1/2 w-1 h-1 bg-white rounded-full -translate-x-1/2"></div>
                    </div>
                    <div className="w-4 bg-blue-400/30 h-3/4 border-t-2 border-dashed border-blue-400 rounded-t-sm" title="W6 (Prediksi AI)"></div>
                    <div className="w-4 bg-blue-400/30 h-5/6 border-t-2 border-dashed border-blue-400 rounded-t-sm" title="W7 (Prediksi AI)"></div>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-blue-800 font-bold">Probabilitas Tepat Waktu</span>
                      <span className="text-blue-900 font-mono">68.5%</span>
                    </div>
                    <div className="w-full bg-blue-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-primary h-full" style={{ width: '68.5%' }}></div>
                    </div>
                    <p className="text-[10px] text-blue-700 mt-2 italic">*Berdasarkan histori logbook 12 minggu terakhir.</p>
                  </div>
                </div>
              </div>

              {/* Selected Project Timeline */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-primary">Timeline Implementasi</h3>
                  <button className="p-1 text-slate-400 hover:text-primary transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
                <div className="relative pl-8 space-y-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
                  {timeline.map((item, index) => (
                    <div key={index} className="relative">
                      <div className={`absolute -left-[27px] top-1 w-4 h-4 rounded-full border-4 border-white shadow-sm z-10 ${
                        item.status === 'completed' ? 'bg-green-500' :
                        item.status === 'current' ? 'bg-orange-500 animate-pulse' :
                        'bg-slate-200'
                      }`}></div>
                      {item.status === 'current' ? (
                        <div className="bg-orange-50 p-3 rounded-lg border border-orange-100">
                          <div className="flex justify-between items-start">
                            <p className="text-xs font-bold text-orange-800 uppercase">Tahap {index + 1}: {item.phase}</p>
                            <span className="text-[10px] text-orange-600 font-mono">{item.period}</span>
                          </div>
                          <p className="text-[11px] text-orange-700 mt-2 font-medium">{item.description}</p>
                          <div className="mt-3 flex items-center gap-2">
                            <div className="flex -space-x-2">
                              <div className="w-6 h-6 rounded-full border border-white overflow-hidden bg-blue-100 flex items-center justify-center text-[8px] font-bold text-primary">TM</div>
                              <div className="w-6 h-6 rounded-full bg-slate-200 border border-white flex items-center justify-center text-[8px] font-bold">+2</div>
                            </div>
                            <span className="text-[10px] text-orange-600 font-bold bg-white px-2 py-0.5 rounded shadow-sm border border-orange-100">DIBAWAH TARGET</span>
                          </div>
                        </div>
                      ) : (
                        <div className={item.status === 'pending' ? 'opacity-40' : ''}>
                          <div className="flex justify-between items-start">
                            <p className="text-xs font-bold text-primary uppercase">Tahap {index + 1}: {item.phase}</p>
                            <span className="text-[10px] text-slate-400 font-mono">{item.period}</span>
                          </div>
                          {item.description && <p className="text-[11px] text-slate-500 mt-1 italic">{item.description}</p>}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Statistics Card */}
              <div className="bg-primary text-white rounded-xl p-6 shadow-lg overflow-hidden relative">
                <div className="relative z-10">
                  <h4 className="text-xs font-bold text-blue-200 uppercase tracking-widest mb-4">Efektivitas Implementasi</h4>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-3xl font-bold">74.2%</span>
                    <TrendingUp className="w-6 h-6 text-amber-400" />
                  </div>
                  <p className="text-xs text-blue-200 opacity-80 leading-relaxed">
                    Peningkatan 12% dibandingkan bulan sebelumnya melalui digital logbook.
                  </p>
                  <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                    <div className="flex justify-between text-[11px]">
                      <span>Target Triwulan</span>
                      <span className="font-mono">80%</span>
                    </div>
                    <div className="w-full bg-white/10 h-1 rounded-full">
                      <div className="bg-amber-400 h-full rounded-full" style={{ width: '74%' }}></div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              </div>

              {/* Activity Feed */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Update Terbaru</h3>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex gap-3">
                      {activity.type === 'upload' && <Upload className="w-4 h-4 text-blue-500" />}
                      {activity.type === 'warning' && <ReportProblem className="w-4 h-4 text-orange-500" />}
                      {activity.type === 'ai' && <Sparkles className="w-4 h-4 text-primary" />}
                      <div className="flex-1">
                        <p className="text-xs font-medium text-primary">{activity.title}</p>
                        <p className="text-[10px] text-slate-400">{activity.project} • {activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating AI Assistant Trigger */}
      <button 
        onClick={() => setShowAiAssistant(!showAiAssistant)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group border-2 border-white/20"
      >
        <Sparkles className={`w-6 h-6 ${showAiAssistant ? 'animate-spin' : ''}`} />
        <span className="absolute right-full mr-4 px-3 py-2 bg-blue-900 text-white text-xs font-bold rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">
          Buka Smart Logbook Assistant
        </span>
      </button>
    </div>
  )
}

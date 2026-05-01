'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Search,
  Bell,
  HelpCircle,
  LayoutGrid,
  History,
  Brain,
  Mail,
  LogOut,
  Calendar,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  PlayCircle,
  MoreHorizontal,
  Plus,
  TrendingUp,
  Zap,
  Loader2
} from 'lucide-react'

interface Innovation {
  id: string
  title: string
  slug: string
  category: string
  opd: string
  status: string
  createdAt: string
  author: {
    id: string
    name: string
    opd: string
  }
  _count: {
    evaluations: number
    documents: number
  }
}

interface Evaluation {
  id: string
  innovationId: string
  totalScore: number
  benefit: number
  innovation: number
  creativity: number
  implementation: number
  status: string
  notes: string | null
  createdAt: string
  innovationObj: {
    id: string
    title: string
    opd: string
    category: string
  }
}

interface User {
  id: string
  name: string
  email: string
  role: string
  opd: string | null
  position: string | null
}

export default function EvaluatorDashboardPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedMonth, setSelectedMonth] = useState('Mei 2024')

  // Data states
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [innovations, setInnovations] = useState<Innovation[]>([])
  const [evaluations, setEvaluations] = useState<Evaluation[]>([])
  const [statistics, setStatistics] = useState<any>(null)

  // Loading and error states
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch data on mount
  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)

      // Fetch current user
      const userResponse = await fetch('/api/auth/me')
      if (!userResponse.ok) {
        throw new Error('Failed to fetch user info')
      }
      const userData = await userResponse.json()
      if (!userData.success || !userData.user) {
        throw new Error('User not authenticated')
      }
      setCurrentUser(userData.user)

      // Fetch innovations with Uji Coba status
      const innovationsResponse = await fetch('/api/innovations?status=Uji Coba')
      if (!innovationsResponse.ok) {
        throw new Error('Failed to fetch innovations')
      }
      const innovationsData = await innovationsResponse.json()
      if (innovationsData.success) {
        setInnovations(innovationsData.innovations)
      }

      // Fetch evaluations for current user
      const evaluationsResponse = await fetch('/api/evaluations?evaluatorId=' + userData.user.id)
      if (!evaluationsResponse.ok) {
        throw new Error('Failed to fetch evaluations')
      }
      const evaluationsData = await evaluationsResponse.json()
      if (evaluationsData.success) {
        setEvaluations(evaluationsData.evaluations)
      }

      // Fetch statistics
      const statsResponse = await fetch('/api/statistics')
      if (!statsResponse.ok) {
        throw new Error('Failed to fetch statistics')
      }
      const statsData = await statsResponse.json()
      if (statsData.success) {
        setStatistics(statsData.statistics)
      }

    } catch (err) {
      console.error('Error fetching data:', err)
      setError(err instanceof Error ? err.message : 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  // Computed statistics based on real data
  const computedStatistics = React.useMemo(() => {
    if (!statistics || !innovations.length) {
      return [
        { id: 1, label: 'Belum Dinilai', value: 0, badge: '+0', badgeColor: 'error', borderColor: 'border-red-500' },
        { id: 2, label: 'Sudah Dinilai', value: 0, badge: '0%', badgeColor: 'primary', borderColor: 'border-primary' },
        { id: 3, label: 'Dalam Revisi', value: 0, badge: '-', badgeColor: 'gold', borderColor: 'border-amber-500' }
      ]
    }

    // Count innovations with no evaluations (Belum Dinilai)
    const belumDinilai = innovations.filter(inv => inv._count.evaluations === 0).length

    // Count innovations that have evaluations (Sudah Dinilai)
    const sudahDinilai = evaluations.filter(ev => ev.status === 'Submitted').length

    // Count evaluations in revision state (Dalam Revisi)
    const dalamRevisi = evaluations.filter(ev => ev.status === 'Draft').length

    const totalTarget = Math.max(belumDinilai + sudahDinilai, 1)
    const percentage = Math.round((sudahDinilai / totalTarget) * 100)

    return [
      {
        id: 1,
        label: 'Belum Dinilai',
        value: belumDinilai,
        badge: `+${Math.min(belumDinilai, 99)}`,
        badgeColor: 'error',
        borderColor: 'border-red-500'
      },
      {
        id: 2,
        label: 'Sudah Dinilai',
        value: sudahDinilai,
        badge: `${percentage}% dari target`,
        badgeColor: 'primary',
        borderColor: 'border-primary'
      },
      {
        id: 3,
        label: 'Dalam Revisi',
        value: dalamRevisi,
        badge: dalamRevisi > 0 ? `${dalamRevisi} evaluasi` : '-',
        badgeColor: 'gold',
        borderColor: 'border-amber-500'
      }
    ]
  }, [statistics, innovations, evaluations])

  // Compute score ranges distribution
  const computedScoreRanges = React.useMemo(() => {
    if (evaluations.length === 0) {
      return [
        { range: '0-20', percentage: 0, count: 0 },
        { range: '21-40', percentage: 0, count: 0 },
        { range: '41-60', percentage: 0, count: 0 },
        { range: '61-80', percentage: 0, count: 0 },
        { range: '81-100', percentage: 0, count: 0 }
      ]
    }

    const ranges = [
      { min: 0, max: 20 },
      { min: 21, max: 40 },
      { min: 41, max: 60 },
      { min: 61, max: 80 },
      { min: 81, max: 100 }
    ]

    const counts = ranges.map(range => {
      return evaluations.filter(ev => ev.totalScore >= range.min && ev.totalScore <= range.max).length
    })

    const maxCount = Math.max(...counts, 1)

    return ranges.map((range, index) => ({
      range: `${range.min}-${range.max}`,
      percentage: Math.round((counts[index] / maxCount) * 100),
      count: counts[index]
    }))
  }, [evaluations])

  // Compute tasks (pending innovations that need evaluation)
  const computedTasks = React.useMemo(() => {
    if (innovations.length === 0) return []

    // Get innovations that have no evaluations or are pending
    const pendingInnovations = innovations
      .filter(inv => inv._count.evaluations === 0)
      .slice(0, 5) // Show top 5
      .map(inv => {
        // Calculate days since creation
        const daysSinceCreation = Math.floor(
          (new Date().getTime() - new Date(inv.createdAt).getTime()) / (1000 * 60 * 60 * 24)
        )

        // Deadline based on days since creation (assuming 7-day evaluation period)
        const deadline = Math.max(7 - daysSinceCreation, 1)

        return {
          id: inv.id,
          name: inv.title,
          category: inv.category,
          opd: inv.opd || inv.author?.opd || 'Unknown',
          deadline: deadline <= 2 ? `${deadline} Hari` : `${deadline} Hari`,
          status: 'pending' as const
        }
      })

    return pendingInnovations
  }, [innovations])

  // Compute AI priorities based on real data
  const computedAiPriorities = React.useMemo(() => {
    if (innovations.length === 0) return []

    // Get innovations with no evaluations, sorted by creation date (oldest first = higher priority)
    const priorities = innovations
      .filter(inv => inv._count.evaluations === 0)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
      .slice(0, 3)
      .map((inv, index) => {
        const daysSinceCreation = Math.floor(
          (new Date().getTime() - new Date(inv.createdAt).getTime()) / (1000 * 60 * 60 * 24)
        )

        // Determine priority based on days since creation
        let priority = 'Sedang'
        let priorityColor = 'warning'

        if (daysSinceCreation >= 5) {
          priority = 'Tinggi'
          priorityColor = 'error'
        } else if (daysSinceCreation >= 3) {
          priority = 'Segera'
          priorityColor = 'warning'
        }

        // Determine complexity based on category (simple heuristic)
        const complexCategories = ['Teknologi Tepat Guna', 'Digitalisasi Ekonomi', 'Pelayanan Publik']
        const complexity = complexCategories.includes(inv.category) ? 'Tinggi' : 'Sedang'

        return {
          id: index + 1,
          name: inv.title,
          priority,
          priorityColor,
          complexity
        }
      })

    return priorities
  }, [innovations])

  // Compute notes from evaluations
  const computedNotes = React.useMemo(() => {
    if (evaluations.length === 0) return []

    // Get recent evaluations with notes
    const recentEvaluationsWithNotes = evaluations
      .filter(ev => ev.notes && ev.notes.trim().length > 0)
      .slice(0, 5)
      .map(ev => {
        const daysSinceEvaluation = Math.floor(
          (new Date().getTime() - new Date(ev.createdAt).getTime()) / (1000 * 60 * 60 * 24)
        )

        let dateLabel = 'Hari Ini'
        if (daysSinceEvaluation === 1) dateLabel = 'Kemarin'
        else if (daysSinceEvaluation > 1) dateLabel = `${daysSinceEvaluation} Hari Lalu`

        return {
          id: ev.id,
          text: ev.notes || '',
          date: dateLabel,
          tag: ev.innovationObj?.category || 'General'
        }
      })

    return recentEvaluationsWithNotes
  }, [evaluations])

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Loading State */}
      {loading && (
        <div className="fixed inset-0 bg-white/80 z-[100] flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-12 h-12 text-[#1A365D] animate-spin mx-auto mb-4" />
            <p className="text-[#1A365D] font-semibold">Memuat data...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="fixed inset-0 bg-white/90 z-[100] flex items-center justify-center">
          <div className="text-center max-w-md p-8">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-[#1A365D] mb-2">Terjadi Kesalahan</h2>
            <p className="text-slate-600 mb-6">{error}</p>
            <button
              onClick={fetchData}
              className="px-6 py-3 bg-[#1A365D] text-white font-bold rounded-lg hover:bg-[#2A4A7D] transition-colors"
            >
              Coba Lagi
            </button>
          </div>
        </div>
      )}

      {/* SideNavBar */}
      <aside className="h-screen w-64 fixed left-0 top-0 z-50 bg-[#1A365D] border-r border-white/10 shadow-xl flex flex-col py-6">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded bg-white flex items-center justify-center p-1">
              <TrendingUp className="w-full h-full text-[#1A365D]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white leading-tight">Evaluator Hub</h2>
              <p className="text-xs text-slate-300">Digital Governance</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 space-y-1">
          <Link href="/evaluator-dashboard" className="bg-white/10 text-white border-l-4 border-amber-500 px-4 py-3 flex items-center gap-3 cursor-pointer active:opacity-90">
            <LayoutGrid className="w-5 h-5" />
            <span className="font-medium text-sm">Dashboard</span>
          </Link>
          <Link href="/evaluator-dashboard/queue" className="text-slate-300 hover:bg-white/5 px-4 py-3 flex items-center gap-3 transition-colors cursor-pointer">
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-medium text-sm">Tugas Penilaian</span>
          </Link>
          <Link href="/evaluator-dashboard/sentiment" className="text-slate-300 hover:bg-white/5 px-4 py-3 flex items-center gap-3 transition-colors cursor-pointer">
            <Brain className="w-5 h-5" />
            <span className="font-medium text-sm">Analisis Sentimen</span>
          </Link>
          <Link href="/evaluator-dashboard/reports" className="text-slate-300 hover:bg-white/5 px-4 py-3 flex items-center gap-3 transition-colors cursor-pointer">
            <History className="w-5 h-5" />
            <span className="font-medium text-sm">Riwayat Skor</span>
          </Link>
          <Link href="/messages" className="text-slate-300 hover:bg-white/5 px-4 py-3 flex items-center gap-3 transition-colors cursor-pointer relative">
            <Mail className="w-5 h-5" />
            <span className="font-medium text-sm">Pesan</span>
            <span className="ml-auto bg-amber-500 text-[#1A365D] text-[10px] font-bold px-2 py-0.5 rounded-full">3</span>
          </Link>
        </nav>

        <div className="px-4 mt-auto space-y-4">
          <button className="w-full py-3 px-4 bg-amber-500 text-[#1A365D] font-bold rounded-lg text-xs uppercase tracking-wider hover:bg-amber-400 transition-all">
            Buka Panduan Penilaian
          </button>
          <div className="border-t border-white/10 pt-4">
            <a className="text-slate-400 hover:text-white px-4 py-2 flex items-center gap-3 transition-colors">
              <HelpCircle className="w-5 h-5" />
              <span>Bantuan</span>
            </a>
            <a className="text-slate-400 hover:text-white px-4 py-2 flex items-center gap-3 transition-colors">
              <LogOut className="w-5 h-5" />
              <span>Keluar</span>
            </a>
          </div>
        </div>
      </aside>

      {/* TopAppBar */}
      <header className="sticky top-0 ml-64 z-40 bg-white border-b border-slate-200 shadow-sm flex justify-between items-center px-6 py-3 h-16">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              className="w-full pl-10 pr-4 py-2 rounded-full border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-[#1A365D] focus:border-transparent outline-none transition-all"
              placeholder="Cari inovasi, dokumen, atau pemohon..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-all active:scale-95">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-all active:scale-95">
            <HelpCircle className="w-5 h-5" />
          </button>
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-all active:scale-95">
            <LayoutGrid className="w-5 h-5" />
          </button>
        </div>

        <div className="h-px w-px bg-slate-200"></div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold text-[#1A365D]">{currentUser?.name || 'Evaluator'}</p>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
              {currentUser?.position || currentUser?.role || 'Evaluator'}
            </p>
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-amber-500">
            <div className="w-full h-full bg-blue-100 flex items-center justify-center text-xs font-bold text-[#1A365D]">
              {currentUser?.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase() || 'EV'}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="ml-64 p-8 bg-slate-50">
        <div className="max-w-[1280px] mx-auto space-y-8">
          {/* Welcome Header */}
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-4xl font-bold text-[#1A365D] mb-1">Beranda Penilai</h1>
              <p className="text-base text-slate-500">
                Selamat datang kembali, berikut adalah ringkasan antrean evaluasi Anda hari ini.
              </p>
            </div>
            <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
              <Calendar className="w-5 h-5 text-amber-500" />
              <span className="font-mono text-sm font-semibold text-[#1A365D]">24 Mei 2024</span>
            </div>
          </div>

          {/* Bento Grid 1: Summary Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {computedStatistics.map((stat) => (
              <div key={stat.id} className={`bg-white p-6 rounded-xl shadow-sm border-l-4 relative overflow-hidden group hover:shadow-md transition-all ${stat.borderColor}`}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-slate-500 font-semibold text-xs uppercase tracking-wider mb-1">{stat.label}</p>
                    <h2 className="text-4xl font-extrabold text-[#1A365D]">{stat.value}</h2>
                  </div>
                  <div className={`${stat.badgeColor === 'error' ? 'bg-red-100' : stat.badgeColor === 'primary' ? 'bg-[#1A365D]/10' : 'bg-amber-100'} p-2 rounded-lg`}>
                    {stat.badgeColor === 'error' && <AlertCircle className="text-red-500" />}
                    {stat.badgeColor === 'primary' && <CheckCircle2 className="text-[#1A365D]" />}
                    {stat.badgeColor === 'gold' && <RefreshCw className="text-amber-500" />}
                  </div>
                </div>
                <p className={`mt-4 text-sm ${stat.badgeColor === 'error' ? 'text-red-500' : 'text-slate-500'}`}>
                  {stat.badge}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Chart & Table */}
            <div className="lg:col-span-2 space-y-8">
              {/* Chart Section */}
              <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-semibold text-[#1A365D]">Statistik Sebaran Nilai</h3>
                  <select 
                    className="text-xs font-semibold border-slate-200 rounded-lg bg-slate-50 focus:ring-2 focus:ring-[#1A365D] focus:border-transparent outline-none py-2 px-3"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                  >
                    <option>Mei 2024</option>
                    <option>April 2024</option>
                  </select>
                </div>
                
                <div className="flex items-end gap-3 h-64 px-4">
                  {computedScoreRanges.map((item, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2 group">
                      <div className="w-full bg-slate-100 rounded-t-lg relative flex items-end overflow-hidden group-hover:bg-slate-200 transition-colors" style={{ height: `${item.percentage}%` }}>
                        <div className={`w-full ${item.percentage === 40 ? 'bg-[#1A365D]/20' : item.percentage === 25 ? 'bg-[#1A365D]/20' : item.percentage === 65 ? 'bg-[#1A365D]/60' : item.percentage === 90 ? 'bg-[#1A365D]' : 'bg-[#1A365D]/40'} h-full`}></div>
                        {item.percentage === 90 && (
                          <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-[9px] px-1.5 py-0.5 rounded font-bold">MODE</div>
                        )}
                      </div>
                      <span className="text-[10px] font-bold text-slate-400">{item.range}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Latest Tasks Table */}
              <section className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <h3 className="text-lg font-semibold text-[#1A365D]">Antrean Inovasi Terbaru</h3>
                  <Link href="/evaluator-dashboard/queue" className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:underline">
                    Lihat Semua <MoreHorizontal className="w-4 h-4" />
                  </Link>
                </div>
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-white">
                      <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Judul Inovasi</th>
                      <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">OPD Pengaju</th>
                      <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center">Tenggat</th>
                      <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {computedTasks.length > 0 ? (
                      computedTasks.map((task) => (
                        <tr key={task.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4">
                            <p className="text-sm font-bold text-[#1A365D]">{task.name}</p>
                            <span className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-700 rounded font-bold">{task.category}</span>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">{task.opd}</td>
                          <td className="px-6 py-4 text-sm text-center">
                            <span className={task.deadline === '1 Hari' || task.deadline === '2 Hari' ? 'text-red-500 font-bold' : 'text-slate-500 font-medium'}>
                              {task.deadline}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <Link href={`/evaluator-dashboard/queue?id=${task.id}`} className="px-4 py-1.5 bg-[#1A365D] text-white text-xs font-bold rounded-lg active:scale-95 transition-all">
                              Mulai Nilai
                            </Link>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                          <p className="text-sm">Tidak ada inovasi yang perlu dinilai saat ini.</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </section>
            </div>

            {/* Right Column: AI Insight Widget & Quick Notes */}
            <div className="space-y-6">
              {/* AI Insight Widget */}
              <section className="bg-gradient-to-br from-[#1A365D] to-[#002045] p-6 rounded-2xl shadow-xl text-white relative overflow-hidden">
                {/* AI Particle Background Sim */}
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
                <div className="absolute right-4 top-4 opacity-30">
                  <Brain className="w-16 h-16" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-amber-500 text-[#1A365D] text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-tighter">
                      AI Insight
                    </span>
                    <h4 className="text-sm font-bold text-white/90">Rekomendasi Prioritas AI</h4>
                  </div>
                  <p className="text-xs text-slate-300 mb-6 leading-relaxed">
                    Berdasarkan tenggat waktu yang mendekat dan tingkat kompleksitas dokumen, AI menyarankan urutan berikut:
                  </p>
                  
                  <div className="space-y-4">
                    {computedAiPriorities.length > 0 ? (
                      computedAiPriorities.map((item) => (
                        <div key={item.id} className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-4 flex gap-4 hover:bg-white/15 transition-all cursor-pointer">
                          <div className={`bg-white/20 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white shrink-0 text-sm ${item.priorityColor === 'error' ? 'bg-red-500' : 'bg-yellow-400'}`}>
                            {item.id}
                          </div>
                          <div>
                            <h5 className="text-sm font-bold text-white leading-tight mb-1">{item.name}</h5>
                            <div className="flex items-center gap-2">
                              <span className={`text-[10px] font-bold flex items-center gap-1 ${item.priorityColor === 'error' ? 'text-red-300' : 'text-yellow-300'}`}>
                                {item.priority === 'Tinggi' && <Zap className="w-3 h-3" />}
                                {item.priority === 'Segera' && <RefreshCw className="w-3 h-3" />}
                                {item.priority} Prioritas
                              </span>
                              <span className="text-white/40">•</span>
                              <span className="text-slate-300 text-[10px]">Kompleksitas: {item.complexity}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-4">
                        <p className="text-xs text-slate-300">Tidak ada rekomendasi prioritas saat ini.</p>
                      </div>
                    )}
                  </div>

                  <button className="w-full mt-6 py-2 bg-white/10 border border-white/20 rounded-lg text-xs font-bold hover:bg-white/20 transition-all">
                    Lihat Analisis AI Selengkapnya
                  </button>
                </div>
              </section>

              {/* Quick Notes Section */}
              <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold text-[#1A365D]">Catatan Penilai</h4>
                  <button className="p-1 text-slate-400 hover:text-[#1A365D]">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {computedNotes.length > 0 ? (
                    computedNotes.map((note) => (
                      <div key={note.id} className="p-3 bg-slate-50 rounded-lg border-l-4 border-amber-500">
                        <p className="text-xs text-slate-600 italic">"{note.text}"</p>
                        <div className="flex justify-between items-center mt-2">
                          <p className="text-[9px] text-slate-400 font-bold uppercase">{note.date}</p>
                          <span className="text-[9px] px-2 py-0.5 bg-blue-100 text-blue-700 rounded font-bold">{note.tag}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-4 text-slate-500">
                      <p className="text-xs">Belum ada catatan penilaian.</p>
                    </div>
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

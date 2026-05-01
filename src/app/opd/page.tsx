'use client'

import { useState, useEffect } from 'react'
import { Search, Bell, HelpCircle, Settings, LogOut, Download, TrendingUp, Clock, CheckCircle, AlertCircle, Eye, Edit, Brain, ChevronLeft, ChevronRight, FolderKanban, TrendingUp as TrendingUpIcon, FileText, Library, Sparkles, Rocket, Mail, Loader2, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription } from '@/components/ui/alert'
import Link from 'next/link'

// TypeScript Interfaces
interface User {
  id: string
  name: string
  email: string
  role: string
  opd: string
  avatar?: string
  position?: string
}

interface Innovation {
  id: string
  title: string
  slug: string
  description: string
  category: string
  opd: string
  status: string
  imageUrl?: string
  badge?: string
  createdAt: Date
  updatedAt: Date
  authorId: string
  author: {
    id: string
    name: string
    email: string
    role: string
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
  evaluatorId: string
  benefit: number
  innovation: number
  creativity: number
  implementation: number
  totalScore: number
  notes?: string
  status: string
  aiSuggestions?: string
  aiConfidence?: number
  createdAt: Date
  updatedAt: Date
  evaluator: {
    id: string
    name: string
    email: string
  }
  innovationObj: {
    id: string
    title: string
    opd: string
    category: string
  }
}

interface Statistics {
  innovations: {
    total: number
    byStatus: {
      'Uji Coba': number
      'Implementasi': number
      'Selesai': number
    }
    byCategory: Array<{ category: string; count: number }>
  }
  evaluations: {
    total: number
    averageScore: number
    byStatus: {
      'Draft': number
      'Submitted': number
      'Approved': number
      'Rejected': number
    }
  }
  users: {
    total: number
    byRole: Array<{ role: string; count: number }>
  }
  documents: {
    total: number
  }
  opds: {
    total: number
    top: Array<{ opd: string; count: number }>
  }
  activities: Array<{
    id: string
    action: string
    entity: string
    description: string
    user: {
      id: string
      name: string
      email: string
    }
    createdAt: Date
  }>
}

interface MetricsItem {
  title: string
  value: string
  change?: string
  period?: string
  description?: string
  icon: any
  color: string
  borderColor: string
  bgColor: string
}

interface InnovationItem {
  id: string
  name: string
  category: string
  score: number
  scoreColor: string
  status: string
  statusColor: string
  needsEdit?: boolean
}

export default function OpdDashboardPage() {
  const [activeNav, setActiveNav] = useState('dashboard')
  const [user, setUser] = useState<User | null>(null)
  const [innovations, setInnovations] = useState<Innovation[]>([])
  const [evaluations, setEvaluations] = useState<Evaluation[]>([])
  const [statistics, setStatistics] = useState<Statistics | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  // Fetch data from APIs
  const fetchData = async (showRefreshing = false) => {
    if (showRefreshing) {
      setRefreshing(true)
    } else {
      setLoading(true)
    }
    setError(null)

    try {
      // Fetch user data
      const userResponse = await fetch('/api/auth/me', {
        credentials: 'include',
      })
      if (!userResponse.ok) {
        throw new Error('Failed to fetch user data')
      }
      const userData = await userResponse.json()
      if (userData.success) {
        setUser(userData.user)
      }

      // Fetch innovations
      const innovationsResponse = await fetch('/api/innovations', {
        credentials: 'include',
      })
      if (!innovationsResponse.ok) {
        throw new Error('Failed to fetch innovations')
      }
      const innovationsData = await innovationsResponse.json()
      if (innovationsData.success) {
        setInnovations(innovationsData.innovations)
      }

      // Fetch evaluations
      const evaluationsResponse = await fetch('/api/evaluations', {
        credentials: 'include',
      })
      if (!evaluationsResponse.ok) {
        throw new Error('Failed to fetch evaluations')
      }
      const evaluationsData = await evaluationsResponse.json()
      if (evaluationsData.success) {
        setEvaluations(evaluationsData.evaluations)
      }

      // Fetch statistics
      const statsResponse = await fetch('/api/statistics', {
        credentials: 'include',
      })
      if (!statsResponse.ok) {
        throw new Error('Failed to fetch statistics')
      }
      const statsData = await statsResponse.json()
      if (statsData.success) {
        setStatistics(statsData.statistics)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data')
      console.error('Error fetching data:', err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // Handle create new innovation
  const handleCreateInnovation = async () => {
    // This would open a modal to create a new innovation
    // For now, it's a placeholder
    alert('Fitur pembuatan inovasi baru akan segera tersedia')
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUpIcon },
    { id: 'katalog', label: 'Katalog Inovasi', icon: FolderKanban },
    { id: 'monitoring', label: 'Monitoring Aktif', icon: TrendingUp },
    { id: 'logbook', label: 'Logbook Mingguan', icon: FileText },
    { id: 'regulasi', label: 'Pusat Regulasi', icon: Library },
    { id: 'pesan', label: 'Pesan', icon: Mail, link: '/messages' },
    { id: 'ai-insights', label: 'AI Insights', icon: Sparkles, highlight: true },
  ]
  // Calculate metrics from real data
  const getMetrics = (): MetricsItem[] => {
    if (!statistics || !innovations) {
      return []
    }

    // Count innovations by status
    const statusCounts = {
      total: innovations.length,
      inReview: innovations.filter((inv) => inv.status === 'Uji Coba' || inv.status === 'Verifikasi').length,
      completed: innovations.filter((inv) => inv.status === 'Selesai' || inv.status === 'Implementasi').length,
      needsRevision: innovations.filter((inv) => inv.status === 'Revisi').length,
    }

    return [
      {
        title: 'Total Submit',
        value: String(statusCounts.total),
        change: innovations.length > 0 ? '+' + innovations.filter((inv) => new Date(inv.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length : '+0',
        period: 'bulan ini',
        icon: CheckCircle,
        color: '#002045',
        borderColor: 'border-[#002045]',
        bgColor: 'bg-[#002045]/10'
      },
      {
        title: 'Verifikasi',
        value: String(statusCounts.inReview).padStart(2, '0'),
        description: 'Sedang ditinjau pusat',
        icon: Clock,
        color: '#cba72f',
        borderColor: 'border-[#cba72f]',
        bgColor: 'bg-[#cba72f]/20'
      },
      {
        title: 'Lulus Evaluasi',
        value: String(statusCounts.completed).padStart(2, '0'),
        description: 'Inovasi terverifikasi',
        icon: CheckCircle,
        color: '#16a34a',
        borderColor: 'border-green-600',
        bgColor: 'bg-green-50'
      },
      {
        title: 'Revisi',
        value: String(statusCounts.needsRevision).padStart(2, '0'),
        description: 'Butuh tindakan segera',
        icon: AlertCircle,
        color: '#ba1a1a',
        borderColor: 'border-red-500',
        bgColor: 'bg-red-50'
      },
    ]
  }

  // Calculate innovation scores from evaluations
  const getInnovationsWithScores = (): InnovationItem[] => {
    if (!innovations || innovations.length === 0) {
      return []
    }

    return innovations.map((inv) => {
      // Find evaluations for this innovation
      const invEvaluations = evaluations.filter((evaluation) => evaluation.innovationId === inv.id)

      // Calculate average score
      const avgScore = invEvaluations.length > 0
        ? Math.round(invEvaluations.reduce((sum, evaluation) => sum + evaluation.totalScore, 0) / invEvaluations.length)
        : 0

      // Determine score color
      let scoreColor = 'bg-[#002045]'
      if (avgScore >= 80) scoreColor = 'bg-green-500'
      else if (avgScore >= 60) scoreColor = 'bg-[#cba72f]'
      else if (avgScore > 0) scoreColor = 'bg-red-500'

      // Determine status color
      let statusColor = 'bg-blue-50 text-blue-700'
      if (inv.status === 'Selesai') statusColor = 'bg-green-50 text-green-700'
      else if (inv.status === 'Implementasi') statusColor = 'bg-amber-50 text-amber-700'
      else if (inv.status === 'Revisi') statusColor = 'bg-red-50 text-red-700'
      else if (inv.status === 'Uji Coba') statusColor = 'bg-blue-50 text-blue-700'

      return {
        id: `#INV-${inv.id.slice(0, 8)}`,
        name: inv.title,
        category: inv.category,
        score: avgScore,
        scoreColor,
        status: inv.status,
        statusColor,
        needsEdit: inv.status === 'Revisi',
      }
    })
  }

  // Generate AI recommendations from real data
  const getAiRecommendations = () => {
    const innovationsWithScores = getInnovationsWithScores()
    const needsAttention = innovationsWithScores
      .filter((inv) => inv.score < 70 || inv.status === 'Revisi')
      .slice(0, 3)

    return needsAttention.map((inv, index) => {
      const pointsDiff = 80 - inv.score
      const points = `+${pointsDiff > 0 ? pointsDiff : Math.abs(pointsDiff)} Pts`
      
      let description = ''
      let action = 'Optimalkan Sekarang'
      let color = 'border-[#002045]'
      let textColor = 'text-[#002045]'

      if (inv.status === 'Revisi') {
        description = 'Perbaiki dokumen yang disorot oleh evaluator dan lakukan perubahan sesuai rekomendasi.'
        action = 'Lengkapi Dokumen'
        color = 'border-red-500'
        textColor = 'text-red-500'
      } else if (inv.score < 60) {
        description = 'Unggah dokumentasi lengkap dan bukti implementasi untuk meningkatkan kredibilitas inovasi.'
        action = 'Perbarui Data'
        color = 'border-red-500'
        textColor = 'text-red-500'
      } else {
        description = 'Tambahkan data statistik penerima manfaat dan laporan dampak untuk validasi.'
        action = 'Optimalkan Sekarang'
      }

      return {
        title: inv.name,
        points,
        description,
        action,
        color,
        textColor,
      }
    })
  }

  const metrics = getMetrics()
  const aiRecommendations = getAiRecommendations()
  const innovationsWithScores = getInnovationsWithScores()

  return (
    <div className="min-h-screen bg-[#f7fafc] font-sans text-[#181c1e]">
      {/* Top AppBar */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-center px-6 h-16 bg-white border-b border-slate-200 shadow-sm z-40 font-sans antialiased">
        <div className="flex items-center gap-4">
          <span className="text-lg font-bold tracking-tight text-blue-900 uppercase">
            Sistem Inovasi Bulukumba
          </span>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              className="pl-10 pr-4 py-2 bg-[#f1f4f6] border-none rounded-lg text-sm focus:ring-2 focus:ring-[#1a365d] w-64"
              placeholder="Cari inovasi..."
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
              <HelpCircle className="h-5 w-5" />
            </button>
          </div>
          <Button 
            onClick={handleCreateInnovation}
            className="bg-[#002045] text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 hover:opacity-90 transition-all active:opacity-80"
          >
            Ajukan Inovasi
          </Button>
          <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-[#002045]">{user?.opd || 'OPD'}</p>
              <p className="text-[10px] text-slate-500">Admin OPD</p>
            </div>
            <img
              alt="User Profile OPD"
              className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
              src={user?.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuBZjcaeRXpKIAyI28Mm0d9fDenqQGNQVBOfswZOxHzmADOtqWmlo_NkVOyYhcUjpKbiXa34wAPZlyfkpIXaCYX32DMKaGczXQWn-2uf9R-0A1uuKZ63yQsXHnoooQ-neMw5A2a_S6VgtPNj-R5LbGOkMX6PueafyYH3MtlAkANbtezIIUTuAWOTN5mOsTK5EmJlgcjAnU28D1Y-ynBtZzbCu11sonkQUFNpp6_1rarwRC-ZVs5CaTCGtbcSrGDbB96Ij_gzt0xH"}
            />
          </div>
        </div>
      </header>

      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 h-full flex flex-col pt-16 z-30 bg-white border-r border-slate-200 w-64 font-sans text-sm font-medium">
        <div className="p-6 border-b border-slate-100 mb-4 flex items-center gap-4">
          <div className="w-10 h-10 bg-[#1a365d] rounded-lg flex items-center justify-center text-white">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-blue-900 leading-tight">{user?.opd || 'OPD Bulukumba'}</h3>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">Administrator SIB</p>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeNav === item.id
            const hasLink = 'link' in item
            return (
              <Link
                key={item.id}
                href={hasLink ? (item as any).link : '#'}
                onClick={(e) => {
                  if (!hasLink) {
                    e.preventDefault()
                    setActiveNav(item.id)
                  }
                }}
                className={`flex items-center gap-3 px-4 py-3 transition-all duration-200 ease-in-out ${
                  isActive
                    ? 'bg-slate-100 text-blue-900 border-l-4 border-[#cba72f]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-blue-900'
                }`}
              >
                <Icon className={`h-5 w-5 ${item.highlight ? 'text-[#002045]' : ''}`} />
                <span>{item.label}</span>
                {item.id === 'pesan' && (
                  <span className="ml-auto bg-amber-500 text-[#002045] text-[10px] font-bold px-2 py-0.5 rounded-full">2</span>
                )}
              </Link>
            )
          })}
        </nav>
        <div className="px-4 py-6 border-t border-slate-100 space-y-1">
          <a href="#" className="text-slate-600 flex items-center gap-3 px-4 py-3 hover:bg-slate-50 rounded-lg transition-all">
            <Settings className="h-4 w-4" />
            <span>Pengaturan</span>
          </a>
          <a href="#" className="text-red-500 flex items-center gap-3 px-4 py-3 hover:bg-red-50 rounded-lg transition-all">
            <LogOut className="h-4 w-4" />
            <span>Keluar</span>
          </a>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="ml-64 pt-16 min-h-screen">
        <div className="p-6 max-w-[1280px] mx-auto">
          {/* Error State */}
          {error && (
            <Alert className="mb-6 bg-red-50 border-red-200">
              <AlertCircle className="h-4 w-4 text-red-500" />
              <AlertDescription className="text-red-700">
                {error}
                <Button
                  onClick={() => fetchData(true)}
                  variant="outline"
                  size="sm"
                  className="ml-4 border-red-300 text-red-600 hover:bg-red-100"
                >
                  <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                  Coba Lagi
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {/* Loading State */}
          {loading && (
            <div className="space-y-6">
              <div className="mb-6">
                <Skeleton className="h-10 w-64 mb-2" />
                <Skeleton className="h-5 w-96" />
              </div>
              <Skeleton className="h-32 w-full rounded-xl" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-40 rounded-xl" />
                ))}
              </div>
            </div>
          )}

          {/* Content */}
          {!loading && (
            <>
              {/* Header Section */}
              <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h1 className="text-4xl font-bold text-[#002045] mb-2">Ringkasan Inovasi OPD</h1>
                  <p className="text-lg text-slate-500">
                    Selamat datang kembali, Admin {user?.opd || 'Dinas'}. Berikut status terkini inisiatif inovasi Anda.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={() => fetchData(true)}
                    variant="outline"
                    className="border-slate-300 px-4 py-2.5 rounded-lg flex items-center gap-2 text-[#002045] font-medium hover:bg-[#f1f4f6] transition-colors shadow-sm"
                  >
                    <Download className="h-4 w-4" />
                    Export Laporan
                  </Button>
                </div>
              </div>

              {/* Smart Summary Widget */}
              <div className="mb-6 rounded-2xl p-6 text-white relative overflow-hidden shadow-lg bg-gradient-to-br from-[#002045] to-[#1960a3]">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
                  <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm flex-shrink-0">
                    <Brain className="h-12 w-12" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-[#d3e4ff]">Smart Summary</span>
                      <span className="px-2 py-0.5 bg-green-500 text-[10px] font-bold rounded-full">AI Live</span>
                    </div>
                    <h2 className="text-xl font-bold mb-3">Performa Portofolio Inovasi Anda Meningkat</h2>
                    <p className="text-sm opacity-90 leading-relaxed max-w-4xl">
                      Berdasarkan analisis terkini, {user?.opd || 'OPD'} memiliki <strong>{metrics[0]?.value || '0'} inovasi</strong> dengan rata-rata skor {statistics?.evaluations.averageScore.toFixed(1) || '0'}. 
                      {metrics.find((m) => m.title === 'Revisi')?.value !== '00' && (
                        <> Terdapat <strong>{metrics.find((m) => m.title === 'Revisi')?.value} inovasi</strong> yang memerlukan perhatian segera.</>
                      )}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Button className="bg-white text-[#002045] px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-[#d3e4ff] transition-colors">
                      Analisis Lengkap
                    </Button>
                  </div>
                </div>
              </div>

              {/* Metrics Bento Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                {metrics.length > 0 ? metrics.map((metric, index) => {
                  const Icon = metric.icon
                  return (
                    <Card key={index} className={`bg-white p-6 rounded-xl shadow-[0_2px_4px_rgba(0,32,69,0.1)] border-t-4 ${metric.borderColor} hover:shadow-[0_8px_16px_rgba(0,32,69,0.12)] transition-all`}>
                      <CardContent className="p-0">
                        <div className="flex justify-between items-start mb-4">
                          <div className={`p-2 ${metric.bgColor} rounded-lg`}>
                            <Icon className="h-5 w-5" style={{ color: metric.color }} />
                          </div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                            {metric.title}
                          </span>
                        </div>
                        <p className="text-3xl font-bold text-[#002045]">{metric.value}</p>
                        {metric.change && (
                          <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-green-500" />
                            <span className="font-bold text-green-600">{metric.change}</span> {metric.period}
                          </p>
                        )}
                        {metric.description && (
                          <p className={`text-xs mt-2 ${metric.borderColor === 'border-red-500' ? 'text-red-500 font-medium' : 'text-slate-500'}`}>
                            {metric.description}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  )
                }) : (
                  [1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-40 rounded-xl" />
                  ))
                )}
              </div>

              {/* Lower Section: AI Recommendations & Table */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start mb-6">
                {/* AI Recommendations */}
                <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-[#f1f4f6]">
                    <div className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-[#002045]" />
                      <h3 className="text-lg font-semibold text-[#002045]">Rekomendasi AI</h3>
                    </div>
                    <span className="text-[10px] font-bold bg-[#002045] text-white px-2 py-0.5 rounded">Skor Kemajuan</span>
                  </div>
                  <div className="p-6 space-y-4">
                    {aiRecommendations.length > 0 ? aiRecommendations.map((rec, index) => (
                      <div key={index} className={`p-3 bg-slate-50 rounded-lg border-l-4 ${rec.color} group hover:bg-slate-100 transition-colors`}>
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#002045] transition-colors">
                            {rec.title}
                          </h4>
                          <span className={`text-[10px] font-bold ${rec.textColor}`}>{rec.points}</span>
                        </div>
                        <p className="text-xs text-slate-600 mb-3">{rec.description}</p>
                        <Button variant="ghost" className={`text-[10px] font-bold ${rec.textColor} flex items-center gap-1 hover:underline p-0 h-auto`}>
                          {rec.action}
                        </Button>
                      </div>
                    )) : (
                      <p className="text-sm text-slate-500 text-center py-4">Tidak ada rekomendasi saat ini</p>
                    )}
                  </div>
                </div>

                {/* Innovation Table */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold text-[#002045]">Daftar Inovasi Aktif</h3>
                      <p className="text-xs text-slate-500 mt-1">Daftar inisiatif yang sedang berjalan di OPD Anda</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex border border-slate-200 rounded-lg p-1 bg-slate-50">
                        <Button size="sm" variant="ghost" className="px-3 py-1 text-xs font-bold bg-white shadow-sm rounded-md text-[#002045] hover:bg-white">
                          Semua
                        </Button>
                        <Button size="sm" variant="ghost" className="px-3 py-1 text-xs font-bold text-slate-500 hover:text-slate-700 hover:bg-slate-100">
                          Tertunda
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-[#002045] font-bold text-xs uppercase tracking-wider">
                          <th className="px-6 py-4">Judul Inovasi</th>
                          <th className="px-6 py-4">Kategori</th>
                          <th className="px-6 py-4">Skor (IID)</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4 text-center">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {innovationsWithScores.length > 0 ? innovationsWithScores.map((innovation, index) => (
                          <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-4">
                              <p className="font-semibold text-sm text-slate-900">{innovation.name}</p>
                              <p className="text-[10px] text-slate-400">ID: {innovation.id}</p>
                            </td>
                            <td className="px-6 py-4 text-xs font-medium text-slate-600">{innovation.category}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-[#002045]">{innovation.score}</span>
                                <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                  <div className={`h-full ${innovation.scoreColor}`} style={{ width: `${innovation.score}%` }}></div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${innovation.statusColor}`}>
                                {innovation.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-center">
                              {innovation.needsEdit ? (
                                <Button size="icon" variant="ghost" className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                  <Edit className="h-5 w-5" />
                                </Button>
                              ) : (
                                <Button size="icon" variant="ghost" className="p-2 text-slate-400 hover:text-[#002045] transition-colors">
                                  <Eye className="h-5 w-5" />
                                </Button>
                              )}
                            </td>
                          </tr>
                        )) : (
                          <tr>
                            <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                              <p className="text-sm">Belum ada inovasi yang diajukan</p>
                              <Button onClick={handleCreateInnovation} className="mt-4 bg-[#002045] text-white px-6 py-2 rounded-lg font-medium text-sm">
                                Buat Inovasi Baru
                              </Button>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div className="p-4 bg-slate-50 flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-medium">
                      Menampilkan {innovationsWithScores.length} dari {metrics[0]?.value || '0'} Inovasi
                    </span>
                    <div className="flex gap-1">
                      <Button size="icon" variant="outline" className="p-1.5 rounded bg-white border-slate-200 text-slate-400 hover:text-[#002045] transition-colors">
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="outline" className="p-1.5 rounded bg-white border-slate-200 text-slate-400 hover:text-[#002045] transition-colors">
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Quote / Inspiration */}
              <div className="mt-6 p-8 rounded-2xl bg-[#002045] text-white flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
                <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                  <Rocket className="h-[320px] w-[320px]" />
                </div>
                <div className="flex-1 z-10">
                  <h2 className="text-2xl font-bold mb-3">Semangat Pinisi: Berlayar Mencapai Inovasi</h2>
                  <p className="text-lg opacity-80 max-w-2xl leading-relaxed">
                    Kabupaten Bulukumba berkomitmen untuk terus mendorong transformasi digital melalui inisiatif OPD. Setiap inovasi Anda adalah langkah besar bagi kesejahteraan masyarakat kita.
                  </p>
                </div>
                <div className="z-10 flex-shrink-0">
                  <Button 
                    onClick={handleCreateInnovation}
                    className="bg-[#cba72f] text-white px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg"
                  >
                    Mulai Ide Baru
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

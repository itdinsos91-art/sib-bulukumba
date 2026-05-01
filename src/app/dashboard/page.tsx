'use client'

import { useState, useEffect } from 'react'
import { Search, Bell, HelpCircle, Settings, LogOut, Support, TrendingUp, Lightbulb, BarChart3, FileText, Settings as SettingsIcon, PlusCircle, Download, Calendar, Award, CheckCircle, Clock, XCircle, MessageSquare, Mail, Users, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

interface StatisticsData {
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
      Draft: number
      Submitted: number
      Approved: number
      Rejected: number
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
    createdAt: string
  }>
}

interface ApiResponse {
  success: boolean
  statistics?: StatisticsData
  error?: string
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('ringkasan')
  const [statistics, setStatistics] = useState<StatisticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchStatistics() {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch('/api/statistics')
        const data: ApiResponse = await response.json()

        if (data.success && data.statistics) {
          setStatistics(data.statistics)
        } else {
          setError(data.error || 'Failed to fetch statistics')
        }
      } catch (err) {
        setError('An error occurred while fetching statistics')
        console.error('Error fetching statistics:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchStatistics()
  }, [])

  const navItems = [
    { id: 'ringkasan', label: 'Ringkasan', icon: TrendingUp },
    { id: 'proyek', label: 'Proyek Inovasi', icon: Lightbulb },
    { id: 'analitik', label: 'Analitik Data', icon: BarChart3 },
    { id: 'laporan', label: 'Laporan Publik', icon: FileText },
    { id: 'user-management', label: 'Manajemen Pengguna', icon: Users, link: '/dashboard/user-management' },
    { id: 'audit-logs', label: 'Audit Logs', icon: Shield, link: '/dashboard/audit-logs' },
    { id: 'pesan', label: 'Pesan', icon: Mail, link: '/messages' },
    { id: 'pengaturan', label: 'Pengaturan Sistem', icon: SettingsIcon },
  ]

  // Format number with commas
  const formatNumber = (num: number): string => {
    return num.toLocaleString('id-ID')
  }

  // Get metrics from statistics or fallback values
  const metrics = [
    {
      title: 'Total Inovasi',
      value: statistics ? formatNumber(statistics.innovations.total) : '0',
      change: '+12%',
      changeColor: 'emerald' as const,
      icon: Lightbulb,
      color: '#1A365D',
      bgColor: 'bg-[#1A365D]/5',
      status: ''
    },
    {
      title: 'Menunggu Verifikasi',
      value: statistics ? formatNumber(statistics.innovations.byStatus['Uji Coba']) : '0',
      change: statistics && statistics.innovations.byStatus['Uji Coba'] > 0 ? 'Mendesak' : '-',
      changeColor: 'amber' as const,
      icon: Clock,
      color: '#cba72f',
      bgColor: 'bg-amber-100',
      status: ''
    },
    {
      title: 'Inovasi Terverifikasi',
      value: statistics ? formatNumber(statistics.innovations.byStatus['Implementasi'] + statistics.innovations.byStatus['Selesai']) : '0',
      change: 'Aktif',
      changeColor: 'emerald' as const,
      icon: CheckCircle,
      color: '#1960a3',
      bgColor: 'bg-blue-100',
      status: ''
    },
    {
      title: 'Rata-rata Skor IGA',
      value: statistics ? statistics.evaluations.averageScore.toFixed(1) : '0.0',
      change: 'Nasional',
      changeColor: 'amber' as const,
      icon: Award,
      color: '#D4AF37',
      bgColor: 'bg-yellow-100',
      status: ''
    }
  ]

  const chartData = [
    { month: 'JAN', value: 40, isActive: false },
    { month: 'FEB', value: 55, isActive: false },
    { month: 'MAR', value: 45, isActive: false },
    { month: 'APR', value: 75, isActive: false },
    { month: 'MEI', value: 90, isActive: false },
    { month: 'JUN', value: 100, isActive: true },
    { month: 'JUL', value: 80, isActive: false },
    { month: 'AGU', value: 65, isActive: false },
  ]

  // Get top OPDs from statistics or fallback to empty array
  const topOPDs = statistics && statistics.opds.top.length > 0
    ? statistics.opds.top.slice(0, 5).map((opd, index) => {
        const rank = index + 1
        const isTop = rank === 1
        return {
          rank,
          name: opd.opd,
          innovations: `${opd.count} Inovasi Terdaftar`,
          score: isTop ? '92.8' : (90 - rank * 2).toFixed(1),
          color: isTop ? 'bg-yellow-50' : 'bg-slate-50',
          textColor: isTop ? 'text-[#D4AF37]' : 'text-slate-400'
        }
      })
    : []

  // Helper function to format time relative to now
  const formatRelativeTime = (dateString: string): string => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 60) {
      return `Hari ini, ${date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}`
    } else if (diffHours < 24) {
      return `Hari ini, ${date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}`
    } else if (diffDays === 1) {
      return `Kemarin, ${date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}`
    } else {
      return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
    }
  }

  // Helper function to get status from action
  const getStatusFromAction = (action: string, entity: string): { status: string; color: 'emerald' | 'amber' | 'red' } => {
    if (action === 'CREATE') return { status: 'Dibuat', color: 'emerald' }
    if (action === 'UPDATE') return { status: 'Diperbarui', color: 'amber' }
    if (action === 'DELETE') return { status: 'Dihapus', color: 'red' }
    if (action === 'LOGIN') return { status: 'Login', color: 'emerald' }
    if (action === 'LOGOUT') return { status: 'Logout', color: 'amber' }
    if (action === 'UPLOAD') return { status: 'Diunggah', color: 'emerald' }
    if (action === 'DOWNLOAD') return { status: 'Diunduh', color: 'amber' }
    return { status: action, color: 'emerald' }
  }

  // Get recent activities from statistics or fallback to empty array
  const recentActivities = statistics && statistics.activities.length > 0
    ? statistics.activities.slice(0, 5).map(activity => {
        const { status, color } = getStatusFromAction(activity.action, activity.entity)
        return {
          id: activity.entity === 'Innovation' ? `#${activity.id.substring(0, 8)}` : activity.id.substring(0, 12),
          name: activity.description || `${activity.action} ${activity.entity}`,
          opd: activity.user.name,
          status,
          statusColor: color,
          time: formatRelativeTime(activity.createdAt)
        }
      })
    : []

  const getStatusBadge = (status: string, color: string) => {
    const colors = {
      emerald: 'bg-emerald-50 text-emerald-700',
      amber: 'bg-amber-50 text-amber-700',
      red: 'bg-red-50 text-red-700',
    }
    return (
      <span className={`px-3 py-1 ${colors[color as keyof typeof colors] || colors.emerald} text-[10px] font-bold rounded-full uppercase tracking-wider`}>
        {status}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-[#1A365D] flex flex-col py-6 shadow-2xl border-r border-white/10 z-50">
        {/* Logo */}
        <div className="px-6 mb-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center p-1 shadow-inner">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#1A365D]">
              {/* Pinisi boat icon */}
              <path
                fill="currentColor"
                d="M50 10L30 30H20V40H30V70H20V80H80V70H70V40H80V30H70L50 10ZM35 35H65V70H35V35Z"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-white font-bold text-sm tracking-wider uppercase leading-none">Kab. Bulukumba</h2>
            <p className="text-slate-300/80 text-xs mt-1">Portal Inovasi</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            const hasLink = 'link' in item
            return (
              <Link
                key={item.id}
                href={hasLink ? (item as any).link : '#'}
                onClick={(e) => {
                  if (!hasLink) {
                    e.preventDefault()
                    setActiveTab(item.id)
                  }
                }}
                className={`flex items-center px-4 py-3 transition-all duration-200 rounded-lg ${
                  isActive
                    ? 'bg-white/10 text-white border-l-4 border-[#D4AF37]'
                    : 'text-slate-300/80 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`mr-3 h-5 w-5 ${isActive ? 'text-white' : ''}`} />
                <span className="text-sm font-medium">{item.label}</span>
                {item.id === 'pesan' && (
                  <span className="ml-auto bg-amber-500 text-[#1A365D] text-[10px] font-bold px-2 py-0.5 rounded-full">3</span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="px-6 mt-auto space-y-4">
          <button className="w-full bg-[#D4AF37] hover:bg-[#B8962E] text-[#1A365D] font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-95">
            <PlusCircle className="h-5 w-5" />
            <span className="text-xs uppercase tracking-wider">Tambah Inovasi Baru</span>
          </button>
          <div className="border-t border-white/10 pt-4 space-y-1">
            <a href="#" className="text-slate-300/80 hover:text-white flex items-center py-2 transition-colors">
              <Support className="mr-3 h-4 w-4" />
              <span className="text-sm">Bantuan</span>
            </a>
            <a href="#" className="text-red-400 hover:text-red-300 flex items-center py-2 transition-colors">
              <LogOut className="mr-3 h-4 w-4" />
              <span className="text-sm">Keluar</span>
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="ml-64 flex-1">
        {/* Top Bar */}
        <header className="fixed top-0 left-64 right-0 h-16 bg-white border-b border-slate-200 flex justify-between items-center px-8 z-40 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                className="pl-10 pr-4 py-2 bg-slate-50 border-slate-200 text-sm focus:ring-2 focus:ring-[#1A365D] focus:border-transparent"
                placeholder="Cari data inovasi..."
              />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 border-r border-slate-200 pr-6">
              <button className="text-slate-500 hover:bg-slate-50 p-2 rounded-full transition-colors relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <button className="text-slate-500 hover:bg-slate-50 p-2 rounded-full transition-colors">
                <HelpCircle className="h-5 w-5" />
              </button>
              <button className="text-slate-500 hover:bg-slate-50 p-2 rounded-full transition-colors">
                <Settings className="h-5 w-5" />
              </button>
            </div>
            <div className="flex items-center gap-3 ml-2">
              <div className="text-right">
                <p className="text-sm font-bold text-[#1A365D] leading-none">Admin Utama</p>
                <p className="text-[10px] text-slate-500 font-medium uppercase mt-1">Super Administrator</p>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-[#1A365D]/10 bg-slate-100 flex items-center justify-center">
                <UserIcon />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="pt-16 p-10 min-h-screen">
          {/* Header */}
          <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h1 className="text-3xl font-bold text-[#1A365D] mb-2">Dashboard Eksekutif</h1>
              <p className="text-slate-600 text-lg max-w-2xl">
                Ringkasan performa inovasi daerah Kabupaten Bulukumba periode tahun anggaran 2024.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <Calendar className="h-4 w-4" />
                <span>Jan 2024 - Des 2024</span>
              </Button>
              <Button className="bg-[#1A365D] hover:bg-[#002045] text-white gap-2">
                <Download className="h-4 w-4" />
                <span>Unduh Laporan</span>
              </Button>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#1A365D] mb-4"></div>
                <p className="text-slate-600">Memuat data statistik...</p>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-10">
              <div className="flex items-center gap-3">
                <XCircle className="h-6 w-6 text-red-600" />
                <div>
                  <h3 className="text-lg font-semibold text-red-900">Error Memuat Data</h3>
                  <p className="text-red-700">{error}</p>
                </div>
              </div>
              <Button
                onClick={() => window.location.reload()}
                className="mt-4 bg-red-600 hover:bg-red-700 text-white"
              >
                Coba Lagi
              </Button>
            </div>
          )}

          {/* Dashboard Content */}
          {!loading && !error && (
            <>
          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {metrics.map((metric, index) => {
              const Icon = metric.icon
              return (
                <Card key={index} className="overflow-hidden">
                  <div className={`border-t-4`} style={{ borderColor: metric.color }}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className={`p-2 ${metric.bgColor} rounded-lg`} style={{ color: metric.color }}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className={`text-xs font-bold ${
                          metric.changeColor === 'emerald' ? 'text-emerald-600 bg-emerald-50' : 
                          metric.changeColor === 'amber' ? 'text-amber-600 bg-amber-50' : 
                          'text-red-600 bg-red-50'
                        } px-2 py-1 rounded`}>
                          {metric.change}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                        {metric.title}
                      </p>
                      <h3 className="text-3xl font-bold text-[#1A365D] mt-1">{metric.value}</h3>
                    </CardContent>
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Charts and Top OPDs */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
            {/* Innovation Trends Chart */}
            <Card className="lg:col-span-2 overflow-hidden">
              <CardHeader className="px-8 py-6 border-b border-slate-100 flex flex-row justify-between items-center">
                <div>
                  <CardTitle className="text-xl text-[#1A365D]">Tren Proposal Inovasi Bulanan</CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#1A365D]" />
                  <span className="text-xs font-medium text-slate-500">Proposal Masuk</span>
                </div>
              </CardHeader>
              <CardContent className="p-8">
                <div className="h-[360px] flex flex-col justify-end">
                  <div className="flex items-end justify-between h-full gap-4">
                    {chartData.map((item, index) => (
                      <div key={index} className="flex flex-col items-center w-full gap-2 group">
                        <div
                          className={`w-full rounded-t-lg transition-all ${
                            item.isActive ? 'bg-[#1A365D] shadow-lg' : 'bg-slate-100 group-hover:bg-[#1A365D]/40'
                          }`}
                          style={{ height: `${item.value}%` }}
                        />
                        <span className={`text-[10px] font-bold ${item.isActive ? 'text-[#1A365D]' : 'text-slate-400'}`}>
                          {item.month}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top OPDs Performance */}
            <Card className="overflow-hidden">
              <CardHeader className="px-8 py-6 border-b border-slate-100 flex flex-row justify-between items-center">
                <CardTitle className="text-xl text-[#1A365D]">Top Performa OPD</CardTitle>
                <Award className="h-5 w-5 text-slate-300" />
              </CardHeader>
              <CardContent className="p-6">
                {topOPDs.length > 0 ? (
                  <>
                    <div className="space-y-6">
                      {topOPDs.map((opd, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full ${opd.color} ${opd.textColor} flex items-center justify-center font-bold text-xs`}>
                              {opd.rank}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">{opd.name}</p>
                              <p className="text-[10px] text-slate-500">{opd.innovations}</p>
                            </div>
                          </div>
                          <span className="text-sm font-bold text-[#1A365D]">{opd.score}</span>
                        </div>
                      ))}
                    </div>
                    <Button variant="ghost" className="w-full mt-8 py-3 text-sm font-bold text-[#1A365D] bg-slate-50 hover:bg-slate-100 border border-dashed border-slate-200">
                      Lihat Semua Peringkat
                    </Button>
                  </>
                ) : (
                  <div className="text-center py-10">
                    <p className="text-slate-500 text-sm">Belum ada data OPD</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Recent Activities Table */}
          <Card className="overflow-hidden">
            <CardHeader className="px-8 py-6 border-b border-slate-100 flex flex-row justify-between items-center">
              <div>
                <CardTitle className="text-xl text-[#1A365D]">Aktivitas Verifikasi Terbaru</CardTitle>
                <CardDescription className="text-xs text-slate-500 mt-1">
                  Update terakhir: 15 menit yang lalu
                </CardDescription>
              </div>
              <Button variant="link" className="text-[#1A365D] text-sm font-bold p-0 h-auto">
                Kelola Semua Verifikasi
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              {recentActivities.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50">
                        <th className="px-8 py-4 text-xs font-bold text-slate-600 tracking-widest uppercase">ID Inovasi</th>
                        <th className="px-8 py-4 text-xs font-bold text-slate-600 tracking-widest uppercase">Nama Proyek Inovasi</th>
                        <th className="px-8 py-4 text-xs font-bold text-slate-600 tracking-widest uppercase">OPD Pengusul</th>
                        <th className="px-8 py-4 text-xs font-bold text-slate-600 tracking-widest uppercase">Status</th>
                        <th className="px-8 py-4 text-xs font-bold text-slate-600 tracking-widest uppercase">Waktu Aktivitas</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {recentActivities.map((activity, index) => (
                        <tr key={index} className="hover:bg-slate-50 transition-colors">
                          <td className="px-8 py-4 font-mono text-sm font-bold text-[#1A365D]">{activity.id}</td>
                          <td className="px-8 py-4 font-medium text-slate-900">{activity.name}</td>
                          <td className="px-8 py-4 text-slate-600 text-sm">{activity.opd}</td>
                          <td className="px-8 py-4">{getStatusBadge(activity.status, activity.statusColor)}</td>
                          <td className="px-8 py-4 text-slate-500 text-sm">{activity.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-10">
                  <p className="text-slate-500 text-sm">Belum ada aktivitas tercatat</p>
                </div>
              )}
            </CardContent>
          </Card>
          </>
          )}
        </main>

        {/* Floating Chat Button */}
        <Link href="/messages" className="fixed bottom-10 right-10 z-50">
          <button className="w-14 h-14 bg-[#1A365D] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group">
            <MessageSquare className="h-6 w-6 group-hover:rotate-12 transition-transform" />
          </button>
        </Link>
      </div>
    </div>
  )
}

function UserIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 text-slate-500"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

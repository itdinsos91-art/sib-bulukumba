'use client'

import { useState } from 'react'
import { Search, Bell, HelpCircle, Settings, LogOut, Support, TrendingUp, Lightbulb, BarChart3, FileText, Settings as SettingsIcon, PlusCircle, Filter, Download, Clock, ChevronLeft, ChevronRight, Digital, Activity, School, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'

export default function VerificationPage() {
  const [activeTab, setActiveTab] = useState('proyek')

  const navItems = [
    { id: 'ringkasan', label: 'Ringkasan', icon: TrendingUp },
    { id: 'proyek', label: 'Proyek Inovasi', icon: Lightbulb },
    { id: 'analitik', label: 'Analitik Data', icon: BarChart3 },
    { id: 'laporan', label: 'Laporan Publik', icon: FileText },
    { id: 'pengaturan', label: 'Pengaturan Sistem', icon: SettingsIcon },
  ]

  const metrics = [
    {
      title: 'TOTAL PENDING',
      value: '24 Proposal',
      change: '+12%',
      icon: Clock,
      color: '#D4AF37',
      bgColor: 'bg-[#D4AF37]/10',
      borderColor: 'border-[#D4AF37]'
    },
    {
      title: 'DUE SOON',
      value: '05 Proposal',
      change: 'URGENT',
      icon: Clock,
      color: '#ba1a1a',
      bgColor: 'bg-red-100',
      borderColor: 'border-[#ba1a1a]',
      changeColor: 'text-red-600'
    },
  ]

  const proposals = [
    {
      id: 'PRO-2024-001',
      title: 'Sistem Monitoring Pertanian Terpadu (SIMPATI)',
      opd: 'Dinas Pertanian & Ketahanan Pangan',
      date: '24 Okt 2023',
      status: 'Pending',
      statusColor: 'bg-[#D4AF37]/10 text-[#735c00]',
      dotColor: 'bg-[#D4AF37]',
      icon: Digital,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      id: 'PRO-2024-002',
      title: 'Aplikasi Si-Bulukumba Sehat 2.0',
      opd: 'Dinas Kesehatan',
      date: '22 Okt 2023',
      status: 'Revision',
      statusColor: 'bg-blue-100 text-blue-600',
      dotColor: 'bg-blue-600',
      icon: Activity,
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600'
    },
    {
      id: 'PRO-2024-003',
      title: 'Portal Wisata Pinisi Digital',
      opd: 'Dinas Pariwisata',
      date: '21 Okt 2023',
      status: 'Pending',
      statusColor: 'bg-[#D4AF37]/10 text-[#735c00]',
      dotColor: 'bg-[#D4AF37]',
      icon: Globe,
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600'
    },
    {
      id: 'PRO-2024-004',
      title: 'Smart Classroom Inclusion',
      opd: 'Dinas Pendidikan dan Kebudayaan',
      date: '19 Okt 2023',
      status: 'Pending',
      statusColor: 'bg-[#D4AF37]/10 text-[#735c00]',
      dotColor: 'bg-[#D4AF37]',
      icon: School,
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#1A365D]'
    },
  ]

  const getStatusBadge = (status: string, color: string, dotColor: string) => (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></span>
      {status}
    </span>
  )

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-[#1A365D] flex flex-col py-6 shadow-2xl border-r border-white/10 z-50">
        {/* Logo */}
        <div className="px-6 mb-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
            <SettingsIcon className="h-5 w-5 text-[#D4AF37]" />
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
            return (
              <a
                key={item.id}
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  setActiveTab(item.id)
                }}
                className={`flex items-center gap-3 px-4 py-3 transition-all duration-200 rounded-lg ${
                  isActive
                    ? 'bg-white/10 text-white border-l-4 border-[#D4AF37] font-semibold rounded-r-lg'
                    : 'text-slate-300/80 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-white' : ''}`} />
                <span className="text-sm font-medium">{item.label}</span>
              </a>
            )
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="mt-auto px-3 space-y-1">
          <button className="w-full mb-4 py-2.5 px-4 bg-[#D4AF37] text-[#1A365D] font-bold text-sm rounded-lg hover:bg-[#c4a132] transition-colors flex items-center justify-center gap-2 active:scale-95">
            <PlusCircle className="h-5 w-5" />
            <span className="text-xs uppercase tracking-wider">Tambah Inovasi Baru</span>
          </button>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-300/80 hover:text-white hover:bg-white/5 transition-all duration-200 rounded-lg">
            <Support className="h-4 w-4" />
            <span className="text-sm">Bantuan</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-300/80 hover:text-white hover:bg-white/5 transition-all duration-200 rounded-lg">
            <LogOut className="h-4 w-4" />
            <span className="text-sm">Keluar</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 ml-64 flex flex-col">
        {/* Top Bar */}
        <header className="flex justify-between items-center px-6 h-16 w-full bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-full text-sm focus:ring-2 focus:ring-[#1A365D]/20"
                placeholder="Cari inovasi atau OPD..."
              />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 border-r border-slate-200 pr-6">
              <button className="text-slate-500 hover:bg-slate-50 p-2 rounded-full transition-colors active:scale-95">
                <Bell className="h-5 w-5" />
              </button>
              <button className="text-slate-500 hover:bg-slate-50 p-2 rounded-full transition-colors active:scale-95">
                <HelpCircle className="h-5 w-5" />
              </button>
              <button className="text-slate-500 hover:bg-slate-50 p-2 rounded-full transition-colors active:scale-95">
                <Settings className="h-5 w-5" />
              </button>
            </div>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-[#1A365D]">Admin Verifikator</p>
                <p className="text-xs text-slate-500">BAPPEDA Bulukumba</p>
              </div>
              <div className="w-10 h-10 rounded-full object-cover border-2 border-[#1A365D]/10 bg-slate-100 flex items-center justify-center">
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
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 max-w-[1280px] mx-auto w-full">
          {/* Header */}
          <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-[#1A365D] mb-2">Manajemen Verifikasi</h1>
              <p className="text-base text-slate-600">
                Kelola dan tinjau usulan proposal inovasi dari Organisasi Perangkat Daerah.
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                <span className="text-xs font-semibold tracking-wider">FILTER</span>
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                <span className="text-xs font-semibold tracking-wider">EKSPOR DATA</span>
              </Button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {metrics.map((metric, index) => {
              const Icon = metric.icon
              if (metric.title === 'DUE SOON') {
                return (
                  <Card key={index} className={`border-t-2 ${metric.borderColor}`}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className={`p-2 ${metric.bgColor} rounded-lg text-${metric.color}`}>
                          <Icon className="h-5 w-5" style={{ color: metric.color }} />
                        </div>
                        <span className={`text-xs font-semibold tracking-wider ${metric.changeColor || 'text-amber-600'}`}>
                          {metric.change}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                        {metric.title}
                      </p>
                      <h3 className="text-2xl font-bold text-[#1A365D]">{metric.value}</h3>
                    </CardContent>
                  </Card>
                )
              } else {
                return (
                  <Card key={index} className={`border-t-2 ${metric.borderColor}`}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className={`p-2 ${metric.bgColor} rounded-lg`} style={{ color: metric.color }}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-semibold tracking-wider text-amber-600">
                          {metric.change}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                        {metric.title}
                      </p>
                      <h3 className="text-2xl font-bold text-[#1A365D]">{metric.value}</h3>
                    </CardContent>
                  </Card>
                )
              }
            })}
            {/* Performance Card */}
            <Card className="border-t-2 border-[#1A365D] bg-[#1A365D] text-white relative overflow-hidden">
              <CardContent className="p-4 flex items-center">
                <div className="relative z-10">
                  <p className="text-xs font-semibold uppercase tracking-wider mb-1">Kinerja Verifikasi</p>
                  <h3 className="text-2xl font-bold mb-2">Target Bulanan tercapai 78%</h3>
                  <div className="w-64 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-[#D4AF37] w-[78%]"></div>
                  </div>
                </div>
                <BarChart3 className="absolute -right-4 -bottom-4 h-[120px] w-[120px] text-white/5 pointer-events-none" />
              </CardContent>
            </Card>
          </div>

          {/* Data Table */}
          <Card className="shadow-sm">
            {/* Table Header */}
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h4 className="text-lg font-semibold text-[#1A365D]">Daftar Usulan Inovasi</h4>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500">Urutkan:</span>
                <select className="text-sm border-none bg-transparent font-medium text-[#1A365D] focus:ring-0 cursor-pointer">
                  <option>Terbaru</option>
                  <option>Paling Mendesak</option>
                  <option>Abjad OPD</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#1A365D] border-b border-slate-100">
                      INNOVATION TITLE
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#1A365D] border-b border-slate-100">
                      SUBMITTING OPD
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#1A365D] border-b border-slate-100">
                      SUBMISSION DATE
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#1A365D] border-b border-slate-100">
                      STATUS
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#1A365D] border-b border-slate-100">
                      ACTIONS
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {proposals.map((proposal, index) => {
                    const Icon = proposal.icon
                    return (
                      <tr
                        key={index}
                        className={`hover:bg-slate-50 transition-colors group ${
                          index % 2 !== 0 ? 'bg-slate-50/50' : ''
                        }`}
                      >
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded ${proposal.iconBg} flex items-center justify-center`}>
                              <Icon className={`h-5 w-5 ${proposal.iconColor}`} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-[#1A365D]">{proposal.title}</p>
                              <p className="text-xs text-slate-500">ID: {proposal.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-slate-700">{proposal.opd}</td>
                        <td className="px-4 py-4 text-sm font-mono text-slate-500">{proposal.date}</td>
                        <td className="px-4 py-4">
                          {getStatusBadge(proposal.status, proposal.statusColor, proposal.dotColor)}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              size="sm"
                              className="bg-[#1A365D] text-white text-xs font-bold hover:bg-[#1A365D]/80 px-4 py-1.5 active:scale-95"
                            >
                              Verify
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-xs font-bold text-[#1A365D] px-3 py-1.5 active:scale-95"
                            >
                              Detail
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-slate-500">
                Menampilkan <span className="font-bold text-[#1A365D]">4</span> dari{' '}
                <span className="font-bold text-[#1A365D]">24</span> usulan
              </p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" disabled className="rounded-lg">
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button className="bg-[#1A365D] text-white text-sm font-bold rounded-lg px-4">1</Button>
                <Button variant="ghost" className="text-sm font-bold rounded-lg px-4 hover:bg-slate-100">2</Button>
                <Button variant="ghost" className="text-sm font-bold rounded-lg px-4 hover:bg-slate-100">3</Button>
                <Button variant="outline" size="icon" className="rounded-lg">
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </Card>
        </main>
      </div>
    </div>
  )
}

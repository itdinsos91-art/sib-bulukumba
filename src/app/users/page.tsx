'use client'

import { useState } from 'react'
import { Search, Bell, HelpCircle, Settings, LogOut, Support, TrendingUp, Lightbulb, BarChart3, FileText, Settings as SettingsIcon, PlusCircle, Filter, TrendingUp as TrendingUpIcon, UserPlus, ChevronLeft, ChevronRight, Edit, Trash2, VerifiedUser, History, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function UsersPage() {
  const [activeTab, setActiveTab] = useState('pengaturan')

  const navItems = [
    { id: 'ringkasan', label: 'Ringkasan', icon: TrendingUp },
    { id: 'proyek', label: 'Proyek Inovasi', icon: Lightbulb },
    { id: 'analitik', label: 'Analitik Data', icon: BarChart3 },
    { id: 'laporan', label: 'Laporan Publik', icon: FileText },
    { id: 'pengaturan', label: 'Pengaturan Sistem', icon: SettingsIcon },
  ]

  const stats = [
    {
      title: 'TOTAL PENGGUNA',
      value: '124',
      trend: '+5 bulan ini',
      icon: TrendingUpIcon,
      color: '#002045',
      borderColor: 'border-[#002045]'
    },
    {
      title: 'ADMIN OPD',
      value: '86',
      description: 'Tersebar di 42 OPD',
      color: '#D4AF37',
      borderColor: 'border-[#D4AF37]'
    },
    {
      title: 'EVALUATOR',
      value: '18',
      description: 'Tim Penilai Independen',
      color: '#1960a3',
      borderColor: 'border-[#1960a3]'
    },
    {
      title: 'PENGGUNA AKTIF',
      value: '112',
      progress: 90,
      color: '#002045',
      borderColor: 'border-slate-300'
    },
  ]

  const users = [
    {
      id: 1,
      initials: 'AS',
      name: 'Andi Saputra',
      email: 'andi.saputra@bulukumbakab.go.id',
      opd: 'Sekretariat Daerah',
      role: 'Super Admin',
      roleColor: 'bg-slate-100 text-[#002045]',
      status: 'Active',
      statusColor: 'bg-green-100 text-green-700',
      dotColor: 'bg-green-500',
      lastLogin: '12 Menit Lalu',
      avatarBg: 'bg-blue-200',
      avatarText: 'text-blue-800'
    },
    {
      id: 2,
      initials: 'RI',
      name: 'Rina Indriani',
      email: 'rina.dinkes@bulukumbakab.go.id',
      opd: 'Dinas Kesehatan',
      role: 'Admin OPD',
      roleColor: 'bg-blue-50 text-[#1960a3]',
      status: 'Active',
      statusColor: 'bg-green-100 text-green-700',
      dotColor: 'bg-green-500',
      lastLogin: '2 Jam Lalu',
      avatarBg: 'bg-blue-100',
      avatarText: 'text-blue-900'
    },
    {
      id: 3,
      initials: 'BM',
      name: 'Budi Mansyur',
      email: 'budi.m@evaluator.id',
      opd: 'Tim Penilai Nasional',
      role: 'Evaluator',
      roleColor: 'bg-amber-50 text-[#735c00]',
      status: 'Inactive',
      statusColor: 'bg-slate-100 text-slate-500',
      dotColor: 'bg-slate-400',
      lastLogin: '3 Hari Lalu',
      avatarBg: 'bg-amber-100',
      avatarText: 'text-amber-800'
    },
    {
      id: 4,
      initials: 'HK',
      name: 'Hasan Kurnia',
      email: 'hasan.k@bulukumbakab.go.id',
      opd: 'Bappeda Bulukumba',
      role: 'Admin OPD',
      roleColor: 'bg-blue-50 text-[#1960a3]',
      status: 'Active',
      statusColor: 'bg-green-100 text-green-700',
      dotColor: 'bg-green-500',
      lastLogin: 'Baru Saja',
      avatarBg: 'bg-blue-200',
      avatarText: 'text-blue-800'
    },
  ]

  const recentActivities = [
    {
      action: 'Admin Utama mengubah status Rina Indriani',
      time: '10 Menit Lalu',
      color: 'bg-[#002045]'
    },
    {
      action: 'Penambahan pengguna baru: Andi Saputra',
      time: '2 Jam Lalu',
      color: 'bg-[#1960a3]'
    },
    {
      action: 'Backup basis data pengguna sistem',
      time: 'Kemarin, 23:59',
      color: 'bg-slate-300'
    },
  ]

  const getStatusBadge = (status: string, color: string, dotColor: string) => (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></span>
      {status}
    </span>
  )

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-[#1A365D] flex flex-col py-6 shadow-2xl border-r border-white/10 z-50">
        {/* Logo */}
        <div className="px-6 mb-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center overflow-hidden">
            <img
              alt="Bulukumba Logo"
              className="w-8 h-8 object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2UBs5aO-HAT_VWuXfa6T6VzL2z5nY1F4G2kst4pu4ywBA75JnieWsR6SVD4oeX2dLGqRclq2chqm2r0rR5iajwl6yuzPYNxKbWNq0UQ3zIYpqiN3SN1zqdnUKmb1GjWVR-0PC4hNFyjBlXsG3lCXjzhw1IxB-MV3HuZT1woJ3zt0pVSKahbVwJdNvAtl842jwE2XBOleYsmxtu3m_gMihEivjAEPn4Q9n4mqKLHGHtpTGVBM3QM18KHLIfLx77PrNsdY68nNVg6M"
            />
          </div>
          <div>
            <h1 className="text-white font-bold text-sm tracking-wider uppercase leading-none">Kab. Bulukumba</h1>
            <p className="text-slate-300/80 text-xs mt-1">Portal Inovasi</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1">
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
                    ? 'bg-white/10 text-white border-l-4 border-[#D4AF37] font-semibold'
                    : 'text-slate-300/80 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-white' : ''}`} />
                <span className="text-sm font-medium">{item.label}</span>
              </a>
            )
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="px-4 mt-auto space-y-1 border-t border-white/10 pt-6">
          <button className="w-full bg-[#D4AF37] text-[#1A365D] font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 mb-4 hover:brightness-110 active:scale-95 duration-100 transition-all">
            <PlusCircle className="h-5 w-5" />
            <span className="text-xs uppercase tracking-wider">Tambah Inovasi Baru</span>
          </button>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-300/80 hover:bg-white/5 hover:text-white transition-all duration-200 rounded-lg">
            <Support className="h-4 w-4" />
            <span className="text-sm">Bantuan</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-white/5 hover:text-red-300 transition-all duration-200 rounded-lg">
            <LogOut className="h-4 w-4" />
            <span className="text-sm">Keluar</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="bg-white sticky top-0 z-40 h-16 w-full px-6 flex justify-between items-center border-b border-slate-200 shadow-sm">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-[#1A365D] placeholder-slate-400"
                placeholder="Cari nama, email, atau peran..."
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
              <HelpCircle className="h-5 w-5" />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
              <Settings className="h-5 w-5" />
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden xl:block">
                <p className="text-xs font-bold text-[#1A365D]">Admin Utama</p>
                <p className="text-[10px] text-slate-500">Super Admin</p>
              </div>
              <img
                alt="Admin User Avatar"
                className="w-10 h-10 rounded-full border-2 border-slate-100 object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuqWbKiH7KTz2msIeAEUyh3qrQdX-lKoTc5uJ07Mn0nsYmxUDeiMJ-WUOvEPzWGKHliJXRf7InG0jtTTcp6uBWGcxMZPLWsTba65OCIO3Q3MmRyRbPv3KkQglQAO1RHPzxVanWPs0td-5oZ2xjQ8eWZxEH7Y5at2Ln9TXJCeh6FxHEKT8EuBYmFHtLlBFjRmBF1xskRRnnm72lnkb9mN8dOjyxHQ7NJlk1X3zttMobRKaBnGudfNsoB5e-VEzh1bZJyI6aiz4mCjE"
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <section className="p-6 max-w-[1280px] w-full mx-auto flex-1">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-3xl font-bold text-[#002045]">Manajemen Pengguna</h2>
              <p className="text-base text-slate-500">
                Kelola akses sistem untuk Admin OPD, Evaluator, dan Super Admin.
              </p>
            </div>
            <Button className="bg-[#002045] text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 shadow-lg hover:shadow-xl transition-all active:scale-95">
              <UserPlus className="h-5 w-5" />
              <span>Tambah Pengguna Baru</span>
            </Button>
          </div>

          {/* Dashboard Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {stats.map((stat, index) => (
              <Card key={index} className={`border-t-2 ${stat.borderColor}`}>
                <CardContent className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    {stat.title}
                  </p>
                  <h3 className="text-2xl font-bold text-[#002045] mb-2">{stat.value}</h3>
                  {stat.trend && (
                    <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
                      <TrendingUpIcon className="h-3 w-3" />
                      <span>{stat.trend}</span>
                    </div>
                  )}
                  {stat.description && (
                    <p className="text-xs text-slate-400 mt-2">{stat.description}</p>
                  )}
                  {stat.progress !== undefined && (
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3">
                      <div
                        className="bg-green-500 h-1.5 rounded-full"
                        style={{ width: `${stat.progress}%` }}
                      ></div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Filters & Table Section */}
          <Card className="shadow-sm overflow-hidden mb-6">
            {/* Filters Bar */}
            <div className="p-6 border-b border-slate-100 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-slate-400" />
                <span className="text-sm font-semibold text-slate-700">Filter:</span>
              </div>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Semua OPD" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem>Semua OPD</SelectItem>
                  <SelectItem>Dinas Kesehatan</SelectItem>
                  <SelectItem>Dinas Pendidikan</SelectItem>
                  <SelectItem>Bappeda</SelectItem>
                  <SelectItem>Dinas Kominfo</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Semua Peran" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem>Semua Peran</SelectItem>
                  <SelectItem>Super Admin</SelectItem>
                  <SelectItem>Admin OPD</SelectItem>
                  <SelectItem>Evaluator</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Semua Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem>Semua Status</SelectItem>
                  <SelectItem>Aktif</SelectItem>
                  <SelectItem>Tidak Aktif</SelectItem>
                </SelectContent>
              </Select>
              <button className="text-sm text-[#1960a3] font-medium hover:underline ml-auto">
                Reset Filter
              </button>
            </div>

            {/* Table Content */}
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-[#002045] font-bold text-sm">
                    <th className="px-6 py-4">Pengguna</th>
                    <th className="px-6 py-4">OPD / Instansi</th>
                    <th className="px-6 py-4">Peran</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Terakhir Login</th>
                    <th className="px-6 py-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-full ${user.avatarBg} flex items-center justify-center ${user.avatarText} font-bold text-sm`}>
                            {user.initials}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-800">{user.name}</p>
                            <p className="text-xs text-slate-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 font-medium">
                        {user.opd}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${user.roleColor}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(user.status, user.statusColor, user.dotColor)}
                      </td>
                      <td className="px-6 py-4 text-xs font-mono text-slate-400">
                        {user.lastLogin}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-1.5 text-slate-400 hover:text-[#002045] transition-colors">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="p-1.5 text-slate-400 hover:text-red-500 transition-colors">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
              <p className="text-sm text-slate-500">
                Menampilkan <span className="font-bold text-slate-800">1 - 4</span> dari{' '}
                <span className="font-bold text-slate-800">124</span> pengguna
              </p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" disabled className="rounded-lg">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button className="w-10 h-10 bg-[#002045] text-white rounded-lg font-bold text-sm">1</Button>
                <Button variant="ghost" className="w-10 h-10 hover:bg-slate-50 text-slate-600 rounded-lg font-bold text-sm">2</Button>
                <Button variant="ghost" className="w-10 h-10 hover:bg-slate-50 text-slate-600 rounded-lg font-bold text-sm">3</Button>
                <span className="px-2 text-slate-300">...</span>
                <Button variant="ghost" className="w-10 h-10 hover:bg-slate-50 text-slate-600 rounded-lg font-bold text-sm">31</Button>
                <Button variant="outline" size="icon" className="rounded-lg">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Helpful Information (Bento Style) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {/* Security Guide Card */}
            <Card className="md:col-span-2 bg-[#1A365D] text-white relative overflow-hidden flex flex-col justify-center min-h-[240px]">
              <CardContent className="p-8 relative z-10">
                <h4 className="text-2xl font-bold mb-2">Panduan Keamanan Data</h4>
                <p className="text-slate-300 max-w-lg mb-6">
                  Pastikan setiap admin menggunakan kata sandi yang kuat dan tidak membagikan akun login kepada pihak lain untuk menjaga integritas data inovasi daerah.
                </p>
                <Button className="bg-[#D4AF37] text-[#002045] px-6 py-2.5 rounded-lg font-bold text-sm inline-flex items-center gap-2 hover:bg-[#c4a132]">
                  Baca Selengkapnya
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardContent>
              <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
              <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-20 pointer-events-none">
                <VerifiedUser className="h-[160px] w-[160px]" />
              </div>
            </Card>

            {/* Activity Log Card */}
            <Card className="bg-slate-50 rounded-2xl border border-slate-200">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4">
                  <History className="h-6 w-6 text-[#1960a3]" />
                </div>
                <h4 className="text-[#002045] font-bold mb-2">Log Aktivitas Terakhir</h4>
                <ul className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <li key={index} className="flex gap-3">
                      <div className={`w-1.5 h-1.5 rounded-full mt-1.5 ${activity.color}`}></div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">{activity.action}</p>
                        <p className="text-[10px] text-slate-500">{activity.time}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-auto px-6 py-6 text-center text-slate-400 text-xs font-medium border-t border-slate-100 bg-white">
          © 2024 Pemerintah Kabupaten Bulukumba - Portal Manajemen Inovasi Daerah. Seluruh hak cipta dilindungi.
        </footer>
      </main>
    </div>
  )
}

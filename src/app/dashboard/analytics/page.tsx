'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { TrendingUp, TrendingDown, Users, Award, FileText, BarChart3, Calendar, Download, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

export default function AnalyticsDashboardPage() {
  const [timeRange, setTimeRange] = useState('30days');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  const timeRanges = [
    { value: '7days', label: '7 Hari' },
    { value: '30days', label: '30 Hari' },
    { value: '90days', label: '90 Hari' },
    { value: '1year', label: '1 Tahun' },
    { value: 'all', label: 'Semua Waktu' },
  ];

  const metrics = [
    {
      title: 'Total Inovasi',
      value: '1,248',
      change: 124,
      changePercent: '+12.5%',
      trend: 'up',
      icon: FileText,
      color: '#1A365D',
      bgColor: 'bg-[#1A365D]/10',
    },
    {
      title: 'Pengguna Aktif',
      value: '342',
      change: 28,
      changePercent: '+8.9%',
      trend: 'up',
      icon: Users,
      color: '#1960a3',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Rata-rata Skor',
      value: '84.5',
      change: -2.3,
      changePercent: '-2.7%',
      trend: 'down',
      icon: Award,
      color: '#D4AF37',
      bgColor: 'bg-yellow-100',
    },
    {
      title: 'Penilaian Selesai',
      value: '892',
      change: 45,
      changePercent: '+5.3%',
      trend: 'up',
      icon: BarChart3,
      color: '#16a34a',
      bgColor: 'bg-green-100',
    },
  ];

  const categoryData = [
    { name: 'Digital', value: 245, percentage: 19.6, color: '#1A365D' },
    { name: 'Sosial', value: 198, percentage: 15.9, color: '#1960a3' },
    { name: 'Governance', value: 176, percentage: 14.1, color: '#16a34a' },
    { name: 'Environment', value: 134, percentage: 10.7, color: '#D4AF37' },
    { name: 'Kesehatan', value: 287, percentage: 23.0, color: '#dc2626' },
    { name: 'Pendidikan', value: 208, percentage: 16.7, color: '#ea580c' },
  ];

  const topOPDs = [
    { rank: 1, name: 'Dinas Kesehatan', innovations: 24, score: 92.8, change: '+5.2' },
    { rank: 2, name: 'Diskominfo', innovations: 18, score: 88.5, change: '+3.1' },
    { rank: 3, name: 'Dinas Pendidikan', innovations: 15, score: 85.2, change: '+1.8' },
    { rank: 4, name: 'RSUD H.A. Sultan', innovations: 12, score: 82.4, change: '-0.5' },
    { rank: 5, name: 'Dinas Kependudukan', innovations: 10, score: 79.6, change: '+2.3' },
  ];

  const monthlyData = [
    { month: 'Jan', innovations: 85, evaluations: 72, users: 28 },
    { month: 'Feb', innovations: 98, evaluations: 84, users: 32 },
    { month: 'Mar', innovations: 112, evaluations: 95, users: 38 },
    { month: 'Apr', innovations: 145, evaluations: 118, users: 45 },
    { month: 'Mei', innovations: 168, evaluations: 142, users: 52 },
    { month: 'Jun', innovations: 156, evaluations: 135, users: 48 },
    { month: 'Jul', innovations: 134, evaluations: 128, users: 42 },
    { month: 'Agu', innovations: 125, evaluations: 115, users: 40 },
    { month: 'Sep', innovations: 142, evaluations: 130, users: 46 },
    { month: 'Okt', innovations: 178, evaluations: 155, users: 55 },
    { month: 'Nov', innovations: 165, evaluations: 148, users: 50 },
    { month: 'Des', innovations: 190, evaluations: 168, users: 58 },
  ];

  const maxValue = Math.max(...monthlyData.map(d => Math.max(d.innovations, d.evaluations)));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#1A365D] text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center text-gray-300 hover:text-white transition-colors"
            >
              ← Kembali ke Dashboard
            </Link>
            <div className="flex items-center gap-4">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-40 bg-white text-[#1A365D]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {timeRanges.map(range => (
                    <SelectItem key={range.value} value={range.value}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" className="bg-white text-[#1A365D] hover:bg-gray-100">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2">Analitik Data</h1>
          <p className="text-gray-300">
            Analisis mendalam tentang performa inovasi dan statistik sistem
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-20 text-gray-500">
            Memuat data analitik...
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {metrics.map((metric, index) => {
                const Icon = metric.icon;
                const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown;
                return (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-3 ${metric.bgColor} rounded-lg`} style={{ color: metric.color }}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <Badge
                          variant={metric.trend === 'up' ? 'default' : 'secondary'}
                          className={`gap-1 ${metric.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                        >
                          <TrendIcon className="h-3 w-3" />
                          {metric.changePercent}
                        </Badge>
                      </div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                        {metric.title}
                      </p>
                      <h3 className="text-3xl font-bold text-[#1A365D] mb-2">{metric.value}</h3>
                      <div className="flex items-center gap-2 text-sm">
                        {metric.trend === 'up' ? (
                          <span className="text-green-600 font-medium">
                            +{metric.change} periode ini
                          </span>
                        ) : (
                          <span className="text-red-600 font-medium">
                            {metric.change} periode ini
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle>Distribusi Kategori</CardTitle>
                  <CardDescription>
                    Inovasi berdasarkan kategori
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {categoryData.map((category, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium">{category.name}</span>
                          <span className="text-gray-600">{category.value} inovasi</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="h-3 rounded-full transition-all"
                            style={{
                              width: `${category.percentage}%`,
                              backgroundColor: category.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top 5 OPD Terbaik</CardTitle>
                  <CardDescription>
                    Berdasarkan rata-rata skor inovasi
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topOPDs.map((opd, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                              index === 0 ? 'bg-[#D4AF37]' : 'bg-[#1A365D]'
                            }`}
                          >
                            {opd.rank}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{opd.name}</p>
                            <p className="text-xs text-gray-500">{opd.innovations} inovasi</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg text-[#1A365D]">{opd.score}</p>
                          <p
                            className={`text-xs font-medium ${
                              opd.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                            }`}
                          >
                            {opd.change}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Tren Bulanan</CardTitle>
                    <CardDescription>
                      Perbandingan inovasi dan penilaian per bulan
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#1A365D]" />
                      <span className="text-xs text-gray-600">Inovasi</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#1960a3]" />
                      <span className="text-xs text-gray-600">Penilaian</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <div className="flex items-end justify-between h-full gap-2">
                    {monthlyData.map((data, index) => (
                      <div key={index} className="flex flex-col items-center w-full gap-2">
                        <div className="w-full flex gap-1">
                          <div
                            className="flex-1 rounded-t transition-all hover:opacity-80"
                            style={{
                              height: `${(data.innovations / maxValue) * 100}%`,
                              backgroundColor: '#1A365D',
                            }}
                          ></div>
                          <div
                            className="flex-1 rounded-t transition-all hover:opacity-80"
                            style={{
                              height: `${(data.evaluations / maxValue) * 100}%`,
                              backgroundColor: '#1960a3',
                            }}
                          ></div>
                        </div>
                        <span className="text-[10px] font-bold text-gray-600">{data.month}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Aktivitas Terbaru</CardTitle>
                <CardDescription>
                  Update aktivitas sistem terkini
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { action: 'Inovasi baru', entity: 'Siap Pak-RT', time: '5 menit lalu', type: 'create' },
                    { action: 'Penilaian selesai', entity: 'E-Samsat Keliling', time: '15 menit lalu', type: 'update' },
                    { action: 'User baru terdaftar', entity: 'Dinas Kesehatan', time: '1 jam lalu', type: 'create' },
                    { action: 'Dokumen diupload', entity: 'Layanan Publik', time: '2 jam lalu', type: 'upload' },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-lg ${
                            activity.type === 'create'
                              ? 'bg-green-100'
                              : activity.type === 'update'
                              ? 'bg-blue-100'
                              : 'bg-amber-100'
                          }`}
                        >
                          {activity.type === 'create' && <FileText className="h-4 w-4 text-green-600" />}
                          {activity.type === 'update' && <Award className="h-4 w-4 text-blue-600" />}
                          {activity.type === 'upload' && <ArrowUpRight className="h-4 w-4 text-amber-600" />}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{activity.action}</p>
                          <p className="text-xs text-gray-500">{activity.entity}</p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

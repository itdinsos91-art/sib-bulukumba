'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Settings as SettingsIcon, Save, Bell, Shield, Database, Globe, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  // General settings
  const [siteName, setSiteName] = useState('Portal Inovasi Bulukumba');
  const [siteDescription, setSiteDescription] = useState('Platform inovasi daerah Kabupaten Bulukumba');
  const [contactEmail, setContactEmail] = useState('admin@bulukumba.go.id');

  // Notification settings
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [systemNotifications, setSystemNotifications] = useState(true);
  const [auditLogging, setAuditLogging] = useState(true);

  // Security settings
  const [sessionTimeout, setSessionTimeout] = useState(30);
  const [requirePasswordChange, setRequirePasswordChange] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');

  const handleSave = async (section: string) => {
    setSaving(true);
    setSuccess(null);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    setSuccess(`Pengaturan ${section} berhasil disimpan`);
    setSaving(false);

    setTimeout(() => setSuccess(null), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#1A365D] text-white">
        <div className="container mx-auto px-4 py-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-gray-300 hover:text-white transition-colors mb-4"
          >
            ← Kembali ke Dashboard
          </Link>
          <h1 className="text-3xl font-bold mb-2">Pengaturan Sistem</h1>
          <p className="text-gray-300">
            Konfigurasi sistem dan preferensi administrator
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {success && (
          <Alert className="mb-6 bg-green-50 border-green-200 text-green-800">
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="general">
              <SettingsIcon className="h-4 w-4 mr-2" />
              Umum
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="h-4 w-4 mr-2" />
              Notifikasi
            </TabsTrigger>
            <TabsTrigger value="security">
              <Lock className="h-4 w-4 mr-2" />
              Keamanan
            </TabsTrigger>
            <TabsTrigger value="system">
              <Database className="h-4 w-4 mr-2" />
              Sistem
            </TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>Pengaturan Umum</CardTitle>
                <CardDescription>
                  Konfigurasi dasar untuk portal inovasi
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="siteName">Nama Situs</Label>
                  <Input
                    id="siteName"
                    value={siteName}
                    onChange={(e) => setSiteName(e.target.value)}
                    placeholder="Portal Inovasi Bulukumba"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="siteDescription">Deskripsi Situs</Label>
                  <Textarea
                    id="siteDescription"
                    value={siteDescription}
                    onChange={(e) => setSiteDescription(e.target.value)}
                    placeholder="Deskripsi singkat tentang portal"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactEmail">Email Kontak</Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="admin@bulukumba.go.id"
                  />
                </div>

                <Button onClick={() => handleSave('Umum')} disabled={saving}>
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? 'Menyimpan...' : 'Simpan Pengaturan'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Pengaturan Notifikasi</CardTitle>
                <CardDescription>
                  Atur bagaimana notifikasi dikirim
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-[#1A365D]" />
                      <div>
                        <h4 className="font-medium">Notifikasi Email</h4>
                        <p className="text-sm text-gray-500">
                          Kirim notifikasi penting ke email
                        </p>
                      </div>
                    </div>
                  </div>
                  <Switch
                    checked={emailNotifications}
                    onCheckedChange={setEmailNotifications}
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <Bell className="h-5 w-5 text-[#1A365D]" />
                      <div>
                        <h4 className="font-medium">Notifikasi Sistem</h4>
                        <p className="text-sm text-gray-500">
                          Tampilkan notifikasi dalam sistem
                        </p>
                      </div>
                    </div>
                  </div>
                  <Switch
                    checked={systemNotifications}
                    onCheckedChange={setSystemNotifications}
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <Shield className="h-5 w-5 text-[#1A365D]" />
                      <div>
                        <h4 className="font-medium">Audit Logging</h4>
                        <p className="text-sm text-gray-500">
                          Catat semua aktivitas sistem
                        </p>
                      </div>
                    </div>
                  </div>
                  <Switch
                    checked={auditLogging}
                    onCheckedChange={setAuditLogging}
                  />
                </div>

                <Button onClick={() => handleSave('Notifikasi')} disabled={saving}>
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? 'Menyimpan...' : 'Simpan Pengaturan'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle>Pengaturan Keamanan</CardTitle>
                <CardDescription>
                  Konfigurasi keamanan dan sesi pengguna
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Timeout Sesi (menit)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    min={5}
                    max={120}
                    value={sessionTimeout}
                    onChange={(e) => setSessionTimeout(parseInt(e.target.value))}
                  />
                  <p className="text-xs text-gray-500">
                    Pengguna akan otomatis logout setelah periode tidak aktif
                  </p>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium">Wajib Ganti Password</h4>
                    <p className="text-sm text-gray-500">
                      Paksa pengguna mengganti password secara berkala
                    </p>
                  </div>
                  <Switch
                    checked={requirePasswordChange}
                    onCheckedChange={setRequirePasswordChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword">Password Admin Baru (Opsional)</Label>
                  <div className="relative">
                    <Input
                      id="newPassword"
                      type={showPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Biarkan kosong untuk tidak mengubah"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500">
                    Minimal 8 karakter, harus mengandung huruf dan angka
                  </p>
                </div>

                <Button onClick={() => handleSave('Keamanan')} disabled={saving}>
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? 'Menyimpan...' : 'Simpan Pengaturan'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Settings */}
          <TabsContent value="system">
            <Card>
              <CardHeader>
                <CardTitle>Pengaturan Sistem</CardTitle>
                <CardDescription>
                  Konfigurasi teknis dan informasi sistem
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 border rounded-lg space-y-4">
                  <h4 className="font-medium flex items-center gap-2">
                    <Database className="h-4 w-4 text-[#1A365D]" />
                    Database
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Type</p>
                      <p className="font-medium">SQLite</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Size</p>
                      <p className="font-medium">12.5 MB</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Last Backup</p>
                      <p className="font-medium">Today, 10:30 AM</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Status</p>
                      <p className="font-medium text-green-600">Connected</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 border rounded-lg space-y-4">
                  <h4 className="font-medium flex items-center gap-2">
                    <Globe className="h-4 w-4 text-[#1A365D]" />
                    Environment
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Framework</p>
                      <p className="font-medium">Next.js 16</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Node Version</p>
                      <p className="font-medium">18.x</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Database</p>
                      <p className="font-medium">Prisma 6</p>
                    </div>
                    <div>
                      <p className="text-gray-500">UI Library</p>
                      <p className="font-medium">shadcn/ui</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Button variant="outline" className="w-full">
                    <Database className="h-4 w-4 mr-2" />
                    Backup Database
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Shield className="h-4 w-4 mr-2" />
                    Run System Diagnostics
                  </Button>
                  <Button variant="outline" className="w-full">
                    <SettingsIcon className="h-4 w-4 mr-2" />
                    Clear Cache
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { User as UserIcon, Save, Camera, Mail, Phone, Building2, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { DocumentUpload } from '@/components/document-upload';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('personal');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // Personal info
  const [name, setName] = useState('Ahmad Fauzi');
  const [email, setEmail] = useState('ahmad.fauzi@example.com');
  const [phone, setPhone] = useState('0812-345678');
  const [bio, setBio] = useState('Profesional TI dengan pengalaman 10 tahun');

  // Professional info
  const [position, setPosition] = useState('Senior Developer');
  const [opd, setOpd] = useState('Diskominfo');
  const [department, setDepartment] = useState('Pengembangan Sistem');

  // Password
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSave = async (section: string) => {
    setSaving(true);
    setSuccess(null);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    setSuccess(`${section} berhasil diperbarui`);
    setSaving(false);

    setTimeout(() => setSuccess(null), 3000);
  };

  const mockUserId = 'user-1';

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
          <h1 className="text-3xl font-bold mb-2">Profil Pengguna</h1>
          <p className="text-gray-300">
            Kelola informasi profil dan keamanan akun Anda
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Avatar Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Foto Profil</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center space-y-4">
                <Avatar className="w-32 h-32">
                  <AvatarImage src="" alt={name} />
                  <AvatarFallback className="text-3xl bg-[#1A365D] text-white">
                    {name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>

                <Button variant="outline" size="sm">
                  <Camera className="h-4 w-4 mr-2" />
                  Ganti Foto
                </Button>

                <div className="w-full space-y-2 text-center text-sm">
                  <p className="font-medium">{name}</p>
                  <p className="text-gray-500">{email}</p>
                  <p className="text-gray-500">{position}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Profile Settings */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="personal">Pribadi</TabsTrigger>
                <TabsTrigger value="professional">Profesional</TabsTrigger>
                <TabsTrigger value="security">Keamanan</TabsTrigger>
              </TabsList>

              {/* Personal Info */}
              <TabsContent value="personal">
                <Card>
                  <CardHeader>
                    <CardTitle>Informasi Pribadi</CardTitle>
                    <CardDescription>
                      Data personal yang akan ditampilkan di profil Anda
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nama Lengkap *</Label>
                        <Input
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Nama lengkap Anda"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          disabled
                          className="bg-gray-50"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Telepon</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="08xx-xxxx-xxxx"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio / Tentang</Label>
                      <Textarea
                        id="bio"
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Ceritakan sedikit tentang diri Anda"
                        rows={4}
                      />
                    </div>

                    <Button onClick={() => handleSave('Informasi Pribadi')} disabled={saving}>
                      <Save className="h-4 w-4 mr-2" />
                      {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Professional Info */}
              <TabsContent value="professional">
                <Card>
                  <CardHeader>
                    <CardTitle>Informasi Profesional</CardTitle>
                    <CardDescription>
                      Data pekerjaan dan organisasi
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="position">Jabatan / Posisi</Label>
                      <Input
                        id="position"
                        value={position}
                        onChange={(e) => setPosition(e.target.value)}
                        placeholder="Posisi pekerjaan Anda"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="opd">OPD / Instansi</Label>
                      <Input
                        id="opd"
                        value={opd}
                        onChange={(e) => setOpd(e.target.value)}
                        placeholder="Nama OPD atau instansi"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="department">Departemen / Bidang</Label>
                      <Input
                        id="department"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        placeholder="Bidang kerja"
                      />
                    </div>

                    <Button onClick={() => handleSave('Informasi Profesional')} disabled={saving}>
                      <Save className="h-4 w-4 mr-2" />
                      {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Security */}
              <TabsContent value="security">
                <Card>
                  <CardHeader>
                    <CardTitle>Keamanan Akun</CardTitle>
                    <CardDescription>
                      Ganti password untuk menjaga keamanan akun
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Password Saat Ini</Label>
                      <div className="relative">
                        <Input
                          id="currentPassword"
                          type={showPassword ? 'text' : 'password'}
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="Masukkan password saat ini"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="newPassword">Password Baru</Label>
                      <Input
                        id="newPassword"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Password baru (minimal 8 karakter)"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Ulangi password baru"
                      />
                    </div>

                    <div className="text-xs text-gray-500 space-y-1">
                      <p>• Password minimal 8 karakter</p>
                      <p>• Harus mengandung huruf dan angka</p>
                      <p>• Disarankan menggunakan karakter khusus (!@#$%)</p>
                    </div>

                    <Button onClick={() => handleSave('Password')} disabled={saving}>
                      <Save className="h-4 w-4 mr-2" />
                      {saving ? 'Mengubah...' : 'Ganti Password'}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Documents Section */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Dokumen Saya</CardTitle>
            <CardDescription>
              Kelola dokumen yang telah Anda upload
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DocumentUpload
              userId={mockUserId}
              docType="user_profile"
              allowedTypes={['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png']}
              maxSize={10}
              showDocumentList={true}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

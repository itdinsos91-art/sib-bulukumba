'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Settings as SettingsIcon, Save, Bell, Mail, Building2, User, Upload, FileText } from 'lucide-react';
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
import { DocumentUpload } from '@/components/document-upload';

export default function OPDSettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  // Profile settings
  const [opdName, setOpdName] = useState('Dinas Kesehatan');
  const [opdHead, setOpdHead] = useState('dr. H. Ahmad, M.Kes');
  const [opdEmail, setOpdEmail] = useState('dinkes@bulukumba.go.id');
  const [opdPhone, setOpdPhone] = useState('0411-123456');
  const [opdAddress, setOpdAddress] = useState('Jl. Poros No. 123, Bulukumba');
  const [opdDescription, setOpdDescription] = useState('Dinas yang menangani kesehatan masyarakat');

  // Notification settings
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [deadlineReminders, setDeadlineReminders] = useState(true);
  const [evaluationAlerts, setEvaluationAlerts] = useState(true);

  const handleSave = async (section: string) => {
    setSaving(true);
    setSuccess(null);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    setSuccess(`Pengaturan ${section} berhasil disimpan`);
    setSaving(false);

    setTimeout(() => setSuccess(null), 3000);
  };

  const mockUserId = 'user-opd-1';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#1A365D] text-white">
        <div className="container mx-auto px-4 py-8">
          <Link
            href="/opd"
            className="inline-flex items-center text-gray-300 hover:text-white transition-colors mb-4"
          >
            ← Kembali ke Dashboard
          </Link>
          <h1 className="text-3xl font-bold mb-2">Pengaturan OPD</h1>
          <p className="text-gray-300">
            Konfigurasi profil dan preferensi OPD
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
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="profile">
              <Building2 className="h-4 w-4 mr-2" />
              Profil OPD
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="h-4 w-4 mr-2" />
              Notifikasi
            </TabsTrigger>
            <TabsTrigger value="documents">
              <FileText className="h-4 w-4 mr-2" />
              Dokumen
            </TabsTrigger>
          </TabsList>

          {/* Profile Settings */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Profil OPD</CardTitle>
                <CardDescription>
                  Informasi dasar dan kontak OPD
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="opdName">Nama OPD *</Label>
                  <Input
                    id="opdName"
                    value={opdName}
                    onChange={(e) => setOpdName(e.target.value)}
                    placeholder="Dinas Kesehatan"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="opdHead">Kepala OPD</Label>
                  <Input
                    id="opdHead"
                    value={opdHead}
                    onChange={(e) => setOpdHead(e.target.value)}
                    placeholder="Nama Kepala Dinas"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="opdEmail">Email OPD *</Label>
                    <Input
                      id="opdEmail"
                      type="email"
                      value={opdEmail}
                      onChange={(e) => setOpdEmail(e.target.value)}
                      placeholder="opd@bulukumba.go.id"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="opdPhone">Telepon</Label>
                    <Input
                      id="opdPhone"
                      type="tel"
                      value={opdPhone}
                      onChange={(e) => setOpdPhone(e.target.value)}
                      placeholder="0411-xxxxxxx"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="opdAddress">Alamat</Label>
                  <Textarea
                    id="opdAddress"
                    value={opdAddress}
                    onChange={(e) => setOpdAddress(e.target.value)}
                    placeholder="Alamat kantor OPD"
                    rows={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="opdDescription">Deskripsi</Label>
                  <Textarea
                    id="opdDescription"
                    value={opdDescription}
                    onChange={(e) => setOpdDescription(e.target.value)}
                    placeholder="Deskripsi singkat tentang OPD"
                    rows={3}
                  />
                </div>

                <Button onClick={() => handleSave('Profil')} disabled={saving}>
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? 'Menyimpan...' : 'Simpan Profil'}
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
                  Atur bagaimana Anda menerima notifikasi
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
                          Terima update via email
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
                        <h4 className="font-medium">Pengingat Deadline</h4>
                        <p className="text-sm text-gray-500">
                          Ingatkan tenggat waktu penilaian
                        </p>
                      </div>
                    </div>
                  </div>
                  <Switch
                    checked={deadlineReminders}
                    onCheckedChange={setDeadlineReminders}
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-[#1A365D]" />
                      <div>
                        <h4 className="font-medium">Alert Penilaian</h4>
                        <p className="text-sm text-gray-500">
                          Notifikasi saat inovasi dinilai
                        </p>
                      </div>
                    </div>
                  </div>
                  <Switch
                    checked={evaluationAlerts}
                    onCheckedChange={setEvaluationAlerts}
                  />
                </div>

                <Button onClick={() => handleSave('Notifikasi')} disabled={saving}>
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? 'Menyimpan...' : 'Simpan Pengaturan'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents */}
          <TabsContent value="documents">
            <Card>
              <CardHeader>
                <CardTitle>Dokumen OPD</CardTitle>
                <CardDescription>
                  Upload dan kelola dokumen organisasi
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DocumentUpload
                  userId={mockUserId}
                  docType="opd_profile"
                  allowedTypes={['.pdf', '.doc', '.docx']}
                  maxSize={10}
                  showDocumentList={true}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

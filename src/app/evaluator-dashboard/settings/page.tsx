'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Settings as SettingsIcon, Save, Bell, Mail, Award, Clock, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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

export default function EvaluatorSettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  // Profile settings
  const [evaluatorName, setEvaluatorName] = useState('Dr. Ahmad Fauzi');
  const [evaluatorEmail, setEvaluatorEmail] = useState('ahmad.fauzi@bulukumba.go.id');
  const [evaluatorPhone, setEvaluatorPhone] = useState('0812-345678');
  const [evaluatorSpecialization, setEvaluatorSpecialization] = useState('Teknologi Informasi');
  const [evaluatorBio, setEvaluatorBio] = useState('Evaluator senior dengan 10 tahun pengalaman di bidang TI');

  // Evaluation settings
  const [autoSaveDrafts, setAutoSaveDrafts] = useState(true);
  const [deadlineReminder, setDeadlineReminder] = useState(true);
  const [evaluationTemplate, setEvaluationTemplate] = useState('default');

  const handleSave = async (section: string) => {
    setSaving(true);
    setSuccess(null);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    setSuccess(`Pengaturan ${section} berhasil disimpan`);
    setSaving(false);

    setTimeout(() => setSuccess(null), 3000);
  };

  const mockUserId = 'user-evaluator-1';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#1A365D] text-white">
        <div className="container mx-auto px-4 py-8">
          <Link
            href="/evaluator-dashboard"
            className="inline-flex items-center text-gray-300 hover:text-white transition-colors mb-4"
          >
            ← Kembali ke Dashboard
          </Link>
          <h1 className="text-3xl font-bold mb-2">Pengaturan Penilai</h1>
          <p className="text-gray-300">
            Konfigurasi profil dan preferensi penilai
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
              <Award className="h-4 w-4 mr-2" />
              Profil Penilai
            </TabsTrigger>
            <TabsTrigger value="evaluation">
              <FileText className="h-4 w-4 mr-2" />
              Preferensi Penilaian
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="h-4 w-4 mr-2" />
              Notifikasi
            </TabsTrigger>
          </TabsList>

          {/* Profile Settings */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Profil Penilai</CardTitle>
                <CardDescription>
                  Informasi personal dan keahlian penilai
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="evaluatorName">Nama Lengkap *</Label>
                  <Input
                    id="evaluatorName"
                    value={evaluatorName}
                    onChange={(e) => setEvaluatorName(e.target.value)}
                    placeholder="Nama Penilai"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="evaluatorEmail">Email *</Label>
                    <Input
                      id="evaluatorEmail"
                      type="email"
                      value={evaluatorEmail}
                      onChange={(e) => setEvaluatorEmail(e.target.value)}
                      placeholder="email@contoh.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="evaluatorPhone">Telepon</Label>
                    <Input
                      id="evaluatorPhone"
                      type="tel"
                      value={evaluatorPhone}
                      onChange={(e) => setEvaluatorPhone(e.target.value)}
                      placeholder="08xx-xxxx-xxxx"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="evaluatorSpecialization">Spesialisasi</Label>
                  <Input
                    id="evaluatorSpecialization"
                    value={evaluatorSpecialization}
                    onChange={(e) => setEvaluatorSpecialization(e.target.value)}
                    placeholder="Bidang keahlian"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="evaluatorBio">Bio / Deskripsi</Label>
                  <Textarea
                    id="evaluatorBio"
                    value={evaluatorBio}
                    onChange={(e) => setEvaluatorBio(e.target.value)}
                    placeholder="Deskripsi singkat tentang penilai"
                    rows={4}
                  />
                </div>

                <Button onClick={() => handleSave('Profil')} disabled={saving}>
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? 'Menyimpan...' : 'Simpan Profil'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Evaluation Preferences */}
          <TabsContent value="evaluation">
            <Card>
              <CardHeader>
                <CardTitle>Preferensi Penilaian</CardTitle>
                <CardDescription>
                  Atur cara Anda melakukan penilaian
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="evaluationTemplate">Template Penilaian</Label>
                  <Select
                    value={evaluationTemplate}
                    onValueChange={setEvaluationTemplate}
                  >
                    <SelectTrigger id="evaluationTemplate">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Default (IGA Standar)</SelectItem>
                      <SelectItem value="detailed">Detail (IGA + Komentar)</SelectItem>
                      <SelectItem value="simple">Simple (Hanya Skor)</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-[#1A365D]" />
                      <div>
                        <h4 className="font-medium">Auto-save Draft</h4>
                        <p className="text-sm text-gray-500">
                          Simpan draft penilaian secara otomatis
                        </p>
                      </div>
                    </div>
                  </div>
                  <Switch
                    checked={autoSaveDrafts}
                    onCheckedChange={setAutoSaveDrafts}
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-[#1A365D]" />
                      <div>
                        <h4 className="font-medium">Pengingat Deadline</h4>
                        <p className="text-sm text-gray-500">
                          Ingatkan tenggat waktu penilaian
                        </p>
                      </div>
                    </div>
                  </div>
                  <Switch
                    checked={deadlineReminder}
                    onCheckedChange={setDeadlineReminder}
                  />
                </div>

                <div className="p-4 border rounded-lg bg-blue-50">
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    <Award className="h-4 w-4 text-[#1A365D]" />
                    Kriteria Penilaian IGA
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between">
                      <span>Manfaat (Benefit)</span>
                      <span className="font-medium">0-25 poin</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Inovasi (Innovation)</span>
                      <span className="font-medium">0-25 poin</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Kreativitas (Creativity)</span>
                      <span className="font-medium">0-25 poin</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Implementasi (Implementation)</span>
                      <span className="font-medium">0-25 poin</span>
                    </li>
                    <li className="border-t pt-2 mt-2 font-bold">
                      <span>Total Skor Maksimal</span>
                      <span>100 poin</span>
                    </li>
                  </ul>
                </div>

                <Button onClick={() => handleSave('Preferensi')} disabled={saving}>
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
                  Atur notifikasi untuk penilaian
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
                          Terima update penilaian via email
                        </p>
                      </div>
                    </div>
                  </div>
                  <Switch checked={true} />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <Bell className="h-5 w-5 text-[#1A365D]" />
                      <div>
                        <h4 className="font-medium">Notifikasi Sistem</h4>
                        <p className="text-sm text-gray-500">
                          Tampilkan notifikasi di dashboard
                        </p>
                      </div>
                    </div>
                  </div>
                  <Switch checked={true} />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <Award className="h-5 w-5 text-[#1A365D]" />
                      <div>
                        <h4 className="font-medium">Tugas Baru</h4>
                        <p className="text-sm text-gray-500">
                          Notifikasi saat ada inovasi baru untuk dinilai
                        </p>
                      </div>
                    </div>
                  </div>
                  <Switch checked={true} />
                </div>

                <Button onClick={() => handleSave('Notifikasi')} disabled={saving}>
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? 'Menyimpan...' : 'Simpan Pengaturan'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

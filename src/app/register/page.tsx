'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Person,
  Mail,
  Lock,
  ShieldCheck,
  Sail,
  ArrowRight,
  Shield,
  Building2,
  Badge,
  Check,
  Loader2,
  AlertCircle,
} from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [opd, setOpd] = useState('')
  const [role, setRole] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [terms, setTerms] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [position, setPosition] = useState('')
  const [phone, setPhone] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validate password
    if (password !== confirmPassword) {
      setError('Kata sandi tidak cocok')
      return
    }

    if (password.length < 8) {
      setError('Kata sandi minimal 8 karakter')
      return
    }

    if (!terms) {
      setError('Anda harus menyetujui syarat dan ketentuan')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: fullName,
          email,
          password,
          role: role || 'user',
          opd,
          position,
          phone,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Registrasi gagal')
        return
      }

      // Redirect to login page on success
      router.push('/login?registered=true')
    } catch (err) {
      console.error('Registration error:', err)
      setError('Terjadi kesalahan koneksi. Silakan coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  const opds = [
    { value: 'diskominfo', label: 'Diskominfo' },
    { value: 'bappeda', label: 'Bappeda' },
    { value: 'dinkes', label: 'Dinas Kesehatan' },
    { value: 'disdik', label: 'Dinas Pendidikan' },
    { value: 'disdukcapil', label: 'Disdukcapil' },
    { value: 'dpupr', label: 'DPUPR' },
    { value: 'dpmptsp', label: 'DPMPTSP' },
  ]

  const roles = [
    { value: 'admin', label: 'Admin' },
    { value: 'opd', label: 'OPD' },
    { value: 'penilai', label: 'Penilai' },
    { value: 'user', label: 'Umum' },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-grow flex flex-col md:flex-row">
        {/* Left Side: Visual Branding */}
        <section className="hidden md:flex md:w-1/2 relative overflow-hidden bg-primary items-center justify-center">
          <div className="absolute inset-0 z-0">
            <img
              alt="Kapal Pinisi di Bulukumba"
              className="w-full h-full object-cover opacity-60 mix-blend-overlay"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDowct2xtwal-lqAAMg8yETeVWlfgc1Q4INhvVqoesOC65UM9OK9SWt--D94B9WLxBE8eme_FFNLkmV2oz7haiKWaIwyujhlKyIdlcd6HEVk6sswYK1Z00KnPiU3O0KzvZ8SnaUeKgsRo_ygpNJdnD87EWjZ23Refe9pA3HpnpigL0_H6nlW9yZwPzDppJXQWFn-xf8pui0pIH7ZxcY3bwphPbPsiSUpJgILvike0E_N98DJjXJVC7f4MndTei9VmLtwsjYCUf1UBA"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent z-10" />
          </div>
          <div className="relative z-20 px-8 text-center md:text-left max-w-xl">
            <div className="flex items-center gap-4 mb-6">
              <Sail className="text-tertiary h-16 w-16" />
              <h2 className="font-h1 text-white leading-tight">
                Bulukumba<br/>Innovation Portal
              </h2>
            </div>
            <p className="font-body-lg text-white/90 mb-6 max-w-md">
              Empowering local governance through{' '}
              <span className="text-tertiary-fixed font-bold">Spirit of Pinisi</span>
              . Join our ecosystem of digital excellence.
            </p>
            <div className="flex gap-4">
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                <p className="font-label-caps text-tertiary-fixed mb-1">INTEGRITY</p>
                <p className="text-white text-xs">Professional Excellence</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                <p className="font-label-caps text-tertiary-fixed mb-1">INNOVATION</p>
                <p className="text-white text-xs">Digital Transformation</p>
              </div>
            </div>
          </div>
        </section>

        {/* Right Side: Form Area */}
        <section className="flex-grow md:w-1/2 bg-surface-container-lowest flex flex-col items-center justify-center px-6 md:px-8 py-8">
          <div className="w-full max-w-md">
            {/* Mobile Header */}
            <div className="md:hidden flex flex-col items-center mb-6 text-center">
              <Sail className="text-primary h-12 w-12 mb-4" />
              <h1 className="font-h3 text-primary">
                Portal Inovasi Bulukumba
              </h1>
            </div>

            <div className="mb-6">
              <h2 className="font-h2 text-primary mb-1">
                Buat Akun Baru
              </h2>
              <p className="font-body-md text-outline">
                Lengkapi formulir di bawah untuk bergabung.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="text-red-500 h-5 w-5 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Nama Lengkap */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="full_name"
                  className="font-label-caps text-primary"
                >
                  Nama Lengkap
                </label>
                <div className="relative">
                  <Person className="absolute left-4 top-1/2 -translate-y-1/2 text-outline h-5 w-5" />
                  <Input
                    id="full_name"
                    type="text"
                    placeholder="Masukkan nama lengkap Anda"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="pl-12 pr-4 py-3"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Email Instansi */}
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="font-label-caps text-primary">
                  Email Instansi
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-outline h-5 w-5" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="nama@bulukumbakab.go.id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-12 pr-4 py-3"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Pilihan OPD dan Peran */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="opd" className="font-label-caps text-primary">
                    Pilihan OPD/Instansi
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-outline h-5 w-5" />
                    <select
                      id="opd"
                      value={opd}
                      onChange={(e) => setOpd(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 rounded-xl border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary bg-white text-on-surface font-body-md appearance-none cursor-pointer"
                      disabled={loading}
                    >
                      <option value="">Pilih OPD</option>
                      {opds.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="role" className="font-label-caps text-primary">
                    Peran
                  </label>
                  <div className="relative">
                    <Badge className="absolute left-4 top-1/2 -translate-y-1/2 text-outline h-5 w-5" />
                    <select
                      id="role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 rounded-xl border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary bg-white text-on-surface font-body-md appearance-none cursor-pointer"
                      required
                      disabled={loading}
                    >
                      <option value="">Pilih Peran</option>
                      {roles.map((r) => (
                        <option key={r.value} value={r.value}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Jabatan & No HP (Optional) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="position"
                    className="font-label-caps text-primary"
                  >
                    Jabatan (Opsional)
                  </label>
                  <div className="relative">
                    <Input
                      id="position"
                      type="text"
                      placeholder="Contoh: Kepala Bidang"
                      value={position}
                      onChange={(e) => setPosition(e.target.value)}
                      className="pr-4 py-3"
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="phone"
                    className="font-label-caps text-primary"
                  >
                    No HP (Opsional)
                  </label>
                  <div className="relative">
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Contoh: 0812xxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pr-4 py-3"
                      disabled={loading}
                    />
                  </div>
                </div>
              </div>

              {/* Kata Sandi */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="password" className="font-label-caps text-primary">
                    Kata Sandi
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline h-5 w-5" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="•••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-12 pr-4 py-3"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="confirm_password" className="font-label-caps text-primary">
                    Konfirmasi
                  </label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-outline h-5 w-5" />
                    <Input
                      id="confirm_password"
                      type="password"
                      placeholder="•••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-12 pr-4 py-3"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>
              </div>

              {/* Terms checkbox */}
              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="terms"
                  checked={terms}
                  onChange={(e) => setTerms(e.target.checked)}
                  className="mt-1 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer"
                  required
                  disabled={loading}
                />
                <label
                  htmlFor="terms"
                  className="text-sm text-[13px] text-outline cursor-pointer"
                >
                  Saya menyetujui{' '}
                  <a href="#" className="text-secondary hover:underline">
                    Kebijakan Privasi
                  </a>{' '}
                  dan{' '}
                  <a href="#" className="text-secondary hover:underline">
                    Syarat Layanan
                  </a>{' '}
                  Pemerintah Kabupaten Bulukumba.
                </label>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white font-h3 py-3 rounded-xl hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 shadow-lg shadow-primary/20"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Memproses...</span>
                  </>
                ) : (
                  <>
                    <span>Daftar Sekarang</span>
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </Button>
            </form>

            {/* Login Link */}
            <p className="text-center font-body-md text-outline pt-4">
              Sudah punya akun?{' '}
              <a
                href="/login"
                className="text-primary font-bold hover:text-secondary transition-colors"
              >
                Masuk di sini
              </a>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

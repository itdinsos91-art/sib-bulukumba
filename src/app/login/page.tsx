'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Shield,
  ArrowRight,
  ShieldCheck,
  Loader2,
  AlertCircle,
} from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [role, setRole] = useState<'admin' | 'opd' | 'penilai'>('admin')
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          role,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Login gagal')
        return
      }

      // Redirect based on role
      if (role === 'admin') {
        router.push('/dashboard')
      } else if (role === 'opd') {
        router.push('/opd')
      } else if (role === 'penilai') {
        router.push('/evaluator-dashboard')
      }
    } catch (err) {
      console.error('Login error:', err)
      setError('Terjadi kesalahan koneksi. Silakan coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  const roles = [
    { value: 'admin' as const, label: 'Admin' },
    { value: 'opd' as const, label: 'OPD' },
    { value: 'penilai' as const, label: 'Penilai' },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="flex flex-col md:flex-row">
        {/* Left Section: Visual Brand */}
        <section className="relative w-full md:w-1/2 lg:w-[60%] h-64 md:h-auto overflow-hidden bg-primary-container">
          <div className="absolute inset-0 z-0">
            <img
              alt="Pinisi Boat"
              className="w-full h-full object-cover opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAku0Ncob4iBDY1N8MEpoaj4xxWHx2TOSGeX2GHGb_RPeBATSClHoSZCZo9oY1e6xo9klHK_erCMBuke1x5RsaFYUrlwF_ovn3VK4J5kkpF4AIHDminKTArp0AB2haTT8Vs6tc0Jyk9oxr2bnHwvBYiIBe5Rvq10w5HqnOyYZiNW3YshIOwP9OixOkHgoHsldGiML6oD9oaSFdXX19wMQcNdpKsHDetTubEDTcKLDto6yoWod0bFcENxNBnpdZ8dP_TgH-7Z4ma8uY"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent" />
          </div>
          <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-16 lg:p-24 text-white">
            <div className="max-w-xl">
              <div className="mb-6 flex items-center gap-3">
                <div className="w-12 h-1 bg-tertiary-container rounded-full"></div>
                <span className="font-label-caps text-tertiary-fixed tracking-[0.2em] uppercase">
                  Digital Governance
                </span>
              </div>
              <h1 className="font-h1 text-white text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight">
                Bulukumba Innovation Portal
              </h1>
              <p className="font-body-lg text-secondary-fixed opacity-90 italic">
                "Spirit of Pinisi: Berlayar Menuju Transformasi Digital yang Unggul"
              </p>
            </div>
          </div>
        </section>

        {/* Right Section: Login Form */}
        <section className="w-full md:w-1/2 lg:w-[40%] bg-surface flex flex-col">
          {/* Top Logo/Mobile Branding */}
          <div className="p-6 md:p-8 flex justify-between items-center md:justify-end">
            <div className="md:hidden flex items-center gap-2">
              <ShieldCheck className="text-primary h-8 w-8" />
              <span className="font-h3 text-primary text-xl">Inovasi Bulukumba</span>
            </div>
            <div className="flex items-center text-outline gap-1 text-sm font-medium">
              <ShieldCheck className="text-sm h-4 w-4" />
              Sistem Terkoneksi Aman
            </div>
          </div>

          <div className="flex-grow flex items-center justify-center p-6 md:p-12 lg:p-16">
            <div className="w-full max-w-md">
              <div className="mb-10">
                <h2 className="font-h2 text-primary mb-2 text-3xl">Selamat Datang</h2>
                <p className="text-on-surface-variant font-body-md">
                  Silakan masuk ke akun instansi Anda untuk mengelola portal inovasi.
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                  <AlertCircle className="text-red-500 h-5 w-5 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Role Selector */}
                <div className="space-y-3">
                  <label className="font-label-caps text-on-surface-variant">
                    Masuk Sebagai
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {roles.map((r) => (
                      <label key={r.value} className="relative flex cursor-pointer">
                        <input
                          type="radio"
                          name="role"
                          value={r.value}
                          checked={role === r.value}
                          onChange={(e) =>
                            setRole(e.target.value as 'admin' | 'opd' | 'penilai')
                          }
                          className="peer sr-only"
                        />
                        <div className="w-full py-3 text-center border border-outline-variant rounded-lg peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary transition-all text-sm font-medium">
                          {r.label}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block font-label-caps text-on-surface-variant"
                  >
                    Email Instansi
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="text-outline h-5 w-5" />
                    </div>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="nama@bulukumbakab.go.id"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 pr-3 py-3 border-outline-variant"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label
                      htmlFor="password"
                      className="block font-label-caps text-on-surface-variant"
                    >
                      Kata Sandi
                    </label>
                    <Link
                      href="#"
                      className="text-sm font-medium text-secondary hover:text-primary transition-colors"
                    >
                      Lupa Kata Sandi?
                    </Link>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="text-outline h-5 w-5" />
                    </div>
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="•••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 py-3 border-outline-variant"
                      required
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
                      disabled={loading}
                    >
                      {showPassword ? (
                        <EyeOff className="text-outline hover:text-on-surface h-5 w-5" />
                      ) : (
                        <Eye className="text-outline hover:text-on-surface h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    name="remember"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 text-primary border-outline-variant rounded focus:ring-primary cursor-pointer"
                    disabled={loading}
                  />
                  <label
                    htmlFor="remember"
                    className="ml-2 block text-sm text-on-surface-variant cursor-pointer"
                  >
                    Ingat saya di perangkat ini
                  </label>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white font-semibold py-4 rounded-lg shadow-lg hover:bg-primary-container active:scale-[0.98] transition-all flex justify-center items-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Memproses...</span>
                    </>
                  ) : (
                    <>
                      <span>Masuk Sekarang</span>
                      <ArrowRight className="h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>

              {/* Footer Links */}
              <div className="mt-8 text-center">
                <p className="text-on-surface-variant text-sm">
                  Belum memiliki akun?{' '}
                  <Link
                    href="/register"
                    className="text-secondary font-bold hover:underline underline-offset-4"
                  >
                    Daftar Akun Baru
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Brand Bar */}
          <div className="p-8 border-t border-surface-container-high flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 opacity-60">
              <Shield className="text-xl h-5 w-5" />
              <span className="text-xs font-medium">Enkripsi AES-256 Terjamin</span>
            </div>
            <div className="flex gap-4">
              <Link
                href="#"
                className="text-xs text-outline hover:text-primary transition-colors"
              >
                Bantuan
              </Link>
              <Link
                href="#"
                className="text-xs text-outline hover:text-primary transition-colors"
              >
                Kebijakan Privasi
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Visual Accents */}
      <div className="fixed top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-tertiary/5 rounded-full -ml-48 -mb-48 blur-3xl pointer-events-none"></div>
    </div>
  )
}

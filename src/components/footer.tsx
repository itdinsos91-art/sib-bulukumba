import Link from 'next/link'
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-8 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-white">IB</span>
              </div>
              <h3 className="text-lg font-bold text-primary">
                Inovasi Bulukumba
              </h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pusat inovasi dan layanan digital pemerintah untuk masyarakat yang
              berintegritas dan berdaya saing global.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-slate-400 hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-slate-400 hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-slate-400 hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-slate-400 hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-amber-600 uppercase tracking-wider">
              Akses Cepat
            </h4>
            <nav className="flex flex-col gap-3">
              <Link
                href="/"
                className="text-sm text-slate-600 hover:text-primary transition-colors"
              >
                Dashboard
              </Link>
              <Link
                href="/innovations"
                className="text-sm text-slate-600 hover:text-primary transition-colors"
              >
                Galeri Inovasi
              </Link>
              <Link
                href="/public-services"
                className="text-sm text-slate-600 hover:text-primary transition-colors"
              >
                Layanan Publik
              </Link>
              <Link
                href="/guidelines"
                className="text-sm text-slate-600 hover:text-primary transition-colors"
              >
                Panduan Inovasi
              </Link>
            </nav>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-amber-600 uppercase tracking-wider">
              Portal Utama
            </h4>
            <nav className="flex flex-col gap-3">
              <Link
                href="#"
                className="text-sm text-slate-600 hover:text-primary transition-colors"
              >
                Government Portal
              </Link>
              <Link
                href="/statistics"
                className="text-sm text-slate-600 hover:text-primary transition-colors"
              >
                Statistik
              </Link>
              <Link
                href="#"
                className="text-sm text-slate-600 hover:text-primary transition-colors"
              >
                PPID Bulukumba
              </Link>
              <Link
                href="#"
                className="text-sm text-slate-600 hover:text-primary transition-colors"
              >
                Sitemap
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-amber-600 uppercase tracking-wider">
              Kontak
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm text-slate-600">
                <MapPin className="h-5 w-5 shrink-0 text-amber-500" />
                <span>
                  Jl. Jend. Sudirman No. 1, Bulukumba, Sulawesi Selatan
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Phone className="h-5 w-5 shrink-0 text-amber-500" />
                <span>(0413) 123456</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Mail className="h-5 w-5 shrink-0 text-amber-500" />
                <span>kominfo@bulukumbakab.go.id</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <p className="text-center text-sm text-slate-500">
            © 2026 Pemerintah Kabupaten Bulukumba. Spirit of Pinisi Excellence.
          </p>
        </div>
      </div>
    </footer>
  )
}

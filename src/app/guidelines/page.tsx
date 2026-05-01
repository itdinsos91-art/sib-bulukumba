'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Edit, ClipboardList, Gavel, HelpCircle, Menu, Mail } from 'lucide-react'

export default function GuidelinesPage() {
  // Guidelines page for Bulukumba Innovation Portal
  const steps = [
    {
      number: '1',
      title: 'Perencanaan',
      description:
        'Penyusunan profil inovasi dan analisis dampak terhadap masyarakat di lingkungan OPD.',
    },
    {
      number: '2',
      title: 'Input Data',
      description:
        'Mengunggah berkas pendukung dan detail inovasi melalui Portal Inovasi Digital Bulukumba.',
    },
    {
      number: '3',
      title: 'Verifikasi',
      description:
        'Proses peninjauan oleh tim teknis BAPPEDA untuk kelayakan dan standarisasi sistem.',
    },
  ]

  const evaluationCriteria = [
    {
      category: 'Efisiensi Biaya',
      weight: '25%',
      description: 'Kemampuan inovasi untuk mengurangi biaya operasional pemerintah.',
    },
    {
      category: 'Kepuasan Publik',
      weight: '35%',
      description: 'Dampak langsung terhadap kemudahan akses layanan bagi warga Bulukumba.',
    },
    {
      category: 'Keberlanjutan',
      weight: '20%',
      description: 'Ketersediaan regulasi dan sumber daya untuk jangka panjang.',
    },
    {
      category: 'Integrasi Data',
      weight: '20%',
      description: 'Kemudahan sistem untuk terhubung dengan basis data pusat daerah.',
    },
  ]

  const faqs = [
    {
      question: 'Siapa saja yang bisa mengajukan inovasi?',
      answer:
        'Seluruh Organisasi Perangkat Daerah (OPD), Unit Kerja, hingga masyarakat umum yang memiliki solusi kreatif untuk permasalahan publik di Kabupaten Bulukumba dapat mengajukan proposal inovasi.',
    },
    {
      question: 'Berapa lama proses verifikasi berlangsung?',
      answer:
        'Proses verifikasi teknis biasanya memakan waktu 7 hingga 14 hari kerja sejak dokumen dinyatakan lengkap di sistem portal.',
    },
    {
      question: 'Apakah ada insentif untuk inovasi terbaik?',
      answer:
        'Ya, Pemerintah Kabupaten memberikan penghargaan tahunan melalui ajang "Bulukumba Innovation Award" dengan kategori insentif anggaran dan pengembangan karir bagi ASN penggerak.',
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 md:px-12 flex flex-col gap-lg py-lg md:flex-row">
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-24 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
            <div className="border-b border-slate-50 bg-slate-50/50 p-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-primary">
                Daftar Isi
              </h4>
            </div>
            <nav className="flex flex-col gap-1 p-2">
              {[
                { href: '#how-to-submit', icon: Edit, label: 'Cara Pengajuan' },
                { href: '#evaluation-criteria', icon: ClipboardList, label: 'Kriteria Evaluasi' },
                { href: '#regulatory-framework', icon: Gavel, label: 'Kerangka Regulasi' },
                { href: '#faq', icon: HelpCircle, label: 'Pertanyaan Umum' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-2 p-4">
              <div className="rounded-lg bg-amber-50 p-4">
                <p className="mb-2 text-xs font-semibold text-amber-900">
                  Butuh Bantuan?
                </p>
                <p className="mb-3 text-[11px] leading-relaxed text-amber-800">
                  Hubungi tim Helpdesk Inovasi Digital Kabupaten Bulukumba.
                </p>
                <Button className="w-full bg-white text-primary text-xs font-bold shadow-sm hover:bg-slate-50">
                  Hubungi Kami
                </Button>
              </div>
            </div>
          </div>
        </aside>

        {/* Content Canvas */}
        <div className="flex-grow space-y-8">
          {/* Header Section */}
          <section className="overflow-hidden rounded-xl bg-primary p-8 text-white relative">
            <div className="relative z-10">
              <span className="mb-4 inline-block text-xs font-bold uppercase tracking-widest text-amber-400">
                PEDOMAN TATA KELOLA
              </span>
              <h1 className="font-h1 text-h1 mb-4 leading-tight">
                Panduan Inovasi Daerah Bulukumba
              </h1>
              <p className="max-w-xl text-body-lg text-slate-200">
                Standar operasional dan regulasi bagi Organisasi Perangkat Daerah
                (OPD) dalam mengusulkan dan mengelola inovasi layanan publik.
              </p>
            </div>
            <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 pointer-events-none">
              <Menu className="h-[240px] w-full" />
            </div>
          </section>

          {/* How to Submit Section */}
          <section id="how-to-submit" className="space-y-6 scroll-mt-24">
            <div className="flex items-center gap-3">
              <div className="h-10 w-1 rounded-full bg-amber-500" />
              <h2 className="font-h2 text-h2 text-primary">
                Cara Mengajukan Inovasi
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {steps.map((step) => (
                <div key={step.number} className="flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-primary font-bold text-xl">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="mb-2 font-h3 text-h3 text-primary">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Evaluation Criteria Section */}
          <section id="evaluation-criteria" className="space-y-6 scroll-mt-24">
            <div className="flex items-center gap-3">
              <div className="h-10 w-1 rounded-full bg-amber-500" />
              <h2 className="font-h2 text-h2 text-primary">Kriteria Evaluasi</h2>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="p-4 text-sm font-semibold">Kategori Indikator</th>
                    <th className="p-4 text-sm font-semibold">Bobot</th>
                    <th className="p-4 text-sm font-semibold">
                      Deskripsi Penilaian
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {evaluationCriteria.map((criteria, index) => (
                    <tr
                      key={index}
                      className={`border-t border-slate-100 ${
                        index % 2 === 0 ? 'bg-slate-50/30' : ''
                      } hover:bg-slate-50`}
                    >
                      <td className="p-4 text-sm font-bold text-primary">
                        {criteria.category}
                      </td>
                      <td className="p-4 text-sm">
                        <span className="rounded-full bg-amber-100 px-3 py-1 font-bold text-amber-800">
                          {criteria.weight}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-slate-600">
                        {criteria.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Regulatory Framework Section */}
          <section id="regulatory-framework" className="space-y-6 scroll-mt-24">
            <div className="flex items-center gap-3">
              <div className="h-10 w-1 rounded-full bg-amber-500" />
              <h2 className="font-h2 text-h2 text-primary">
                Kerangka Regulasi (PERDA/PERKADA)
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {[
                {
                  title: 'PERDA No. 04 Tahun 2023',
                  description:
                    'Tentang Penyelenggaraan Sistem Pemerintahan Berbasis Elektronik.',
                },
                {
                  title: 'PERKADA No. 12 Tahun 2024',
                  description:
                    'Pedoman Teknis Pengelolaan Inovasi dan Kreativitas Daerah.',
                },
              ].map((doc, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:shadow-md"
                >
                  <div className="rounded-lg bg-red-50 p-3 text-red-600">
                    <Mail className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="mb-2 font-bold text-primary">{doc.title}</h4>
                    <p className="mb-3 text-xs text-slate-600">
                      {doc.description}
                    </p>
                    <Button variant="link" className="p-0 text-xs font-bold text-primary">
                      UNDUH DOKUMEN
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ Section */}
          <section id="faq" className="space-y-6 scroll-mt-24">
            <div className="flex items-center gap-3">
              <div className="h-10 w-1 rounded-full bg-amber-500" />
              <h2 className="font-h2 text-h2 text-primary">Pertanyaan Umum</h2>
            </div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="rounded-xl border border-slate-100 bg-white shadow-sm"
                >
                  <AccordionTrigger className="px-6 font-bold text-primary hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-4 text-sm leading-relaxed text-slate-600 border-t border-slate-100">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

        {/* Featured Image Section */}
        <div className="group relative h-64 overflow-hidden rounded-2xl shadow-xl md:h-80">
            <img
              alt="Inovasi Collaboration"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbh2XV8BtPaX9ipdK4QRu6ca2-gxvb0AUASzclcbRoCOZamZCZQpBUhOLLp5ochlIopmv1YXG6B7wpkADGBAPKN_ONYjmGigBePOiYn7KVQK0xisp55x8aBKqkn55KtddOZrBHAPPKRnvUGT3STC8E8muHlO4SYIlznJyEhXZhJaVGGEvh7uw26mBS63M_r37bSLI0FTp6qSfT-PqGojvBUg7gyL-uLyy6t-ZOU5SuG4IH2eTEQ4RhPxqZFN47c2umd1-DJqwPOLw"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-primary/80 to-transparent p-8">
              <p className="max-w-lg text-h3 text-h3 text-white">
                Membangun Bulukumba yang Lebih Maju Melalui Ekosistem
                Inovasi Digital Berkelanjutan.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

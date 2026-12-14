import Link from 'next/link';
import {ArrowRight, BookOpen, Columns3} from 'lucide-react';
import {ArticleExplorer} from '@/components/ArticleExplorer';
import {HeroImage} from '@/components/HeroImage';
import {REFERENCE_SOURCES} from '@/data/insights';

export default function HomePage() {
  return (
    <div className="space-y-16 pb-8">
      {/* Hero Section */}
      <section className="bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-medium tracking-widest uppercase text-sky-300">
                  PT Elang Mahkota Teknologi (EMTEK) · Leadership Training
                </p>

                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
                  Leadership Style Knowledge Hub
                </h1>

                <p className="font-serif italic text-lg sm:text-xl text-sky-200">
                  Understand Your Style. Adapt Your Leadership. Empower Your Team.
                </p>

                <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                  Platform knowledge-sharing dan publikasi editorial mengenai enam gaya kepemimpinan berdasarkan kerangka{' '}
                  <span className="text-white font-medium">Daniel Goleman</span>. Dirancang sebagai referensi pembelajaran mandiri bagi first-level managers dan calon pemimpin di lingkungan korporat media, digital, dan teknologi.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/leadership-styles/coercive"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-600 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Mulai Baca Seri 6 Gaya</span>
                </Link>

                <Link
                  href="/leadership-styles/comparison"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg border border-slate-700 text-slate-100 hover:bg-slate-900 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Columns3 className="w-4 h-4" aria-hidden="true" />
                  <span>Bandingkan Enam Gaya</span>
                </Link>
              </div>
            </div>

            <figure className="lg:col-span-5 flex flex-col justify-between space-y-2.5">
              <div className="relative h-64 sm:h-80 lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                <HeroImage />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                />
              </div>
              <figcaption className="text-xs font-serif italic text-slate-400">
                Fig. 1 — Kepemimpinan efektif bertumpu pada keluwesan membaca situasi kerja serta kebutuhan anggota tim.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Featured Article: Pentingnya Memahami Gaya Kepemimpinan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2 border-b border-slate-200 pb-4">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  Featured Article · Landasan Teori
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950">
                  Mengapa Memahami Gaya Kepemimpinan Menentukan Efektivitas Tim
                </h2>
              </div>

              <div className="space-y-4 text-base text-slate-700 leading-[1.75] max-w-prose">
                <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-slate-950">
                  Dalam publikasinya di Harvard Business Review (2000), Daniel Goleman menguraikan enam gaya kepemimpinan—Coercive, Authoritative, Affiliative, Democratic, Pacesetting, dan Coaching—yang masing-masing memengaruhi iklim kerja tim dengan cara berbeda. Pemimpin yang hanya mengandalkan satu gaya berisiko kehilangan efektivitas ketika konteks pekerjaan berubah.
                </p>
                <p>
                  Tidak ada satu gaya kepemimpinan yang selalu unggul di semua keadaan. Efektivitas pemimpin ditentukan oleh kepekaannya memahami situasi bisnis, tingkat kesiapan anggota tim, dan tujuan yang ingin dicapai organisasi.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <p className="text-xs uppercase tracking-wider font-semibold text-slate-900">
                  Klarifikasi Teori: Authoritative vs. Autocratic
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Dalam kerangka Goleman, <span className="font-semibold text-slate-950">Authoritative Leadership</span> (“Come with me”) berorientasi pada penetapan visi dan arah yang jelas sekaligus memberi kebebasan cara kerja bagi tim—bukan gaya otoriter/autokratis sepihak.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-5 bg-slate-50 rounded-xl border border-slate-200 p-6 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-slate-500">
                  Fokus Pembahasan Tiap Artikel
                </p>
                <h3 className="font-serif text-lg font-semibold text-slate-950">
                  Dua Belas Dimensi Analisis Kepemimpinan
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-700">
                <span>01. Pengertian & Prinsip</span>
                <span>07. Situasi Kurang Cocok</span>
                <span>02. Karakteristik Pemimpin</span>
                <span>08. Kondisi Under Pressure</span>
                <span>03. Gaya Komunikasi</span>
                <span>09. Kekuatan & Kelemahan</span>
                <span>04. Problem Solving</span>
                <span>10. Peluang Pengembangan</span>
                <span>05. Decision Making</span>
                <span>11. Studi Kasus Korporat</span>
                <span>06. Motivasi Tim</span>
                <span>12. Key Takeaways</span>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-sky-800 hover:text-sky-950"
                >
                  <span>Baca Esai Editorial Adaptive Leadership</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </article>
      </section>

      {/* Search, Topic Filter & Six Style Article Cards + Insights */}
      <ArticleExplorer />

      {/* Editorial Section: Pentingnya Adaptive Leadership */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950 text-white rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs uppercase tracking-widest font-semibold text-sky-300">
              Editorial Perspective · Adaptive Leadership
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Kepemimpinan Adaptif Dimulai dari Kesadaran Diri dan Keluwesan Situasional
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Pemimpin masa kini di perusahaan media dan teknologi tidak cukup hanya menguasai keahlian teknis. Kemampuan berpindah secara sadar antara ketegasan darurat, kejelasan visi, empati tim, kolaborasi lintas fungsi, dan pendampingan karier menentukan ketangguhan organisasi.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <Link
              href="/insights"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-sky-700 text-white text-sm font-semibold hover:bg-sky-600 transition-colors whitespace-nowrap"
            >
              <span>Jelajahi Halaman Insights</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/leadership-styles/comparison"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-slate-700 text-slate-100 text-sm font-semibold hover:bg-slate-900 transition-colors whitespace-nowrap"
            >
              <span>Buka Matriks Perbandingan</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Referensi Ringkas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
            Landasan Referensi
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {REFERENCE_SOURCES.map((ref) => (
              <a
                key={ref.id}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-slate-50 border border-slate-200 hover:border-slate-400 transition-colors space-y-1.5"
              >
                <p className="text-xs font-semibold text-sky-800">
                  {ref.tier} · {ref.year}
                </p>
                <p className="font-serif text-base font-semibold text-slate-950">
                  {ref.title}
                </p>
                <p className="text-xs text-slate-600">{ref.authorOrInstitution}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

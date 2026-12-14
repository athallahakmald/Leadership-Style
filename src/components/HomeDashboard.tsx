import {useState} from 'react';
import {ArrowRight, BookOpen, Compass} from 'lucide-react';
import {LEADERSHIP_STYLES} from '../data/leadershipStyles';
import {CORPORATE_CASE_APPLICATIONS} from '../data/scenariosAndCases';
import {AppSection, LeadershipStyleId} from '../types/leadership';
import {StyleIcon} from './StyleIcon';

interface HomeDashboardProps {
  onSelectStyle: (styleId: LeadershipStyleId) => void;
  onNavigate: (section: AppSection) => void;
}

const LEARNING_OUTCOMES = [
  'Memahami enam gaya kepemimpinan Daniel Goleman sebagai repertoar perilaku situasional.',
  'Mengenali pola komunikasi, problem solving, dan decision making tiap pendekatan.',
  'Mengetahui situasi ketika suatu gaya efektif maupun berisiko menurunkan kinerja tim.',
  'Mengelola diri di bawah tekanan kerja dan menyusun langkah pengembangan adaptif.',
];

export function HomeDashboard({onSelectStyle, onNavigate}: HomeDashboardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="space-y-16 pb-8">
      {/* Tier 1: Editorial Masthead & Lead Story */}
      <section className="bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-medium tracking-widest uppercase text-sky-300">
                  EMTEK Leadership Training · Self Leadership with Integrity
                </p>

                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
                  Leadership Style Knowledge Hub
                </h1>

                <p className="font-serif italic text-lg sm:text-xl text-sky-200">
                  Understand Your Leadership. Adapt Your Approach. Empower Your Team.
                </p>

                <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                  Portal pengetahuan dan publikasi edukasi kepemimpinan bagi First-Level Manager, Supervisor, Manager, serta Emerging Leaders di PT Elang Mahkota Teknologi (EMTEK). Disusun untuk membaca, memahami, dan menerapkan{' '}
                  <span className="text-white font-medium">Six Leadership Styles by Daniel Goleman</span> secara relevan di dunia kerja modern.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectStyle('coercive')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-600 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Baca Seri Artikel 6 Gaya</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('cases')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg border border-slate-700 text-slate-100 hover:bg-slate-900 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <span>Telaah Studi Kasus Korporat</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <figure className="lg:col-span-5 flex flex-col justify-between space-y-2.5">
              <div className="relative h-64 sm:h-80 lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                {!imageFailed ? (
                  <img
                    src="/src/assets/images/hero_corporate_leadership_1797230727292.jpg"
                    alt="Ilustrasi diskusi strategis pemimpin dan tim lintas fungsi di ruang kerja korporat modern"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950">
                    <Compass className="w-10 h-10 text-sky-400 mb-3" aria-hidden="true" />
                    <p className="font-serif text-base font-semibold text-white">
                      Leadership Style Knowledge Hub
                    </p>
                    <p className="text-xs text-slate-300 mt-1">
                      EMTEK Leadership Training
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                />
              </div>
              <figcaption className="text-xs font-serif italic text-slate-400">
                Fig. 1 — Kepemimpinan adaptif menghubungkan kejelasan arah strategis dengan kebutuhan nyata anggota tim.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Editorial Feature Essay: Core Premise & Authoritative vs Autocratic */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2 border-b border-slate-200 pb-4">
                <p className="text-xs uppercase tracking-widest text-sky-800 font-semibold">
                  Esai Pengantar · Kerangka Teori
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950">
                  Mengapa Enam Gaya Kepemimpinan Merupakan Pendekatan Situasional, Bukan Tipe Kepribadian
                </h2>
              </div>

              <div className="space-y-4 text-base text-slate-700 leading-[1.75] max-w-prose">
                <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-slate-950">
                  Dalam publikasi monumentalnya di Harvard Business Review (2000), Daniel Goleman menunjukkan bahwa pemimpin yang paling efektif tidak mengandalkan satu gaya tunggal secara kaku. Sebaliknya, mereka menguasai enam gaya kepemimpinan berbeda dan berpindah secara luwes menyesuaikan konteks pekerjaan, tingkat kesiapan anggota tim, dan urgensi bisnis.
                </p>
                <p>
                  Keenam gaya tersebut—Coercive, Authoritative, Affiliative, Democratic, Pacesetting, dan Coaching—bukanlah kotak kepribadian permanen. Seorang supervisor atau manajer dapat menerapkan ketegasan Coercive dalam hitungan menit saat krisis sistem terjadi, lalu beralih ke Authoritative untuk menjelaskan arah strategis, dan menutup pekan dengan sesi Coaching guna mengembangkan potensi stafnya.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <p className="text-xs uppercase tracking-wider font-semibold text-slate-900">
                  Catatan Konseptual Penting: Authoritative vs. Autocratic Leadership
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Dalam kerangka Daniel Goleman, <span className="font-semibold text-slate-950">Authoritative Leadership</span> (“Come with me”) tidak sama dengan kepemimpinan otoriter/autokratis yang memaksakan kehendak sepihak. Pemimpin Authoritative bersikap tegas dalam menetapkan visi bersama dan standar hasil akhir, namun tetap memberi ruang kebebasan kepada anggota tim untuk berinovasi dalam menentukan cara terbaik mencapai tujuan tersebut.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-5 space-y-5 bg-slate-50 rounded-xl border border-slate-200 p-6">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
                  Tujuan Pembelajaran Pembaca
                </p>
                <h3 className="font-serif text-lg font-semibold text-slate-950">
                  Kompetensi yang Dibangun Melalui Knowledge Hub Ini
                </h3>
              </div>

              <ul className="space-y-3.5">
                {LEARNING_OUTCOMES.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                  >
                    <span className="font-mono text-xs font-semibold text-sky-800 pt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-slate-200 space-y-2">
                <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
                  Prinsip Editorial
                </p>
                <p className="font-serif italic text-sm text-slate-800 leading-relaxed">
                  “Effective leadership is not about having one perfect leadership style. It is about knowing when, why, and how to adapt your leadership approach to the situation and the people you lead.”
                </p>
              </div>
            </aside>
          </div>
        </article>
      </section>

      {/* Tier 2: Six Deep-Dive Leadership Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
              Rubrik Utama · Seri Artikel Mendalam
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950">
              Six Leadership Styles by Daniel Goleman
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Setiap artikel mengupas sembilan aspek utama secara sistematis: pengertian, karakteristik, gaya komunikasi, problem solving, decision making, motivasi tim, situasi kurang cocok, manajemen tekanan, serta kekuatan, kelemahan, dan peluang.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('comparison')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-800 hover:text-sky-900 whitespace-nowrap shrink-0"
          >
            <span>Buka Matriks Perbandingan</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEADERSHIP_STYLES.map((style) => (
            <article
              key={style.id}
              className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                    <span className="tabular-nums">ARTIKEL 0{style.order}</span>
                    <span aria-hidden="true">·</span>
                    <span>8 MIN READ</span>
                  </div>
                  <div
                    className={`w-9 h-9 rounded-lg ${style.theme.softBgClass} ${style.theme.textClass} border ${style.theme.borderClass} flex items-center justify-center shrink-0`}
                  >
                    <StyleIcon styleId={style.id} className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl font-semibold text-slate-950 leading-snug">
                    {style.name}
                  </h3>
                  <p className={`font-serif italic text-sm font-medium ${style.theme.textClass}`}>
                    {style.tagline} — {style.indonesianSubtitle}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {style.shortSummary}
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-500">
                  9 Bagian · Referensi Goleman (2000)
                </span>
                <button
                  type="button"
                  onClick={() => onSelectStyle(style.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800 hover:text-sky-950 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Baca Artikel</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Tier 3: Editorial Archive List of Corporate Case Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
              Catatan Lapangan Korporat · Ilustrasi Simulasi
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950">
              Penerapan Gaya Kepemimpinan di Lingkungan Media & Teknologi
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('cases')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-800 hover:text-sky-900 whitespace-nowrap shrink-0"
          >
            <span>Lihat Semua 8 Studi Kasus</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-200">
          {CORPORATE_CASE_APPLICATIONS.slice(0, 4).map((item) => (
            <article
              key={item.id}
              className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
            >
              <div className="space-y-1.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-sky-800 tabular-nums">
                    KASUS 0{item.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.division}</span>
                  <span aria-hidden="true">·</span>
                  <span>Pendekatan Relevan: {item.relevantStyleName}</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-slate-950">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.selectionRationale}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('cases')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-white transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
              >
                <span>Baca Analisis</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

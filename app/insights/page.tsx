import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowRight, BookOpen, ExternalLink} from 'lucide-react';
import {Breadcrumb} from '@/components/Breadcrumb';
import {ReadingProgress} from '@/components/ReadingProgress';
import {INSIGHT_ARTICLES, REFERENCE_SOURCES} from '@/data/insights';

export const metadata: Metadata = {
  title: 'Editorial Insights: Adaptive Leadership',
  description:
    'Kumpulan esai editorial mengenai pentingnya memiliki lebih dari satu gaya kepemimpinan, penyesuaian situasional, hubungan self-awareness dengan efektivitas, dan pengaruhnya pada dinamika tim.',
};

export default function InsightsPage() {
  return (
    <div>
      <ReadingProgress />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
        <Breadcrumb
          items={[{label: 'Beranda', href: '/'}, {label: 'Editorial Insights'}]}
        />

        {/* Editorial Masthead */}
        <header className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10 space-y-4">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
              Rubrik Editorial · Adaptive Leadership
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-950">
              Wawasan Kepemimpinan Adaptif di Lingkungan Korporat
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Empat esai reflektif bagi first-level managers dan calon pemimpin mengenai cara memperluas repertoar gaya, membaca konteks kerja, membangun kesadaran diri, serta menjaga dinamika tim yang sehat.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 4 Substantive Editorial Essays */}
          <div className="lg:col-span-8 space-y-8">
            {INSIGHT_ARTICLES.map((article) => (
              <article
                key={article.id}
                id={article.id}
                className="scroll-mt-24 bg-white rounded-xl border border-slate-200 p-6 sm:p-10 space-y-6"
              >
                <div className="space-y-2 border-b border-slate-200 pb-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-sky-800 tabular-nums">
                      ESAI 0{article.order}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950 leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {article.subtitle}
                  </p>
                </div>

                <p className="text-base text-slate-700 leading-[1.8] max-w-prose first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-slate-950">
                  {article.leadParagraph}
                </p>

                <div className="space-y-5">
                  {article.sections.map((sec) => (
                    <section key={sec.heading} className="space-y-2.5">
                      <h3 className="font-serif text-xl font-semibold text-slate-950">
                        {sec.heading}
                      </h3>
                      <div className="space-y-3 text-base text-slate-700 leading-[1.75] max-w-prose">
                        {sec.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>

                <blockquote className="py-4 border-y border-slate-200">
                  <p className="font-serif italic text-lg text-slate-900 leading-relaxed">
                    {article.pullQuote}
                  </p>
                </blockquote>

                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <p className="text-xs uppercase tracking-wider font-semibold text-slate-900">
                    Langkah Praktis untuk Pemimpin Tim
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                    {article.practicalTips.map((tip, i) => (
                      <li key={tip} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold text-sky-800 pt-0.5 tabular-nums">
                          0{i + 1}.
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Sticky Sidebar TOC & References */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <p className="text-xs uppercase tracking-widest font-semibold text-slate-500">
                Daftar Esai di Halaman Ini
              </p>
              <nav aria-label="Daftar esai editorial" className="space-y-2">
                {INSIGHT_ARTICLES.map((article) => (
                  <a
                    key={article.id}
                    href={`#${article.id}`}
                    className="block p-2.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 transition-colors leading-relaxed"
                  >
                    <span className="font-mono font-semibold text-sky-800 mr-1.5 tabular-nums">
                      0{article.order}.
                    </span>
                    {article.title}
                  </a>
                ))}
              </nav>
            </div>

            <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                <BookOpen className="w-3.5 h-3.5 text-sky-800" aria-hidden="true" />
                <span>Referensi Ilmiah</span>
              </div>
              <ul className="space-y-2.5 text-xs">
                {REFERENCE_SOURCES.map((ref) => (
                  <li key={ref.id} className="space-y-0.5">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1.5 font-medium text-slate-800 hover:text-sky-800 transition-colors"
                    >
                      <span>
                        {ref.authorOrInstitution} ({ref.year}) — {ref.title}
                      </span>
                      <ExternalLink
                        className="w-3 h-3 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <p className="text-slate-500 leading-relaxed">{ref.note}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-950 text-white rounded-xl p-5 space-y-3">
              <p className="text-xs uppercase tracking-widest font-semibold text-sky-300">
                Lanjutkan Eksplorasi
              </p>
              <p className="text-sm text-slate-200 leading-relaxed">
                Pelajari tiap gaya secara terperinci atau lihat tabel perbandingan lengkap keenam gaya Goleman.
              </p>
              <Link
                href="/leadership-styles/comparison"
                className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300 hover:text-white"
              >
                <span>Buka Halaman Perbandingan</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

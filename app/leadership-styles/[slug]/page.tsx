import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import {Breadcrumb} from '@/components/Breadcrumb';
import {ReadingProgress} from '@/components/ReadingProgress';
import {StyleIcon} from '@/components/StyleIcon';
import {LEADERSHIP_STYLES} from '@/data/leadershipStyles';
import {
  getAdjacentStyles,
  getAllLeadershipStyleSlugs,
  getLeadershipStyleBySlug,
  getRelatedStyles,
} from '@/lib/leadership';

interface PageProps {
  params: Promise<{slug: string}>;
}

const TOC_SECTIONS = [
  {id: 'introduction', label: '01. Introduction'},
  {id: 'characteristics', label: '02. Characteristics'},
  {id: 'communication-style', label: '03. Communication Style'},
  {id: 'problem-solving', label: '04. Problem Solving'},
  {id: 'decision-making', label: '05. Decision Making'},
  {id: 'team-motivation', label: '06. Team Motivation'},
  {id: 'less-suitable', label: '07. Less Suitable Situations'},
  {id: 'under-pressure', label: '08. Under Pressure'},
  {id: 'strengths-weaknesses', label: '09. Strengths & Weaknesses'},
  {id: 'development-opportunities', label: '10. Development Opportunities'},
  {id: 'corporate-case-study', label: '11. Corporate Case Study'},
  {id: 'key-takeaways', label: '12. Key Takeaways'},
];

export async function generateStaticParams() {
  return getAllLeadershipStyleSlugs().map((slug) => ({slug}));
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
  const {slug} = await params;
  const article = getLeadershipStyleBySlug(slug);

  if (!article) {
    return {
      title: 'Artikel Tidak Ditemukan',
    };
  }

  return {
    title: `${article.name} (${article.tagline})`,
    description: article.summary,
    openGraph: {
      title: `${article.name} — Leadership Style Knowledge Hub`,
      description: article.summary,
      type: 'article',
    },
  };
}

export default async function LeadershipStyleArticlePage({params}: PageProps) {
  const {slug} = await params;
  const article = getLeadershipStyleBySlug(slug);

  if (!article) {
    notFound();
  }

  const {previous, next} = getAdjacentStyles(article.slug);
  const relatedArticles = getRelatedStyles(article);

  return (
    <div>
      <ReadingProgress />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        <Breadcrumb
          items={[
            {label: 'Beranda', href: '/'},
            {label: 'Leadership Styles', href: '/leadership-styles/comparison'},
            {label: article.name},
          ]}
        />

        {/* Horizontal Style Switcher */}
        <nav
          aria-label="Navigasi enam gaya kepemimpinan"
          className="bg-white rounded-xl border border-slate-200 p-2.5"
        >
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {LEADERSHIP_STYLES.map((item) => {
              const isCurrent = item.slug === article.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/leadership-styles/${item.slug}`}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                    isCurrent
                      ? `${item.theme.solidBgClass} text-white`
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <StyleIcon slug={item.slug} className="w-3.5 h-3.5" />
                  <span className="font-mono tabular-nums">0{item.order}.</span>
                  <span>{item.name.replace(' Leadership', '')}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Editorial Article Masthead */}
        <header className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-slate-500">
            <span className="font-semibold text-sky-800">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              Artikel 0{article.order} / 06
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime}</span>
          </div>

          <div className="space-y-3 max-w-4xl">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-950 leading-[1.15]">
              {article.name}:{' '}
              <span className={`italic font-medium ${article.theme.textClass}`}>
                {article.tagline}
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
              {article.indonesianSubtitle} — {article.summary}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <span>
              Leadership Style Knowledge Hub · Program Leadership Training EMTEK
            </span>
            <span>Referensi Primer: Daniel Goleman (2000), HBR</span>
          </div>
        </header>

        {/* Main 70/30 Editorial Reading Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Article Body (12 Sections) */}
          <article className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-10 space-y-12">
            {/* 1. Introduction */}
            <section id="introduction" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  01 · Introduction
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Pengantar dan Pengertian
                </h2>
              </div>

              <div className="space-y-4 text-base text-slate-700 leading-[1.8] max-w-prose">
                {article.introduction.paragraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={
                      index === 0
                        ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-slate-950'
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="text-xs uppercase tracking-wider font-semibold text-slate-900">
                  Prinsip Inti
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {article.introduction.corePrinciple}
                </p>
              </div>

              {article.introduction.clarificationNote && (
                <aside className="p-5 rounded-xl bg-sky-50 border border-sky-200 space-y-1.5">
                  <p className="text-xs uppercase tracking-wider font-semibold text-sky-900">
                    Klarifikasi Konseptual
                  </p>
                  <p className="text-sm text-sky-950 leading-relaxed">
                    {article.introduction.clarificationNote}
                  </p>
                </aside>
              )}
            </section>

            {/* 2. Characteristics */}
            <section id="characteristics" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  02 · Characteristics
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Karakteristik Utama Pemimpin
                </h2>
              </div>

              <p className="text-base text-slate-700 leading-[1.75] max-w-prose">
                {article.characteristics.overview}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-900">
                    Ciri Pola Kepemimpinan
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                    {article.characteristics.traits.map((trait) => (
                      <li key={trait} className="flex items-start gap-2.5">
                        <span aria-hidden="true">•</span>
                        <span>{trait}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-900">
                    Contoh Perilaku di Tempat Kerja (Ilustrasi)
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                    {article.characteristics.observableBehaviors.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span aria-hidden="true">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 3. Communication Style */}
            <section id="communication-style" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  03 · Communication Style
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Gaya Komunikasi dengan Anggota Tim
                </h2>
              </div>

              <p className="text-base text-slate-700 leading-[1.75] max-w-prose">
                {article.communicationStyle.overview}
              </p>

              <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                {article.communicationStyle.principles.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-sky-800 pt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-4 pt-2">
                <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">
                  Pull Quotes — Contoh Kalimat Komunikasi Korporat
                </p>
                {article.communicationStyle.pullQuotes.map((pq) => (
                  <blockquote
                    key={pq.context}
                    className="py-4 border-y border-slate-200 space-y-1.5"
                  >
                    <p className="font-serif italic text-lg text-slate-900 leading-relaxed">
                      {pq.quote}
                    </p>
                    <footer className="text-xs text-slate-500">
                      Konteks: {pq.context}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </section>

            {/* 4. Problem Solving */}
            <section id="problem-solving" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  04 · Problem Solving
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Pendekatan Menyelesaikan Masalah
                </h2>
              </div>

              <p className="text-base text-slate-700 leading-[1.75] max-w-prose">
                {article.problemSolving.overview}
              </p>

              <ol className="space-y-2.5 bg-slate-50 rounded-xl border border-slate-200 p-5">
                {article.problemSolving.approachSteps.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                  >
                    <span className="font-mono text-xs font-semibold text-sky-800 pt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* 5. Decision Making */}
            <section id="decision-making" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  05 · Decision Making
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Pendekatan Pengambilan Keputusan
                </h2>
              </div>

              <p className="text-base text-slate-700 leading-[1.75] max-w-prose">
                {article.decisionMaking.overview}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {article.decisionMaking.dimensions.map((dim) => (
                  <div
                    key={dim.label}
                    className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1"
                  >
                    <dt className="text-xs font-semibold text-slate-900">
                      {dim.label}
                    </dt>
                    <dd className="text-sm text-slate-700 leading-relaxed">
                      {dim.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* 6. Team Motivation */}
            <section id="team-motivation" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  06 · Team Motivation
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Cara Memotivasi dan Menggerakkan Tim
                </h2>
              </div>

              <p className="text-base text-slate-700 leading-[1.75] max-w-prose">
                {article.teamMotivation.overview}
              </p>

              <p className="text-sm text-sky-950 bg-sky-50 border border-sky-200 rounded-lg p-4 leading-relaxed">
                {article.teamMotivation.nuanceNote}
              </p>

              <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                {article.teamMotivation.practices.map((practice) => (
                  <li key={practice} className="flex items-start gap-2.5">
                    <span aria-hidden="true">•</span>
                    <span>{practice}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 7. Less Suitable Situations */}
            <section id="less-suitable" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  07 · Less Suitable Situations
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Situasi Kerja yang Kurang Cocok
                </h2>
              </div>

              <div className="space-y-4">
                {article.lessSuitableSituations.map((item) => (
                  <div
                    key={item.title}
                    className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-sm leading-relaxed"
                  >
                    <h3 className="font-serif text-lg font-semibold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="text-slate-700">{item.description}</p>
                    <p className="text-slate-700">
                      <span className="font-semibold text-slate-900">
                        Potensi risiko:{' '}
                      </span>
                      {item.risk}
                    </p>
                    <p className="text-xs font-semibold text-sky-900 pt-1">
                      {item.alternative}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 8. Under Pressure */}
            <section id="under-pressure" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  08 · Under Pressure
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Respons Ketika Berada di Bawah Tekanan
                </h2>
              </div>

              <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-3">
                <ShieldAlert
                  className="w-4 h-4 text-amber-800 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm text-amber-950 leading-relaxed">
                  {article.underPressure.disclaimer}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-900">
                    Potensi Pergeseran Perilaku
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                    {article.underPressure.potentialShifts.map((shift) => (
                      <li key={shift} className="flex items-start gap-2">
                        <span aria-hidden="true">•</span>
                        <span>{shift}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2.5">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-sky-950">
                    Strategi Pengelolaan Diri (Self-Regulation)
                  </h3>
                  <ul className="space-y-2 text-sm text-sky-950 leading-relaxed">
                    {article.underPressure.selfRegulation.map((reg, idx) => (
                      <li key={reg} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold text-sky-800 pt-0.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{reg}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 9. Strengths and Weaknesses */}
            <section id="strengths-weaknesses" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  09 · Strengths and Weaknesses
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Kekuatan dan Kelemahan
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2.5">
                  <h3 className="text-sm font-bold text-emerald-950">
                    Strengths (Kekuatan)
                  </h3>
                  <ul className="space-y-2 text-sm text-emerald-950 leading-relaxed">
                    {article.strengthsAndWeaknesses.strengths.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span aria-hidden="true">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2.5">
                  <h3 className="text-sm font-bold text-rose-950">
                    Weaknesses (Kelemahan)
                  </h3>
                  <ul className="space-y-2 text-sm text-rose-950 leading-relaxed">
                    {article.strengthsAndWeaknesses.weaknesses.map((w) => (
                      <li key={w} className="flex items-start gap-2">
                        <span aria-hidden="true">•</span>
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 10. Development Opportunities */}
            <section
              id="development-opportunities"
              className="scroll-mt-24 space-y-5"
            >
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  10 · Development Opportunities
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Peluang Pengembangan dan Peningkatan Efektivitas
                </h2>
              </div>

              <p className="text-base text-slate-700 leading-[1.75] max-w-prose">
                {article.developmentOpportunities.overview}
              </p>

              <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                {article.developmentOpportunities.opportunities.map((opp) => (
                  <li key={opp} className="flex items-start gap-2.5">
                    <span aria-hidden="true">•</span>
                    <span>{opp}</span>
                  </li>
                ))}
              </ul>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 leading-relaxed">
                <span className="font-semibold text-slate-950">
                  Kombinasi Gaya yang Disarankan:{' '}
                </span>
                {article.developmentOpportunities.styleCombinations}
              </div>
            </section>

            {/* 11. Corporate Case Study */}
            <section id="corporate-case-study" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  11 · Corporate Case Study
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Contoh Penerapan dalam Situasi Perusahaan
                </h2>
              </div>

              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-sky-800">
                    {article.corporateCaseStudy.divisionContext} ·{' '}
                    {article.corporateCaseStudy.illustrationNote}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-slate-950">
                    {article.corporateCaseStudy.title}
                  </h3>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-950">Situasi: </span>
                  {article.corporateCaseStudy.situation}
                </p>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-900">
                    Penerapan Kepemimpinan:
                  </p>
                  <ol className="space-y-2">
                    {article.corporateCaseStudy.leadershipApplication.map(
                      (step, idx) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                        >
                          <span className="font-mono text-xs font-semibold text-sky-800 pt-0.5 tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      )
                    )}
                  </ol>
                </div>

                <p className="text-sm text-slate-800 pt-2 border-t border-slate-200 leading-relaxed">
                  <span className="font-semibold text-slate-950">
                    Hasil & Pembelajaran:{' '}
                  </span>
                  {article.corporateCaseStudy.outcomeAndReflection}
                </p>
              </div>
            </section>

            {/* 12. Key Takeaways */}
            <section id="key-takeaways" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  12 · Key Takeaways
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Poin Penting untuk Diingat
                </h2>
              </div>

              <div className="bg-slate-950 text-white rounded-xl p-6 space-y-3">
                <ul className="space-y-2.5 text-sm text-slate-200 leading-relaxed">
                  {article.keyTakeaways.map((point, idx) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold text-sky-300 pt-0.5 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </article>

          {/* Sticky Editorial Margin Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <p className="text-xs uppercase tracking-widest font-semibold text-slate-500">
                Table of Contents
              </p>
              <nav aria-label="Daftar isi artikel" className="space-y-1">
                {TOC_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block px-3 py-1.5 rounded-md text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 transition-colors"
                  >
                    {sec.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-2.5">
              <p className="text-xs uppercase tracking-widest font-semibold text-slate-500">
                Dampak terhadap Iklim Kerja
              </p>
              <p className={`text-sm font-semibold ${article.theme.textClass}`}>
                {article.climateImpact.summary}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {article.climateImpact.referenceNote}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                <BookOpen className="w-3.5 h-3.5 text-sky-800" aria-hidden="true" />
                <span>Landasan Referensi</span>
              </div>
              <ul className="space-y-2 text-xs">
                {article.sources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1.5 text-slate-600 hover:text-sky-800 transition-colors leading-relaxed"
                    >
                      <span>{src.label}</span>
                      <ExternalLink
                        className="w-3 h-3 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
              <Link
                href="/leadership-styles/comparison"
                className="block w-full text-center mt-2 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
              >
                Bandingkan dengan Gaya Lain
              </Link>
            </div>
          </aside>
        </div>

        {/* Related Articles */}
        <section className="space-y-4 pt-4">
          <h2 className="font-serif text-xl font-semibold text-slate-950">
            Related Leadership Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/leadership-styles/${rel.slug}`}
                className="group bg-white rounded-xl border border-slate-200 p-5 space-y-2 hover:border-slate-400 transition-colors"
              >
                <p className={`text-xs font-semibold ${rel.theme.textClass}`}>
                  {rel.tagline}
                </p>
                <h3 className="font-serif text-lg font-semibold text-slate-950 group-hover:text-sky-800 transition-colors">
                  {rel.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {rel.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Navigasi artikel sebelumnya dan berikutnya"
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2"
        >
          <Link
            href={`/leadership-styles/${previous.slug}`}
            className="flex items-center justify-between sm:justify-start gap-3 px-5 py-3.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
            <div className="text-left">
              <p className="text-xs text-slate-500">Artikel Sebelumnya</p>
              <p className="font-serif text-sm font-semibold text-slate-950">
                {previous.name}
              </p>
            </div>
          </Link>

          <Link
            href={`/leadership-styles/${next.slug}`}
            className="flex items-center justify-between sm:justify-end gap-3 px-5 py-3.5 rounded-xl bg-slate-950 text-white hover:bg-slate-800 transition-colors"
          >
            <div className="text-left sm:text-right">
              <p className="text-xs text-slate-300">Artikel Berikutnya</p>
              <p className="font-serif text-sm font-semibold text-white">
                {next.name}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </div>
  );
}

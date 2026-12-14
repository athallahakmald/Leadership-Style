'use client';

import {useState} from 'react';
import Link from 'next/link';
import {ArrowRight, Check} from 'lucide-react';
import {LEADERSHIP_STYLES} from '@/data/leadershipStyles';
import {LeadershipStyleSlug} from '@/types/leadership';
import {StyleIcon} from './StyleIcon';

export function ComparisonExplorer() {
  const [selectedSlugs, setSelectedSlugs] = useState<LeadershipStyleSlug[]>([
    'authoritative',
    'democratic',
    'coaching',
  ]);

  const toggleStyle = (slug: LeadershipStyleSlug) => {
    setSelectedSlugs((prev) => {
      if (prev.includes(slug)) {
        if (prev.length <= 2) return prev;
        return prev.filter((item) => item !== slug);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), slug];
      }
      return [...prev, slug];
    });
  };

  const selectedArticles = LEADERSHIP_STYLES.filter((s) =>
    selectedSlugs.includes(s.slug)
  );

  return (
    <div className="space-y-10">
      {/* Side-by-Side Comparison Selector */}
      <section className="space-y-5">
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-xl font-semibold text-slate-950">
                Bandingkan 2–3 Gaya Secara Berdampingan
              </h2>
              <p className="text-sm text-slate-600">
                Pilih dua atau tiga gaya untuk membandingkan karakteristik, komunikasi, keputusan, serta situasinya secara paralel.
              </p>
            </div>
            <span className="text-xs font-mono text-slate-600 tabular-nums whitespace-nowrap">
              {selectedSlugs.length} / 3 dipilih
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {LEADERSHIP_STYLES.map((style) => {
              const isSelected = selectedSlugs.includes(style.slug);
              return (
                <button
                  key={style.slug}
                  type="button"
                  onClick={() => toggleStyle(style.slug)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                    isSelected
                      ? `${style.theme.solidBgClass} text-white border-transparent`
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {isSelected ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <StyleIcon slug={style.slug} className="w-3.5 h-3.5" />
                  )}
                  <span>{style.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 ${
            selectedArticles.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
          } gap-6`}
        >
          {selectedArticles.map((style) => (
            <article
              key={style.slug}
              className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl font-semibold text-slate-950">
                      {style.name}
                    </h3>
                    <p
                      className={`font-serif italic text-sm font-medium ${style.theme.textClass}`}
                    >
                      {style.tagline}
                    </p>
                  </div>
                  <div
                    className={`w-10 h-10 rounded-lg ${style.theme.softBgClass} ${style.theme.textClass} border ${style.theme.borderClass} flex items-center justify-center shrink-0`}
                  >
                    <StyleIcon slug={style.slug} className="w-5 h-5" />
                  </div>
                </div>

                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Fokus Utama
                    </dt>
                    <dd className="text-slate-800 mt-1 leading-relaxed">
                      {style.comparisonRow.mainFocus}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Karakteristik
                    </dt>
                    <dd className="text-slate-700 mt-1 leading-relaxed">
                      {style.comparisonRow.characteristics}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Gaya Komunikasi
                    </dt>
                    <dd className="text-slate-700 mt-1 leading-relaxed">
                      {style.comparisonRow.communicationStyle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Pengambilan Keputusan
                    </dt>
                    <dd className="text-slate-700 mt-1 leading-relaxed">
                      {style.comparisonRow.decisionMaking}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Cara Memotivasi Tim
                    </dt>
                    <dd className="text-slate-700 mt-1 leading-relaxed">
                      {style.comparisonRow.teamMotivation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Situasi yang Paling Sesuai
                    </dt>
                    <dd className="text-slate-700 mt-1 leading-relaxed">
                      {style.comparisonRow.idealSituation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Potensi Risiko
                    </dt>
                    <dd className="text-slate-700 mt-1 leading-relaxed">
                      {style.comparisonRow.potentialRisk}
                    </dd>
                  </div>
                </dl>
              </div>

              <Link
                href={`/leadership-styles/${style.slug}`}
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
              >
                <span>Baca Artikel Lengkap</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Full Horizontal-Scrollable Comparison Table */}
      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 space-y-1">
          <h2 className="font-serif text-xl font-semibold text-slate-950">
            Tabel Matriks Perbandingan Enam Gaya Kepemimpinan
          </h2>
          <p className="text-sm text-slate-600">
            Geser secara horizontal pada layar kecil untuk melihat seluruh kolom perbandingan.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1040px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                <th className="py-3.5 px-4 w-48">Gaya Kepemimpinan</th>
                <th className="py-3.5 px-4">Fokus Utama</th>
                <th className="py-3.5 px-4">Karakteristik</th>
                <th className="py-3.5 px-4">Gaya Komunikasi</th>
                <th className="py-3.5 px-4">Pengambilan Keputusan</th>
                <th className="py-3.5 px-4">Cara Memotivasi Tim</th>
                <th className="py-3.5 px-4">Situasi Paling Sesuai</th>
                <th className="py-3.5 px-4">Potensi Risiko</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
              {LEADERSHIP_STYLES.map((style) => (
                <tr key={style.slug} className="hover:bg-slate-50/70 align-top">
                  <td className="py-4 px-4">
                    <Link
                      href={`/leadership-styles/${style.slug}`}
                      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded"
                    >
                      <span className="block font-serif font-semibold text-slate-950 group-hover:text-sky-800 transition-colors">
                        {style.name}
                      </span>
                      <span
                        className={`block font-serif italic text-xs mt-0.5 ${style.theme.textClass}`}
                      >
                        {style.tagline}
                      </span>
                    </Link>
                  </td>
                  <td className="py-4 px-4 leading-relaxed">
                    {style.comparisonRow.mainFocus}
                  </td>
                  <td className="py-4 px-4 leading-relaxed">
                    {style.comparisonRow.characteristics}
                  </td>
                  <td className="py-4 px-4 leading-relaxed">
                    {style.comparisonRow.communicationStyle}
                  </td>
                  <td className="py-4 px-4 leading-relaxed">
                    {style.comparisonRow.decisionMaking}
                  </td>
                  <td className="py-4 px-4 leading-relaxed">
                    {style.comparisonRow.teamMotivation}
                  </td>
                  <td className="py-4 px-4 leading-relaxed">
                    {style.comparisonRow.idealSituation}
                  </td>
                  <td className="py-4 px-4 leading-relaxed">
                    {style.comparisonRow.potentialRisk}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

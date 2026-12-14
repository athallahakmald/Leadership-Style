import {useState} from 'react';
import {ArrowRight, Check, Info} from 'lucide-react';
import {LEADERSHIP_STYLES} from '../data/leadershipStyles';
import {LeadershipStyleId} from '../types/leadership';
import {StyleIcon} from './StyleIcon';

interface ComparisonViewProps {
  onSelectStyle: (styleId: LeadershipStyleId) => void;
}

export function ComparisonView({onSelectStyle}: ComparisonViewProps) {
  const [selectedIds, setSelectedIds] = useState<LeadershipStyleId[]>([
    'authoritative',
    'democratic',
    'coaching',
  ]);

  const toggleStyle = (id: LeadershipStyleId) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 2) {
          return prev;
        }
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const selectedStyles = LEADERSHIP_STYLES.filter((s) =>
    selectedIds.includes(s.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Editorial Header */}
      <header className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10 space-y-4">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
            Rubrik Referensi · Matriks Komparasi
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-950">
            Perbandingan Enam Gaya Kepemimpinan Daniel Goleman
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Panduan pembacaan cepat untuk menelaah perbedaan fokus utama, pola komunikasi, pengambilan keputusan, motivasi tim, situasi ideal, serta potensi risiko dari keenam pendekatan.
          </p>
        </div>

        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-3">
          <Info className="w-4 h-4 text-sky-800 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-slate-700 leading-relaxed">
            Tidak ada satu gaya kepemimpinan yang selalu lebih unggul dibanding gaya lainnya. Pemimpin yang efektif memahami kapan masing-masing gaya memberikan dampak positif dan kapan gaya tersebut perlu dikombinasikan dengan pendekatan lain.
          </p>
        </div>
      </header>

      {/* Side-by-Side Reader Comparison */}
      <section className="space-y-5">
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-xl font-semibold text-slate-950">
                Pembacaan Berdampingan (2–3 Gaya)
              </h2>
              <p className="text-sm text-slate-600">
                Pilih dua atau tiga gaya untuk membandingkan karakteristik intinya secara paralel.
              </p>
            </div>
            <span className="text-xs font-mono text-slate-600 tabular-nums whitespace-nowrap">
              {selectedIds.length} / 3 gaya ditampilkan
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {LEADERSHIP_STYLES.map((style) => {
              const isSelected = selectedIds.includes(style.id);
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => toggleStyle(style.id)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                    isSelected
                      ? `${style.theme.solidBgClass} text-white border-transparent`
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {isSelected ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <StyleIcon styleId={style.id} className="w-3.5 h-3.5" />
                  )}
                  <span>{style.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 ${
            selectedStyles.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
          } gap-6`}
        >
          {selectedStyles.map((style) => (
            <article
              key={style.id}
              className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl font-semibold text-slate-950">
                      {style.name}
                    </h3>
                    <p className={`font-serif italic text-sm font-medium ${style.theme.textClass}`}>
                      {style.tagline}
                    </p>
                  </div>
                  <div
                    className={`w-10 h-10 rounded-lg ${style.theme.softBgClass} ${style.theme.textClass} border ${style.theme.borderClass} flex items-center justify-center shrink-0`}
                  >
                    <StyleIcon styleId={style.id} className="w-5 h-5" />
                  </div>
                </div>

                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Fokus Utama
                    </dt>
                    <dd className="text-slate-800 mt-1 leading-relaxed">
                      {style.comparisonSummary.mainFocus}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Pendekatan Komunikasi
                    </dt>
                    <dd className="text-slate-700 mt-1 leading-relaxed">
                      {style.comparisonSummary.communicationApproach}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Pengambilan Keputusan
                    </dt>
                    <dd className="text-slate-700 mt-1 leading-relaxed">
                      {style.comparisonSummary.decisionMakingApproach}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Motivasi Tim
                    </dt>
                    <dd className="text-slate-700 mt-1 leading-relaxed">
                      {style.comparisonSummary.teamMotivation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Situasi Ideal
                    </dt>
                    <dd className="text-slate-700 mt-1 leading-relaxed">
                      {style.comparisonSummary.idealSituation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Potensi Risiko
                    </dt>
                    <dd className="text-slate-700 mt-1 leading-relaxed">
                      {style.comparisonSummary.potentialRisk}
                    </dd>
                  </div>
                  <div className="pt-2 border-t border-slate-100">
                    <dt className="text-xs font-semibold text-slate-500">
                      Dampak Iklim Kerja (Goleman, 2000)
                    </dt>
                    <dd className={`mt-1 font-medium ${style.theme.textClass}`}>
                      {style.climateImpact.overallEffect}
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => onSelectStyle(style.id)}
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
              >
                <span>Baca Artikel Lengkap</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Full 7-Column Editorial Reference Table */}
      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 space-y-1">
          <h2 className="font-serif text-xl font-semibold text-slate-950">
            Tabel Matriks Perbandingan Lengkap
          </h2>
          <p className="text-sm text-slate-600">
            Ringkasan komparatif keenam gaya kepemimpinan untuk rujukan praktis sehari-hari.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[960px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                <th className="py-3.5 px-4 w-48">Leadership Style</th>
                <th className="py-3.5 px-4">Main Focus</th>
                <th className="py-3.5 px-4">Communication Approach</th>
                <th className="py-3.5 px-4">Decision-Making Approach</th>
                <th className="py-3.5 px-4">Team Motivation</th>
                <th className="py-3.5 px-4">Ideal Situation</th>
                <th className="py-3.5 px-4">Potential Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
              {LEADERSHIP_STYLES.map((style) => (
                <tr key={style.id} className="hover:bg-slate-50/70 align-top">
                  <td className="py-4 px-4">
                    <button
                      type="button"
                      onClick={() => onSelectStyle(style.id)}
                      className="text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded"
                    >
                      <span className="block font-serif font-semibold text-slate-950 group-hover:text-sky-800 transition-colors">
                        {style.name}
                      </span>
                      <span className={`block font-serif italic text-xs mt-0.5 ${style.theme.textClass}`}>
                        {style.tagline}
                      </span>
                    </button>
                  </td>
                  <td className="py-4 px-4 leading-relaxed">
                    {style.comparisonSummary.mainFocus}
                  </td>
                  <td className="py-4 px-4 leading-relaxed">
                    {style.comparisonSummary.communicationApproach}
                  </td>
                  <td className="py-4 px-4 leading-relaxed">
                    {style.comparisonSummary.decisionMakingApproach}
                  </td>
                  <td className="py-4 px-4 leading-relaxed">
                    {style.comparisonSummary.teamMotivation}
                  </td>
                  <td className="py-4 px-4 leading-relaxed">
                    {style.comparisonSummary.idealSituation}
                  </td>
                  <td className="py-4 px-4 leading-relaxed">
                    {style.comparisonSummary.potentialRisk}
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

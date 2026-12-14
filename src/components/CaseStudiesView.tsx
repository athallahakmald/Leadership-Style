import {useState} from 'react';
import {ArrowRight, BookOpen} from 'lucide-react';
import {LEADERSHIP_STYLES} from '../data/leadershipStyles';
import {
  CORPORATE_CASE_APPLICATIONS,
  SIMULATION_SCENARIOS,
} from '../data/scenariosAndCases';
import {LeadershipStyleId} from '../types/leadership';

interface CaseStudiesViewProps {
  onSelectStyle: (styleId: LeadershipStyleId) => void;
}

export function CaseStudiesView({onSelectStyle}: CaseStudiesViewProps) {
  const [styleFilter, setStyleFilter] = useState<'all' | LeadershipStyleId>('all');

  const filteredCorporateCases =
    styleFilter === 'all'
      ? CORPORATE_CASE_APPLICATIONS
      : CORPORATE_CASE_APPLICATIONS.filter(
          (item) => item.relevantStyleId === styleFilter
        );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12">
      {/* Editorial Header */}
      <header className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10 space-y-4">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
            Rubrik Studi Kasus · Aplikasi Lingkungan Korporat
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-950">
            Studi Kasus & Panduan Situasional Korporat
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Kumpulan esai analisis kasus di lingkungan perusahaan media, hiburan, dan teknologi untuk memperlihatkan cara memilih, mengombinasikan, dan menyesuaikan enam gaya kepemimpinan Daniel Goleman secara nyata.
          </p>
        </div>

        <p className="text-xs text-slate-500 border-t border-slate-200 pt-4">
          Catatan Redaksi: Seluruh skenario di halaman ini merupakan ilustrasi pembelajaran hipotetis untuk program Leadership Training, bukan laporan peristiwa aktual di PT Elang Mahkota Teknologi (EMTEK).
        </p>
      </header>

      {/* Part 1: 8 Corporate Case Study Articles with Style Filter */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
              Bagian 01 · Kasus Lintas Divisi
            </p>
            <h2 className="font-serif text-2xl font-semibold text-slate-950">
              Delapan Studi Kasus Lingkungan Kerja Korporat
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setStyleFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                styleFilter === 'all'
                  ? 'bg-slate-950 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Semua Gaya
            </button>
            {LEADERSHIP_STYLES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStyleFilter(s.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  styleFilter === s.id
                    ? `${s.theme.solidBgClass} text-white`
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {s.name.replace(' Leadership', '')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCorporateCases.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="space-y-1.5 border-b border-slate-100 pb-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-sky-800 tabular-nums">
                      KASUS 0{item.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.division}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-slate-950 leading-snug">
                    {item.title}
                  </h3>
                </div>

                <div className="space-y-3 text-sm leading-relaxed">
                  <div>
                    <p className="text-xs font-semibold text-slate-900">
                      Konteks & Permasalahan
                    </p>
                    <p className="text-slate-600 mt-1">{item.contextAndProblem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">
                      Kebutuhan Kepemimpinan
                    </p>
                    <p className="text-slate-600 mt-1">{item.leadershipNeed}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                    <p className="text-xs font-semibold text-sky-900">
                      Pendekatan Relevan: {item.relevantStyleName}
                    </p>
                    <p className="text-slate-700">{item.selectionRationale}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">
                      Alternatif Jika Situasi Berubah
                    </p>
                    <p className="text-slate-600 mt-1">
                      {item.alternativeApproachIfChanged}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-500">
                  Ilustrasi Pembelajaran
                </span>
                <button
                  type="button"
                  onClick={() => onSelectStyle(item.relevantStyleId)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800 hover:text-sky-950 transition-colors whitespace-nowrap"
                >
                  <span>Baca Artikel {item.relevantStyleName}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Part 2: 6 Core Situational Playbook Essays */}
      <section className="space-y-6">
        <div className="space-y-1 border-b border-slate-200 pb-4">
          <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
            Bagian 02 · Panduan Keputusan Situasional
          </p>
          <h2 className="font-serif text-2xl font-semibold text-slate-950">
            Enam Situasi Kritis Pemimpin & Analisis Pendekatan
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl">
            Telaah enam situasi tipikal yang dihadapi manajer lini pertama beserta alasan pemilihan gaya utama, risiko salah penerapan, dan kombinasi gaya yang disarankan.
          </p>
        </div>

        <div className="space-y-6">
          {SIMULATION_SCENARIOS.map((sc) => {
            const recommendedOpt = sc.options.find(
              (o) => o.styleId === sc.recommendedStyleId
            );
            return (
              <article
                key={sc.id}
                className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-5"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-sky-800 tabular-nums">
                        SITUASI 0{sc.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{sc.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{sc.divisionContext}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-slate-950">
                      {sc.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectStyle(sc.recommendedStyleId)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-950 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 self-start"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{recommendedOpt?.styleName}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-sm leading-relaxed">
                  <div className="lg:col-span-5 space-y-3">
                    <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">
                      Gambaran Situasi
                    </p>
                    <p className="text-slate-700 text-base leading-relaxed">
                      {sc.situationDescription}
                    </p>
                    <p className="font-serif italic text-sm text-sky-900 pt-2 border-t border-slate-100">
                      Intisari: {sc.keyTakeaway}
                    </p>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                      <p className="text-xs font-semibold text-slate-900">
                        Mengapa {recommendedOpt?.styleName} Paling Relevan
                      </p>
                      <p className="text-slate-700">{sc.recommendedExplanation}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-amber-50/70 border border-amber-200 space-y-1">
                        <p className="text-xs font-semibold text-amber-950">
                          Risiko Salah Penerapan
                        </p>
                        <p className="text-xs text-amber-950 leading-relaxed">
                          {sc.misapplicationRisk}
                        </p>
                      </div>

                      <div className="p-4 rounded-lg bg-sky-50/70 border border-sky-200 space-y-1">
                        <p className="text-xs font-semibold text-sky-950">
                          Kombinasi Gaya Pelengkap
                        </p>
                        <p className="text-xs text-sky-950 leading-relaxed">
                          {sc.complementaryCombination}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

import {useEffect, useState} from 'react';
import {ArrowLeft, ArrowRight, BookOpen, ShieldAlert} from 'lucide-react';
import {LEADERSHIP_STYLES, getStyleById} from '../data/leadershipStyles';
import {LeadershipStyleId} from '../types/leadership';
import {StyleIcon} from './StyleIcon';

interface StyleModuleViewProps {
  activeStyleId: LeadershipStyleId;
  onSelectStyle: (styleId: LeadershipStyleId) => void;
  onGoToComparison: () => void;
}

const ARTICLE_CHAPTERS = [
  {id: 'bagian-a', label: 'A. Pengertian'},
  {id: 'bagian-b', label: 'B. Karakteristik'},
  {id: 'bagian-c', label: 'C. Gaya Komunikasi'},
  {id: 'bagian-d', label: 'D. Problem Solving'},
  {id: 'bagian-e', label: 'E. Decision Making'},
  {id: 'bagian-f', label: 'F. Cara Memotivasi Tim'},
  {id: 'bagian-g', label: 'G. Situasi Kurang Cocok'},
  {id: 'bagian-h', label: 'H. Mengatasi Under Pressure'},
  {id: 'bagian-i', label: 'I. Kekuatan, Kelemahan & Peluang'},
];

export function StyleModuleView({
  activeStyleId,
  onSelectStyle,
  onGoToComparison,
}: StyleModuleViewProps) {
  const [readProgress, setReadProgress] = useState(0);
  const style = getStyleById(activeStyleId);

  const currentIndex = LEADERSHIP_STYLES.findIndex((s) => s.id === style.id);
  const prevStyle =
    LEADERSHIP_STYLES[
      (currentIndex - 1 + LEADERSHIP_STYLES.length) % LEADERSHIP_STYLES.length
    ];
  const nextStyle =
    LEADERSHIP_STYLES[(currentIndex + 1) % LEADERSHIP_STYLES.length];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, {passive: true});
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeStyleId]);

  const handleStyleChange = (id: LeadershipStyleId) => {
    onSelectStyle(id);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div>
      {/* Thin editorial reading depth bar */}
      <div
        aria-hidden="true"
        className="sticky top-16 z-30 h-0.5 w-full bg-slate-200"
      >
        <div
          className="h-full bg-sky-800 transition-[width] duration-100"
          style={{width: `${readProgress}%`}}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Horizontal Article Switcher */}
        <div className="bg-white rounded-xl border border-slate-200 p-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {LEADERSHIP_STYLES.map((item) => {
              const isCurrent = item.id === style.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleStyleChange(item.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                    isCurrent
                      ? `${item.theme.solidBgClass} text-white`
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <StyleIcon styleId={item.id} className="w-3.5 h-3.5" />
                  <span className="font-mono tabular-nums">0{item.order}.</span>
                  <span>{item.name.replace(' Leadership', '')}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Article Masthead */}
        <header className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-slate-500">
            <span className="font-semibold text-sky-800">
              Seri Kepemimpinan Goleman
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Artikel 0{style.order} / 06</span>
            <span aria-hidden="true">·</span>
            <span>Estimasi baca 8 menit</span>
          </div>

          <div className="space-y-3 max-w-4xl">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-950 leading-[1.15]">
              {style.name}: <span className={`italic font-medium ${style.theme.textClass}`}>{style.tagline}</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
              {style.indonesianSubtitle} — {style.shortSummary}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <span>
              Ditulis untuk First-Level Manager, Supervisor & Emerging Leaders · EMTEK Leadership Training
            </span>
            <span>
              Referensi Primer: Goleman, D. (2000), Harvard Business Review
            </span>
          </div>
        </header>

        {/* Two-Column Asymmetric Reading Canvas (70% Main Article / 30% Sticky Margin Rail) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Long-Form Essay */}
          <article className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-10 space-y-12">
            {/* A. Pengertian */}
            <section id="bagian-a" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  Bagian A
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Pengertian dan Prinsip Dasar
                </h2>
              </div>

              <p className="text-base text-slate-700 leading-[1.8] max-w-prose first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-slate-950">
                {style.definition.summary}
              </p>

              {style.definition.clarificationNote && (
                <aside className="p-5 rounded-xl bg-sky-50 border border-sky-200 space-y-1.5">
                  <p className="text-xs uppercase tracking-wider font-semibold text-sky-900">
                    Klarifikasi Teori: Authoritative vs. Autocratic
                  </p>
                  <p className="text-sm text-sky-950 leading-relaxed">
                    {style.definition.clarificationNote}
                  </p>
                </aside>
              )}

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1">
                  <dt className="text-xs font-semibold text-slate-900">Prinsip Dasar</dt>
                  <dd className="text-sm text-slate-700 leading-relaxed">
                    {style.definition.corePrinciple}
                  </dd>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1">
                  <dt className="text-xs font-semibold text-slate-900">Orientasi Utama</dt>
                  <dd className="text-sm text-slate-700 leading-relaxed">
                    {style.definition.primaryOrientation}
                  </dd>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1">
                  <dt className="text-xs font-semibold text-slate-900">Tujuan Pendekatan</dt>
                  <dd className="text-sm text-slate-700 leading-relaxed">
                    {style.definition.objective}
                  </dd>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1">
                  <dt className="text-xs font-semibold text-slate-900">Pengaruh pada Relasi Tim</dt>
                  <dd className="text-sm text-slate-700 leading-relaxed">
                    {style.definition.relationshipImpact}
                  </dd>
                </div>
              </dl>
            </section>

            {/* B. Karakteristik */}
            <section id="bagian-b" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  Bagian B
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Karakteristik Perilaku Pemimpin
                </h2>
              </div>

              <div className="space-y-3 text-base text-slate-700 leading-[1.75] max-w-prose">
                <p>
                  <span className="font-semibold text-slate-950">Pola perilaku dan pemberian arahan: </span>
                  {style.characteristics.behaviorPattern} {style.characteristics.givingDirection}
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Pengelolaan dan keterlibatan tim: </span>
                  {style.characteristics.managingTeam} {style.characteristics.teamInvolvement}
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Orientasi target, pengawasan, dan feedback: </span>
                  {style.characteristics.targetVsInterpersonal} {style.characteristics.supervisionAndFeedback}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <p className="text-xs uppercase tracking-wider font-semibold text-slate-900">
                  Contoh Perilaku Konkret yang Dapat Diamati di Lingkungan Kerja
                </p>
                <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                  {style.characteristics.workplaceExamples.map((example, idx) => (
                    <li key={example} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold text-sky-800 pt-0.5 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* C. Gaya Komunikasi */}
            <section id="bagian-c" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  Bagian C
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Gaya Komunikasi di Lingkungan Kerja
                </h2>
              </div>

              <div className="space-y-3 text-base text-slate-700 leading-[1.75] max-w-prose">
                <p>
                  <span className="font-semibold text-slate-950">Menyampaikan instruksi dan ekspektasi: </span>
                  {style.communication.deliveringInstructions} {style.communication.settingExpectations}
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Memberikan feedback dan mendengarkan tim: </span>
                  {style.communication.givingFeedback} {style.communication.listeningToOpinions}
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Menghadapi perbedaan pendapat: </span>
                  {style.communication.handlingDisagreements}
                </p>
              </div>

              {/* Editorial Pull Quotes for Sample Corporate Phrases */}
              <div className="space-y-5 pt-2">
                <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">
                  Contoh Kalimat Komunikasi Korporat
                </p>
                <div className="space-y-4">
                  {style.communication.samplePhrases.map((item) => (
                    <blockquote
                      key={item.context}
                      className="py-4 border-y border-slate-200 space-y-1.5"
                    >
                      <p className="font-serif italic text-lg text-slate-900 leading-relaxed">
                        {item.phrase}
                      </p>
                      <footer className="text-xs text-slate-500">
                        Konteks: {item.context}
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </section>

            {/* D. Problem Solving */}
            <section id="bagian-d" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  Bagian D
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Pendekatan Problem Solving
                </h2>
              </div>

              <div className="space-y-3 text-base text-slate-700 leading-[1.75] max-w-prose">
                <p>
                  <span className="font-semibold text-slate-950">Identifikasi dan penggalian informasi: </span>
                  {style.problemSolving.problemIdentification} {style.problemSolving.informationGathering}
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Keterlibatan tim dan pencarian alternatif solusi: </span>
                  {style.problemSolving.teamInvolvementLevel} {style.problemSolving.alternativeSolutions}
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Tindakan korektif dan evaluasi hasil: </span>
                  {style.problemSolving.correctiveAction} {style.problemSolving.evaluation}
                </p>
              </div>

              <div className="p-5 sm:p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-slate-950">
                    {style.problemSolving.caseSimulation.title}
                  </h3>
                  <span className="text-xs text-slate-500">
                    {style.problemSolving.caseSimulation.divisionContext}
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {style.problemSolving.caseSimulation.scenario}
                </p>
                <ol className="space-y-2 pt-1">
                  {style.problemSolving.caseSimulation.steps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                    >
                      <span className="font-mono text-xs font-semibold text-sky-800 pt-0.5 tabular-nums">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* E. Decision Making */}
            <section id="bagian-e" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  Bagian E
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Pola Decision Making
                </h2>
              </div>

              <div className="space-y-3 text-base text-slate-700 leading-[1.75] max-w-prose">
                <p>
                  <span className="font-semibold text-slate-950">Pemilik keputusan dan keterlibatan tim: </span>
                  {style.decisionMaking.decisionOwner} {style.decisionMaking.teamInvolvement}
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Kebutuhan informasi dan kecepatan keputusan: </span>
                  {style.decisionMaking.requiredInformation} {style.decisionMaking.decisionSpeed}
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Pertimbangan risiko dan delegasi: </span>
                  {style.decisionMaking.riskConsideration} {style.decisionMaking.consultationOrDelegation}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <h3 className="font-serif text-base font-semibold text-slate-950">
                  {style.decisionMaking.corporateExample.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <span className="font-semibold text-slate-800">Konteks: </span>
                  {style.decisionMaking.corporateExample.context}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">Proses Keputusan: </span>
                  {style.decisionMaking.corporateExample.decisionProcess}
                </p>
              </div>
            </section>

            {/* F. Cara Memotivasi Tim */}
            <section id="bagian-f" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  Bagian F
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Cara Memotivasi Anggota Tim
                </h2>
              </div>

              <p className="text-sm text-sky-950 bg-sky-50 border border-sky-200 rounded-lg p-4 leading-relaxed">
                {style.teamMotivation.motivationNote}
              </p>

              <div className="space-y-3 text-base text-slate-700 leading-[1.75] max-w-prose">
                <p>
                  <span className="font-semibold text-slate-950">Bentuk apresiasi dan membangun kepercayaan: </span>
                  {style.teamMotivation.appreciationForm} {style.teamMotivation.buildingTrust}
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Keterlibatan, semangat kerja, dan tantangan berkembang: </span>
                  {style.teamMotivation.increasingEngagement} {style.teamMotivation.sustainingMorale} {style.teamMotivation.growthAndChallenge}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <p className="text-xs uppercase tracking-wider font-semibold text-slate-900">
                  Faktor Pemicu Motivasi & Praktik First-Level Manager
                </p>
                <ul className="space-y-2 text-sm text-slate-700">
                  {style.teamMotivation.motivatingFactors.map((factor) => (
                    <li key={factor} className="flex items-start gap-2.5">
                      <span aria-hidden="true">•</span>
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-slate-800 pt-2 border-t border-slate-200 leading-relaxed">
                  <span className="font-semibold">Contoh tindakan manager: </span>
                  {style.teamMotivation.managerActionExample}
                </p>
              </div>
            </section>

            {/* G. Situasi Kurang Cocok */}
            <section id="bagian-g" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  Bagian G
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Kondisi Kerja yang Kurang Cocok
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed max-w-prose">
                Tidak ada satu pun gaya kepemimpinan dalam model Goleman yang sepenuhnya keliru. Ketidakefektifan muncul ketika gaya diterapkan pada situasi kerja yang tidak sesuai.
              </p>

              <div className="space-y-4">
                {style.lessSuitableSituations.map((situation) => (
                  <div
                    key={situation.situationTitle}
                    className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-sm leading-relaxed"
                  >
                    <h3 className="font-serif text-lg font-semibold text-slate-950">
                      {situation.situationTitle}
                    </h3>
                    <p className="text-slate-700">
                      <span className="font-semibold text-slate-900">Karakteristik: </span>
                      {situation.characteristics}
                    </p>
                    <p className="text-slate-700">
                      <span className="font-semibold text-slate-900">Mengapa kurang sesuai: </span>
                      {situation.whyLessSuitable}
                    </p>
                    <p className="text-slate-700">
                      <span className="font-semibold text-slate-900">Dampak ke tim & kinerja: </span>
                      {situation.negativeImpact} {situation.performanceRisk}
                    </p>
                    <p className="text-xs font-semibold text-sky-900 pt-1">
                      Alternatif yang dapat dipertimbangkan: {situation.recommendedAlternative}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* H. Mengatasi Under Pressure */}
            <section id="bagian-h" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  Bagian H
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Mengatasi Situasi Under Pressure & Self-Regulation
                </h2>
              </div>

              <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-3">
                <ShieldAlert className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-amber-950 leading-relaxed">
                  {style.underPressure.conceptualDisclaimer}
                </p>
              </div>

              <div className="space-y-3 text-base text-slate-700 leading-[1.75] max-w-prose">
                <p>
                  <span className="font-semibold text-slate-950">Potensi pergeseran perilaku & risiko relasi: </span>
                  {style.underPressure.behavioralShifts} {style.underPressure.relationshipRisks}
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Kesalahan komunikasi & pengambilan keputusan: </span>
                  {style.underPressure.communicationDecisionPitfalls}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <p className="text-xs uppercase tracking-wider font-semibold text-slate-900">
                    Kemungkinan Respons Under Pressure
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                    {style.underPressure.possibleResponses.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2.5">
                  <p className="text-xs uppercase tracking-wider font-semibold text-sky-950">
                    Strategi Self-Regulation Pemimpin
                  </p>
                  <ul className="space-y-2 text-sm text-sky-950 leading-relaxed">
                    {style.underPressure.selfRegulationStrategies.map((item, i) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold text-sky-800 pt-0.5 tabular-nums">
                          0{i + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
                <p>
                  <span className="font-semibold text-slate-950">Menjaga objektivitas & integritas: </span>
                  {style.underPressure.maintainingObjectivityAndIntegrity}
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Penyesuaian saat situasi berubah: </span>
                  {style.underPressure.adaptingStyleWhenSituationChanges}
                </p>
              </div>

              <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-1.5 text-sm leading-relaxed">
                <p className="text-xs uppercase tracking-wider font-semibold text-sky-800">
                  Ilustrasi Tekanan Kerja & Rekomendasi Tindakan
                </p>
                <p className="text-slate-700">
                  {style.underPressure.pressureScenario.situation}
                </p>
                <p className="text-slate-950 font-medium pt-1">
                  Rekomendasi: {style.underPressure.pressureScenario.recommendedAction}
                </p>
              </div>
            </section>

            {/* I. Kekuatan, Kelemahan & Peluang */}
            <section id="bagian-i" className="scroll-mt-24 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
                  Bagian I
                </p>
                <h2 className="font-serif text-2xl font-semibold text-slate-950">
                  Kekuatan, Kelemahan, dan Peluang
                </h2>
                <p className="text-xs text-slate-500">
                  {style.swotAnalysis.strengthsVsOpportunitiesNote}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2.5">
                  <h3 className="text-sm font-bold text-emerald-950">Strengths</h3>
                  <ul className="space-y-2 text-xs text-emerald-950 leading-relaxed">
                    {style.swotAnalysis.strengths.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2.5">
                  <h3 className="text-sm font-bold text-rose-950">Weaknesses</h3>
                  <ul className="space-y-2 text-xs text-rose-950 leading-relaxed">
                    {style.swotAnalysis.weaknesses.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2.5">
                  <h3 className="text-sm font-bold text-sky-950">Opportunities</h3>
                  <ul className="space-y-2 text-xs text-sky-950 leading-relaxed">
                    {style.swotAnalysis.opportunities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </article>

          {/* Sticky Editorial Margin Rail (30%) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <p className="text-xs uppercase tracking-widest font-semibold text-slate-500">
                Daftar Isi Artikel
              </p>
              <nav aria-label="Daftar isi artikel" className="space-y-1">
                {ARTICLE_CHAPTERS.map((chapter) => (
                  <a
                    key={chapter.id}
                    href={`#${chapter.id}`}
                    className="block px-3 py-1.5 rounded-md text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 transition-colors"
                  >
                    {chapter.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-2.5">
              <p className="text-xs uppercase tracking-widest font-semibold text-slate-500">
                Catatan Iklim Organisasi (Goleman, 2000)
              </p>
              <p className={`text-sm font-semibold ${style.theme.textClass}`}>
                {style.climateImpact.overallEffect}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {style.climateImpact.golemanNote}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                <BookOpen className="w-3.5 h-3.5 text-sky-800" aria-hidden="true" />
                <span>Sumber Referensi Artikel</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                {style.inlineSources.map((src) => (
                  <li key={src}>{src}</li>
                ))}
              </ul>
              <button
                type="button"
                onClick={onGoToComparison}
                className="w-full mt-2 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
              >
                Bandingkan dengan Gaya Lain
              </button>
            </div>
          </aside>
        </div>

        {/* Previous / Next Article Navigation */}
        <nav
          aria-label="Navigasi antar artikel gaya kepemimpinan"
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2"
        >
          <button
            type="button"
            onClick={() => handleStyleChange(prevStyle.id)}
            className="flex items-center justify-between sm:justify-start gap-3 px-5 py-3.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
          >
            <ArrowLeft className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
            <div className="text-left">
              <p className="text-xs text-slate-500">Artikel Sebelumnya</p>
              <p className="font-serif text-sm font-semibold text-slate-950">{prevStyle.name}</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleStyleChange(nextStyle.id)}
            className="flex items-center justify-between sm:justify-end gap-3 px-5 py-3.5 rounded-xl bg-slate-950 text-white hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
          >
            <div className="text-left sm:text-right">
              <p className="text-xs text-slate-300">Artikel Berikutnya</p>
              <p className="font-serif text-sm font-semibold text-white">{nextStyle.name}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </div>
  );
}

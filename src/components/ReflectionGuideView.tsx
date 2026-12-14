import {useState} from 'react';
import {ArrowRight, Check, Copy, Info} from 'lucide-react';
import {REFLECTION_QUESTIONS} from '../data/scenariosAndCases';
import {AppSection} from '../types/leadership';

interface ReflectionGuideViewProps {
  onNavigate: (section: AppSection) => void;
}

export function ReflectionGuideView({onNavigate}: ReflectionGuideViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyGuide = async () => {
    const text = [
      'PANDUAN REFLEKSI KEPEMIMPINAN PRIBADI',
      'EMTEK Leadership Training · Self Leadership with Integrity',
      'Kerangka: Six Leadership Styles by Daniel Goleman',
      '------------------------------------------------------------',
      '',
      ...REFLECTION_QUESTIONS.flatMap((q) => [
        `${q.number}. ${q.question}`,
        `   Fokus tinjauan: ${q.helperPrompt}`,
        '',
      ]),
      'Prinsip Pengembangan:',
      'Kepemimpinan efektif bukan tentang memiliki satu gaya sempurna, melainkan kemampuan mengenali kapan, mengapa, dan bagaimana menyesuaikan pendekatan dengan situasi serta orang yang Anda pimpin.',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Editorial Header */}
      <header className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
              Panduan Bacaan & Evaluasi Diri
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-950">
              Panduan Refleksi Kepemimpinan bagi Pemimpin Adaptif
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Kumpulan pertanyaan reflektif untuk membantu First-Level Manager, Supervisor, dan calon pemimpin meninjau kebiasaan kepemimpinan sehari-hari secara jujur di jurnal pribadi atau sesi diskusi mentoring.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyGuide}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start md:self-auto ${
              copied
                ? 'bg-emerald-700 text-white'
                : 'bg-slate-950 text-white hover:bg-slate-800'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Daftar Pertanyaan Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Salin Panduan Refleksi</span>
              </>
            )}
          </button>
        </div>

        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-3">
          <Info className="w-4 h-4 text-sky-800 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-slate-700 leading-relaxed">
            Panduan ini disusun sebagai bahan bacaan kontemplatif dan diskusi pelatihan—bukan kuesioner penilaian atau tes kepribadian. Gunakan pertanyaan berikut untuk menulis catatan pribadi Anda atau berdiskusi bersama mentor.
          </p>
        </div>
      </header>

      {/* Editorial Essay + 7 Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <article className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-10 space-y-8">
          <div className="space-y-4 border-b border-slate-200 pb-6">
            <h2 className="font-serif text-2xl font-semibold text-slate-950">
              Tujuh Pertanyaan Kunci Evaluasi Praktik Kepemimpinan
            </h2>
            <p className="text-base text-slate-700 leading-[1.75] max-w-prose">
              Dalam riset Daniel Goleman, pemimpin yang paling berdampak memiliki kesadaran diri (self-awareness) untuk mengenali kecenderungan alaminya, serta keluwesan untuk memperluas repertoar gaya kepemimpinannya seiring bertambahnya kompleksitas peran.
            </p>
          </div>

          <div className="divide-y divide-slate-200">
            {REFLECTION_QUESTIONS.map((q) => (
              <section key={q.id} className="py-6 first:pt-0 last:pb-0 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-sky-800 pt-1 tabular-nums">
                    0{q.number}.
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-semibold text-slate-950 leading-snug">
                      {q.question}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {q.helperPrompt}
                    </p>
                    <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200/80 rounded-lg p-3 leading-relaxed">
                      <span className="font-semibold text-slate-700">
                        Contoh arah refleksi:{' '}
                      </span>
                      {q.sampleAnswer}
                    </p>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </article>

        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
            <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
              Prinsip Pengembangan Diri
            </p>
            <h3 className="font-serif text-lg font-semibold text-slate-950">
              Tiga Langkah Memperluas Repertoar Gaya
            </h3>
            <ol className="space-y-3 text-sm text-slate-700 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-sky-800 pt-0.5 tabular-nums">
                  01.
                </span>
                <span>
                  Kenali dua gaya yang paling otomatis Anda pakai saat tergesa-gesa atau di bawah tekanan tenggat.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-sky-800 pt-0.5 tabular-nums">
                  02.
                </span>
                <span>
                  Pilih satu gaya pelengkap yang jarang Anda gunakan (misalnya Coaching atau Affiliative) dan identifikasi momen rapat mingguan untuk melatihnya.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-sky-800 pt-0.5 tabular-nums">
                  03.
                </span>
                <span>
                  Diskusikan hasil pengamatan Anda bersama rekan manajer atau atasan langsung untuk memperoleh umpan balik objektif.
                </span>
              </li>
            </ol>
          </div>

          <div className="bg-slate-950 text-white rounded-xl p-6 space-y-3">
            <p className="text-xs uppercase tracking-widest font-semibold text-sky-300">
              Bacaan Lanjutan
            </p>
            <p className="font-serif italic text-sm text-slate-200 leading-relaxed">
              “Effective leadership is not about having one perfect leadership style. It is about knowing when, why, and how to adapt your leadership approach to the situation and the people you lead.”
            </p>
            <button
              type="button"
              onClick={() => onNavigate('articles')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300 hover:text-white pt-2"
            >
              <span>Kembali ke Seri Artikel 6 Gaya</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

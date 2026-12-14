import type {Metadata} from 'next';
import {Info} from 'lucide-react';
import {Breadcrumb} from '@/components/Breadcrumb';
import {ComparisonExplorer} from '@/components/ComparisonExplorer';

export const metadata: Metadata = {
  title: 'Perbandingan Enam Gaya Kepemimpinan',
  description:
    'Artikel komparatif yang membandingkan fokus utama, karakteristik, komunikasi, pengambilan keputusan, motivasi tim, situasi sesuai, dan risiko keenam gaya kepemimpinan Daniel Goleman.',
};

export default function ComparisonPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <Breadcrumb
        items={[
          {label: 'Beranda', href: '/'},
          {label: 'Leadership Styles', href: '/leadership-styles/coercive'},
          {label: 'Perbandingan'},
        ]}
      />

      <header className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10 space-y-4">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
            Artikel Komparatif · Kerangka Daniel Goleman (2000)
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-950">
            Perbandingan Enam Gaya Kepemimpinan
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Memahami kesamaan dan perbedaan antara Coercive, Authoritative, Affiliative, Democratic, Pacesetting, dan Coaching membantu pemimpin memilih pendekatan yang paling selaras dengan situasi kerja.
          </p>
        </div>

        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-3">
          <Info className="w-4 h-4 text-sky-800 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-slate-700 leading-relaxed">
            Tidak ada satu gaya yang selalu paling unggul untuk seluruh kondisi. Efektivitas kepemimpinan bergantung pada konteks situasi, kesiapan anggota tim, dan tujuan organisasi.
          </p>
        </div>
      </header>

      <ComparisonExplorer />
    </div>
  );
}

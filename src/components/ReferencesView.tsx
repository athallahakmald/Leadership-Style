import {BookOpen, ExternalLink, ShieldCheck} from 'lucide-react';
import {REFERENCES_DATA} from '../data/scenariosAndCases';

export function ReferencesView() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Editorial Header */}
      <header className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10 space-y-3">
        <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
          Daftar Pustaka & Validasi Akademik
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-950">
          Referensi Ilmiah dan Dasar Konseptual
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
          Seluruh materi dalam Leadership Style Knowledge Hub merujuk pada sumber primer karya Daniel Goleman (2000) di Harvard Business Review serta referensi pendukung dari BINUS University.
        </p>
      </header>

      {/* Reference List */}
      <section className="space-y-4">
        {REFERENCES_DATA.map((ref, idx) => (
          <article
            key={ref.id}
            className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 flex flex-col md:flex-row md:items-start justify-between gap-6"
          >
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-sky-800 tabular-nums">
                  0{idx + 1}.
                </span>
                <span>{ref.tier}</span>
                <span aria-hidden="true">·</span>
                <span>{ref.organizationOrJournal}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{ref.year}</span>
              </div>

              <h2 className="font-serif text-xl font-semibold text-slate-950">
                {ref.citation}
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed">
                {ref.scopeNote}
              </p>
            </div>

            <a
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 self-start"
            >
              <span>Buka Tautan Sumber</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </article>
        ))}
      </section>

      {/* Methodological Distinction */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
          <div className="flex items-center gap-2 text-base font-bold text-slate-950">
            <BookOpen className="w-4 h-4 text-sky-800" aria-hidden="true" />
            <h2 className="font-serif text-lg font-semibold">
              Pemisahan Fakta Ilmiah, Interpretasi & Ilustrasi
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
            <li>
              <span className="font-semibold text-slate-900">Kerangka Primer Goleman (2000): </span>
              Klasifikasi enam gaya kepemimpinan dan dampaknya terhadap dimensi iklim kerja bersumber dari artikel Harvard Business Review oleh Daniel Goleman (2000).
            </li>
            <li>
              <span className="font-semibold text-slate-900">Aplikasi Manajerial & Pengelolaan Tekanan: </span>
              Contoh kalimat komunikasi, panduan problem solving, serta pembahasan respons di bawah tekanan merupakan interpretasi instruksional bagi konteks pelatihan manajer—bukan klaim empiris yang berlaku mutlak bagi setiap individu.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Studi Kasus Korporat: </span>
              Seluruh skenario divisi Creative, Marketing, Technology, Operations, dan Corporate Communication adalah ilustrasi hipotetis untuk pembelajaran, bukan catatan kejadian aktual di PT Elang Mahkota Teknologi (EMTEK).
            </li>
          </ul>
        </article>

        <article className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
          <div className="flex items-center gap-2 text-base font-bold text-slate-950">
            <ShieldCheck className="w-4 h-4 text-sky-800" aria-hidden="true" />
            <h2 className="font-serif text-lg font-semibold">
              Prinsip Penggunaan Konsep
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
            <li>
              <span className="font-semibold text-slate-900">Pendekatan Perilaku, Bukan Tipe Kepribadian: </span>
              Enam gaya Goleman bukan label kepribadian permanen, melainkan pilihan perilaku kepemimpinan yang dapat dipelajari sesuai situasi kerja.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Authoritative vs. Autocratic: </span>
              Authoritative Leadership berfokus pada visi dan kejelasan tujuan ("Come with me") sembari memberi ruang otonomi cara kerja kepada tim, berbeda dari pendekatan otoriter sepihak.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Peran Referensi Pendukung: </span>
              Artikel dari School of Information Systems BINUS University (2017 & 2019) digunakan sebagai referensi pendukung di samping publikasi primer Harvard Business Review.
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}

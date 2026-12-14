import {AppSection} from '../types/leadership';

interface FooterProps {
  onNavigate: (section: AppSection) => void;
}

export function Footer({onNavigate}: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-6 space-y-3">
            <p className="font-serif text-lg font-semibold text-white">
              Leadership Style Knowledge Hub
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
              Portal artikel edukasi kepemimpinan korporat untuk program Leadership Training: Self Leadership with Integrity di PT Elang Mahkota Teknologi (EMTEK). Disusun berdasarkan kerangka Six Leadership Styles by Daniel Goleman (2000).
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-sm font-semibold text-white">Rubrik Editorial</p>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('articles')}
                  className="hover:text-white transition-colors"
                >
                  Seri Artikel 6 Gaya
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('comparison')}
                  className="hover:text-white transition-colors"
                >
                  Matriks Perbandingan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cases')}
                  className="hover:text-white transition-colors"
                >
                  Studi Kasus Korporat
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-sm font-semibold text-white">Rujukan & Panduan</p>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('reflection-guide')}
                  className="hover:text-white transition-colors"
                >
                  Panduan Refleksi Pemimpin
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('references')}
                  className="hover:text-white transition-colors"
                >
                  Daftar Referensi Ilmiah
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            Seluruh studi kasus korporat disajikan sebagai ilustrasi pembelajaran, bukan catatan peristiwa aktual di EMTEK.
          </p>
          <p className="whitespace-nowrap">
            EMTEK Leadership Training · Self Leadership with Integrity
          </p>
        </div>
      </div>
    </footer>
  );
}

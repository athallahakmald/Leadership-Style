import Link from 'next/link';
import {ExternalLink} from 'lucide-react';
import {REFERENCE_SOURCES} from '@/data/insights';
import {LEADERSHIP_STYLES} from '@/data/leadershipStyles';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <p className="font-serif text-lg font-semibold text-white">
              Leadership Style Knowledge Hub
            </p>
            <p className="font-serif italic text-xs text-sky-300">
              Understand Your Style. Adapt Your Leadership. Empower Your Team.
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Media pembelajaran mandiri dan publikasi edukasi kepemimpinan untuk program Leadership Training PT Elang Mahkota Teknologi (EMTEK) berdasarkan kerangka Six Leadership Styles Daniel Goleman.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-sm font-semibold text-white">Artikel Gaya</p>
            <ul className="space-y-1.5 text-sm text-slate-300">
              {LEADERSHIP_STYLES.map((style) => (
                <li key={style.slug}>
                  <Link
                    href={`/leadership-styles/${style.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {style.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-sm font-semibold text-white">
              Rubrik & Referensi Utama
            </p>
            <ul className="space-y-1.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/leadership-styles/comparison"
                  className="hover:text-white transition-colors"
                >
                  Perbandingan Enam Gaya
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="hover:text-white transition-colors"
                >
                  Editorial Insights: Adaptive Leadership
                </Link>
              </li>
            </ul>
            <div className="pt-2 space-y-1.5">
              {REFERENCE_SOURCES.map((ref) => (
                <a
                  key={ref.id}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-sky-300 transition-colors"
                >
                  <span>
                    {ref.authorOrInstitution} ({ref.year}) — {ref.title}
                  </span>
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            Seluruh studi kasus korporat disajikan sebagai ilustrasi pembelajaran untuk lingkungan media, digital, dan teknologi.
          </p>
          <p className="whitespace-nowrap">
            EMTEK Leadership Training · Leadership Style Knowledge Hub
          </p>
        </div>
      </div>
    </footer>
  );
}

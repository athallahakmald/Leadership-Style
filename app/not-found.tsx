import Link from 'next/link';
import {ArrowLeft} from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
      <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
        Halaman Tidak Ditemukan
      </p>
      <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-950">
        Artikel yang Anda cari tidak tersedia
      </h1>
      <p className="text-base text-slate-600 leading-relaxed">
        Silakan kembali ke beranda Leadership Style Knowledge Hub untuk membaca enam gaya kepemimpinan Daniel Goleman atau membuka esai editorial lainnya.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-950 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    </div>
  );
}

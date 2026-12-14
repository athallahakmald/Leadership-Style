'use client';

import {useState} from 'react';
import Link from 'next/link';
import {ArrowRight, Search, X} from 'lucide-react';
import {ARTICLE_CATEGORIES, filterKnowledgeContent} from '@/lib/leadership';
import {ArticleCategory} from '@/types/leadership';
import {StyleIcon} from './StyleIcon';

export function ArticleExplorer() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<ArticleCategory>('Semua Topik');

  const {styles, insights} = filterKnowledgeContent(query, selectedCategory);
  const totalResults = styles.length + insights.length;

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('Semua Topik');
  };

  return (
    <section
      id="eksplorasi"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-24"
    >
      <div className="space-y-5 border-b border-slate-200 pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs uppercase tracking-widest font-semibold text-sky-800">
              Pustaka Artikel Kepemimpinan
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950">
              Jelajahi Enam Gaya Kepemimpinan & Insight Editorial
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Cari artikel berdasarkan nama gaya, kata kunci situasi kerja (misalnya krisis, inovasi, konflik, coaching), atau saring berdasarkan topik.
            </p>
          </div>

          <Link
            href="/leadership-styles/comparison"
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-800 hover:text-sky-950 whitespace-nowrap shrink-0"
          >
            <span>Lihat Tabel Perbandingan</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Functional Search & Topic Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
          <div className="relative w-full lg:max-w-md">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari artikel berdasarkan judul atau kata kunci..."
              aria-label="Cari artikel kepemimpinan"
              className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-10 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Hapus kata kunci pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter kategori topik"
            className="flex flex-wrap gap-1.5"
          >
            {ARTICLE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                    isActive
                      ? 'bg-slate-950 text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {totalResults === 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-3">
          <p className="font-serif text-lg font-semibold text-slate-950">
            Tidak ditemukan artikel untuk kata kunci tersebut
          </p>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Coba kata kunci lain seperti &ldquo;krisis&rdquo;, &ldquo;visi&rdquo;, &ldquo;konflik&rdquo;, &ldquo;inovasi&rdquo;, &ldquo;coaching&rdquo;, atau atur ulang filter topik.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-slate-950 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            Tampilkan Semua Artikel
          </button>
        </div>
      )}

      {/* 6 Leadership Style Article Cards */}
      {styles.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="uppercase tracking-wider font-semibold">
              Seri Enam Gaya Kepemimpinan Daniel Goleman
            </span>
            <span className="font-mono tabular-nums">
              {styles.length} artikel
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {styles.map((style) => (
              <Link
                key={style.slug}
                href={`/leadership-styles/${style.slug}`}
                className="group bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between transition-colors duration-150 hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono tabular-nums">
                        0{style.order}.
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{style.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{style.readingTime}</span>
                    </div>
                    <div
                      className={`w-9 h-9 rounded-lg ${style.theme.softBgClass} ${style.theme.textClass} border ${style.theme.borderClass} flex items-center justify-center shrink-0`}
                    >
                      <StyleIcon slug={style.slug} className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-serif text-xl font-semibold text-slate-950 group-hover:text-sky-800 transition-colors">
                      {style.name}
                    </h3>
                    <p
                      className={`font-serif italic text-sm font-medium ${style.theme.textClass}`}
                    >
                      {style.tagline} — {style.indonesianSubtitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {style.summary}
                  </p>
                </div>

                <div className="pt-5 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-sky-800 group-hover:text-sky-950">
                  <span>12 Bagian Pembahasan</span>
                  <span className="inline-flex items-center gap-1">
                    <span>Baca Artikel</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Editorial Insights Cards */}
      {insights.length > 0 && (
        <div className="space-y-4 pt-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="uppercase tracking-wider font-semibold">
              Artikel Pilihan · Adaptive Leadership Insights
            </span>
            <Link
              href="/insights"
              className="font-semibold text-sky-800 hover:text-sky-950"
            >
              Buka Semua Insights
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {insights.map((insight) => (
              <Link
                key={insight.id}
                href={`/insights#${insight.id}`}
                className="group bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between space-y-4 hover:border-slate-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-sky-800 tabular-nums">
                      INSIGHT 0{insight.order}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{insight.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{insight.readingTime}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-slate-950 group-hover:text-sky-800 transition-colors leading-snug">
                    {insight.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {insight.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-end text-xs font-semibold text-sky-800 group-hover:text-sky-950">
                  <span className="inline-flex items-center gap-1">
                    <span>Baca Esai</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

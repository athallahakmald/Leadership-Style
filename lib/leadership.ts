import {INSIGHT_ARTICLES} from '@/data/insights';
import {LEADERSHIP_STYLES} from '@/data/leadershipStyles';
import {
  ArticleCategory,
  InsightArticle,
  LeadershipStyleArticle,
  LeadershipStyleSlug,
} from '@/types/leadership';

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Semua Topik',
  'Stabilisasi & Eksekusi',
  'Visi & Arah Strategis',
  'Kolaborasi & Harmoni',
  'Pengembangan Talenta',
  'Kepemimpinan Adaptif',
];

export function getLeadershipStyleBySlug(
  slug: string
): LeadershipStyleArticle | undefined {
  return LEADERSHIP_STYLES.find((style) => style.slug === slug);
}

export function getAllLeadershipStyleSlugs(): LeadershipStyleSlug[] {
  return LEADERSHIP_STYLES.map((style) => style.slug);
}

export function getAdjacentStyles(slug: LeadershipStyleSlug): {
  previous: LeadershipStyleArticle;
  next: LeadershipStyleArticle;
} {
  const index = LEADERSHIP_STYLES.findIndex((s) => s.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous =
    LEADERSHIP_STYLES[
      (safeIndex - 1 + LEADERSHIP_STYLES.length) % LEADERSHIP_STYLES.length
    ];
  const next = LEADERSHIP_STYLES[(safeIndex + 1) % LEADERSHIP_STYLES.length];
  return {previous, next};
}

export function getRelatedStyles(
  style: LeadershipStyleArticle
): LeadershipStyleArticle[] {
  return style.relatedSlugs
    .map((slug) => getLeadershipStyleBySlug(slug))
    .filter((item): item is LeadershipStyleArticle => Boolean(item));
}

export interface SearchableContentResult {
  styles: LeadershipStyleArticle[];
  insights: InsightArticle[];
}

export function filterKnowledgeContent(
  query: string,
  category: ArticleCategory
): SearchableContentResult {
  const normalized = query.trim().toLowerCase();

  const styles = LEADERSHIP_STYLES.filter((style) => {
    const matchesCategory =
      category === 'Semua Topik' || style.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;

    const haystack = [
      style.name,
      style.tagline,
      style.indonesianSubtitle,
      style.summary,
      style.category,
      ...style.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });

  const insights = INSIGHT_ARTICLES.filter((insight) => {
    const matchesCategory =
      category === 'Semua Topik' || insight.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;

    const haystack = [
      insight.title,
      insight.subtitle,
      insight.leadParagraph,
      insight.category,
      ...insight.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });

  return {styles, insights};
}

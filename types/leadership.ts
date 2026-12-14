export type LeadershipStyleSlug =
  | 'coercive'
  | 'authoritative'
  | 'affiliative'
  | 'democratic'
  | 'pacesetting'
  | 'coaching';

export type ArticleCategory =
  | 'Semua Topik'
  | 'Stabilisasi & Eksekusi'
  | 'Visi & Arah Strategis'
  | 'Kolaborasi & Harmoni'
  | 'Pengembangan Talenta'
  | 'Kepemimpinan Adaptif';

export interface StyleTheme {
  textClass: string;
  softBgClass: string;
  borderClass: string;
  solidBgClass: string;
}

export interface LessSuitableSituation {
  title: string;
  description: string;
  risk: string;
  alternative: string;
}

export interface LeadershipStyleArticle {
  slug: LeadershipStyleSlug;
  order: number;
  name: string;
  tagline: string;
  indonesianSubtitle: string;
  category: Exclude<ArticleCategory, 'Semua Topik' | 'Kepemimpinan Adaptif'>;
  readingTime: string;
  summary: string;
  keywords: string[];
  theme: StyleTheme;
  climateImpact: {
    summary: string;
    referenceNote: string;
  };
  introduction: {
    paragraphs: string[];
    corePrinciple: string;
    clarificationNote?: string;
  };
  characteristics: {
    overview: string;
    traits: string[];
    observableBehaviors: string[];
  };
  communicationStyle: {
    overview: string;
    principles: string[];
    pullQuotes: {
      context: string;
      quote: string;
    }[];
  };
  problemSolving: {
    overview: string;
    approachSteps: string[];
  };
  decisionMaking: {
    overview: string;
    dimensions: {
      label: string;
      detail: string;
    }[];
  };
  teamMotivation: {
    overview: string;
    nuanceNote: string;
    practices: string[];
  };
  lessSuitableSituations: LessSuitableSituation[];
  underPressure: {
    disclaimer: string;
    potentialShifts: string[];
    selfRegulation: string[];
  };
  strengthsAndWeaknesses: {
    strengths: string[];
    weaknesses: string[];
  };
  developmentOpportunities: {
    overview: string;
    opportunities: string[];
    styleCombinations: string;
  };
  corporateCaseStudy: {
    title: string;
    divisionContext: string;
    illustrationNote: string;
    situation: string;
    leadershipApplication: string[];
    outcomeAndReflection: string;
  };
  keyTakeaways: string[];
  comparisonRow: {
    mainFocus: string;
    characteristics: string;
    communicationStyle: string;
    decisionMaking: string;
    teamMotivation: string;
    idealSituation: string;
    potentialRisk: string;
  };
  relatedSlugs: LeadershipStyleSlug[];
  sources: {
    label: string;
    url: string;
  }[];
}

export interface InsightArticle {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  category: 'Kepemimpinan Adaptif';
  readingTime: string;
  keywords: string[];
  leadParagraph: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  pullQuote: string;
  practicalTips: string[];
}

export interface ReferenceSource {
  id: string;
  tier: 'Primary Reference' | 'Supporting Reference';
  title: string;
  authorOrInstitution: string;
  year: string;
  url: string;
  note: string;
}

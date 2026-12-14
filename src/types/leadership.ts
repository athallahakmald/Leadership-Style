export type LeadershipStyleId =
  | 'coercive'
  | 'authoritative'
  | 'affiliative'
  | 'democratic'
  | 'pacesetting'
  | 'coaching';

export type AppSection =
  | 'home'
  | 'articles'
  | 'comparison'
  | 'cases'
  | 'reflection-guide'
  | 'references';

export interface StyleThemeTokens {
  accentHex: string;
  textClass: string;
  softBgClass: string;
  borderClass: string;
  solidBgClass: string;
  hoverBgClass: string;
  ringClass: string;
}

export interface LessSuitableCase {
  situationTitle: string;
  characteristics: string;
  whyLessSuitable: string;
  negativeImpact: string;
  performanceRisk: string;
  recommendedAlternative: string;
}

export interface LeadershipStyleModule {
  id: LeadershipStyleId;
  order: number;
  name: string;
  tagline: string;
  indonesianSubtitle: string;
  shortSummary: string;
  climateImpact: {
    overallEffect: string;
    golemanNote: string;
  };
  theme: StyleThemeTokens;
  definition: {
    summary: string;
    corePrinciple: string;
    primaryOrientation: string;
    objective: string;
    relationshipImpact: string;
    clarificationNote?: string;
  };
  characteristics: {
    behaviorPattern: string;
    givingDirection: string;
    managingTeam: string;
    teamInvolvement: string;
    targetVsInterpersonal: string;
    supervisionAndFeedback: string;
    workplaceExamples: string[];
  };
  communication: {
    deliveringInstructions: string;
    givingFeedback: string;
    listeningToOpinions: string;
    settingExpectations: string;
    handlingDisagreements: string;
    samplePhrases: {
      context: string;
      phrase: string;
    }[];
  };
  problemSolving: {
    problemIdentification: string;
    informationGathering: string;
    teamInvolvementLevel: string;
    alternativeSolutions: string;
    correctiveAction: string;
    evaluation: string;
    caseSimulation: {
      title: string;
      divisionContext: string;
      scenario: string;
      steps: string[];
    };
  };
  decisionMaking: {
    decisionOwner: string;
    teamInvolvement: string;
    requiredInformation: string;
    decisionSpeed: string;
    riskConsideration: string;
    consultationOrDelegation: string;
    corporateExample: {
      title: string;
      context: string;
      decisionProcess: string;
    };
  };
  teamMotivation: {
    motivationNote: string;
    motivatingFactors: string[];
    appreciationForm: string;
    buildingTrust: string;
    increasingEngagement: string;
    sustainingMorale: string;
    growthAndChallenge: string;
    managerActionExample: string;
  };
  lessSuitableSituations: LessSuitableCase[];
  underPressure: {
    conceptualDisclaimer: string;
    possibleResponses: string[];
    behavioralShifts: string;
    relationshipRisks: string;
    communicationDecisionPitfalls: string;
    selfRegulationStrategies: string[];
    maintainingObjectivityAndIntegrity: string;
    adaptingStyleWhenSituationChanges: string;
    pressureScenario: {
      situation: string;
      recommendedAction: string;
    };
  };
  swotAnalysis: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    strengthsVsOpportunitiesNote: string;
  };
  comparisonSummary: {
    mainFocus: string;
    communicationApproach: string;
    decisionMakingApproach: string;
    teamMotivation: string;
    idealSituation: string;
    potentialRisk: string;
  };
  inlineSources: string[];
}

export interface CorporateCaseApplication {
  id: string;
  number: number;
  title: string;
  division: string;
  contextAndProblem: string;
  leadershipNeed: string;
  relevantStyleId: LeadershipStyleId;
  relevantStyleName: string;
  selectionRationale: string;
  alternativeApproachIfChanged: string;
}

export interface SimulationOption {
  styleId: LeadershipStyleId;
  styleName: string;
  tagline: string;
  isRecommended: boolean;
  fitLevel: 'Sangat Direkomendasikan' | 'Dapat Dikombinasikan' | 'Berisiko Tinggi';
  analysis: string;
}

export interface SimulationScenario {
  id: string;
  number: number;
  title: string;
  category: string;
  divisionContext: string;
  situationDescription: string;
  options: SimulationOption[];
  recommendedStyleId: LeadershipStyleId;
  recommendedExplanation: string;
  misapplicationRisk: string;
  complementaryCombination: string;
  keyTakeaway: string;
}

export interface ReflectionQuestion {
  id: string;
  number: number;
  question: string;
  helperPrompt: string;
  sampleAnswer: string;
}

export interface ReferenceItem {
  id: string;
  tier: 'Primary Reference' | 'Supporting Reference';
  citation: string;
  organizationOrJournal: string;
  year: string;
  url: string;
  scopeNote: string;
}

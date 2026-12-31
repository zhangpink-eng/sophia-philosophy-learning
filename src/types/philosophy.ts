export type EraId =
  | 'ancient-greek'
  | 'hellenistic-roman'
  | 'medieval'
  | 'early-modern'
  | 'enlightenment-idealism'
  | 'nineteenth-century'
  | 'twentieth-contemporary'
  | 'contemporary-frontiers';

export type ThemeId =
  | 'ontology'
  | 'epistemology'
  | 'ethics'
  | 'political'
  | 'mind-language';

export type FlagshipDiagramId =
  | 'heraclitus-parmenides'
  | 'plato-cave-line'
  | 'aristotle-four-causes'
  | 'augustine-time'
  | 'aquinas-five-ways'
  | 'descartes-doubt'
  | 'spinoza-substance'
  | 'hume-causation'
  | 'kant-epistemology'
  | 'hegel-dialectic'
  | 'nietzsche-values'
  | 'wittgenstein-language'
  | 'heidegger-dasein'
  | 'rawls-veil'
  | 'beauvoir-other'
  | 'arendt-banality'
  | 'kuhn-paradigm'
  | 'habermas-discourse'
  | 'consciousness-hard-problem';

export type TermLanguage = '古希腊语' | '拉丁语' | '德语' | '法语' | '英语';

export interface Era {
  id: EraId;
  roman: string;
  order: number;
  title: string;
  subtitle: string;
  period: string;
  accentVar: string;
  accentHex: string;
  summary: string;
  background: string;
  paradigmShift: string;
  coreQuestions: string[];
  philosopherIds: string[];
  historicalEvents?: { year: string; title: string; impact: string }[];
  easternParallel?: { title: string; thinkers: string; comparison: string };
}

export interface ThemeMilestone {
  eraId: EraId;
  philosopherId: string;
  title: string;
  insight: string;
  shift: string;
}

export interface Theme {
  id: ThemeId;
  title: string;
  englishTitle: string;
  accentVar: string;
  coreQuestion: string;
  whyItMatters: string;
  summary: string;
  milestones: ThemeMilestone[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  original: string;
  language: TermLanguage;
  pronunciation?: string;
  etymology: string;
  definition: string;
  context: string;
  eraId: EraId;
  relatedPhilosopherIds: string[];
}

export interface QuizOption {
  id: string;
  label: string;
  isCorrect: boolean;
  hint: string;
}

export interface QuizQuestion {
  id: string;
  philosopherId: string;
  eraId: EraId;
  scenario: string;
  question: string;
  options: QuizOption[];
  takeaway: string;
}

export type CulturalDomain =
  | 'literature'
  | 'art'
  | 'history'
  | 'politics'
  | 'economy'
  | 'geography'
  | 'science'
  | 'religion';

export interface CulturalEcho {
  domain: CulturalDomain;
  title: string;
  creatorOrYear: string;
  connection: string;
  scene?: string;
  philosophyToCulture?: string;
  cultureToPhilosophy?: string;
  quote?: string;
  relatedPhilosopherIds?: string[];
  relatedExperimentId?: string;
  artworkId?: string;
  relatedReadingId?: string;
  recommendedChapter?: string;
}

export interface EraCulturalPack {
  literature: CulturalEcho[];
  art: CulturalEcho[];
  history: CulturalEcho[];
  politics?: CulturalEcho[];
  economy?: CulturalEcho[];
  geography?: CulturalEcho[];
  science: CulturalEcho[];
  religion: CulturalEcho[];
}

export type SandboxNodeKind = 'premise' | 'assumption' | 'inference' | 'conclusion';

export interface SandboxNode {
  id: string;
  kind: SandboxNodeKind;
  label: string;
  summary: string;
  detail: string;
  attackTitle?: string;
  attackDetail?: string;
  attackBy?: string;
  requires?: string[];
  x: number;
  y: number;
}

export interface SandboxPatch {
  id: string;
  targetNodeId: string;
  philosopherId: string;
  philosopherName: string;
  label: string;
  replacementText: string;
  restores: string;
  tradeoff: string;
}

export interface ArgumentSandboxCase {
  id: string;
  title: string;
  thinkerId: string;
  thinkerName: string;
  work: string;
  eraLabel: string;
  difficulty: '入门' | '进阶' | '硬核';
  coreQuestion: string;
  nodes: SandboxNode[];
  patches: SandboxPatch[];
  minimalCounterexampleHint: string;
}

export interface DomainEvolutionStage {
  eraId: EraId;
  period: string;
  landmark: string;
  headline: string;
  synthesis: string;
  philosopherIds: string[];
  keyTermIds: string[];
}

export interface DomainEvolutionTrack {
  domain: CulturalDomain;
  title: string;
  subtitle: string;
  guidingQuestion: string;
  arcSummary: string;
  stages: DomainEvolutionStage[];
}

export interface DecoderLayer {
  id: string;
  sceneTitle: string;
  sceneDetail: string;
  philosopherId: string;
  philosophicalLens: string;
  analysis: string;
  keyQuote?: string;
  relatedExperimentId?: string;
  artworkId?: string;
}

export interface CulturalDecoderCase {
  id: string;
  domain: CulturalDomain;
  title: string;
  subtitle: string;
  eraLabel: string;
  hook: string;
  overview: string;
  compareIds?: string[];
  relatedReadingId?: string;
  layers: DecoderLayer[];
  synthesisQuestion: string;
}

export interface ThematicPathwayStage {
  eraLabel: string;
  title: string;
  summary: string;
  philosopherId?: string;
  readingId?: string;
  artworkId?: string;
}

export interface ThematicPathway {
  id: string;
  title: string;
  subtitle: string;
  coreQuestion: string;
  accentVar: string;
  philosopherIds: string[];
  readingIds: string[];
  experimentIds: string[];
  artworkIds: string[];
  decoderIds: string[];
  stages: ThematicPathwayStage[];
}

export interface ReadingMicroCheck {
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface ReadingPassage {
  id: string;
  marker: string;
  heading: string;
  chinese: string;
  original?: string;
  originalLang?: string;
  keySentence: string;
  logicBreakdown: {
    premise: string;
    inference: string;
    conclusion: string;
  };
  keyWords: {
    word: string;
    original: string;
    nuance: string;
  }[];
  hiddenTarget: string;
  microCheck?: ReadingMicroCheck;
}

export interface ClassicReading {
  id: string;
  title: string;
  workTitle: string;
  originalWorkTitle: string;
  philosopherId?: string;
  authorName: string;
  eraId?: EraId;
  period: string;
  difficulty: '入门' | '进阶' | '硬核';
  estimatedMinutes: number;
  originalLang: string;
  copyrightMode?: 'public-domain' | 'guided-excerpt' | 'custom';
  intro: string;
  readingTips: string;
  relatedExperimentId?: string;
  relatedDecoderId?: string;
  category?: 'philosophy' | 'resonance';
  resonanceDomain?: CulturalDomain;
  sourceEchoKey?: string;
  philosophyAnchor?: {
    thinkerId: string;
    thinkerName: string;
    work: string;
    quote: string;
    bridgeNote: string;
  };
  passages: ReadingPassage[];
  isCustom?: boolean;
  createdAt?: number;
}

export interface ReadingAnnotation {
  text: string;
  updatedAt: number;
}

export type ArtworkKind =
  | 'painting'
  | 'sculpture'
  | 'architecture'
  | 'vocal'
  | 'music'
  | 'conceptual';

export interface VocalNoteEvent {
  /** Frequencies in Hz (single note or chord). Empty array = rest. */
  freqs: number[];
  /** Duration in seconds */
  duration: number;
  /** Optional lyric syllable, chord name, or philosophical cue shown synchronously */
  label?: string;
}

export interface ArtworkAudioMotif {
  motifTitle: string;
  keySignature: string;
  tempoLabel: string;
  voiceStyle: 'choir' | 'organ' | 'piano' | 'strings';
  caption: string;
  notes: VocalNoteEvent[];
}

export interface ArtworkEntry {
  id: string;
  title: string;
  originalTitle: string;
  creator: string;
  year: string;
  kind: ArtworkKind;
  medium: string;
  location: string;
  eraId: EraId;
  /** Verified Wikimedia Commons thumbnail URL for public-domain works */
  imageUrl?: string;
  /** Original source/reference page URL (Wikimedia / museum / recording search) */
  referenceUrl: string;
  referenceLabel: string;
  licenseNote: 'public-domain' | 'reference-only' | 'audio-motif';
  palette: [string, string, string];
  summary: string;
  visualHighlights: string[];
  philosophyNote: string;
  philosopherIds: string[];
  audioMotif?: ArtworkAudioMotif;
}

export interface GameStats {
  chronoBest: number;
  detectiveBest: number;
  deduceWins: number;
  archonWins: number;
  archonEndings: string[];
  playedGames: string[];
  badges: string[];
}

export type ArgumentNodeKind = 'premise' | 'inference' | 'conclusion' | 'objection';

export interface ArgumentNode {
  id: string;
  kind: ArgumentNodeKind;
  label: string;
  summary: string;
  detail: string;
}

export interface ArgumentEdge {
  from: string;
  to: string;
  relation: 'supports' | 'derives' | 'challenges' | 'responds';
}

export interface ArgumentGraph {
  title: string;
  subtitle: string;
  nodes: ArgumentNode[];
  edges: ArgumentEdge[];
}

export interface ObjectionReply {
  objectionTitle: string;
  objection: string;
  reply: string;
}

export interface QuoteEntry {
  id: string;
  chinese: string;
  original: string;
  originalLang: string;
  source: string;
  commentary: string;
}

export interface WorkEntry {
  title: string;
  originalTitle: string;
  year: string;
  description: string;
}

export interface Philosopher {
  id: string;
  name: string;
  foreignName: string;
  years: string;
  origin: string;
  eraId: EraId;
  school: string;
  themes: ThemeId[];
  oneLineQuestion: string;
  tagline: string;
  tags: string[];
  flagshipDiagramId?: FlagshipDiagramId;
  flagshipDiagramTitle?: string;
  layer1: {
    anxiety: string;
    analogyTitle: string;
    analogy: string;
    coreClaims: string[];
  };
  layer2: {
    sections: {
      title: string;
      content: string[];
    }[];
    objections: ObjectionReply[];
  };
  layer3: {
    quotes: QuoteEntry[];
    works: WorkEntry[];
    furtherReading: string;
  };
  argumentGraph: ArgumentGraph;
  influences: {
    inspiredBy: { id: string; note: string }[];
    influenced: { id: string; note: string }[];
  };
  relatedExperiments?: string[];
  keyTermIds: string[];
}

export interface ExperimentOption {
  id: string;
  label: string;
  description: string;
  scores: Record<string, number>;
  feedback: string;
}

export interface ExperimentStep {
  id: string;
  stageLabel: string;
  scenario: string;
  question: string;
  options: ExperimentOption[];
}

export interface ExperimentProfile {
  id: string;
  title: string;
  school: string;
  summary: string;
  strengths: string[];
  counterexample: string;
  reflectionQuestion: string;
  philosopherIds: string[];
}

export interface ThoughtExperiment {
  id: string;
  title: string;
  englishTitle: string;
  category: string;
  difficulty: '入门' | '进阶' | '烧脑';
  estimatedMinutes: number;
  eraId: EraId;
  themes: ThemeId[];
  hook: string;
  intro: string;
  steps: ExperimentStep[];
  profiles: ExperimentProfile[];
  relatedPhilosopherIds: string[];
}

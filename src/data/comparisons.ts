export type InfluenceRelation = 'inherit' | 'critique' | 'synthesize';

export interface ComparePreset {
  id: string;
  title: string;
  subtitle: string;
  focus: string;
  philosopherIds: string[];
}

export const RELATION_META: Record<
  InfluenceRelation,
  { label: string; color: string; bg: string; dash?: string }
> = {
  inherit: {
    label: '继承与深化',
    color: 'var(--accent-ultramarine)',
    bg: 'color-mix(in srgb, var(--accent-ultramarine) 12%, var(--bg-surface))',
  },
  critique: {
    label: '批判与反击',
    color: 'var(--accent-terracotta)',
    bg: 'color-mix(in srgb, var(--accent-terracotta) 12%, var(--bg-surface))',
    dash: '5 4',
  },
  synthesize: {
    label: '综合与转型',
    color: 'var(--accent-gold)',
    bg: 'color-mix(in srgb, var(--accent-gold) 14%, var(--bg-surface))',
    dash: '8 3 2 3',
  },
};

const CRITIQUE_KEYWORDS = [
  '反',
  '批',
  '驳',
  '推翻',
  '质疑',
  '否定',
  '倒置',
  '打破',
  '反对',
  '反击',
  '反戈',
  '针对',
  '敌',
  '挑战',
  '解构',
  '警惕',
  '抵制',
  '抛弃',
];

const SYNTHESIZE_KEYWORDS = [
  '综合',
  '融合',
  '改造',
  '重构',
  '升级',
  '发展',
  '转向',
  '升华',
  '翻译',
  '打通',
  '嫁接',
  '超越',
  '突破',
  '修正',
  '翻转',
  '调和',
  '纳入',
];

export function classifyInfluenceRelation(note: string): InfluenceRelation {
  const hasCritique = CRITIQUE_KEYWORDS.some((kw) => note.includes(kw));
  const hasSynthesize = SYNTHESIZE_KEYWORDS.some((kw) => note.includes(kw));
  if (hasCritique && hasSynthesize) return 'synthesize';
  if (hasCritique) return 'critique';
  if (hasSynthesize) return 'synthesize';
  return 'inherit';
}

export const COMPARE_PRESETS: ComparePreset[] = [
  {
    id: 'flux-vs-being',
    title: '变与不变',
    subtitle: '赫拉克利特 vs. 巴门尼德',
    focus: '古希腊本体论第一次大分裂：宇宙的本质是永恒流变之火，还是唯一静止之球？',
    philosopherIds: ['heraclitus', 'parmenides'],
  },
  {
    id: 'greek-peaks',
    title: '古希腊双峰',
    subtitle: '柏拉图 vs. 亚里士多德',
    focus: '本质是悬置于天国的永恒理念，还是内在于橡树与个体之中的形式？',
    philosopherIds: ['plato', 'aristotle'],
  },
  {
    id: 'social-contract',
    title: '三大社会契约',
    subtitle: '霍布斯 vs. 洛克 vs. 卢梭',
    focus: '同一套“自然状态与契约”工具，为何推导出绝对主权、有限宪政与公意共和？',
    philosopherIds: ['hobbes', 'locke', 'rousseau'],
  },
  {
    id: 'rational-vs-empiric',
    title: '唯理论 vs. 经验论',
    subtitle: '笛卡尔 vs. 洛克 vs. 休谟',
    focus: '知识究竟源自先天理性直觉，还是白板上的经验印象与因果习惯？',
    philosopherIds: ['descartes', 'locke', 'hume'],
  },
  {
    id: 'ethics-triad',
    title: '三大伦理学流派',
    subtitle: '亚里士多德 vs. 康德 vs. 密尔',
    focus: '面对两难抉择：看品格美德、普遍义务，还是最大多数人的幸福后果？',
    philosopherIds: ['aristotle', 'kant', 'mill'],
  },
  {
    id: 'existential-freedom',
    title: '存在与自由',
    subtitle: '克尔凯郭尔 vs. 尼采 vs. 萨特',
    focus: '当旧体系与权威崩塌，孤独个体如何穿过焦虑与虚无，自己承担价值？',
    philosopherIds: ['kierkegaard', 'nietzsche', 'sartre'],
  },
  {
    id: 'power-and-justice',
    title: '现代权力与正义',
    subtitle: '马克思 vs. 福柯 vs. 罗尔斯',
    focus: '剥削结构、规训话语与无知之幕：批判不公与重建制度的三条道路。',
    philosopherIds: ['marx', 'foucault', 'rawls'],
  },
  {
    id: 'analytic-continental',
    title: '分析与欧陆双峰',
    subtitle: '维特根斯坦 vs. 海德格尔',
    focus: '语言游戏与存在之家：20 世纪最传奇的两位思想家如何共同打破主客二分？',
    philosopherIds: ['wittgenstein', 'heidegger'],
  },
  {
    id: 'public-sphere-power',
    title: '公共领域与批判',
    subtitle: '阿伦特 vs. 福柯 vs. 哈贝马斯',
    focus: '极权平庸之恶、隐蔽规训权力与理性商谈共识：如何守护现代民主与自由？',
    philosopherIds: ['arendt', 'foucault', 'habermas'],
  },
  {
    id: 'contemporary-justice',
    title: '当代分配正义之战',
    subtitle: '罗尔斯 vs. 诺齐克 vs. 努斯鲍姆',
    focus: '无知之幕再分配、绝对私有产权最小国家，还是真实公民的可行能力繁荣？',
    philosopherIds: ['rawls', 'nozick', 'nussbaum'],
  },
];

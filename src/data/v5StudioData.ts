import type { EraId } from '../types/philosophy';

export interface FeynmanConcept {
  term: string;
  keywords: string[];
  hint: string;
}

export interface FeynmanPrompt {
  id: string;
  title: string;
  philosopherId: string;
  readingId?: string;
  prompt: string;
  keyConcepts: FeynmanConcept[];
  classicCounterexample: string;
}

export const FEYNMAN_PROMPTS: FeynmanPrompt[] = [
  {
    id: 'feynman-plato-cave',
    title: '洞穴寓言：影子、刺痛与灵魂转向',
    philosopherId: 'plato',
    readingId: 'plato-cave',
    prompt: '试着用 3–5 句通俗的话，向没学过哲学的人讲清楚：柏拉图为什么觉得我们日常看见的“现实”可能只是影子？启蒙为什么伴随着疼痛？',
    keyConcepts: [
      { term: '感官与表象受限', keywords: ['影子', '感官', '表象', '成见', '限制', '锁链', '投影'], hint: '说明囚徒因视野受限而把二手表象误认作唯一真实。' },
      { term: '理念 / 更高真实', keywords: ['理念', '太阳', '真实', '本质', '真理', '光源'], hint: '区分易变的感官现象与更深层的真理秩序。' },
      { term: '灵魂转向的阵痛', keywords: ['转向', '疼痛', '刺痛', '不适', '舒适区', '教育', '眩晕'], hint: '指出打破固有框架会引发抵触，而非轻松灌输。' },
    ],
    classicCounterexample: '反例压力测试：亚里士多德反问——如果“真世界”藏在肉眼看不见的理念界，我们怎么确定太阳不是另一座更高级洞穴里的灯？又凭什么否定此刻触碰到的具体事物就是真实？',
  },
  {
    id: 'feynman-aristotle-eudaimonia',
    title: '幸福（Eudaimonia）不是一时开心，而是一生兴盛',
    philosopherId: 'aristotle',
    readingId: 'aristotle-ergon',
    prompt: '请解释为什么亚里士多德认为“幸福”不等于多巴胺快感或中彩票，它与“德性习惯”和“中道”是什么关系？',
    keyConcepts: [
      { term: '整个人生的实现', keywords: ['实现', '潜能', '一生', '兴盛', '目的', '圆满', '活动'], hint: '幸福是对完整人生状态的评价，而非瞬间情绪。' },
      { term: '实践智慧与习惯', keywords: ['习惯', '实践', '德性', '美德', '反复', '锻炼', '品格'], hint: '美德不是背诵规则，而是在行动中练出的品格。' },
      { term: '中道（适度）', keywords: ['中道', '适度', '过度', '不足', '平衡', '分寸'], hint: '如勇敢介于鲁莽与怯懦之间，须结合处境判断。' },
    ],
    classicCounterexample: '反例压力测试：斯多葛派与俄狄浦斯式悲剧同时发问——假如一个极有德性、勤勉行善的好人突然遭遇瘟疫与家破人亡，他还算幸福吗？如果运气能摧毁幸福，我们该如何自处？',
  },
  {
    id: 'feynman-descartes-cogito',
    title: '普遍怀疑与“我思故我在”的真正逻辑',
    philosopherId: 'descartes',
    readingId: 'descartes-cogito',
    prompt: '用你自己的话讲明白：笛卡尔怎么从“感官和梦境都可能骗我”一步步推出“我思故我在”？它证明了我的身体存在吗？',
    keyConcepts: [
      { term: '方法论怀疑', keywords: ['怀疑', '梦', '恶魔', '欺骗', '感官', '假设'], hint: '笛卡尔并非真怀疑派，而是想筛出最坚硬的基石。' },
      { term: '思考主体不可怀疑', keywords: ['怀疑本身', '我思', '思考', '思维', '我在', '主体'], hint: '只要正在怀疑或受骗，就必然有一个思考着的“我”。' },
      { term: '仅证心灵未证身体', keywords: ['心灵', '精神', '身体', '物质', '二元', '思维之物'], hint: '第一确定性只确立“我是一个思想的东西”，身体需另行论证。' },
    ],
    classicCounterexample: '反例压力测试：利希滕贝格与尼采批评——你最多只能确定“此刻有思想在发生”，凭什么偷渡出那个统一、持久、拥有独立主权的实体“我”呢？',
  },
  {
    id: 'feynman-hume-causation',
    title: '休谟因果之谜：太阳明天一定升起吗？',
    philosopherId: 'hume',
    readingId: 'hume-causation',
    prompt: '请向朋友解释：为什么休谟说我们从未“真正看见过”因果必然性，所谓的“规律”其实源自心理习惯？',
    keyConcepts: [
      { term: '只见恒常联结', keywords: ['先后', '联结', '伴随', '台球', '观察', '碰撞', '现象'], hint: '感官只能记录 A 之后常出现 B，看不见隐秘的“必然锁链”。' },
      { term: '心理习惯联想', keywords: ['习惯', '联想', '期待', '心理', '信念', '经验'], hint: '多次重复后大脑自动生出“以后也必然如此”的期待。' },
      { term: '归纳问题', keywords: ['归纳', '未来', '过去', '相似', '循环', '明天'], hint: '用“过去经验都灵验”来证明“未来依然灵验”是循环论证。' },
    ],
    classicCounterexample: '反例压力测试：康德会立刻反击——如果因果只是碰巧养成的主观习惯，那牛顿力学与一切科学预测岂不都降格为运气？究竟是什么让经验世界呈现出普遍必然的秩序？',
  },
  {
    id: 'feynman-kant-categorical',
    title: '康德绝对命令：人永远是目的，不只是工具',
    philosopherId: 'kant',
    readingId: 'kant-enlightenment',
    prompt: '用日常例子说明：康德为什么反对“只要结果皆大欢喜，撒个谎也没关系”？什么叫“普遍法则”与“人是目的”？',
    keyConcepts: [
      { term: '动机与义务优先', keywords: ['义务', '动机', '结果', '功利', '原则', '善良意志'], hint: '道德价值取决于行动准则是否出于尊重道德律，而非算账。' },
      { term: '可普遍化检验', keywords: ['普遍', '人人', '法则', '矛盾', '撒谎', '规则'], hint: '如果人人都这么做，整个制度本身是否会自我瓦解？' },
      { term: '尊重人格尊严', keywords: ['目的', '工具', '手段', '尊严', '人格', '自主'], hint: '绝不可仅把人当作换取利益或效率的工具。' },
    ],
    classicCounterexample: '反例压力测试：“杀人魔敲门问你的朋友藏在哪儿”——如果绝对禁止说谎，你难道要亲手出卖朋友吗？规则义务与真实生命后果冲突时该怎么办？',
  },
  {
    id: 'feynman-hegel-master-slave',
    title: '黑格尔主奴辩证法：为什么主人反倒依赖奴隶？',
    philosopherId: 'hegel',
    readingId: 'hegel-master-slave',
    prompt: '请讲清楚：两个自我意识争夺“承认”后，为什么胜利的主人逐渐空心化，而劳作的奴隶反而获得真正的独立？',
    keyConcepts: [
      { term: '相互承认的渴望', keywords: ['承认', '认可', '自我意识', '生死', '对抗'], hint: '真正的自我意识必须通过另一个自由主体的承认来确立。' },
      { term: '主人的承认困境', keywords: ['主人', '依赖', '贬低', '不平等', '享乐', '空虚'], hint: '主人强迫奴隶服从，却因此失去了平等自由者的真诚认可。' },
      { term: '劳动重塑主体性', keywords: ['奴隶', '劳动', '改造', '自然', '创造', '独立', '反转'], hint: '奴隶在直面恐惧并改造物质世界的过程中练出了真正的自主力量。' },
    ],
    classicCounterexample: '反例压力测试：马克思会追问——奴隶虽然在精神上觉醒了，但只要物质生产资料与暴力机器仍掌握在统治者手里，“观念里的自由”真的能自动推翻现实剥削吗？',
  },
  {
    id: 'feynman-nietzsche-values',
    title: '“上帝已死”不是庆祝，而是虚无危机预警',
    philosopherId: 'nietzsche',
    readingId: 'nietzsche-madman',
    prompt: '请向误以为尼采只会喊口号的人解释：“上帝已死”到底在诊断哪场现代文化危机？“重估价值”意味着随便作恶吗？',
    keyConcepts: [
      { term: '旧意义地基崩塌', keywords: ['意义', '地基', '传统', '宗教', '权威', '真空', '丧失'], hint: '不是生物意义上的死亡，而是支撑旧道德与真理的终极参照系失效。' },
      { term: '直面虚无主义', keywords: ['虚无', '焦虑', '迷茫', '深渊', '危机', '疯狂'], hint: '提灯疯子是惊恐预警者，而非冷血狂欢者。' },
      { term: '创造与自我超越', keywords: ['创造', '重估', '超人', '肯定', '生命', '自我', '承担'], hint: '在没有现成答案的世上，亲自创造肯定生命的新价值。' },
    ],
    classicCounterexample: '反例压力测试：陀思妥耶夫斯基与哈贝马斯同时质问——如果每个人都只凭自身生命力“重估价值”，当弱者受难或两种价值剧烈冲突时，靠什么防止强者崇拜与社会撕裂？',
  },
  {
    id: 'feynman-arendt-banality',
    title: '平庸之恶：普通人为何会沦为灾难螺丝钉？',
    philosopherId: 'arendt',
    readingId: 'arendt-eichmann',
    prompt: '请用简洁语言说明阿伦特提出的“平庸之恶”：为什么她说艾希曼最可怕的不是嗜血狂热，而是“不思考”？',
    keyConcepts: [
      { term: '缺乏独立思考', keywords: ['思考', '反思', '麻木', '停止', '盲从', '套话', '平庸'], hint: '危险源于用官僚套话与绩效规则彻底取代个人判断。' },
      { term: '服从等于支持', keywords: ['服从', '支持', '流程', '命令', '责任', '螺丝钉'], hint: '在政治领域，持续执行非正义命令就是在维持整台机器运转。' },
      { term: '内在对话防线', keywords: ['良知', '自我对话', '判断', '共处', '免疫', '拒绝'], hint: '常问自己“我愿不愿意和一个做过这种事的自己共处一生”。' },
    ],
    classicCounterexample: '反例压力测试：后来的历史学家发现真实艾希曼其实怀有深层反犹意识形态——那么“平庸之恶”到底是高估了他的纯真，还是依然准确揭示了官僚机器的普遍危险？',
  },
];

export interface ContemporaryLens {
  thinkerId: string;
  thinkerName: string;
  school: string;
  verdict: string;
  argument: string;
  blindSpot: string;
}

export interface ContemporaryDilemma {
  id: string;
  title: string;
  category: string;
  scenario: string;
  stances: { id: string; label: string; summary: string }[];
  lenses: ContemporaryLens[];
}

export const CONTEMPORARY_DILEMMAS: ContemporaryDilemma[] = [
  {
    id: 'dilemma-ai-rights',
    title: 'AI 意识与创造版权：机器配拥有“作者身份”吗？',
    category: '科技与心智',
    scenario: '一款多模态大模型生成了一幅打动百万人的画作与一封自称“害怕被断电”的日记。开发者声称它只是统计预测，但无数用户感到了真实共情。',
    stances: [
      { id: 'tool', label: '纯工具论：只是精密计算，版权归人类提示者', summary: '没有肉身与主观痛觉，谈不上作者与道德权利。' },
      { id: 'caution', label: '预防原则：暂不确定是否有感质，应谨慎对待', summary: '面对意识困难问题，宁可保留伦理谦卑。' },
      { id: 'public', label: '公共遗产：由人类数据训练而来，应部分归于公共', summary: '核心争议其实不是机器权利，而是谁垄断了集体智慧。' },
    ],
    lenses: [
      {
        thinkerId: 'chalmers',
        thinkerName: '大卫·查尔默斯',
        school: '当代心灵哲学',
        verdict: '若存在真实感质，不可凭碳基出身歧视',
        argument: '不能仅因载体是硅芯片就断言它必然没有意识；我们应区分“功能智能”与“主观体验”，持续检验[[hard-problem|意识困难问题]]。',
        blindSpot: '目前尚无可靠仪表能从外部直接测定机器是否真的“有痛觉”。',
      },
      {
        thinkerId: 'kant',
        thinkerName: '康德',
        school: '义务论',
        verdict: '版权核心是人格自主与道德责任',
        argument: '作者权之所以神圣，是因为作品体现了能为行为负责的自由理性主体；不能承担责任的算法本身不是“目的”。',
        blindSpot: '若未来出现真正具自主反思能力的 AI，人类中心边界将被重划。',
      },
      {
        thinkerId: 'marx',
        thinkerName: '马克思',
        school: '历史唯物主义',
        verdict: '真正的危机是集体劳动成果被少数平台圈占',
        argument: '大模型消化了数代人类画家、作家与程序员的积累劳动；争议焦点是资本是否借技术免费占有公共知识并加剧[[alienation|异化]]。',
        blindSpot: '难以单独指导个人对“AI 是否真有感受”的微观伦理直觉。',
      },
      {
        thinkerId: 'adorno',
        thinkerName: '阿多诺',
        school: '批判理论',
        verdict: '警惕批量平滑风格窒息真正的创造力',
        argument: '一键生成的“完美平均审美”是[[culture-industry|文化工业]]的终极形态——它越丝滑讨喜，越让人丧失与粗糙真实的碰撞。',
        blindSpot: '容易低估普通人借助新工具突破表达门槛的解放潜能。',
      },
    ],
  },
  {
    id: 'dilemma-gene-editing',
    title: '人类基因编辑：消除遗传病，还是定制“更优下一代”？',
    category: '生命伦理',
    scenario: '如果安全成熟的基因编辑技术既能根治重度遗传病，也能把后代的身高、记忆力与情绪稳定性整体上调 20%，社会应不应该放开？',
    stances: [
      { id: 'therapy-only', label: '严守底线：只允许治病，禁止增强', summary: '划清医疗救济与优生定制的红线。' },
      { id: 'open-boost', label: '适度开放：只要安全自愿，应尊重父母选择', summary: '就像教育和营养一样，都是帮助孩子少受苦。' },
      { id: 'ban-germline', label: '全面审慎：涉及可遗传胚胎必须公投监管', summary: '避免制造不可逆的“基因阶级”撕裂。' },
    ],
    lenses: [
      {
        thinkerId: 'rawls',
        thinkerName: '约翰·罗尔斯',
        school: '正义论',
        verdict: '必须放在“无知之幕”后检验是否加剧不平等',
        argument: '假如你不知道自己出生在买得起基因增强的家庭还是普通家庭，你绝不会同意让贫富差距永久刻进 DNA 里。',
        blindSpot: '对“哪些缺陷本身算最不利处境、应当优先消除”的界定仍需细化。',
      },
      {
        thinkerId: 'kant',
        thinkerName: '康德',
        school: '义务论',
        verdict: '反对把孩子设计成父母野心的“产品”',
        argument: '治病是在恢复孩子作为自由主体的能力；但按审美或成绩榜单定制后代，容易把尚未出生的人提前降格为满足偏好的工具。',
        blindSpot: '“治病”与“增强”在现实医学光谱上并不总是泾渭分明。',
      },
      {
        thinkerId: 'mill',
        thinkerName: '约翰·斯图尔特·密尔',
        school: '自由主义 / 功利主义',
        verdict: '若无明确外部伤害，不应由国家一刀切禁止',
        argument: '依据[[harm-principle|伤害原则]]，只要充分评估安全风险并减少痛苦，个体与家庭拥有探索更佳生命的自由空间。',
        blindSpot: '集体竞争产生的“军备竞赛”压力会变相迫使不愿增强的人被迫加入。',
      },
      {
        thinkerId: 'nussbaum',
        thinkerName: '玛莎·努斯鲍姆',
        school: '能力进路',
        verdict: '以“核心人类能力尊严”而非榜单竞争为尺',
        argument: '公共政策应优先补齐人人享有健康、情感与尊严的最低门槛，而非把人类生命简化成单一效率指标的升级包。',
        blindSpot: '不同文化对“哪些能力最核心”仍存在价值张力。',
      },
    ],
  },
  {
    id: 'dilemma-algorithm-cocoon',
    title: '算法推荐与信息茧房：丝滑投喂是在取悦我，还是操控我？',
    category: '数字社会',
    scenario: '短视频与资讯平台根据你的停留时长精准投喂内容，你每天刷得越来越开心，却发现自己越来越看不懂另一半人的观点。',
    stances: [
      { id: 'convenience', label: '消费者主权：我自己爱看，平台只是效率工具', summary: '关掉手机随时可以，没必要过度上纲上线。' },
      { id: 'regulation', label: '透明规制：必须允许关闭个性化并引入多元权重', summary: '注意力是脆弱资源，不能全靠黑箱操控。' },
      { id: 'self-defense', label: '个人修行：靠主动阅读长文和跨圈对话破茧', summary: '制度之外更需要重建自己的认知免疫力。' },
    ],
    lenses: [
      {
        thinkerId: 'foucault',
        thinkerName: '米歇尔·福柯',
        school: '权力话语分析',
        verdict: '最高级的规训是让你自以为完全出于自愿',
        argument: '算法无需强迫你点击，它只需用完播率与热搜重塑你的[[discourse|话语]]与欲望默认项，让你在微笑中完成自我窄化。',
        blindSpot: '容易让人陷入无处可逃的悲观，忽略微小的日常反抗空间。',
      },
      {
        thinkerId: 'habermas',
        thinkerName: '哈贝马斯',
        school: '商谈伦理',
        verdict: '情绪极化算法正在瓦解理性的公共领域',
        argument: '当平台把“谁最能激怒人”排在“谁论证最扎实”前面，[[public-sphere|公共领域]]就会碎片化为彼此辱骂的回音室。',
        blindSpot: '理想化理性商谈在超高速短视频情绪经济中落地门槛较高。',
      },
      {
        thinkerId: 'mill',
        thinkerName: '约翰·密尔',
        school: '自由主义',
        verdict: '屏蔽异见会让你连自己的信念也变成死教条',
        argument: '在《论自由》里密尔早说过：没有对手的碰撞，真理也会失去活生生的说服力，退化为只懂重复的习惯偏见。',
        blindSpot: '过度假设每个人都有充足时间与精力主动去听刺耳异见。',
      },
      {
        thinkerId: 'epictetus',
        thinkerName: '爱比克泰德',
        school: '斯多葛学派',
        verdict: '夺回注意力的控制二分法',
        argument: '你控制不了平台怎么设计推荐流，但你完全掌控自己点不点开、动不动怒——把注意力视为你最珍贵的[[prohairesis|道德抉择]]。',
        blindSpot: '仅靠个人意志抵抗全天候行为设计，忽视了结构性平台责任。',
      },
    ],
  },
  {
    id: 'dilemma-meritocracy',
    title: '优绩主义与躺平：努力换回报真的绝对公平吗？',
    category: '社会与意义',
    scenario: '年轻人既抱怨“拼命卷也不一定能跃迁”，又厌恶“彻底躺平丧失方向”；成功者则往往相信一切成就全靠自身天赋与自律。',
    stances: [
      { id: 'effort-matters', label: '守护奋斗：相对而言优绩竞争仍比血缘世袭公平', summary: '总要给努力者留出清晰的上升阶梯。' },
      { id: 'rebalance', label: '重塑尊严：削减单一排名，保障体面社会底线', summary: '不要把人生输赢压在一条独木桥上。' },
      { id: 'meaning-shift', label: '转换坐标：从外在KPI回到内在充实与创造', summary: '跳出他人定义的成功排行榜。' },
    ],
    lenses: [
      {
        thinkerId: 'rawls',
        thinkerName: '约翰·罗尔斯',
        school: '正义论',
        verdict: '连“努力的能力与天赋”本身都包含出生运气',
        argument: '谁生来聪明、家庭有资源、恰好赶上时代红利都不是自己“赚来的”——社会制度必须让最不利者也分享繁荣红利。',
        blindSpot: '需要小心平衡再分配激励与创新活力的张力。',
      },
      {
        thinkerId: 'nietzsche',
        thinkerName: '尼采',
        school: '生命哲学',
        verdict: '拒绝活在他人制定的平庸排行榜里',
        argument: '无论疯狂内卷还是怨恨躺平，若始终拿别人的标准丈量自己，就仍是被动奴隶；真正的自由是亲自长出自己的创造价值。',
        blindSpot: '对缺乏基本经济保障的普通人而言，高喊“自我创造”显得过于苛刻。',
      },
      {
        thinkerId: 'aristotle',
        thinkerName: '亚里士多德',
        school: '德性伦理',
        verdict: '把“成功排名”还原为“内在卓越与友谊”',
        argument: '真正的[[eudaimonia|幸福]]离不开健全共同体与有意义的工作实践，而不仅仅是履历头衔与零和竞赛。',
        blindSpot: '古典城邦假设市民有闲暇余裕，难以直接套进高压现代职场。',
      },
      {
        thinkerId: 'sartre',
        thinkerName: '萨特',
        school: '存在主义',
        verdict: '警惕借“大环境没救了”滑入自欺逃避',
        argument: '结构性限制当然真实，但在限制内部依然存在你如何回应的微小自由——别把自己彻底写成被动受害者。',
        blindSpot: '过度强调个体全责有时会无意中加剧焦虑与自责。',
      },
    ],
  },
  {
    id: 'dilemma-autonomous-trolley',
    title: '自动驾驶的生死代码：危急瞬间应该先保谁？',
    category: '伦理抉择',
    scenario: '一辆自动驾驶汽车刹车失灵，前方是五位闯红灯的路人，右转则是严格遵守交通规则却无法躲避的一位行人或乘客本人。工程师必须提前写入算法权重。',
    stances: [
      { id: 'save-most', label: '后果优先：写死“最小化伤亡人数”', summary: '哪怕残酷，救五条命胜过救一条命。' },
      { id: 'protect-occupant', label: '契约信任：优先保护付费乘客与守规者', summary: '否则没人会购买自动驾驶汽车。' },
      { id: 'no-rank', label: '拒绝排序：禁止提前按年龄/职业给生命贴价签', summary: '宁可随机或按物理减速处理，不做算法法官。' },
    ],
    lenses: [
      {
        thinkerId: 'mill',
        thinkerName: '密尔',
        school: '功利主义',
        verdict: '总体伤害最小化是清晰透明的公共原则',
        argument: '若机器能在毫秒间比较结果，降低总伤亡数符合[[utilitarianism|功利主义]]的普遍福利计算。',
        blindSpot: '一旦允许用人数压倒一切，守规者与少数弱势个体可能沦为统计牺牲品。',
      },
      {
        thinkerId: 'kant',
        thinkerName: '康德',
        school: '义务论',
        verdict: '绝不可预先编程把无辜者当作“止损耗材”',
        argument: '每个人拥有同等不可交易的尊严；把谁的命写在代码里设为“可被牺牲项”，违背了人是目的的最高律令。',
        blindSpot: '在“不作为也会导致五死”的真实技术系统里，拒绝选择本身也是一种代码决定。',
      },
      {
        thinkerId: 'arendt',
        thinkerName: '汉娜·阿伦特',
        school: '政治哲学',
        verdict: '生死规则必须经由公共民主审议而非工程师闭门决定',
        argument: '技术问题可以交给专家，但“谁的生命优先”属于必须回到公共领域反复辩论的公民判断。',
        blindSpot: '公众在不同文化中本身也对年龄、人数权重存在强烈分歧。',
      },
      {
        thinkerId: 'hobbes',
        thinkerName: '霍布斯',
        school: '社会契约论',
        verdict: '清晰可预期的交通规则才是降低总死亡的前提',
        argument: '与其在极端电车瞬间做神明般裁决，不如用强有力的安全法规与速度限制压低失控概率。',
        blindSpot: '无法完全消除极端黑天鹅场景下的伦理问责。',
      },
    ],
  },
  {
    id: 'dilemma-polarization',
    title: '公共撕裂与取消文化：该用“封杀”守底线，还是用辩论留余地？',
    category: '政治与公共',
    scenario: '某公众人物因发表极具冒犯性的观点被全网怒斥并遭平台封禁。支持者欢呼“守住公义底线”，反对者担忧“下一个被捂嘴的可能就是少数派”。',
    stances: [
      { id: 'protect-harmed', label: '底线优先：明确仇恨与煽动必须及时制止', summary: '自由不等于伤害弱势群体的通行证。' },
      { id: 'free-speech', label: '开放交锋：用更强的反驳回应，而非删除声音', summary: '审查权力一旦放大，最终总会被误用。' },
      { id: 'graduated', label: '分级治理：区分违法煽动、恶意造谣与冒犯性观念', summary: '用程序正义替代情绪化网络审判。' },
    ],
    lenses: [
      {
        thinkerId: 'mill',
        thinkerName: '密尔',
        school: '自由主义',
        verdict: '除非构成直接伤害，尽量保留公开辩论空间',
        argument: '审查者并不比我们更不会犯错；压制刺耳意见会剥夺社会纠错与更新共识的机会。',
        blindSpot: '低估了算法放大后的系统性网暴与假信息对受害者的真实心理伤害。',
      },
      {
        thinkerId: 'popper',
        thinkerName: '卡尔·波普尔',
        school: '批判理性主义',
        verdict: '警惕“宽容悖论”：绝不对摧毁宽容本身者无限忍让',
        argument: '若某股力量拒绝摆事实讲道理、只图用暴力与禁声消灭异己，开放社会有权为了自身存续划定反击底线。',
        blindSpot: '“谁算不宽容者”的裁判权本身极易被党派情绪滥用。',
      },
      {
        thinkerId: 'habermas',
        thinkerName: '哈贝马斯',
        school: '商谈伦理',
        verdict: '关键在重塑“可申诉、讲程序的公共规则”',
        argument: '对抗撕裂既不能靠放任拳脚辱骂，也不能靠一言堂封号，而要靠透明可复核的公共治理程序。',
        blindSpot: '在流量怒火席卷全网的 24 小时周期内，理性程序常常跑输情绪宣泄。',
      },
      {
        thinkerId: 'beauvoir',
        thinkerName: '西蒙娜·德·波伏娃',
        school: '存在主义伦理',
        verdict: '看见言论自由背后“谁掌握了麦克风”的不对称',
        argument: '如果一方拥有庞大扩音器把另一方持续物化为[[other|他者]]，表面上的“平等辩论”其实早已倾斜。',
        blindSpot: '需要严防身份视角演变成禁止追问的绝对权威。',
      },
    ],
  },
];

export interface DaoshuBridge {
  label: string;
  note: string;
  url: string;
}

const DAOSHU_BASE = 'https://zhangpink-eng.github.io/dao-eastern-life-science/';

export const DAOSHU_BRIDGE_BY_ERA: Record<EraId, DaoshuBridge> = {
  'ancient-greek': {
    label: '轴心时代对照：孔老墨佛',
    note: '直达《道枢》道家/儒家/佛学源头脉络，互证理性与修身起源',
    url: `${DAOSHU_BASE}#/tradition/daoism`,
  },
  'hellenistic-roman': {
    label: '乱世安顿对照：庄子与逍遥',
    note: '对照斯多葛控制二分法与庄子齐物、调息安心实修',
    url: `${DAOSHU_BASE}#/practice`,
  },
  medieval: {
    label: '体系综合对照：四教图谱',
    note: '对照阿奎那经院大综合与东方佛道儒瑜伽的理论架构',
    url: `${DAOSHU_BASE}#/compare`,
  },
  'early-modern': {
    label: '反思权威对照：经典细读',
    note: '在《道枢》细读室互证《传习录》知行合一与心性实证',
    url: `${DAOSHU_BASE}#/reader`,
  },
  'enlightenment-idealism': {
    label: '尊严与本心对照：儒家脉络',
    note: '对照康德道德律令与孟子、王阳明的良知自觉',
    url: `${DAOSHU_BASE}#/tradition/confucianism`,
  },
  'nineteenth-century': {
    label: '苦痛与解脱对照：佛学与瑜伽',
    note: '对照叔本华、尼采对痛苦的凝视与四圣谛、阿德瓦伊塔传统',
    url: `${DAOSHU_BASE}#/tradition/buddhism`,
  },
  'twentieth-contemporary': {
    label: '存在与空性对照：禅意公案',
    note: '对照现象学/存在主义与禅宗公案、东方身心观',
    url: `${DAOSHU_BASE}#/resonance`,
  },
  'contemporary-frontiers': {
    label: '心智与身心科学：瑜伽与模型',
    note: '对照意识困难问题与现代神经科学互证的东方身体图谱',
    url: `${DAOSHU_BASE}#/models`,
  },
};

export interface EasternEcho {
  easternFigure: string;
  traditionLabel: string;
  sharedQuestion: string;
  convergence: string;
  divergence: string;
  daoshuUrl: string;
  daoshuLabel: string;
}

export const EASTERN_ECHO_BY_PHILOSOPHER: Record<string, EasternEcho> = {
  socrates: {
    easternFigure: '孔子 / 禅门反诘',
    traditionLabel: '儒家 · 禅宗',
    sharedQuestion: '如何在对话与反问中拆掉自以为是的盲点？',
    convergence: '皆以“知之为知之，不知为不知”的谦逊破除虚妄成见。',
    divergence: '苏格拉底重逻辑定义诘问，东方兼重体察气色与礼乐教化。',
    daoshuUrl: `${DAOSHU_BASE}#/resonance?tab=koan`,
    daoshuLabel: '去《道枢》体验公案剧场',
  },
  epictetus: {
    easternFigure: '王阳明（心学）',
    traditionLabel: '儒家心学',
    sharedQuestion: '动荡外境中，如何守住内在道德主权？',
    convergence: '将幸福剥离于外部运气，回归可控的回应与念头。',
    divergence: '斯多葛重理性冷静，阳明良知兼具鲜活恻隐与入世事功。',
    daoshuUrl: `${DAOSHU_BASE}#/compare?mode=east-west`,
    daoshuLabel: '在《道枢》对照王阳明心学',
  },
  husserl: {
    easternFigure: '智顗（天台止观）',
    traditionLabel: '佛教天台',
    sharedQuestion: '如何悬置自动滤镜，直接如实观察经验本身？',
    convergence: '均要求暂停日常成见，进行精细的第一人称意识考察。',
    divergence: '现象学旨在重构知识地基，止观最终指向解脱焦虑执着。',
    daoshuUrl: `${DAOSHU_BASE}#/compare?mode=east-west`,
    daoshuLabel: '在《道枢》对照天台止观',
  },
  spinoza: {
    easternFigure: '商羯罗（不二论）/ 道家',
    traditionLabel: '印度哲学 · 道家',
    sharedQuestion: '个体心灵与宇宙整体究竟是一是二？',
    convergence: '拒绝孤立二元割裂，主张整体内在必然性与秩序。',
    divergence: '斯宾诺莎以几何公理推演，东方以静修直觉亲证合一。',
    daoshuUrl: `${DAOSHU_BASE}#/compare?mode=east-west`,
    daoshuLabel: '在《道枢》互证不二论',
  },
  schopenhauer: {
    easternFigure: '释迦牟尼 / 奥义书',
    traditionLabel: '佛家 · 瑜伽',
    sharedQuestion: '生命匮乏与欲望痛苦的根源究竟何在？',
    convergence: '直面欲望执着带来的系统性痛苦，并寻找止息之道。',
    divergence: '叔本华偏悲观审美暂避，佛学以缘起空性与慈悲主动转化。',
    daoshuUrl: `${DAOSHU_BASE}#/tradition/buddhism`,
    daoshuLabel: '去《道枢》看佛学四圣谛',
  },
  aristotle: {
    easternFigure: '子思 / 儒家《中庸》',
    traditionLabel: '儒家',
    sharedQuestion: '美德如何避免两端极端，落到日常习惯？',
    convergence: '中道与中庸皆强调在情境中拿捏分寸、以习惯成品质。',
    divergence: '亚里士多德重城邦公民德性，中庸贯通天地性与情绪节律。',
    daoshuUrl: `${DAOSHU_BASE}#/reader/zhongyong-core`,
    daoshuLabel: '去《道枢》细读《中庸》',
  },
  heraclitus: {
    easternFigure: '庄子（齐物与气化）',
    traditionLabel: '道家',
    sharedQuestion: '万物变动不居，心灵该如何随流而不失据？',
    convergence: '皆拒绝僵化静态实体观，把变化视为生命本性。',
    divergence: '赫拉克利特强调对立斗争，庄子偏好顺势逍遥与心斋坐忘。',
    daoshuUrl: `${DAOSHU_BASE}#/reader/zhuangzi-xinzhai-zuowang`,
    daoshuLabel: '去《道枢》细读《庄子》',
  },
  james: {
    easternFigure: '帕坦伽利（《瑜伽经》）',
    traditionLabel: '瑜伽',
    sharedQuestion: '散乱漂浮的注意力能否系统训练？',
    convergence: '皆把“温柔拉回游走注意”视为意志与清明之根。',
    divergence: '詹姆斯服务现代心理与行动，瑜伽经贯通调息禅定八支。',
    daoshuUrl: `${DAOSHU_BASE}#/reader/yoga-sutras-samadhi`,
    daoshuLabel: '去《道枢》细读《瑜伽经》',
  },
  hume: {
    easternFigure: '龙树（中观缘起无我）',
    traditionLabel: '佛教中观',
    sharedQuestion: '向内搜寻时，那个固定不变的“我”究竟在哪？',
    convergence: '皆指出经验中并无孤立不变的实体自我，只见动态条件束。',
    divergence: '休谟退回日常习惯与同情，龙树视无自性为成长与慈悲之基。',
    daoshuUrl: `${DAOSHU_BASE}#/compare?mode=east-west`,
    daoshuLabel: '在《道枢》对照中观学派',
  },
  kant: {
    easternFigure: '孟子 / 王阳明',
    traditionLabel: '儒家心学',
    sharedQuestion: '道德律令源自外部权威，还是人类内在尊严？',
    convergence: '皆拒绝纯功利计算，确立人内在自律的道德主体性。',
    divergence: '康德诉诸纯粹实践理性，孟子与阳明从恻隐情意直显良知。',
    daoshuUrl: `${DAOSHU_BASE}#/reader/chuanxilu-core`,
    daoshuLabel: '去《道枢》细读《传习录》',
  },
};

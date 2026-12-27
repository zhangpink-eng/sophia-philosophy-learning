import type { Era } from '../types/philosophy';

export const ERAS: Era[] = [
  {
    id: 'ancient-greek',
    roman: 'I',
    order: 1,
    title: '古希腊自然与古典哲学',
    subtitle: '从神话走向理性：本原、存在、理念与德性',
    period: '公元前 600 – 前 322',
    accentVar: 'var(--accent-terracotta)',
    accentHex: '#A63A2B',
    summary:
      '爱琴海沿岸的城邦思想家首次不再诉诸神明谱系，而是用理性追问宇宙的最初本原、变化的真相、人类知识的根基与幸福城邦的秩序。',
    background:
      '地中海贸易繁荣带来多元文化碰撞，小亚细亚的米利都与南意大利城邦出现最早的自然哲学家；随后雅典民主制的辩论文化与伯罗奔尼撒战争的危机，推动哲学从星空转向人间伦理与政治。',
    paradigmShift: '从「神话解释世界（Mythos）」跃迁至「理性论证世界（Logos）」，并经苏格拉底实现向伦理与灵魂的“人文转向”。',
    coreQuestions: [
      '万物背后的不变本原（Arche）究竟是什么？',
      '变化是真实的，还是理性下的幻觉？',
      '什么是真正的知识，而非易变的意见？',
      '人该如何度过一种有德性且幸福（Eudaimonia）的人生？',
    ],
    philosopherIds: ['thales', 'heraclitus', 'parmenides', 'zeno-elea', 'socrates', 'plato', 'aristotle'],
    historicalEvents: [
      { year: '前 585', title: '泰勒斯预言日食', impact: '自然规律首次被视为可计算、可预测的秩序。' },
      { year: '前 508', title: '克里斯提尼雅典民主改革', impact: '广场辩论与陪审制催生了逻辑、修辞与政治伦理。' },
      { year: '前 399', title: '苏格拉底之死', impact: '直接刺激柏拉图追问永恒正义与理想国蓝图。' },
    ],
    easternParallel: {
      title: '东西方“轴心时代”同步觉醒',
      thinkers: '孔子 · 老子 · 墨子 · 佛陀',
      comparison: '几乎在同一百年里，希腊人以逻辑推演本原与城邦，中国诸子以礼乐、仁爱与无为回应乱世，印度佛陀则直击苦痛与无常——人类同时跨出神话童蒙。',
    },
  },
  {
    id: 'hellenistic-roman',
    roman: 'II',
    order: 2,
    title: '希腊化与罗马哲学',
    subtitle: '乱世中的灵魂避风港：宁静、自足与超验统一',
    period: '公元前 322 – 公元 400',
    accentVar: 'var(--accent-ochre)',
    accentHex: '#8C5A2B',
    summary:
      '随着希腊独立城邦瓦解并融入亚历山大与罗马帝国，哲学不再只是构建城邦政治蓝图，而成为动荡世界里治疗焦虑、安顿身心的生活艺术。',
    background:
      '个人在庞大帝国面前感到渺小无力，命运与动荡成为时代底色。伊壁鸠鲁派、斯多葛派与怀疑派各自开出“心灵宁静（Ataraxia）”药方，后期新柏拉图主义则架起通向中世纪神学的桥梁。',
    paradigmShift: '从「宏大城邦与形而上学体系」转向「个人心灵治疗与伦理实践」。',
    coreQuestions: [
      '当外部世界不受控制时，人如何保持内心的宁静与自由？',
      '快乐是人生的目的吗？哪种快乐才持久无痛？',
      '悬置判断能否比追求确定真理更令人安宁？',
      '物质世界如何源自超越理性的终极源头？',
    ],
    philosopherIds: ['epicurus', 'epictetus', 'pyrrho', 'plotinus'],
    historicalEvents: [
      { year: '前 323', title: '亚历山大帝国兴亡', impact: '城邦消失，“世界公民”与个人内心安顿成为时代主题。' },
      { year: '前 27', title: '罗马帝国建立', impact: '斯多葛德性伦理深刻塑造罗马法权与帝国治理文化。' },
      { year: '313', title: '米兰敕令宗教宽容', impact: '新柏拉图主义加速与基督教神学融合。' },
    ],
    easternParallel: {
      title: '帝国秩序下的心灵避风港',
      thinkers: '庄子 · 汉儒 · 魏晋玄学',
      comparison: '面对秦汉统一与魏晋动荡，庄子的逍遥齐物与魏晋名士的清谈任诞，恰与伊壁鸠鲁“隐秘生活”、斯多葛“控制二分法”隔海呼应。',
    },
  },
  {
    id: 'medieval',
    roman: 'III',
    order: 3,
    title: '中世纪基督教哲学',
    subtitle: '信仰寻求理解：上帝、时间、共相与理性界限',
    period: '公元 400 – 1450',
    accentVar: 'var(--accent-gold)',
    accentHex: '#B08338',
    summary:
      '近千年的经院与教父传统深度融合了古希腊哲学（尤其是柏拉图与亚里士多德）与一神论信仰，在理性论证、逻辑语言与神学边界上达到了极高的精密程度。',
    background:
      '罗马帝国覆灭后，修道院与中世纪大学保存并发展了理性训练。十字军东征与阿拉伯学者的译介使亚里士多德全集重返欧洲，引发了理性与启示如何共存的世纪之辩。',
    paradigmShift: '从「纯粹自然理性」转向「信仰与理性的张力与综合」，并孕育了现代唯名论与科学简约方法。',
    coreQuestions: [
      '如果上帝全善全能，世界为何存在罪恶？',
      '上帝的存在能否纯粹通过理性逻辑得到证明？',
      '“人类”“红”等普遍概念（共相）究竟是独立实体，还是只是名称？',
      '时间存在于外部世界，还是存在于我们的心灵之中？',
    ],
    philosopherIds: ['augustine', 'anselm', 'aquinas', 'ockham'],
    historicalEvents: [
      { year: '410', title: '西哥特人洗劫罗马', impact: '催生奥古斯丁撰写《上帝之城》与基督教历史哲学。' },
      { year: '1088', title: '博洛尼亚与巴黎大学兴起', impact: '经院辩证法与逻辑训练成为欧洲学术核心制度。' },
      { year: '1200s', title: '亚里士多德全集重返西欧', impact: '经阿维森纳、阿威罗伊译介，引发阿奎那大综合。' },
    ],
    easternParallel: {
      title: '体系综合与理学繁兴',
      thinkers: '朱熹 · 陆九渊 · 禅宗',
      comparison: '阿奎那融合亚里士多德与启示神学的时代，恰与中国朱熹完成宋明理学集大成、辨析“理气心性”几乎同步，皆体现了古典传统的大规模理论集成。',
    },
  },
  {
    id: 'early-modern',
    roman: 'IV',
    order: 4,
    title: '近代唯理论与经验论',
    subtitle: '认识论大转向：我思、实体、白板与因果危机',
    period: '1600 – 1780',
    accentVar: 'var(--accent-ultramarine)',
    accentHex: '#294A70',
    summary:
      '科学革命震撼了旧宇宙观，哲学家们转而首先质询人类认识能力本身的根基：可靠知识究竟来自先验理性演绎，还是来自感官经验的累积？',
    background:
      '哥白尼、伽利略与牛顿改写了自然法则，宗教改革与内战瓦解了单一权威。欧洲大陆诞生了笛卡尔、斯宾诺莎、莱布尼茨的唯理论体系，不列颠群岛则兴起了洛克、贝克莱、休谟的经验论批判。',
    paradigmShift: '从「直接追问世界是什么（本体论优先）」转向「先追问我们凭什么知道（认识论优先）」。',
    coreQuestions: [
      '在感官可能欺骗我们的世界里，有没有绝对不可怀疑的真理起点？',
      '心灵与身体是两种实体，还是同一实体的两面？',
      '人生来拥有天赋观念，还是心灵如同一块白板？',
      '我们真的看见了“原因必然导致结果”，还是只是习惯？',
    ],
    philosopherIds: ['bacon', 'hobbes', 'descartes', 'spinoza', 'leibniz', 'locke', 'berkeley', 'hume'],
    historicalEvents: [
      { year: '1610', title: '伽利略望远镜观测', impact: '彻底动摇亚里士多德地心宇宙，催生新方法论呼声。' },
      { year: '1687', title: '牛顿《自然哲学的数学原理》', impact: '力学决定论震撼全欧，引发自由意志与因果本质焦虑。' },
      { year: '1688', title: '英国光荣革命', impact: '直接催化洛克《政府论》与现代有限宪政蓝图。' },
    ],
    easternParallel: {
      title: '实学思潮与反思权威',
      thinkers: '顾炎武 · 黄宗羲 · 王夫之',
      comparison: '欧洲批判经院空谈转向经验科学之际，明末清初思想家也猛烈抨击空疏心学，黄宗羲更在《明夷待访录》中早早质疑“君主一家之法”。',
    },
  },
  {
    id: 'enlightenment-idealism',
    roman: 'V',
    order: 5,
    title: '启蒙运动与德国古典哲学',
    subtitle: '哥白尼式革命：自由、先天综合与绝对精神',
    period: '1750 – 1831',
    accentVar: 'var(--accent-sage)',
    accentHex: '#4A664C',
    summary:
      '面对休谟的怀疑论危机与启蒙时代对自由的炽热呼唤，康德发动了震撼哲学史的“哥白尼式革命”，随后费希特与黑格尔将主体能动性与历史辩证法推向壮阔巅峰。',
    background:
      '法国大革命重塑政治秩序，理性、权利与进步成为时代口号。然而牛顿科学需要哲学辩护，人类道德自由又须避免被决定论吞噬，德国古典哲学正是这一张力中的宏伟综合。',
    paradigmShift: '从「心灵被动符合对象」转向「对象必须符合人类先验认知结构」，并把理性引入历史演化之中。',
    coreQuestions: [
      '科学知识的必然性与人类的道德自由如何同时成立？',
      '自由是“想做什么就做什么”，还是“服从自己为自己立下的道德律”？',
      '物自体与现象界之间的鸿沟能否被跨越？',
      '人类历史是否有其内在的逻辑与目的？',
    ],
    philosopherIds: ['rousseau', 'kant', 'fichte', 'hegel'],
    historicalEvents: [
      { year: '1776', title: '《美国独立宣言》发表', impact: '洛克天赋权利与启蒙政治理念首次写入立国宪章。' },
      { year: '1789', title: '法国大革命爆发', impact: '卢梭人民主权与平等自由理想震撼整个欧洲旧秩序。' },
      { year: '1806', title: '拿破仑耶拿战役', impact: '黑格尔目睹历史巨变，次年完成《精神现象学》。' },
    ],
    easternParallel: {
      title: '考据巅峰与历史循环反思',
      thinkers: '戴震 · 章学诚',
      comparison: '戴震以自然人性论批判“以理杀人”的礼教僵化，与启蒙运动张扬个体尊严遥相呼应；章学诚“六经皆史”亦开启历史主义自觉。',
    },
  },
  {
    id: 'nineteenth-century',
    roman: 'VI',
    order: 6,
    title: '19 世纪后黑格尔与现代转折',
    subtitle: '怀疑大师的崛起：意志、存在、资本、功利与重估',
    period: '1831 – 1900',
    accentVar: 'var(--accent-terracotta)',
    accentHex: '#A63A2B',
    summary:
      '黑格尔绝对理性大厦刚落成便遭到猛烈反叛：非理性意志、孤独个体、物质生产与历史剥削、功利计算以及对传统道德价值的彻底爆破，共同宣告了现代世界的来临。',
    background:
      '工业革命重塑城市与阶级，达尔文进化论动摇人类中心主义，传统宗教与形而上学权威衰落。思想家们不再满足于书斋思辨，而直接剖析痛苦、异化、权力与真实行动。',
    paradigmShift: '从「包罗万象的理性体系」转向「意志、实践、历史社会批判与个体存在」。',
    coreQuestions: [
      '宇宙的底层动力是理性，还是盲目的生存意志？',
      '在庞大的系统与群体中，孤独的个体如何做出真实选择？',
      '现代社会的自由与繁荣为何伴随异化与痛苦？',
      '如果“上帝已死”，价值与意义将由谁来创造？',
    ],
    philosopherIds: ['schopenhauer', 'kierkegaard', 'marx', 'mill', 'nietzsche', 'james'],
    historicalEvents: [
      { year: '1848', title: '欧洲革命与《共产党宣言》', impact: '工业无产阶级登上历史舞台，社会批判成为哲学显学。' },
      { year: '1859', title: '达尔文《物种起源》出版', impact: '颠覆人类独尊的目的论图景，深远重塑尼采与实用主义。' },
      { year: '1879', title: '冯特建立第一座心理学实验室', impact: '意识与心智研究开始从思辨哲学独立为实验科学。' },
    ],
    easternParallel: {
      title: '东西文明大撞击与近代转型',
      thinkers: '严复 · 康有为 · 福泽谕吉',
      comparison: '密尔《论自由》、达尔文进化论与西方科学方法通过严复等译介东渐，直接重塑了东亚现代自由观、伦理观与变法思潮。',
    },
  },
  {
    id: 'twentieth-contemporary',
    roman: 'VII',
    order: 7,
    title: '20 世纪前期：分析与欧陆双峰',
    subtitle: '语言、存在、权力与正义的多元交响',
    period: '1900 – 1975',
    accentVar: 'var(--accent-plum)',
    accentHex: '#6A3D5C',
    summary:
      '现代哲学分化为两大风格迥异又遥相呼应的高峰：重逻辑澄清与语言分析的分析哲学，以及重生活体验、存在焦虑与权力解构的欧陆哲学，并在政治正义、科学与人工智能时代持续焕新。',
    background:
      '两次世界大战、极权主义、数理逻辑革命、量子物理与信息时代彻底改变了人类对真理、理性和制度的信心。哲学成为精密的概念外科手术，也成为捍卫人性与正义的诊断工具。',
    paradigmShift: '发生「语言学转向」与「存在—现象学转向」，从追求终极体系转为剖析意义、科学方法、权力机制与公正制度。',
    coreQuestions: [
      '哲学难题究竟是世界之谜，还是语言误用制造的幻象？',
      '在冰冷的技术与大众社会里，人如何避免沉沦并本真地存在？',
      '科学如何区别于伪科学？权力如何隐蔽地塑造“真理”？',
      '在一个多元分歧的社会中，何为公平合理的正义原则？',
    ],
    philosopherIds: ['husserl', 'russell', 'wittgenstein', 'heidegger', 'sartre', 'popper', 'foucault', 'rawls'],
    historicalEvents: [
      { year: '1905 / 1915', title: '爱因斯坦狭义与广义相对论', impact: '击碎绝对时空与机械确定性直觉，重塑科学哲学。' },
      { year: '1931', title: '哥德尔不完备定理', impact: '证明任何强大形式算术系统都无法完全自证完备。' },
      { year: '1945', title: '二战结束与《世界人权宣言》', impact: '推动反思极权、自由民主与普遍人权底线。' },
    ],
    easternParallel: {
      title: '传统与现代的创造性对话',
      thinkers: '胡适 · 冯友兰 · 京都学派（西田几多郎）',
      comparison: '杜威实用主义、罗素分析法与胡塞尔现象学纷纷进入东亚语境，催生新儒家与京都学派用西方概念重释东方直觉与“空”。',
    },
  },
  {
    id: 'contemporary-frontiers',
    roman: 'VIII',
    order: 8,
    title: '战后与当代哲学前沿',
    subtitle: '性别、极权、科学范式、商谈民主与 AI 心智',
    period: '1945 – 当代',
    accentVar: 'var(--accent-slate)',
    accentHex: '#3D5460',
    summary:
      '哲学全面走出象牙塔，直面当代世界最滚烫的真实危机：女性与他者解放、平庸之恶与公共领域衰落、科学范式革命、数字算法消费、多元正义与人工智能意识之谜。',
    background:
      '冷战格局、女权运动、民权运动、互联网与生成式人工智能接连重塑人类自我定义。“谁算正常人”“什么算真实理解”“如何在一个撕裂社会重建理性对话”成为最迫切的哲学命题。',
    paradigmShift: '从「纯书斋方法论争」转向「交叉学科的公共实践批判与心智/技术伦理重构」。',
    coreQuestions: [
      '性别、他者与边缘身份究竟是天生本质，还是社会历史建构？',
      '为什么普通的守法公民也会沦为极权暴行的冷漠螺丝钉？',
      '科学进步是和平累加，还是颠覆性的“范式转移”？',
      '若 AI 在行为上与人类无异，它真的拥有主观意识与痛觉吗？',
    ],
    philosopherIds: ['beauvoir', 'arendt', 'adorno', 'kuhn', 'habermas', 'nozick', 'nussbaum', 'chalmers'],
    historicalEvents: [
      { year: '1950', title: '图灵发表《计算机器与智能》', impact: '提出图灵测试，引爆持续至今的心智与 AI 哲学辩论。' },
      { year: '1961', title: '艾希曼耶路撒冷审判', impact: '汉娜·阿伦特提出震惊世人的“平庸之恶”。' },
      { year: '2022–今', title: '大语言模型与生成式 AI 浪潮', impact: '让中文房间、感质难题与算法规训成为全民哲学课。' },
    ],
    easternParallel: {
      title: '全球化时代的多元现代性对话',
      thinkers: '阿玛蒂亚·森 · 全球伦理与生态哲学',
      comparison: '西方公正理论（罗尔斯/努斯鲍姆）与印度经济学哲思（阿玛蒂亚·森）、东亚关系伦理及生态共同体意识正汇流为 21 世纪全球哲学新图景。',
    },
  },
];

export const ERA_MAP = Object.fromEntries(ERAS.map((e) => [e.id, e])) as Record<Era['id'], Era>;

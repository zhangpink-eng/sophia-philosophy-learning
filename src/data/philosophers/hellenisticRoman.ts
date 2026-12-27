import type { Philosopher } from '../../types/philosophy';

export const HELLENISTIC_ROMAN_PHILOSOPHERS: Philosopher[] = [
  {
    id: 'epicurus',
    name: '伊壁鸠鲁',
    foreignName: 'Epicurus',
    years: '前 341 – 前 270',
    origin: '萨摩斯 / 雅典',
    eraId: 'hellenistic-roman',
    school: '伊壁鸠鲁学派（花园学派）',
    themes: ['ethics', 'ontology'],
    oneLineQuestion: '既然死亡令人恐惧、欲望永无止境，怎样活才真正轻松且幸福？',
    tagline: '被误解两千年的节制享乐主义：一杯清水、一块面包与挚友',
    tags: ['原子论', '身体无痛', '心灵宁静'],
    layer1: {
      anxiety:
        '在动荡的希腊化时代，人们每天被四种恐惧折磨：怕神明降罚、怕死后地狱受苦、怕得不到想要的快乐、怕忍受不住痛苦。伊壁鸠鲁在雅典买下一座小花园，收留男女老少乃至奴隶，只为开出一套能让人踏实睡觉的“四联药方”。',
      analogyTitle: '理性精算师的“清淡快乐哲学”',
      analogy:
        '如果你半夜狂吃三大桶炸鸡和冰激凌，当下固然痛快，明天却胃痛不止；反过来，一顿简单的粗茶淡饭配上真诚友人的谈笑，不仅不留后遗症，还能换来整晚安稳。伊壁鸠鲁说的“快乐”，绝不是纸醉金迷，而是身体没有痛苦、心里没有焦虑的清澈状态。',
      coreClaims: [
        '万物由物质原子与虚空组成（[[atomism|原子论]]），神明无暇干预人间，无需恐惧天谴。',
        '“死亡与我们无关”：我们存在时死亡不在场，死亡来临时我们已无感知。',
        '最高快乐不是感官狂欢，而是[[aponia|身体无痛]]与[[ataraxia|心灵宁静]]。',
        '欲望分三类：自然且必要的（饱暖、友谊）应满足；自然但不必要的（奢华大餐）宜节制；虚妄空洞的（名利权位）应彻底摒弃。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '著名的“四联药方（Tetrapharmakos）”',
          content: [
            '花园学派把全部生活智慧凝练为四句朗朗上口的箴言：1. 神不足惧；2. 死不足忧；3. 善易获得；4. 恶易忍受。',
            '这套药方之所以有力，是因为它把**物理学**直接用作**心理治疗**：通过解释雷电是大气摩擦而非宙斯震怒、灵魂随肉体一同解体，伊壁鸠鲁把千百年笼罩人心的超自然梦魇一扫而空。',
          ],
        },
        {
          title: '友谊比政治与豪宅更能带来持久幸福',
          content: [
            '与热衷城邦政治的柏拉图、亚里士多德不同，伊壁鸠鲁劝弟子“隐秘地生活（Lathe biōsas）”——远离勾心斗角的权力中心。在所有智慧为幸福提供的礼物中，最伟大的便是**友谊**。',
            '他的快乐观后来在 19 世纪被边沁与密尔改造为现代公共伦理学中的[[utilitarianism|功利主义]]。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '逃避公共责任与“只求无痛”是否太过消极？',
          objection: '斯多葛学派批评他把德性降格为快乐的工具；现代人也会反问：如果“人生最高善只是避免痛苦”，那昏睡或接上快乐机器岂不是最好的人生？',
          reply: '诺齐克在 20 世纪用“经验机器”思想实验直接挑战了纯粹享乐主义，提醒人们除了主观感受之外，还珍视真实行动与成就。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'epi-q1',
          chinese: '死亡对我们来说什么都不是：当我们存在时，死亡尚未到来；当死亡来临时，我们已不再存在。',
          original: 'Ὁ θάνατος οὐδὲν πρὸς ἡμᾶς.',
          originalLang: '古希腊语',
          source: '《致美诺扣斯的信》',
          commentary: '著名的“对称论证”解除了人们对死亡状态的恐惧——害怕“死后什么也感觉不到”，就像害怕自己出生之前的一万年一样毫无根据。',
        },
        {
          id: 'epi-q2',
          chinese: '如果你想让一个人真正富有，不要增加他的钱财，而要削减他的贪欲。',
          original: 'Si vis divitem facere, non pecuniae adiciendum, sed cupiditati detrahendum est.',
          originalLang: '拉丁语',
          source: '塞涅卡转引伊壁鸠鲁箴言',
          commentary: '直击现代消费主义焦虑的痛点：内心的匮乏感永远跑得比账面数字更快。',
        },
      ],
      works: [
        {
          title: '《致美诺扣斯的信》与《主要学说》',
          originalTitle: 'Letter to Menoeceus / Principal Doctrines',
          year: '约前 300',
          description: '伊壁鸠鲁留存至今最清晰亲切的伦理书信，几页纸便讲透花园智慧。',
        },
      ],
      furtherReading: '强烈推荐阅读卢克莱修长诗《物性论》——它以瑰丽诗篇完整保存了伊壁鸠鲁学派的宇宙与心灵画卷。',
    },
    argumentGraph: {
      title: '伊壁鸠鲁的“死亡无惧与清淡快乐”论证',
      subtitle: '以自然主义原子论疗愈人类存在焦虑',
      nodes: [
        {
          id: 'ep-p1',
          kind: 'premise',
          label: '万物与灵魂皆由原子组成',
          summary: '灵魂随身体瓦解而消散，无来世受刑之可能。',
          detail: '一切善与恶都只发生在有感知能力的生命之中。',
        },
        {
          id: 'ep-p2',
          kind: 'premise',
          label: '欲望扩张反生痛苦',
          summary: '追逐奢华与权力往往伴随焦虑、攀比与失落。',
          detail: '简单自然的需要极易满足，反而是持久快乐的来源。',
        },
        {
          id: 'ep-i1',
          kind: 'inference',
          label: '剔除恐惧与虚妄欲望',
          summary: '既无需怕死怕神，也无需用豪奢填满空虚。',
          detail: '理性的快乐计算应着眼于长远总体的安宁而非短暂刺激。',
        },
        {
          id: 'ep-c1',
          kind: 'conclusion',
          label: '无痛与宁静即最高幸福',
          summary: '以友谊、哲学与节制达成 Aponia 与 Ataraxia。',
          detail: '真正享乐者恰恰是最懂得克制与知足的人。',
        },
        {
          id: 'ep-o1',
          kind: 'objection',
          label: '反驳：体验机器挑战',
          summary: '诺齐克质疑：若真如此，人人应永久接入无痛快乐模拟器。',
          detail: '揭示人类对“真实世界中的意义与德性”有着超出主观快感的渴望。',
        },
      ],
      edges: [
        { from: 'ep-p1', to: 'ep-i1', relation: 'supports' },
        { from: 'ep-p2', to: 'ep-i1', relation: 'supports' },
        { from: 'ep-i1', to: 'ep-c1', relation: 'derives' },
        { from: 'ep-o1', to: 'ep-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'aristotle', note: '同样把幸福视为人生的最终归宿，但将重心从政治美德转向宁静无痛。' },
      ],
      influenced: [
        { id: 'mill', note: '直接开启近代功利主义传统，并将“快乐”推广为社会公共福利原则。' },
        { id: 'hobbes', note: '近代唯物机械论与自我保存心理分析呼应了伊壁鸠鲁的原子与自然观。' },
      ],
    },
    relatedExperiments: ['experience-machine'],
    keyTermIds: ['ataraxia', 'aponia', 'atomism', 'eudaimonia'],
  },
  {
    id: 'epictetus',
    name: '爱比克泰德（斯多葛学派）',
    foreignName: 'Epictetus (Stoicism)',
    years: '约 50 – 135',
    origin: '弗里吉亚 / 罗马',
    eraId: 'hellenistic-roman',
    school: '斯多葛学派（承芝诺）',
    themes: ['ethics', 'ontology'],
    oneLineQuestion: '生病、失业、流放乃至他人评价全都不由我控制，我的自由究竟在哪里？',
    tagline: '戴着脚镣仍绝对自由的奴隶哲学家：控制二分法的巅峰',
    tags: ['斯多葛', '控制二分', '德性自足'],
    layer1: {
      anxiety:
        '爱比克泰德出生便是罗马帝国的一名奴隶，据说一条腿还被暴躁的主人拧断。如果一个人把快乐寄托在财富、健康、名声甚至身体自由上，那命运一个喷嚏就能将他彻底击垮。斯多葛学派（由季蒂昂的芝诺创立，经塞涅卡、爱比克泰德与皇帝马可·奥勒留发扬光大）誓要锻造一座外力攻不破的内心堡垒。',
      analogyTitle: '把人生分成“内圈”与“外圈”的守门人',
      analogy:
        '你可以尽全力把箭射直（内圈：你的准备、态度、判断），但一旦箭离开弓弦，一阵突然刮起的妖风仍可能把它吹偏（外圈：结果、成败、天气、他人脸色）。真正毁掉内心的，从来不是妖风本身，而是你执念于要求“风绝不能吹”的愤怒。',
      coreClaims: [
        '控制二分法：唯有你的观点、意图、欲望与[[prohairesis|道德抉择]]完全归你掌控；身体、财产、名声与他人都不可控。',
        '“扰乱人心的不是事物本身，而是人们对事物的判断。”',
        '顺应自然与宇宙理性（[[logos|逻各斯]]）：德性本身即是唯一且自足的善。',
        '全人类都是宇宙理性之城（世界公民）的兄弟姐妹，应克己爱人、尽职担当。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '从芝诺到罗马三杰：活在命运中的刚毅智慧',
          content: [
            '公元前 300 年左右，来自塞浦路斯的季蒂昂的芝诺在雅典“画廊（Stoa Poikilē）”讲学，斯多葛学派由此得名。后来它传至罗马，既启发了身为奴隶的爱比克泰德，也指引了帝国统治者马可·奥勒留写下《沉思录》。',
            '斯多葛学派并非教人冷漠无情（误解了 apatheia“无动于衷”），而是教人摆脱**毁灭性的非理性激情**（嫉妒、恐慌、暴怒），以清醒的理性与沉静的大爱面对世事无常。',
          ],
        },
        {
          title: '跨越两千年的现代回响：认知行为疗法（CBT）',
          content: [
            '20 世纪心理治疗革命中，认知行为疗法创始人艾利斯与贝克明确承认：CBT 的核心原理——“情绪痛苦源自我们对事件的扭曲信念，改变认知框架就能重塑情绪”——直接继承自爱比克泰德的《手册》。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '过度内缩会不会让人对不公制度变得逆来顺受？',
          objection: '黑格尔批评斯多葛主义是一种“奴隶在锁链上的精神胜利法”：如果人只顾守住内心自由，就可能放弃推翻现实压迫。',
          reply: '爱比克泰德并非叫人放弃行动，而是要求我们分清努力与结果：斯多葛派历史上反而涌现出大量直言敢谏、甚至甘愿赴死的罗马元老与社会改革者。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'epict-q1',
          chinese: '扰乱我们的并不是事物本身，而是我们关于事物的判断。',
          original: 'Ταράσσει τοὺς ἀνθρώπους οὐ τὰ πράγματα, ἀλλὰ τὰ περὶ τῶν πραγμάτων δόγματα.',
          originalLang: '古希腊语',
          source: '《手册》（Enchiridion）第 5 条',
          commentary: '这句简洁到震耳欲聋的洞察，赋予了每个人在遭遇打击时重新夺回解释权的主体自由。',
        },
        {
          id: 'epict-q2',
          chinese: '有些事情在我们控制之中，有些事情不在我们控制之中。',
          original: 'Τῶν ὄντων τὰ μέν ἐστιν ἐφ’ ἡμῖν, τὰ δὲ οὐκ ἐφ’ ἡμῖν.',
          originalLang: '古希腊语',
          source: '《手册》第 1 条',
          commentary: '斯多葛全部实践的开篇第一课，学会把精力从不可控的焦虑转向可控的品格。',
        },
      ],
      works: [
        {
          title: '《手册》与《论说集》',
          originalTitle: 'Enchiridion / Discourses',
          year: '约 108',
          description: '由其学生阿里安记录整理，《手册》仅几十页，却字字千钧，极具当下实践力量。',
        },
      ],
      furtherReading: '推荐将爱比克泰德《手册》与马可·奥勒留《沉思录》并读，感受奴隶与皇帝共用同一套精神铠甲的震撼。',
    },
    argumentGraph: {
      title: '斯多葛学派“内在自由堡垒”推演',
      subtitle: '通过控制二分法与理性判断达致不可摧毁的宁静',
      nodes: [
        {
          id: 'st-p1',
          kind: 'premise',
          label: '万物分属可控与不可控',
          summary: '判断与意愿在己，健康、命运与他人看法在外。',
          detail: '混淆两者是一切愤怒、嫉妒与无助感的根本病灶。',
        },
        {
          id: 'st-p2',
          kind: 'premise',
          label: '判断介于事件与情绪之间',
          summary: '并非外部打击直接刺伤你，而是“这真是天大的灾难”的念头。',
          detail: '因此人总拥有暂停、审视并重构判断的理性余地。',
        },
        {
          id: 'st-i1',
          kind: 'inference',
          label: '将价值锚定于德性与意志',
          summary: '把唯一真正的善定义为可控之内的诚实、勇敢与公正。',
          detail: '外部顺逆皆降格为“无所谓之物（indifferents）”，仅作为操练美德的素材。',
        },
        {
          id: 'st-c1',
          kind: 'conclusion',
          label: '达致内在自由与宁静',
          summary: '只要守住 Prohairesis，即便身处枷锁仍能保持尊严与安宁。',
          detail: '积极入世履职，同时对结果保持清醒超然。',
        },
        {
          id: 'st-o1',
          kind: 'objection',
          label: '反驳：忽视现实脆弱性',
          summary: '亚里士多德派与黑格尔质疑：极端酷刑与贫困岂能完全“不影响幸福”？',
          detail: '提示完全的心灵自足可能低估了物质与社会正义条件的重要性。',
        },
      ],
      edges: [
        { from: 'st-p1', to: 'st-i1', relation: 'supports' },
        { from: 'st-p2', to: 'st-i1', relation: 'supports' },
        { from: 'st-i1', to: 'st-c1', relation: 'derives' },
        { from: 'st-o1', to: 'st-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'socrates', note: '尊苏格拉底为斯多葛圣贤典范：“坏人无法真正伤害好人”。' },
        { id: 'heraclitus', note: '继承其“宇宙充满统一逻各斯理性秩序”的宇宙观。' },
      ],
      influenced: [
        { id: 'spinoza', note: '斯宾诺莎的“理性驾驭激情、爱慕必然自然”带有浓厚的斯多葛血脉。' },
        { id: 'kant', note: '康德对“善良意志独立于结果成败而拥有绝对价值”的论述呼应了斯多葛德性观。' },
        { id: 'nietzsche', note: '尼采的“命运之爱（Amor Fati）”与斯多葛拥抱命运遥相辉映。' },
      ],
    },
    keyTermIds: ['prohairesis', 'ataraxia', 'logos', 'eudaimonia'],
  },
  {
    id: 'pyrrho',
    name: '皮浪',
    foreignName: 'Pyrrho of Elis',
    years: '约前 360 – 前 270',
    origin: '希腊 · 埃利斯',
    eraId: 'hellenistic-roman',
    school: '皮浪怀疑学派',
    themes: ['epistemology', 'ethics'],
    oneLineQuestion: '如果每个高明的哲学结论都有同样有力的反方论证，我们何不先停下来别下结论？',
    tagline: '悬置判断的智者：放弃争执绝对真理，反而收获心灵平静',
    tags: ['怀疑论', '悬置判断', '心灵宁静'],
    layer1: {
      anxiety:
        '皮浪曾随亚历山大大帝东征至印度，亲眼见证不同文明拥有截然相反的宗教、道德与宇宙观，而且每一方都赌咒发誓自己才是绝对真理。他发现：人类大部分焦虑、党争与狂热，恰恰源于我们对那些根本没搞清楚的事情急着下死结论。',
      analogyTitle: '一架永远保持水平的天平',
      analogy:
        '当一个问题左盘放上“支持证据”，右盘总能放上势均力敌的“反驳证据”，天平既不向左倒也不向右倒。与其硬是用偏见用手按住某一边，皮浪选择干脆松手——当你停止非要争个是非黑白时，心灵竟像影子随形般获得了意外的安宁。',
      coreClaims: [
        '对一切非显而易见的事务，都能找到与之力量相当的相反论证（等力对立）。',
        '既然无从确证孰真孰假，理性最诚实的姿态是[[epoche|悬置判断]]（Epoché）。',
        '悬置判断后，心灵不再因追逐或抗拒而焦虑，自然跟随而来的是[[ataraxia|心灵宁静]]。',
        '日常行动只需温和顺应感觉、生理需求与当地习俗，不必把它们拔高为永恒真理。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '怀疑不是犬儒，而是一场“持续探究”',
          content: [
            '希腊语 *skeptikos* 的原意根本不是“什么都不信的杠精”，而是**“不断探寻与检视的人”**。皮浪主义者甚至不宣称“真理绝对不存在”（那也是一种独断论！），而是谦卑地说：“就我目前看到的证据而言，我还没法断言。”',
            '塞克斯都·恩披里科在后来整理出著名的“怀疑十式”，例如同一杯葡萄酒对健康人甜美、对发热病人发苦；同一座塔远看是圆的、近看是方的——感官与视角随处相对，绝对本质难以捕获。',
          ],
        },
        {
          title: '为什么悬置判断竟成了解忧良药？',
          content: [
            '如果你坚信“富贵是绝对善、贫穷是绝对恶”，那么没得到时会焦虑，得到后又怕失去；但当你悬置这种独断判断，承认“我也说不准它究竟是福是祸”，情绪剧烈起伏的引信就被悄悄拆掉了。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '自反悖论与“日常如何生活”的质疑',
          objection: '对手嘲讽说：如果皮浪真不信感官，那前面有个悬崖他怎么不掉下去？而且“一切都无法确知”本身是不是也在作断言？',
          reply: '古代记载虽将皮浪描绘成险些掉崖，但真正的皮浪主义只悬置“关于终极本质的理论判断”，在日常生活里照样饿了吃饭、见火躲避、遵守当地习俗；而“悬置”本身也像泻药一样，在清扫完独断论后连同自己一起排出去。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'pyr-q1',
          chinese: '怀疑论者如同寻找真理的画家 Apelles：当他放弃用笔画出完美的马沫而愤怒地掷出海绵时，反而意外画成了。同样，放弃追逐确凿断言后，心灵宁静便如影随形。',
          original: 'Ταύτῃ οὖν καὶ τοῖς σκεπτικοῖς ἀκολουθῆσαι τὴν ἀταραξίαν ὡς σκιὰν σώματι.',
          originalLang: '古希腊语',
          source: '塞克斯都·恩披里科《皮浪主义纲要》',
          commentary: '哲学史上最诗意的比喻之一：最焦急地想要抓住确定感，反而越容易失去平静。',
        },
      ],
      works: [
        {
          title: '未亲自著书（主要见于塞克斯都·恩披里科《皮浪主义纲要》）',
          originalTitle: 'Outlines of Pyrrhonism (Sextus Empiricus)',
          year: '约公元 200 年整理',
          description: '完整保存了皮浪派的论证武器库，文艺复兴时期被重新译成拉丁文后直接惊醒了蒙田与笛卡尔。',
        },
      ],
      furtherReading: '想体会怀疑论如何塑造近代哲学，可追溯至蒙田《随笔集》与笛卡尔《第一哲学沉思集》开篇。',
    },
    argumentGraph: {
      title: '皮浪主义的“悬置→宁静”路径图',
      subtitle: '以诚实的不确定感消解独断论引发的精神内耗',
      nodes: [
        {
          id: 'py-p1',
          kind: 'premise',
          label: '证据存在等力对立',
          summary: '关于本质与善恶的每项主张，都能构造出势均力敌的反方论证。',
          detail: '感官相对性、文化差异与论证循环阻断了绝对定论。',
        },
        {
          id: 'py-p2',
          kind: 'premise',
          label: '独断信仰滋生执念',
          summary: '坚信某物绝对好或绝对坏，必然引爆焦虑、恐惧与党争。',
          detail: '真正扰乱内心的是对未决问题强行下判断的冲动。',
        },
        {
          id: 'py-i1',
          kind: 'inference',
          label: '践行 Epoché（悬置判断）',
          summary: '主动克制肯定与否定，坦然承认当前无法断言终极真理。',
          detail: '悬置本身亦非终极教条，只是一剂祛除执念的临时药方。',
        },
        {
          id: 'py-c1',
          kind: 'conclusion',
          label: '收获 Ataraxia（心灵宁静）',
          summary: '和平顺应表象与习俗生活，心灵如影子随身般获得澄明平静。',
          detail: '在认知谦卑中找到安顿自我的生活方式。',
        },
        {
          id: 'py-o1',
          kind: 'objection',
          label: '反驳：笛卡尔反怀疑突破',
          summary: '怀疑活动本身证明“怀疑者必然存在”，彻底怀疑论并不稳固。',
          detail: '近代认识论正是在与皮浪主义的正面交锋中诞生并成长的。',
        },
      ],
      edges: [
        { from: 'py-p1', to: 'py-i1', relation: 'supports' },
        { from: 'py-p2', to: 'py-i1', relation: 'supports' },
        { from: 'py-i1', to: 'py-c1', relation: 'derives' },
        { from: 'py-o1', to: 'py-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'socrates', note: '继承“承认自己无知”的反讽谦卑，但走得更远而不急于建立理念体系。' },
      ],
      influenced: [
        { id: 'descartes', note: '笛卡尔的普遍怀疑正是为了彻底击败重新复兴的皮浪怀疑论。' },
        { id: 'hume', note: '休谟的温和怀疑论高度赞赏悬置判断对人类狂热教条的解毒作用。' },
        { id: 'husserl', note: '胡塞尔借用 Epoché 一词重塑现象学还原，悬置自然态度预设。' },
      ],
    },
    relatedExperiments: ['brain-in-a-vat'],
    keyTermIds: ['epoche', 'ataraxia', 'paradox'],
  },
  {
    id: 'plotinus',
    name: '普罗提诺',
    foreignName: 'Plotinus',
    years: '204 – 270',
    origin: '埃及 / 罗马',
    eraId: 'hellenistic-roman',
    school: '新柏拉图主义',
    themes: ['ontology', 'ethics'],
    oneLineQuestion: '这个纷繁复杂的物质世界，是如何从一个绝对纯粹统一的终极源头诞生的？',
    tagline: '连接古希腊与中世纪的神秘桥梁：太一流溢的壮丽宇宙',
    tags: ['太一', '流溢说', '新柏拉图'],
    layer1: {
      anxiety:
        '晚期罗马帝国风雨飘摇，普罗提诺厌倦了冰冷的物质争斗。他不断仰望一个终极问题：世界到处都是分裂与碎片（无数身体、无数观念、无数冲突），但凡存在的东西之所以能成为“一个东西”，背后必然指向一个绝对圆满、超越一切分裂的终极之“一”。',
      analogyTitle: '太阳无需费力就不断向外洒出光芒',
      analogy:
        '太阳不会因为照亮大地而变小或枯竭，它只要足够圆满，光就自然溢出。普罗提诺用“流溢”描绘宇宙诞生：最顶层是无形无相的[[the-one|太一]]，溢出的第一圈光芒是“理智（Nous）”，再向外是“灵魂（Soul）”，光芒越走越远、逐渐暗淡，最边缘的阴影便凝固成了物质世界。',
      coreClaims: [
        '宇宙的最高源头是超越存在、语言与二元对立的[[the-one|太一]]。',
        '宇宙并非由匠人“制作”，而是从太一圆满的充盈中逐级“流溢”出理智、灵魂与物质。',
        '“恶”不是独立实体，而只是光亮缺失、秩序稀薄的匮乏状态（正如黑暗只是无光）。',
        '哲学的终极旅程是灵魂从物质沉沦中“回返”，通过美与沉思重新与太一合一。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '三级实在架构：太一 → 理智 → 灵魂',
          content: [
            '普罗提诺自视为柏拉图的忠实注疏者，但他将理念界进一步往上收束：**理念仍然是复数的**（有马的理念、美的理念），凡是复数就还需要更高层次的统一。因此在柏拉图“善的理念”之上，他矗立起绝对单纯的[[the-one|太一]]——无法用任何肯定谓词描述它，只能说它“不是什么”（否定神学的源头）。',
            '灵魂处在理智与物质之间，既仰望永恒真理，又照料具体身体。因此人类既可能沉溺在物质的破碎欲望里，也能通过哲思与审美一步步“雕刻自己的灵魂雕像”，逆向回归光明源头。',
          ],
        },
        {
          title: '暗淡的光：如何解释世界上的邪恶？',
          content: [
            '如果一切都流溢自绝对圆满的太一，为什么世上还有丑陋与痛苦？普罗提诺的回答惊人地优雅：距离光源越远，光就越弱，物质只是光芒抵达尽头后的影子，**恶不是一种积极制造出来的“黑东西”，而是善与秩序的缺席**。这一解释几乎原封不动地被奥古斯丁引入基督教神正论。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '如果太一超越一切语言，我们凭什么谈论它？',
          objection: '现代分析哲学批评新柏拉图主义陷入不可验证的神秘主义诗篇：既无法定义太一，也无法检验“流溢”是如何发生的。',
          reply: '普罗提诺承认语言只能在“理智”层面运作，谈论太一更像指月的手指，最终要靠内在的静观与生命体验去印证。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'plot-q1',
          chinese: '不要停止雕刻你自己的雕像，直到美德的神圣光辉照耀出来。',
          original: 'Μὴ παύσῃ τεκταίνων τὸ σὸν ἄγαλμα.',
          originalLang: '古希腊语',
          source: '《九章集》I.6.9',
          commentary: '道德与哲学修炼不是往外堆砌装饰，而是凿去多余的杂质与执念，让内在原本澄明的灵魂显现。',
        },
        {
          id: 'plot-q2',
          chinese: '孤独地飞向孤独者。',
          original: 'Φυγὴ μόνου πρὸς μόνον. (The flight of the alone to the Alone.)',
          originalLang: '古希腊语',
          source: '《九章集》VI.9.11',
          commentary: '全书收束之语，描绘脱离一切杂多喧嚣的个体灵魂，在最高静观中与太一合二为一。',
        },
      ],
      works: [
        {
          title: '《九章集》',
          originalTitle: 'Enneads (edited by Porphyry)',
          year: '约 270',
          description: '由学生波菲利编排为六组、每组九篇，深刻塑形了奥古斯丁、文艺复兴人文主义与德国浪漫派美学。',
        },
      ],
      furtherReading: '建议先读《九章集》第一集第六篇《论美》——对美学与灵魂上升路径的经典阐释。',
    },
    argumentGraph: {
      title: '普罗提诺的“太一流溢”形而上学结构',
      subtitle: '以绝对统一性解释宇宙多层级诞生与灵魂回返',
      nodes: [
        {
          id: 'pl-p1',
          kind: 'premise',
          label: '凡复数必依赖统一',
          summary: '任何可被辨认的事物都必须先是“一个”统一体。',
          detail: '即便柏拉图的理念世界也是多样的，故不能是终极源头。',
        },
        {
          id: 'pl-p2',
          kind: 'premise',
          label: '至善者必然向外溢出',
          summary: '正如太阳无需减损便发出光芒，绝对完满亦自然流溢。',
          detail: '以连续光辉衰减取代人格化的手工创世比喻。',
        },
        {
          id: 'pl-i1',
          kind: 'inference',
          label: '逐级展开为理智、灵魂、物质',
          summary: '离源头越远统一性越弱，直至光尽处形成匮乏的物质界。',
          detail: '“恶”由此被解释为光明的缺席与善的匮乏，而非独立黑暗实体。',
        },
        {
          id: 'pl-c1',
          kind: 'conclusion',
          label: '灵魂应逆向回归太一',
          summary: '通过美、德性与静观超越物质分散，重获终极圆满。',
          detail: '直接架设了古典希腊哲学通往中世纪基督教神学的思想拱桥。',
        },
        {
          id: 'pl-o1',
          kind: 'objection',
          label: '反驳：不可言说与泛神嫌疑',
          summary: '正统神学质疑“流溢”削弱了上帝的自由创世意志，理性派则质疑其神秘性。',
          detail: '奥古斯丁吸收其“善的匮乏说”，却严格改用“从无中自由创造”。',
        },
      ],
      edges: [
        { from: 'pl-p1', to: 'pl-i1', relation: 'supports' },
        { from: 'pl-p2', to: 'pl-i1', relation: 'supports' },
        { from: 'pl-i1', to: 'pl-c1', relation: 'derives' },
        { from: 'pl-o1', to: 'pl-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'plato', note: '将柏拉图的“善的理念”进一步升华为超越存在的绝对太一。' },
      ],
      influenced: [
        { id: 'augustine', note: '奥古斯丁坦言阅读新柏拉图著作使他豁然领悟精神实在与恶的匮乏本质。' },
        { id: 'hegel', note: '“绝对精神自我外化并最终回归自身”的宏大辩证结构隐然可见普罗提诺的影子。' },
      ],
    },
    keyTermIds: ['the-one', 'eidos', 'theodicy'],
  },
];

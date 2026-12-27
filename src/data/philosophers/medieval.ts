import type { Philosopher } from '../../types/philosophy';

export const MEDIEVAL_PHILOSOPHERS: Philosopher[] = [
  {
    id: 'augustine',
    name: '圣奥古斯丁',
    foreignName: 'Augustine of Hippo',
    years: '354 – 430',
    origin: '北非 · 塔加斯特 / 希波',
    eraId: 'medieval',
    school: '教父哲学（基督教柏拉图主义）',
    themes: ['ontology', 'epistemology', 'ethics', 'mind-language'],
    oneLineQuestion: '时间到底在哪里？如果上帝全善全能，世上的罪恶与痛苦又是谁的错？',
    tagline: '现代“自我意识”与“心理时间”的先驱：如果没人问我，我知道时间是什么',
    tags: ['心理时间', '神正论', '自由意志'],
    flagshipDiagramId: 'augustine-time',
    flagshipDiagramTitle: '奥古斯丁心理时间的三重当下：记忆、注意与期待',
    layer1: {
      anxiety:
        '奥古斯丁年轻时放荡不羁、深陷欲望与怀疑的撕扯，最终皈依基督教。但他脑中盘旋着两个最尖锐的哲学幽灵：第一，如果上帝全善，为什么我自己总会软弱作恶？第二，如果上帝永恒不变，在“创造世界之前”祂在做什么？',
      analogyTitle: '背诵一首诗歌时的心灵拉伸',
      analogy:
        '当你朗诵“床前明月光”并念到“明”字时，“床前”已经消逝，“月光”还没出口。你之所以能感受到整首诗的节奏与长度，全因为你的**记忆**拉住了过去、**注意**抓紧了现在、**期待**望向了未来。时间不是挂在天上的尺子，而是你心灵里拉长的一条橡皮筋。',
      coreClaims: [
        '“时间”并非客观外部实体，而是[[distentio-animi|心灵的伸展]]：过去之当下（记忆）、现在之当下（注意）、未来之当下（期待）。',
        '针对[[theodicy|神正论]]难题：恶并非神造的实体，而是“善的匮乏（privatio boni）”，源于人类滥用自由意志。',
        '“即便我受骗，我也存在”（Si fallor, sum）——比笛卡尔早一千两百年预见了自我意识起点。',
        '信仰不是理性的敌人，而是理解的门槛：“我信，为了我能理解。”',
      ],
    },
    layer2: {
      sections: [
        {
          title: '击碎“创世之前”的伪问题',
          content: [
            '怀疑者嘲笑基督教：“上帝创世前无所事事吗？”奥古斯丁犀利反击：**“在时间开始之前，根本不存在‘之前’！”** 上帝是随宇宙一同创造了时间的，祂居于永恒的“绝对当下”之中。',
            '在《忏悔录》第 11 卷中，他敏锐指出过去已不复存在、未来尚未到来，唯一实存的是瞬息即逝的现在——既然测量时间需要长度，而现在的长度几乎为零，我们实际测量的只能是留在心灵印象中的**记忆与期待**。这一洞察深刻预见了康德与胡塞尔的时间现象学。',
          ],
        },
        {
          title: '自由意志与内在自我：西方文学与心理学的开山',
          content: [
            '奥古斯丁的《忏悔录》是西方历史上第一部深入解剖内心矛盾、羞耻与欲望的自传。他坦承自己少年时偷梨并非因为饿，纯粹是因为享受“违背规则的禁忌快感”——由此发掘出人类意志深处极幽暗的自由维度。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '如果上帝全知，祂预先知道我会作恶，那我还有自由吗？',
          objection: '神学决定论反问：全知者绝不会猜错，既然结局早已在上帝眼中注定，人类的自由选择岂非一场戏？',
          reply: '奥古斯丁回应：“预先知道”不等于“强制导致”。就像朋友料定你看到甜点一定会吃，但吃下去的决定依然出自你的自由意志。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'aug-q1',
          chinese: '时间究竟是什么？没有人问我，我倒清楚；有人问我，我想说明，便茫然不解了。',
          original: 'Quid est ergo tempus? Si nemo ex me quaerat, scio; si quaerenti explicare velim, nescio.',
          originalLang: '拉丁语',
          source: '《忏悔录》第 11 卷第 14 章',
          commentary: '哲学史最传神的自我剖析之一，道尽了我们对最日常概念的“熟知而非真知”。',
        },
        {
          id: 'aug-q2',
          chinese: '即便我受骗，我也存在。因为如果我不存在，我是不可能受骗的。',
          original: 'Si fallor, sum.',
          originalLang: '拉丁语',
          source: '《上帝之城》第 11 卷第 26 章',
          commentary: '惊人地提前了一千二百年预演了笛卡尔的“我思故我在”，奠定西方主体哲学第一块基石。',
        },
      ],
      works: [
        {
          title: '《忏悔录》',
          originalTitle: 'Confessions',
          year: '397 – 400',
          description: '既是灵魂自白经典，又在第 11 卷献上西方哲学最耀眼的时间沉思录。',
        },
        {
          title: '《上帝之城》',
          originalTitle: 'City of God',
          year: '413 – 426',
          description: '在罗马城陷落后撰写，构建了世俗之城与上帝之城交织的历史哲学蓝图。',
        },
      ],
      furtherReading: '推荐精读《忏悔录》第 11 卷，同时可与海德格尔《存在与时间》的时间性讨论对照。',
    },
    argumentGraph: {
      title: '奥古斯丁的心理时间与神正论架构',
      subtitle: '把时间收归心灵伸展，将罪恶归于善的匮乏与自由误用',
      nodes: [
        {
          id: 'au-p1',
          kind: 'premise',
          label: '过去已逝，未来未至',
          summary: '只有“现在”存在，但无长度的瞬间无法直接被外部尺子测量。',
          detail: '既然现在不断溜走成为过去，时间在物理意义上难以捕捉。',
        },
        {
          id: 'au-p2',
          kind: 'premise',
          label: '恶是善的匮乏',
          summary: '恶并非神造的实体，而是如黑暗之于光明的秩序缺失。',
          detail: '吸收普罗提诺洞见，捍卫上帝全善无罪。',
        },
        {
          id: 'au-i1',
          kind: 'inference',
          label: '时间显现于心灵三重当下',
          summary: '记忆留驻过去、注意把握现在、期待望向未来。',
          detail: '这一张力与拉伸即是 Distentio Animi（心灵的伸展）。',
        },
        {
          id: 'au-c1',
          kind: 'conclusion',
          label: '内在自我与神圣永恒并立',
          summary: '时间属于受造心灵，永恒属于神；自由意志赋予善恶以道德重量。',
          detail: '开启了从外向自然转回“内在意识深度”的漫长思想历程。',
        },
        {
          id: 'au-o1',
          kind: 'objection',
          label: '反驳：物理时间独立于心灵',
          summary: '牛顿与现代宇宙学指出，在人类出现前数十亿年宇宙已有时间演化。',
          detail: '提示须区分“客观物理时间参数”与“第一人称体验到的心理时间”。',
        },
      ],
      edges: [
        { from: 'au-p1', to: 'au-i1', relation: 'supports' },
        { from: 'au-p2', to: 'au-i1', relation: 'supports' },
        { from: 'au-i1', to: 'au-c1', relation: 'derives' },
        { from: 'au-o1', to: 'au-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'plato', note: '经新柏拉图主义接过精神世界高于物质感官的宏大框架。' },
        { id: 'plotinus', note: '直接吸收“恶即善之匮乏”与内在沉思回归源头之路。' },
      ],
      influenced: [
        { id: 'anselm', note: '沿用“信仰寻求理解”作为经院哲学最高座右铭。' },
        { id: 'descartes', note: '“Si fallor, sum”直接预演了我思故我在的自我确证。' },
        { id: 'husserl', note: '胡塞尔《内时间意识现象学》开篇即向奥古斯丁致敬。' },
      ],
    },
    keyTermIds: ['distentio-animi', 'theodicy', 'fideism'],
  },
  {
    id: 'anselm',
    name: '安瑟伦',
    foreignName: 'Anselm of Canterbury',
    years: '1033 – 1109',
    origin: '意大利 / 坎特伯雷',
    eraId: 'medieval',
    school: '早期经院哲学',
    themes: ['ontology', 'epistemology'],
    oneLineQuestion: '不观察任何现实证据，单凭“上帝”这个词的定义，就能像几何定理一样推出祂必然存在吗？',
    tagline: '经院哲学之父：史上最令人着迷又极具争议的本体论证明',
    tags: ['本体论论证', '信仰寻求理解', '逻辑推演'],
    layer1: {
      anxiety:
        '修道院的修士们请院长安瑟伦写一篇不用翻阅《圣经》、纯粹依靠人类逻辑就能证明上帝存在的短论。安瑟伦苦思冥想、茶饭不思，终于在某个祷告清晨灵光乍现：既然连《诗篇》里的愚人都说“没有上帝”，那证明愚人说错了的关键，竟然就藏在他自己理解“上帝”这个词的瞬间！',
      analogyTitle: '脑海里画出来的完美画作 vs. 真实挂在墙上的画作',
      analogy:
        '假设两位画家都构想出了一幅绝对完美、世间无物能超越的杰作：一幅只停留在想象里，另一幅不仅在想象里，还真实挂在卢浮宫中。显然，**真实存在的那一幅比只在脑海中的那一幅更伟大**。安瑟伦说：如果你定义上帝是“无可设想比其更伟大的存在”，那祂就绝不能只活在你脑海里——否则你就能想象一个更伟大的存在（真实存在的那位），陷入自相矛盾。',
      coreClaims: [
        '信仰寻求理解（[[fideism|Fides quaerens intellectum]]）：理性用来照亮并巩固信仰。',
        '定义上帝为“不能设想比其更伟大的存在者”。',
        '[[ontological-argument|本体论论证]]：若此概念只存在于理解中，则可设想它在现实中也存在，那便更加伟大，故自相矛盾。',
        '结论：上帝必然不仅存在于心灵中，也存在于现实之中。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '纯粹先验推演的魅力与惊险',
          content: [
            '与阿奎那后来“从宇宙运动出发”的后验经验论证截然不同，安瑟伦的[[ontological-argument|本体论论证]]是一场纯粹的**概念走钢丝**。它只依赖一条定义加上归谬法，就试图从语言逻辑的岛屿一跃跨进客观存在的宇宙。',
            '正因其形式极度简洁大胆，近一千年来的哲学巨头——笛卡尔、莱布尼茨、康德、黑格尔、罗素乃至现代模态逻辑学家哥德尔和普兰丁格——几乎没有一位绕得开它。',
          ],
        },
        {
          title: '历史上最著名的一场即时反击：高尼罗的“完美之岛”',
          content: [
            '安瑟伦的书稿刚传出去，一位叫高尼罗的修士立刻以《为愚人辩》反唇相讥：“按你的逻辑，我可以想象一座比世间任何岛屿都完美的‘失落之岛’；如果它不存在，就不是最完美的了，所以它必然真实存在！——这显然太荒谬了。”',
            '安瑟伦回应巧妙且深刻：岛屿是有限偶然之物，本质上无法被赋予“绝对完美”的定义；唯有**必然存在本身**才配得上“无法设想更伟大”的称号。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '康德的致命一刀：“存在不是一个实在谓词”',
          objection: '康德指出，想象中的 100 元钱与口袋里真实的 100 元钱在概念性质上分毫不差——“存在”并没有给概念增添任何新属性（如颜色、重量或伟大程度），因此不能从定义里抠出存在。',
          reply: '现代模态逻辑学家（如普兰丁格）重新表述安瑟伦：如果一个“最大伟大的存在”在某一个可能世界中存在，那么它就必然在所有可能世界中存在。辩论至今仍在继续。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'ans-q1',
          chinese: '我不求理解以便信仰，我信仰以便理解。',
          original: 'Credo ut intelligam. (I believe in order to understand.)',
          originalLang: '拉丁语',
          source: '《宣讲》（Proslogion）第 1 章',
          commentary: '概括了整个中世纪经院哲学对信仰与理性关系的温和综合：理性并非盲目，而是信仰赋予方向的探索之光。',
        },
      ],
      works: [
        {
          title: '《宣讲》（又译《宣道》）',
          originalTitle: 'Proslogion',
          year: '1077 – 1078',
          description: '篇幅短小精悍，以祷告语调写就，第 2–4 章永久雕刻了哲学史上最著名的本体论证明。',
        },
      ],
      furtherReading: '建议将高尼罗《为愚人辩》与康德《纯粹理性批判》对本体论证明的批判对照阅读，是一次极佳的逻辑思维训练。',
    },
    argumentGraph: {
      title: '安瑟伦的本体论论证（归谬法结构）',
      subtitle: '从概念定义直接推导客观必然存在的极限逻辑实验',
      nodes: [
        {
          id: 'an-p1',
          kind: 'premise',
          label: '定义“至大无外者”',
          summary: '上帝是“无法设想比其更伟大的存在者”。',
          detail: '连否定上帝的愚人，也能在头脑中理解这句话的含义。',
        },
        {
          id: 'an-p2',
          kind: 'premise',
          label: '现实存在比仅在心中更伟大',
          summary: '若某物既在理解中又在现实中，它高于仅存于想象中的事物。',
          detail: '这是整条证明最关键但也最受康德攻击的价值前提。',
        },
        {
          id: 'an-i1',
          kind: 'inference',
          label: '反设“只在心中”导致矛盾',
          summary: '假定至大无外者不存在于现实，那我们立刻能构想一个比祂更伟大的（即真实存在的）。',
          detail: '这违背了“无法设想更伟大”的初始定义。',
        },
        {
          id: 'an-c1',
          kind: 'conclusion',
          label: '上帝必然真实存在',
          summary: '因此至大无外者必然同时存在于理解与客观现实之中。',
          detail: '纯先验路径的哲学典范，深深启迪笛卡尔与斯宾诺莎。',
        },
        {
          id: 'an-o1',
          kind: 'objection',
          label: '反驳：存在不是谓词 / 完美岛',
          summary: '高尼罗以完美之岛归谬；康德指出存在不增添概念属性。',
          detail: '提示“逻辑定义”与“实在事实”之间存在难以单靠语言跨越的鸿沟。',
        },
      ],
      edges: [
        { from: 'an-p1', to: 'an-i1', relation: 'supports' },
        { from: 'an-p2', to: 'an-i1', relation: 'supports' },
        { from: 'an-i1', to: 'an-c1', relation: 'derives' },
        { from: 'an-o1', to: 'an-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'augustine', note: '承袭其“信仰寻求理解”的方法与先验内在真理观。' },
      ],
      influenced: [
        { id: 'descartes', note: '笛卡尔在《沉思集》第 5 沉思中复活了本体论论证的版本。' },
        { id: 'kant', note: '康德因反驳本体论证明，锻造出“存在不是实在谓词”的经典分析工具。' },
      ],
    },
    keyTermIds: ['ontological-argument', 'fideism', 'reductio'],
  },
  {
    id: 'aquinas',
    name: '托马斯·阿奎那',
    foreignName: 'Thomas Aquinas',
    years: '1225 – 1274',
    origin: '意大利 · 阿奎诺 / 巴黎',
    eraId: 'medieval',
    school: '盛期经院哲学（托马斯主义）',
    themes: ['ontology', 'epistemology', 'ethics', 'political'],
    oneLineQuestion: '信仰与科学理性如果真来自同一位造物主，它们之间会水火不容吗？',
    tagline: '中世纪思想大教堂建筑师：五路论证与自然法伦理',
    tags: ['五路论证', '第一推动者', '信仰与理性'],
    flagshipDiagramId: 'aquinas-five-ways',
    flagshipDiagramTitle: '阿奎那五路论证因果链：从运动与因果到第一因',
    layer1: {
      anxiety:
        '13 世纪，大量被埋没千年的亚里士多德著作突然重返欧洲大学。这位异教哲学家逻辑严密、只谈自然经验，让教会吓坏了——纷纷想要查禁！阿奎那却挺身而出：真理只有一个来源，亚里士多德的理性绝不是信仰的敌人，反而是信仰最坚固的脚手架。',
      analogyTitle: '一排不会无限延伸的多米诺骨牌',
      analogy:
        '看见眼前一块多米诺骨牌倒下，你知道是前一块推了它；前一块又被再前一块推动。但是这排骨牌能从无限远的地方一直无头无尾地倒下去吗？阿奎那认为不能：如果没有“最初推倒第一块骨牌的那只手”，眼下整排骨牌根本不可能开始倒下。这最初的起点，世人称之为上帝。',
      coreClaims: [
        '信仰与理性互补：恩典不摧毁自然，而是成全自然（两者在真理顶点汇合）。',
        '不同于安瑟伦，阿奎那主张从经验世界出发的五条后验路径（“五路论证”）通向[[unmoved-mover|第一推动者]]。',
        '在有限事物中“本质”与“存在”分离，唯有上帝是其自身的纯存在（ipsum esse subsistens）。',
        '自然法伦理：理性参与神圣永恒法，奠定人类行善避恶的普遍道德直觉。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '理性与启示的分工协作',
          content: [
            '阿奎那在《神学大全》中展现出令人惊叹的学术公允：他探讨每一个问题，总先列出对手最强有力的反驳意见，逐一认真回应，绝不偷换稻草人。',
            '他认为有些真理（如上帝存在、世界有秩序）仅凭人类自然理性即可证明，称为“前导真理”；而另一些超验奥秘（如三位一体、道成肉身）则超出有限理性，需要启示补足——但这不是“反理性”，而是“超理性”。',
          ],
        },
        {
          title: '五路论证的精妙结构',
          content: [
            '阿奎那分别从**运动（第一推动者）**、**动力因（第一原因）**、**偶然与必然（必然存在者）**、**完善等级（最高善）**与**自然目的性（宇宙设计者）**出发，将亚里士多德物理学升级为严谨的宇宙论证明。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '休谟与罗素的反击：“凭什么停止在第一因？谁又创造了上帝？”',
          objection: '大卫·休谟质疑：如果每样东西都必须有原因，为何上帝例外？罗素在著名辩论中也指出“宇宙本身只是一个事实，不必再套一个原因”。而且现代数学表明“无穷倒退”在逻辑上并不必然矛盾（例如负整数无穷序列）。',
          reply: '托马斯主义者辩护称，阿奎那的论证针对的是“同时依赖的层级因果链”（如木棍靠手托举、手靠肌肉），而非单纯历史时间里的先祖序列；必然存在者自身无需外因，因其本质即是存在。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'aq-q1',
          chinese: '恩典并不摧毁自然，而是完善自然。',
          original: 'Gratia non tollit naturam, sed perficit.',
          originalLang: '拉丁语',
          source: '《神学大全》第 1 部第 1 题第 8 条',
          commentary: '这句话宛如文艺复兴的晨光：人的感官、理性、友谊与政治城邦本身都拥有真实价值，而非注定腐烂的累赘。',
        },
        {
          id: 'aq-q2',
          chinese: '小心只读一本书的人。',
          original: 'Hominem unius libri timeo.',
          originalLang: '拉丁语',
          source: '后世广泛归于阿奎那',
          commentary: '无论解读为警惕狭隘偏执，还是敬畏深研经典者，都映照出阿奎那广博融通的学者气象。',
        },
      ],
      works: [
        {
          title: '《神学大全》',
          originalTitle: 'Summa Theologiae',
          year: '1265 – 1274',
          description: '堪称思想史的哥特式大教堂，以严密问答体涵盖上帝、道德、法律、情感与美德，晚年因神秘体验搁笔。',
        },
      ],
      furtherReading: '建议从《神学大全》第一部第 2 题第 3 条（五路论证）入手，仅约 1500 字即可领略中世纪逻辑的晶莹美感。',
    },
    argumentGraph: {
      title: '阿奎那的“五路论证”通用结构（以第一推动者为例）',
      subtitle: '拒绝无穷倒退，从经验变化推导出终极必然存在',
      nodes: [
        {
          id: 'aq-p1',
          kind: 'premise',
          label: '经验万物处于运动变化',
          summary: '感官确证世界里有事物正在被推动、从潜能走向现实。',
          detail: '不同于安瑟伦，阿奎那坚持认识必须从感官经验起步。',
        },
        {
          id: 'aq-p2',
          kind: 'premise',
          label: '动者必为他物所动',
          summary: '一物不能在同一方面既处于潜能又处于现实，故须由他物推动。',
          detail: '借用亚里士多德的潜能与现实框架。',
        },
        {
          id: 'aq-i1',
          kind: 'inference',
          label: '层级因果不能无穷倒退',
          summary: '若没有第一推动者，中间再多的推动者也没有动力来源。',
          detail: '就像没有电源插头，串联一万根延长线也亮不起来灯。',
        },
        {
          id: 'aq-c1',
          kind: 'conclusion',
          label: '必有一自身不动的第一因',
          summary: '这终极的不被推动者与必然存在者，人人称之为上帝。',
          detail: '以此融合亚里士多德形而上学与基督教创造观。',
        },
        {
          id: 'aq-o1',
          kind: 'objection',
          label: '反驳：特殊豁免与惯性律',
          summary: '休谟质疑为何因果律停在上帝；近代物理惯性律说明运动未必持续需要推力。',
          detail: '成为 18 世纪启蒙运动检验自然神学的重要突破口。',
        },
      ],
      edges: [
        { from: 'aq-p1', to: 'aq-i1', relation: 'supports' },
        { from: 'aq-p2', to: 'aq-i1', relation: 'supports' },
        { from: 'aq-i1', to: 'aq-c1', relation: 'derives' },
        { from: 'aq-o1', to: 'aq-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'aristotle', note: '尊亚里士多德为“那位哲学家”，全面借用四因说、质形论与美德伦理。' },
        { id: 'augustine', note: '吸收神圣启示与自然法脉络，同时以经验认识修正柏拉图先验论。' },
      ],
      influenced: [
        { id: 'ockham', note: '晚一辈的奥卡姆对繁复的理性神学与共相体系举起简约剃刀。' },
        { id: 'locke', note: '自然法与人类共同理性传统深远滋养了近代人权与社会契约论。' },
        { id: 'hume', note: '休谟的因果怀疑与设计论批判直接挑战了五路论证的后验前提。' },
      ],
    },
    keyTermIds: ['unmoved-mover', 'hylomorphism', 'telos', 'universals', 'fideism'],
  },
  {
    id: 'ockham',
    name: '奥卡姆的威廉',
    foreignName: 'William of Ockham',
    years: '约 1287 – 1347',
    origin: '英格兰 · 奥卡姆',
    eraId: 'medieval',
    school: '晚期经院哲学（唯名论）',
    themes: ['epistemology', 'mind-language', 'ontology'],
    oneLineQuestion: '我们说的“人性”“美”“共相”，究竟是真实漂浮的东西，还是人类偷懒起的外号？',
    tagline: '如无必要，勿增实体：用一柄简约剃刀劈开经院迷雾',
    tags: ['奥卡姆剃刀', '唯名论', '经验先声'],
    layer1: {
      anxiety:
        '到了 14 世纪，经院大学里的哲学家越辩越繁琐，到处都在创造看不见的抽象实体：“马性”“白性”“共相”“潜在实质”……仿佛每个名词背后都必须藏着一个神秘幽灵。威廉烦透了这种纸面膨胀，决定挥起一柄锋利的逻辑剃刀，把所有多余的假想实体通通剃掉。',
      analogyTitle: '侦探破案别先假设外星人',
      analogy:
        '早上醒来发现厨房的饼干少了一半，盘边有面包屑和狗毛。你可以解释为“我家金毛昨晚偷吃了”，也可以编造“一个隐形外星科学家偷走饼干并故意撒下狗毛”。两个故事都能自圆其说，但明显第一个假设最少、最可靠——这就是[[occams-razor|奥卡姆剃刀]]。',
      coreClaims: [
        '[[occams-razor|奥卡姆剃刀]]（简约原则）：如果一个解释足够了，绝不要凭空捏造多余的实体和假说。',
        '彻底的[[nominalism|唯名论]]：世上真正存在的只有个别具体的事物（这只猫、那棵树），“猫性”等[[universals|共相]]只是心灵概括出来的语言符号。',
        '经验优先：我们对外部个别事物的直觉观察，是人类知识最直接的来源。',
        '信仰与理性重新划界：上帝全能无法被人类理性完全包揽，神学应回归启示，哲学专注经验与逻辑。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '中世纪的“共相之争”为什么如此重要？',
          content: [
            '现代人乍听会觉得争论“‘人类’是否独立于张三李四而存在”很无聊。但这场辩论实则关乎科学的命脉：如果真相藏在肉眼看不见的抽象“共相”里，那我们只需要坐在屋里冥想概念；但如果**只有具体个别事物才真实存在**，我们就必须走出书斋，用眼睛去观察和实验！',
            '奥卡姆彻底站在唯名论一边，清扫了多余的形而上学“中介实体”，直接为后世的培根、伽利略、洛克与近代实证科学扫清了道路。',
          ],
        },
        {
          title: '简约原则的现代生命力',
          content: [
            '今天，“奥卡姆剃刀”已成为科学界、软件工程乃至机器学习的核心公理：模型参数越多、越复杂，往往越容易过度拟合噪音；最优雅、最简洁却又能解释全部数据的理论，往往最接近自然法则。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '剃得太狠，会不会连科学规律和数学也剃掉？',
          objection: '实在论者反驳说：如果“相似性”和“规律”只是我们心灵随便贴的标签，那为什么不同个体总表现出惊人一致的物理行为？电子之间难道只是“碰巧叫同一名字”？',
          reply: '温和实在论与当代科学实在论提醒我们：剃刀是方法论偏好（倾向简单），而非绝对真理保证——大自然有时确实偏爱更复杂的结构（如量子力学取代经典牛顿图景）。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'ock-q1',
          chinese: '如无必要，勿增实体。',
          original: 'Entia non sunt multiplicanda praeter necessitatem.',
          originalLang: '拉丁语',
          source: '后世凝练奥卡姆简约原则之名言',
          commentary: '虽然这句拉丁格言不见于威廉现存原著一字不差地出现，但它最传神地浓缩了他的方法论灵魂。',
        },
        {
          id: 'ock-q2',
          chinese: '用较少即可完成之事，绝不应诉诸更多。',
          original: 'Frustra fit per plura quod potest fieri per pauciora.',
          originalLang: '拉丁语',
          source: '《逻辑大全》（Summa Logicae）',
          commentary: '这是奥卡姆原著里真正写下的经典表述，闪耀着冷静的现代科学理性光芒。',
        },
      ],
      works: [
        {
          title: '《逻辑大全》',
          originalTitle: 'Summa Logicae',
          year: '约 1323',
          description: '深入剖析词项、指称（supposition）与符号逻辑，堪称中世纪语言哲学的巅峰。',
        },
      ],
      furtherReading: '想了解“共相之争”如何一步步引爆近代科学和政教分离，推荐阅读翁贝托·艾柯的小说《玫瑰的名字》——主角威廉正以奥卡姆为原型！',
    },
    argumentGraph: {
      title: '奥卡姆的唯名论与简约剃刀推演',
      subtitle: '清扫多余形而上学实体，为经验观察与逻辑语言松绑',
      nodes: [
        {
          id: 'oc-p1',
          kind: 'premise',
          label: '经验直接遇见的是个体',
          summary: '我们看见的是这一朵红花与那匹白马，从未见过悬浮的“红性”。',
          detail: '只有具体个体拥有不依赖心灵的实在性。',
        },
        {
          id: 'oc-p2',
          kind: 'premise',
          label: '解释应遵循简约原则',
          summary: '多余的抽象实体既无法验证，也无助于增加解释力。',
          detail: '若语言符号已足以概括相似个体，便不必在天国另造一份实体。',
        },
        {
          id: 'oc-i1',
          kind: 'inference',
          label: '共相只是心灵与语言符号',
          summary: '普遍概念（universals）的功能是归类指称，而非客观存在物。',
          detail: '这构成了中世纪唯名论对柏拉图式唯实论的致命打击。',
        },
        {
          id: 'oc-c1',
          kind: 'conclusion',
          label: '如无必要，勿增实体',
          summary: '将哲学视野拉回具体经验、逻辑分析与简洁科学假说。',
          detail: '直接开启了近代英国经验论与科学实证精神的序幕。',
        },
        {
          id: 'oc-o1',
          kind: 'objection',
          label: '反驳：自然规律的客观性',
          summary: '若共相全属人为命名，科学规律为何能准确预测未知个体？',
          detail: '科学哲学中“共相实在论”与“反实在论”的争论延续至今。',
        },
      ],
      edges: [
        { from: 'oc-p1', to: 'oc-i1', relation: 'supports' },
        { from: 'oc-p2', to: 'oc-i1', relation: 'supports' },
        { from: 'oc-i1', to: 'oc-c1', relation: 'derives' },
        { from: 'oc-o1', to: 'oc-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'aristotle', note: '把亚里士多德“个体才是第一实体”贯彻到彻底，连内在共相形式也一并剃除。' },
        { id: 'aquinas', note: '批判盛期经院体系把理性神学与实体层级推得过于臃肿繁琐。' },
      ],
      influenced: [
        { id: 'bacon', note: '解放经验观察与科学方法，为近代实验革命扫除经院障碍。' },
        { id: 'locke', note: '英国经验论传统（一般观念皆源于抽象命名）直接继承了唯名论血脉。' },
        { id: 'russell', note: '罗素在《论指称》中用分析哲学再次挥舞奥卡姆剃刀清扫空洞实体。' },
      ],
    },
    keyTermIds: ['occams-razor', 'nominalism', 'universals'],
  },
];

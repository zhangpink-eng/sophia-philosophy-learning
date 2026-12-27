import type { Philosopher } from '../../types/philosophy';

export const EARLY_MODERN_PHILOSOPHERS: Philosopher[] = [
  {
    id: 'bacon',
    name: '弗朗西斯·培根',
    foreignName: 'Francis Bacon',
    years: '1561 – 1626',
    origin: '英格兰 · 伦敦',
    eraId: 'early-modern',
    school: '近代经验论先驱',
    themes: ['epistemology'],
    oneLineQuestion: '为什么两千年的书斋辩论几乎没发明出什么新技术？人类该如何真正认识并驾驭自然？',
    tagline: '知识就是力量：写下第一份人类认知偏差清单与实验科学宣言',
    tags: ['四假相', '归纳法', '科学方法'],
    layer1: {
      anxiety:
        '文艺复兴后的培根望着满屋子发黄的亚里士多德注疏直摇头：学者们就像蜘蛛一样，光靠自己肚子里吐丝编织精致却空洞的三段论，既治不好瘟疫，也改进不了农业与航海。人类急需一套“面向真实大自然提问”的新工具。',
      analogyTitle: '别当蚂蚁或蜘蛛，要当勤劳酿蜜的蜜蜂',
      analogy:
        '培根打了一个传神比方：盲目堆砌零碎经验的庸医像**蚂蚁**，只会搬运却不加工；闭门凭空演绎的经院哲学家像**蜘蛛**，只从自己体内吐丝结网；真正的科学家应当像**蜜蜂**——从广袤田野采集花粉（实验观察），再用内在理性消化酿造成蜂蜜（归纳规律）。',
      coreClaims: [
        '“知识就是力量”：科学的目的不只是沉思宇宙，更在于改善人类福祉、理解并顺应自然法则。',
        '认识自然前必须先清理大脑中的[[idols|四假相]]（种族、洞穴、市场、剧场假相）。',
        '用系统化的“排除式归纳法”与对照实验取代盲目枚举和旧三段论演绎。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '17 世纪版的《思维偏见手册》：四假相',
          content: [
            '培根惊人地提前四百年预见了现代认知心理学的“确认偏误”。他列出的[[idols|四假相]]犀利入骨：**种族假相**（人总习惯按人类胃口误读自然）、**洞穴假相**（个人经历与性格偏见）、**市场假相**（语言模糊与流行口号带来的误导）、**剧场假相**（盲从大师权威与旧哲学体系）。',
          ],
        },
        {
          title: '新工具与现代科学共同体蓝图',
          content: [
            '在《新工具》中，他设计了“存在表、缺席表、程度表”，通过系统对比来排除无关因素（类似现代科学的控制变量实验）。在他未竟的乌托邦小说《新大西岛》里，他描绘了“所罗门之宫”——这直接催生了英国皇家学会等现代科研机构。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '纯靠“无预设地收集数据”，科学真的这样运作吗？',
          objection: '现代科学哲学（波普尔、库恩）指出：培根略微低估了**数学理论假说**的引导作用——没有像牛顿、爱因斯坦那样的大胆猜想，收集再多数据也可能只是一堆杂乱清单。',
          reply: '培根虽低估了数学建模，但他确立的实验核查、同行协作与警惕确认偏误精神，至今仍是科学文明的基石。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'bac-q1',
          chinese: '知识就是力量。',
          original: 'Scientia potentia est. (Knowledge itself is power.)',
          originalLang: '拉丁语',
          source: '《沉思录·论异端》（1597）',
          commentary: '人类要指挥自然，必须先服从自然——力量源自对规律的真实洞悉，而非盲目征服。',
        },
        {
          id: 'bac-q2',
          chinese: '人的心灵不是一面平整的镜子，而是一面凹凸不平、会扭曲映象的镜子。',
          original: 'The human understanding is like a false mirror.',
          originalLang: '英语',
          source: '《新工具》（1620）第 1 卷第 41 条',
          commentary: '深刻提醒我们：在观察外部世界前，最先要校准的是我们自带偏见的大脑。',
        },
      ],
      works: [
        {
          title: '《新工具》',
          originalTitle: 'Novum Organum',
          year: '1620',
          description: '刻意对标亚里士多德《工具论》，宣告近代实验科学方法的独立宣言。',
        },
      ],
      furtherReading: '建议精读《新工具》第 1 卷第 38–68 条（四假相剖析），对培养批判性思维立竿见影。',
    },
    argumentGraph: {
      title: '培根的实验归纳与破除假相路线图',
      subtitle: '清除认知偏见，以系统观察重构知识与人类力量',
      nodes: [
        {
          id: 'bc-p1',
          kind: 'premise',
          label: '旧三段论不产新知',
          summary: '演绎推理只能重述前提里的信息，无法发现未知自然规律。',
          detail: '过度崇拜权威只会让学术原地踏步。',
        },
        {
          id: 'bc-p2',
          kind: 'premise',
          label: '人类心智充满系统偏见',
          summary: '种族、洞穴、市场、剧场四假相扭曲了我们对现实的感知。',
          detail: '如果不先清扫心智，观察只会变成寻找“确认自己偏见”的证据。',
        },
        {
          id: 'bc-i1',
          kind: 'inference',
          label: '采用控制变量与排除归纳',
          summary: '系统记录存在、缺席与程度变化，逐步逼近事物本质原因。',
          detail: '犹如“蜜蜂酿蜜”，结合感官素材与理性加工。',
        },
        {
          id: 'bc-c1',
          kind: 'conclusion',
          label: '知识即力量',
          summary: '真正把握自然规律使人类得以改良技术、增进共同福祉。',
          detail: '奠定英国经验论与现代科学共同体精神。',
        },
        {
          id: 'bc-o1',
          kind: 'objection',
          label: '反驳：忽视假说与归纳困境',
          summary: '休谟指出归纳无必然保证；波普尔强调大胆猜想先于观察。',
          detail: '现代科学是“猜想—实验反驳—修正”的双向循环。',
        },
      ],
      edges: [
        { from: 'bc-p1', to: 'bc-i1', relation: 'supports' },
        { from: 'bc-p2', to: 'bc-i1', relation: 'supports' },
        { from: 'bc-i1', to: 'bc-c1', relation: 'derives' },
        { from: 'bc-o1', to: 'bc-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'ockham', note: '承袭唯名论重视具体经验与剔除空洞抽象概念的精神。' },
      ],
      influenced: [
        { id: 'locke', note: '洛克直接接过经验主义旗帜，系统撰写人类理解力蓝图。' },
        { id: 'hume', note: '休谟将经验主义推向极限，反过来拷问归纳法本身的逻辑根基。' },
        { id: 'popper', note: '波普尔以“猜想与反驳”修正并升级了培根的科学方法论。' },
      ],
    },
    keyTermIds: ['idols', 'empiricism', 'induction-problem'],
  },
  {
    id: 'hobbes',
    name: '托马斯·霍布斯',
    foreignName: 'Thomas Hobbes',
    years: '1588 – 1679',
    origin: '英格兰 · 韦斯特波特',
    eraId: 'early-modern',
    school: '社会契约论 / 机械唯物论',
    themes: ['political', 'ontology'],
    oneLineQuestion: '如果没有警察、法庭与政府，人类究竟会和平共处，还是互相残杀？',
    tagline: '冷峻的秩序架构师：用几何学与恐惧铸造“利维坦”',
    tags: ['利维坦', '自然状态', '社会契约'],
    layer1: {
      anxiety:
        '霍布斯说自己和“恐惧”是一对双胞胎——西班牙无敌舰队逼近时他早产降生，中年又亲历惨烈的英国内战。当国王被斩首、邻居彼此厮杀、法律一夜失效时，他彻骨地意识到：**和平绝不是天然白送的，秩序脆弱得像薄冰。**',
      analogyTitle: '为避免丛林互撕而共同雇佣的超级保安',
      analogy:
        '想象一百个谁也信不过谁的荒岛求生者：哪怕最强壮的人，睡觉时也怕被瘦小者拿石头砸死；为了先下手为强，人人都只好抢先动手。最后大家痛苦地签下一份协议：“把我们动用暴力的权力全部交给一个强有力的裁判官，只要他能保证谁也别杀谁！”这位人造巨兽，就是**利维坦**。',
      coreClaims: [
        '在没有共同权威的[[state-of-nature|自然状态]]下，是“所有人反对所有人的战争”。',
        '自然状态中的人生是“孤独、贫困、卑污、残忍和短寿的”。',
        '出于对暴力死亡的理性恐惧，人们订立[[social-contract|社会契约]]，让渡自然权利给拥有绝对主权的“利维坦”。',
        '宇宙本质上是物质与运动的机械碰撞，人的欲望也是物理趋避的体现。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '告别君权神授：世俗政治学的惊天转向',
          content: [
            '尽管霍布斯拥护强力主权者，但他绝不是古老的“君权神授”保皇派！恰恰相反，旧王室同样讨厌他——因为他说**主权者的权力根本不是上帝赏赐的，而是源于老百姓为了保命而达成的理性契约**。',
            '这第一次用现代个体主义、博弈论直觉与世俗理性推导出了国家的合法性，堪称现代政治哲学的开山鼻祖。',
          ],
        },
        {
          title: '没有利剑的契约只是空话',
          content: [
            '霍布斯冷峻指出：“没有利剑支撑的契约只是废纸，根本无力保护任何人。” 因为在博弈论的“囚徒困境”里，每个人都希望别人守法而自己占便宜，唯有共同的强制仲裁力量才能打破互不信任的死锁。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '洛克的质问：为了避开狐狸，难道要把自己交给狮子？',
          objection: '把全部暴力垄断交给一个不受约束的绝对主权者，难道不会让主权者自己变成最可怕的暴君吗？',
          reply: '霍布斯辩护称即使糟糕的秩序也比彻底的内战强；不过历史选择了洛克与孟德斯鸠的修正方案：用宪政、分权与可撤换政府来驯服这头利维坦。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'hob-q1',
          chinese: '在那种状态下，人生孤独、贫困、卑污、残忍而短寿。',
          original: 'And the life of man, solitary, poor, nasty, brutish, and short.',
          originalLang: '英语',
          source: '《利维坦》第 13 章（1651）',
          commentary: '政治哲学史上最震人心魄的句子之一，赤裸揭示失去法治与公共信任后的深渊。',
        },
        {
          id: 'hob-q2',
          chinese: '没有利剑的契约只是空言，毫无保障人安全之力量。',
          original: 'Covenants, without the sword, are but words.',
          originalLang: '英语',
          source: '《利维坦》第 17 章',
          commentary: '直指制度执行力与暴力垄断对于和平合作的关键意义。',
        },
      ],
      works: [
        {
          title: '《利维坦》',
          originalTitle: 'Leviathan',
          year: '1651',
          description: '以《圣经》海怪为喻，奠定现代国家理论与社会契约传统的不朽杰作。',
        },
      ],
      furtherReading: '推荐直接阅读《利维坦》第 13–17 章，霍布斯的文风犀利紧凑，如刀锋般清晰。',
    },
    argumentGraph: {
      title: '霍布斯的“恐惧→契约→利维坦”论证链',
      subtitle: '从人性与无政府博弈出发推导现代国家合法性',
      nodes: [
        {
          id: 'hb-p1',
          kind: 'premise',
          label: '人皆趋利避害且势均力敌',
          summary: '每个人都能杀死最强的对手，资源有限导致普遍竞争与猜忌。',
          detail: '自然状态下缺乏共同仲裁者，谁也不敢先放下武器。',
        },
        {
          id: 'hb-p2',
          kind: 'premise',
          label: '战争状态毁灭一切福祉',
          summary: '无安全则无工业、农业、艺术与知识，唯余暴死恐惧。',
          detail: '理性驱使每个个体寻求和平，避免沦为互相吞噬的受害者。',
        },
        {
          id: 'hb-i1',
          kind: 'inference',
          label: '唯有共同强权可保障守约',
          summary: '彼此让渡无限自由权，交由拥有惩戒权的统一主权者行使。',
          detail: '打破“人人背约占便宜”的囚徒困境。',
        },
        {
          id: 'hb-c1',
          kind: 'conclusion',
          label: '建立绝对主权的利维坦',
          summary: '国家合法性源自保护生命安全的世俗契约，而非神授。',
          detail: '一旦主权者失去保护臣民的能力，契约义务即告解除。',
        },
        {
          id: 'hb-o1',
          kind: 'objection',
          label: '反驳：绝对权力致暴政',
          summary: '洛克与卢梭反问：无约束的主权者可能比无政府更危险。',
          detail: '推动政治哲学从绝对主权进化到限权宪政与人民主权。',
        },
      ],
      edges: [
        { from: 'hb-p1', to: 'hb-i1', relation: 'supports' },
        { from: 'hb-p2', to: 'hb-i1', relation: 'supports' },
        { from: 'hb-i1', to: 'hb-c1', relation: 'derives' },
        { from: 'hb-o1', to: 'hb-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'epicurus', note: '承继自然主义物质观与契约源于互利免害的直觉。' },
      ],
      influenced: [
        { id: 'locke', note: '沿用自然状态与社会契约分析工具，但推导出温和的有限政府。' },
        { id: 'rousseau', note: '激烈反对霍布斯将人类本性描摹为自私野兽，重建公意契约。' },
        { id: 'rawls', note: '当代社会契约论将“自然状态博弈”升级为公平的“无知之幕”。' },
      ],
    },
    relatedExperiments: ['ship-of-theseus', 'veil-of-ignorance'],
    keyTermIds: ['state-of-nature', 'social-contract', 'determinism'],
  },
  {
    id: 'descartes',
    name: '勒内·笛卡尔',
    foreignName: 'René Descartes',
    years: '1596 – 1650',
    origin: '法国 / 荷兰 / 瑞典',
    eraId: 'early-modern',
    school: '大陆唯理论奠基人',
    themes: ['epistemology', 'ontology', 'mind-language'],
    oneLineQuestion: '假设有一位全能恶魔正在伪造我看到的一切，这世上还有哪一件事是绝对无法怀疑的？',
    tagline: '近代哲学之父：“我思故我在”与身心二元论的裂谷',
    tags: ['我思故我在', '普遍怀疑', '身心二元'],
    flagshipDiagramId: 'descartes-doubt',
    flagshipDiagramTitle: '普遍怀疑阶梯与“我思”基石：层层剥离直至绝对确定',
    layer1: {
      anxiety:
        '笛卡尔发现，从小老师教给他的传统学问里混杂着无数相互打架的偏见；连我们最信任的感官有时也会欺骗我们（水里的筷子看起来是弯的）。为了给崭新的近代科学打下永不坍塌的地基，他决定在暖炉旁做一场史上最极端的拆迁：把所有可能出错的信念统统推倒！',
      analogyTitle: '倒空一整筐苹果，只挑回绝对没烂的',
      analogy:
        '想确保筐里没有一颗烂苹果会传染其他好苹果，最彻底的办法是把整筐苹果全部倒出来，然后**一颗一颗仔细检查**，只把确定完好无损的放回去。笛卡尔的“普遍怀疑”正是如此：哪怕只有 0.1% 可能虚假，就先当作假的放一边，直到找到那颗无懈可击的黄金苹果——[[cogito|我思故我在]]。',
      coreClaims: [
        '方法论普遍怀疑：依次剥离感官、梦境乃至“欺骗恶魔”可能制造的一切幻象。',
        '绝对基石[[cogito|我思故我在]]：即便恶魔骗我一切，“我正在怀疑/思想”本身证明我必然存在。',
        '[[dualism|身心二元论]]：心灵（非空间的纯粹思维实体）与身体（占有空间的机械广延实体）截然不同。',
        '清晰明白的理性直觉（天赋观念）是获得普遍必然知识的可靠标准（[[rationalism|唯理论]]）。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '三层怀疑阶梯与现代“缸中之脑”的原型',
          content: [
            '第一层（感官怀疑）：感官有时骗人，不可轻信；第二层（梦境怀疑）：你怎么确定此刻不是在做一场逼真的大梦？第三层（恶魔怀疑）：假设有个无所不能的恶魔专门伪造我脑中关于物理世界甚至 2+3=5 的感觉！',
            '就在一切似乎坠入虚无的谷底，笛卡尔亮出了阿基米德支点：**如果我被恶魔欺骗，那“受骗者”本身必须先存在！** 这就是从主体内部点亮近代哲学的闪电。',
          ],
        },
        {
          title: '松果体困境：心灵如何推动身体？',
          content: [
            '把世界干净利落地切成“思考的心灵”与“机械的身体”后，物理科学获得了研究人体与自然的完全自由，但哲学却背上了一道沉重十字架：如果心灵不占空间、没有质量，它究竟怎么向物质手臂发出“抬起来”的指令呢？笛卡尔勉强猜测两者在大脑的“松果体”交汇，但这立刻遭到斯宾诺莎、莱布尼茨与当代神经哲学的猛烈围攻。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '“笛卡尔循环”与“我”字偷渡',
          objection: '阿尔诺质疑他用“上帝存在且不欺骗”来担保“清晰明白的观念为真”，却又用清晰明白的观念证明上帝存在；尼采与利希滕贝格则更犀利：怀疑活动只证明“此刻有思想在发生”，凭什么偷渡出一个恒久统一的“我”？',
          reply: '尽管笛卡尔的上帝担保链饱受争议，但他确立的“第一人称意识确定性”与身心难题，至今仍是全球哲学系与 AI 意识讨论的核心议程。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'des-q1',
          chinese: '我思，故我在。',
          original: 'Cogito, ergo sum. / Je pense, donc je suis.',
          originalLang: '拉丁语 / 法语',
          source: '《谈谈方法》（1637）/《第一哲学沉思集》（1641）',
          commentary: '这句全人类耳熟能详的格言宣告了现代主体性觉醒：真理的终极法庭从此不在外部权威，而在清醒审视自身的理性心灵。',
        },
        {
          id: 'des-q2',
          chinese: '给我一个支点，我就能撬动地球——而我只求一件确定无疑的事情。',
          original: 'Archimedes used to demand just one firm and immovable point.',
          originalLang: '拉丁语',
          source: '《第一哲学沉思集》第二沉思',
          commentary: '把数学家阿基米德的雄心移入认识论，以寻找人类知识大厦永不沉降的基岩。',
        },
      ],
      works: [
        {
          title: '《第一哲学沉思集》',
          originalTitle: 'Meditationes de prima philosophia',
          year: '1641',
          description: '用短短六篇如侦探小说般扣人心弦的沉思，彻底改写了整个西方哲学的走向。',
        },
      ],
      furtherReading: '强烈推荐读《第一哲学沉思集》第一、二沉思，并立刻体验本站的“缸中之脑”思想实验。',
    },
    argumentGraph: {
      title: '笛卡尔普遍怀疑与我思确证链条',
      subtitle: '以极端怀疑作为工具，反证不可动摇的主体第一真理',
      nodes: [
        {
          id: 'de-p1',
          kind: 'premise',
          label: '凡可能出错皆暂置不信',
          summary: '感官幻觉、梦境混淆与恶魔欺骗依次动摇外在世界信念。',
          detail: '唯有绝对不可怀疑之物，才配作为科学知识的基石。',
        },
        {
          id: 'de-p2',
          kind: 'premise',
          label: '怀疑本身即是思想活动',
          summary: '我可以怀疑一切外物，却无法同时怀疑“我正在怀疑”。',
          detail: '试图怀疑“我在思想”的行为本身再次证明我在思想。',
        },
        {
          id: 'de-i1',
          kind: 'inference',
          label: '受骗预设存在主体',
          summary: '即便恶魔竭力欺骗，虚无也无法成为受骗的对象。',
          detail: '思维存在者的实存先于一切物质经验获得确证。',
        },
        {
          id: 'de-c1',
          kind: 'conclusion',
          label: '我思故我在 & 身心二元',
          summary: '心灵实体作为第一确定基石，与广延的物质身体彼此独立。',
          detail: '彻底开启近代“认识论优先”与唯理论时代。',
        },
        {
          id: 'de-o1',
          kind: 'objection',
          label: '反驳：循环论证与身心互动难题',
          summary: '“思维如何驱动物质？”及上帝担保的循环性至今困扰二元论。',
          detail: '直接逼迫斯宾诺莎走向实体一元论、洛克走向经验论反击。',
        },
      ],
      edges: [
        { from: 'de-p1', to: 'de-i1', relation: 'supports' },
        { from: 'de-p2', to: 'de-i1', relation: 'supports' },
        { from: 'de-i1', to: 'de-c1', relation: 'derives' },
        { from: 'de-o1', to: 'de-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'augustine', note: '“Si fallor, sum”早已预示了怀疑即存在的洞见。' },
        { id: 'anselm', note: '在第五沉思中重构本体论证明来确保外部世界非虚幻。' },
        { id: 'pyrrho', note: '以更激进的怀疑武器试图永久终结怀疑论危机。' },
      ],
      influenced: [
        { id: 'spinoza', note: '直接针对其身心二元僵局提出“神即自然”的唯一实体解方。' },
        { id: 'leibniz', note: '继承大陆唯理论雄心，发展单子论与前定和谐。' },
        { id: 'locke', note: '激烈反对“天赋观念”而高举心灵白板说，开启近代大辩论。' },
        { id: 'husserl', note: '盛赞其回到自我意识的勇气，并写下《笛卡尔式的沉思》。' },
      ],
    },
    relatedExperiments: ['brain-in-a-vat'],
    keyTermIds: ['cogito', 'dualism', 'substance', 'rationalism'],
  },
  {
    id: 'spinoza',
    name: '巴鲁赫·斯宾诺莎',
    foreignName: 'Baruch Spinoza',
    years: '1632 – 1677',
    origin: '荷兰 · 阿姆斯特丹 / 海牙',
    eraId: 'early-modern',
    school: '大陆唯理论（实体一元论）',
    themes: ['ontology', 'ethics', 'epistemology'],
    oneLineQuestion: '既然心灵和身体根本没法隔空对接，它们会不会本来就是同一枚硬币的正反两面？',
    tagline: '磨镜片的圣徒：以几何学公理证明“神即自然”与情绪自由',
    tags: ['神即自然', '唯一实体', '泛神论'],
    flagshipDiagramId: 'spinoza-substance',
    flagshipDiagramTitle: '斯宾诺莎实体—属性—样式同心图：身心平行的宏伟宇宙',
    layer1: {
      anxiety:
        '因拒绝盲从僵化的宗教教条而被犹太社区驱逐，斯宾诺莎在海牙默默以磨制精密光学镜片维生，谢绝了高薪大学教职以守护思想自由。他盯着笛卡尔留下的“心灵 vs. 物质”裂谷，冷峻地说：“既然实体定义是‘不依赖他物而独立存在’，那宇宙里怎么可能有两个彼此受限的实体？只有一个！”',
      analogyTitle: '同一枚硬币的正反面，还是同一个海洋里的波浪',
      analogy:
        '你觉得“头脑里决定举手”导致了“物质手臂抬起”，斯宾诺莎却说：它们就像**同一条曲线的凸面与凹面**，或是**同一个宇宙交响乐在“思维”和“物质”两套谱表上的同步演奏**。这宇宙只有一个无限实体——你可以叫它“神”，也可以叫它“自然”（[[pantheism|泛神论]]）。',
      coreClaims: [
        '宇宙中只存在唯一无限的[[substance|实体]]，即“神，也就是自然”（Deus sive Natura）。',
        '思维（心灵）与广延（物质）不是两个实体，而是同一实体的两种“属性”；你我则是它短暂的“样式”。',
        '严格[[determinism|决定论]]：宇宙按几何般必然规律展开，没有任意干预的人格神与奇迹。',
        '真正的自由不是逃避必然，而是以理性透彻理解激情与因果，把被动情绪转化为“对神的理智之爱”。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '用欧几里得《几何原本》写成的伦理学',
          content: [
            '《伦理学》的排版令人震撼：定义、公理、命题、证明、附释、QED。斯宾诺莎像冷静的外科医生一样对待人类的嫉妒、愤怒与恐惧：“**不要嘲笑，不要哀叹，不要憎恶，而要理解。**”',
            '他指出：人并非自然王国内的“独立小王国”。我们以为自己是自由的，往往只是因为“意识到自己的欲望，却看不见推动欲望的背后原因”（就像一块正在空中飞行的石头若突然有了意识，也会自豪地以为是自己决定往前飞的）。',
          ],
        },
        {
          title: '身心平行论的惊人预见',
          content: [
            '在实体之下，心灵观念的秩序与物理身体的秩序**严格一一对应、同步推进**。今天许多神经科学家与双面一元论哲学家，仍惊叹于斯宾诺莎如何在三百五十年前如此优雅地绕开了笛卡尔二元困境。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '如果一切必然注定，道德赞美与谴责还有意义吗？',
          objection: '传统神学家斥其为“无神论伪装”，自由意志派则质问：若恶人作恶就像毒蛇咬人一样必然，我们还如何评判善恶责任？',
          reply: '斯宾诺莎回应：我们依然会防范并制止毒蛇——区别只在于不再怀抱狂热的仇恨，而是像治理疾病与洪灾一样用理性与法治维护共同体福祉。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'spi-q1',
          chinese: '不要哭泣，不要嘲笑，不要憎恨，而要理解。',
          original: 'Non ridere, non lugere, neque detestari, sed intelligere.',
          originalLang: '拉丁语',
          source: '《政治论》第 1 章第 4 节',
          commentary: '理智克制与深邃同情的最高格言，把斯多葛的宁静升华为科学般澄明的洞察。',
        },
        {
          id: 'spi-q2',
          chinese: '一切高贵的东西，既是罕见的，也是艰难的。',
          original: 'Omnia praeclara tam difficilia, quam rara sunt.',
          originalLang: '拉丁语',
          source: '《伦理学》全书收尾句',
          commentary: '在他短暂而清贫的一生终点，这句话闪烁着如纯净镜片般的光芒。',
        },
      ],
      works: [
        {
          title: '《伦理学》',
          originalTitle: 'Ethica, ordine geometrico demonstrata',
          year: '1677（遗著出版）',
          description: '以几何公理演绎宇宙、心智、情绪心理学与人类自由，被公认为哲学史上结构最瑰丽的杰作之一。',
        },
      ],
      furtherReading: '推荐跳过繁密证明，先读《伦理学》各部分末尾的“附释（Scholium）”，那是最闪光的人性心理随笔。',
    },
    argumentGraph: {
      title: '斯宾诺莎“唯一实体与身心平行”几何论证',
      subtitle: '从实体定义一步步推导出彻底一元论与理性自由',
      nodes: [
        {
          id: 'sp-p1',
          kind: 'premise',
          label: '实体必自因且自足',
          summary: '真正的实体无需任何他物即可存在并被理解。',
          detail: '直接取用笛卡尔关于实体的严格定义，却推至逻辑终点。',
        },
        {
          id: 'sp-p2',
          kind: 'premise',
          label: '两个无限实体会相互限制',
          summary: '若存在两个实体，彼此便划分边界，从而不再绝对无限独立。',
          detail: '由此排除了心灵实体与物质实体并立的可能。',
        },
        {
          id: 'sp-i1',
          kind: 'inference',
          label: '心灵与广延是同一实体的属性',
          summary: '我们感知到的思维世界与物理世界是同一秩序的两副面孔。',
          detail: '每个具体人与物都是这个唯一无限自然中的有限“样式”。',
        },
        {
          id: 'sp-c1',
          kind: 'conclusion',
          label: '神即自然 & 理解即自由',
          summary: '宇宙按必然法则运转；透彻理解自身情绪因果即获得真正的平静。',
          detail: '消解了身心交互之谜，也启发了爱因斯坦与现代生态哲学。',
        },
        {
          id: 'sp-o1',
          kind: 'objection',
          label: '反驳：取消个体性与自由意志',
          summary: '莱布尼茨批评：如果只剩一个大实体，个体人的独特性与道德责任就会被吞没。',
          detail: '逼出莱布尼茨“无穷多元独立单子”的反击方案。',
        },
      ],
      edges: [
        { from: 'sp-p1', to: 'sp-i1', relation: 'supports' },
        { from: 'sp-p2', to: 'sp-i1', relation: 'supports' },
        { from: 'sp-i1', to: 'sp-c1', relation: 'derives' },
        { from: 'sp-o1', to: 'sp-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'descartes', note: '彻底贯彻笛卡尔的实体定义与理性演绎法，推翻其二元分裂。' },
        { id: 'epictetus', note: '继承斯多葛“理性驾驭被动激情、拥抱宇宙必然秩序”的伦理气质。' },
      ],
      influenced: [
        { id: 'leibniz', note: '虽激烈反对其一元决定论，却深受其清晰逻辑体系刺激而建构单子论。' },
        { id: 'hegel', note: '宣称“要成为哲学家，必须先成为斯宾诺莎主义者”。' },
        { id: 'nietzsche', note: '惊喜地称斯宾诺莎为自己在否定目的论、自由意志与道德怨恨上的“先驱”。' },
      ],
    },
    keyTermIds: ['substance', 'pantheism', 'determinism', 'dualism'],
  },
  {
    id: 'leibniz',
    name: '戈特弗里德·莱布尼茨',
    foreignName: 'Gottfried Wilhelm Leibniz',
    years: '1646 – 1716',
    origin: '德意志 · 莱比锡 / 汉诺威',
    eraId: 'early-modern',
    school: '大陆唯理论（多元单子论）',
    themes: ['ontology', 'epistemology'],
    oneLineQuestion: '既然物质切下去总是可分、斯宾诺莎又把个体吞没了，宇宙最基本的单元是什么？',
    tagline: '最后的通才巨匠：独立发明微积分、单子宇宙与“最好可能世界”',
    tags: ['单子论', '前定和谐', '充足理由律'],
    layer1: {
      anxiety:
        '这位独立发明微积分、设计二进制与机械计算机的超级通才，同时对两个问题耿耿于怀：第一，物质像面包一样切下去永远能再切一半，哪儿来的“不可分基本砖块”？第二，如果宇宙像斯宾诺莎说的只有一个大整体，那你我的独立灵魂与自由还有何安放？',
      analogyTitle: '一座房间里同时响起却互不偷看的百万座时钟',
      analogy:
        '假设钟表匠造了一百万座走时绝对精准的时钟，上好发条后同时拨准——从此每座时钟各自独立嘀嗒，**既不互相推拉，也没有开窗户偷看彼此**，但每一秒都严丝合缝地同步！莱布尼茨认为宇宙就是由无穷多个这样的精神原子——[[monad|单子]]——组成，它们按上帝设定的“前定和谐”各映宇宙全局。',
      coreClaims: [
        '[[monad|单子]]是无空间大小、不可分割、没有“窗户”的精神实体；万物皆具不同清晰度的感知。',
        '单子之间不发生机械碰撞，而是在上帝设定的“前定和谐”下同步演进。',
        '两大思维公理：不矛盾律（推理真理）与**充足理由律**（没有无缘无故发生的事）。',
        '[[theodicy|神正论]]答案：上帝在无穷逻辑可能的世界里，选择了“以最简规律成就最大丰富”的**最好可能世界**。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '充足理由律与“二进制 / 可能世界”的惊人超前',
          content: [
            '莱布尼茨区分了两类真理：**推理真理**（如三角形内角和 180°，反面自相矛盾）与**事实真理**（如“凯撒渡过卢比孔河”，反面虽不矛盾，但必有其充足理由）。',
            '他还提出“可能世界”概念——这在 20 世纪被模态逻辑学家复兴，成为分析哲学讨论必然性、反事实推理和语言意义的标准工具。更惊人的是，他对“普遍符号语言（Characteristica Universalis）”的设想，堪称计算机科学、数理逻辑与人工智能的远古祖师。',
          ],
        },
        {
          title: '与牛顿的“绝对空间”之战',
          content: [
            '莱布尼茨敏锐反对牛顿的“绝对空间像一个空盒子”的说法，坚持**空间与时间只是事物之间先后与并存的关系**——如果把整个宇宙向左平移一米，没有任何物理差异可被察觉（不可分辨者同一律）。两百年后，爱因斯坦广义相对论向莱布尼茨致敬。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '伏尔泰《老实人》的辛辣嘲讽：“这真是最好世界吗？”',
          objection: '1755 年里斯本大地震吞没数万生命，伏尔泰写下名作《老实人》狠狠讽刺“一切皆往最好处发展”的乐观神正论：难道没有地震和瘟疫的世界会更差吗？',
          reply: '莱布尼茨并非天真说“世界没有苦难”，而是主张物理规律的优雅统一与人类自由意志的珍贵存在之间存在不可避免的“共可能”权衡。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'lei-q1',
          chinese: '单子没有窗户可供任何东西进出。',
          original: 'Les monades n’ont point de fenêtres, par lesquelles quelque chose y puisse entrer ou sortir.',
          originalLang: '法语',
          source: '《单子论》第 7 节（1714）',
          commentary: '生动表达了每个灵魂与宇宙单元的内在完整性，也预见了现代认知哲学对主观第一人称视角的刻画。',
        },
        {
          id: 'lei-q2',
          chinese: '为什么竟然有存在，而不是一无所有？',
          original: 'Pourquoi il y a plutôt quelque chose que rien ?',
          originalLang: '法语',
          source: '《自然与恩典的原则》（1714）',
          commentary: '海德格尔称之为“形而上学的最根本问题”，至今令物理学与哲学同时屏息凝视。',
        },
      ],
      works: [
        {
          title: '《单子论》',
          originalTitle: 'Monadologie',
          year: '1714',
          description: '仅 90 条凝练如水晶的短节，完整勾勒莱布尼茨宇宙、心灵与前定和谐蓝图。',
        },
      ],
      furtherReading: '推荐阅读《单子论》全文（仅约一万字）及伏尔泰《老实人》，对比理性乐观主义与启蒙现实主义的精彩交锋。',
    },
    argumentGraph: {
      title: '莱布尼茨“单子宇宙与充足理由”推演',
      subtitle: '以多元精神实体与前定和谐同时捍卫个体性与神圣秩序',
      nodes: [
        {
          id: 'lb-p1',
          kind: 'premise',
          label: '物质必源自简单不可分单元',
          summary: '有广延的复合物总可再分，真正的基本实体必须无广延。',
          detail: '唯有类似心灵的精神性单元——单子——才真正不可再分。',
        },
        {
          id: 'lb-p2',
          kind: 'premise',
          label: '充足理由律统治一切事实',
          summary: '宇宙存在而非虚无，必有足够理由说明为何是这个样子。',
          detail: '上帝从无穷可能世界中挑选最优组合作为现实。',
        },
        {
          id: 'lb-i1',
          kind: 'inference',
          label: '无窗单子须靠前定和谐同步',
          summary: '身心与他物之间看似因果交互，实乃造物主预先协调好的同步映照。',
          detail: '每颗单子都像一面角度不同的镜子，反射着整个宇宙。',
        },
        {
          id: 'lb-c1',
          kind: 'conclusion',
          label: '最好可能世界的多元和谐',
          summary: '以最少基本法则生出最丰富的个体与心灵生命。',
          detail: '既回避身心机械交互困境，又避免斯宾诺莎吞没个体。',
        },
        {
          id: 'lb-o1',
          kind: 'objection',
          label: '反驳：现实苦难与冗余假设',
          summary: '伏尔泰以大地震讽刺乐观主义；奥卡姆剃刀嫌“前定和谐”过度精致。',
          detail: '现代哲学却高度珍视其可能世界语义与数理符号远见。',
        },
      ],
      edges: [
        { from: 'lb-p1', to: 'lb-i1', relation: 'supports' },
        { from: 'lb-p2', to: 'lb-i1', relation: 'supports' },
        { from: 'lb-i1', to: 'lb-c1', relation: 'derives' },
        { from: 'lb-o1', to: 'lb-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'descartes', note: '承袭唯理论对先验真理的信念，但否定物质本质仅是广延。' },
        { id: 'spinoza', note: '抗拒其吞噬个体的唯一实体论，重建无穷多元的活单子。' },
      ],
      influenced: [
        { id: 'kant', note: '康德早期受莱布尼茨—沃尔夫理性体系熏陶，后以先验批判划定其边界。' },
        { id: 'russell', note: '罗素第一本哲学专著即为《对莱布尼茨哲学的批判性阐述》，深敬其数理逻辑直觉。' },
      ],
    },
    keyTermIds: ['monad', 'theodicy', 'substance', 'rationalism'],
  },
  {
    id: 'locke',
    name: '约翰·洛克',
    foreignName: 'John Locke',
    years: '1632 – 1704',
    origin: '英格兰 · 萨默塞特 / 牛津',
    eraId: 'early-modern',
    school: '英国经验论 / 古典自由主义',
    themes: ['epistemology', 'political', 'mind-language'],
    oneLineQuestion: '婴儿生来脑子里就自带上帝与数学真理吗？政府又是凭什么管辖你的财产与自由的？',
    tagline: '白板说与自由宪政之父：经验铸就心灵，契约守护权利',
    tags: ['白板说', '天赋权利', '经验论'],
    layer1: {
      anxiety:
        '17 世纪的英国经历内战、复辟与“光荣革命”。思想界一边吵着“人心生来就刻着天赋真理，不容怀疑”，一边吵着“国王是上帝任命的大家长”。作为医生出身的温和学者，洛克决定用清澈的常识与经验扫帚把两套神话一并清理出门。',
      analogyTitle: '一张等待生活落笔的全新白纸',
      analogy:
        '一个从没见过红色或尝过蜂蜜的人，无论多聪明，单靠坐在屋里逻辑推理一万年，也推不出“甜”是什么滋味。洛克认为婴儿出生时的心灵就是一块干净的[[tabula-rasa|白板]]（tabula rasa），唯有外部**感觉**与内部**反省**这两支笔，才能在上面书写一切观念与知识。',
      coreClaims: [
        '驳斥“天赋观念”：心灵初生如[[tabula-rasa|白板]]，一切知识源自经验（感觉 + 反省）。',
        '区分**第一性质**（物体自身的形状、大小、运动）与**第二性质**（物体在人心中引起的红、甜、冷、暖）。',
        '记忆的连续性构成**人格同一性**——如果明天你拥有了王子全部的记忆，那你就是那位王子！',
        '政治上主张生命、自由与财产是先于国家的天赋权利；政府失职时人民有权撤换（[[social-contract|社会契约]]）。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '为现代科学打地基：第一性质 vs. 第二性质',
          content: [
            '洛克把牛顿物理学的视野翻译进了认识论：一颗苹果的“质量与几何形状”（第一性质）实实在在属于苹果本身；但它的“鲜红与酸甜”（第二性质），其实是苹果微粒刺激我们感官神经后**在意识中生成的体验**。',
            '这虽然极好地解释了科学观察与主观感觉的差异，但也悄悄打开了潘多拉魔盒——贝克莱与休谟很快顺着这条缝隙追问：“你怎么确定那些第一性质不是同样只存在于心灵里呢？”',
          ],
        },
        {
          title: '有限政府、劳动产权与宽容精神',
          content: [
            '不同于霍布斯恐惧混乱而鼓吹绝对主权，洛克认为[[state-of-nature|自然状态]]中的人类依然受理性与自然法约束。政府更像是市民共同聘请的**受托管家**，负责公正裁判与保护权利，且须实行立法与执行分权。',
            '他的《政府论》与《论宗教宽容》几乎逐字塑造了《美国独立宣言》与现代民主宪政原则。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '如果“一切都在经验中”，那心灵处理经验的能力从哪来？',
          objection: '莱布尼茨巧妙反驳道：“理智中没有什么是先前不在感觉中的——**除却理智本身！**”大理石不是一张什么都能随便画的平滑白板，它天生带着纹理。',
          reply: '这恰好为康德的综合埋下伏笔：经验提供原料，但先天认知结构（时空与范畴）塑造了经验的形式。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'loc-q1',
          chinese: '我们可以假定心灵如同一张白纸，上面没有任何记号与观念；那么它从何获得这些观念呢？我用一个词回答：经验。',
          original: 'Let us then suppose the mind to be, as we say, white paper, void of all characters... To this I answer, in one word, from EXPERIENCE.',
          originalLang: '英语',
          source: '《人类理解论》第 2 卷第 1 章（1689）',
          commentary: '现代经验主义的经典宣言，也深刻点燃了教育平等与后天成长信念。',
        },
        {
          id: 'loc-q2',
          chinese: '哪里没有法律，哪里就没有自由。',
          original: 'Wherever law ends, tyranny begins. / Where there is no law, there is no freedom.',
          originalLang: '英语',
          source: '《政府论》下篇第 57 节（1689）',
          commentary: '真正的自由不是丛林里随心所欲，而是在公正透明的法律保护下免受他人任意暴力。',
        },
      ],
      works: [
        {
          title: '《人类理解论》',
          originalTitle: 'An Essay Concerning Human Understanding',
          year: '1689',
          description: '划定人类知识来源与边界的巨著，塑造了整个 18 世纪启蒙认识论。',
        },
        {
          title: '《政府论》（下篇）',
          originalTitle: 'Second Treatise of Government',
          year: '1689',
          description: '自由宪政、自然权利与有限政府的奠基之作。',
        },
      ],
      furtherReading: '推荐将洛克《政府论》下篇与霍布斯《利维坦》对比，看清两套现代政治基因的分岔口。',
    },
    argumentGraph: {
      title: '洛克的经验白板与有限政府双线论证',
      subtitle: '以经验检验知识边界，以契约约束政治权力',
      nodes: [
        {
          id: 'lk-p1',
          kind: 'premise',
          label: '不存在普遍同意的天赋观念',
          summary: '儿童、异文化者并不天生共享相同的公理或神学信条。',
          detail: '若观念真是天赋的，理应人人皆知且无须后天学习。',
        },
        {
          id: 'lk-p2',
          kind: 'premise',
          label: '自然状态下人具平等权利',
          summary: '每个人都拥有先于国家的生命、自由与劳动财产权。',
          detail: '国家只是受托保障这些权利且须受法治制约的中立裁判。',
        },
        {
          id: 'lk-i1',
          kind: 'inference',
          label: '经验书写知识 / 契约授权政府',
          summary: '感觉与反省拼装出简单与复杂观念；公民同意授予有限统治权。',
          detail: '知识与政治的共同底线都是“拒绝无根据的绝对权威”。',
        },
        {
          id: 'lk-c1',
          kind: 'conclusion',
          label: '经验认识论与自由宪政',
          summary: '承认认知有限性，倡导宽容、分权与人民反抗暴政之权。',
          detail: '成为启蒙运动与现代民主制度的直接思想引擎。',
        },
        {
          id: 'lk-o1',
          kind: 'objection',
          label: '反驳：表象与外物如何衔接？',
          summary: '贝克莱指出若我们只能接触观念，便无法证明“背后物质基底”的存在。',
          detail: '康德与莱布尼茨则强调先天认知结构不可缺席。',
        },
      ],
      edges: [
        { from: 'lk-p1', to: 'lk-i1', relation: 'supports' },
        { from: 'lk-p2', to: 'lk-i1', relation: 'supports' },
        { from: 'lk-i1', to: 'lk-c1', relation: 'derives' },
        { from: 'lk-o1', to: 'lk-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'bacon', note: '承袭实验观察与反独断教条的英国经验主义方法。' },
        { id: 'hobbes', note: '沿用社会契约框架，但推翻绝对主权结论。' },
        { id: 'descartes', note: '激烈回应唯理论天赋观念说，迫使哲学直面经验起源。' },
      ],
      influenced: [
        { id: 'berkeley', note: '顺着洛克第一/第二性质划分推导出彻底的“非物质主义”。' },
        { id: 'hume', note: '把洛克经验检验标准挥到极致，引发因果与归纳大震荡。' },
        { id: 'rousseau', note: '深化人民主权与平等思想，开启激进启蒙传统。' },
      ],
    },
    relatedExperiments: ['ship-of-theseus'],
    keyTermIds: ['tabula-rasa', 'empiricism', 'state-of-nature', 'social-contract'],
  },
  {
    id: 'berkeley',
    name: '乔治·贝克莱',
    foreignName: 'George Berkeley',
    years: '1685 – 1753',
    origin: '爱尔兰 · 基尔肯尼 / 都柏林',
    eraId: 'early-modern',
    school: '英国经验论（非物质主义）',
    themes: ['ontology', 'epistemology', 'mind-language'],
    oneLineQuestion: '你声称苹果的背后藏着一块谁也看不见、摸不着的“纯物质”，这难道不是在胡编吗？',
    tagline: '存在即被感知：最常被误解、逻辑却锋利无比的经验主义斗士',
    tags: ['存在即被感知', '非物质主义', '观念论'],
    layer1: {
      anxiety:
        '贝克莱是一位思维极度敏锐的年轻主教。他读完洛克后大吃一惊：洛克承认我们直接感受到的只有脑中的“观念”（颜色、味道、硬度），却又硬说外面藏着一个“看不见摸不着、撑起一切性质的神秘物质实体”。贝克莱觉得这既不符合经验原则，又会把人们引向冰冷的无神论！',
      analogyTitle: '没有味道、没有大小、没有颜色的“苹果”是什么？',
      analogy:
        '试着闭眼想象一颗“苹果”，但把它的红色、圆形状、清香味、甜汁水和硬邦邦的触感**全部剥掉**——请问剩下什么？什么都不剩！因此“事物”本身就是一系列感知观念的集合，而不是藏在背后的神秘石墩。这就是[[esse-est-percipi|存在即被感知]]。',
      coreClaims: [
        '对于一切可感事物而言，[[esse-est-percipi|存在即被感知]]（Esse est percipi）。',
        '驳斥洛克第一/第二性质二分：形状和大小同样离不开观察者的视角与感知。',
        '世上并不存在脱离意识的“无感物质实体”；只有感知的心灵与被感知的观念。',
        '那我离开房间后，桌子为什么没消失？因为还有一位永恒清醒、无所不察的心灵——上帝——持续感知着它！',
      ],
    },
    layer2: {
      sections: [
        {
          title: '别嘲笑！贝克莱其实是在捍卫“常识”',
          content: [
            '提起贝克莱，很多人会笑：“他是不是说闭眼墙就会倒？”——大错特错！贝克莱反而坚称自己是最捍卫常识的人：桌子是真实的、面包能填饱肚子、火依然会烫伤人。他否认的不是苹果的真实感，而是哲学家凭空发明的“不可感知的物质底层”。',
            '著名文豪约翰逊博士曾愤愤地一脚踢向石头说：“我就这样驳倒他！”但这恰恰没击中要害——因为“脚踢的痛感与阻力”本身正是一组鲜活强烈的**感知观念**！',
          ],
        },
        {
          title: '从经验论通向现代物理学与虚拟世界假说',
          content: [
            '贝克莱对牛顿绝对空间与“抽象概念”的犀利批判，两百年后启发了马赫与爱因斯坦；而在信息时代，“物质底层也许只是呈现给意识的信息渲染”这一思想，与模拟假说、认知科学中的“界面理论”竟产生了奇特共鸣。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '用“上帝一直盯着桌子”来救场，是不是太取巧了？',
          objection: '大卫·休谟赞叹贝克莱摧毁物质实体的论证“无可反驳，却也毫不令人信服”；后世更批评他在关键处请出上帝当“终极监控摄像头”，其实违背了自己严格的经验主义标准。',
          reply: '贝克莱辩护称感知规律的高度稳定与不随人意转移（你无法靠闭眼让火车停下），正是强于人类心智的无限心灵在持续作用的铁证。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'ber-q1',
          chinese: '它们的存在就是被感知；除了被能感知的心灵所感知之外，它们不可能有任何存在。',
          original: 'Their esse is percipi, nor is it possible they should have any existence, out of the minds or thinking things which perceive them.',
          originalLang: '英语 / 拉丁语',
          source: '《人类知识原理》第 3 节（1710）',
          commentary: '哲学史上最著名也最具挑战性的断言，强迫每一位唯物主义者正面回答“我们如何绕过感知去验证感知之外的世界”。',
        },
      ],
      works: [
        {
          title: '《人类知识原理》',
          originalTitle: 'A Treatise Concerning the Principles of Human Knowledge',
          year: '1710',
          description: '年仅 25 岁写就的惊世奇书，文笔优雅晶莹，逻辑锋利如刃。',
        },
      ],
      furtherReading: '推荐读《海拉斯与菲洛努斯三篇对话录》，贝克莱以生动辩论形式把所有常识误解一一拆解。',
    },
    argumentGraph: {
      title: '贝克莱“非物质主义”核心论证链',
      subtitle: '以最彻底的经验标准剔除不可感知的物质实体',
      nodes: [
        {
          id: 'be-p1',
          kind: 'premise',
          label: '直接认识的对象唯有观念',
          summary: '颜色、形状、软硬与气味全都是呈现在意识中的感知经验。',
          detail: '沿用洛克的认识起点，却拒绝跳出感知之外做臆测。',
        },
        {
          id: 'be-p2',
          kind: 'premise',
          label: '性质不可与感知剥离',
          summary: '第一性质（大小、运动）随视角而变，与第二性质一样依赖观察者。',
          detail: '我们无法想象一个不被任何眼睛或手感知的“纯物体”。',
        },
        {
          id: 'be-i1',
          kind: 'inference',
          label: '物质实体概念空洞矛盾',
          summary: '若物质既无感又不可感知，说“我感知到它背后有物质”便无任何经验依据。',
          detail: '挥舞奥卡姆式简约刀法砍去洛克留下的神秘底座。',
        },
        {
          id: 'be-c1',
          kind: 'conclusion',
          label: '存在即被感知',
          summary: '唯有心灵与观念真实存在，物理规律即上帝维持的稳定感知秩序。',
          detail: '把经验主义推至令常识颤抖却难以反驳的高度。',
        },
        {
          id: 'be-o1',
          kind: 'objection',
          label: '反驳：因果独立性与休谟质疑',
          summary: '若严守经验原则，“精神实体（灵魂与上帝）”同样无法被直接感知。',
          detail: '休谟紧接着挥剑，连“心灵实体”与“因果必然性”也一并瓦解！',
        },
      ],
      edges: [
        { from: 'be-p1', to: 'be-i1', relation: 'supports' },
        { from: 'be-p2', to: 'be-i1', relation: 'supports' },
        { from: 'be-i1', to: 'be-c1', relation: 'derives' },
        { from: 'be-o1', to: 'be-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'locke', note: '从洛克的观念理论起步，却反戈一击彻底铲除物质实体。' },
        { id: 'ockham', note: '继承唯名论对“抽象概念”与多余实体的警惕。' },
      ],
      influenced: [
        { id: 'hume', note: '休谟接过这把剃刀，进一步消解了心灵实体与因果必然性。' },
        { id: 'kant', note: '康德急切区分自己的先验唯心论与贝克莱的“独断观念论”。' },
      ],
    },
    relatedExperiments: ['brain-in-a-vat'],
    keyTermIds: ['esse-est-percipi', 'nominalism', 'empiricism'],
  },
  {
    id: 'hume',
    name: '大卫·休谟',
    foreignName: 'David Hume',
    years: '1711 – 1776',
    origin: '苏格兰 · 爱丁堡',
    eraId: 'early-modern',
    school: '英国经验论巅峰（温和怀疑论）',
    themes: ['epistemology', 'ethics', 'ontology'],
    oneLineQuestion: '白球撞上黑球，黑球滚动了——你真的“看见”了什么叫因果必然力吗，还是只看见先后发生？',
    tagline: '惊醒康德的苏格兰巨人：剖开因果、归纳与“是—应当”鸿沟',
    tags: ['因果剖析', '归纳问题', '是应当鸿沟'],
    flagshipDiagramId: 'hume-causation',
    flagshipDiagramTitle: '台球碰撞与因果习惯剖析：恒常联结 vs. 必然力投射',
    layer1: {
      anxiety:
        '牛顿力学让全欧洲陷入理性狂欢，人人都以为人类已经彻底抓住了宇宙铁律。年轻的休谟却冷静地把英国经验论推到尽头，投下了一枚至今仍震动科学界与哲学界的核弹：**我们引以为傲的科学因果律、明天太阳还会升起的信心，甚至“我有一个统一灵魂”，在纯逻辑与纯经验里竟然全都找不到担保！**',
      analogyTitle: '台球桌上的三次画面与脑子里的“习惯配音”',
      analogy:
        '慢动作回放 A 球撞击 B 球：你的眼睛到底拍到了什么？1. A 球滚动（时间在前）；2. 两球接触（空间相邻）；3. B 球开始动（时间在后）。你反复看了几千次，依然**从未见过什么叫“必然推动力”的透明线条**。真正把这两帧画面黏成“因果必然”的胶水，不是外部物理铁律，而是你大脑里的**习惯联想**！',
      coreClaims: [
        '休谟之叉：人类知识只分“观念关系”（数学逻辑，必然为真）与“实际事情”（经验事实，反面皆可能）。',
        '因果律只是感官见到的[[constant-conjunction|恒常联结]]加上心灵习惯的期望投射。',
        '[[induction-problem|归纳问题]]：过去太阳每天升起，绝不能在逻辑上担保明天必然如此。',
        '[[is-ought|是—应当鸿沟]]：无法从事实描述直接推出道德指令；“理性是且应当只是激情的奴隶”。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '归纳危机：为什么科学永远带有脆弱的赌注？',
          content: [
            '我们之所以相信明早面包还能充饥、水依然会结冰，是因为预设了“自然界齐一律”（未来会像过去一样运行）。休谟致命追问：你凭什么证明未来像过去？靠逻辑吗？不行，完全可以想象明天物理规律突然反转而无矛盾；靠经验吗？“因为过去未来总像过去”——这正是拿待证结论当论据的循环论证！',
            '后来罗素编出著名的“火鸡故事”：火鸡每天上午九点准时被主人喂食，它自信地归纳出“九点=食物”，直到感恩节那天上午九点被割断了喉咙。',
          ],
        },
        {
          title: '怀疑归怀疑，走出书房依然要打台球吃饭',
          content: [
            '休谟绝不是阴郁自闭的悲观狂。恰恰相反，他性格极其温和开朗，被誉为“好人大卫”。他笑着说：幸好大自然为我们安装了强大的“习惯与情感”本能——尽管哲学推理无法证明因果，但我一走出书房，跟朋友吃饭打双陆棋时，自然的本能就会把我稳稳托住。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '如果因果只是习惯，科学定律和迷信占卜有什么区别？',
          objection: '这是休谟留给整个现代文明最痛的伤口：如果必然性全在人脑习惯里，牛顿力学似乎摇摇欲坠。',
          reply: '这一击直接把伊曼努尔·康德从“独断论的迷梦”中惊醒，催生了《纯粹理性批判》；20 世纪波普尔则干脆放弃“归纳证实”，改用“可证伪性”重写了科学逻辑。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'hum-q1',
          chinese: '理性是，而且应当只是激情的奴隶，除了服务和服从激情之外，绝不能宣称任何其他职务。',
          original: 'Reason is, and ought only to be the slave of the passions.',
          originalLang: '英语',
          source: '《人性论》第 2 卷第 3 部第 3 节（1739）',
          commentary: '道德与行动的动力源自同情、厌恶与渴望等情感，而非冷冰冰的纯数学算计——理性负责筹划手段，情感决定我们在乎什么。',
        },
        {
          id: 'hum-q2',
          chinese: '习惯是人生的伟大指南。',
          original: 'Custom, then, is the great guide of human life.',
          originalLang: '英语',
          source: '《人类理智研究》第 5 节（1748）',
          commentary: '理性怀疑揭开知识根基的虚空，而人类实际靠经验惯性与常识信任在世界中稳步前行。',
        },
      ],
      works: [
        {
          title: '《人性论》',
          originalTitle: 'A Treatise of Human Nature',
          year: '1739 – 1740',
          description: '休谟二十几岁写就的雄心巨著，虽然当时自嘲“从印刷机里生出来就是死胎”，后世却公认为英语哲学最高峰。',
        },
        {
          title: '《人类理智研究》',
          originalTitle: 'An Enquiry Concerning Human Understanding',
          year: '1748',
          description: '更加精炼锋利的重述版，最适合初学者直击因果与归纳难题。',
        },
      ],
      furtherReading: '读完休谟《人类理智研究》第 4–5 节，请立刻衔接本站“休谟的归纳火鸡”思想实验与康德页面！',
    },
    argumentGraph: {
      title: '休谟的因果怀疑与归纳危机剖析',
      subtitle: '以严格经验检验瓦解“必然联系”与“从过去保证未来”的迷思',
      nodes: [
        {
          id: 'hm-p1',
          kind: 'premise',
          label: '一切观念须溯源至印象',
          summary: '概念若在感官或内省经验里找不到对应印象，便缺乏实在意义。',
          detail: '比洛克更彻底地贯彻经验检验刀法（“副本原则”）。',
        },
        {
          id: 'hm-p2',
          kind: 'premise',
          label: '感官只见先后与相邻',
          summary: '台球碰撞中只呈现接触与先后运动，从未呈现“必然力量”。',
          detail: '且想象太阳明天不升起在逻辑上并无任何矛盾。',
        },
        {
          id: 'hm-i1',
          kind: 'inference',
          label: '归纳无法靠逻辑或经验自证',
          summary: '“未来似过去”既非必然真理，又无法用过去成功来循环证明。',
          detail: '同理，自我也只是念头接连闪现的“知觉束”，而非不变实体。',
        },
        {
          id: 'hm-c1',
          kind: 'conclusion',
          label: '因果必然性实为心灵习惯',
          summary: '恒常联结培养心理期待；温和怀疑论警惕一切狂热教条。',
          detail: '彻底击碎旧唯理论与旧经验论的独断安心感。',
        },
        {
          id: 'hm-o1',
          kind: 'objection',
          label: '反驳：康德先验范畴回应',
          summary: '康德指出：因果律不是从经验归纳出来的，而是使经验得以可能的先验框架。',
          detail: '正是休谟的锋芒催生了哲学史上伟大的“哥白尼式革命”。',
        },
      ],
      edges: [
        { from: 'hm-p1', to: 'hm-i1', relation: 'supports' },
        { from: 'hm-p2', to: 'hm-i1', relation: 'supports' },
        { from: 'hm-i1', to: 'hm-c1', relation: 'derives' },
        { from: 'hm-o1', to: 'hm-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'locke', note: '继承经验主义起点，将观念检验推向极致。' },
        { id: 'berkeley', note: '接过砍倒物质实体的锋刃，再砍向精神实体与因果必然。' },
        { id: 'pyrrho', note: '以温和务实的态度复活了古代怀疑论的批判精神。' },
      ],
      influenced: [
        { id: 'kant', note: '康德亲言：“正是大卫·休谟的提醒，第一次打断了我多年的独断论迷梦。”' },
        { id: 'mill', note: '情感与同情心分析深刻塑造了功利主义道德观。' },
        { id: 'popper', note: '为绕开休谟归纳死结而确立“可证伪性”作为科学分界标准。' },
      ],
    },
    relatedExperiments: ['humes-turkey'],
    keyTermIds: ['constant-conjunction', 'induction-problem', 'is-ought', 'empiricism'],
  },
];

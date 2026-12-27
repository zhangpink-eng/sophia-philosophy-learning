import type { Philosopher } from '../../types/philosophy';

export const TWENTIETH_CONTEMPORARY_PHILOSOPHERS: Philosopher[] = [
  {
    id: 'husserl',
    name: '埃德蒙德·胡塞尔',
    foreignName: 'Edmund Husserl',
    years: '1859 – 1938',
    origin: '摩拉维亚 / 哥廷根 / 弗赖堡',
    eraId: 'twentieth-contemporary',
    school: '现象学奠基人',
    themes: ['epistemology', 'mind-language', 'ontology'],
    oneLineQuestion: '如果不急着套用物理学公式，只忠实描述一件东西如何在我的意识里显现，会看到什么？',
    tagline: '回到事物本身：意向性、悬置括号与被科学遗忘的生活世界',
    tags: ['现象学', '意向性', '生活世界'],
    layer1: {
      anxiety:
        '胡塞尔本是数学博士，却深深担忧现代科学越来越像一台失去方向的精密机器：物理学家忙着算方程，心理学家忙着把意识拆成脑神经刺激，却再也没人诚实追问——**“我们人类第一人称直接体验到的意义、时间、空间与爱，本身究竟是什么结构？”**',
      analogyTitle: '把你的预设“装进括号”，重新像婴儿一样睁眼看世界',
      analogy:
        '当你看着窗外一棵苹果树时，你通常会立刻自动脑补：“它由碳原子构成、植物学分类是蔷薇科、现在属于物业财产……”胡塞尔说：停下来！先给所有这些科学和常识预设**“加个括号”搁置一旁**（[[epoche|悬置判断]]），然后纯粹专注地观察这棵树、这片绿叶、这阵阳光是如何**鲜活地向你意识呈现**的。',
      coreClaims: [
        '现象学口号：“回到事物本身！”——忠实回到纯粹体验的直接显现。',
        '[[intentionality|意向性]]：意识从来不是封闭的空盒子，永远是“关于某物的意识”。',
        '[[epoche|悬置判断]]（现象学还原）：给“外部世界客观存在”等自然态度预设加括号，严密描述意识构造。',
        '晚年警示：现代科学抽离了人类原初的意义土壤——[[lifeworld|生活世界]]（Lebenswelt）。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '打破笛卡尔的“脑内小剧场”诅咒',
          content: [
            '从笛卡尔到洛克，近代哲学一直把人的心灵画成一个黑匣子，里面装着各种“观念复印件”，外面才是真实大树。胡塞尔用[[intentionality|意向性]]一拳打碎了这个盒子：**你看到的就是那棵在阳光里摇曳的树本身**，意识的本质就是向外奔涌、指向对象并赋予意义！',
          ],
        },
        {
          title: '现象学：20 世纪欧陆哲学的共同母体',
          content: [
            '没有胡塞尔精密严谨的现象学训练，就不会有海德格尔的《存在与时间》、萨特的存在主义、梅洛-庞蒂的身体哲学、莱维纳斯的他者伦理，乃至当代的认知现象学与用户体验研究。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '学生海德格尔的反戈：“人不是漂浮在空中的纯意识！”',
          objection: '海德格尔指出：老师依然把人当成一个“坐在桌前静静凝视苹果树的纯认知主体”，忘了人首先是在忙忙碌碌、忧心忡忡的日常行动里“在世存在”的。',
          reply: '胡塞尔晚年提出[[lifeworld|生活世界]]概念，某种程度上已温和吸纳了对前理论日常实践的深切关照。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'hus-q1',
          chinese: '我们要回到事物本身！',
          original: 'Wir wollen auf die „Sachen selbst“ zurückgehen.',
          originalLang: '德语',
          source: '《逻辑研究》第 2 卷导言（1901）',
          commentary: '成为整个 20 世纪现象学运动的冲锋号角：摆脱陈旧术语堆砌，重新凝视鲜活的体验。',
        },
        {
          id: 'hus-q2',
          chinese: '一切意识都是关于某物的意识。',
          original: 'Jedes Bewußtsein ist Bewußtsein von etwas.',
          originalLang: '德语',
          source: '《纯粹现象学和现象学哲学的观念》（1913）',
          commentary: '精准定义意向性结构，一举终结主客体隔绝的传统意识盒子隐喻。',
        },
      ],
      works: [
        {
          title: '《欧洲科学的危机与超越论的现象学》',
          originalTitle: 'The Crisis of European Sciences',
          year: '1936',
          description: '晚年深沉动人之作，剖析现代技术理性遗忘人类意义之根的深刻危机。',
        },
      ],
      furtherReading: '入门建议先读丹·扎哈维《胡塞尔现象学》，清晰平实而不失学术深度。',
    },
    argumentGraph: {
      title: '胡塞尔“意向性与现象学还原”方法论架构',
      subtitle: '以严格描述意识显现重筑科学之意义根基',
      nodes: [
        {
          id: 'hu-p1',
          kind: 'premise',
          label: '科学抽象遗忘生活世界',
          summary: '过度数学化与物理还原无法解释第一人称主观意义体验。',
          detail: '科学自身恰恰建立在人类日常感知与共同体理解的土壤之上。',
        },
        {
          id: 'hu-p2',
          kind: 'premise',
          label: '意识具有内在意向性',
          summary: '每次知觉、想象、回忆与爱恨都天然指向某个显现对象。',
          detail: '无需退回封闭的“心灵内部照片”假设。',
        },
        {
          id: 'hu-i1',
          kind: 'inference',
          label: '施行 Epoché（加括号还原）',
          summary: '暂置朴素存在预设，纯净检视对象如何通过时间与视角被构造。',
          detail: '承袭笛卡尔怀疑精神，但只为看清现象而非否定世界。',
        },
        {
          id: 'hu-c1',
          kind: 'conclusion',
          label: '回到事物本身与生活世界',
          summary: '建立关于体验本质结构的严谨科学，守护人性意义源头。',
          detail: '成为海德格尔、萨特与整个欧陆现象学传统的发祥地。',
        },
        {
          id: 'hu-o1',
          kind: 'objection',
          label: '反驳：偏重纯意识主体',
          summary: '海德格尔与梅洛-庞蒂批评其忽视了身体、历史与工具实践的先在性。',
          detail: '推动现象学从“认识意识”转向“存在、身体与政治”。',
        },
      ],
      edges: [
        { from: 'hu-p1', to: 'hu-i1', relation: 'supports' },
        { from: 'hu-p2', to: 'hu-i1', relation: 'supports' },
        { from: 'hu-i1', to: 'hu-c1', relation: 'derives' },
        { from: 'hu-o1', to: 'hu-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'descartes', note: '借用普遍怀疑改造为现象学加括号还原。' },
        { id: 'augustine', note: '《内时间意识现象学》直接承继奥古斯丁的三重当下。' },
        { id: 'pyrrho', note: '取用古希腊“Epoché（悬置判断）”术语焕发新生。' },
      ],
      influenced: [
        { id: 'heidegger', note: '接班弗赖堡教席，将现象学转向“此在存在论”。' },
        { id: 'sartre', note: '萨特在巴黎喝杏子鸡尾酒时听闻“可以研究这杯酒的现象学”，当场激动发白！' },
      ],
    },
    keyTermIds: ['intentionality', 'epoche', 'lifeworld', 'phenomenon'],
  },
  {
    id: 'russell',
    name: '伯特兰·罗素',
    foreignName: 'Bertrand Russell',
    years: '1872 – 1970',
    origin: '英国 · 威尔士 / 剑桥',
    eraId: 'twentieth-contemporary',
    school: '分析哲学奠基人 / 逻辑原子主义',
    themes: ['mind-language', 'epistemology', 'ethics'],
    oneLineQuestion: '“当今法国国王是秃头”到底是真是假？语法表象究竟瞒着我们多少哲学陷阱？',
    tagline: '分析哲学与逻辑外科手术大师：理发师悖论、摹状词与智慧之光',
    tags: ['逻辑原子主义', '摹状词', '分析哲学'],
    layer1: {
      anxiety:
        '年轻的罗素刚逃出英国黑格尔派晦涩云雾，立刻扑向了最晶莹澄澈的数学与逻辑。他却吃惊地发现：就连算术的地基也藏着定时炸弹（著名的**罗素悖论**）！同时，日常语言充满了“当今法国国王是秃头”这种语法看似正常、其实指向空气的假陷阱，哄骗哲学家造出一堆幽灵实体。',
      analogyTitle: '给只给“不给自己刮胡子的人”刮胡子的理发师',
      analogy:
        '村里有个理发师立下铁规矩：“我**只给**那些不给自己刮胡子的人刮胡子。” 请问：理发师应不应该**给自己**刮胡子？如果他刮了，他就违反了“只给不给自己刮的人刮”；如果他不刮，他就成了不给自己刮的人，按规矩又必须给自己刮！这一简短悖论曾让数理逻辑大厦剧烈摇晃。',
      coreClaims: [
        '许多传统形而上学争吵只是**语法误导**造成的伪问题，需用现代数理逻辑进行外科解剖。',
        '[[definite-description|摹状词理论]]：“当今法国国王是秃头”应改写为“存在且仅存在一位法国国王，且他是秃头”——既然不存在，该句干脆就是**假命题**！',
        '[[logical-atomism|逻辑原子主义]]：复杂世界与语言可层层拆解为最基础的原子事实与原子命题。',
        '科学精神与怀疑态度是人类反抗狂热教条、追寻和平幸福的灯塔。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '《论指称》：分析哲学的第一枚黄金范本',
          content: [
            '在 1905 年的划时代短文《论指称》中，罗素仅用三页纸便示范了“分析哲学”如何降维打击千年难题：不需要像某些哲学家那样发明一个“虽不存在但拥有‘潜存’身份的幽灵法国国王”！只要掀开语法外衣、亮出底层**逻辑形式**，奥卡姆剃刀瞬间生效，幽灵灰飞烟灭。',
          ],
        },
        {
          title: '横跨逻辑、文学与反战和平的传奇一生',
          content: [
            '除了与怀特海合写里程碑式的《数学原理》、发掘并栽培天才学生维特根斯坦之外，罗素还是诺贝尔文学奖得主（《西方哲学史》文风机智犀利、极易阅读），90 岁高龄仍坐上伦敦街头参加核裁军静坐。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '哥德尔不完备定理与日常语言派的反击',
          objection: '1931 年年轻的哥德尔证明：任何足够强大的算术公理系统，都必然存在无法在系统内部证明或证伪的真命题，重创了“把数学彻底还原为逻辑”的宏愿；随后罗素的学生维特根斯坦更反戈认为，人工逻辑无法穷尽鲜活的日常语言！',
          reply: '尽管逻辑主义纲领未能完全如愿，但罗素铸造的分析风格、清晰度标准与现代逻辑工具，永久塑造了英美主流哲学。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'rus-q1',
          chinese: '有三种单纯而又极其强烈的激情支配着我的一生：对爱情的渴望，对知识的追求，以及对于人类苦难难以遏制的同情。',
          original: 'Three passions, simple but overwhelmingly strong, have governed my life: the longing for love, the search for knowledge, and unbearable pity for the suffering of mankind.',
          originalLang: '英语',
          source: '《罗素自传》序言（1967）',
          commentary: '这位看似冷峻严谨的逻辑大师，内心跳动着西方知识分子最滚烫的人文情怀。',
        },
        {
          id: 'rus-q2',
          chinese: '这个世界的麻烦在于，蠢人总是充满自信，而智者却总是满腹怀疑。',
          original: 'The whole problem with the world is that fools and fanatics are always so certain of themselves, and wiser people so full of doubts.',
          originalLang: '英语',
          source: '《现代世界的屈辱》（1933）',
          commentary: '精辟地道出理性的谦卑与审慎，至今仍是互联网舆论场最犀利的警示牌。',
        },
      ],
      works: [
        {
          title: '《哲学问题》',
          originalTitle: 'The Problems of Philosophy',
          year: '1912',
          description: '堪称哲学入门史上最清澈优雅的小书，从一张书桌谈起直抵外在世界、归纳法与真理。',
        },
        {
          title: '《西方哲学史》',
          originalTitle: 'A History of Western Philosophy',
          year: '1945',
          description: '风趣犀利、广受喜爱的通史巨著，助他摘得诺贝尔文学奖。',
        },
      ],
      furtherReading: '想立刻爱上分析哲学的清晰明快，首选罗素《哲学问题》前六章。',
    },
    argumentGraph: {
      title: '罗素“逻辑分析与摹状词”消解伪问题模型',
      subtitle: '以数理逻辑形式揭穿日常语法制造的形而上学幽灵',
      nodes: [
        {
          id: 'ru-p1',
          kind: 'premise',
          label: '表层语法掩盖逻辑形式',
          summary: '“当今法国国王”在语法上看似名字，实则是一组隐藏的描述断言。',
          detail: '轻信语法会导致被迫假设“不存在却有某处潜存”的荒谬对象。',
        },
        {
          id: 'ru-p2',
          kind: 'premise',
          label: '须奉行逻辑简约（奥卡姆剃刀）',
          summary: '绝不为填补语法空位而捏造幽灵实体。',
          detail: '逻辑分析应还原出最简洁清楚的原子命题结构。',
        },
        {
          id: 'ru-i1',
          kind: 'inference',
          label: '改写为存在量词合取句',
          summary: '“有一个且仅有一个 x 是法国国王，且 x 是秃头。”',
          detail: '因为前一项客观为假，整个复合命题干净利落地判为假。',
        },
        {
          id: 'ru-c1',
          kind: 'conclusion',
          label: '逻辑分析重塑哲学方法',
          summary: '将哲学确立为与科学协作的精确概念澄清工作。',
          detail: '直接开创整个 20 世纪英美分析哲学黄金时代。',
        },
        {
          id: 'ru-o1',
          kind: 'objection',
          label: '反驳：斯特劳森与后期维特根斯坦',
          summary: '日常语言并非错误百出的破旧机器，空指称语句在语境中更像是“前提失效/无真值”。',
          detail: '推动语言哲学从形式逻辑迈向鲜活的日常语用学。',
        },
      ],
      edges: [
        { from: 'ru-p1', to: 'ru-i1', relation: 'supports' },
        { from: 'ru-p2', to: 'ru-i1', relation: 'supports' },
        { from: 'ru-i1', to: 'ru-c1', relation: 'derives' },
        { from: 'ru-o1', to: 'ru-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'ockham', note: '把奥卡姆剃刀锻造成现代数理逻辑分析的标准利器。' },
        { id: 'hume', note: '继承经验主义清晰的怀疑精神与归纳难题关注。' },
        { id: 'leibniz', note: '复活莱布尼茨建立普遍逻辑语言的宏伟梦想。' },
      ],
      influenced: [
        { id: 'wittgenstein', note: '亲手发掘这位天才学生，共同孕育《逻辑哲学论》。' },
        { id: 'popper', note: '分析清晰度与反独断科学态度深远影响波普尔科学哲学。' },
      ],
    },
    relatedExperiments: ['humes-turkey'],
    keyTermIds: ['definite-description', 'logical-atomism', 'paradox', 'occams-razor'],
  },
  {
    id: 'wittgenstein',
    name: '路德维希·维特根斯坦',
    foreignName: 'Ludwig Wittgenstein',
    years: '1889 – 1951',
    origin: '奥地利 · 维也纳 / 剑桥',
    eraId: 'twentieth-contemporary',
    school: '分析哲学 / 语言哲学双高峰',
    themes: ['mind-language', 'epistemology', 'ontology'],
    oneLineQuestion: '哲学难题是真的无解，还是我们只是掉进了自己语言设下的蜘蛛网里？',
    tagline: '一人开创两个哲学时代的传奇：前期图像论 vs. 后期语言游戏',
    tags: ['图像论', '语言游戏', '不可言说'],
    flagshipDiagramId: 'wittgenstein-language',
    flagshipDiagramTitle: '维特根斯坦双峰转向：前期“图像论” vs. 后期“语言游戏”',
    layer1: {
      anxiety:
        '这位放弃巨额钢铁遗产、去乡下当小学教师的天才怪杰，一生只执着于一个问题：**语言究竟是如何拥有意义的？** 更传奇的是，他年轻时在前线战壕里写下《逻辑哲学论》，自以为“终结了全部哲学问题”；十年后却亲手推翻自己，写下《哲学研究》，再次颠覆了整个世界！',
      analogyTitle: '地图（前期） vs. 装满不同工具的木匠工具箱（后期）',
      analogy:
        '前期他觉得语言像一张精密的**地图**：地图上的红点连线一一对应真实世界的山川河流（[[picture-theory|图像论]]）。后期他却拍案大笑——语言哪是单一地图啊！它分明像一个**工具箱**：里面有锤子、钳子、胶水、卷尺；同一个词（比如“砖！”），在建筑工地是命令，在字典里是名词，在笑话里是包袱。**不要问它的本质，看它怎么被使用！（[[language-game|语言游戏]]）**',
      coreClaims: [
        '前期（《逻辑哲学论》）：世界是事实的总和，命题是事实的逻辑图像（[[picture-theory|图像论]]）。',
        '“对于不可说的东西，我们必须保持沉默”——伦理、美学与生命意义位于逻辑边界之外，只能“显示”。',
        '后期（《哲学研究》）：彻底告别单一本质主义，提出[[language-game|语言游戏]]与“家族相似性”。',
        '“哲学就是对抗语言对我们理智施展的迷惑”——目标不是建新理论，而是“给苍蝇指出飞出捕蝇瓶的路”！',
      ],
    },
    layer2: {
      sections: [
        {
          title: '前期：画下思想与语言的绝对边界',
          content: [
            '《逻辑哲学论》编号如水晶台阶（1、1.1、2…直到 7），气势凌厉：凡能被清楚说出的，都是可检验的科学经验命题；至于人生为何有意义、什么是最高善，试图用逻辑命题硬说只会沦为无意义的胡话。书末他写下著名的“梯子比喻”：读懂我的命题的人最终会扔掉这些梯子，然后看清世界。',
          ],
        },
        {
          title: '后期：“私人语言不可能”与意义即使用',
          content: [
            '后期维特根斯坦彻底抛弃了“每个词都必须指向脑海里私密图像”的古老迷信。他问：试想你在日记里每次感到某种奇特疼痛就写个符号“S”，**但如果你没有任何公共规则能检验“今天的 S 是不是昨天的 S”，那“记住对了”和“我觉得对了”就没法区分！** 因此语言本质上是一种扎根于人类共同体“生活形式”的公共规则活动。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '如果哲学只是治病的语言疗法，那哲学还有积极真理可言吗？',
          objection: '传统形而上学家与部分当代科学家批评后期维特根斯坦太过“消极”：似乎只要澄清词句，伦理、政治与宇宙起源的大问题就全部自动消失了。',
          reply: '维特根斯坦并非否认生活之重，恰恰相反，他认为**正因为生命、爱与道德如此宝贵，才不该被粗劣的假理论糟蹋。** 他在剑桥的震撼影响至今仍在 AI（“词语嵌入与语境即意义”）与心灵哲学里剧烈回响。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'wit-q1',
          chinese: '我的语言的界限，意味着我的世界的界限。',
          original: 'Die Grenzen meiner Sprache bedeuten die Grenzen meiner Welt.',
          originalLang: '德语',
          source: '《逻辑哲学论》5.6（1921）',
          commentary: '我们所能清晰思想与经验的世界，与我们所掌握的语言结构紧密重合。',
        },
        {
          id: 'wit-q2',
          chinese: '对于不可说的东西，我们必须保持沉默。',
          original: 'Wovon man nicht sprechen kann, darüber muss man schweigen.',
          originalLang: '德语',
          source: '《逻辑哲学论》第 7 条（全书终句）',
          commentary: '既划定了科学理性的严谨地盘，也为神秘的审美与生命体验留出了庄严敬畏的空间。',
        },
        {
          id: 'wit-q3',
          chinese: '你在哲学里的目标是什么？——给苍蝇指出飞出捕蝇瓶的出路。',
          original: 'Was ist dein Ziel in der Philosophie? — Der Fliege den Ausweg aus dem Fliegenglas zeigen.',
          originalLang: '德语',
          source: '《哲学研究》第 309 节（1953）',
          commentary: '最传神的哲学自况：很多令我们抓狂的哲学绝望，其实只是被语言语法死结困住了。',
        },
      ],
      works: [
        {
          title: '《逻辑哲学论》',
          originalTitle: 'Tractatus Logico-Philosophicus',
          year: '1921',
          description: '前期分析哲学的巅峰奇书，篇幅不足百页却句句震耳欲聋。',
        },
        {
          title: '《哲学研究》',
          originalTitle: 'Philosophical Investigations',
          year: '1953（遗著出版）',
          description: '后期日常语言哲学圣经，以对话碎片推翻了自己年轻时的图像论。',
        },
      ],
      furtherReading: '推荐读瑞·蒙克《维特根斯坦传：天才之为责任》，其人生本身比任何小说都惊心动魄。',
    },
    argumentGraph: {
      title: '维特根斯坦“从图像论到语言游戏”的自我突破',
      subtitle: '唯一两次彻底改写 20 世纪语言哲学范式的双峰轨迹',
      nodes: [
        {
          id: 'wi-p1',
          kind: 'premise',
          label: '前期：逻辑同构映射世界',
          summary: '有意义的命题必须像建筑模型一样与原子事实共享逻辑结构。',
          detail: '超越经验事实的伦理与宗教只能“显示”而不能“说出”。',
        },
        {
          id: 'wi-p2',
          kind: 'premise',
          label: '后期：词义并非单一指物',
          summary: '“游戏”没有共同单一本质，只有彼此交叠的“家族相似性”。',
          detail: '“意义”并不躲在大脑的私人图片里，而在公共规则运用之中。',
        },
        {
          id: 'wi-i1',
          kind: 'inference',
          label: '语言嵌入千百种生活形式',
          summary: '祈祷、命令、开玩笑、科学报告各有不同的“语言游戏”规则。',
          detail: '私人语言不可能成立，因为规则核验离不开公共实践共同体。',
        },
        {
          id: 'wi-c1',
          kind: 'conclusion',
          label: '意义即使用 & 哲学如治疗',
          summary: '解除把日常词语误当作神秘形而上学实体的幻觉，指引苍蝇飞出捕蝇瓶。',
          detail: '与当代自然语言处理“分布式词义”理念奇妙共振。',
        },
        {
          id: 'wi-o1',
          kind: 'objection',
          label: '反驳：取消哲学建构任务',
          summary: '罗素对后期转向大失所望，认为过度纠缠日常语言抛弃了探索宇宙真理的雄心。',
          detail: '两派之争成为战后分析哲学最精彩的张力之一。',
        },
      ],
      edges: [
        { from: 'wi-p1', to: 'wi-i1', relation: 'supports' },
        { from: 'wi-p2', to: 'wi-i1', relation: 'supports' },
        { from: 'wi-i1', to: 'wi-c1', relation: 'derives' },
        { from: 'wi-o1', to: 'wi-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'russell', note: '从罗素数理逻辑起步，随后将其推向极致并最终自我超越。' },
        { id: 'schopenhauer', note: '前期神秘伦理观与意志边界深刻汲取了叔本华灵感。' },
        { id: 'kierkegaard', note: '对生活严肃性与语言界限的敬畏遥承克尔凯郭尔。' },
      ],
      influenced: [
        { id: 'popper', note: '两人曾在剑桥著名的“拨火棍事件”中激辩哲学究竟有无真问题。' },
        { id: 'rawls', note: '后期规则实践与语言共同体分析滋养了战后英美多元哲学。' },
      ],
    },
    relatedExperiments: ['chinese-room'],
    keyTermIds: ['picture-theory', 'language-game', 'logical-atomism'],
  },
  {
    id: 'heidegger',
    name: '马丁·海德格尔',
    foreignName: 'Martin Heidegger',
    years: '1889 – 1976',
    origin: '德国 · 梅斯基希 / 弗赖堡',
    eraId: 'twentieth-contemporary',
    school: '存在哲学 / 现象学本体论',
    themes: ['ontology', 'mind-language', 'ethics'],
    oneLineQuestion: '为什么两千年来人人都在研究“有什么东西”，却忘了问最令人惊骇的问题——“存在”本身意味着什么？',
    tagline: '沉思存在与时间的隐士：上手的铁锤、常人沉沦与向死而在',
    tags: ['此在', '上手状态', '向死而在'],
    flagshipDiagramId: 'heidegger-dasein',
    flagshipDiagramTitle: '海德格尔此在（Dasein）在世结构：上手的铁锤与损坏时刻',
    layer1: {
      anxiety:
        '这位长居黑森林木屋的哲学家指出：自柏拉图以来，西方哲学犯了一个弥天大错——**遗忘了“存在（Sein）”本身！** 它总是把人与世界当成两块冷冰冰摆在实验室里的物体（主体看客体），完全忽略了我们最真实的生存状态：我们早已沉浸在忙忙碌碌、操心未来、终将面对死亡的生活之网里。',
      analogyTitle: '木匠挥舞铁锤的那一刻 vs. 锤柄突然断掉的瞬间',
      analogy:
        '木匠顺手钉钉子时，他根本不会在脑海里分析“这是一把重 500 克的金属木质物体”——铁锤和他的手臂融为一体，悄悄隐身了（[[ready-to-hand|上手状态]]）。**只有铁锤突然断柄那一秒**，木匠才会停下来瞪着它：“哟，这玩意儿坏了！” 笛卡尔以为冷冰冰的“凝视物体”是起点，海德格尔说恰恰相反：**投入使用才是起点！**',
      coreClaims: [
        '用[[dasein|此在]]（Dasein）专指人：人是唯一会为自己的存在本身感到牵挂、并被“抛入”世界的存在者。',
        '批判主客二分：日常[[ready-to-hand|上手状态]]先于理论审视的“在手状态”。',
        '多数时候人沉沦于“常人（das Man）”的随大流生活（“大家都这么活，我也这么活”）。',
        '唯有在焦虑中直面**死亡的不可替代性**（向死而在），人才能从麻木常人中惊醒，夺回**本真存在**！',
      ],
    },
    layer2: {
      sections: [
        {
          title: '“被抛性”与“向死而在”：你没选出生，但你得选如何活',
          content: [
            '你没有填过申请表决定自己生在哪个世纪、哪种家庭、长成什么模样——海德格尔称这种无奈而真实的起点为**被抛（Geworfenheit）**。然而人并不是死板的石头，而是永远朝着未来可能性展开的“筹划”。',
            '当你躲避死亡、说“人总会死的，但反正不是今天”时，你正躲在“常人”的舒适茧房里。真正清醒地承认“我的死没有任何人能替我死”（向死而在），反倒能像一阵凛冽寒风吹散无聊琐碎，逼出你此刻最本真的生命决断！',
          ],
        },
        {
          title: '沉痛的历史污点与对现代技术的深邃警告',
          content: [
            '任何负责任的哲学史都必须直面海德格尔人生最黑暗的污点：1933 年他曾一度加入纳粹党并出任弗赖堡大学校长，战后亦未做出令世人信服的深刻忏悔。这成为“极深邃的思想与严重政治盲目能否共存”的永恒道德警钟。而在晚年，他对现代技术把大自然、河流乃至人类自身全部变成可供计算的“资源/存货（Bestand）”的忧虑，至今震耳欲聋。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '过度晦涩造词与政治盲区争议',
          objection: '分析哲学家卡尔纳普曾尖锐嘲讽海德格尔那句“无自身在无化着”只是语法空转的废话；政治伦理学者则严厉追问其哲学中的反现代浪漫倾向是否为其政治失误埋下伏笔。',
          reply: '尽管争议巨大，但他颠覆主客二分、重新发掘日常实践与时间性的贡献，深深塑造了萨特、伽达默尔解释学、福柯与当代 AI 具身认知科学。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'hei-q1',
          chinese: '语言是存在之家。',
          original: 'Die Sprache ist das Haus des Seins.',
          originalLang: '德语',
          source: '《关于人道主义的书信》（1947）',
          commentary: '人并不是语言的冷酷老板，而是栖居在语言所敞开的意义庇护所之中。',
        },
        {
          id: 'hei-q2',
          chinese: '死是此在最本己的、无所关联的、不可逾越的可能性。',
          original: 'Der Tod ist die eigenste, unbezügliche, unüberholbare Möglichkeit des Daseins.',
          originalLang: '德语',
          source: '《存在与时间》第 50 节（1927）',
          commentary: '正视死亡不是悲观厌世，而是从千篇一律的庸常模仿中唤回独一无二的当下。',
        },
      ],
      works: [
        {
          title: '《存在与时间》',
          originalTitle: 'Sein und Zeit',
          year: '1927',
          description: '20 世纪最震撼人心的未完成巨著，以全新词汇重写人类“在世存在”与时间性。',
        },
      ],
      furtherReading: '建议先借助导读（如迈克尔·因伍德《海德格尔》）理解“上手/在手”与“常人”概念，再读《存在与时间》选段。',
    },
    argumentGraph: {
      title: '海德格尔“此在—常人—本真性”基础本体论',
      subtitle: '从日常工具实践出发突破传统主客二分僵局',
      nodes: [
        {
          id: 'hd-p1',
          kind: 'premise',
          label: '传统哲学遗忘存在本身',
          summary: '西方思想把存在简化成供人凝视计算的“在手对象”。',
          detail: '唯有从对自身存在感到牵挂的人类“此在”出发，才能重问存在。',
        },
        {
          id: 'hd-p2',
          kind: 'premise',
          label: '实践上手先于理论凝视',
          summary: '我们早已置身意义关联的工具之网中（如木匠顺手挥锤）。',
          detail: '只在工具损坏的瞬间，冷冰冰的“对象属性”才突兀显现。',
        },
        {
          id: 'hd-i1',
          kind: 'inference',
          label: '常人沉沦遮蔽个体可能',
          summary: '为逃避自由焦虑，我们习惯随大流说“别人都这么做”。',
          detail: '直面不可替代的死亡边界（向死而在）方能震碎沉沦茧房。',
        },
        {
          id: 'hd-c1',
          kind: 'conclusion',
          label: '在时间与有限中本真存在',
          summary: '接受“被抛”，筹划未来，在语言与诗意中守护存在之敞开。',
          detail: '重塑存在主义、解释学、后现代与当代具身 AI 哲学。',
        },
        {
          id: 'hd-o1',
          kind: 'objection',
          label: '反驳：晦涩语法与政治失足',
          summary: '卡尔纳普批评其存在句型违背逻辑；1933 年纳粹任职史引发深刻伦理警惕。',
          detail: '提醒我们永远保持独立批判，不神化任何思想巨人。',
        },
      ],
      edges: [
        { from: 'hd-p1', to: 'hd-i1', relation: 'supports' },
        { from: 'hd-p2', to: 'hd-i1', relation: 'supports' },
        { from: 'hd-i1', to: 'hd-c1', relation: 'derives' },
        { from: 'hd-o1', to: 'hd-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'husserl', note: '承袭现象学“回到事物本身”，却把意识还原改造为此在在世分析。' },
        { id: 'kierkegaard', note: '深刻汲取焦虑、个体与抗拒大众平庸的生存洞见。' },
        { id: 'nietzsche', note: '晚年以尼采批判西方传统形而上学与技术虚无。' },
      ],
      influenced: [
        { id: 'sartre', note: '《存在与虚无》直接从海德格尔获得核心词汇与存在感召。' },
        { id: 'foucault', note: '福柯承认“海德格尔对我来说永远是最本质的哲学家”。' },
      ],
    },
    relatedExperiments: ['sisyphus-rock'],
    keyTermIds: ['dasein', 'ready-to-hand', 'being', 'intentionality'],
  },
  {
    id: 'sartre',
    name: '让-保罗·萨特',
    foreignName: 'Jean-Paul Sartre',
    years: '1905 – 1980',
    origin: '法国 · 巴黎',
    eraId: 'twentieth-contemporary',
    school: '无神论存在主义',
    themes: ['ethics', 'ontology', 'political'],
    oneLineQuestion: '如果既没有上帝替你设计人生蓝图，也没有宿命替你背锅，自由到底是礼物还是判决？',
    tagline: '存在先于本质：人注定自由，拒绝一切“我别无选择”的自欺',
    tags: ['存在先于本质', '自欺', '激进自由'],
    layer1: {
      anxiety:
        '战后巴黎的咖啡馆烟雾缭绕，废墟尚未清理完毕。刚刚经历纳粹占领与道德崩塌的年轻人急切想知道：旧的权威与传统全碎了，我接下来该怎么办？萨特坐在花神咖啡馆里，用极具冲击力的戏剧语言宣告：**你身上没有任何出厂说明书——你得为自己的每一次选择负百分之百的责任！**',
      analogyTitle: '一把裁纸刀 vs. 一个被扔进世界的人',
      analogy:
        '工匠制造裁纸刀之前，脑子里早画好了“它要用来拆信封”的用途蓝图——这叫**“本质先于存在”**。但人类完全反过来！根本没有什么上帝预先设计好“张三天生是胆小鬼或会计师”。你先光溜溜地来到世上（存在），然后通过你今天怎么爱、明天拒绝什么、敢不敢反抗，一刀刀把自己雕刻成什么样的人（本质）——[[existence-precedes-essence|存在先于本质]]。',
      coreClaims: [
        '核心宣言：[[existence-precedes-essence|存在先于本质]]——没有预设人性与宿命借口。',
        '“人注定是自由的”：就连喊着“我别无选择、我被环境逼的”，这本身也是一种逃避责任的[[bad-faith|自欺]]（mauvaise foi）。',
        '你每一次个人选择，都在暗中为全人类立下“人应该这样活”的样本，因此自由伴随深沉焦虑。',
        '“他人即地狱”：并不是说别人都是坏人，而是我们总忍不住把他人的目光变成审判并物化自己的牢笼。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '那个像机器人一样“完美演出”的咖啡馆服务员',
          content: [
            '萨特在《存在与虚无》中写下了哲学史上最妙的心理素描：一名咖啡馆服务员走路太轻快、躬身太精准、端盘子太像在演一场“服务员表演”。他为什么这么用力？因为他想假装**“我天生就是一个纯粹的服务员东西，而不是一个拥有自由焦虑的活人”！** 这就是[[bad-faith|自欺]]——人类拼命把自己塞进标签、职业或原生家庭里以逃避自由重负。',
          ],
        },
        {
          title: '波伏娃的伟大并肩：“女人不是天生的，而是变成的”',
          content: [
            '萨特的终身伴侣西蒙娜·德·波伏娃把“存在先于本质”推进到了现代女性主义最壮丽的篇章。在《第二性》中她证明：社会强加给女性的“温顺天性”不过是历史建构的枷锁；女性同样应当拥有自我定义与超越处境的自由主体性。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '极端自由论会不会显得太冷酷、忽视现实压迫？',
          objection: '批评者质问：对一名身患重病、一贫如洗或身陷集中营的人说“你随时拥有绝对自由”，是不是站着说话不腰疼的巴黎咖啡馆浪漫？',
          reply: '萨特晚年正视了这一点：在承认历史与经济结构制约的同时（与马克思主义对话），他仍坚称“**重要的不是历史把我们造成了什么，而是我们怎么对待历史把我们造成的那个东西。**”',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'sar-q1',
          chinese: '人是注定自由的。一旦被抛进世界，他就得为自己所做的一切负责。',
          original: 'L’homme est condamné à être libre.',
          originalLang: '法语',
          source: '《存在主义是一种人道主义》（1946）',
          commentary: '自由不是舒适的特权，而是一种你无法请假或辞职的沉重使命。',
        },
        {
          id: 'sar-q2',
          chinese: '存在先于本质。',
          original: 'L’existence précède l’essence.',
          originalLang: '法语',
          source: '《存在主义是一种人道主义》（1946）',
          commentary: '20 世纪最具穿透力的哲学口号，赋予每个人挣脱标签重新开始的勇气。',
        },
        {
          id: 'sar-q3',
          chinese: '他人即地狱。',
          original: 'L’enfer, c’est les autres.',
          originalLang: '法语',
          source: '戏剧《禁闭》（1944）',
          commentary: '并非仇视全人类，而是警示：当你把评价自己的权杖完全交给别人眼神时，你的生活便沦为地狱。',
        },
      ],
      works: [
        {
          title: '《存在主义是一种人道主义》',
          originalTitle: 'L’existentialisme est un humanisme',
          year: '1946',
          description: '通俗畅快的演讲录，一小时读懂存在主义如何反击虚无与宿命。',
        },
        {
          title: '《存在与虚无》',
          originalTitle: 'L’Être et le Néant',
          year: '1943',
          description: '剖析自在/自为、虚无、自欺与他者目光的宏大代表作。',
        },
      ],
      furtherReading: '强烈推荐搭配本站「西西弗斯的巨石」思想实验，体会萨特与加缪对自由与荒诞的精彩共振。',
    },
    argumentGraph: {
      title: '萨特“存在先于本质与拒绝自欺”推演',
      subtitle: '在无预设蓝图的世界里以清醒行动承担全部责任',
      nodes: [
        {
          id: 'sa-p1',
          kind: 'premise',
          label: '人无预设出厂本质',
          summary: '不同于工匠预先设计的裁纸刀，人类并无先天注定的人性剧本。',
          detail: '承袭尼采“上帝已死”后的无神论前提。',
        },
        {
          id: 'sa-p2',
          kind: 'premise',
          label: '拒绝选择本身也是一种选择',
          summary: '借口性格、血缘或岗位逼迫，实为逃避自由重担的“自欺”。',
          detail: '人永远在意识空隙里拥有对当下的“否定与重新投射”能力。',
        },
        {
          id: 'sa-i1',
          kind: 'inference',
          label: '行动定义自我并为人类示范',
          summary: '你的真实本质就是你迄今为止做出的一系列选择之总和。',
          detail: '每一次诚实抉择都同时承担着面对全人类的道德重量。',
        },
        {
          id: 'sa-c1',
          kind: 'conclusion',
          label: '人注定自由，唯有自我负责',
          summary: '告别借口与他者凝视的枷锁，在具体处境中主动创造价值。',
          detail: '铸就 20 世纪最具号召力的人文行动哲学。',
        },
        {
          id: 'sa-o1',
          kind: 'objection',
          label: '反驳：低估结构与身体局限',
          summary: '马克思主义与神经科学提醒：贫困、阶级与生理条件大幅收窄了现实选择空间。',
          detail: '萨特晚年由此将自由与具体历史处境更紧密地结合。',
        },
      ],
      edges: [
        { from: 'sa-p1', to: 'sa-i1', relation: 'supports' },
        { from: 'sa-p2', to: 'sa-i1', relation: 'supports' },
        { from: 'sa-i1', to: 'sa-c1', relation: 'derives' },
        { from: 'sa-o1', to: 'sa-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'kierkegaard', note: '继承自由带来的焦虑眩晕与个体决断勇气。' },
        { id: 'husserl', note: '借用现象学意向性剖析意识与他者凝视。' },
        { id: 'heidegger', note: '将“被抛”与“本真性”通俗化为席卷战后青年的自由宣言。' },
      ],
      influenced: [
        { id: 'foucault', note: '福柯通过结构与权力话语批判，猛烈挑战萨特的绝对自由主体观。' },
      ],
    },
    relatedExperiments: ['sisyphus-rock'],
    keyTermIds: ['existence-precedes-essence', 'bad-faith', 'nihilism', 'dasein'],
  },
  {
    id: 'popper',
    name: '卡尔·波普尔',
    foreignName: 'Karl Popper',
    years: '1902 – 1994',
    origin: '奥地利 · 维也纳 / 伦敦',
    eraId: 'twentieth-contemporary',
    school: '批判理性主义 / 科学哲学',
    themes: ['epistemology', 'political'],
    oneLineQuestion: '同样都举出一大堆“成功案例”，爱因斯坦相对论和占星术究竟差在哪里？',
    tagline: '科学的灵魂是敢于被推翻：可证伪性原则与开放社会宣言',
    tags: ['可证伪性', '开放社会', '批判理性'],
    layer1: {
      anxiety:
        '1919 年的维也纳街头同时流传着四套大理论：爱因斯坦广义相对论、弗洛伊德精神分析、阿德勒自卑情结和马克思主义。年轻的波普尔惊讶地发现：后三者无论发生什么事都能圆回来（男人跳河救人是升华，推人下水是压抑！）；只有爱因斯坦敢拍桌子立下军令状：“如果日全食没观测到星光偏折，我的理论立刻报废！”',
      analogyTitle: '看一千只白天鹅证明不了真理，但一只黑天鹅就能一剑封喉',
      analogy:
        '面对休谟那道著名的[[induction-problem|归纳问题]]，波普尔聪明地换了赛道：科学从来不是去堆砌“证实”，因为再多白天鹅也担保不了永远没有黑天鹅！**真正的科学理论，是敢于冒险明确说“在什么条件下就算我输”的理论。**（[[falsifiability|可证伪性]]）',
      coreClaims: [
        '科学分界标准是[[falsifiability|可证伪性]]而非“可证实性”——什么都能解释的理论其实什么也没预测。',
        '科学进步模式：问题 P1 → 大胆猜想 TT → 严酷反驳/纠错 EE → 新问题 P2。',
        '彻底的可错论：所有科学知识都是暂时未被推翻的最佳猜想，绝无终极绝对真理。',
        '政治哲学上倡导[[open-society|开放社会]]：用言论自由、民主纠错与渐进改良取代极权乌托邦暴力。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '从“证实主义”到“批判理性主义”的科学革命',
          content: [
            '波普尔把科学家的荣耀彻底改写了：最伟大的科学家不是死抱自己假说不放、到处挑顺眼证据的辩护律师，而是**主动设计最残酷实验、千方百计试图击垮自己假说的勇士！** 每一次理论被证伪，都不是失败，而是人类又排除了一个错误答案。',
          ],
        },
        {
          title: '开放社会及其敌人：为什么必须警惕“容忍的悖论”？',
          content: [
            '目睹法西斯肆虐、被迫流亡新西兰的波普尔，将“批判与纠错”直接搬进政治哲学。他严厉剖析柏拉图、黑格尔与马克思中的“封闭理想蓝图”隐患，并提出著名的**“容忍的悖论”**：如果一个社会无底线容忍那些誓要消灭言论自由与法治的人，那么最终宽容者与容忍本身都会被摧毁。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '库恩的反击：真实科学史真的“一只黑天鹅就立刻认输”吗？',
          objection: '托马斯·库恩在《科学革命的结构》中指出，现实科学家不会因为一个异常实验数据就马上扔掉心爱的范式（往往会打补丁修正测量误差）；只有当异常堆积到引发全面危机时，才会发生“范式转移”。',
          reply: '尽管库恩与拉卡托斯（“科学研究纲领”）让科学史图景更丰富细腻，但波普尔确立的“反教条、可检验、鼓励批判纠错”标准，依然是区分科学与伪科学最锋利的第一道防线。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'pop-q1',
          chinese: '只要一个科学理论还没有被反驳，我们就只能说它暂时经受住了考验，而永远不能说它已被最终证实。',
          original: 'A theory which is not refutable by any conceivable event is non-scientific.',
          originalLang: '英语',
          source: '《猜想与反驳》（1963）',
          commentary: '把谦卑与勇气完美结合：敢于说错，才是人类真正靠近真理的唯一方式。',
        },
        {
          id: 'pop-q2',
          chinese: '我们也许会犯错，而你也许是对的；通过共同努力，我们或许能够更接近真理。',
          original: 'I may be wrong and you may be right, and by an effort, we may get nearer to the truth.',
          originalLang: '英语',
          source: '《开放社会及其敌人》（1945）',
          commentary: '被波普尔称为批判理性主义与民主对话的最高黄金准则。',
        },
      ],
      works: [
        {
          title: '《科学发现的逻辑》',
          originalTitle: 'The Logic of Scientific Discovery',
          year: '1934',
          description: '20 世纪科学哲学里程碑，一举提出可证伪性原则。',
        },
        {
          title: '《开放社会及其敌人》',
          originalTitle: 'The Open Society and Its Enemies',
          year: '1945',
          description: '震撼战后自由民主思想界的历史决定论批判巨著。',
        },
      ],
      furtherReading: '推荐配合本站「休谟的归纳火鸡」思想实验，体会波普尔如何巧妙绕开归纳死局。',
    },
    argumentGraph: {
      title: '波普尔“可证伪性与开放社会”贯通逻辑',
      subtitle: '以诚实承认“可能犯错”同时重构科学与民主制度',
      nodes: [
        {
          id: 'po-p1',
          kind: 'premise',
          label: '归纳无法证实普遍定律',
          summary: '再多白天鹅实例也不能逻辑上担保“所有天鹅皆白”。',
          detail: '休谟的归纳批判是绝对成立的。',
        },
        {
          id: 'po-p2',
          kind: 'premise',
          label: '逻辑不对称：单反例可证伪',
          summary: '全称陈述虽无法证实，却只需一个明确反例即可严格推翻。',
          detail: '伪科学靠“事后什么都能圆回来”逃避检验风险。',
        },
        {
          id: 'po-i1',
          kind: 'inference',
          label: '科学与政治皆需持续纠错',
          summary: '用“猜想—反驳”替代绝对权威，用和平政权更替替代暴力革命。',
          detail: '“让错误的假说死去，而不是让提出假说的人死去。”',
        },
        {
          id: 'po-c1',
          kind: 'conclusion',
          label: '可证伪科学与开放社会',
          summary: '理性即批判态度：保留异议、严苛检验、渐进改良。',
          detail: '成为当代科学共同体与自由民主制度最清晰的哲学护城河。',
        },
        {
          id: 'po-o1',
          kind: 'objection',
          label: '反驳：迪昂-奎因论题与范式',
          summary: '库恩指出理论总以网络形式整体受测，科学家不会轻易因单一异常放弃范式。',
          detail: '催生了更加历史化与社会化的后现代科学哲学。',
        },
      ],
      edges: [
        { from: 'po-p1', to: 'po-i1', relation: 'supports' },
        { from: 'po-p2', to: 'po-i1', relation: 'supports' },
        { from: 'po-i1', to: 'po-c1', relation: 'derives' },
        { from: 'po-o1', to: 'po-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'hume', note: '彻底接受休谟归纳批判，巧妙绕道创立证伪主义。' },
        { id: 'kant', note: '欣赏康德重视人类理性主动建构假说（而非被动吸取）的洞见。' },
        { id: 'mill', note: '言论自由试错传统在开放社会中得到制度化升级。' },
      ],
      influenced: [
        { id: 'rawls', note: '理性对话与开放纠错原则深远融入战后英美政治自由主义。' },
      ],
    },
    relatedExperiments: ['humes-turkey'],
    keyTermIds: ['falsifiability', 'open-society', 'induction-problem'],
  },
  {
    id: 'foucault',
    name: '米歇尔·福柯',
    foreignName: 'Michel Foucault',
    years: '1926 – 1984',
    origin: '法国 · 普瓦捷 / 巴黎',
    eraId: 'twentieth-contemporary',
    school: '后结构主义 / 权力谱系学',
    themes: ['political', 'epistemology', 'mind-language'],
    oneLineQuestion: '是谁暗中决定了“什么算疯子、什么算正常人、什么话有资格被当成真理”？',
    tagline: '拆解看不见的牢笼：话语、规训、全景敞视监狱与生命权力',
    tags: ['规训与权力', '话语', '全景敞视'],
    layer1: {
      anxiety:
        '我们总天真地以为现代社会越来越文明开化——不再公开处决犯人，而是建起整齐的学校、医院、精神病院与现代监狱；不再靠鞭子抽人，而是靠心理测试、绩效考核与健康科普。福柯却发出令人脊背发凉的诊断：**权力并没有消失，只是学会了隐身，并钻进了你的大脑，让你自己监视自己！**',
      analogyTitle: '那座中央永远拉着窗帘的“全景敞视监狱”',
      analogy:
        '边沁设计过一种环形监狱：所有牢房呈圆环敞开，正中间伫立一座黑漆漆的高塔。囚犯永远**不知道**塔里此刻究竟有没有狱警盯着自己——但只要存在“**也许正在被看**”的可能，囚犯就会二十四小时自觉挺直腰杆、乖乖规矩！福柯说：现代社会的考勤、评分、社交媒体与“正常人标准”，就是一座看不见的[[biopower|全景敞视规训]]机器。',
      coreClaims: [
        '权力不只是压制或说“不”；现代[[biopower|生命权力 / 规训]]是生产性的——它塑造知识、规范、欲望甚至“正常人”的身份！',
        '知识与权力共生（Power/Knowledge）：没有悬浮在历史真空中的纯客观真理，每个时代都有主导的[[discourse|话语与知识型]]。',
        '通过“考古学”（剖析历史认知前提）与“谱系学”（追踪权力如何制造概念），揭示许多所谓“永恒人性”其实是历史发明。',
        '“哪里有权力，哪里就有抵抗”——个体可通过“自我关怀”在细微缝隙中重塑生活艺术。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '从《疯癫与文明》到《规训与惩罚》',
          content: [
            '福柯最拿手的绝活，是拿历史档案馆里的真实文献狠狠打脸我们的“现代进步傲慢”：中世纪曾把疯子看作带有神秘真理的流浪者，直到现代理性崛起才以“治疗”之名将所有不合拍的异类关进精神病院。同样，学校铃声、工厂流水线、医院病历与军队操练共享同一套**规训（discipline）**密码——把活生生的身体驯化成“温顺而高效的机器”。',
          ],
        },
        {
          title: '数字监控时代的惊人预言家',
          content: [
            '虽然福柯逝世于互联网爆发之前，但今天我们在讨论大数据画像、信用评分、健康手环打卡、算法推荐如何无声塑造“你应该喜欢什么”时，几乎离不开他的整套概念武器库！',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '哈贝马斯的严厉追问：“如果一切真理都是权力，你凭什么批评压迫？”',
          objection: '如果客观理性与自由正义本身都只是权力话语的伪装，那福柯又站在哪块干净的土地上指责规训社会“不好”呢？岂不是陷入自我瓦解的相对主义？',
          reply: '福柯并非要证明“一切社会一样坏”，而是指出**“并不是说一切都是坏的，而是说一切都是危险的！”** 保持永不松懈的警觉与局部抵抗，正是自由人唯一清醒的姿态。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'fou-q1',
          chinese: '权力无处不在，并不是因为它包揽一切，而是因为它来自四面八方。',
          original: 'Le pouvoir est partout ; ce n’est pas qu’il englobe tout, c’est qu’il vient de partout.',
          originalLang: '法语',
          source: '《性经验史》第一卷（1976）',
          commentary: '打破“权力只住在总统府与警察局”的旧观念，看见职场、家庭、课堂与语言里的微权力网络。',
        },
        {
          id: 'fou-q2',
          chinese: '哪里有权力，哪里就有抵抗。',
          original: 'Là où il y a pouvoir, il y a résistance.',
          originalLang: '法语',
          source: '《性经验史》第一卷（1976）',
          commentary: '福柯绝非令人绝望的犬儒；正因为权力散布在细微处，反抗与重新发明自我的空间也同样随处都在。',
        },
      ],
      works: [
        {
          title: '《规训与惩罚》',
          originalTitle: 'Surveiller et punir',
          year: '1975',
          description: '从震撼的 18 世纪酷刑开篇，一路解剖现代监狱、学校与全景敞视规训机制。',
        },
        {
          title: '《疯癫与文明》',
          originalTitle: 'Folie et Déraison',
          year: '1961',
          description: '一鸣惊人的思想史奇作，揭示理性如何通过排除疯癫来确立自身权威。',
        },
      ],
      furtherReading: '建议精读《规训与惩罚》中的“全景敞视主义”一章，读完后再看手机与打卡软件将截然不同。',
    },
    argumentGraph: {
      title: '福柯“知识—权力—规训”谱系批判图',
      subtitle: '揭开隐蔽于科学、制度与“正常”话语中的现代控制网络',
      nodes: [
        {
          id: 'fo-p1',
          kind: 'premise',
          label: '真理受历史话语规则制约',
          summary: '每个时代都有无形的“知识型”，筛定谁有资格发声、什么算常识。',
          detail: '精神病学、刑法与人口统计学皆在历史博弈中成形。',
        },
        {
          id: 'fo-p2',
          kind: 'premise',
          label: '现代权力重在规训而非酷刑',
          summary: '通过监视、评估、时间表与“正常化”标准内化控制身体与心理。',
          detail: '全景敞视塔让被监视者主动成为自己的狱警。',
        },
        {
          id: 'fo-i1',
          kind: 'inference',
          label: '权力与知识相互生产',
          summary: '权力不再只是说“不”，更积极制造出欲望、身份与社会规范。',
          detail: '质疑存在一个完全脱离历史与权力的“纯粹自主主体”。',
        },
        {
          id: 'fo-c1',
          kind: 'conclusion',
          label: '揭示历史偶然并开启抵抗',
          summary: '既然现行规范并非永恒铁律，它们便可以被松动、质疑与重塑。',
          detail: '成为当代数字治理、文化研究与社会批判最核心的思想引擎。',
        },
        {
          id: 'fo-o1',
          kind: 'objection',
          label: '反驳：缺乏规范评判基准',
          summary: '哈贝马斯与分析政治学者追问：若废除一切普遍理性标准，反抗为何正当？',
          detail: '形成战后欧陆权力批判与规范正义论（如罗尔斯）的精彩互补。',
        },
      ],
      edges: [
        { from: 'fo-p1', to: 'fo-i1', relation: 'supports' },
        { from: 'fo-p2', to: 'fo-i1', relation: 'supports' },
        { from: 'fo-i1', to: 'fo-c1', relation: 'derives' },
        { from: 'fo-o1', to: 'fo-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'nietzsche', note: '全面接过“道德谱系学”与揭露真理背后权力意志的犀利刀法。' },
        { id: 'marx', note: '将经济压迫分析拓展至医院、学校、语言与微观身体政治。' },
        { id: 'heidegger', note: '继承对现代技术秩序与主客体历史建构的深邃警觉。' },
      ],
      influenced: [
        { id: 'rawls', note: '两人在当代政治哲学中构成“解构权力机制 vs. 重建正义制度”的经典对话。' },
      ],
    },
    keyTermIds: ['discourse', 'biopower', 'will-to-power'],
  },
  {
    id: 'rawls',
    name: '约翰·罗尔斯',
    foreignName: 'John Rawls',
    years: '1921 – 2002',
    origin: '美国 · 巴尔的摩 / 哈佛大学',
    eraId: 'twentieth-contemporary',
    school: '当代自由主义 / 规范政治哲学',
    themes: ['political', 'ethics'],
    oneLineQuestion: '如果你压根不知道自己投胎后会成为亿万富翁还是街头孤儿，你会设计怎样的社会分配规则？',
    tagline: '无知之幕与正义两原则：独自复兴 20 世纪规范政治哲学',
    tags: ['无知之幕', '差异原则', '作为公平的正义'],
    flagshipDiagramId: 'rawls-veil',
    flagshipDiagramTitle: '罗尔斯“无知之幕”与正义两原则平衡模拟器',
    layer1: {
      anxiety:
        '在罗尔斯之前，英美政治哲学几乎被认为已经“死亡”——要么是冷冰冰的语言分析，要么是把社会正义粗暴等同于“多数人总收益最大化”的功利计算。亲历二战残酷、深感人类命运充满偶然不公的罗尔斯决定重起炉灶：**一个真正体面的社会，绝不能把最脆弱者的命运当作总账本里的零头！**',
      analogyTitle: '“你来切蛋糕，但别人先挑”加上一片神奇眼罩',
      analogy:
        '怎么分蛋糕最公平？老办法是“切的人最后拿”。罗尔斯把这个直觉升级为宏大的社会契约：假设所有人戴上[[veil-of-ignorance|无知之幕]]——完全不知道自己出生后聪明还是笨拙、健康还是残障、富家子还是贫困生、属于多数派还是少数派——现在请你投票选定税收、教育与医疗制度。你肯定会先死死守住“**就算我抽到最烂那张牌，我也能活得有尊严！**”',
      coreClaims: [
        '正义是社会制度的首要美德，正如真理是思想体系的首要美德。',
        '思想实验[[veil-of-ignorance|无知之幕]]：剥离个人偶然天赋与出身偏见，以“原初状态”推导公平契约。',
        '**第一原则（平等自由）**：每个人都享有最大且与他人兼容的基本自由权（不可被经济收益换取）。',
        '**第二原则（机会公正 + [[difference-principle|差异原则]]）**：社会与经济不平等只有在同时满足“机会公平开放”且“**使处境最不利者获得最大利益**”时才是正当的！',
      ],
    },
    layer2: {
      sections: [
        {
          title: '为什么你的“天赋与出身”也不全是你的功劳？',
          content: [
            '罗尔斯提出了一项温柔却极震撼的洞察：有人天生智商超群、性格自律、生在重视教育的家庭；这些固然能创造巨大价值，但你之所以“刚好出生在这样的基因与家庭里”，本质上只是**自然彩票与社会彩票的运气**，绝非你出生前挣来的功劳！',
            '因此，[[difference-principle|差异原则]]并非强行抹平所有人的努力差异（那样会毁掉激励、连蛋糕都变小），而是要求：允许医生、科学家与创业者获得更高报酬，**前提是这套激励机制最终让社会底层的农民工、残障者与贫困儿童比彻底平均主义下过得更好。**',
          ],
        },
        {
          title: '与诺齐克的世纪大辩论：再分配还是绝对产权？',
          content: [
            '他在哈佛隔壁办公室的同事罗伯特·诺齐克立刻写下《无政府、国家与乌托邦》强力反击：既然我靠合法劳动挣了一百万，你凭什么强迫抽走一部分补贴别人？“征税形同强制劳动！” 这场温和而犀利的哈佛走廊之辩，成为当代政治哲学最璀璨的巅峰风景。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '来自自由至上主义、社群主义与全球正义的三面夹击',
          objection: '诺齐克抨击差异原则侵犯个体所有权；桑德尔等社群主义者批评“无知之幕”下的抽象空壳人脱离了真实的家庭、文化与社区情感；阿玛蒂亚·森则指出现实正义更需要具体消除饥荒与能力匮乏，而非完美蓝图。',
          reply: '即便在反对他的人当中，也几乎无人能否认罗尔斯以《正义论》一举改写了当代讨论“何为公平社会”的共同语言。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'raw-q1',
          chinese: '正义是社会制度的首要价值，正如真理是思想体系的首要价值。',
          original: 'Justice is the first virtue of social institutions, as truth is of systems of thought.',
          originalLang: '英语',
          source: '《正义论》第 1 节（1971）',
          commentary: '一个理论哪怕再优雅，如果不真就必须推翻；一套制度哪怕再高效，如果不公就必须改革！',
        },
        {
          id: 'raw-q2',
          chinese: '没有人应得他在自然天赋分配中的优越地位，正如没有人应得他在社会中更有利的初始起点。',
          original: 'No one deserves his greater natural capacity nor merits a more favorable starting place in society.',
          originalLang: '英语',
          source: '《正义论》第 17 节（1971）',
          commentary: '既保持谦卑与同理心，又巧妙绕开僵硬的绝对平均主义，奠定现代福利法治国家的伦理基石。',
        },
      ],
      works: [
        {
          title: '《正义论》',
          originalTitle: 'A Theory of Justice',
          year: '1971',
          description: '20 世纪下半年最具影响力的政治哲学经典，堪称战后康德式社会契约的巅峰复兴。',
        },
      ],
      furtherReading: '强烈推荐马上进入本站「无知之幕的社会契约设计」思想实验，亲自拉合帷幕设计你的理想社会！',
    },
    argumentGraph: {
      title: '罗尔斯“作为公平的正义”推导框架',
      subtitle: '以无知之幕确保程序公正，得出平等自由与差异原则',
      nodes: [
        {
          id: 'rw-p1',
          kind: 'premise',
          label: '天赋与出身皆属偶然运气',
          summary: '人不能仅因生来聪明或富裕就宣称天生配享有绝对特权。',
          detail: '真正公平的规则须排除自私讨价还价的偏见。',
        },
        {
          id: 'rw-p2',
          kind: 'premise',
          label: '功利主义牺牲少数人权利',
          summary: '单纯追求总幸福最大化，可能在逻辑上合理化压迫弱势群体。',
          detail: '必须严肃对待“人与人之间的不可混淆的差异”。',
        },
        {
          id: 'rw-i1',
          kind: 'inference',
          label: '在无知之幕下按最大最小法则选择',
          summary: '不知自己抽到哪张人生底牌的理性人，会优先垫高最坏情况的底线。',
          detail: '将“换位思考”的古老道德直觉形式化为严谨博弈契约。',
        },
        {
          id: 'rw-c1',
          kind: 'conclusion',
          label: '平等自由 + 机会公平 + 差异原则',
          summary: '基本自由绝对优先；不平等须服务于提升最不利群体的福祉。',
          detail: '铸就现代包容性自由民主与社会保障制度的理论标杆。',
        },
        {
          id: 'rw-o1',
          kind: 'objection',
          label: '反驳：产权侵犯与抽象个体',
          summary: '诺齐克质疑强行再分配侵权；桑德尔质疑剥离身份的人无法理解真实归属。',
          detail: '引发当代政治哲学最丰饶的多元对话。',
        },
      ],
      edges: [
        { from: 'rw-p1', to: 'rw-i1', relation: 'supports' },
        { from: 'rw-p2', to: 'rw-i1', relation: 'supports' },
        { from: 'rw-i1', to: 'rw-c1', relation: 'derives' },
        { from: 'rw-o1', to: 'rw-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'kant', note: '明确将正义两原则建立在康德“尊重每位理性个体尊严”的自律传统之上。' },
        { id: 'rousseau', note: '复活社会契约论与公民平等共同立法精神。' },
        { id: 'mill', note: '正是在批判功利主义“忽视个体边界”的基础上铸成《正义论》。' },
      ],
      influenced: [],
    },
    relatedExperiments: ['veil-of-ignorance', 'trolley-problem'],
    keyTermIds: ['veil-of-ignorance', 'difference-principle', 'social-contract', 'categorical-imperative'],
  },
];

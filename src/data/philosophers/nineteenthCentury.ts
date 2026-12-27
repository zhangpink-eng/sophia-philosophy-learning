import type { Philosopher } from '../../types/philosophy';

export const NINETEENTH_CENTURY_PHILOSOPHERS: Philosopher[] = [
  {
    id: 'schopenhauer',
    name: '阿图尔·叔本华',
    foreignName: 'Arthur Schopenhauer',
    years: '1788 – 1860',
    origin: '德意志 · 但泽 / 法兰克福',
    eraId: 'nineteenth-century',
    school: '唯意志论 / 悲观主义',
    themes: ['ontology', 'ethics'],
    oneLineQuestion: '宇宙的底层引擎真是温暖高贵的理性吗，还是盲目永不满足的求生渴望？',
    tagline: '人生在痛苦与无聊间摇摆：盲目意志、同情伦理与音乐解脱',
    tags: ['生存意志', '悲观主义', '同情伦理'],
    layer1: {
      anxiety:
        '黑格尔在柏林大学高呼“历史是理性圆满的胜利”，楼下另一间教室里的叔本华却冷冷听着台下寥寥几个学生，心中充满厌恶。他亲眼看到疾病、战争、动物互相吞食与人类无休止的焦虑——如果这叫“理性的最好安排”，那世界简直是个残忍的笑话！',
      analogyTitle: '一台永远停不下来、越转越饿的发条钟摆',
      analogy:
        '当你没得到心仪的offer、伴侣或新款手机时，你感到煎熬匮乏（**痛苦**）；一旦真正到手，不到三天新鲜感就消失殆尽，空虚寂寞瞬间扑面而来（**无聊**）。叔本华说，这正是宇宙底层那股盲目[[wille|生存意志]]搞的鬼：人生就像钟摆，在痛苦与无聊之间来回摆动！',
      coreClaims: [
        '世界有两副面孔：作为表象（经时空与因果滤镜呈现的现象）与作为[[wille|意志]]（康德物自体的真实内核）。',
        '意志盲目、永无止境、没有最终目的，因此“生命本质上即是痛苦”。',
        '两剂解脱药方：短暂的是**审美与音乐**（暂时放下欲望成为纯粹观照者）；彻底的是**禁欲与同情**。',
        '伦理学基石并非冷冰冰的义务命令，而是洞察众生一体后的**同情（Mitleid）**。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '解码康德的物自体：理性不过是意志的奴仆',
          content: [
            '康德说我们永远无法认识物自体，叔本华灵光一闪：我们看外部石头虽然隔着感官滤镜，但**我们自己就是一具活生生的物自体！** 当我们从内部感受饥饿、愤怒、性欲与求生本能时，我们直接触碰到了宇宙最底层的引擎——盲目的[[wille|意志]]。',
            '这彻底颠覆了自苏格拉底以来“理性统治灵魂”的古老自信：理性不是驾车夫，而更像是一个**眼神雪亮的盲人拐杖**，专门替盲目狂奔的欲望找借口、算路线。这一洞察直接预见了弗洛伊德的潜意识与尼采的权力意志！',
          ],
        },
        {
          title: '为什么音乐是最高艺术？',
          content: [
            '不同于绘画雕刻只模仿现象界的某个具体物体，音乐直接绕过概念与表象，成为**意志本身最赤裸的写照**。当贝多芬或肖邦响起时，我们无需懂任何逻辑，就能直接体验人类渴望、挣扎与和解的起伏。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '否定生命意志会不会只是一种逃避现实的犬儒？',
          objection: '他最忠诚的门徒尼采后来反戈一击：叔本华确实犀利看穿了世界充满苦难，但他开出的“压抑欲望、熄灭生命”药方却是一种软弱的虚无主义逃避！',
          reply: '面对尼采的强烈生命肯定，叔本华的温柔提醒依然珍贵：对所有受苦生命——包括弱者与动物——怀抱深切同情，是阻止野蛮竞争的最后防线。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'sch-q1',
          chinese: '人生如钟摆，在痛苦和无聊之间摇摆。',
          original: 'So schwingt das Leben, gleich einem Pendel, hin und her zwischen dem Schmerz und der Langeweile.',
          originalLang: '德语',
          source: '《作为意志和表象的世界》第 1 卷第 57 节（1818）',
          commentary: '精准刺破消费社会与欲望循环的本质：欲望本身是痛，满足后的空虚仍是痛。',
        },
        {
          id: 'sch-q2',
          chinese: '同情是一切真正道德的基础。',
          original: 'Mitleid ist die einzige Quelle aller nicht-egoistischen Handlungen.',
          originalLang: '德语',
          source: '《伦理学的两个基本问题》',
          commentary: '比起康德的抽象法则，叔本华认为真正能让人放下自私的，是看见他人痛苦时内心震颤的那句“这也是我”。',
        },
      ],
      works: [
        {
          title: '《作为意志和表象的世界》',
          originalTitle: 'Die Welt als Wille und Vorstellung',
          year: '1818',
          description: '西方哲学史上罕见的文学杰作，文笔冷峻华丽，深远影响了托尔斯泰、瓦格纳、尼采与弗洛伊德。',
        },
      ],
      furtherReading: '入门极佳选择是他的通俗随笔集《人生的智慧》——冷嘲热讽之间闪烁着极高的处世清醒。',
    },
    argumentGraph: {
      title: '叔本华“意志即痛苦与审美解脱”架构',
      subtitle: '倒置理性中心论，以意志、苦难与同情重写形而上学',
      nodes: [
        {
          id: 'sc-p1',
          kind: 'premise',
          label: '表象背后是盲目意志',
          summary: '人通过内在体验直接感知到不可遏制的求生冲动（物自体）。',
          detail: '理性不过是服侍欲望与生存的工具。',
        },
        {
          id: 'sc-p2',
          kind: 'premise',
          label: '欲望源于匮乏，满足即无聊',
          summary: '意志没有终点，达成一个目标立刻生出下一个焦虑。',
          detail: '因此短暂快乐只是痛苦间隙里的歇口气。',
        },
        {
          id: 'sc-i1',
          kind: 'inference',
          label: '众生在表象外共享同一意志',
          summary: '个体之间的彼此伤害实质上都是同一生命意志的自相撕咬。',
          detail: '看破个体化幻觉（摩耶之幕），自然生出同情与克制。',
        },
        {
          id: 'sc-c1',
          kind: 'conclusion',
          label: '以艺术静观与同情获得救赎',
          summary: '通过音乐审美暂时止息欲望，通过伦理同情与节制减少苦难。',
          detail: '融合了康德哲学与印度《奥义书》、佛教苦谛的宏大奇观。',
        },
        {
          id: 'sc-o1',
          kind: 'objection',
          label: '反驳：尼采的积极肯定生命',
          summary: '尼采质疑“消灭欲望”等于背叛生命；应主动创造意义并欢呼痛苦的升华。',
          detail: '开启 19 世纪末关于“否定 vs. 肯定生命”的激烈大对决。',
        },
      ],
      edges: [
        { from: 'sc-p1', to: 'sc-i1', relation: 'supports' },
        { from: 'sc-p2', to: 'sc-i1', relation: 'supports' },
        { from: 'sc-i1', to: 'sc-c1', relation: 'derives' },
        { from: 'sc-o1', to: 'sc-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'kant', note: '自称康德唯一真正的继承人，将物自体直接解读为意志。' },
        { id: 'plato', note: '视艺术对象为永恒柏拉图理念的纯净映照。' },
      ],
      influenced: [
        { id: 'nietzsche', note: '早期狂热崇拜叔本华，后反戈将“否定意志”翻转为“权力意志”。' },
        { id: 'wittgenstein', note: '年轻维特根斯坦深受其影响，在《逻辑哲学论》中保留了神秘静观印记。' },
      ],
    },
    keyTermIds: ['wille', 'noumenon', 'will-to-power'],
  },
  {
    id: 'kierkegaard',
    name: '索伦·克尔凯郭尔',
    foreignName: 'Søren Kierkegaard',
    years: '1813 – 1855',
    origin: '丹麦 · 哥本哈根',
    eraId: 'nineteenth-century',
    school: '存在主义之父（基督教存在主义）',
    themes: ['ethics', 'epistemology', 'ontology'],
    oneLineQuestion: '就算全人类都同意黑格尔那套逻辑完美无比，它能告诉我“我这一生该怎么活、为何而死”吗？',
    tagline: '孤独个体的呐喊：焦虑是自由的眩晕，真理在于你的全情投入',
    tags: ['信仰之跃', '主观真理', '存在焦虑'],
    layer1: {
      anxiety:
        '这位忧郁敏锐的丹麦天才，一生都在反抗两头巨兽：一是把活人压成概念螺丝钉的黑格尔大体系，二是麻木随大流的“星期天基督徒大众”。他发现自己无论翻烂多少逻辑百科全书，在面对爱情、悔恨、抉择与死亡时，**没有任何人能替你做决定。**',
      analogyTitle: '站在悬崖边缘时的眩晕感',
      analogy:
        '站在万丈悬崖边，你怕的不仅是自己会滑下去，更可怕的是你突然惊觉——**“我现在完全有自由往前迈出一步！”** 克尔凯郭尔管这种震撼叫**焦虑（Angst）**：“焦虑是自由的眩晕。” 人生三大阶段——审美、伦理、宗教——每一次跨越都没有数学保证，必须由你亲自纵身完成[[leap-of-faith|信仰之跃]]。',
      coreClaims: [
        '“主观性即真理”：人生终极问题不是冷冰冰的客观公式，而是“我要为之生死的真理”。',
        '批判“大众（The Crowd）”：群众总是虚妄的，只有清醒承担责任的**孤独个体**才真正存在。',
        '人生三阶段：**审美阶段**（追逐新鲜感与快乐，终坠虚无）→ **伦理阶段**（承担职责与承诺）→ **宗教阶段**（面向无限完成[[leap-of-faith|信仰之跃]]）。',
        '“焦虑是自由的眩晕”——因为一切皆有可能，选择才如此令人战栗又赋予人尊严。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '为什么客观确定性反而会扼杀真信仰？',
          content: [
            '克尔凯郭尔讲了一个绝妙比喻：假设你爱上一个人，如果先拿精密仪表测出“对方绝对完美、未来 50 年绝不变心、幸福概率 100%”，那还叫爱吗？不，那叫**金融套利**！',
            '同样，面对人生最深层的意义与信仰，理性计算只能走到悬崖边上；真正的委身恰恰发生在“明知有风险、客观证据永不充足，我却依然倾尽全力去爱去信”的那一跃之中。',
          ],
        },
        {
          title: '人生只能在回望中理解，却必须在向前中生活',
          content: [
            '克尔凯郭尔在日记里写下流传百世的洞见：黑格尔式的哲学家总是**事后诸葛亮**（密涅瓦的猫头鹰），站在历史终点得意地解释过去为何必然；但活生生的人永远站在未知的此刻，必须在迷雾里向前跨出下一步！',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '如果放弃客观检验只靠“信仰之跃”，岂不是任何狂热都能自圆其说？',
          objection: '理性主义者与分析哲学警告：若“主观投入越热烈就越真实”，那危险的极端主义者岂非比谦卑求真者更接近真理？',
          reply: '克尔凯郭尔强调主观真理特指关乎“个体如何诚实面对存在与道德责任”的维度，而非否认 2+2=4 的科学事实；他要求极度严苛的自我省察与良心战栗，绝非盲目排外的狂热。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'kie-q1',
          chinese: '人生只能在回望中被理解，但必须在向前中被生活。',
          original: 'Livet skal forstås baglæns, men leves forlæns.',
          originalLang: '英语 / 丹麦语',
          source: '《日记》（1843）',
          commentary: '存在主义最清澈的写照：我们永远没有写好的剧本，只有在未知的行动中亲手编织理解。',
        },
        {
          id: 'kie-q2',
          chinese: '焦虑是自由的眩晕。',
          original: 'Anxiety is the dizziness of freedom.',
          originalLang: '英语',
          source: '《焦虑的概念》（1844）',
          commentary: '焦虑并非病理缺陷，而是人拥有超越动物本能的无限选择能力时，必须支付的尊严门票。',
        },
      ],
      works: [
        {
          title: '《非此即彼》',
          originalTitle: 'Either/Or',
          year: '1843',
          description: '以多个化名戏谑交锋，对比审美浪子的倦怠与伦理公民的担当。',
        },
        {
          title: '《恐惧与战栗》',
          originalTitle: 'Fear and Trembling',
          year: '1843',
          description: '重读亚伯拉罕献子故事，深刻剖析伦理普遍性与个体信仰决断的惊心动魄张力。',
        },
      ],
      furtherReading: '想读懂 20 世纪的海德格尔、萨特与加缪，克尔凯郭尔是绝对绕不开的源头火种。',
    },
    argumentGraph: {
      title: '克尔凯郭尔“孤独个体与信仰之跃”逻辑',
      subtitle: '拒绝被体系与大众吞没，把真理拉回个体生存抉择',
      nodes: [
        {
          id: 'kk-p1',
          kind: 'premise',
          label: '抽象体系遗漏活生生的个体',
          summary: '黑格尔的历史宏图无法回答“我该如何面对我的痛苦与选择”。',
          detail: '过度客观化的思考让人变成旁观自己人生的看客。',
        },
        {
          id: 'kk-p2',
          kind: 'premise',
          label: '审美享乐终将陷入倦怠',
          summary: '纯靠新奇刺激逃避承诺的生活，必然滑向深沉的空虚与绝望。',
          detail: '在焦虑的眩晕里，人被迫正视自己拥有自由选择的重负。',
        },
        {
          id: 'kk-i1',
          kind: 'inference',
          label: '终极抉择无客观保障',
          summary: '爱、承诺与意义不能靠逻辑公式预先算出百分之百安全。',
          detail: '因此主体必须承担全部风险，纵身完成主观委身。',
        },
        {
          id: 'kk-c1',
          kind: 'conclusion',
          label: '主观性即真理 & 信仰之跃',
          summary: '唯有勇敢成为独特的个体并投入抉择，存在才获得真实重量。',
          detail: '一举点燃整个现代存在主义文学与哲学浪潮。',
        },
        {
          id: 'kk-o1',
          kind: 'objection',
          label: '反驳：缺乏公共检验尺度',
          summary: '理性主义者警觉纯主观决断难以区分深刻良知与危险狂热。',
          detail: '后续萨特虽继承其“无剧本自由”，却舍弃宗教转向世俗责任。',
        },
      ],
      edges: [
        { from: 'kk-p1', to: 'kk-i1', relation: 'supports' },
        { from: 'kk-p2', to: 'kk-i1', relation: 'supports' },
        { from: 'kk-i1', to: 'kk-c1', relation: 'derives' },
        { from: 'kk-o1', to: 'kk-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'socrates', note: '毕生敬爱苏格拉底“以生命实践真理”的个体诚实与反讽。' },
        { id: 'hegel', note: '以激烈反对黑格尔宏大理性体系为全部写作的核心靶心。' },
      ],
      influenced: [
        { id: 'heidegger', note: '将克尔凯郭尔的“焦虑与个体沉沦”转化为此在的存在结构分析。' },
        { id: 'sartre', note: '承袭“人必须独自选择并承担自由眩晕”，发展为无神论存在主义。' },
        { id: 'wittgenstein', note: '维特根斯坦称他为“19 世纪最深刻的思想家”。' },
      ],
    },
    relatedExperiments: ['pascals-wager', 'sisyphus-rock'],
    keyTermIds: ['leap-of-faith', 'nihilism', 'existence-precedes-essence'],
  },
  {
    id: 'marx',
    name: '卡尔·马克思',
    foreignName: 'Karl Marx',
    years: '1818 – 1883',
    origin: '德意志 · 特里尔 / 伦敦',
    eraId: 'nineteenth-century',
    school: '历史唯物主义 / 批判理论',
    themes: ['political', 'ontology', 'ethics'],
    oneLineQuestion: '现代工厂与商品社会创造了前所未有的财富，为什么劳动者却越来越像机器上的齿轮？',
    tagline: '改造世界而非仅解释世界：异化、历史唯物主义与阶级批判',
    tags: ['历史唯物主义', '异化', '剩余价值'],
    layer1: {
      anxiety:
        '19 世纪工业革命的烟囱高耸入云，英国纺织厂里的童工却每天劳作十四个小时，住在潮湿贫民窟里。马克思盯着这刺眼的荒诞发现：黑格尔以为观念在推动世界，其实真正决定法律、宗教、道德甚至你每天几点起床的，是**社会如何组织生产与分配财富！**',
      analogyTitle: '亲手造出高楼大厦却买不起一间地下室的木匠',
      analogy:
        '想象一名古代工匠亲手雕刻一把椅子，他享受设计、打磨的过程，椅子上留着他的体温与骄傲。而流水线上的工人每天重复拧同一颗螺丝五千次——他既不拥有产品，也无法决定生产方式，甚至把自己当成了可以按小时出租的商品。马克思管这种“人创造的东西反过来统治人”的现象叫做[[alienation|异化]]。',
      coreClaims: [
        '“哲学家们只是用不同的方式解释世界，而问题在于改变世界。”',
        '[[historical-materialism|历史唯物主义]]：社会经济基础（生产力与生产关系）制约法律、政治与意识形态上层建筑。',
        '资本主义分工与商品化导致四重[[alienation|异化]]：与产品、与劳动过程、与人类类本质、以及人与人之间的疏离。',
        '资本增殖的秘密在于无偿占有的**剩余价值**；内在危机与阶级冲突最终将推动社会迈向自由人的联合体。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '把倒立的黑格尔重新“颠倒过来”',
          content: [
            '马克思青年时期深深痴迷于黑格尔的辩证法——认为历史由矛盾推动不断演化。但他发现黑格尔把世界“头朝下倒立着”：仿佛是抽象的“自由理念”先想好了，再借人类之手盖出工厂和宪法。马克思将其正过来：**人类必须先吃穿住行，然后才能谈论哲学、艺术与神学！**',
          ],
        },
        {
          title: '商品拜物教与现代生活的隐秘操控',
          content: [
            '在《资本论》中，马克思冷峻剖析了一个魔幻现象：人与人之间真实的劳动关系与剥削，被披上了一层“物与物公平交换价格”的魔法外衣——这就是**商品拜物教**。哪怕在今天探讨算法外卖骑手、996 过劳与消费主义时，马克思的解剖刀依然锋利无比。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '历史预言失灵与 20 世纪实践的沉重教训',
          objection: '卡尔·波普尔批评马克思的“历史必然规律”不可证伪，且忽视了民主法治社会通过劳工立法、工会谈判与福利制度实现渐进改良的弹性；20 世纪部分自称践行马克思主义的政权更演化出严重的集权灾难。',
          reply: '尽管关于“必然崩溃与乌托邦替代方案”备受争议，但当代几乎所有社会学、政治经济学与批判理论（从福柯到哈贝马斯）都无法离开马克思对资本逻辑、结构不公与异化的深刻诊断。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'mar-q1',
          chinese: '哲学家们只是用不同的方式解释世界，问题在于改变世界。',
          original: 'Die Philosophen haben die Welt nur verschieden interpretiert, es kömmt drauf an, sie zu verändern.',
          originalLang: '德语',
          source: '《关于费尔巴哈的提纲》第 11 条（1845）',
          commentary: '刻在伦敦海格特公墓马克思墓碑上的名言，彻底打破书斋哲学的封闭传统。',
        },
        {
          id: 'mar-q2',
          chinese: '不是人们的意识决定人们的存在，相反，是人们的社会存在决定人们的意识。',
          original: 'Es ist nicht das Bewußtsein der Menschen, das ihr Sein, sondern umgekehrt ihr gesellschaftliches Sein, das ihr Bewußtsein bestimmt.',
          originalLang: '德语',
          source: '《政治经济学批判》序言（1859）',
          commentary: '历史唯物主义最简洁的公式，提示我们检验任何“主流常识”背后的物质利益与阶级背景。',
        },
      ],
      works: [
        {
          title: '《1844 年经济学哲学手稿》',
          originalTitle: 'Economic and Philosophic Manuscripts',
          year: '1844（1932 年发表）',
          description: '最能打动现代普通读者的青年马克思文本，深刻剖析四重劳动异化。',
        },
        {
          title: '《资本论》（第一卷）',
          originalTitle: 'Das Kapital',
          year: '1867',
          description: '以宏大严密的结构解剖商品、剩余价值、机器大工业与资本积累危机。',
        },
      ],
      furtherReading: '建议将《1844 年手稿》中的“异化劳动”章节与波普尔《开放社会及其敌人》对读，兼听批判与辩护。',
    },
    argumentGraph: {
      title: '马克思“经济基础—异化—解放”历史唯物论证',
      subtitle: '以物质生产关系为解剖台，揭开现代财富与贫困并存之谜',
      nodes: [
        {
          id: 'mx-p1',
          kind: 'premise',
          label: '物质生产先于观念文化',
          summary: '社会如何生产食物与财富，决定了其政治法律与主导意识形态。',
          detail: '将黑格尔的观念辩证法颠倒为物质现实辩证法。',
        },
        {
          id: 'mx-p2',
          kind: 'premise',
          label: '资本靠剩余价值增殖',
          summary: '工人创造的新价值超出其工资报酬，差额被资本占有并不断再投资。',
          detail: '劳动者在流水线上被剥夺了对产品与创造过程的主导权。',
        },
        {
          id: 'mx-i1',
          kind: 'inference',
          label: '异化与周期性危机不可避免',
          summary: '财富高度集中同时伴随消费不足与劳动者深度异化疏离。',
          detail: '阶级利益的结构性对立驱动社会形态跃迁。',
        },
        {
          id: 'mx-c1',
          kind: 'conclusion',
          label: '重构生产关系实现人的解放',
          summary: '只有克服私人垄断与异化分工，人才能全面自由发展。',
          detail: '确立了影响现代全球政治、经济与社会学的批判典范。',
        },
        {
          id: 'mx-o1',
          kind: 'objection',
          label: '反驳：改良弹性与不可证伪性',
          summary: '波普尔批其历史决定论不可证伪；现代福利民主证明制度可内部改良。',
          detail: '促使当代政治哲学转向“如何在市场内保障正义”（如罗尔斯）。',
        },
      ],
      edges: [
        { from: 'mx-p1', to: 'mx-i1', relation: 'supports' },
        { from: 'mx-p2', to: 'mx-i1', relation: 'supports' },
        { from: 'mx-i1', to: 'mx-c1', relation: 'derives' },
        { from: 'mx-o1', to: 'mx-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'hegel', note: '承袭辩证法与主奴劳动解放洞见，并彻底进行唯物主义改造。' },
        { id: 'rousseau', note: '继承对私有制不平等与社会伪装异化的敏锐批判。' },
      ],
      influenced: [
        { id: 'foucault', note: '福柯将结构压迫分析扩展到话语、知识、医院与微权力网络。' },
        { id: 'sartre', note: '晚期萨特试图在存在主义自由与马克思主义历史结构间架起桥梁。' },
        { id: 'popper', note: '波普尔写《开放社会及其敌人》正是为了驳斥历史决定论的乌托邦风险。' },
      ],
    },
    keyTermIds: ['historical-materialism', 'alienation', 'dialectic', 'master-slave'],
  },
  {
    id: 'mill',
    name: '约翰·斯图尔特·密尔',
    foreignName: 'John Stuart Mill',
    years: '1806 – 1873',
    origin: '英格兰 · 伦敦',
    eraId: 'nineteenth-century',
    school: '英国经验论 / 功利主义与自由主义',
    themes: ['ethics', 'political', 'epistemology'],
    oneLineQuestion: '为了救五个人，就能牺牲一个无辜的人吗？社会又凭什么干涉你的言论与私生活？',
    tagline: '温厚而锋利的自由斗士：质的功利主义、伤害原则与言论自由',
    tags: ['功利主义', '伤害原则', '言论自由'],
    layer1: {
      anxiety:
        '密尔从三岁学希腊语、八岁读柏拉图，被父亲严格按“边沁功利主义机器”培养，结果二十岁精神崩溃患上抑郁症——他惊觉单纯把快乐当成算术数字相加，竟然漏掉了诗歌、尊严与灵魂的深度！同时，他敏锐看到民主社会里出现了新型怪物：**“多数人的暴政”**——无形的舆论压力足以窒息一切特立独行的灵魂。',
      analogyTitle: '“做一个不满足的苏格拉底，胜过做一头满足的猪”',
      analogy:
        '假设有一台机器能让你像猪一样舒舒服服躺吃一辈子，而另一条人生道路却要求你探索哲学、创作音乐、偶尔品尝心碎与思考的烦恼。密尔说：哪怕前者感官满足总分更高，任何**同时体验过两种快乐的人**都会毫不犹豫选择后者——快乐不仅有**量**的多少，更有**质**的高低！',
      coreClaims: [
        '[[utilitarianism|功利主义]]最高原则：行动越倾向于促进“最大多数人的最大幸福”（快乐减去痛苦），就越正当。',
        '区分快乐的**质的高低**：智识、审美与道德的高级快乐远优于单纯感官快感。',
        '[[harm-principle|伤害原则]]：社会唯一有权强迫干涉个体的理由，是为了**防止他伤害他人**。',
        '极力捍卫**言论与个性自由**：哪怕全人类都同意只有一人反对，也没有权利让他闭嘴！',
      ],
    },
    layer2: {
      sections: [
        {
          title: '《论自由》的四重言论自由辩护',
          content: [
            '密尔为何连“显然错误的意见”都要拼命保护？他给出四条如钻石般坚硬的理由：1. 那被禁止的意见也许恰恰是对的；2. 即使错的，也可能包含一小块真理碎片；3. 若主流真理从不经受挑战，它就会僵化为死气沉沉的偏见；4. 失去交锋，真理便不再鲜活地指引行动。',
          ],
        },
        {
          title: '超前时代的性别平等先驱',
          content: [
            '密尔还是 19 世纪最早在英国议会正式提案要求赋予女性选举权的男性政治哲学家。在《妇女的屈从地位》中，他犀利驳斥了“男女天性天生不平等”的谬论，指出没有人知道剥夺女性自由教育之后“天性”究竟是什么。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '电车难题的尖锐拷问：为多数人幸福能牺牲少数人吗？',
          objection: '康德义务论与罗尔斯批评纯功利主义忽视了**个体权利的不可侵犯性**：如果冤枉一个无辜者处死能平息暴乱、救下一百人，功利计算岂非会点头赞成？',
          reply: '密尔靠“规则功利主义”回应：如果整个社会养成允许牺牲无辜者的规则，长远来看人人自危造成的痛苦总和将远超当下获益。因此保护正义权利本身恰恰符合最大幸福。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'mil-q1',
          chinese: '做一个不满足的人，胜过做一头满足的猪；做一个不满足的苏格拉底，胜过做一个满足的傻瓜。',
          original: 'It is better to be a human being dissatisfied than a pig satisfied; better to be Socrates dissatisfied than a fool satisfied.',
          originalLang: '英语',
          source: '《功利主义》第 2 章（1861）',
          commentary: '为功利主义注入人文尊严的灵魂之句，彻底粉碎了“功利主义即猪的哲学”的污名。',
        },
        {
          id: 'mil-q2',
          chinese: '如果全人类只有一个人持不同意见，那么全人类让那一个人闭嘴，正如那一个人若掌握权力让全人类闭嘴一样，都是不正当的。',
          original: 'If all mankind minus one were of one opinion, and only one person were of the contrary opinion, mankind would be no more justified in silencing that one person...',
          originalLang: '英语',
          source: '《论自由》第 2 章（1859）',
          commentary: '言论自由与反抗“多数人暴政”历史上最动人、最有力的宣言。',
        },
      ],
      works: [
        {
          title: '《论自由》',
          originalTitle: 'On Liberty',
          year: '1859',
          description: '现代自由主义圣经，清晰划定社会权力与个人自由的永恒边界。',
        },
        {
          title: '《功利主义》',
          originalTitle: 'Utilitarianism',
          year: '1861',
          description: '篇幅短小却极其精炼，是理解现代公共政策评估与道德后果论的必修书。',
        },
      ],
      furtherReading: '请务必接着体验本站思想实验「电车难题与胖子变体」，亲身感受密尔与康德的正面撞击！',
    },
    argumentGraph: {
      title: '密尔“最大幸福与伤害原则”双柱结构',
      subtitle: '兼顾后果福祉最大化与个人自由尊严底线',
      nodes: [
        {
          id: 'ml-p1',
          kind: 'premise',
          label: '幸福是人类追求的最终善',
          summary: '快乐不仅可衡量总量，更存在高级（智识德性）与低级（感官）之质别。',
          detail: '只有同时体验过两者的“合格裁判”有权评判何者更珍贵。',
        },
        {
          id: 'ml-p2',
          kind: 'premise',
          label: '真理需靠多元试错成长',
          summary: '人类并非全知不谬；遏制异见必然导致社会僵化与多数暴政。',
          detail: '自由个性实验本身是社会长期幸福与进步的源泉。',
        },
        {
          id: 'ml-i1',
          kind: 'inference',
          label: '划定个体与社会干涉边界',
          summary: '只涉及个人的行为应免受家长制干涉，唯有伤及他人才启动公共规制。',
          detail: '这就是著名的“伤害原则（Harm Principle）”。',
        },
        {
          id: 'ml-c1',
          kind: 'conclusion',
          label: '人道功利主义与自由宪政',
          summary: '追求最大多数人最大幸福，同时严密守护言论、良心与少数派自由。',
          detail: '成为现代公共政策、福利经济学与人权法理的共同支柱。',
        },
        {
          id: 'ml-o1',
          kind: 'objection',
          label: '反驳：电车难题与权利牺牲',
          summary: '康德与罗尔斯质疑功利主义容易把少数个体当作集体福祉的工具。',
          detail: '当代道德哲学由此反复在义务论与后果论间寻找平衡。',
        },
      ],
      edges: [
        { from: 'ml-p1', to: 'ml-i1', relation: 'supports' },
        { from: 'ml-p2', to: 'ml-i1', relation: 'supports' },
        { from: 'ml-i1', to: 'ml-c1', relation: 'derives' },
        { from: 'ml-o1', to: 'ml-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'epicurus', note: '承袭“幸福即快乐与免痛”，但扩展至全社会福祉并区分高低快乐。' },
        { id: 'hume', note: '继承英国经验论与同情心在道德判断中的角色。' },
        { id: 'locke', note: '延续自由宽容传统，并将其防护靶标扩展至无形的舆论多数暴政。' },
      ],
      influenced: [
        { id: 'rawls', note: '罗尔斯的《正义论》正是针对功利主义“忽视个体差异”缺陷提出的伟大替代。' },
        { id: 'popper', note: '开放社会与言论自由试错机制直接呼应《论自由》的核心论证。' },
      ],
    },
    relatedExperiments: ['trolley-problem', 'experience-machine'],
    keyTermIds: ['utilitarianism', 'harm-principle', 'empiricism'],
  },
  {
    id: 'nietzsche',
    name: '弗里德里希·尼采',
    foreignName: 'Friedrich Nietzsche',
    years: '1844 – 1900',
    origin: '德意志 / 瑞士恩加丁',
    eraId: 'nineteenth-century',
    school: '生命哲学 / 价值重估',
    themes: ['ethics', 'ontology', 'epistemology'],
    oneLineQuestion: '如果“上帝已死”、传统道德的根基已塌陷，我们该如何避免沉沦于虚无并热烈地活下去？',
    tagline: '手持铁锤的哲学家：重估一切价值、精神三变与命运之爱',
    tags: ['上帝已死', '超人', '永恒轮回'],
    flagshipDiagramId: 'nietzsche-values',
    flagshipDiagramTitle: '尼采的精神三变与主人/奴隶道德价值重估天平',
    layer1: {
      anxiety:
        '年仅 24 岁就成为正教授的天才古典学者，却带着惊雷般的洞察看见现代文明正悄悄滑向悬崖：科学理性拆穿了宗教神话，可绝大多数人还在假装一切照旧。尼采疯狂敲响警钟——“[[nihilism|虚无主义]]这位最阴森的客人已经站在门外了！” 我们要么崩溃麻木，要么亲手重铸新价值！',
      analogyTitle: '从背负重担的骆驼，变成说“我要”的狮子，最后化作游戏婴儿',
      analogy:
        '人的精神成长要经历三次蜕变：**骆驼**跪下背负传统道德说“你应该”；走到荒漠深处，它变成咆哮的**狮子**，撕碎“你应该”吼出“我要！”——但狮子只能破坏不能创造；最终它必须变成纯真的**婴儿**，毫无怨恨地创造新游戏、热烈对生命说“是！”。',
      coreClaims: [
        '“上帝已死”并非欢呼狂傲，而是沉痛诊断传统绝对价值根基在现代已彻底失效（[[nihilism|虚无主义]]危机）。',
        '道德谱系学拆解：揭露许多所谓“谦卑、怜悯”源于弱者的怨恨（奴隶道德），呼吁回归肯定强健与创造的“主人道德”。',
        '[[will-to-power|权力意志]]驱动生命不断自我超越；在废墟上站起的新价值创造者即[[ubermensch|超人]]。',
        '[[eternal-recurrence|永恒轮回]]试金石：你愿不愿意把自己这一生——含所有痛苦与失败——无限次重演？',
      ],
    },
    layer2: {
      sections: [
        {
          title: '澄清历史最大污名：尼采绝不是纳粹！',
          content: [
            '尼采死后精神失常期间，他热衷民族主义的妹妹伊丽莎白肆意篡改拼接了他的手稿（《权力意志》），将其硬塞给法西斯政权。事实上，生前的尼采**极度鄙视反犹主义与盲目德国民族主义**！他呼唤的[[ubermensch|超人]]绝非种族肉体霸主，而是每一个勇于“成为你自己”、超越庸常畏缩的精神创造者。',
          ],
        },
        {
          title: '阿波罗与狄奥尼索斯：穿透虚无的艺术力量',
          content: [
            '尼采早年在《悲剧的诞生》里便提出惊人洞见：古希腊人并不是天真无忧的阳光少年，恰恰相反，他们最清醒地看见生命的残酷与无常（狄奥尼索斯的酒神陶醉），却偏偏用灿烂的雕塑、史诗与悲剧（阿波罗的日神秩序）把苦难升华为美！',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '彻底否定平等与同情，会不会滑向残忍的社会达尔文主义？',
          objection: '现代伦理与正义哲学强烈质疑：尼采对“奴隶道德”与同情心的猛烈抨击，一旦脱离审美语境进入真实政治，很容易为剥削弱者与强者独裁提供危险借口。',
          reply: '罗蒂、福柯与存在主义者选择“驯化”尼采：吸收他对虚伪道德说教的锐利批判与自我创造勇气，同时用公共制度与平等权利保护每一位脆弱个体。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'nie-q1',
          chinese: '上帝死了。上帝一直死着。而且是我们杀死了他。',
          original: 'Gott ist tot. Gott bleibt tot. Und wir haben ihn getötet.',
          originalLang: '德语',
          source: '《快乐的科学》第 125 节（1882）',
          commentary: '这句疯子提着灯笼在正午喊出的话，宣告人类必须自己扛起寻找意义与价值的重任。',
        },
        {
          id: 'nie-q2',
          chinese: '杀不死我的，使我更强大。',
          original: 'Was mich nicht umbringt, macht mich stärker.',
          originalLang: '德语',
          source: '《偶像的黄昏》（1888）',
          commentary: '不是廉价励志口号，而是对生命韧性、苦难转化与自我克服的冷冽信念。',
        },
        {
          id: 'nie-q3',
          chinese: '我衡量一个人伟大的公式是命运之爱（Amor fati）：不希望任何事情有所改变。',
          original: 'Amor fati: das ist meine innerste Natur.',
          originalLang: '拉丁语 / 德语',
          source: '《瞧！这个人》（1888）',
          commentary: '超越忍耐痛苦，达到全心拥抱生命全部顺逆的至高境界。',
        },
      ],
      works: [
        {
          title: '《查拉图斯特拉如是说》',
          originalTitle: 'Also sprach Zarathustra',
          year: '1883 – 1885',
          description: '如狂风骤雨般的哲学散文诗，完整呈现精神三变、超人与永恒轮回。',
        },
        {
          title: '《道德的谱系》',
          originalTitle: 'Zur Genealogie der Moral',
          year: '1887',
          description: '尼采学术性最强、论证最犀利的著作，堪称福柯权力谱系学的直接祖师。',
        },
      ],
      furtherReading: '想先避开诗体晦涩，建议从《道德的谱系》或《快乐的科学》格言节选读起，体会如刀锋般明亮的散文。',
    },
    argumentGraph: {
      title: '尼采“价值重估与生命肯定”诊断链',
      subtitle: '直面虚无主义危机，以审美创造取代彼岸救赎',
      nodes: [
        {
          id: 'ni-p1',
          kind: 'premise',
          label: '传统绝对价值已坍塌',
          summary: '科学启蒙与历史批判瓦解了上帝、永恒真理与彼岸天堂的权威。',
          detail: '表面繁华下潜伏着失去终极目的的虚无主义深渊。',
        },
        {
          id: 'ni-p2',
          kind: 'premise',
          label: '既有道德源于权力与怨恨',
          summary: '所谓“好与坏”“善与恶”并非天赐公理，而是历史心理博弈的产物。',
          detail: '弱者在现实无力时，通过颠倒价值将自身卑怯美化为“美德”。',
        },
        {
          id: 'ni-i1',
          kind: 'inference',
          label: '拒绝逃避，穿越虚无',
          summary: '既不退回宗教幻觉，也不学叔本华消极熄灭生命意志。',
          detail: '唯有历经“骆驼→狮子→婴儿”蜕变，才重获创造新意义的自由。',
        },
        {
          id: 'ni-c1',
          kind: 'conclusion',
          label: '超人创造与永恒轮回肯定',
          summary: '以“命运之爱”拥抱完整人生，成为自己价值与风格的立法者。',
          detail: '深刻重塑存在主义、后结构主义与现代自我实现文化。',
        },
        {
          id: 'ni-o1',
          kind: 'objection',
          label: '反驳：平等保护与滥用风险',
          summary: '蔑视弱者同情与平等伦理若缺乏宪政约束，可能滑向强者压迫。',
          detail: '提示须区分“个人精神自我超越”与“社会政治权力准则”。',
        },
      ],
      edges: [
        { from: 'ni-p1', to: 'ni-i1', relation: 'supports' },
        { from: 'ni-p2', to: 'ni-i1', relation: 'supports' },
        { from: 'ni-i1', to: 'ni-c1', relation: 'derives' },
        { from: 'ni-o1', to: 'ni-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'heraclitus', note: '深爱其肯定永恒流变与对立生成之火的世界观。' },
        { id: 'schopenhauer', note: '接过对世界苦难与理性局限的洞察，但彻底翻转否定态度为热烈肯定。' },
      ],
      influenced: [
        { id: 'heidegger', note: '海德格尔耗时数十年讲授尼采，视之为西方传统形而上学之终结。' },
        { id: 'sartre', note: '“上帝不存在，人必须独自发明价值”直接承接尼采遗产。' },
        { id: 'foucault', note: '福柯的“谱系学”与知识—权力批判几乎直接承袭《道德的谱系》。' },
      ],
    },
    relatedExperiments: ['sisyphus-rock'],
    keyTermIds: ['ubermensch', 'will-to-power', 'eternal-recurrence', 'nihilism'],
  },
  {
    id: 'james',
    name: '威廉·詹姆斯',
    foreignName: 'William James',
    years: '1842 – 1910',
    origin: '美国 · 纽约 / 哈佛大学',
    eraId: 'nineteenth-century',
    school: '美国实用主义 / 心理学先驱',
    themes: ['epistemology', 'mind-language', 'ethics'],
    oneLineQuestion: '一个争吵了三百年的哲学概念，如果对我们的现实生活没有任何实际差别，争论它还有意义吗？',
    tagline: '真理的“兑现价值”：让思想从象牙塔走回鲜活行动的实用主义大师',
    tags: ['实用主义', '真理兑现', '信仰意志'],
    layer1: {
      anxiety:
        '这位哈佛心理学之父受够了欧洲学院派无休止的抽象死磕——一边是坚硬冰冷、说一切皆注定的唯物科学派，一边是飘浮在云端、满口“绝对理念”的形而上学家。詹姆斯带着美国特有的清新活力问：能不能先别问一个观念“像不像天上的镜子”，而问它**在现实行动里究竟会带来什么不同？**',
      analogyTitle: '松鼠绕树跑，我追着松鼠绕树跑——我到底在“绕过”松鼠吗？',
      analogy:
        '詹姆斯有次和朋友露营，大家吵翻了天：人围着大树追，松鼠同时绕着树干背对着人转，那人算不算“围着松鼠转”？詹姆斯笑着化解争端：“只要把‘围着转’的**实际含义**拆清楚（从北南东西看它，还是从它的腹背看它），无意义的口水仗一秒钟就消失了！” 这就是[[pragmatism|实用主义]]方法。',
      coreClaims: [
        '实用主义方法：衡量任何观念争端，先问“如果它为真，会在经验后果上带来什么实际差别？”',
        '真理不是刻板静止的镜像复制，而是在不断验证与行动中**“发生”并“行得通”的兑现价值（cash-value）**。',
        '意识不是一串静止的珠子（反驳休谟），而是流动不息的**“意识流（stream of consciousness）”**。',
        '面对证据未决、迫切重大的人生抉择（如信任爱人、相信意义），我们拥有积极选择的“信仰的意志”。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '别误解！实用主义绝不是“只要有用就是撒谎也没关系”',
          content: [
            '许多欧洲读者粗暴地把[[pragmatism|实用主义]]歪曲为“能忽悠到钱就是真理”。詹姆斯极力反驳：一个信念要想长久“行得通”，它必须同时经受**既有事实经验、逻辑一致性以及未来不断新涌现的检验**！谎言或许短期有用，但很快会在现实的暗礁上撞得粉碎。',
          ],
        },
        {
          title: '情绪理论与文学巨浪：“意识流”的命名者',
          content: [
            '詹姆斯在《心理学原理》中首创“意识流”一词，不仅奠定现代心理学基石，更直接启发了伍尔夫、乔伊斯与福克纳的 20 世纪文学革命，并深远影响胡塞尔现象学。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '罗素的尖锐讥讽：“圣诞老人让孩子开心，难道圣诞老人为真？”',
          objection: '伯特兰·罗素反驳说：“相信圣诞老人存在”带来的安慰确实很有用，但“实用”与“符合事实”绝不是同一件事！',
          reply: '詹姆斯会平静回应：真理的“兑现”绝不止眼前心情愉快，还包括与整个经验网络长期协调——而“圣诞老人存在”很快会在烟囱和父母账单的验证下破产。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'jam-q1',
          chinese: '真理发生在观念身上。它变成真的，是由事件使它成真的。',
          original: 'Truth happens to an idea. It becomes true, is made true by events.',
          originalLang: '英语',
          source: '《实用主义》第 6 讲（1907）',
          commentary: '把真理从博物馆玻璃罩里解放出来，变为活生生、动态检验的人类探索过程。',
        },
        {
          id: 'jam-q2',
          chinese: '相信生活值得过，这种信念本身就会有助于创造这个事实。',
          original: 'Believe that life is worth living and your belief will help create the fact.',
          originalLang: '英语',
          source: '《信仰的意志》（1896）',
          commentary: '在面对未定之局时，信任与勇气往往参与塑造了最终的现实结果。',
        },
      ],
      works: [
        {
          title: '《实用主义》',
          originalTitle: 'Pragmatism: A New Name for Some Old Ways of Thinking',
          year: '1907',
          description: '通俗明朗、充满机智幽默的哲学演讲录，初学者阅读体验极佳。',
        },
        {
          title: '《心理学原理》',
          originalTitle: 'The Principles of Psychology',
          year: '1890',
          description: '现代科学心理学与“意识流”概念的开山巨著。',
        },
      ],
      furtherReading: '推荐读《实用主义》第 2 讲与第 6 讲，感受与欧陆深沉风格截然不同的清爽智慧。',
    },
    argumentGraph: {
      title: '詹姆斯实用主义“真理兑现”论证结构',
      subtitle: '以现实经验后果澄清哲学伪问题并重构动态真理观',
      nodes: [
        {
          id: 'jm-p1',
          kind: 'premise',
          label: '许多形而上学争辩无现实差别',
          summary: '如果 A 与 B 在经验世界中产生一模一样的后果，两者其实等价。',
          detail: '沿袭皮尔士实用主义准则，清理空洞口水仗。',
        },
        {
          id: 'jm-p2',
          kind: 'premise',
          label: '意识是服务行动的流动过程',
          summary: '人类心智不是冷冰冰的相机，而是积极适应环境的工具。',
          detail: '达尔文进化论赋予了“思考为了行动”的新视角。',
        },
        {
          id: 'jm-i1',
          kind: 'inference',
          label: '真理须经经验长久检验',
          summary: '观念只有在不断引导我们成功应对新事实时才获得“兑现价值”。',
          detail: '拒绝一次性的终极绝对教条，拥抱开放纠错精神。',
        },
        {
          id: 'jm-c1',
          kind: 'conclusion',
          label: '实用主义动态真理与自由行动',
          summary: '真理是过程性的“行得通”；在悬而未决处我们有权怀抱积极信念。',
          detail: '奠定美国哲学最鲜明的务实、多元与民主气质。',
        },
        {
          id: 'jm-o1',
          kind: 'objection',
          label: '反驳：混淆“有用”与“为真”',
          summary: '罗素批评“让人安心的信念”可能完全违背客观事实。',
          detail: '提示需区分“心理慰藉实用性”与“经验预测可靠性”。',
        },
      ],
      edges: [
        { from: 'jm-p1', to: 'jm-i1', relation: 'supports' },
        { from: 'jm-p2', to: 'jm-i1', relation: 'supports' },
        { from: 'jm-i1', to: 'jm-c1', relation: 'derives' },
        { from: 'jm-o1', to: 'jm-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'hume', note: '承袭重经验后果与反对空洞抽象实体的经验论精神。' },
        { id: 'mill', note: '《实用主义》正是献给密尔的，呼应其开放、实验性的自由气质。' },
      ],
      influenced: [
        { id: 'husserl', note: '“意识流”观察深远启发了早期现象学对体验结构的分析。' },
        { id: 'wittgenstein', note: '后期“意义即使用”与詹姆斯的实践语境观形成跨洋共鸣。' },
      ],
    },
    keyTermIds: ['pragmatism', 'empiricism', 'leap-of-faith'],
  },
];

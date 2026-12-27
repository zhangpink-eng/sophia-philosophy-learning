import type { Philosopher } from '../../types/philosophy';

export const ENLIGHTENMENT_IDEALISM_PHILOSOPHERS: Philosopher[] = [
  {
    id: 'rousseau',
    name: '让-雅克·卢梭',
    foreignName: 'Jean-Jacques Rousseau',
    years: '1712 – 1778',
    origin: '日内瓦 / 巴黎',
    eraId: 'enlightenment-idealism',
    school: '启蒙运动 / 浪漫主义先驱',
    themes: ['political', 'ethics'],
    oneLineQuestion: '文明、科技与城市越来越繁荣，为什么现代人反而戴上了越来越多锁链与伪装？',
    tagline: '人生而自由，却无往不在枷锁之中：公意契约与自然本真',
    tags: ['社会契约', '公意', '人民主权'],
    layer1: {
      anxiety:
        '当全巴黎的启蒙沙龙都在举杯高呼“科学进步将带来天堂”时，这位敏感叛逆的日内瓦浪子却写下一篇石破天惊的论文：文明的进步常常同时伴随虚荣、攀比、阶级不公与道德腐化！人类怎样才能既享受共同体文明，又不把自己的自由拱手让给暴君？',
      analogyTitle: '从“在乎别人眼光的演出”回到“自己立法的公民”',
      analogy:
        '原始人独处森林时饿了摘果、困了睡草地，很少嫉妒别人。一旦人类学会圈地宣称“这是我的”，并开始整天盯着别人穿什么、挣多少，虚荣的枷锁便落在了脖子上。卢梭认为，解药不是爬回树上当野人，而是大家平等坐在一起，用[[general-will|公意]]制定共同遵守的法律——服从自己亲手参与立的法，就是真正的自由。',
      coreClaims: [
        '反驳霍布斯：[[state-of-nature|自然状态]]下的人并非互相厮杀的野兽，而是怀抱怜悯心的自由个体。',
        '私有制与盲目攀比（自尊爱 amour-propre）是社会不平等与异化的历史根源。',
        '“人生而自由，却无往不在枷锁之中”——唯有合法的[[social-contract|社会契约]]能重塑政治自由。',
        '主权在民：真正的法律源自追求公共福祉的[[general-will|公意]]，而非私人私利的简单相加。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '“公意”与“众意”的关键区分',
          content: [
            '卢梭提出政治哲学史上极深刻的一组区分：**众意（volonté de tous）**只是大家各自盘算私利后的投票加总（如富人想减税、商人想垄断）；而**公意（volonté générale）**则是每个人跳出私心、站在共同体整体与长远正义立场上的共同意志。',
            '唯有遵从公意，政治自由才不等于丛林自私——卢梭称之为“道德自由”，即**人真正成为自己欲望的主人，服从自己为自己立下的法则**。这句话后来像闪电般劈开了康德的《实践理性批判》！',
          ],
        },
        {
          title: '危险的双刃剑：“强迫他自由”',
          content: [
            '卢梭的激进热忱在现代史上产生了截然相反的两股影响：一边直接点燃了法国大革命《人权宣言》与康德的自由自律伦理；另一边，“若某人违背公意，就应强迫他自由”的危险措辞，也被批评为后来雅各宾派乃至极权主义者滥用的借口。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '谁有资格宣布自己掌握了真正的“公意”？',
          objection: '现代自由主义者（贡斯当、伯林、波普尔）警告：当现实政客宣称“我代表你们真正的公意”时，个人隐私、少数派权利与异议自由极易被彻底碾碎。',
          reply: '这促使后世宪政民主必须在“人民主权”之外加上硬性的个人基本权利护栏与司法审查机制。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'rou-q1',
          chinese: '人生而自由，却无往不在枷锁之中。',
          original: 'L’homme est né libre, et partout il est dans les fers.',
          originalLang: '法语',
          source: '《社会契约论》第 1 卷第 1 章（1762）',
          commentary: '现代政治思想最激越的开篇宣言之一，至今仍震撼着每一位反思制度与自由的读者。',
        },
        {
          id: 'rou-q2',
          chinese: '服从人们为自己规定的法律，就是自由。',
          original: 'L’obéissance à la loi qu’on s’est prescrite est liberté.',
          originalLang: '法语',
          source: '《社会契约论》第 1 卷第 8 章',
          commentary: '自由不是“想干嘛干嘛”的动物冲动，而是理性自律——康德把这句政治格言直接铸造成了道德哲学的黄金心法。',
        },
      ],
      works: [
        {
          title: '《社会契约论》',
          originalTitle: 'Du contrat social',
          year: '1762',
          description: '提出人民主权与公意学说，直接塑造了现代共和主义与大革命精神。',
        },
        {
          title: '《论人类不平等的起源和基础》',
          originalTitle: 'Discours sur l’origine de l’inégalité',
          year: '1755',
          description: '以震撼人心的社会批判视野追溯私有制、虚荣与异化的诞生。',
        },
      ],
      furtherReading: '据说连作息精密如钟表的康德，当年读到卢梭的《爱弥儿》时竟沉迷到破例忘记了每日下午散步！',
    },
    argumentGraph: {
      title: '卢梭“从自然自由到公意自由”契约链',
      subtitle: '破解“文明带来不平等与枷锁”的政治合法性方案',
      nodes: [
        {
          id: 'rs-p1',
          kind: 'premise',
          label: '文明伴随虚荣与不平等',
          summary: '私有制与社会比较使人陷入他者凝视与阶级奴役。',
          detail: '反对把人性暴戾简单归咎于“原始自然状态”。',
        },
        {
          id: 'rs-p2',
          kind: 'premise',
          label: '强权不产生合法权利',
          summary: '哪怕最强的暴君，若只凭武力逼人屈服，也绝无正当统治权。',
          detail: '合法政治联合必须既保护每个人，又使人如初般自由。',
        },
        {
          id: 'rs-i1',
          kind: 'inference',
          label: '以公意替代私人专断',
          summary: '每个人把权利交给全体共同体，作为公民平等参与立法。',
          detail: '服从共同立法的公意，实质上只是服从理性的自己。',
        },
        {
          id: 'rs-c1',
          kind: 'conclusion',
          label: '人民主权与道德自由',
          summary: '主权不可转让、不可分割；公民在法治共和中重获高阶自由。',
          detail: '直接启发康德自律伦理与现代民主主权观念。',
        },
        {
          id: 'rs-o1',
          kind: 'objection',
          label: '反驳：多数暴政与公意滥用',
          summary: '自由主义警惕抽象“公意”名义下吞噬少数派与个体自由。',
          detail: '提示须以基本人权宪章平衡民主主权。',
        },
      ],
      edges: [
        { from: 'rs-p1', to: 'rs-i1', relation: 'supports' },
        { from: 'rs-p2', to: 'rs-i1', relation: 'supports' },
        { from: 'rs-i1', to: 'rs-c1', relation: 'derives' },
        { from: 'rs-o1', to: 'rs-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'hobbes', note: '反驳其将自然状态等同于战争，重写社会契约逻辑。' },
        { id: 'locke', note: '承继天赋自由与同意理论，却把财产权置于公意审视之下。' },
      ],
      influenced: [
        { id: 'kant', note: '卢梭的“平等尊严与自我立法自由”直接重塑了康德的道德哲学核心。' },
        { id: 'marx', note: '其对私有制与社会异化的犀利解剖成为历史唯物主义的重要前奏。' },
      ],
    },
    relatedExperiments: ['veil-of-ignorance'],
    keyTermIds: ['general-will', 'social-contract', 'state-of-nature'],
  },
  {
    id: 'kant',
    name: '伊曼努尔·康德',
    foreignName: 'Immanuel Kant',
    years: '1724 – 1804',
    origin: '普鲁士 · 哥尼斯堡',
    eraId: 'enlightenment-idealism',
    school: '德国古典哲学（先验唯心论）',
    themes: ['epistemology', 'ethics', 'ontology', 'political'],
    oneLineQuestion: '科学铁律与人类自由意志如何同时成立？我们对世界的认识，有没有自带“人类滤镜”？',
    tagline: '西方哲学的分水岭：哥白尼式革命、物自体与绝对命令',
    tags: ['哥白尼革命', '物自体', '绝对命令'],
    flagshipDiagramId: 'kant-epistemology',
    flagshipDiagramTitle: '康德先验认识论加工厂：感性直观、知性范畴与物自体边界',
    layer1: {
      anxiety:
        '这位一辈子几乎没离开过哥尼斯堡小镇的教授，心里同时燃着两团猛火：头上灿烂的星空（牛顿物理学的确定性刚被休谟怀疑论炸出大洞），以及心中崇高的道德律（如果宇宙真全是机械因果，人还有自由意志与道德尊严吗？）。康德耗费十一年沉思，筑起西方哲学史上最壮丽的枢纽大桥！',
      analogyTitle: '戴着一副永远摘不下来的“蓝绿色认知眼镜”',
      analogy:
        '过去哲学总认为：知识就是心灵被动地像镜子一样映照客观世界。康德反其道而行之（就像哥白尼把“太阳绕地球”反转为“地球绕太阳”）：**我们的心灵天生戴着一副“时空与因果”的加工眼镜！** 你看到的世界之所以井然有序、服从几何与因果，正是因为一切经验原料必须先通过你心灵的[[a-priori|先验]]加工厂——但你也因此永远看不见摘掉眼镜后的[[noumenon|物自体]]！',
      coreClaims: [
        '哥白尼式革命：不是心灵符合对象，而是对象必须符合人类心灵的先天认知结构。',
        '解答“[[synthetic-a-priori|先天综合判断]]如何可能”：感性提供“时空直观形式”，知性提供“十二范畴”（含因果律）。',
        '划定认识边界：我们只能认识[[phenomenon|现象]]界，无法认识[[noumenon|物自体]]——限制知识，正是为了给信仰与自由留出地盘。',
        '义务论道德的核心是[[categorical-imperative|绝对命令]]：只按你同时能愿意它成为普遍法则的准则行动，且**绝不把人仅仅当作手段**！',
      ],
    },
    layer2: {
      sections: [
        {
          title: '终结两百年欧陆唯理论 vs. 英国经验论之战',
          content: [
            '康德用一句话优雅统一了双方：“**思维无内容是空的，直观无概念是盲的。**” 休谟是对的——单凭经验确实找不到因果必然性；唯理论也是对的——人类确实带有先于经验的形式。但这些先天形式不是“出生就记住的现成知识点”，而是心灵组织一切经验的**操作系统**！',
          ],
        },
        {
          title: '义务论的双重铁律：人的尊严无价',
          content: [
            '不像[[utilitarianism|功利主义]]那样计算“牺牲一个人能不能救五个人”，康德坚决认为：人拥有内在的尊严而非市场价格。道德的价值在于**出于纯粹的义务动机**，而非讨好他人或计算收益。',
            '他的第二表述响彻现代人权史：“无论对你自己还是对任何其他人，永远不要仅仅把人性当作手段，而要同时当作**目的本身**。”',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '如果物自体不可知，康德怎么知道“它在引起我们的感官杂多”？',
          objection: '雅各比辛辣指出康德的致命矛盾：“没有物自体这个预设，我进不了康德体系的大门；可带着它，我又没法待在康德体系里面！” 因为说“物自体引起了感觉”，本身就偷偷把“因果范畴”用到了物自体上。',
          reply: '这一尖锐张力直接点燃了费希特、谢林与黑格尔，推动德国古典哲学果断拆掉“不可知物自体”的栅栏！而在伦理方面，“哪怕为了救躲在家里被追杀的朋友也不能撒谎”的极端刚性，也让现代伦理学家反复与功利主义进行权衡。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'kan-q1',
          chinese: '有两样东西，越是持久而深入地思考，就越使心灵充满常新而日增的敬畏：那就是头上的灿烂星空，和心中的道德法则。',
          original: 'Der bestirnte Himmel über mir und das moralische Gesetz in mir.',
          originalLang: '德语',
          source: '《实践理性批判》结论（1788）',
          commentary: '这句铭刻在康德墓碑上的名言，浓缩了启蒙理性对科学秩序与人类自由尊严的双重礼赞。',
        },
        {
          id: 'kan-q2',
          chinese: '启蒙就是人类脱离自己加之于自己的不成熟状态。敢于运用你自己的理智吧！',
          original: 'Sapere aude! Habe Mut, dich deines eigenen Verstandes zu bedienen!',
          originalLang: '拉丁语 / 德语',
          source: '《答复这个问题：什么是启蒙运动？》（1784）',
          commentary: '人类成熟不在于记住多少知识，而在于鼓起勇气自己独立思考与判断。',
        },
        {
          id: 'kan-q3',
          chinese: '你的行动，要使你把你自己人身中的人性，和其他任何人人身中的人性，在任何时候都同样看作是目的，永远不能只看作手段。',
          original: 'Handle so, daß du die Menschheit... jederzeit zugleich als Zweck, niemals bloß als Mittel brauchst.',
          originalLang: '德语',
          source: '《道德形而上学奠基》（1785）',
          commentary: '现代人权尊严、医学知情同意与反剥削伦理最坚固的哲学基石。',
        },
      ],
      works: [
        {
          title: '《纯粹理性批判》',
          originalTitle: 'Kritik der reinen Vernunft',
          year: '1781 / 1787',
          description: '西方认识论史上最巍峨的高峰之一，彻底重构了科学、空间、时间与形而上学边界。',
        },
        {
          title: '《实践理性批判》与《道德形而上学奠基》',
          originalTitle: 'Critique of Practical Reason / Groundwork',
          year: '1785 / 1788',
          description: '建立义务论道德体系、绝对命令与自由自律原则的经典双璧。',
        },
      ],
      furtherReading: '初学者切勿硬啃《纯粹理性批判》第一版，建议从《道德形而上学奠基》与《未来形而上学导论》起步！',
    },
    argumentGraph: {
      title: '康德的哥白尼式革命与双界协调论证',
      subtitle: '同时拯救牛顿科学必然性与人类道德自由尊严',
      nodes: [
        {
          id: 'kt-p1',
          kind: 'premise',
          label: '休谟证伪纯经验必因果',
          summary: '经验只能提供偶然联结，无法解释数学与物理为何具备普遍必然性。',
          detail: '同时，纯粹唯理论若越界谈论灵魂与上帝，必然陷入“二律背反”。',
        },
        {
          id: 'kt-p2',
          kind: 'premise',
          label: '心灵具备先验形式结构',
          summary: '时空是感性的先天直观形式，因果等十二范畴是知性的整合模具。',
          detail: '如同操作系统，它们先于具体经验使经验变得有序可理解。',
        },
        {
          id: 'kt-i1',
          kind: 'inference',
          label: '现象界服从因果，物自体容许自由',
          summary: '科学知识严格适用于加工后的现象界；人作为道德主体同时隶属本体自由界。',
          detail: '因此因果决定论与道德自由不再彼此扼杀。',
        },
        {
          id: 'kt-c1',
          kind: 'conclusion',
          label: '先天综合知识与绝对命令',
          summary: '理性为自然立法（科学），也为自己立法（道德自律与人性目的）。',
          detail: '完成西方哲学史最伟大的范式转折。',
        },
        {
          id: 'kt-o1',
          kind: 'objection',
          label: '反驳：物自体矛盾与刚性道德',
          summary: '黑格尔批判不可知物自体是虚设；功利主义批判“绝不撒谎”不顾现实惨剧。',
          detail: '直接催生德国观念论后续大爆发与现代义务论修正。',
        },
      ],
      edges: [
        { from: 'kt-p1', to: 'kt-i1', relation: 'supports' },
        { from: 'kt-p2', to: 'kt-i1', relation: 'supports' },
        { from: 'kt-i1', to: 'kt-c1', relation: 'derives' },
        { from: 'kt-o1', to: 'kt-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'hume', note: '因果与归纳怀疑惊醒康德，促成《纯粹理性批判》。' },
        { id: 'rousseau', note: '“自我立法即自由”的思想直接化作康德伦理学的核心。' },
        { id: 'leibniz', note: '早期深受大陆唯理论熏陶，后来为其划定理性边界。' },
      ],
      influenced: [
        { id: 'fichte', note: '激进发展康德实践主体性，取消不可知的物自体。' },
        { id: 'hegel', note: '将康德静止的先验范畴转化为动态演化的历史辩证法。' },
        { id: 'schopenhauer', note: '将不可知物自体直接解码为盲目的生存意志。' },
        { id: 'rawls', note: '罗尔斯明确自称其《正义论》是“康德式建构主义”在政治中的当代复活。' },
      ],
    },
    relatedExperiments: ['trolley-problem', 'veil-of-ignorance'],
    keyTermIds: ['a-priori', 'synthetic-a-priori', 'noumenon', 'categorical-imperative', 'phenomenon'],
  },
  {
    id: 'fichte',
    name: '约翰·戈特利布·费希特',
    foreignName: 'Johann Gottlieb Fichte',
    years: '1762 – 1814',
    origin: '德意志 · 耶拿 / 柏林',
    eraId: 'enlightenment-idealism',
    school: '德国古典哲学（主观唯心论）',
    themes: ['ontology', 'ethics', 'political'],
    oneLineQuestion: '如果自由是最崇高的，我们为什么还要容忍背后那个冷冰冰、不可知的“物自体”牵制自己？',
    tagline: '行动高于存在：以“绝对自我”点燃浪漫主义与黑格尔辩证火种',
    tags: ['绝对自我', '非我', '行动哲学'],
    layer1: {
      anxiety:
        '费希特一读完康德的《实践理性批判》，热血瞬间沸腾！但他也敏锐盯上了康德体系的裂口：凭什么留一个摸不着的“物自体”在外面限制人类？他宣告，你选择相信“自由”还是“决定论”，取决于**你选择做一个怎样的人**——要么甘当被外物推着走的木偶，要么成为主动创造世界的能动主体！',
      analogyTitle: '登山者必须借着岩壁的阻力才能往上攀登',
      analogy:
        '如果你是一个纯粹的灵魂，漂浮在毫无阻力的太空里，你根本不知道自己的力量有多大，也谈不上勇敢和道德。因此，[[ich|自我]]必须给自己设定一个障碍——外部的困难、物质世界、他人的阻力（“非我”）。正是通过一次次克服阻力，自我才真正认识并实现了自己的自由！',
      coreClaims: [
        '取消不可知的[[noumenon|物自体]]：一切现实皆源自能动实践的[[ich|绝对自我]]。',
        '知识学三原则：自我设定自我（正）→ 自我设定非我（反）→ 自我与非我相互限制（合）。',
        '首创“正—反—合”三段式辩证推进模型，直接启发黑格尔。',
        '主体性的觉醒离不开“承认（Anerkennung）”：只有在遇到另一个自由的他人时，人才能真正成为完整的人。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '行动先于静态的存在',
          content: [
            '传统哲学总爱说“因为先有一件事物（存在），然后它才去行动”。费希特却颠覆了整个语序：对于心灵而言，**“本原行动（Tathandlung）”就是存在本身**！你并非先是一块静物再偶尔决定思想；你的自我恰恰是在不断觉醒、反抗与创造的行动中生成的。',
          ],
        },
        {
          title: '“呼召与相互承认”：自我不是孤岛',
          content: [
            '许多人误把费希特嘲笑为“狂妄地认为我自己创造了太阳月亮”。其实他反复强调：“**没有他人，就没有真正的自我！**” 一个人之所以能意识到自己是自由的，是因为外部另一个自由主体“呼召”并尊重了他的权利。这一“承认理论”直接催生了黑格尔的主奴辩证法与当代政治哲学。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '如果自然界只是“非我”的障碍，大自然自身的生命与美去哪了？',
          objection: '谢林与黑格尔批评费希特对大自然太过霸道，把高山大海单纯降格为“给人类操练道德的沙袋”。',
          reply: '这促使谢林补上了自然哲学，最终由黑格尔将主观精神、自然与客观历史统一为壮阔的绝对精神辩证法。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'fic-q1',
          chinese: '一个人选择什么样的哲学，取决于他是一个什么样的人。',
          original: 'Was für eine Philosophie man wähle, hängt sonach davon ab, was man für ein Mensch ist.',
          originalLang: '德语',
          source: '《知识学第一导论》（1797）',
          commentary: '哲学并非毫无温度的纯逻辑计算，而深刻映照着我们对自由、责任与尊严的根本抉择。',
        },
      ],
      works: [
        {
          title: '《全部知识学的基础》',
          originalTitle: 'Grundlage der gesamten Wissenschaftslehre',
          year: '1794',
          description: '连接康德与黑格尔之间不可或缺的枢纽杰作，彻底点燃耶拿浪漫主义思想爆炸。',
        },
      ],
      furtherReading: '建议着重阅读《知识学第一导论》与《人的使命》，体会费希特如演说家般激越的自由呼唤。',
    },
    argumentGraph: {
      title: '费希特“自我—非我”辩证三原则',
      subtitle: '以能动实践主体拆除物自体壁垒',
      nodes: [
        {
          id: 'fc-p1',
          kind: 'premise',
          label: '物自体预设自相矛盾',
          summary: '在意识之外假设一个引发感觉的不可知实体违反康德自身限制。',
          detail: '哲学必须找到唯一不依赖他物的实践第一原则。',
        },
        {
          id: 'fc-p2',
          kind: 'premise',
          label: '正题：自我设定自身',
          summary: '自我意识并非被动接收的物，而是“自我确立”的纯行动（Tathandlung）。',
          detail: '它是一切判断与伦理责任的活源头。',
        },
        {
          id: 'fc-i1',
          kind: 'inference',
          label: '反题：自我设定非我以获阻力',
          summary: '若无客观阻力与他者承认，自由便只是空虚的幻想。',
          detail: '自我与非我在有限经验中相互规定、持续克服。',
        },
        {
          id: 'fc-c1',
          kind: 'conclusion',
          label: '合题：动态自由与相互承认',
          summary: '通过不断战胜阻力与尊重他人自由，人类无限逼近道德完满。',
          detail: '首创辩证三段式，直接为黑格尔体系铺平大道。',
        },
        {
          id: 'fc-o1',
          kind: 'objection',
          label: '反驳：自然界被工具化',
          summary: '谢林指出自然本身拥有独立创造力，而非仅是自我的陪练沙袋。',
          detail: '推动德国古典哲学走向客观唯心主义与绝对精神。',
        },
      ],
      edges: [
        { from: 'fc-p1', to: 'fc-i1', relation: 'supports' },
        { from: 'fc-p2', to: 'fc-i1', relation: 'supports' },
        { from: 'fc-i1', to: 'fc-c1', relation: 'derives' },
        { from: 'fc-o1', to: 'fc-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'kant', note: '以康德的道德自由与实践理性优先为核心，彻底推翻物自体。' },
      ],
      influenced: [
        { id: 'hegel', note: '直接承袭“正—反—合”推进节奏与“主体间承认”理论。' },
        { id: 'sartre', note: '萨特“人是自己的自由选择与行动”遥遥呼应费希特的行动哲学。' },
      ],
    },
    keyTermIds: ['ich', 'noumenon', 'dialectic'],
  },
  {
    id: 'hegel',
    name: '格奥尔格·黑格尔',
    foreignName: 'Georg Wilhelm Friedrich Hegel',
    years: '1770 – 1831',
    origin: '德意志 · 斯图加特 / 耶拿 / 柏林',
    eraId: 'enlightenment-idealism',
    school: '德国古典哲学（绝对唯心论）',
    themes: ['ontology', 'epistemology', 'political', 'ethics'],
    oneLineQuestion: '人类历史是一连串毫无意义的蠢事与屠杀，还是理性与自由在冲突中不断螺旋上升的史诗？',
    tagline: '哲学体系的终极高峰：辩证法、扬弃、主奴之争与绝对精神',
    tags: ['辩证法', '扬弃', '主奴辩证法'],
    flagshipDiagramId: 'hegel-dialectic',
    flagshipDiagramTitle: '黑格尔辩证法螺旋：正—反—合的扬弃演化与主奴辩证法',
    layer1: {
      anxiety:
        '康德把真理锁死在“现象”这边，留给人类一堆冷冰冰的静止范畴；浪漫派又把历史看成感伤的废墟。1806 年耶拿炮声隆隆之际，黑格尔望见策马经过的拿破仑，觉得自己看见了“骑在马背上的世界精神”。他雄心万丈地要把**全部自然、逻辑、历史、艺术、宗教与哲学**编织成一部活生生自我进化的宏伟史诗！',
      analogyTitle: '花蕾、花朵与果实不是敌人，而是同一棵树的生长',
      analogy:
        '花朵盛开时会把花蕾“顶破否定”掉，结成果实时花瓣又会凋谢——你能说花蕾错了、花朵错了，只有果实才对吗？错！它们缺一不可，每一个阶段都否定了上一阶段的片面性，同时又**保存并提升了它的精华**。这就是黑格尔的[[aufhebung|扬弃]]（Aufhebung）：矛盾不是灾难，而是世界前进的发动机！',
      coreClaims: [
        '真理是全体，且必须在时间与历史的展开中自我完成（[[geist|绝对精神]]）。',
        '辩证运动遵循**正题 → 反题冲突 → 综合[[aufhebung|扬弃]]**的螺旋上升结构。',
        '[[master-slave|主奴辩证法]]：人类自我意识诞生于争夺承认的生死搏斗，最终劳动者反超依赖享乐的主人。',
        '“历史是自由意识不断进展的历程”，每个时代都有其特定的历史局限与合理性。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '打破静止逻辑：把时间与矛盾请进理性殿堂',
          content: [
            '传统逻辑最怕矛盾，认为遇到矛盾就说明推理失败了。黑格尔却大胆宣告：**现实本身就充满内在矛盾，正因为一个概念或制度不够完整、必然暴露出自身的反面，历史才会被迫跃升到更高一层！**',
            '在《精神现象学》著名的[[master-slave|主奴辩证法]]中，两个自我意识拼命渴望被对方承认，一方怕死屈服沦为奴隶，另一方赢得尊位成为主人。但讽刺的反转随即发生：主人只顾享受、脱离实践，渐渐依赖奴隶而失去独立；奴隶则在日复一日改造物质的艰难劳动中，塑造了真正的技能、纪律与自我意识！',
          ],
        },
        {
          title: '“现实的都是合乎理性的”——被误读最多的名言',
          content: [
            '很多人指责黑格尔是在替普鲁士专制歌功颂德，其实德语的“现实（wirklich）”特指**经受历史检验、内含必然规律的实在**，而非眼前随便一桩腐败丑闻（偶然实存）。相反，正因为他宣称历史必然不断自我否定与前进，他的左手边立刻走出了激进批判的马克思，右手边则走出了彻底反叛体系的克尔凯郭尔与叔本华。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '宏大历史叙事会不会碾碎活生生的个体痛苦？',
          objection: '克尔凯郭尔尖锐嘲讽：“黑格尔盖起了一座宏伟的宇宙宫殿，自己却住在旁边的狗窝里！” 个人真实的悲欢与焦虑在宏大的“世界精神”面前沦为了微不足道的注脚；波普尔更痛斥“历史必然规律论”为现代极权主义提供温床。',
          reply: '尽管黑格尔的“历史终结论”争议极大，但现代哲学几乎全都继承了他的核心洞察——**人类理性、道德与语言不是悬空的永恒雕塑，而是在历史与社会互动中共同演化出来的。**',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'heg-q1',
          chinese: '密涅瓦的猫头鹰要等黄昏降临才会起飞。',
          original: 'Die Eule der Minerva beginnt erst mit der einbrechenden Dämmerung ihren Flug.',
          originalLang: '德语',
          source: '《法哲学原理》序言（1820）',
          commentary: '哲学总是在一个时代即将成熟落幕时，才姗姗来迟地总结并看清它的全貌——它善于理解刚刚发生的历史，而非充当预言家。',
        },
        {
          id: 'heg-q2',
          chinese: '凡是合乎理性的东西都是现实的，凡是现实的东西都是合乎理性的。',
          original: 'Was vernünftig ist, das ist wirklich; und was wirklich ist, das ist vernünftig.',
          originalLang: '德语',
          source: '《法哲学原理》序言',
          commentary: '提醒我们透过混乱偶然的表象，去洞察历史与社会结构背后的深层理性演化。',
        },
      ],
      works: [
        {
          title: '《精神现象学》',
          originalTitle: 'Phänomenologie des Geistes',
          year: '1807',
          description: '堪称人类意识成长的壮丽《奥德赛》，以主奴辩证法震撼整个现代思想史。',
        },
        {
          title: '《逻辑学》与《法哲学原理》',
          originalTitle: 'Science of Logic / Philosophy of Right',
          year: '1812 / 1820',
          description: '分别阐述纯范畴辩证运动，以及家庭、市民社会与现代伦理国家。',
        },
      ],
      furtherReading: '直接硬读《精神现象学》极易劝退，建议先通过主奴辩证法与《历史哲学》导言感受黑格尔的气象。',
    },
    argumentGraph: {
      title: '黑格尔“辩证扬弃与自由展开”逻辑结构',
      subtitle: '以矛盾为动力推动概念与历史螺旋上升',
      nodes: [
        {
          id: 'hg-p1',
          kind: 'premise',
          label: '孤立概念皆具片面性',
          summary: '任何单一抽象的观念或制度（正题）都会在推至极致时暴露内在匮乏。',
          detail: '如“纯存在”因毫无规定而自动滑向“纯无”。',
        },
        {
          id: 'hg-p2',
          kind: 'premise',
          label: '反题激化内在张力',
          summary: '对立面的出现并非外来的意外，而是正题自身逻辑的必然反转。',
          detail: '如主人在统治中陷入依赖，奴隶在劳作中觉醒独立。',
        },
        {
          id: 'hg-i1',
          kind: 'inference',
          label: '通过 Aufhebung（扬弃）综合',
          summary: '取消双方各自片面性，同时保留其合理核心，跃升至更高层级。',
          detail: '新的合题又会成为下一轮螺旋的新起点，直至走向全面自知。',
        },
        {
          id: 'hg-c1',
          kind: 'conclusion',
          label: '历史即自由之自我实现',
          summary: '绝对精神经由自然、历史与人类社会制度逐步认识并实现自由。',
          detail: '为马克思、存在主义、法兰克福学派与当代承认政治铺开宏大舞台。',
        },
        {
          id: 'hg-o1',
          kind: 'objection',
          label: '反驳：宏大体系压抑个体',
          summary: '克尔凯郭尔抗议遗忘孤独个体；波普尔抨击历史决定论；马克思批判头足倒置。',
          detail: '19 世纪全部哲学几乎都是一场“走出黑格尔”的壮烈反叛！',
        },
      ],
      edges: [
        { from: 'hg-p1', to: 'hg-i1', relation: 'supports' },
        { from: 'hg-p2', to: 'hg-i1', relation: 'supports' },
        { from: 'hg-i1', to: 'hg-c1', relation: 'derives' },
        { from: 'hg-o1', to: 'hg-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'heraclitus', note: '盛赞“对立统一与生成”为自己辩证逻辑学的古代根基。' },
        { id: 'kant', note: '打破现象/物自体僵局，让先验理性在历史中动态演化。' },
        { id: 'fichte', note: '吸收“正—反—合”推进律与主体间相互承认理论。' },
      ],
      influenced: [
        { id: 'marx', note: '颠倒其唯心辩证法，用物质生产关系改写为历史唯物主义。' },
        { id: 'kierkegaard', note: '因痛斥黑格尔体系抹杀个体真实选择而开启存在主义革命。' },
        { id: 'schopenhauer', note: '极度反感其理性乐观主义，针锋相对推出盲目意志哲学。' },
        { id: 'sartre', note: '“他者即地狱”的目光争夺战直接脱胎于黑格尔主奴承认分析。' },
      ],
    },
    keyTermIds: ['dialectic', 'aufhebung', 'geist', 'master-slave', 'alienation'],
  },
];

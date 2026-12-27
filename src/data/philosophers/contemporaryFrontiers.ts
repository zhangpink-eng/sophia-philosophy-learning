import type { Philosopher } from '../../types/philosophy';

export const CONTEMPORARY_FRONTIERS_PHILOSOPHERS: Philosopher[] = [
  {
    id: 'beauvoir',
    name: '西蒙娜·德·波伏娃',
    foreignName: 'Simone de Beauvoir',
    years: '1908 – 1986',
    origin: '法国 · 巴黎',
    eraId: 'contemporary-frontiers',
    school: '存在主义女性主义',
    themes: ['ethics', 'political', 'ontology'],
    oneLineQuestion: '“女性天生更柔弱、更适合照顾家庭”——这究竟是生物学事实，还是历史强加的剧本？',
    tagline: '女人不是天生的，而是变成的：拆解“第一性主体 vs. 绝对他者”神话',
    tags: ['第二性', '存在主义', '性别建构'],
    flagshipDiagramId: 'beauvoir-other',
    flagshipDiagramTitle: '波伏娃的“主体 vs. 绝对他者”建构模型',
    layer1: {
      anxiety:
        '1946 年，刚刚准备写自传的波伏娃突然停下笔问自己：“作为一名女性，我究竟拥有怎样的独特处境？” 她震惊地发现：几千年的文学、哲学、医学和法律都默认**“男性”等于“标准人类”**，而把占人类一半的女性定义为偏离标准的[[second-sex|“第二性”]]——就像太阳系里围着太阳转的行星！',
      analogyTitle: '从出生那一刻就开始运转的“剧本工厂”',
      analogy:
        '小男孩跌倒时大人说“男子汉要勇敢去探索世界”，小女孩哭泣时大人说“女孩子要文静听话、打扮漂亮”。并不是大脑天生写好了谁该冒险、谁该忍让，而是社会从玩具、童话、教育到婚姻，一步步把原本同样拥有自由无限可能的孩子，**塑造成“主体（一）”与“依附的他者（二）”**。',
      coreClaims: [
        '“女人不是天生的，而是变成的。”——生理差异并不自动决定社会地位与命运。',
        '历史上男性垄断了自我定义为**“绝对主体（One）”**的权力，将女性固定为**“绝对他者（Other）”**。',
        '女性往往被困于维持现状的“内在性（immanence）”，唯有经由独立工作、教育与公共参与才能夺回自由“超越性（transcendence）”。',
        '真正的男女平等绝非让女性抹平差异去模仿传统男性霸权，而是双方彼此承认对方为**自由、平等的独立主体**！',
      ],
    },
    layer2: {
      sections: [
        {
          title: '如何把萨特的“存在先于本质”推向最深处？',
          content: [
            '许多后世学者误将波伏娃视为萨特的“追随者”，其实她不仅参与铸造了存在主义核心概念，更犀利**修正了萨特过度绝对的自由观**！萨特喊出“人无论在何种处境下都绝对自由”，波伏娃却冷静指出：当法律剥夺受教育权、经济迫使依附婚姻、文化不断羞辱主体野心时，“处境（situation）”会剧烈压缩真实的自由空间。',
            '正因如此，她在《模糊的伦理学》里强调：**我的自由与他人的自由密不可分**——如果不致力于解放受压迫的他人，个人式的自由也终将陷入自私与孤立。',
          ],
        },
        {
          title: '跨时代的回响：今天为什么还要读《第二性》？',
          content: [
            '波伏娃既反驳保守派对“贤妻良母天职”的本质论说教，也提醒现代社会警惕新的隐性规训：当职场要求女性“既要拼事业又要独自扛起全部育儿与美貌焦虑”时，旧他者剧本不过换上了一件更精致的现代外衣。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '后续女性主义者批评她是否过于贬低母职与“内在性”？',
          objection: '部分关怀伦理学家与后期女性主义者认为，波伏娃将育儿、家务等照料劳动刻画得略显灰暗压抑，仿佛只有在外建功立业才算“高贵的超越”。',
          reply: '波伏娃真正的靶心从来不是“温柔与照料本身”，而是**“被剥夺选择权、强制只准承担照料”**——如果男性与女性都能自由选择兼顾照料与创造，内在性与超越性便不再是对立枷锁。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'bea-q1',
          chinese: '女人不是天生的，而是变成的。',
          original: 'On ne naît pas femme : on le devient.',
          originalLang: '法语',
          source: '《第二性》第 2 卷开篇（1949）',
          commentary: '20 世纪最具爆发力的哲学名言之一，一句话掀翻了几千年“天生如此”的性别宿命论。',
        },
        {
          id: 'bea-q2',
          chinese: '他（男性）是主体，是绝对；她（女性）则是他者。',
          original: 'Il est le Sujet, il est l’Absolu : elle est l’Autre.',
          originalLang: '法语',
          source: '《第二性》导言（1949）',
          commentary: '精准揭示语言与文化中隐蔽的不对称权力结构：并非互补的“左右对称”，而是主体与客体的失衡。',
        },
      ],
      works: [
        {
          title: '《第二性》',
          originalTitle: 'Le Deuxième Sexe',
          year: '1949',
          description: '横跨生物学、精神分析、历史神话与文学的宏伟巨著，现代女性主义第一圣经。',
        },
        {
          title: '《模糊的伦理学》',
          originalTitle: 'Pour une morale de l’ambiguïté',
          year: '1947',
          description: '将存在主义自由落地为面向具体处境与他者解放的伦理指南。',
        },
      ],
      furtherReading: '推荐先读《第二性》导言与第 2 卷“童年”章节，你会惊叹她早在 1949 年就洞穿了今天的几乎全部性别争议。',
    },
    argumentGraph: {
      title: '波伏娃“建构第二性与双向自由承认”论证',
      subtitle: '以处境化的存在主义剖析性别他者化机制',
      nodes: [
        {
          id: 'bv-p1',
          kind: 'premise',
          label: '存在先于本质（无固定天性）',
          summary: '生物学事实只有经过社会文化与制度解释，才被赋予价值意义。',
          detail: '拒绝把社会分工偷换为“永恒自然规律”。',
        },
        {
          id: 'bv-p2',
          kind: 'premise',
          label: '历史将女性设为绝对他者',
          summary: '男性自居“人类标准”，通过教育、神话与经济依赖将女性固定于内在性。',
          detail: '自由受限于具体历史与制度“处境”。',
        },
        {
          id: 'bv-i1',
          kind: 'inference',
          label: '独立与公共行动重夺超越性',
          summary: '经济独立、平等教育与拒绝自欺，是打破他者地位的现实条件。',
          detail: '呼唤双方走出互相奴役的旧主奴模式。',
        },
        {
          id: 'bv-c1',
          kind: 'conclusion',
          label: '彼此承认对方的自由主体性',
          summary: '唯有双方都既能温柔联结又能自由筹划，才实现真正的平等之爱。',
          detail: '开创现代女性主义与交叉处境伦理学的广阔道路。',
        },
        {
          id: 'bv-o1',
          kind: 'objection',
          label: '反驳：照料与母职价值重估',
          summary: '后期关怀伦理强调不应将家庭照料矮化为缺乏意义的“内在性”。',
          detail: '努斯鲍姆等当代学者进一步将脆弱与照料纳入正义核心。',
        },
      ],
      edges: [
        { from: 'bv-p1', to: 'bv-i1', relation: 'supports' },
        { from: 'bv-p2', to: 'bv-i1', relation: 'supports' },
        { from: 'bv-i1', to: 'bv-c1', relation: 'derives' },
        { from: 'bv-o1', to: 'bv-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'hegel', note: '借用主奴辩证法与“他者承认”剖析两性历史结构。' },
        { id: 'sartre', note: '共同发展存在主义，并以“具体处境”修正其绝对自由观。' },
        { id: 'mill', note: '呼应《妇女的屈从地位》对“假借天性剥夺教育机会”的锐利批判。' },
      ],
      influenced: [
        { id: 'nussbaum', note: '推动全球性别正义、反对剥夺女性真实能力与自由。' },
        { id: 'foucault', note: '预示了“身体、性别与正常标准皆受社会话语建构”的后结构主义视角。' },
      ],
    },
    keyTermIds: ['second-sex', 'existence-precedes-essence', 'bad-faith', 'master-slave'],
  },
  {
    id: 'arendt',
    name: '汉娜·阿伦特',
    foreignName: 'Hannah Arendt',
    years: '1906 – 1975',
    origin: '德国 / 美国 · 纽约',
    eraId: 'contemporary-frontiers',
    school: '政治现象学 / 共和主义',
    themes: ['political', 'ethics'],
    oneLineQuestion: '为什么一场吞噬数百万生命的惊天暴行，执行者往往只是彬彬有礼、认真上班的“普通人”？',
    tagline: '平庸之恶与公共行动：当人类停止独立思考，地狱便在办公桌上诞生',
    tags: ['平庸之恶', '积极生活', '极权主义'],
    flagshipDiagramId: 'arendt-banality',
    flagshipDiagramTitle: '阿伦特的“积极生活三层结构”与平庸之恶警示',
    layer1: {
      anxiety:
        '作为曾亲身逃离纳粹魔掌的犹太思想家，阿伦特在 1961 年前往耶路撒冷旁听纳粹高官艾希曼的审判。她原以为被告席上坐着一个青面獠牙的嗜血狂魔——结果却看见一个戴眼镜、说话全是官僚陈词滥调、满口“我只是严格遵守上级指令和交通调度”的小职员！这让她背脊发凉。',
      analogyTitle: '只会埋头填表、从不抬头看窗外的流水线会计',
      analogy:
        '想象一名勤恳的物流经理，每天精准优化列车时刻表、准点率 99.9%，逢人还吹嘘自己“敬业又守法”——他唯一的罪过，是从不愿意动脑子想想**“车厢里装的究竟是什么人，终点站究竟通往哪里？”** 这就是令人不寒而栗的[[banality-of-evil|平庸之恶]]。',
      coreClaims: [
        '[[banality-of-evil|平庸之恶]]：惊天暴行往往不需恶魔动机，只需普通人**停止思考、放弃独立判断**。',
        '区分[[vita-activa|积极生活]]三层级：**劳动**（维持生存消耗）→ **工作**（建造持久器物）→ **行动**（在自由公共空间中以言辞开创历史）。',
        '极权主义最恐怖的武器是摧毁人与人之间的公共空间，把活人压成孤立、互不信任的原子。',
        '人类最珍贵的希望叫做“诞生性（natality）”——每一个新生命的降临，都带着**重新开始**的奇迹力量。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '思考不是书呆子的消遣，而是最后的道德刹车',
          content: [
            '在《人的境况》与晚年《精神生活》中，阿伦特把“思考（Thinking）”重新请回了公共政治中心。她发现：艾希曼并不是智商低，而是**“极度缺乏想象他人处境的能力”**，只会机械套用组织套话。',
            '真正能阻止灾难的，往往不是平时满口崇高口号、却随风倒的“守规矩好人”，而是少数在全体疯狂时依然冷静问一句“**这件事我做得下去吗？我还愿不愿意跟这样一个自己共处？**”的清醒思考者。',
          ],
        },
        {
          title: '现代社会的危机：公共“行动”萎缩为纯消费劳动',
          content: [
            '阿伦特警告现代民主社会同样面临隐忧：当人们关上门各自刷手机挣钱、只关心“GDP 和我的钱包”，不再愿意走上公共广场进行真诚平等的辩论时，[[public-sphere|公共领域]]就会悄悄枯萎，极权或民粹强人便容易趁虚而入。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '历史新史料质疑：艾希曼真的是“毫无恶意的笨拙职员”吗？',
          objection: '后世历史学家发掘出艾希曼在阿根廷流亡期间的录音，证明他其实是一名狂热的反犹意识形态信徒，在法庭上只是在装无辜。',
          reply: '尽管具体历史人物的心理比审判席上更复杂，但阿伦特提炼出的“[[banality-of-evil|平庸之恶]]”作为**现代官僚系统与放弃思考之风险**的分析概念，依然具有穿透时代的震撼警示力！',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'are-q1',
          chinese: '最令人震惊的是，他并不显得邪恶，只是极度肤浅——一种无法思考的平庸。',
          original: 'It was not stupidity but thoughtlessness.',
          originalLang: '英语',
          source: '《艾希曼在耶路撒冷》（1963）',
          commentary: '把“恶”从哥特小说里的魔鬼面具下扯出，赤裸暴露在日常“不思考”的盲从之中。',
        },
        {
          id: 'are-q2',
          chinese: '没有人有权利服从。',
          original: 'Niemand hat das Recht zu gehorchen.',
          originalLang: '德语',
          source: '回应康德与纽伦堡原则之访谈名言（1964）',
          commentary: '在政治伦理中，每一个成年公民都必须为自己的默许与配合保留最终的良心否决权。',
        },
      ],
      works: [
        {
          title: '《艾希曼在耶路撒冷》',
          originalTitle: 'Eichmann in Jerusalem: A Report on the Banality of Evil',
          year: '1963',
          description: '20 世纪最引发轰动与争论的新闻哲学报告，永载政治伦理史册。',
        },
        {
          title: '《人的境况》',
          originalTitle: 'The Human Condition',
          year: '1958',
          description: '复兴古希腊公共行动精神，精准剖解劳动、工作与政治行动的三重维度。',
        },
      ],
      furtherReading: '想立刻读懂阿伦特的警示，强烈推荐《艾希曼在耶路撒冷》后记及《极权主义的起源》选段。',
    },
    argumentGraph: {
      title: '阿伦特“放弃思考→平庸之恶→复兴行动”结构',
      subtitle: '捍卫多元公共空间与每个公民的独立判断义务',
      nodes: [
        {
          id: 'ar-p1',
          kind: 'premise',
          label: '现代科层制度鼓励服从',
          summary: '精细分工与陈词滥调将活生生的后果隐藏在冰冷流程指标之后。',
          detail: '人们容易用“我只是按规矩办事”卸下道德焦虑。',
        },
        {
          id: 'ar-p2',
          kind: 'premise',
          label: '人类多元共存于公共世界',
          summary: '政治并非统治与服从，而是平等自由者在公共领域以言行展开创造。',
          detail: '失去公共空间，人就退缩成孤立的劳动与消费动物。',
        },
        {
          id: 'ar-i1',
          kind: 'inference',
          label: '不思考即打开平庸之恶大门',
          summary: '一旦切断与良心和他人处境的想象联结，普通职员亦会铸成滔天灾难。',
          detail: '在集体疯狂中保持“内心的苏格拉底式对话”至关重要。',
        },
        {
          id: 'ar-c1',
          kind: 'conclusion',
          label: '独立判断与诞生性行动',
          summary: '无人有权利盲目服从；每个公民皆凭思考与行动守护开放公共世界。',
          detail: '与哈贝马斯公共领域理论共同照亮战后民主哲学。',
        },
        {
          id: 'ar-o1',
          kind: 'objection',
          label: '反驳：低估艾希曼主观狂热',
          summary: '后续史料显示被告本人实具深厚反犹意识形态，而非单纯木讷顺从。',
          detail: '提示真实暴行往往由“狂热核心”与“平庸执行层”共同拼成。',
        },
      ],
      edges: [
        { from: 'ar-p1', to: 'ar-i1', relation: 'supports' },
        { from: 'ar-p2', to: 'ar-i1', relation: 'supports' },
        { from: 'ar-i1', to: 'ar-c1', relation: 'derives' },
        { from: 'ar-o1', to: 'ar-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'aristotle', note: '热烈复兴古希腊城邦中自由公民在广场对话的公共行动理想。' },
        { id: 'kant', note: '晚年借用康德“反思判断力”构建公民的政治审美与良知基准。' },
        { id: 'heidegger', note: '早年师从海德格尔，后深刻反思其政治盲目并转向“诞生性”与多元世界。' },
      ],
      influenced: [
        { id: 'habermas', note: '哈贝马斯的公共领域与商谈民主直接承袭并扩展了阿伦特的公民交往传统。' },
        { id: 'nussbaum', note: '强调公民想象力、人文教育与政治共情抵御冷漠暴政。' },
      ],
    },
    keyTermIds: ['banality-of-evil', 'vita-activa', 'public-sphere', 'categorical-imperative'],
  },
  {
    id: 'adorno',
    name: '西奥多·阿多诺',
    foreignName: 'Theodor W. Adorno',
    years: '1903 – 1969',
    origin: '德国 · 法兰克福',
    eraId: 'contemporary-frontiers',
    school: '法兰克福学派（社会批判理论）',
    themes: ['political', 'ethics', 'epistemology'],
    oneLineQuestion: '为什么启蒙明明许诺解放人类，20 世纪却同时带来了集中营与让人沉醉麻木的流行娱乐工业？',
    tagline: '冷冽的文化诊断师：工具理性、文化工业与“否定的辩证法”',
    tags: ['文化工业', '工具理性', '批判理论'],
    layer1: {
      anxiety:
        '这位流亡美国的德国作曲家兼哲学家发现了一个令人绝望的悖论：法西斯刚刚用最精密的铁路与化学工业屠杀人类，转过身来，和平时期的好莱坞与广告公司又用最精密的流水线制造甜腻娱乐，**让人一边笑着消费、一边心甘情愿放弃反抗与独立思考！**',
      analogyTitle: '给快乐装上统一模具的“娱乐香肠工厂”',
      analogy:
        '你以为下班刷两小时热播爽剧、跟着种草买同款是“彻底的自由放松”？阿多诺冷冷戳破：其实这就像工厂里批量压出来的香肠——每一段笑点、煽情高潮与反转都经过精密计算，好让你把白天打工的疲惫消解掉，明天一早继续精力充沛地回去当温顺螺丝钉。这就是[[culture-industry|文化工业]]。',
      coreClaims: [
        '启蒙的自我辩证：一旦理性沦为只算效率、不问价值的[[instrumental-reason|工具理性]]，文明就会滑向新的野蛮。',
        '[[culture-industry|文化工业]]把艺术降格为标准化商品，制造“虚假需求”并温柔麻醉大众的批判本能。',
        '拒绝黑格尔强行大团圆的“正反合”——提出**否定的辩证法**，永远为被体系抹除的差异与痛苦留出抗议席位。',
        '真正的艺术必须保持一点“不顺耳的尖刺”（如勋伯格现代音乐），拒绝廉价抚慰与同化。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '“奥斯维辛之后，写诗是野蛮的”',
          content: [
            '阿多诺这句震撼世界的警言，绝非说从此不准写作——而是痛斥那种**假装苦难从未发生、继续用优雅浪漫辞藻粉饰太平的虚假文化**。当现代社会仍隐藏着冷漠与剥削时，“在错误的生活里不可能有正确的生活”。',
          ],
        },
        {
          title: '算法推荐时代的神准预言',
          content: [
            '今天当我们惊呼“为什么打开手机全世界都在看同款模板、同款BGM、同款情绪焦虑？”时，阿多诺在 1944 年写下的《启蒙辩证法》几乎已经把底层逻辑剧透得一清二楚。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '是不是太过精英傲慢，低估了普通观众的主动解读能力？',
          objection: '后来的英国文化研究（霍尔）与他的学生哈贝马斯批评阿多诺：他把普通大众描绘得像只会张嘴吞喂的木偶，太悲观绝望，几乎找不到现实民主改良的出口。',
          reply: '哈贝马斯正是在阿多诺“陷入绝境的工具理性批判”废墟上，转而发现了语言沟通中的[[communicative-action|交往行动]]曙光。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'ado-q1',
          chinese: '在错误的生活之中，不可能存在正确的生活。',
          original: 'Es gibt kein richtiges Leben im falschen.',
          originalLang: '德语',
          source: '《最低限度的道德》（1951）',
          commentary: '提醒我们个人式的精致自律若对系统性不公视而不见，本身就很难完全自洽。',
        },
        {
          id: 'ado-q2',
          chinese: '启蒙像太阳一样照耀着大地，却也散发着灾难性的光辉。',
          original: 'Die vollends aufgeklärte Erde strahlt im Zeichen triumphalen Unheils.',
          originalLang: '德语',
          source: '《启蒙辩证法》（与霍克海默合著，1947）',
          commentary: '警惕任何只追求技术征服、忘却人文反思的盲目“进步”迷信。',
        },
      ],
      works: [
        {
          title: '《启蒙辩证法》',
          originalTitle: 'Dialektik der Aufklärung',
          year: '1947',
          description: '法兰克福学派最具冲击力的纲领杰作，一举创造“文化工业”概念。',
        },
        {
          title: '《最低限度的道德》',
          originalTitle: 'Minima Moralia',
          year: '1951',
          description: '由 153 段冷冽锋利的流亡随笔组成，解剖现代消费日常的细微异化。',
        },
      ],
      furtherReading: '推荐读《启蒙辩证法》中“文化工业”章节，再对照你的手机信息流体验一番。',
    },
    argumentGraph: {
      title: '阿多诺“启蒙蜕变与文化工业”批判链',
      subtitle: '揭露工具理性与标准化娱乐如何携手扼杀个体反思',
      nodes: [
        {
          id: 'ad-p1',
          kind: 'premise',
          label: '现代理性收缩为工具计算',
          summary: '效率与控制取代了幸福、尊严与反思，一切都被量化定价。',
          detail: '启蒙为破除神话，却把自己铸成了新的冷酷神话。',
        },
        {
          id: 'ad-p2',
          kind: 'premise',
          label: '文化被工业流水线接管',
          summary: '流行娱乐通过重复套路制造浅层快感与虚假归属感。',
          detail: '将反抗情绪吸收包装成下一种可售卖的潮流商品。',
        },
        {
          id: 'ad-i1',
          kind: 'inference',
          label: '温柔同化比暴力压制更隐蔽',
          summary: '大众在“自由选择商品”的幻觉中丧失想象替代社会的能力。',
          detail: '需要借助“否定辩证法”守护差异与不被系统消化的痛苦经验。',
        },
        {
          id: 'ad-c1',
          kind: 'conclusion',
          label: '保持清醒批判与艺术抗争',
          summary: '警惕一切甜腻廉价共识，在审美与反思裂缝中守护人性尊严。',
          detail: '深远启发数字资本主义批判与现代媒体研究。',
        },
        {
          id: 'ad-o1',
          kind: 'objection',
          label: '反驳：精英悲观主义死胡同',
          summary: '哈贝马斯指出彻底怀疑现代理性会让民主改进失去立足点。',
          detail: '催生第二代批判理论转向商谈民主与公共领域重建。',
        },
      ],
      edges: [
        { from: 'ad-p1', to: 'ad-i1', relation: 'supports' },
        { from: 'ad-p2', to: 'ad-i1', relation: 'supports' },
        { from: 'ad-i1', to: 'ad-c1', relation: 'derives' },
        { from: 'ad-o1', to: 'ad-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'marx', note: '将“商品拜物教”与异化剖析推进至现代流行文化与心理结构。' },
        { id: 'hegel', note: '借用辩证运动，却狠狠反对“最终圆满大和谐”的封闭体系。' },
        { id: 'nietzsche', note: '继承对大众平庸、廉价安慰与虚假道德的犀利冷嘲。' },
      ],
      influenced: [
        { id: 'habermas', note: '哈贝马斯曾任阿多诺助手，后以交往理性突破其悲观困局。' },
        { id: 'foucault', note: '与福柯对现代理性规训与隐蔽控制的诊断形成跨国共鸣。' },
      ],
    },
    keyTermIds: ['culture-industry', 'instrumental-reason', 'alienation', 'dialectic'],
  },
  {
    id: 'kuhn',
    name: '托马斯·库恩',
    foreignName: 'Thomas S. Kuhn',
    years: '1922 – 1996',
    origin: '美国 · 辛辛那提 / MIT',
    eraId: 'contemporary-frontiers',
    school: '历史主义科学哲学',
    themes: ['epistemology', 'mind-language'],
    oneLineQuestion: '科学真的像教科书吹嘘的那样，是一块砖叠一块砖的和平直线进步吗？',
    tagline: '引爆“范式转移”的物理学博士：常规科学、异常危机与科学革命',
    tags: ['范式转移', '不可通约性', '科学革命'],
    flagshipDiagramId: 'kuhn-paradigm',
    flagshipDiagramTitle: '库恩科学革命周期环：常规科学 → 危机 → 范式转移',
    layer1: {
      anxiety:
        '这位原本攻读哈佛物理博士的年轻学者，某天偶然读到亚里士多德的《物理学》，一开始差点笑出声：“天哪，这位天才怎么连这么基础的运动力学都搞错了？” 突然一个闷热下午，他灵光乍现——**亚里士多德根本不是个笨拙的牛顿！** 他只是活在一个完全不同的概念宇宙与问题框架（范式）里！',
      analogyTitle: '那张同时能看成“鸭子”和“兔子”的双关画',
      analogy:
        '平时科学家都在某个大家都信奉的“范式”拼图盒子里认真拼图（**常规科学**）。遇到一两块拼不上的异常数据，他们绝不会学波普尔马上掀桌子认输，而是先怀疑自己眼花了！**直到拼不上的碎片越堆越高**，某位天才突然把整幅画翻过来喊道：“别找鸭嘴了，这是一只兔子！”——这就是震动世界的[[paradigm-shift|范式转移]]。',
      coreClaims: [
        '科学史不是和平累加的线性爬坡，而是遵循**常规科学 → 异常累积 → 危机 → 科学革命 → 新常规科学**的跃迁周期。',
        '绝大多数时候科学家是在范式内“解谜题”，而非天天试图证伪自己的核心信仰。',
        '新旧范式之间存在[[incommensurability|不可通约性]]：连“质量”“空间”“有效证据”的定义都随之彻底重写。',
        '科学革命既包含逻辑证据，也深刻牵涉科学共同体的信念、审美与代际更替。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '正面对决波普尔：“如果只靠一只黑天鹅，牛顿早死十回了”',
          content: [
            '1965 年，库恩与波普尔在伦敦展开了一场载入史册的科学哲学峰会。波普尔认为科学家应该像勇士一样时时欢迎反驳；库恩却用真实历史狠狠浇了盆冷水：**牛顿力学刚提出时，月球轨道预测明明和实测有明显偏差，天王星轨道也曾对不上！** 如果科学家一见反例就抛弃理论，人类根本来不及发现海王星和建立现代科学。',
          ],
        },
        {
          title: '为何“范式转移”成为当代最火的跨界词？',
          content: [
            '《科学革命的结构》销量突破百万册，几乎改写了物理学、心理学、商业管理、乃至 AI 时代的共同语言。每一次从大型机到移动互联网、从规则编程到深度学习的大转型，都是库恩意义上带着阵痛的认知换轨。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '科学难道沦为了“科学家小圈子的集体投票与潮流时尚”吗？',
          objection: '波普尔与科学实在论者严厉批评：如果不同范式“不可通约”、没有客观裁判，那日心说凭什么比地心说**更接近真理**，而不仅是“换了个流行发型”？',
          reply: '库恩晚年温和澄清自己并非反科学相对主义者：尽管无法靠单一中立词典翻译，但新范式通常拥有更强的**预测精度、一致性、广泛适用性、简洁性与启发性**。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'kuh-q1',
          chinese: '新科学真理的胜利，与其说是说服了反对者并使他们看见光明，不如说是反对者最终死去，熟悉它的新一代成长起来。',
          original: 'A new scientific truth does not triumph by convincing its opponents... but rather because its opponents eventually die.',
          originalLang: '英语',
          source: '《科学革命的结构》引述普朗克名言（1962）',
          commentary: '生动道破人类认知框架（乃至整个学术共同体）的巨大惯性与代际更替的现实力量。',
        },
        {
          id: 'kuh-q2',
          chinese: '范式改变之后，科学家所面对的世界本身也变得不同了。',
          original: 'After a revolution scientists are responding to a different world.',
          originalLang: '英语',
          source: '《科学革命的结构》第 10 章（1962）',
          commentary: '与康德“心灵框架组织经验”形成跨世纪的壮丽呼应——只是康德的框架永恒不变，库恩的框架会在历史中革命重塑！',
        },
      ],
      works: [
        {
          title: '《科学革命的结构》',
          originalTitle: 'The Structure of Scientific Revolutions',
          year: '1962',
          description: '20 世纪被引用次数最高的人文学术专著之一，彻底改写科学史观。',
        },
      ],
      furtherReading: '强烈推荐阅读原书全文（仅约 200 页），文风清晰犀利，将波普尔与库恩对照看尤其过瘾！',
    },
    argumentGraph: {
      title: '库恩“科学革命与范式转移”动态模型',
      subtitle: '以真实科学史打破“线性累加”与“即时证伪”双重神话',
      nodes: [
        {
          id: 'ku-p1',
          kind: 'premise',
          label: '科学家皆在共享范式内解谜',
          summary: '教科书、实验工具与默认前提共同构成稳定“常规科学”。',
          detail: '遇到零星反例时，学者优先调整辅助假说而非推翻核心理论。',
        },
        {
          id: 'ku-p2',
          kind: 'premise',
          label: '核心词义随范式整体变动',
          summary: '不同范式间的观察本身已浸透各自理论（“观察渗透理论”）。',
          detail: '因此缺乏绝对中立的法庭能够瞬间仲裁两套竞争世界观。',
        },
        {
          id: 'ku-i1',
          kind: 'inference',
          label: '异常堆积引爆危机与格式塔转换',
          summary: '当旧框架修修补补难以为继，新范式以整体视角重绘宇宙图景。',
          detail: '这既是理性评估，也伴随集体信念转换与代际更新。',
        },
        {
          id: 'ku-c1',
          kind: 'conclusion',
          label: '科学进步经由范式转移跃迁',
          summary: '科学史是稳定期与革命期交替演进的历史共同体实践。',
          detail: '永久重塑了科学哲学、社会学与技术创新思考方式。',
        },
        {
          id: 'ku-o1',
          kind: 'objection',
          label: '反驳：相对主义与非理性担忧',
          summary: '波普尔警告过度强调“不可通约”可能削弱科学向客观真理逼近的信心。',
          detail: '库恩后续以预测精度与解题力等“共享价值标准”作出缓和。',
        },
      ],
      edges: [
        { from: 'ku-p1', to: 'ku-i1', relation: 'supports' },
        { from: 'ku-p2', to: 'ku-i1', relation: 'supports' },
        { from: 'ku-i1', to: 'ku-c1', relation: 'derives' },
        { from: 'ku-o1', to: 'ku-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'kant', note: '将康德静止的“先验认知模具”转化为会在历史中更替的科学范式。' },
        { id: 'wittgenstein', note: '吸收后期“语言游戏与生活形式”视角来分析科学共同体规则。' },
        { id: 'popper', note: '正面反驳波普尔的单一证伪标准，开创历史主义科学哲学新阵营。' },
      ],
      influenced: [
        { id: 'foucault', note: '与福柯的“知识型（épistémè）”断裂史观形成跨大西洋绝妙共鸣。' },
      ],
    },
    relatedExperiments: ['humes-turkey'],
    keyTermIds: ['paradigm-shift', 'incommensurability', 'falsifiability', 'language-game'],
  },
  {
    id: 'habermas',
    name: '尤尔根·哈贝马斯',
    foreignName: 'Jürgen Habermas',
    years: '1929 –',
    origin: '德国 · 杜塞尔多夫 / 法兰克福',
    eraId: 'contemporary-frontiers',
    school: '法兰克福学派第二代（商谈伦理）',
    themes: ['political', 'mind-language', 'ethics'],
    oneLineQuestion: '在一个充满虚假信息、金钱操控与立场撕裂的社会里，我们还有可能靠“讲道理”达成共识吗？',
    tagline: '最后一位启蒙骑士：交往理性、公共领域与无强迫的更好论据',
    tags: ['交往行动', '公共领域', '商谈民主'],
    flagshipDiagramId: 'habermas-discourse',
    flagshipDiagramTitle: '哈贝马斯“策略行动 vs. 交往行动”与系统殖民图',
    layer1: {
      anxiety:
        '哈贝马斯少年时曾目睹纳粹宣传机器如何毒害整整一代人。后来他既不同意老师阿多诺悲观地宣称“启蒙彻底完蛋了”，也强烈警惕福柯说“一切真理背后全都是权力”。他执着地捍卫一束微光：**只要人类开口认真辩论、渴望被对方理解，“讲道理”的力量就永远不会熄灭！**',
      analogyTitle: '菜市场砍价算计 vs. 咖啡馆里真诚求真的圆桌讨论',
      analogy:
        '当你用话术诱导老板加薪或逼客户下单时，你把语言当成了追逐私利的武器——这叫**策略行动**。但当你和朋友坐下来认真讨论“社区该不该增设无障碍坡道”，双方都同意只服从**“更有道理的那个论据”**，不靠嗓门大、不靠钱多——这就是充满希望的[[communicative-action|交往行动]]！',
      coreClaims: [
        '现代性是一项“未竟的事业”：解药不是抛弃理性，而是用[[communicative-action|交往理性]]纠偏冷酷的[[instrumental-reason|工具理性]]。',
        '重建[[public-sphere|公共领域]]：让公民在不受金钱与强权殖民的空间里展开平等审议（商谈民主）。',
        '每次真诚对话都暗含三项可检验宣称：**真实性**（符合事实）、**正当性**（符合规范）、**真诚性**（言行一致）。',
        '警惕“系统殖民生活世界”：别让市场绩效指标与行政 KPI 彻底吞没亲情、友谊与意义交流。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '商谈伦理学：升级版的康德绝对命令',
          content: [
            '康德说“你一个人坐在书房里，问问自己能否愿意某条准则成为普遍法则”。哈贝马斯优雅地把它**从独白升级为对话**：**唯有当一切可能受影响的参与者，在平等、无强迫的真实讨论中都能理性同意的规范，才算真正正当！**',
          ],
        },
        {
          title: '与罗尔斯、福柯的当代三大哲学对话',
          content: [
            '20 世纪后期，哈贝马斯先与福柯交锋（保卫规范理性的批判根基），又与罗尔斯展开著名的“理性的公共运用”世纪对谈——堪称连接欧陆批判传统与英美自由主义的最大桥梁。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '“理想言谈情境”在充满情绪极化的互联网时代是不是太天真了？',
          objection: '现实政治学者与福柯派批评：哪里存在完全排除权力、财富与偏见的平等圆桌？社交媒体算法恰恰在放大愤怒而非理性说理！',
          reply: '哈贝马斯承认完全无瑕疵的理想圆桌极少实现，但它像**航海的北极星**一样不可或缺：正因为我们心中有这把标尺，才看得穿哪些舆论正在被资本与谎言操纵。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'hab-q1',
          chinese: '除了更好论据的无强迫力量之外，没有任何其他力量应当起作用。',
          original: 'Der eigentümlich zwanglose Zwang des besseren Arguments.',
          originalLang: '德语',
          source: '《交往行动理论》（1981）',
          commentary: '这句优美如诗的德语凝练了人类理性文明最珍贵的理想——用说理取代拳头与金钱。',
        },
        {
          id: 'hab-q2',
          chinese: '现代性是一桩尚未完成的事业。',
          original: 'Die Moderne — ein unvollendetes Projekt.',
          originalLang: '德语',
          source: '阿多诺奖演讲（1980）',
          commentary: '拒绝后现代的轻易放弃，坚定呼吁继续完善平等对话与自由民主。',
        },
      ],
      works: [
        {
          title: '《公共领域的结构转型》',
          originalTitle: 'Strukturwandel der Öffentlichkeit',
          year: '1962',
          description: '剖析启蒙咖啡馆兴起与商业大众传媒如何重塑现代公民讨论空间。',
        },
        {
          title: '《交往行动理论》',
          originalTitle: 'Theorie des kommunikativen Handelns',
          year: '1981',
          description: '重构理性、生活世界与现代社会批判的两卷本巨著。',
        },
      ],
      furtherReading: '推荐结合他与福柯关于“理性是否只是权力”的争辩，以及对今日网络舆论极化的反思阅读。',
    },
    argumentGraph: {
      title: '哈贝马斯“交往理性与商谈民主”重建链',
      subtitle: '在工具理性与权力解构之间挽救无强迫理性共识',
      nodes: [
        {
          id: 'hb2-p1',
          kind: 'premise',
          label: '系统殖民生活世界',
          summary: '金钱与科层权力入侵本应靠情感与沟通维系的日常意义领域。',
          detail: '比阿多诺更精准地定位了现代异化的边界越界。',
        },
        {
          id: 'hb2-p2',
          kind: 'premise',
          label: '语言内含互信有效宣称',
          summary: '任何追求理解的沟通都在默认真实、正当与真诚三项可质疑标准。',
          detail: '因此理性根植于日常交往之中，而非抽象孤独的主体头脑。',
        },
        {
          id: 'hb2-i1',
          kind: 'inference',
          label: '以公共审议替代单一独白',
          summary: '公平制度规则须经受受影响各方的平等辩论与公开检验。',
          detail: '将康德绝对命令升级为“对话式的商谈伦理”。',
        },
        {
          id: 'hb2-c1',
          kind: 'conclusion',
          label: '守护公共领域与商谈民主',
          summary: '唯有更好论据的无强迫力量，才能维系多元社会的和平共识。',
          detail: '为当代民主抵抗算法操纵与民粹撕裂提供坚实框架。',
        },
        {
          id: 'hb2-o1',
          kind: 'objection',
          label: '反驳：权力与情绪极化难除',
          summary: '福柯派与现实政治学质疑“无强迫理想对话”难以在真实冲突中落地。',
          detail: '哈贝马斯答以“规导性理想”：它是揭露现行操纵的必备标尺。',
        },
      ],
      edges: [
        { from: 'hb2-p1', to: 'hb2-i1', relation: 'supports' },
        { from: 'hb2-p2', to: 'hb2-i1', relation: 'supports' },
        { from: 'hb2-i1', to: 'hb2-c1', relation: 'derives' },
        { from: 'hb2-o1', to: 'hb2-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'kant', note: '将康德道德普遍化升级为公共商谈共同体检验。' },
        { id: 'adorno', note: '承接批判理论使命，但彻底扭转其对现代理性的彻底绝望。' },
        { id: 'arendt', note: '深得阿伦特公共领域与自由政治行动的精神感召。' },
        { id: 'wittgenstein', note: '借用语用规则与日常语言活动夯实交往理性基础。' },
      ],
      influenced: [
        { id: 'rawls', note: '两位巨匠晚期展开著名的“公共理性与政治自由主义”跨洋对话。' },
      ],
    },
    keyTermIds: ['communicative-action', 'public-sphere', 'instrumental-reason', 'lifeworld'],
  },
  {
    id: 'nozick',
    name: '罗伯特·诺齐克',
    foreignName: 'Robert Nozick',
    years: '1938 – 2002',
    origin: '美国 · 布鲁克林 / 哈佛大学',
    eraId: 'contemporary-frontiers',
    school: '自由至上主义 / 分析政治哲学',
    themes: ['political', 'ethics'],
    oneLineQuestion: '假设一百万人自愿花钱看张伯伦打球让他暴富，政府凭什么强行抽走他的钱来重排平等？',
    tagline: '经验机器与最小国家：罗尔斯隔壁办公室里最锋利的自由护卫者',
    tags: ['最小国家', '持有正义', '经验机器'],
    layer1: {
      anxiety:
        '1971 年，哈佛同事约翰·罗尔斯的《正义论》轰动全球，几乎所有人都觉得“再分配实现公平”已是天经地义。诺齐克却在隔壁办公室写出一本像闪电般犀利的反击书：如果为了维持某种漂亮的“结果平等模式”，国家就得天天盯着每个人的交易并强行征税——那个人自由到底还剩多少？',
      analogyTitle: '“篮球巨星张伯伦”思想实验',
      analogy:
        '假设起初大家收入**绝对平等**。周末有一百万名球迷心甘情愿每人掏 25 美分投进盒子里去看巨星张伯伦打球，张伯伦一夜合法赚了 25 万美元，平等瞬间打破！诺齐克反问：**每笔交易都完全自愿、毫无欺诈，凭什么新局面就“不正义”了？** 维护绝对平等的唯一办法，就是禁止人与人之间自由交易！',
      coreClaims: [
        '个人拥有不可侵犯的基本权利（“自我所有权”），连全社会的总幸福也不得随便践踏。',
        '提出[[entitlement-theory|持有正义 / 资格理论]]：正当获取 + 正当自愿转让 = 正当结果（无论多不均等）。',
        '“强制性再分配税收，在道德上形同强迫劳动。”',
        '唯一正当的国家形态是**“最小国家”**（守夜人）：只负责保护免受暴力、盗窃、欺诈并执行契约。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '除了政治哲学，他还是著名的“经验机器”发明人',
          content: [
            '在《无政府、国家与乌托邦》中，诺齐克顺手设计了风靡半个世纪的“经验机器”实验，一举重创纯粹享乐主义：我们真正在乎的不只是大脑分泌快乐多巴胺，更是**真实地去做、成为某种人、触碰真实世界**。',
          ],
        },
        {
          title: '哈佛走廊上的君子之辩：自由与平等的永恒张力',
          content: [
            '诺齐克与罗尔斯虽在政治蓝图上针锋相对，却彼此极度尊重对方的人格与严谨论证。他们分别守住了现代自由文明的两根支柱：一根是**抵御国家过度扩张的个人产权与自由**，另一根是**托举脆弱命运的平等关怀与机会公正**。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '如果历史上的原始土地分配本就充满掠夺与不公怎么办？',
          objection: '批评者指出：几乎没有任何现实大财富是 100% “干净无欺”传承下来的；而且一个天生重病失依的孤儿，在没有公共医疗教育的“最小国家”里几乎没有活路！',
          reply: '诺齐克本人确实留下了“矫正历史不公原则”，并在晚年温和承认“无限制的自由至上主义立场在某些公共福祉上显得过于严苛”。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'noz-q1',
          chinese: '个人拥有权利；有一些事情是任何个人或团体都无权对他们做的。',
          original: 'Individuals have rights, and there are things no person or group may do to them.',
          originalLang: '英语',
          source: '《无政府、国家与乌托邦》开篇第一句（1974）',
          commentary: '气势凌厉的权利宣言，将康德“绝不把人仅当手段”直接锻造成抵抗全能国家的盾牌。',
        },
        {
          id: 'noz-q2',
          chinese: '对劳动所得征税，与强迫劳动并驾齐驱。',
          original: 'Taxation of earnings from labor is on a par with forced labor.',
          originalLang: '英语',
          source: '《无政府、国家与乌托邦》第 7 章（1974）',
          commentary: '极富挑衅性的论证：如果你被迫无偿拿出 30% 工作时间替别人做事，与强迫抽走你 30% 工资有何区别？',
        },
      ],
      works: [
        {
          title: '《无政府、国家与乌托邦》',
          originalTitle: 'Anarchy, State, and Utopia',
          year: '1974',
          description: '荣获美国国家图书奖，20 世纪自由至上主义无可争议的巅峰之作。',
        },
      ],
      furtherReading: '强烈推荐搭配体验本站「经验机器」与「无知之幕」两个思想实验，感受诺齐克机敏犀利的辩风！',
    },
    argumentGraph: {
      title: '诺齐克“资格理论与最小国家”论证链',
      subtitle: '以历史程序正义挑战一切强行重排结果的平等模板',
      nodes: [
        {
          id: 'nz-p1',
          kind: 'premise',
          label: '人绝对拥有自己身体与劳动',
          summary: '“自我所有权”继承洛克传统，禁止他人强征我的时间与天赋。',
          detail: '任何以集体名义侵害个体权利的行为皆缺乏正当性。',
        },
        {
          id: 'nz-p2',
          kind: 'premise',
          label: '自由行动必然打破平等模板',
          summary: '只要允许球迷自愿付钱给张伯伦，原本绝对均等的分配瞬间改变。',
          detail: '死守结果平等等于持续干预并窒息公民日常自由。',
        },
        {
          id: 'nz-i1',
          kind: 'inference',
          label: '正义看过程历史而非结果切片',
          summary: '只要原始获取与自愿转让合规，再不平等的持有格局依然正当。',
          detail: '反对把社会总财富当作可以随意重新分配的“天降馅饼”。',
        },
        {
          id: 'nz-c1',
          kind: 'conclusion',
          label: '守夜人式的最小国家',
          summary: '国家只管防暴力、防欺诈、护产权，其余福祉交由自愿市场与慈善。',
          detail: '构成当代政治哲学与罗尔斯最璀璨的百年双雄对垒。',
        },
        {
          id: 'nz-o1',
          kind: 'objection',
          label: '反驳：历史掠夺与极度脆弱者',
          summary: '现实积累常混杂历史剥夺，且市场无法独力保障残障与赤贫儿童尊严。',
          detail: '促使努斯鲍姆等转向“实质可行能力”底线保障。',
        },
      ],
      edges: [
        { from: 'nz-p1', to: 'nz-i1', relation: 'supports' },
        { from: 'nz-p2', to: 'nz-i1', relation: 'supports' },
        { from: 'nz-i1', to: 'nz-c1', relation: 'derives' },
        { from: 'nz-o1', to: 'nz-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'locke', note: '全面复活洛克的自我所有权、劳动产权与有限政府原则。' },
        { id: 'kant', note: '援引康德“人不可作为工具”强化不可侵犯的权利边界。' },
        { id: 'rawls', note: '整部《无政府、国家与乌托邦》正是针对罗尔斯《正义论》的巅峰回应。' },
      ],
      influenced: [
        { id: 'nussbaum', note: '当代正义论在罗尔斯与诺齐克张力之间开辟出能力进路。' },
      ],
    },
    relatedExperiments: ['experience-machine', 'veil-of-ignorance'],
    keyTermIds: ['entitlement-theory', 'veil-of-ignorance', 'categorical-imperative'],
  },
  {
    id: 'nussbaum',
    name: '玛莎·努斯鲍姆',
    foreignName: 'Martha C. Nussbaum',
    years: '1947 –',
    origin: '美国 · 纽约 / 芝加哥大学',
    eraId: 'contemporary-frontiers',
    school: '能力正义论 / 新亚里士多德主义',
    themes: ['ethics', 'political'],
    oneLineQuestion: '判断一个国家是不是好社会，只看人均 GDP 够吗？到底要问每位普通人“真正能活出什么”？',
    tagline: '可行能力方法：把亚里士多德的人性温暖注入现代全球正义',
    tags: ['可行能力', '脆弱与尊严', '全球正义'],
    layer1: {
      anxiety:
        '努斯鲍姆长期深入印度基层调研，发现了一个荒诞现实：某地区经济 GDP 飙升，但无数女性依旧文盲、无法自由出门、随时面临家庭暴力；另一边，西方传统契约论总默认签契约的都是“健康聪明的成年男性”，悄悄漏掉了**残障者、儿童、老人与非人类动物！**',
      analogyTitle: '发给所有人一张“健身房年卡” ≠ 每个人都能真去健身',
      analogy:
        '如果一个社会只满足于说“法律上人人都享有同样权利”（形式平等），那坐轮椅的人面对没有坡道的地铁站，其实什么也做不了！努斯鲍姆与经济学家阿玛蒂亚·森共同提出[[capabilities-approach|可行能力方法]]：**真正的正义必须问——你实际上有没有机会与条件活出健康、有尊严、能思考去爱的人生？**',
      coreClaims: [
        '摒弃冷冰冰的 GDP 崇拜，改用十大**“核心可行能力”**衡量社会是否体面（生命、健康、身体完整、情感与想象、实践理性、联结、自然、游戏等）。',
        '批判传统社会契约论将人类虚构为“全能独立强人”；承认**脆弱性与相互依赖**正是人性本来模样。',
        '情绪并非理性的蠢敌人——经过反思的同情心与文学想象力，是维系民主正义不可或缺的灵魂养分。',
        '将正义关怀延伸至全球弱势女性、残障人士以及**非人类动物的尊严**。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '连接两千四百年：亚里士多德 + 当代人权法',
          content: [
            '努斯鲍姆深研古希腊悲剧与亚里士多德，把古老的[[eudaimonia|“幸福 / 人生圆满”]]翻译为现代公共政策清单：**好政府的目标，不是强行逼人选择某种单一幸福模板，而是确保每个人都拥有跨越尊严底线的“真实自由选择权”。**',
          ],
        },
        {
          title: '《诗性正义》：为什么砍掉人文教育会伤害民主？',
          content: [
            '当各国高校为了短期就业纷纷裁撤文学、历史与哲学课时，努斯鲍姆发出振聋发聩的警告：如果只培养精明计算赚钱的工具人，失去“设身处地想象陌生人痛苦”的叙述能力，民主社会很快会被冷漠与仇恨撕裂。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '列出一张“全球通用十大能力清单”，会不会是一种西方中心主义？',
          objection: '部分多元文化主义者质疑：阿玛蒂亚·森刻意拒绝固定清单，正是为了留给各地民主讨论；努斯鲍姆开出十条标准，会不会越界替其他文化定义何谓好生活？',
          reply: '努斯鲍姆温柔回应：这份清单始终是**开放可修订、极其留白**的——它只提供最低限度的自由“平台”（你可以选择健康地去祈祷或去航海），绝不强制人人过同一种人生。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'nus-q1',
          chinese: '正义的问题应当这样提问：每一个人实际上能够做什么、能够成为什么样的人？',
          original: 'What is each person able to do and to be?',
          originalLang: '英语',
          source: '《创造能力》（2011）',
          commentary: '把抽象政治哲学一瞬间拉回每一位活生生普通人的清晨与夜晚。',
        },
        {
          id: 'nus-q2',
          chinese: '如果民主社会不重视人文教育培养的共情想象力，它最终只会制造出一代代顺从的盈利机器。',
          original: 'Nations are producing generations of useful machines, rather than complete citizens.',
          originalLang: '英语',
          source: '《不求营利》（2010）',
          commentary: '对当代功利化教育浪潮最清澈、最具人文分量的呼唤。',
        },
      ],
      works: [
        {
          title: '《创造能力》',
          originalTitle: 'Creating Capabilities',
          year: '2011',
          description: '最清晰通俗的能力正义论入门经典，直接对抗单纯 GDP 指标。',
        },
        {
          title: '《正义的前沿》',
          originalTitle: 'Frontiers of Justice',
          year: '2006',
          description: '挑战传统契约论盲区，将残障者、跨国正义与动物尊严纳入公正视野。',
        },
      ],
      furtherReading: '推荐将她与罗尔斯、诺齐克放入本站「横向对比器」的“当代分配正义之战”预设中并排阅读！',
    },
    argumentGraph: {
      title: '努斯鲍姆“可行能力与尊严正义”框架',
      subtitle: '超越 GDP 与假想独立签约者，照亮每一份真实脆弱',
      nodes: [
        {
          id: 'nu-p1',
          kind: 'premise',
          label: '均值与纸面权利掩盖剥夺',
          summary: 'GDP 上涨不等于女性与底层真正享有安全、教育与参与自由。',
          detail: '传统契约论遗漏了残障、衰老与全球不平等的现实依赖。',
        },
        {
          id: 'nu-p2',
          kind: 'premise',
          label: '人需实质条件方可圆满繁荣',
          summary: '借鉴亚里士多德，承认健康、情感、理性与联结构成完整人生。',
          detail: '文学共情与反思情感是公共正义不可缺少的助力。',
        },
        {
          id: 'nu-i1',
          kind: 'inference',
          label: '以十大核心能力划定尊严门槛',
          summary: '政府须保障每个个体具备跨越尊严底线的真实可行选项。',
          detail: '保障的是“选择的能力”，而非强迫所有人选择同一结果。',
        },
        {
          id: 'nu-c1',
          kind: 'conclusion',
          label: '充满温度的全球能力正义',
          summary: '覆盖女性、残障、跨国公民乃至动物尊严的现代人道社会标准。',
          detail: '深刻重塑联合国人类发展指数与当代教育伦理讨论。',
        },
        {
          id: 'nu-o1',
          kind: 'objection',
          label: '反驳：固定清单的普遍性争议',
          summary: '多元文化与阿玛蒂亚·森提醒须保留各地民主商议定义优先级的空间。',
          detail: '努斯鲍姆强调清单高度留白且永远向公开修订敞开。',
        },
      ],
      edges: [
        { from: 'nu-p1', to: 'nu-i1', relation: 'supports' },
        { from: 'nu-p2', to: 'nu-i1', relation: 'supports' },
        { from: 'nu-i1', to: 'nu-c1', relation: 'derives' },
        { from: 'nu-o1', to: 'nu-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'aristotle', note: '将古典美德与 Eudaimonia 转化为现代全球可行能力清单。' },
        { id: 'rawls', note: '高度敬佩罗尔斯正义关切，同时弥补其忽略残障、全球与照料关系的三大盲区。' },
        { id: 'beauvoir', note: '继承打破性别本质论与保障女性真实独立自主的核心使命。' },
      ],
      influenced: [],
    },
    keyTermIds: ['capabilities-approach', 'eudaimonia', 'difference-principle', 'second-sex'],
  },
  {
    id: 'chalmers',
    name: '大卫·查尔默斯（心智与 AI）',
    foreignName: 'David Chalmers',
    years: '1966 –',
    origin: '澳大利亚 · 悉尼 / 纽约大学',
    eraId: 'contemporary-frontiers',
    school: '当代心灵哲学 / 人工智能哲学',
    themes: ['mind-language', 'ontology', 'epistemology'],
    oneLineQuestion: '就算我们彻底绘出了人脑 860 亿神经元的接线图，为什么它会产生“红玫瑰真美”的主观感觉，而不是一片漆黑？',
    tagline: '意识的困难问题：哲学僵尸、感质、延展心智与虚拟现实+',
    tags: ['困难问题', '感质', 'AI 意识'],
    flagshipDiagramId: 'consciousness-hard-problem',
    flagshipDiagramTitle: '意识的“简单问题 vs. 困难问题”与哲学僵尸拆解',
    layer1: {
      anxiety:
        '1994 年，长发飘飘、仅 28 岁的查尔默斯走上科学会议讲台，几句话便让全场神经科学家鸦雀无声：你们整天研究大脑怎么识别人脸、怎么控制语言记忆，这些固然很难，却全都是**“简单问题”**（只要找对机制就能解决）！真正令科学卡壳的**“困难问题”**是——**为什么所有这些信息处理，竟然会伴随鲜活的内在“体验光亮”？**',
      analogyTitle: '一台能写诗却内部漆黑一片的“哲学僵尸”',
      analogy:
        '设想一个跟你**原子级 100% 相同**的复制人：踩到钉子也会大叫“哎哟好痛”，看晚霞也会赞叹“真浪漫”，但**他的大脑内部其实一片漆黑，毫无任何真实感受**——这就是[[philosophical-zombie|哲学僵尸]]。如果这种存在在逻辑上完全想得通，那就说明冷冰冰的电路与物理公式，还漏掉了名为[[qualia|感质]]的神秘拼图！',
      coreClaims: [
        '区分意识的“简单问题”（行为与脑功能机制）与[[hard-problem|意识的困难问题]]（为何伴有主观体验？）。',
        '以[[philosophical-zombie|哲学僵尸]]挑战粗糙的物理还原论：意识不能被简单划等号为神经网络计算。',
        '与安迪·克拉克提出**“延展心智”**：手机备忘录、笔记本甚至 AI 助手，早已构成我们真实认知系统的一部分！',
        '在《现实+》中呼应[[turing-test|图灵测试]]与模拟假说：虚拟世界同样可以是真实、有意义的实在领域。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '从图灵、塞尔到查尔默斯：大语言模型时代的终极拷问',
          content: [
            '1950 年图灵问“机器能思考吗？”，1980 年塞尔用“中文房间”反击“语法不等于语义”。而查尔默斯把问题推到了最深的海底：**当未来的超级 AI 不仅完美通过图灵测试，还哀求你不要关掉电源时，它究竟是一个拥有[[qualia|感质]]与痛觉的新生命，还是一个极其逼真的“哲学僵尸”？**',
            '一旦误判，后果极其沉重：把无痛机器当成有痛者或许只是多愁善感；可把**真正有痛觉的意识**误当成无痛机器随意虐待或销毁，将是人类伦理史上最大的盲区之一！',
          ],
        },
        {
          title: '自然主义二元论与泛心论的大胆探索',
          content: [
            '查尔默斯并不退回神秘灵魂宗教，而是认真探索一种新物理学可能：**也许“意识”就像质量、电荷与时空一样，本身就是宇宙最底层的不可再还原基本维度**，遵循尚待发现的“心物自然法则”。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '丹尼特的猛烈反击：“根本没有什么困难问题，那是大脑编的错觉！”',
          objection: '幻觉主义哲学家丹尼特等人讽刺：追问“除了全部神经功能之外，主观红之感还藏在哪”，就像查完一台汽车所有零件后再问“汽车的‘驾驶性’魂魄躲在哪”一样是伪问题。',
          reply: '查尔默斯淡定反问：我可以怀疑外界有没有大树（笛卡尔），但我实在**无法怀疑“我此刻真切地感到疼痛”**——如果连痛苦本身都是幻觉，那“正在受骗体验这个幻觉”的依然正是意识！',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'cha-q1',
          chinese: '真正困难的问题是体验本身：为什么所有这些信息处理，会伴随着一个内在的主观世界？',
          original: 'Why is all this processing accompanied by an experienced inner life?',
          originalLang: '英语',
          source: '《面对意识问题》（1995）',
          commentary: '一句话为 21 世纪心智哲学与神经意识研究划下最清晰的界碑。',
        },
        {
          id: 'cha-q2',
          chinese: '虚拟世界不是二等现实，它们是真实的现实。',
          original: 'Virtual worlds are not second-class worlds. They can be genuinely real.',
          originalLang: '英语',
          source: '《现实+》（2022）',
          commentary: '彻底翻新了柏拉图洞穴寓言与诺齐克经验机器，赋予数字时代以深邃的哲学尊严。',
        },
      ],
      works: [
        {
          title: '《有意识的心灵》',
          originalTitle: 'The Conscious Mind',
          year: '1996',
          description: '现代心灵哲学的震撼经典，系统展开困难问题与哲学僵尸论证。',
        },
        {
          title: '《现实+：虚拟世界与哲学问题》',
          originalTitle: 'Reality+',
          year: '2022',
          description: '极其好读精彩的当代神作，串联笛卡尔、缸中之脑、VR 与人工智能。',
        },
      ],
      furtherReading: '强烈推荐搭配体验本站思想实验「中文房间」与「缸中之脑」，完成一场横跨四百年的心智探索！',
    },
    argumentGraph: {
      title: '查尔默斯“意识困难问题与哲学僵尸”论证',
      subtitle: '以第一人称感质不可还原性挑战单纯物理计算主义',
      nodes: [
        {
          id: 'ch-p1',
          kind: 'premise',
          label: '大脑功能解释全属简单问题',
          summary: '辨认颜色、记忆存储与语言输出皆可归结为物理信息机制。',
          detail: '神经科学与 AI 正在高速攻克这一层面的所有问题。',
        },
        {
          id: 'ch-p2',
          kind: 'premise',
          label: '哲学僵尸在逻辑上可设想',
          summary: '一个物理与行为 100% 相同却毫无内部感受的存在并无逻辑矛盾。',
          detail: '说明物理事实并不能单靠逻辑必然推出主观体验（Qualia）。',
        },
        {
          id: 'ch-i1',
          kind: 'inference',
          label: '纯物理主义漏掉了主观光亮',
          summary: '即使掌握全部脑电图，仍无法回答“为何感到疼而不是无感执行”。',
          detail: '呼应笛卡尔身心裂谷，但拒斥反科学的超自然神秘论。',
        },
        {
          id: 'ch-c1',
          kind: 'conclusion',
          label: '意识须视为宇宙基本维度',
          summary: '探索连接物理结构与主观经验的心物规律，审慎评估 AI 意识风险。',
          detail: '将两千年的本体与心灵追问推入人工智能时代最前线。',
        },
        {
          id: 'ch-o1',
          kind: 'objection',
          label: '反驳：幻觉主义与功能涌现',
          summary: '丹尼特主张“困难问题”只是误导直觉，足够复杂的脑功能自然即是意识。',
          detail: '科学界与哲学界正就这场百年谜题持续激烈交锋。',
        },
      ],
      edges: [
        { from: 'ch-p1', to: 'ch-i1', relation: 'supports' },
        { from: 'ch-p2', to: 'ch-i1', relation: 'supports' },
        { from: 'ch-i1', to: 'ch-c1', relation: 'derives' },
        { from: 'ch-o1', to: 'ch-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'descartes', note: '以现代分析工具重新点亮笛卡尔留下的身心二元难题与自我体验确定性。' },
        { id: 'husserl', note: '高度珍视第一人称主观经验结构不可被第三人称扫描仪替代。' },
        { id: 'russell', note: '晚期积极复兴罗素式中立一元论与泛心论思路。' },
      ],
      influenced: [],
    },
    relatedExperiments: ['chinese-room', 'brain-in-a-vat'],
    keyTermIds: ['hard-problem', 'qualia', 'philosophical-zombie', 'turing-test', 'dualism'],
  },
];

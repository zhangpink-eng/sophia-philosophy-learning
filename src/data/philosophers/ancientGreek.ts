import type { Philosopher } from '../../types/philosophy';

export const ANCIENT_GREEK_PHILOSOPHERS: Philosopher[] = [
  {
    id: 'thales',
    name: '泰勒斯',
    foreignName: 'Thales of Miletus',
    years: '约前 624 – 前 546',
    origin: '小亚细亚 · 米利都',
    eraId: 'ancient-greek',
    school: '米利都学派',
    themes: ['ontology', 'epistemology'],
    oneLineQuestion: '去掉神明与神话后，万物背后共同的原始物质是什么？',
    tagline: '西方哲学第一人：首次以自然本身解释自然',
    tags: ['本原', '自然哲学', '理性开端'],
    layer1: {
      anxiety:
        '在泰勒斯之前，解释地震、洪水、季节更替只有一种方式：众神发怒了。但作为见多识广的航海家与几何学者，泰勒斯发现自然现象似乎遵循某种稳定规律——如果世界真的是一团乱糟糟的神意表演，人类永远无法真正理解它。',
      analogyTitle: '把宇宙看成一碗不断变幻形态的水',
      analogy:
        '水可以化作坚硬的冰、流动的溪流和无形的水蒸气，外表截然不同，底子却都是同一件事物。泰勒斯大胆猜测：宇宙中千奇百怪的石头、树木、动物与云朵，会不会也只是某一种根本物质（他认为是“水”）的不同形态？',
      coreClaims: [
        '万物并非神明随意拼凑，而是源于一个统一的物质[[arche|本原]]（水）。',
        '自然界的变化遵循可被人类观察和理性理解的内在秩序。',
        '即使是看似无生命的磁石和琥珀，也拥有推动运动的内在力量（“万物充满神灵”）。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '从 Mythos（神话）到 Logos（理性）的惊人一跃',
          content: [
            '泰勒斯的伟大之处不在于“水是万物之源”这个具体答案（现代科学早已知道元素不止一种），而在于他提出的**问题方式**。他第一次假设：复杂多样的现象世界可以用一个单一、自然、可检验的原理来统一解释，这便是[[arche|本原]]追问的诞生。',
            '据亚里士多德记载，泰勒斯之所以选中水，很可能是基于经验观察：一切生命的种子都是湿润的，植物与动物皆依赖水分滋养，热量本身也似乎伴随水汽而生。从观察出发再进行大胆抽象，已具备科学假说的雏形。',
          ],
        },
        {
          title: '“大地浮在水上”与自然主义宇宙观',
          content: [
            '泰勒斯认为大地像一段木头一样漂浮在无边的水面上，地震不过是水面波动引起的震颤。相比“海神波塞冬敲击三叉戟”，这一解释虽然粗糙，却彻底把超自然意志请出了物理学舞台。',
            '更重要的是，这一范式一旦确立，后继者便可以**用论证而非祭祀**去反驳他。他的学生阿那克西曼德立刻追问：“如果大地浮在水上，那水又靠什么支撑呢？”批判性学术传统就此开启。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '水如何能变成完全干燥的火或坚硬的岩石？',
          objection: '阿那克西曼德指出，水本身具有湿润、寒冷的特定性质；一种带有明确偏好的物质无法生出与自己完全相反的事物（如干热的火）。',
          reply: '米利都学派内部由此演进出更抽象的本原观：阿那克西曼德改用无定形的“阿派朗（Apeiron）”作为源头，泰勒斯本人则启发了“变化只是统一质料转化”的持久思路。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'thales-q1',
          chinese: '万物充满神灵。',
          original: 'Πάντα πλήρη θεῶν εἶναι. (All things are full of gods.)',
          originalLang: '古希腊语',
          source: '亚里士多德《论灵魂》转引',
          commentary: '这并非退回传统多神论，而是说自然界本身充满内在的动力与生机（如磁石吸引铁屑），无需等待奥林匹斯众神从外部插手。',
        },
        {
          id: 'thales-q2',
          chinese: '认识你自己。',
          original: 'Γνῶθι σεαυτόν. (Know thyself.)',
          originalLang: '古希腊语',
          source: '后世归于泰勒斯（亦刻于德尔斐神庙）',
          commentary: '相传有人问泰勒斯什么最难，他答“认识你自己”；什么最容易，他答“给别人提建议”。这句箴言后来成为苏格拉底哲学的旗帜。',
        },
      ],
      works: [
        {
          title: '无传世著作（间接文献保存）',
          originalTitle: 'Testimonia (preserved by Aristotle & Diogenes Laertius)',
          year: '前 6 世纪',
          description: '泰勒斯未留下确定著作，其思想主要见于亚里士多德《形而上学》第一卷与第欧根尼·拉尔修《名哲言行录》。',
        },
      ],
      furtherReading: '建议结合亚里士多德《形而上学》第 1 卷第 3 章，体会“第一哲学家”在希腊思想史中的定位。',
    },
    argumentGraph: {
      title: '泰勒斯的自然本原论证重构',
      subtitle: '从生命经验观察跃迁至统一宇宙质料的首次尝试',
      nodes: [
        {
          id: 't-p1',
          kind: 'premise',
          label: '生命滋养皆需湿润',
          summary: '种子、植物、动物的生长都离不开水分。',
          detail: '亚里士多德推测泰勒斯的经验起点：生物体内充满了水分，失去水分便走向枯萎与死亡。',
        },
        {
          id: 't-p2',
          kind: 'premise',
          label: '水可呈现三态变化',
          summary: '液态、气态与固态提示单一质料能呈现截然不同的外观。',
          detail: '古人虽未建立分子理论，却早已观察到蒸发、降雨、结冰与泥沙淤积的自然循环。',
        },
        {
          id: 't-i1',
          kind: 'inference',
          label: '统一性原则（归纳）',
          summary: '多样的现象世界应能追溯至单一自然物质。',
          detail: '这是西方科学史上首次系统运用“化繁为简”的还原思维，取代了繁杂的神谱叙事。',
        },
        {
          id: 't-c1',
          kind: 'conclusion',
          label: '水是万物的本原',
          summary: '一切事物由水生成、由水维持，最终复归于水。',
          detail: '虽在具体化学上并不准确，却确立了“自然现象须由自然原因解释”的革命性准则。',
        },
        {
          id: 't-o1',
          kind: 'objection',
          label: '反驳：对立性质难题',
          summary: '湿冷的水如何生出干热的火？支撑水之物又是什么？',
          detail: '阿那克西曼德与赫拉克利特顺此发问，推动本原概念从具体元素走向抽象法则。',
        },
      ],
      edges: [
        { from: 't-p1', to: 't-i1', relation: 'supports' },
        { from: 't-p2', to: 't-i1', relation: 'supports' },
        { from: 't-i1', to: 't-c1', relation: 'derives' },
        { from: 't-o1', to: 't-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [],
      influenced: [
        { id: 'heraclitus', note: '继承自然本原追问，将静态物质水推进为动态的“火”与理性秩序逻各斯。' },
        { id: 'parmenides', note: '延续“万物背后必有统一根基”的直觉，但改用纯粹逻辑寻找永恒存在。' },
        { id: 'aristotle', note: '在《形而上学》中将泰勒斯奉为自然哲学与质料因探索的奠基人。' },
      ],
    },
    keyTermIds: ['arche', 'logos'],
  },
  {
    id: 'heraclitus',
    name: '赫拉克利特',
    foreignName: 'Heraclitus of Ephesus',
    years: '约前 535 – 前 475',
    origin: '小亚细亚 · 以弗所',
    eraId: 'ancient-greek',
    school: '爱奥尼亚自然哲学',
    themes: ['ontology', 'epistemology'],
    oneLineQuestion: '既然万物每时每刻都在流动变化，我们究竟还能抓紧什么恒定之物？',
    tagline: '“人不能两次踏入同一条河流”：流变与逻各斯的辩证诗人',
    tags: ['流变', '逻各斯', '对立统一'],
    flagshipDiagramId: 'heraclitus-parmenides',
    flagshipDiagramTitle: '变与不变的光谱张力：赫拉克利特 vs. 巴门尼德',
    layer1: {
      anxiety:
        '泰勒斯等人总想找一块静止不变的“基石”作为宇宙底牌，但赫拉克利特环顾四周，只看见火焰跳动、河水奔涌、生老病死、盛衰交替。他觉得把世界想象成死气沉沉的积木，完全错过了宇宙最鲜活的真相——变化本身才是永恒的。',
      analogyTitle: '熊熊燃烧的火焰与拉紧的弓弦',
      analogy:
        '蜡烛的火苗每一秒钟都在消耗新的蜡油、吐出新的热气，但形状却保持稳定。同样，弓和竖琴之所以能够张弓射箭或奏出乐音，恰恰靠的是两端彼此拉扯的相反张力。世界就像这团活火：在恒常的运动与冲突中保持动态平衡。',
      coreClaims: [
        '万物皆流（Panta Rhei），没有哪一件事物能静止不变地存在哪怕一瞬间。',
        '宇宙的本质是一团永恒的活火，按一定的分寸燃烧与熄灭。',
        '变化的背后并非混乱，而是统一的[[logos|逻各斯]]（理性法则与尺度）。',
        '对立面相互依存：“上坡路和下坡路是同一条路”，冲突是万物的驱动力。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '火与逻各斯：秩序隐藏在变化之中',
          content: [
            '很多人把赫拉克利特误解为“世界只是一团无序混沌”的相对主义者，这其实背离了他的本意。他确实说“人不能两次踏入同一条河流”，因为第二次踏入时，河水与你自己都已经改变；但正是同一条河道与同样的流动规律，让“河流”得以被认出。',
            '那个支配变化、让昼夜轮转、冷热交替保持比例的宇宙法则，他称之为[[logos|逻各斯]]。火既是宇宙流动的象征，也是能量转化的媒介——万物的生成与毁灭，都像黄金与商品的交换一样遵循精密的尺度。',
          ],
        },
        {
          title: '对立统一：最早的辩证法火种',
          content: [
            '赫拉克利特观察到，事物的价值与定义离不开其反面：“疾病使健康变得甜美，饥饿使饱足成为享受。” 如果没有张力与冲突，宇宙将停滞如一潭死水。',
            '这种“变化即存在、矛盾促成和谐”的洞见，在两千多年后被黑格尔热忱赞叹：“没有哪一个赫拉克利特的命题，我没有纳入我的逻辑学中。”',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '如果一切都在变，连“变化本身”还成立吗？',
          objection: '巴门尼德与后来的柏拉图警告：若事物每瞬息都在改变，词义就会彻底瓦解，一切知识与判断都无法成立。',
          reply: '赫拉克利特以[[logos|逻各斯]]回应——个别事物在流变，但支配流变的规律与对立结构本身是恒常不变的。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'hera-q1',
          chinese: '你不能两次踏入同一条河流。',
          original: 'Ποταμοῖς τοῖς αὐτοῖς ἐμβαίνομέν τε καὶ οὐκ ἐμβαίνομεν. (No man ever steps in the same river twice.)',
          originalLang: '古希腊语',
          source: '残篇 DK B91 / B49a',
          commentary: '流水不断更新，脚下踏入的已非昨日之水；甚至“踏入者”本人也随时间改变。同一性不是死板的静止，而是动态的延续。',
        },
        {
          id: 'hera-q2',
          chinese: '这个世界对一切存在者都是同一的……它过去、现在和将来都是一团永恒的活火，按一定分寸燃烧，按一定分寸熄灭。',
          original: 'Κόσμον τόνδε... πῦρ ἀείζωον, ἁπτόμενον μέτρα καὶ ἀποσβεννύμενον μέτρα.',
          originalLang: '古希腊语',
          source: '残篇 DK B30',
          commentary: '用“分寸（metra）”强调宇宙变化绝非失控火灾，而是受[[logos|逻各斯]]节制的宏伟节奏。',
        },
      ],
      works: [
        {
          title: '《论自然》（残篇）',
          originalTitle: 'Περὶ φύσεως (On Nature)',
          year: '约前 500',
          description: '以警句式、晦涩诗意的断片留存于世，现存约 130 余条残篇，被古代人称为“晦涩的哲学家”。',
        },
      ],
      furtherReading: '推荐阅读赫拉克利特残篇集（第尔斯-克兰茨编号 DK B1、B30、B49a、B51、B60），并与巴门尼德《论自然》诗篇对照。',
    },
    argumentGraph: {
      title: '赫拉克利特的流变与逻各斯论证',
      subtitle: '在永不息止的流变之中确立宇宙理性尺度',
      nodes: [
        {
          id: 'h-p1',
          kind: 'premise',
          label: '经验万物恒在流变',
          summary: '河流、火焰、身体与昼夜没有一刻保持静止。',
          detail: '一切看似稳固的东西（如岩石或雕塑）只是变化速度较慢的过程。',
        },
        {
          id: 'h-p2',
          kind: 'premise',
          label: '对立张力产生稳定',
          summary: '琴弦与弓箭因相反方向的力量才得以维持结构。',
          detail: '没有冷就没有热，没有冲突就没有动态平衡与新的生成。',
        },
        {
          id: 'h-i1',
          kind: 'inference',
          label: '动态秩序需要内在法则',
          summary: '变化若无尺度将归于虚无，故必有恒常比例支配流变。',
          detail: '这一恒常秩序即逻各斯（Logos），它是宇宙理性与语言理解的共同根基。',
        },
        {
          id: 'h-c1',
          kind: 'conclusion',
          label: '万物皆流，逻各斯常驻',
          summary: '宇宙是依尺度燃烧与熄灭的永恒活火。',
          detail: '把“过程”而非“静止实体”置于本体论的核心位置。',
        },
        {
          id: 'h-o1',
          kind: 'objection',
          label: '反驳：知识对象消解',
          summary: '巴门尼德质疑：流变包含“曾是又不是”的矛盾。',
          detail: '若严格遵从不矛盾律，变化便不可能存在——这直接点燃了古希腊第一次本体论大对决。',
        },
      ],
      edges: [
        { from: 'h-p1', to: 'h-i1', relation: 'supports' },
        { from: 'h-p2', to: 'h-i1', relation: 'supports' },
        { from: 'h-i1', to: 'h-c1', relation: 'derives' },
        { from: 'h-o1', to: 'h-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'thales', note: '回应米利都学派对宇宙本原的追问，以动态活火取代单一水元素。' },
      ],
      influenced: [
        { id: 'parmenides', note: '巴门尼德据信正是针对“变与不变混同”发起了最猛烈的逻辑反击。' },
        { id: 'plato', note: '接受“感官世界万物皆流”的判断，因此推论真理必须位于永恒理念界。' },
        { id: 'hegel', note: '直接吸收其对立统一与生成思想，铸就近代辩证法体系。' },
        { id: 'nietzsche', note: '盛赞赫拉克利特肯定流变与生命生成，视之为最接近自己的古代先知。' },
      ],
    },
    relatedExperiments: ['ship-of-theseus'],
    keyTermIds: ['arche', 'logos', 'dialectic'],
  },
  {
    id: 'parmenides',
    name: '巴门尼德',
    foreignName: 'Parmenides of Elea',
    years: '约前 515 – 前 450',
    origin: '南意大利 · 埃利亚',
    eraId: 'ancient-greek',
    school: '埃利亚学派',
    themes: ['ontology', 'epistemology'],
    oneLineQuestion: '如果“变化”意味着某种东西从“不存在”冒出来，它真的合乎逻辑吗？',
    tagline: '理性主义鼻祖：敢于用纯粹逻辑否定眼睛看见的世界',
    tags: ['存在论', '逻辑推理', '变与不变'],
    flagshipDiagramId: 'heraclitus-parmenides',
    flagshipDiagramTitle: '变与不变的光谱张力：赫拉克利特 vs. 巴门尼德',
    layer1: {
      anxiety:
        '巴门尼德被赫拉克利特和日常经验中“生灭无常”的观念深深困扰：一块冰融化后，原来的“冰”去了哪？变成了“非存在”吗？而新的“水”是从“虚无”中跳出来的吗？作为一名执着的逻辑学家，他决意只相信推理，绝不盲信会骗人的感官。',
      analogyTitle: '理性法庭否决了眼睛的假证词',
      analogy:
        '你在炎热的沙漠里看见远处闪闪发光的湖水，眼睛言之凿凿地说“那里有水”，但理性告诉你海市蜃楼的原理。巴门尼德把这种态度推到极致：我们日常看到的运动、生灭、万物之多，全都是一场集体海市蜃楼；唯有经得起逻辑检验的、永恒不变的“存在”才是真的。',
      coreClaims: [
        '唯一正确的道路：“存在者存在，非存在者不存在。”',
        '“非存在（虚无）”既不能被思想，也不能被言说，因此绝对不存在。',
        '既然无物能来自虚无、亦无物能化为虚无，真正的[[being|存在]]必定是不生不灭、永恒唯一、连续不可分且静止不动的。',
        '感官世界带来的变化与多样性只是凡人的“意见（Doxa）”，唯有理性通向“真理（Alētheia）”。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '西方哲学第一条严格演绎链条',
          content: [
            '如果说赫拉克利特用诗意洞察世界，巴门尼德则是用冷峻的公理化演绎铸造铁笼。他的推理几乎简单到令人生畏：一旦你试图思考“虚无”，你脑中浮现的总是“某物”，因此绝对的“非存在”是不可思议的。',
            '由此一步步推出惊人推论：如果存在能够“诞生”，那它诞生前必来自“非存在”，但非存在不存在，所以存在绝无诞生；如果存在能够“变化”或“运动”，那就意味着它变成它现在“不是”的状态，或移动到没有存在（虚空）的地方——而虚空正是“非存在”！于是运动与变化被逻辑宣判死刑。',
          ],
        },
        {
          title: '完美之球：思想与存在是同一的',
          content: [
            '巴门尼德把真实的[[being|存在]]比作一个从各处看都均匀圆满的球体：没有缺口，没有起点与终点，没有过去与将来，只有永恒的“现在”。',
            '这个结论虽然极其反直觉，却像一颗震撼弹炸裂了古希腊思想界。此后的原子论（承认“虚空”存在）与柏拉图理念论（把永恒存在与流变感官分成两个世界），全都是为了解开巴门尼德设下的逻辑死结。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '这显然违背了常识：我明明能走过房间！',
          objection: '面对如此怪异的结论，日常经验必然大声抗议：运动与变化无处不在，逻辑不可能推翻现实。',
          reply: '巴门尼德冷淡回应：感官经常犯错，唯有逻辑不可自相矛盾。更深层的破解要等到柏拉图与亚里士多德——区分“完全的不存在”与“属性上的改变（潜能向现实转化）”。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'parm-q1',
          chinese: '存在者存在，不可能不存在；这是确信的路径，因为它通往真理。',
          original: 'Ἡ μὲν ὅπως ἔστιν τε καὶ ὡς οὐκ ἔστι μὴ εἶναι. (What is, is; what is not, is not.)',
          originalLang: '古希腊语',
          source: '《论自然》残篇 DK B2',
          commentary: '这句看似废话的同义反复，却是西方历史上第一次把同一律与不矛盾律变成检验宇宙实在的最高法庭。',
        },
        {
          id: 'parm-q2',
          chinese: '能被思想者与能存在者是同一的。',
          original: 'Τὸ γὰρ αὐτὸ νοεῖν ἐστίν τε καὶ εἶναι. (For thought and being are the same.)',
          originalLang: '古希腊语',
          source: '《论自然》残篇 DK B3',
          commentary: '奠定了西方唯理论的深层信仰：宇宙的终极结构必然服从理性逻辑，否则根本无法被思想触及。',
        },
      ],
      works: [
        {
          title: '《论自然》（哲理诗残篇）',
          originalTitle: 'Περὶ φύσεως (On Nature)',
          year: '约前 480',
          description: '借女神启示之口讲述“真理之路”（纯理性演绎存在）与“意见之路”（凡人感官幻象），现存约 160 行诗句。',
        },
      ],
      furtherReading: '可对比阅读柏拉图《智者篇》——柏拉图在其中自称完成了一次对“父亲巴门尼德”的“弑父”理论突破。',
    },
    argumentGraph: {
      title: '巴门尼德“存在唯一不变”演绎链',
      subtitle: '不依靠任何经验观察，仅凭逻辑推出反常识结论',
      nodes: [
        {
          id: 'pm-p1',
          kind: 'premise',
          label: '非存在不可思想',
          summary: '“虚无”不能作为思想或言说的对象。',
          detail: '一旦你说出“非存在”，你似乎就赋予了它某种概念指向，陷入自相矛盾。',
        },
        {
          id: 'pm-p2',
          kind: 'premise',
          label: '变化预设了非存在',
          summary: '生成、毁灭与运动分别要求“从无到有”“从有到无”与“虚空”。',
          detail: '如果空间里到处都塞满存在且绝无虚空，事物便无处可挪动。',
        },
        {
          id: 'pm-i1',
          kind: 'inference',
          label: '排除虚无与变化',
          summary: '凡逻辑上包含“非存在”的现象，皆不可能是真实实在。',
          detail: '严苛贯彻“真理只服从逻辑，不服从感官”的铁律。',
        },
        {
          id: 'pm-c1',
          kind: 'conclusion',
          label: '存在永恒单一静止',
          summary: '真实的存在不生不灭、连续完满如圆满球体。',
          detail: '凡人眼中的运动、生灭与复数世界，皆属误导人的“意见”。',
        },
        {
          id: 'pm-o1',
          kind: 'objection',
          label: '反驳：“是”的多义性',
          summary: '混淆了“存在意义的‘是’”与“谓述属性的‘是’”。',
          detail: '柏拉图在《智者篇》指出：“红球不是蓝的”并不意味着球等于“绝对虚无”，而是它具有“相异”的属性。',
        },
      ],
      edges: [
        { from: 'pm-p1', to: 'pm-i1', relation: 'supports' },
        { from: 'pm-p2', to: 'pm-i1', relation: 'supports' },
        { from: 'pm-i1', to: 'pm-c1', relation: 'derives' },
        { from: 'pm-o1', to: 'pm-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'heraclitus', note: '以极端的逻辑纯洁性反对“万物既是又不是”的流变观念。' },
      ],
      influenced: [
        { id: 'zeno-elea', note: '芝诺是巴门尼德最忠实的弟子，构造运动悖论替老师辩护。' },
        { id: 'plato', note: '柏拉图将“永恒不变的存在”升华为独立于感官的理念世界。' },
        { id: 'descartes', note: '继承“宁信清晰理性、怀疑感官幻觉”的唯理论基因。' },
      ],
    },
    keyTermIds: ['being', 'reductio', 'rationalism'],
  },
  {
    id: 'zeno-elea',
    name: '埃利亚的芝诺',
    foreignName: 'Zeno of Elea',
    years: '约前 495 – 前 430',
    origin: '南意大利 · 埃利亚',
    eraId: 'ancient-greek',
    school: '埃利亚学派',
    themes: ['ontology', 'epistemology'],
    oneLineQuestion: '一支飞行的箭在每一个瞬间都占满自己的位置，那它究竟在何时“动”？',
    tagline: '悖论大师：用“阿喀琉斯追不上乌龟”逼迫数学革命',
    tags: ['悖论', '归谬法', '无穷'],
    layer1: {
      anxiety:
        '老师巴门尼德说“世界静止不动”，全希腊人都在哈哈大笑，觉得这老头疯了。芝诺于是决定反击：“你们笑我们违背常识？好，那我就顺着你们‘时间空间可以无限切分’的常识往下推，看看常识自己有多荒谬！”',
      analogyTitle: '永远走不完的最后一半路程',
      analogy:
        '你想走出房门，先得走完一半距离；想走完剩下的一半，又得先走完其中的一半……如此无限分割下去，你永远面临无穷多个“先决任务”。既然有限时间内不可能完成无穷多个步骤，迈出第一步竟成了逻辑奇迹。',
      coreClaims: [
        '通过[[reductio|归谬法]]：先假设对手的“多元与运动”成立，再推出无法接受的矛盾。',
        '阿喀琉斯与乌龟：快跑者每追到乌龟刚才的位置，乌龟又爬出了一小段，距离永远大于零。',
        '飞矢不动：如果时间由不可再分的“瞬间”组成，飞矢在每个瞬间都静止，一堆静止相加怎能变成运动？',
      ],
    },
    layer2: {
      sections: [
        {
          title: '归谬法的艺术与逻辑武器化',
          content: [
            '亚里士多德称芝诺为“辩证法的发明人”。他不再正面陈述宏大宇宙图景，而是专攻对方的逻辑漏洞——这一方法称为[[reductio|归谬法]]。',
            '芝诺的四个著名运动[[paradox|悖论]]精准击中了人类概念中最脆弱的盲区：**连续性**与**无穷小**。无论是“空间无限可分”（阿喀琉斯、二分法），还是“时间由离散瞬间拼成”（飞矢不动、运动场悖论），只要分析不够精密，就会立刻陷入死胡同。',
          ],
        },
        {
          title: '两千年后微积分才真正给出数学回击',
          content: [
            '直到 19 世纪柯西与魏尔斯特拉斯严格建立**极限与收敛级数**理论，数学家才严密证明：无穷多项之和可以是一个有限值（如 1/2 + 1/4 + 1/8 + ... = 1），快跑者在有限时间内完全能追上乌龟。',
            '但直到今天，在量子力学关于时空是否离散的争论中，芝诺“飞矢不动”的哲学回响仍未完全平息。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '第欧根尼默不作声站起来走了两步反驳芝诺',
          objection: '犬儒学派的第欧根尼曾用实际行走来嘲弄运动悖论，认为现实动作已经击败了纸面诡辩。',
          reply: '这恰恰误解了芝诺的用心。芝诺当然知道人能走路，他要问的是：“我们对时间和空间的概念模型，究竟错在哪里，才推不出走路这件事？”',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'zeno-q1',
          chinese: '飞行的箭是静止的。',
          original: 'Ὁ φερόμενος ὀϊστὸς ἕστηκεν. (The flying arrow is at rest.)',
          originalLang: '古希腊语',
          source: '亚里士多德《物理学》第 6 卷转引',
          commentary: '在任何一个没有持续长度的“此刻”，箭都占据与自身体积相等的空间；若运动无非是一连串瞬间静止，运动之谜便被赤裸暴露。',
        },
      ],
      works: [
        {
          title: '《芝诺悖论》（经亚里士多德转述）',
          originalTitle: 'Paradoxes preserved in Aristotle’s Physics',
          year: '约前 460',
          description: '原著四十余条论证仅存残篇，其中四大运动悖论深刻影响了数学史与物理学史。',
        },
      ],
      furtherReading: '建议搭配伯特兰·罗素《我们的外在世界知识》中对芝诺悖论的现代数学阐释阅读。',
    },
    argumentGraph: {
      title: '芝诺“飞矢不动”归谬论证',
      subtitle: '以离散时间假设推导运动不可能成立',
      nodes: [
        {
          id: 'ze-p1',
          kind: 'premise',
          label: '时间由瞬间构成',
          summary: '假设时间是一系列没有长度的“现在”拼凑而成。',
          detail: '这是常见于朴素直觉与某些离散时空模型的底层前提。',
        },
        {
          id: 'ze-p2',
          kind: 'premise',
          label: '单瞬无位移即静止',
          summary: '在任意单一瞬间里，箭只占据与其身长相等的空间。',
          detail: '在零时长内无法发生任何位置变化，故此时刻它必然处于静止。',
        },
        {
          id: 'ze-i1',
          kind: 'inference',
          label: '静止之合仍为静止',
          summary: '如果箭在每一个瞬间都静止，那么它在整个时间段都静止。',
          detail: '把无穷多个零加起来，在朴素算术里永远只能得到零。',
        },
        {
          id: 'ze-c1',
          kind: 'conclusion',
          label: '运动的概念自相矛盾',
          summary: '故常识中的运动无法无矛盾地被理解。',
          detail: '芝诺以此替老师巴门尼德辩护，逼迫后世重新定义速度与连续性。',
        },
        {
          id: 'ze-o1',
          kind: 'objection',
          label: '反驳：瞬时速度与极限',
          summary: '运动并非某瞬间的内部状态，而是位置函数在该点的导数极限。',
          detail: '罗素称之为“at-at 理论”：在不同时刻处于不同位置，本身就构成运动。',
        },
      ],
      edges: [
        { from: 'ze-p1', to: 'ze-i1', relation: 'supports' },
        { from: 'ze-p2', to: 'ze-i1', relation: 'supports' },
        { from: 'ze-i1', to: 'ze-c1', relation: 'derives' },
        { from: 'ze-o1', to: 'ze-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'parmenides', note: '为捍卫老师“存在唯一静止”的惊世论断而锻造归谬利器。' },
      ],
      influenced: [
        { id: 'aristotle', note: '在《物理学》中首次系统区分“潜无穷”与“实无穷”以回应芝诺。' },
        { id: 'russell', note: '将现代数理连续统理论用于彻底解开芝诺悖论并赞誉其深刻。' },
      ],
    },
    keyTermIds: ['reductio', 'paradox'],
  },
  {
    id: 'socrates',
    name: '苏格拉底',
    foreignName: 'Socrates',
    years: '前 469 – 前 399',
    origin: '雅典',
    eraId: 'ancient-greek',
    school: '古典雅典哲学',
    themes: ['ethics', 'epistemology'],
    oneLineQuestion: '你确信自己知道什么是“正义”“勇敢”和“幸福”吗？经得起三次追问吗？',
    tagline: '未经审视的人生不值得过：以无知之智唤醒雅典灵魂的牛虻',
    tags: ['产婆术', '美德即知识', '人文转向'],
    layer1: {
      anxiety:
        '雅典广场上人人都自信满满：将军自诩懂得勇敢，政客高谈正义，智者兜售“如何赢下辩论”的收费课程。苏格拉底却敏锐发现：如果人们连“什么叫好”都没搞清楚，再聪明的演讲技巧也只会让社会更高效地坠入灾难。',
      analogyTitle: '灵魂的助产士与沉睡骏马上的牛虻',
      analogy:
        '苏格拉底自称像他做助产士的母亲一样，自己不“生产”现成答案，而是帮别人把藏在心中的模糊念头接生出来，并检验它是真知还是怪胎。他又把自己比作一只牛虻，不断叮咬雅典这匹庞大却迟钝的骏马，好让它保持清醒。',
      coreClaims: [
        '“我唯一知道的，就是我一无所知”——承认无知是一切真知的起点。',
        '通过[[elenchus|反诘法 / 产婆术]]层层追问定义与反例，剥除虚假的确定感。',
        '美德即知识：没有人会在真正明白什么是善的情况下故意作恶；作恶皆源于无知。',
        '灵魂的照料远比财富、名声与肉体享乐更加重要。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '人文转向：把哲学从星空请回人间',
          content: [
            '西塞罗评价苏格拉底“第一个把哲学从天上召唤下来，安置于城市与家庭之中”。他不再热衷争论宇宙是水还是火，而是每天赤脚走上雅典市集，拦住路人追问：什么是虔敬？什么是友谊？什么是[[eudaimonia|幸福]]？',
            '在对话中他采用著名的[[elenchus|反诘法]]：先请对方给出一个普遍定义（如“正义就是有借有还”），再抛出巧妙反例（“如果疯了的朋友向你索要他寄存的刀呢？”），逼迫对方发现矛盾、重建更严谨的理解。',
          ],
        },
        {
          title: '苏格拉底式殉道：思想良心的永恒坐标',
          content: [
            '公元前 399 年，雅典陪审团以“不敬城邦诸神”和“腐蚀青年”两项罪名判处他饮鸩而死。朋友已买通狱卒劝他潜逃，苏格拉底却拒绝了：他一生享受雅典法律保护，若因判决不利就逃避法律，便违背了自己坚持一生的正义原则。',
            '他从容饮下毒芹汁的画面，使“哲学”从此不再只是聪明人的文字游戏，而成为关乎人格尊严与生命选择的终极实践。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '“知善必行善”忽视了人的意志软弱',
          objection: '亚里士多德指出现实中存在大量“明知不该却控制不住”的现象（意志薄弱 akrasia），例如明知熬夜有害健康却依然刷手机。',
          reply: '苏格拉底会辩护说，那一刻人只是口头知道有害，内心却被“当下爽感大于长远健康”的错误估价支配，仍属局部无知。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'soc-q1',
          chinese: '未经审视的人生不值得过。',
          original: 'Ὁ δὲ ἀνεξέταστος βίος οὐ βιωτὸς ἀνθρώπῳ. (The unexamined life is not worth living.)',
          originalLang: '古希腊语',
          source: '柏拉图《申辩篇》38a',
          commentary: '人若只是机械重复传统、潮流与本能，便从未真正活出理性的主体性。反思不是奢侈品，而是人之为人的尊严所在。',
        },
        {
          id: 'soc-q2',
          chinese: '一个好人是不会受到任何伤害的，无论活着还是死去。',
          original: 'Οὐκ ἔστιν ἀνδρὶ ἀγαθῷ κακὸν οὐδὲν οὔτε ζῶντι οὔτε τελευτήσαντι.',
          originalLang: '古希腊语',
          source: '柏拉图《申辩篇》41d',
          commentary: '外在的羞辱、贫穷或死亡只能毁伤身体，却无法损毁一个人高贵的灵魂品格——这直接启发了后世斯多葛学派。',
        },
      ],
      works: [
        {
          title: '未亲自著书（通过柏拉图与色诺芬留存）',
          originalTitle: 'Plato’s Early Dialogues (Apology, Crito, Euthyphro)',
          year: '前 5 世纪末',
          description: '苏格拉底认为活的对话胜过死板的书卷；要认识真实的他，首选柏拉图早期对话录《申辩篇》《克里托篇》。',
        },
      ],
      furtherReading: '强烈推荐阅读柏拉图《申辩篇》全文，只需半小时即可直击西方哲学的精神源头。',
    },
    argumentGraph: {
      title: '苏格拉底“美德即知识”核心推演',
      subtitle: '把伦理品质锚定在理性认识与灵魂福祉之上',
      nodes: [
        {
          id: 's-p1',
          kind: 'premise',
          label: '人皆趋向自认为的善',
          summary: '没有人会单纯因为“这是伤害自己的坏事”而渴望去做它。',
          detail: '即便作恶者，在行动瞬间往往也误把财富、复仇或短乐当成了“对自己有利的好东西”。',
        },
        {
          id: 's-p2',
          kind: 'premise',
          label: '作恶源于价值判断误区',
          summary: '错误行为来自混淆了真正的灵魂福祉与虚假的表象利益。',
          detail: '通过反诘法检视定义，便能揭开这种认知错觉。',
        },
        {
          id: 's-i1',
          kind: 'inference',
          label: '真知必引导正确抉择',
          summary: '一旦真正透彻理解何谓真善，理性意愿便会自然倾向于它。',
          detail: '因此道德教育的核心不是死记戒律，而是训练清晰的反思能力。',
        },
        {
          id: 's-c1',
          kind: 'conclusion',
          label: '美德即知识，需审视人生',
          summary: '照料灵魂与持续理性自省，是通向幸福（Eudaimonia）的唯一道路。',
          detail: '宁愿蒙受不义而受害，也绝不主动行不义而腐败自己的灵魂。',
        },
        {
          id: 's-o1',
          kind: 'objection',
          label: '反驳：意志薄弱（Akrasia）',
          summary: '知道应该节制却仍然纵欲，说明知识不等于德性。',
          detail: '亚里士多德由此补入“实践习惯与欲望训练”的重要性，完善了美德伦理学。',
        },
      ],
      edges: [
        { from: 's-p1', to: 's-i1', relation: 'supports' },
        { from: 's-p2', to: 's-i1', relation: 'supports' },
        { from: 's-i1', to: 's-c1', relation: 'derives' },
        { from: 's-o1', to: 's-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'thales', note: '回应自然哲学传统，转而将理性追问聚焦于人类灵魂与伦理生活。' },
      ],
      influenced: [
        { id: 'plato', note: '柏拉图作为他最杰出的学生，用一生写作将其精神发扬为宏伟体系。' },
        { id: 'epictetus', note: '斯多葛学派将苏格拉底面对死亡的宁静与道德自足奉为最高楷模。' },
        { id: 'kierkegaard', note: '赞叹苏格拉底的“反讽”与个体良知，视为存在主义先驱。' },
      ],
    },
    keyTermIds: ['elenchus', 'eudaimonia', 'reductio'],
  },
  {
    id: 'plato',
    name: '柏拉图',
    foreignName: 'Plato',
    years: '前 427 – 前 347',
    origin: '雅典',
    eraId: 'ancient-greek',
    school: '学园派（柏拉图主义）',
    themes: ['ontology', 'epistemology', 'political', 'ethics'],
    oneLineQuestion: '既然现实世界中的圆都不完美、正义都易逝，我们脑中永恒的标准从哪来？',
    tagline: '西方哲学全是他的注脚：理念界、洞穴寓言与理想国蓝图',
    tags: ['理念论', '洞穴寓言', '理想国'],
    flagshipDiagramId: 'plato-cave-line',
    flagshipDiagramTitle: '洞穴寓言与线段喻阶梯：四级认知与实在跃迁',
    layer1: {
      anxiety:
        '柏拉图亲眼目睹自己最敬爱的导师苏格拉底，被雅典的“民主投票”合法处死。他痛心疾首地意识到：如果社会只听信情绪化的多数意见，没有永恒不变的真理与正义标准，任何政体都会滑向腐败与暴政。他必须为真理找到一座不会被投票推翻的城堡。',
      analogyTitle: '黑洞墙壁上的影子 vs. 洞外的太阳',
      analogy:
        '想象一群人从小被铁链锁在地下洞穴，只能盯着石壁上火光映出的木偶影子，以为那就是全世界。某天一个囚徒挣脱枷锁走出洞口，起初被阳光刺得双目流泪，但最终看见了真实的花草与万物之源的太阳。柏拉图说：我们日常看见的感官世界就是洞穴影子，真正的实在（理念）在洞外。',
      coreClaims: [
        '世界分为两层：变动不居的感官世界（影子）与永恒完美的[[eidos|理念]]世界（原型）。',
        '真正的知识不是灌输，而是灵魂通过理性与[[dialectic|辩证法]]“回忆”起先天的理念。',
        '通过“线段喻”划分从影象、信念、数学理智到理念辩证的四级认知阶梯。',
        '正义的城邦正如正义的灵魂：理性（哲学王）统御激情（护卫者）与欲望（生产者）。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '如何化解赫拉克利特与巴门尼德的百年死局？',
          content: [
            '柏拉图天才地做了一次“分家”：他把赫拉克利特的“万物皆流”留给了感官世界——桌椅会腐烂、美貌会凋零、今天的好天气明天就会变；而把巴门尼德的“永恒不变”请进了更高的[[eidos|理念]]世界——“三角形”的定义、“美本身”、“善的理念”永不褪色。',
            '一切具体的美花、正义判决，之所以能被称作美或正义，是因为它们“分有（methexis）”或“模仿”了那个完美不变的理念原型。',
          ],
        },
        {
          title: '理想国与哲学王：理性统治的乌托邦争议',
          content: [
            '在《理想国》中，柏拉图提出惊人的政治构想：唯有当哲学家成为国王，或者国王真正学会哲学，城邦与人类才可能摆脱苦难。因为他相信洞外见过太阳的人，才不会被眼前的权钱幻影迷惑。',
            '然而这一精英蓝图也遭到波普尔等现代思想家的严厉批判，认为赋予少数人垄断“终极真理”的权力很容易滑向封闭的威权统治。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '“第三人论证”：理念之上还需要理念吗？',
          objection: '柏拉图自己（在《巴门尼德篇》）与亚里士多德都提出致命反问：如果两个具体的人相似，是因为他们分有了“人”的理念；那么“人”和“人的理念”又相似，岂不是需要“第三个人”的理念？如此无穷倒退。',
          reply: '这一尖锐自我批判迫使亚里士多德放弃“理念独立漂浮在天国”，转而提出形式内在于具体事物之中的[[hylomorphism|质形论]]。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'plato-q1',
          chinese: '除非哲学家成为王，或者这世上现有的王和统治者真正严肃地研究哲学……否则城邦乃至整个人类的苦难将永无止境。',
          original: 'Ἐὰν μὴ ἢ οἱ φιλόσοφοι βασιλεύσωσιν ἐν ταῖς πόλεσιν...',
          originalLang: '古希腊语',
          source: '《理想国》第 5 卷 473c–d',
          commentary: '柏拉图将“智慧”与“权力”的合一视为医治政治腐败的终极药方，但也由此引发两千年来关于精英政治与民主制的持久交锋。',
        },
        {
          id: 'plato-q2',
          chinese: '善的理念是一切知识与真理的原因，正如太阳不仅让物体被看见，还赋予它们生长与生命。',
          original: 'Τοῦτο τοίνυν τὸ τὴν ἀλήθειαν παρέχον τοῖς γιγνωσκομένοις... τὴν τοῦ ἀγαθοῦ ἰδέαν.',
          originalLang: '古希腊语',
          source: '《理想国》第 6 卷 508e',
          commentary: '太阳比喻点明了柏拉图哲学的最高顶峰：终极真理、存在与伦理之“善”是同一的。',
        },
      ],
      works: [
        {
          title: '《理想国》',
          originalTitle: 'Πολιτεία (Republic)',
          year: '约前 375',
          description: '西方哲学史最丰碑式的著作，横跨正义论、政治制度、教育、艺术、灵魂三分与洞穴寓言。',
        },
        {
          title: '《会饮篇》与《斐多篇》',
          originalTitle: 'Symposium / Phaedo',
          year: '约前 385',
          description: '分别探讨爱欲如何由肉体攀升至美的理念，以及灵魂不朽与苏格拉底从容赴死。',
        },
      ],
      furtherReading: '怀特海曾言：“全部西方哲学传统，不过是柏拉图哲学的一系列注脚。”推荐先读《理想国》第 6–7 卷。',
    },
    argumentGraph: {
      title: '柏拉图的双层实在与知识论证',
      subtitle: '以理念论同时奠定本体论、认识论与政治正义',
      nodes: [
        {
          id: 'p-p1',
          kind: 'premise',
          label: '真知必须永恒不变',
          summary: '变动易逝的东西只能产生意见（Doxa），而非可靠知识。',
          detail: '继承巴门尼德对真理确定性的高要求。',
        },
        {
          id: 'p-p2',
          kind: 'premise',
          label: '感官事物皆有缺陷',
          summary: '世上没有完全平直的线，也没有绝对无瑕的美与正义。',
          detail: '但我们却能一眼认出某个圆“画得不够圆”，说明心中早有完美参照。',
        },
        {
          id: 'p-i1',
          kind: 'inference',
          label: '必存在超感官的理念原型',
          summary: '只有独立于肉眼的完美形式（Eidos），才能成为数学与道德的标准。',
          detail: '这就是洞穴之外被太阳照亮的实在层级。',
        },
        {
          id: 'p-c1',
          kind: 'conclusion',
          label: '灵魂攀升与哲学王之治',
          summary: '教育是灵魂的“转向”，政治应由洞见善之理念的理性者引领。',
          detail: '将认知阶梯（线段喻）与社会治理直接贯通。',
        },
        {
          id: 'p-o1',
          kind: 'objection',
          label: '反驳：天国二元割裂',
          summary: '第三人论证与亚里士多德质疑理念无法解释现实事物的运动。',
          detail: '波普尔则在政治层面警觉“哲学王”可能演变为封闭社会威权。',
        },
      ],
      edges: [
        { from: 'p-p1', to: 'p-i1', relation: 'supports' },
        { from: 'p-p2', to: 'p-i1', relation: 'supports' },
        { from: 'p-i1', to: 'p-c1', relation: 'derives' },
        { from: 'p-o1', to: 'p-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'socrates', note: '继承师父对普遍定义（“什么是美/正义？”）的执着追问。' },
        { id: 'heraclitus', note: '接受其对感官世界流动易变的诊断。' },
        { id: 'parmenides', note: '将永恒单一不变的存在提升为超越时空的理念世界。' },
      ],
      influenced: [
        { id: 'aristotle', note: '在学园师从柏拉图二十年，最终以“吾爱吾师，吾更爱真理”创立质形论。' },
        { id: 'plotinus', note: '将其理念界与善之太阳发展为“太一流溢”的新柏拉图主义体系。' },
        { id: 'augustine', note: '将基督教上帝与永恒理念界融合，塑造整个中世纪思想底色。' },
        { id: 'descartes', note: '天赋观念与理性优先传统遥承柏拉图灵魂回忆说。' },
      ],
    },
    relatedExperiments: ['cave-prisoner'],
    keyTermIds: ['eidos', 'dialectic', 'being'],
  },
  {
    id: 'aristotle',
    name: '亚里士多德',
    foreignName: 'Aristotle',
    years: '前 384 – 前 322',
    origin: '马其顿 · 斯塔吉拉 / 雅典',
    eraId: 'ancient-greek',
    school: '逍遥学派（吕克昂学院）',
    themes: ['ontology', 'epistemology', 'ethics', 'political'],
    oneLineQuestion: '本质真的躲在另一个天国里吗？为什么不能直接研究眼前活生生的橡树与人？',
    tagline: '百科全书式巨匠：四因说、逻辑学、美德伦理与中庸智慧',
    tags: ['四因说', '质形论', '幸福与中庸'],
    flagshipDiagramId: 'aristotle-four-causes',
    flagshipDiagramTitle: '四因说拆解器：质料、形式、动力与目的的统一',
    layer1: {
      anxiety:
        '拉斐尔名画《雅典学院》里，柏拉图手指天空，亚里士多德却掌心向下指向大地。这位全才哲学家觉得：如果一匹马的本质跑到天国去独立漂浮了，那眼前这匹奔跑吃草的活马还算什么？我们必须把哲学从遥远的理念云端拉回到真实、可观察的日常世界里。',
      analogyTitle: '一颗橡子长成参天橡树的内在蓝图',
      analogy:
        '要彻底解释一座青铜雕像为什么存在，仅说“因为它是青铜做的”远远不够。你得问四个问题：它是什么材料（质料因）？它长成什么形状（形式因）？谁敲打雕刻了它（动力因）？造它出来是为了什么（目的因）？世界上的万物都是这样从“潜能”走向“现实”的。',
      coreClaims: [
        '[[ousia|实体]]是个别具体事物，是质料与形式的统一体（[[hylomorphism|质形论]]）。',
        '彻底解释任何事物需要四因：质料因、形式因、动力因、目的因（[[telos|目的]]）。',
        '形式逻辑的奠基人：发明三段论体系，确立不矛盾律与排中律。',
        '人生的终极目的是[[eudaimonia|幸福]]，需在实践中培养合乎“中庸”的品格美德。',
      ],
    },
    layer2: {
      sections: [
        {
          title: '四因说与潜能—现实：优雅化解“变化之谜”',
          content: [
            '面对巴门尼德“无不能生有”的千古难题，亚里士多德巧妙引入一对概念：**潜能（dynamis）**与**现实（energeia）**。橡子还不是橡树，但它不是“绝对虚无”——它是**潜在的橡树**！变化不再是魔术般从无到有，而是内在潜能一步步实现为完满形式。',
            '四因说则是古希腊最完整的解释框架。在自然界里，生物的形式、动力与目的往往合一（橡子自己驱使自己长成橡树）；而追问整个宇宙运动的终极源头时，亚里士多德推出了著名的[[unmoved-mover|第一推动者]]。',
          ],
        },
        {
          title: '美德伦理与金中庸：如何过好这一生？',
          content: [
            '亚里士多德不像后来的康德那样列出一张冷冰冰的义务清单。他在《尼各马可伦理学》中问：“什么是一个人作为一个**人**的独特功能？”答案是合乎理性的灵魂活动。',
            '美德是在具体生活情境中反复操练出来的习惯，通常处于“不及”与“过度”的**中庸（Golden Mean）**位置：例如“勇敢”位于鲁莽与怯懦之间，“慷慨”位于挥霍与吝啬之间。它绝非平庸折中，而是在恰当时间、对象、动机与方式下做对的事。',
          ],
        },
      ],
      objections: [
        {
          objectionTitle: '自然界真的像人造物一样充满“目的（Telos）”吗？',
          objection: '培根、笛卡尔与达尔文以后的近代科学大幅抛弃了自然目的论：石头下落并不是“渴望回到大地中心”，长颈鹿脖子变长也不是“为了够树叶”。',
          reply: '尽管物理学剔除了外在目的论，但现代生物学中的功能分析与系统自组织概念（以及当代复兴的美德伦理学），依然深深回荡着亚里士多德的洞见。',
        },
      ],
    },
    layer3: {
      quotes: [
        {
          id: 'ari-q1',
          chinese: '吾爱吾师，吾更爱真理。',
          original: 'Amicus Plato, sed magis amica veritas.',
          originalLang: '拉丁语',
          source: '后世凝练自《尼各马可伦理学》1096a16',
          commentary: '在面对导师柏拉图理念论的重大分歧时，亚里士多德示范了学术共同体最珍贵的品质：尊重师承，但更忠于理性论证。',
        },
        {
          id: 'ari-q2',
          chinese: '人是天生的政治动物。',
          original: 'Ὁ ἄνθρωπος φύσει πολιτικὸν ζῷον.',
          originalLang: '古希腊语',
          source: '《政治学》第 1 卷 1253a',
          commentary: '人只有在城邦（Polis）共同体与语言交流中才能实现完整德性；脱离社会者“不是野兽，就是神明”。',
        },
        {
          id: 'ari-q3',
          chinese: '幸福是灵魂合乎完满德性的实现活动。',
          original: 'Ψυχῆς ἐνέργειά τις κατ’ ἀρετὴν τελείαν.',
          originalLang: '古希腊语',
          source: '《尼各马可伦理学》1102a5',
          commentary: '强调幸福不是被动的享受结果，而是一种积极展开、贯穿整个人生的实践状态。',
        },
      ],
      works: [
        {
          title: '《形而上学》与《物理学》',
          originalTitle: 'Metaphysics / Physics',
          year: '约前 335',
          description: '探讨实体、四因说、潜能与现实、以及宇宙终极的第一推动者。',
        },
        {
          title: '《尼各马可伦理学》',
          originalTitle: 'Nicomachean Ethics',
          year: '约前 340',
          description: '西方美德伦理学的永恒经典，至今仍是最富生命力的幸福与品格指南。',
        },
      ],
      furtherReading: '想立刻领略亚里士多德的清晰与温和，推荐从《尼各马可伦理学》第 1–2 卷（幸福与中庸）与第 8–9 卷（友谊）入手。',
    },
    argumentGraph: {
      title: '亚里士多德的质形论与幸福伦理推演',
      subtitle: '把本质拉回现实个体，并在实践德性中安放人生目的',
      nodes: [
        {
          id: 'a-p1',
          kind: 'premise',
          label: '个别事物才是实在',
          summary: '只有“这匹马”“这个人”能独立存在，共相无法离开个体悬空存在。',
          detail: '修正柏拉图理念二元论，避免第三人倒退悖论。',
        },
        {
          id: 'a-p2',
          kind: 'premise',
          label: '万物皆具内在目的',
          summary: '自然事物从潜能走向自身完满形式（Telos）。',
          detail: '四因（质料、形式、动力、目的）共同构成对变化的完备解释。',
        },
        {
          id: 'a-i1',
          kind: 'inference',
          label: '人的独特功能是理性',
          summary: '不同于植物（营养）与动物（感觉），人的圆满在于理性德性实践。',
          detail: '通过中庸之道与习惯养成，使理性与欲望达到和谐。',
        },
        {
          id: 'a-c1',
          kind: 'conclusion',
          label: '质形合一与 Eudaimonia',
          summary: '实体是质料与形式的统一；人生最高善是合乎德性的充盈幸福。',
          detail: '同时奠定了西方科学分类传统、形式逻辑与美德伦理学三大支柱。',
        },
        {
          id: 'a-o1',
          kind: 'objection',
          label: '反驳：机械论取消目的因',
          summary: '近代物理学与进化论以有效因果与自然选择取代目的论解释。',
          detail: '培根戏称目的因如同献给神的处女，虽神圣却不结果实。',
        },
      ],
      edges: [
        { from: 'a-p1', to: 'a-i1', relation: 'supports' },
        { from: 'a-p2', to: 'a-i1', relation: 'supports' },
        { from: 'a-i1', to: 'a-c1', relation: 'derives' },
        { from: 'a-o1', to: 'a-c1', relation: 'challenges' },
      ],
    },
    influences: {
      inspiredBy: [
        { id: 'plato', note: '二十年学园受教，继承对本质、知识与伦理的宏大野心，但批判理念分离。' },
        { id: 'socrates', note: '吸收对美德与幸福的核心关切，补上习惯与实践维度。' },
      ],
      influenced: [
        { id: 'aquinas', note: '被阿奎那尊称为“那位哲学家”，全面融入基督教神学体系。' },
        { id: 'bacon', note: '培根写《新工具》正是为了推翻并更新亚里士多德《工具论》的旧演绎法。' },
        { id: 'kant', note: '康德盛赞亚里士多德的形式逻辑近乎完备，同时以义务论回应美德伦理。' },
      ],
    },
    relatedExperiments: ['ship-of-theseus', 'trolley-problem'],
    keyTermIds: ['ousia', 'hylomorphism', 'telos', 'eudaimonia', 'unmoved-mover'],
  },
];

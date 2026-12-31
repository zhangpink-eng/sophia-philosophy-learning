import type { CulturalDecoderCase, DomainEvolutionTrack } from '../types/philosophy';

export const DOMAIN_EVOLUTION_TRACKS: DomainEvolutionTrack[] = [
  {
    domain: 'literature',
    title: '文学 × 哲学：两千六百年的灵魂剧场',
    subtitle: '从命运史诗、神学长诗到存在荒诞与科幻认识论',
    guidingQuestion: '当逻辑讲不通痛苦、自由与虚无时，文学如何用故事逼迫哲学继续追问？',
    arcSummary:
      '西方文学从来不是哲学的精美包装纸，而是一座永远先行半步的实验剧场：荷马先问命运，莎士比亚先演怀疑，陀思妥耶夫斯基先敲响无上帝深渊，卡夫卡与《黑客帝国》则让普通人在银幕与书页里提前活过存在异化与虚拟实在。',
    stages: [
      {
        eraId: 'ancient-greek',
        period: '前 8 – 前 4 世纪',
        landmark: '《荷马史诗》 · 《俄狄浦斯王》',
        headline: '从神明命运剧，走向悲剧净化',
        synthesis:
          '早期史诗用众神编织宇宙，而希腊悲剧则撕开“理性选择与宿命”的裂口。亚里士多德反驳柏拉图驱逐诗人的担忧，指出悲剧通过怜悯与恐惧演练伦理判断，让公民直面[[eudaimonia|幸福]]与运气的张力。',
        philosopherIds: ['thales', 'plato', 'aristotle'],
        keyTermIds: ['arche', 'eidos', 'eudaimonia'],
      },
      {
        eraId: 'hellenistic-roman',
        period: '前 3 世纪 – 公元 4 世纪',
        landmark: '《物性论》 · 《沉思录》',
        headline: '哲学化作慰藉灵魂的诗篇与日记',
        synthesis:
          '帝国时代个人变得渺小，文学不再只歌颂城邦英雄。卢克莱修用壮丽长诗传播[[atomism|原子论]]驱散死亡恐惧，马可·奥勒留则在军帐灯下写下私密随笔，把[[prohairesis|道德抉择]]练成对抗动荡的日常心法。',
        philosopherIds: ['epicurus', 'epictetus'],
        keyTermIds: ['ataraxia', 'atomism', 'prohairesis'],
      },
      {
        eraId: 'medieval',
        period: '5 – 15 世纪',
        landmark: '《忏悔录》 · 《神曲》 · 《玫瑰的名字》',
        headline: '灵魂自白与神学宇宙史诗',
        synthesis:
          '奥古斯丁开创坦诚内省的自传体，但丁更把[[unmoved-mover|宇宙秩序]]与阿奎那伦理铸成九层地狱与九重天堂的宏大诗构；而现代小说《玫瑰的名字》则借奥卡姆的[[nominalism|唯名论]]回望中世纪理性微光。',
        philosopherIds: ['augustine', 'aquinas', 'ockham'],
        keyTermIds: ['distentio-animi', 'unmoved-mover', 'occams-razor'],
      },
      {
        eraId: 'early-modern',
        period: '16 – 18 世纪初',
        landmark: '《哈姆雷特》 · 《老实人》 · 《蝇王》',
        headline: '自我怀疑登场，讽刺击穿神正论',
        synthesis:
          '哈姆雷特独白宣告现代“内省自我”诞生，直接呼应笛卡尔的[[cogito|我思]]觉醒；伏尔泰用《老实人》痛击莱布尼茨乐观[[theodicy|神正论]]，把文学变成启蒙时代最犀利的公共批判武器。',
        philosopherIds: ['descartes', 'leibniz', 'hobbes'],
        keyTermIds: ['cogito', 'theodicy', 'state-of-nature'],
      },
      {
        eraId: 'enlightenment-idealism',
        period: '18 世纪末 – 19 世纪初',
        landmark: '《浮士德》 · 《弗兰肯斯坦》 · 《爱弥儿》',
        headline: '无限求索的激情与理性失控的警钟',
        synthesis:
          '浪漫主义拒绝冰冷机械世界观：浮士德燃烧的创造欲呼应费希特[[ich|绝对自我]]与黑格尔历史辩证；而 18 岁的玛丽·雪莱借《弗兰肯斯坦》率先叩问——当科学越界模仿造物主，谁来承担[[categorical-imperative|道德尊严]]之责？',
        philosopherIds: ['rousseau', 'kant', 'fichte', 'hegel'],
        keyTermIds: ['ich', 'general-will', 'categorical-imperative'],
      },
      {
        eraId: 'nineteenth-century',
        period: '19 世纪',
        landmark: '《罪与罚》 · 《雾都孤儿》 · 《玩偶之家》',
        headline: '无上帝深渊与工业苦难的灵魂法庭',
        synthesis:
          '陀思妥耶夫斯基与尼采同步凝视[[nihilism|虚无主义]]悬崖；狄更斯与左拉用血肉之躯揭露工业[[alienation|异化]]；易卜生则让娜拉摔门而出，演活了克尔凯郭尔与密尔呼唤的个体自主觉醒。',
        philosopherIds: ['marx', 'kierkegaard', 'schopenhauer', 'nietzsche'],
        keyTermIds: ['nihilism', 'alienation', 'wille'],
      },
      {
        eraId: 'twentieth-contemporary',
        period: '20 世纪',
        landmark: '《审判》 · 《1984》 · 《局外人》 · 《禁闭》',
        headline: '荒诞、监控与存在自由的全民寓言',
        synthesis:
          '两次大战击碎浪漫幻想。卡夫卡写尽官僚窒息，奥威尔将监控与“新话”刻入人类警惕本能，加缪与萨特则把[[existence-precedes-essence|存在先于本质]]和抗拒[[bad-faith|自欺]]变成战后年轻人的精神暗号。',
        philosopherIds: ['sartre', 'foucault', 'wittgenstein', 'heidegger'],
        keyTermIds: ['existence-precedes-essence', 'bad-faith', 'biopower'],
      },
      {
        eraId: 'contemporary-frontiers',
        period: '20 世纪后期至今',
        landmark: '《黑客帝国》 · 《银翼杀手》 · 《三体》',
        headline: '科幻成为当代最大的哲学实验室',
        synthesis:
          '当代文学与电影正把认识论、虚拟实在与 AI 伦理带给数亿观众：红蓝药丸重演洞穴与恶魔怀疑，仿生人追问[[qualia|感质]]与尊严，“射手与农场主假说”则让休谟[[induction-problem|归纳问题]]再度引爆全民思考。',
        philosopherIds: ['plato', 'nozick', 'chalmers', 'hume'],
        keyTermIds: ['qualia', 'hard-problem', 'induction-problem'],
      },
    ],
  },
  {
    domain: 'art',
    title: '艺术 × 哲学：从黄金比例到现成品与 AI 创作',
    subtitle: '美究竟是模仿永恒秩序、唤醒崇高敬畏，还是观念与灵魂的去蔽？',
    guidingQuestion: '为什么从古希腊雕塑到杜尚小便池、再到 AI 绘画，每一次艺术革命都在重写“何为真实”？',
    arcSummary:
      '艺术是人类用眼睛与耳朵做的哲学：古典时期追求超越瑕疵的数学比例，中世纪把教堂变成光之形而上学，文艺复兴《雅典学院》画出哲学全景，浪漫派在云海与交响乐里唤醒崇高，20 世纪杜尚与立体主义彻底炸碎单一视角，而今天的 AI 绘画则逼迫我们重问创造力与主观感质的尊严。',
    stages: [
      {
        eraId: 'ancient-greek',
        period: '前 5 – 前 4 世纪',
        landmark: '帕特农神庙 · 酒神节剧场',
        headline: '黄金比例与净化情绪的古典剧场',
        synthesis:
          '帕特农神庙以几何修正铸就永恒均衡之美；酒神节露天剧场让全城共历悲剧净化。柏拉图警惕艺术远离[[eidos|理念]]，亚里士多德却肯定艺术揭示普遍的人性可能。',
        philosopherIds: ['plato', 'aristotle'],
        keyTermIds: ['eidos', 'eudaimonia'],
      },
      {
        eraId: 'hellenistic-roman',
        period: '前 1 – 公元 2 世纪',
        landmark: '《拉奥孔》群像 · 罗马万神殿',
        headline: '痛苦中的克制与穹顶宇宙几何',
        synthesis:
          '《拉奥孔》在剧痛瞬间仍保留斯多葛式的内在庄严（[[prohairesis|道德抉择]]）；万神殿半球穹顶与移动天光则把“普遍理性贯穿宇宙”化为永恒建筑空间。',
        philosopherIds: ['epictetus', 'plotinus'],
        keyTermIds: ['prohairesis', 'ataraxia'],
      },
      {
        eraId: 'medieval',
        period: '12 – 14 世纪',
        landmark: '哥特式大教堂 · 乔托湿壁画',
        headline: '彩色玻璃光之神学与透视破晓',
        synthesis:
          '飞扶壁与彩色玫瑰窗把普罗提诺[[the-one|太一]]流溢的形而上学化作宝石光辉；乔托则让人物重获重量与真实泪水，与[[nominalism|唯名论]]转向具体个体同步共振。',
        philosopherIds: ['plotinus', 'aquinas', 'ockham'],
        keyTermIds: ['the-one', 'nominalism'],
      },
      {
        eraId: 'early-modern',
        period: '16 – 17 世纪',
        landmark: '拉斐尔《雅典学院》 · 维米尔与伦勃朗',
        headline: '哲学宇宙全景与近代主体凝视',
        synthesis:
          '《雅典学院》以指天与指地定格西方哲学路线之争；荷兰黄金时代的静谧窗光与沧桑自画像则呼应着笛卡尔[[cogito|我思]]与斯宾诺莎的独立内在世界。',
        philosopherIds: ['plato', 'aristotle', 'descartes', 'spinoza'],
        keyTermIds: ['rationalism', 'empiricism', 'cogito'],
      },
      {
        eraId: 'enlightenment-idealism',
        period: '1790 – 1824',
        landmark: '贝多芬《第九交响曲》 · 《雾海上的旅人》',
        headline: '无功利审美与面对无限的“崇高”',
        synthesis:
          '康德区分精致和谐的优美与震撼心魄的崇高；贝多芬与弗里德里希把理性面对[[noumenon|无限领域]]的震颤化为交响与云海，黑格尔则奠定“艺术是精神演进阶段”的美学史观。',
        philosopherIds: ['kant', 'hegel'],
        keyTermIds: ['noumenon', 'geist'],
      },
      {
        eraId: 'nineteenth-century',
        period: '19 世纪',
        landmark: '瓦格纳乐剧 · 印象派 · 梵高《农鞋》',
        headline: '音乐为王与从客体转向主观感知',
        synthesis:
          '叔本华视交响乐为盲目[[wille|意志]]的直接摹本，尼采高举酒神艺术救赎虚无；印象派与梵高放弃逼真临摹，勇敢把主观光影与生命痛感泼洒上画布。',
        philosopherIds: ['schopenhauer', 'nietzsche', 'heidegger'],
        keyTermIds: ['wille', 'nihilism'],
      },
      {
        eraId: 'twentieth-contemporary',
        period: '20 世纪前半叶',
        landmark: '毕加索立体主义 · 杜尚《泉》 · 十二音音乐',
        headline: '多视角爆破与“何为艺术”大地震',
        synthesis:
          '立体主义同步相对论砸碎单点透视；杜尚以工业小便池证明“观念压倒手工技巧”；维特根斯坦设计极简住宅，阿多诺则以先锋音乐对抗[[culture-industry|文化工业]]的廉价抚慰。',
        philosopherIds: ['husserl', 'wittgenstein', 'adorno'],
        keyTermIds: ['intentionality', 'picture-theory', 'culture-industry'],
      },
      {
        eraId: 'contemporary-frontiers',
        period: '1964 年至今',
        landmark: '沃霍尔《布里洛盒子》 · 生成式 AI 绘画',
        headline: '艺术终结之辩与 AI 审美感质拷问',
        synthesis:
          '波普艺术让日常商品与艺术品肉眼无差，印证艺术反思汇入哲学；而今天的 AI 绘画与作曲更将“无肉身体验与[[qualia|感质]]还能否算原创艺术”推成全民美学争辩。',
        philosopherIds: ['hegel', 'adorno', 'chalmers', 'kant'],
        keyTermIds: ['qualia', 'hard-problem'],
      },
    ],
  },
  {
    domain: 'science',
    title: '科学 × 哲学：从自然本原到人工智能',
    subtitle: '每一次重大科学跃迁，都在重写“人类凭什么知道”的边界',
    guidingQuestion: '科学不断解决旧谜题，为何每一次突破反而逼出更锋利的哲学危机？',
    arcSummary:
      '科学曾从哲学母体中分娩而出，但两者始终彼此倒逼：泰勒斯的日食催生自然理性，牛顿钟表逼出休谟怀疑与康德革命，达尔文击碎目的论，相对论与量子力学摧毁绝对时空，今天的大语言模型则把图灵、维特根斯坦与意识困难问题一起推上台前。',
    stages: [
      {
        eraId: 'ancient-greek',
        period: '前 6 – 前 4 世纪',
        landmark: '泰勒斯日食 · 毕达哥拉斯音律 · 生物分类',
        headline: '自然去神化，发现数字秩序',
        synthesis:
          '把自然视作遵循可计算比例的系统而非神明喜怒，奠定了[[arche|本原]]追问与[[logos|逻各斯]]观念。亚里士多德亲手解剖记录数百种海洋生物，将观察分类与形式逻辑熔铸为最初的科学方法论。',
        philosopherIds: ['thales', 'parmenides', 'aristotle'],
        keyTermIds: ['arche', 'logos', 'hylomorphism'],
      },
      {
        eraId: 'hellenistic-roman',
        period: '前 3 世纪 – 公元 2 世纪',
        landmark: '《几何原本》 · 杠杆与浮力力学',
        headline: '公理演绎范式与机械自然直觉',
        synthesis:
          '欧几里得从五条简明公理推出严密几何大厦，塑造了西方两千年的[[rationalism|唯理论]]理想；阿基米德以数学驯服物理重物，呼应着希腊化原子论对自然规律的冷峻自信。',
        philosopherIds: ['epicurus', 'aristotle'],
        keyTermIds: ['atomism', 'rationalism'],
      },
      {
        eraId: 'medieval',
        period: '9 – 14 世纪',
        landmark: '伊斯兰光学医学 · 奥卡姆简约原则',
        headline: '跨文明接力保存，剃刀剪除冗赘',
        synthesis:
          '巴格达与科尔多瓦学者推进光学实验并保存希腊科学，经译经运动回流西欧；晚期经院学者提出的[[occams-razor|奥卡姆剃刀]]则在方法论上扫除了看不见的冗余实体，为近代实证铺路。',
        philosopherIds: ['aristotle', 'aquinas', 'ockham'],
        keyTermIds: ['occams-razor', 'nominalism'],
      },
      {
        eraId: 'early-modern',
        period: '16 – 18 世纪初',
        landmark: '伽利略望远镜 · 牛顿《原理》 · 解析几何',
        headline: '数学重构宇宙，引发因果大危机',
        synthesis:
          '实验与数学彻底粉碎地心说，培根呼唤破除[[idols|四假相]]，笛卡尔发明坐标系。然而牛顿宇宙钟表越精密，休谟的质疑越致命：我们只见过[[constant-conjunction|恒常联结]]，何来“必然因果”？',
        philosopherIds: ['bacon', 'descartes', 'locke', 'hume'],
        keyTermIds: ['idols', 'empiricism', 'induction-problem'],
      },
      {
        eraId: 'enlightenment-idealism',
        period: '18 世纪末',
        landmark: '康德星云假说 · 拉瓦锡化学革命',
        headline: '哥白尼式反转：心智为自然立法',
        synthesis:
          '精确测量与演化天文学印证了人类理性的惊人威力。康德用[[synthetic-a-priori|先天综合判断]]为牛顿力学奠定地基，却同时划出[[phenomenon|现象]]与[[noumenon|物自体]]边界——科学无权吞并道德自由。',
        philosopherIds: ['kant'],
        keyTermIds: ['synthetic-a-priori', 'phenomenon', 'noumenon'],
      },
      {
        eraId: 'nineteenth-century',
        period: '19 世纪',
        landmark: '《物种起源》 · 热力学 · 实验心理学',
        headline: '演化取代目的论，心灵走入实验室',
        synthesis:
          '达尔文证明物种并非为预设[[telos|目的]]设计，重塑尼采与[[pragmatism|实用主义]]真理观；冯特建立实验心理学，迫使胡塞尔重新捍卫第一人称[[intentionality|意向性]]与主观经验尊严。',
        philosopherIds: ['nietzsche', 'james', 'husserl'],
        keyTermIds: ['telos', 'pragmatism', 'intentionality'],
      },
      {
        eraId: 'twentieth-contemporary',
        period: '20 世纪前半叶',
        landmark: '相对论 · 量子力学 · 哥德尔定理 · 图灵机',
        headline: '绝对确定性坍塌，开启可证伪纪元',
        synthesis:
          '时空弯曲、测不准与形式系统不完备性同时击碎旧科学乐观主义。波普尔改用[[falsifiability|可证伪性]]划界科学，罗素与图灵奠定计算理论，而维特根斯坦则将语言推至哲学风暴眼。',
        philosopherIds: ['russell', 'popper', 'wittgenstein'],
        keyTermIds: ['falsifiability', 'logical-atomism', 'turing-test'],
      },
      {
        eraId: 'contemporary-frontiers',
        period: '20 世纪后期至今',
        landmark: '范式史 · 脑成像 · 生成式大语言模型',
        headline: '科学范式跃迁与强 AI 意识拷问',
        synthesis:
          '库恩指出科学并非直线积累而是[[paradigm-shift|范式转移]]；脑扫描越精细，查尔默斯的[[hard-problem|意识困难问题]]越锋利；大语言模型则逼迫全社会直面“语法精通是否等于理解”与算法公平正义。',
        philosopherIds: ['kuhn', 'chalmers', 'wittgenstein', 'rawls'],
        keyTermIds: ['paradigm-shift', 'hard-problem', 'qualia'],
      },
    ],
  },
  {
    domain: 'religion',
    title: '宗教 × 哲学：信仰与理性的两千年对话',
    subtitle: '从德尔斐神谕、经院综合到宗教宽容与后世俗时代',
    guidingQuestion: '信仰与理性究竟是水火不容的宿敌，还是彼此逼出深度的双生镜像？',
    arcSummary:
      '西方哲学始于对神话的理性追问，却在中世纪与一神教深度共生，在宗教战争后催生现代宽容与政教分离，在尼采宣告“上帝已死”后直面虚无主义焦虑，最终在哈贝马斯“后世俗社会”与数字永生想象中展开全新对话。',
    stages: [
      {
        eraId: 'ancient-greek',
        period: '前 6 – 前 4 世纪',
        landmark: '德尔斐神谕 · 奥菲斯神秘教',
        headline: '神谕启迪自省，灵魂意象塑形理念',
        synthesis:
          '苏格拉底把阿波罗神庙“认识你自己”化为终身[[elenchus|反诘]]使命；奥菲斯教派“灵魂囚于肉体”的净化观，则深刻滋养了柏拉图超越感官的[[eidos|理念]]不朽信仰。',
        philosopherIds: ['socrates', 'plato'],
        keyTermIds: ['elenchus', 'eidos', 'axial-age'],
      },
      {
        eraId: 'hellenistic-roman',
        period: '公元 1 – 4 世纪',
        landmark: '《约翰福音》Logos · 米兰敕令 · 太一静观',
        headline: '希腊理性词汇接通基督教神学',
        synthesis:
          '早期基督教借用赫拉克利特与斯多葛的[[logos|逻各斯]]表达圣言创世，普罗提诺的[[the-one|太一]]流溢说则成为连接古典哲学与中世纪神秘神学的宏伟虹桥。',
        philosopherIds: ['heraclitus', 'plotinus', 'augustine'],
        keyTermIds: ['logos', 'the-one', 'theodicy'],
      },
      {
        eraId: 'medieval',
        period: '5 – 14 世纪',
        landmark: '修道院经院神学 · 三教经典译介',
        headline: '信仰寻求理解，理性搭建神学大教堂',
        synthesis:
          '安瑟伦提出[[ontological-argument|本体论论证]]，阿奎那广纳伊斯兰与犹太学者智慧完成理性与启示综合；直到晚期奥卡姆倡导[[fideism|信仰与理性分家]]，才为近代世俗科学腾出独立空间。',
        philosopherIds: ['anselm', 'aquinas', 'ockham'],
        keyTermIds: ['ontological-argument', 'universals', 'fideism'],
      },
      {
        eraId: 'early-modern',
        period: '16 – 17 世纪',
        landmark: '宗教改革 · 《论宗教宽容》 · 泛神论',
        headline: '权威裂解，良心自由与自然之神',
        synthesis:
          '教派撕裂与三十年战争血泪教训催生了洛克的政教分离底线；斯宾诺莎则因主张“神即自然”（[[pantheism|泛神论]]）惨遭驱逐，却为科学时代开辟了理性敬畏的新路。',
        philosopherIds: ['descartes', 'spinoza', 'locke'],
        keyTermIds: ['pantheism', 'substance', 'empiricism'],
      },
      {
        eraId: 'enlightenment-idealism',
        period: '18 世纪末',
        landmark: '康德道德宗教 · 大革命“理性崇拜”',
        headline: '限制知识以护信仰，警惕世俗狂热',
        synthesis:
          '康德将宗教安放进[[categorical-imperative|道德自律]]的实践维度，既抵御教条压迫也防范科学越界；而法国大革命将“理性”当新偶像膜拜却伴生恐怖，留下了深刻的历史警示。',
        philosopherIds: ['kant', 'hegel'],
        keyTermIds: ['categorical-imperative', 'noumenon'],
      },
      {
        eraId: 'nineteenth-century',
        period: '19 世纪',
        landmark: '丹麦国教反叛 · “上帝已死” · 东方《奥义书》',
        headline: '信仰之跃、虚无警钟与东方交汇',
        synthesis:
          '克尔凯郭尔怒斥平庸教条，呼唤个体担责的[[leap-of-faith|信仰之跃]]；尼采沉痛诊断失去终极锚点后的[[nihilism|虚无主义]]；叔本华则首度将印度苦谛与慈悲智慧系统引入西方哲学殿堂。',
        philosopherIds: ['kierkegaard', 'schopenhauer', 'nietzsche'],
        keyTermIds: ['leap-of-faith', 'nihilism', 'wille'],
      },
      {
        eraId: 'twentieth-contemporary',
        period: '20 世纪中叶',
        landmark: '存在神学对话 · 多元宗教重叠共识',
        headline: '废墟之上重建终极关切与公共中立',
        synthesis:
          '布伯与蒂利希和无神论存在主义展开真诚思想交锋；罗尔斯则借助[[veil-of-ignorance|无知之幕]]奠定多元民主国家对不同宗教及无神论公民一视同仁的公共中立原则。',
        philosopherIds: ['sartre', 'rawls'],
        keyTermIds: ['veil-of-ignorance', 'difference-principle'],
      },
      {
        eraId: 'contemporary-frontiers',
        period: '21 世纪',
        landmark: '后世俗社会对话 · 数字永生思辨',
        headline: '跨文明倾听与技术时代的新神学追问',
        synthesis:
          '哈贝马斯呼吁世俗理性谦逊倾听宗教蕴含的仁爱与尊严智慧，避免沦为冰冷的[[instrumental-reason|工具理性]]；而“意识上传”与“模拟宇宙”假说则披着科幻外衣复活了古代灵魂不朽之问。',
        philosopherIds: ['habermas', 'chalmers', 'nussbaum'],
        keyTermIds: ['public-sphere', 'instrumental-reason', 'qualia'],
      },
    ],
  },
  {
    domain: 'history',
    title: '历史 × 哲学：从雅典广场到数字公共领域',
    subtitle: '每一次战争、革命与制度危机，都在重新锻造政治哲学',
    guidingQuestion: '哲学的概念真的是飘在云端吗，还是每一次重大转向都染着历史的尘土？',
    arcSummary:
      '从伯罗奔尼撒战争逼出《理想国》、英国内战催生《利维坦》、法国大革命将人权写进宪法，到奥斯威辛审判迫使阿伦特揭开“平庸之恶”、互联网平台引爆公共领域危机——哲学永远在回应时代最痛的现实伤口。',
    stages: [
      {
        eraId: 'ancient-greek',
        period: '前 6 – 前 4 世纪',
        landmark: '雅典民主改革 · 苏格拉底之死',
        headline: '广场辩论诞生，多数暴政拉响警报',
        synthesis:
          '公民直接参与政治让[[dialectic|辩证法]]成为必需技艺；但前 399 年民主陪审团合法处死苏格拉底，令柏拉图痛彻反思大众情绪与理性正义的深层冲突。',
        philosopherIds: ['socrates', 'plato', 'aristotle'],
        keyTermIds: ['dialectic', 'eidos', 'eudaimonia'],
      },
      {
        eraId: 'hellenistic-roman',
        period: '前 4 世纪 – 公元 2 世纪',
        landmark: '亚历山大帝国 · 罗马万民法',
        headline: '城邦落幕，世界公民与自然法崛起',
        synthesis:
          '庞大帝国终结小国寡民自治，哲学转向个人心灵安顿与跨越血缘的“世界公民”理想；斯多葛派的普遍理性传统更直接融入罗马法权，铸就现代国际法远祖。',
        philosopherIds: ['epicurus', 'epictetus', 'pyrrho'],
        keyTermIds: ['ataraxia', 'epoche'],
      },
      {
        eraId: 'medieval',
        period: '5 – 13 世纪',
        landmark: '罗马陷落 · 巴黎/博洛尼亚大学',
        headline: '线性历史观确立与现代高校诞生',
        synthesis:
          '帝国崩塌逼出奥古斯丁“地上之城 vs. 上帝之城”的线性历史目的观；而中世纪大学里“先列最强反方异议再逐条回应”的辩论规程，至今仍是学术共同体与同行评议的骨血。',
        philosopherIds: ['augustine', 'anselm', 'aquinas'],
        keyTermIds: ['distentio-animi', 'universals'],
      },
      {
        eraId: 'early-modern',
        period: '17 世纪',
        landmark: '英国内战 · 光荣革命 · 三十年战争',
        headline: '王权神授终结，社会契约登场',
        synthesis:
          '内战血腥催生霍布斯《利维坦》对[[state-of-nature|自然状态]]的深刻恐惧；光荣革命与教派休战则成就洛克的[[social-contract|社会契约]]、立宪分权与宗教宽容三大支柱。',
        philosopherIds: ['hobbes', 'locke'],
        keyTermIds: ['state-of-nature', 'social-contract'],
      },
      {
        eraId: 'enlightenment-idealism',
        period: '1776 – 1815',
        landmark: '《独立宣言》 · 法国大革命 · 耶拿战役',
        headline: '纸上哲学第一次化作国家宪章与风暴',
        synthesis:
          '卢梭的人民主权与洛克权利论直接塑造现代宪法，但革命恐怖也暴露了抽象[[general-will|公意]]的危险。拿破仑战争更让黑格尔看清[[geist|精神]]如何在历史剧震与制度冲突中自我展开。',
        philosopherIds: ['rousseau', 'kant', 'hegel'],
        keyTermIds: ['general-will', 'geist', 'aufhebung'],
      },
      {
        eraId: 'nineteenth-century',
        period: '19 世纪',
        landmark: '工业革命 · 1848 革命 · 女性参政请愿',
        headline: '阶级与性别平权改写现代国家版图',
        synthesis:
          '蒸汽机工厂里的残酷劳工处境促成马克思的[[historical-materialism|历史唯物主义]]与福利立法；密尔在议会为女性选票孤勇辩护，凭[[harm-principle|伤害原则]]撼动千年习俗偏见。',
        philosopherIds: ['marx', 'mill'],
        keyTermIds: ['historical-materialism', 'utilitarianism', 'harm-principle'],
      },
      {
        eraId: 'twentieth-contemporary',
        period: '20 世纪',
        landmark: '两次世界大战 · 《世界人权宣言》',
        headline: '极权废墟上重建开放社会与人权基石',
        synthesis:
          '战争暴行摧毁了盲目进步信念：波普尔呼吁[[open-society|开放社会]]渐进纠错，战后国际社会将康德式人格尊严写入《世界人权宣言》，罗尔斯则在核阴影后重建公平契约论。',
        philosopherIds: ['popper', 'rawls', 'wittgenstein'],
        keyTermIds: ['open-society', 'veil-of-ignorance', 'difference-principle'],
      },
      {
        eraId: 'contemporary-frontiers',
        period: '1960s 至今',
        landmark: '艾希曼审判 · 女权民权 · 算法平台极化',
        headline: '直面平庸之恶与数字公共空间危机',
        synthesis:
          '阿伦特的[[banality-of-evil|平庸之恶]]与波伏娃的[[second-sex|第二性]]重塑个体责任与平等政治；当代算法茧房则让阿多诺[[culture-industry|文化工业]]、福柯规训与哈贝马斯[[public-sphere|公共领域]]危机首次在手机屏幕上同时引爆。',
        philosopherIds: ['arendt', 'beauvoir', 'foucault', 'habermas', 'nussbaum'],
        keyTermIds: ['banality-of-evil', 'public-sphere', 'capabilities-approach'],
      },
    ],
  },
];

export const CULTURAL_DECODERS: CulturalDecoderCase[] = [
  {
    id: 'matrix-epistemology',
    domain: 'literature',
    title: '《黑客帝国》里的五位哲学家',
    subtitle: '从红蓝药丸到虚拟现实，拆解一部科幻神作里的两千年认识论',
    eraLabel: '前 380 年 – 2022 年',
    hook: '为什么你一觉醒来无法百分之百证明，眼前这杯咖啡、这座城市乃至你的记忆不是一串精密渲染的代码？',
    overview:
      '1999 年上映的《黑客帝国》之所以震撼全球，是因为它用赛博朋克动作戏的外壳，无意间串起了一条从柏拉图洞穴、笛卡尔恶魔、诺齐克经验机器到福柯规训与查尔默斯虚拟实在的完整哲学脉络。点击下方五个切面，逐层解码电影背后隐藏的思想机关。',
    compareIds: ['plato', 'descartes', 'chalmers'],
    relatedReadingId: 'plato-cave',
    layers: [
      {
        id: 'matrix-plato',
        sceneTitle: '01 · 被迫面对刺眼阳光的觉醒',
        sceneDetail: '尼奥从粘稠的培养舱中被吐出，第一次睁开从未真正用过的双眼，在飞船上感到眩晕、呕吐、肌肉剧痛，只想逃回熟悉的世界。',
        philosopherId: 'plato',
        philosophicalLens: '洞穴寓言与理念界',
        analysis:
          '这几乎是柏拉图《理想国》第 7 卷的逐帧翻拍：洞穴囚徒自幼被锁链固定，以为石壁上摇曳的投影就是唯一真实；一旦被强行拖向阳光，第一反应不是狂喜，而是双目灼痛。电影中母体里的绿色代码与喧嚣都市，正是感官幻影对更高真实（[[eidos|理念]]）的遮蔽。',
        keyQuote: '你曾经做过一个醒来后却以为是真的梦吗？如果再也无法从那场梦里醒来呢？',
        relatedExperimentId: 'cave-prisoner',
      },
      {
        id: 'matrix-descartes',
        sceneTitle: '02 · 神经插管与“欺骗的恶魔”',
        sceneDetail: '墨菲斯问尼奥：“什么是真实？如果你指的是触觉、嗅觉、味觉和视觉，那所谓真实只是大脑解读出来的电信号。”',
        philosopherId: 'descartes',
        philosophicalLens: '普遍怀疑与恶魔假设',
        analysis:
          '早在 1641 年，笛卡尔就在《第一哲学沉思集》中设想过一个法力无边的“欺骗恶魔”——它能直接伪造你的一切感官信号与记忆。墨菲斯所说的“电信号矩阵”正是现代版的缸中之脑。唯一无法被伪造的防线是：只要我在怀疑“这一切是不是假的”，怀疑着的那个思维本身（[[cogito|我思故我在]]）就必然真实存在。',
        keyQuote: '我可以怀疑我有身体、有世界，却无法怀疑那个正在怀疑的“我”。',
        relatedExperimentId: 'brain-in-a-vat',
      },
      {
        id: 'matrix-nozick',
        sceneTitle: '03 · 叛徒赛弗与“红蓝药丸”的牛排',
        sceneDetail: '叛徒赛弗一边切着多汁嫩滑的虚拟牛排，一边对特工冷笑：“我知道这牛排不存在，但当我放进嘴里，母体告诉我它美味极了——无知就是福。”',
        philosopherId: 'nozick',
        philosophicalLens: '经验机器反功利检验',
        analysis:
          '赛弗的抉择直接对应罗伯特·诺齐克 1974 年提出的著名思想实验——“经验机器”。如果机器能精准刺激大脑制造百分之百逼真的快乐与成就感，你愿意永久插管吗？电影让绝大多数观众本能厌恶赛弗，恰恰印证诺齐克的洞察：人类渴望的不仅是“主观感觉幸福”，更是**亲身活在真实行动与关系之中**。',
        keyQuote: '我们想要去“做”某些事，而不仅仅是“感觉”自己在做那些事。',
        relatedExperimentId: 'experience-machine',
      },
      {
        id: 'matrix-foucault',
        sceneTitle: '04 · 看不见的狱卒与社会规训',
        sceneDetail: '电影开场时，尼奥在格子间里被上司训斥迟到，日复一日按铃打卡、遵照无形规则生活；墨菲斯警告他：“只要仍在系统里，街上的每一个普通人都可能是你的敌人。”',
        philosopherId: 'foucault',
        philosophicalLens: '规训网络与话语权力',
        analysis:
          '如果只把母体理解为外星机器牢笼，就读浅了。借用米歇尔·福柯的[[biopower|生命权力]]视角，真正维持系统的往往不是挥舞枪炮的特工，而是内化进每个人日常作息、绩效考核与常识标准里的[[discourse|话语]]规则——系统最得意的时刻，是让囚徒自愿替它维持秩序并嘲笑想越狱的人。',
        keyQuote: '监狱之所以有效，在于它让我们随时觉得自己正被看不见的眼睛注视。',
      },
      {
        id: 'matrix-chalmers',
        sceneTitle: '05 · 反转追问：虚拟生活一定是“假”的吗？',
        sceneDetail: '假如全宇宙原本就是一段高度精密的底层代码程序，里面的人依然相爱、创作、感受痛楚并作出道德牺牲——那他们的人生真的一文不值吗？',
        philosopherId: 'chalmers',
        philosophicalLens: '虚拟实在论与意识感质',
        analysis:
          '当代心灵哲学家大卫·查尔默斯在《现实+》里给出了惊人的反转：虚拟现实不是“假现实”，而是一种**由数字结构实现的真现实**！桌子的本质是原子振动还是比特计算，并不妨碍桌子能支撑水杯；真正赋予生命重量的不是底层硬件材料，而是实实在在涌动的主观[[qualia|感质]]（[[hard-problem|意识困难问题]]）与真诚的人际因果互动。',
        keyQuote: '如果模拟世界是真实发生的数字过程，那么活在其中的痛苦与爱也同样真实。',
      },
    ],
    synthesisQuestion:
      '假如今天有科技公司证明我们 90% 的日常快乐都可以靠脑机接口无痛模拟，而且你一旦选择就永不痛苦，你会站在尼奥还是赛弗一边？查尔默斯的“虚拟也是真实”是否动摇了你的答案？',
  },
  {
    id: 'five-scientific-revolutions',
    domain: 'science',
    title: '五次科学革命如何逼出哲学范式转移',
    subtitle: '每一次重大物理与技术突破，都在悄悄抽掉旧哲学的地脚线',
    eraLabel: '前 585 年 – 2026 年',
    hook: '很多人以为科学越发达哲学就越没用；但历史恰好相反——每当科学击碎一个常识，哲学就迎来最剧烈的重构。',
    overview:
      '从米利都的日食观测到今天的大语言模型，科学每一次跨栏都在逼问同一件事：“我们以为牢不可破的真理基础，是不是又该推倒重来了？”沿着这五个转折点，你会看见哲学与科学两千六百年的双人舞。',
    compareIds: ['popper', 'kuhn'],
    relatedReadingId: 'res-origin-of-species',
    layers: [
      {
        id: 'sci-thales',
        sceneTitle: '01 · 前 585 年日食：自然首次“去神化”',
        sceneDetail: '交战两军被突如其来的白昼黑夜吓得放下兵器，而泰勒斯却在之前就凭天文周期算准了这场日食会降临。',
        philosopherId: 'thales',
        philosophicalLens: '自然本原与理性起源',
        analysis:
          '这标志人类首次从神话转向理性解释：雷电、地震、日食不再是奥林匹斯众神的喜怒，而遵循可预测的统一[[arche|本原]]法则。哲学与科学在此刻其实是同一个婴儿，共同学会了“向自然本身要答案”。',
      },
      {
        id: 'sci-galileo',
        sceneTitle: '02 · 1610 伽利略望远镜：感官彻底失信',
        sceneDetail: '肉眼明明看见太阳每天东升西落、重铁球似乎比羽毛落得快，可望远镜和斜面实验却无情揭穿了日常直觉的错觉。',
        philosopherId: 'descartes',
        philosophicalLens: '方法论怀疑与身心二分',
        analysis:
          '既然连最可靠的眼睛都会系统性欺骗我们，哲学再也不能靠“眼见为实”做地基。笛卡尔由此发起彻底怀疑，将物质世界交给几何数学（广延），将主观思维留给[[cogito|我思]]，奠定了近代[[dualism|身心二元论]]与科学实验分工。',
        relatedExperimentId: 'brain-in-a-vat',
      },
      {
        id: 'sci-newton',
        sceneTitle: '03 · 1687 牛顿《原理》：精密钟表的悖论',
        sceneDetail: '万有引力把天上星辰与地上苹果收进同一行公式，但休谟随后问出致命一击：你凭什么肯定明天太阳照样升起？',
        philosopherId: 'kant',
        philosophicalLens: '哥白尼式认识论革命',
        analysis:
          '休谟的[[induction-problem|归纳问题]]险些把牛顿力学降格成“人类习惯”。康德力挽狂澜，提出不是我们的头脑被动符合自然，而是我们心智先天的时空与因果滤镜主动整理了经验[[phenomenon|现象]]——由此既捍卫了[[synthetic-a-priori|先天综合判断]]的科学必然性，又为道德自由留出[[noumenon|物自体]]空间。',
        relatedExperimentId: 'humes-turkey',
      },
      {
        id: 'sci-darwin',
        sceneTitle: '04 · 1859 达尔文《物种起源》：目的论坍塌',
        sceneDetail: '人类并非被上帝按神圣蓝图一次捏成的万物灵长，而是数亿年盲目变异与自然选择筛出的幸运后裔。',
        philosopherId: 'nietzsche',
        philosophicalLens: '价值谱系与虚无危机',
        analysis:
          '亚里士多德两千年的永恒[[telos|目的论]]轰然倒地。如果连“眼睛”都是演化凑出来的，那“永恒不变的善恶天性”还站得住吗？尼采敏锐接住这场震撼，发动道德谱系拆解，宣告在旧信仰退场后必须正视[[nihilism|虚无主义]]并亲手创造新价值。',
      },
      {
        id: 'sci-kuhn-ai',
        sceneTitle: '05 · 相对论、量子与 AI 浪潮：范式跃迁',
        sceneDetail: '从经典牛顿力学跃入弯曲时空与量子叠加，再从规则编程跃入深度学习大模型——每次飞跃都在推翻前辈的底层常识。',
        philosopherId: 'kuhn',
        philosophicalLens: '范式转移与不可通约性',
        analysis:
          '托马斯·库恩击碎了教科书“科学平滑直线进步”的童话：平时科学家在旧框架里解谜，直到反常堆积压垮地基，才爆发[[paradigm-shift|范式转移]]，新旧阵营甚至因词义不同而[[incommensurability|不可通约]]。如今 AI 席卷全球，正逼迫人类再次切换“智能与意识”的底层范式。',
        relatedExperimentId: 'chinese-room',
      },
    ],
    synthesisQuestion:
      '如果未来的某项物理学或 AI 突破再次颠覆“人类意识是唯一拥有道德地位的主体”，你觉得哪一位历史哲学家的理论框架最经得起冲击？',
  },
  {
    id: 'divine-comedy-cosmos',
    domain: 'literature',
    title: '但丁《神曲》里的中世纪宇宙观',
    subtitle: '走进人类文学史上最宏伟的“哲学建筑”：地狱、炼狱与九重天堂',
    eraLabel: '前 350 年 – 1321 年',
    hook: '为什么在但丁笔下，贪财与暴怒居然比“背叛朋友”轻得多？因为整座地狱都是按哲学伦理精确建造的。',
    overview:
      '读不懂中世纪哲学，就只能把《神曲》当成奇幻鬼神游记；一旦戴上亚里士多德、普罗提诺、奥古斯丁与阿奎那的四副哲学眼镜，你会震撼于这座用诗行砌成的精密宇宙伦理大厦。',
    compareIds: ['augustine', 'aquinas'],
    relatedReadingId: 'res-divine-comedy',
    layers: [
      {
        id: 'dante-aristotle',
        sceneTitle: '01 · 地狱漏斗的罪孽分层逻辑',
        sceneDetail: '越往下越寒冷刺骨：上层是放纵欲念（色欲、贪食），中层是暴怒暴力，最底层却关押着欺诈与冷血背叛者，甚至冻在冰湖里。',
        philosopherId: 'aristotle',
        philosophicalLens: '理性德性与罪恶等级',
        analysis:
          '但丁直接借用了亚里士多德的伦理学框架：兽性失控（软弱沉溺欲望）虽然有罪，却不如**动用人类最高贵的理性工具去精心欺诈与背叛信任**更恶劣。最底层的冰湖无情揭示——邪恶的尽头不是滚烫烈火，而是彻底失去爱的绝对冰冷。',
      },
      {
        id: 'dante-plotinus',
        sceneTitle: '02 · 从幽暗深渊到层层绽放的光',
        sceneDetail: '离开炼狱山顶后，地狱的黑暗与血腥完全消失，九重天堂越往上越纯粹、越迅速、越充满无法直视的璀璨光芒。',
        philosopherId: 'plotinus',
        philosophicalLens: '太一流溢与光之层级',
        analysis:
          '普罗提诺把宇宙想象成太阳般喷涌光辉的[[the-one|太一]]：离源头越近越圆满澄澈，离源头越远越稀薄暗淡。但丁用中世纪最迷人的“光之神学”将这幅抽象形而上学变成了读者眼前旋转的璀璨天球与圣洁白玫瑰。',
      },
      {
        id: 'dante-augustine',
        sceneTitle: '03 · “幽暗森林”与内心爱的错位',
        sceneDetail: '诗篇开场，中年但丁惊觉自己迷失在漆黑森林里，三头野兽（欲望、骄傲、贪婪）挡住去路，怎么也走不上光明山丘。',
        philosopherId: 'augustine',
        philosophicalLens: '爱的秩序与自由意志',
        analysis:
          '正如奥古斯丁在《忏悔录》中剖析的灵魂撕扯：罪不是因为物质本身邪恶，而是人类自由意志“爱的秩序”错位了——把有限短暂的金钱、权势与虚荣当成了终极依托，结果陷入[[distentio-animi|灵魂的焦躁伸展]]而不得安宁。',
        keyQuote: '在人生旅途的中途，我发现自己迷失在一片幽暗的森林之中。',
      },
      {
        id: 'dante-aquinas',
        sceneTitle: '04 · 太阳天里的总设计师亲自领路',
        sceneDetail: '在天堂第四重太阳天，十二道光芒结成星环起舞，首先开口向但丁讲解宇宙秩序与神学智慧的灵魂，正是托马斯·阿奎那。',
        philosopherId: 'aquinas',
        philosophicalLens: '自然理性与信仰大综合',
        analysis:
          '为什么引路地狱和炼狱的可以是异教诗人维吉尔（象征自然理性），而通往天堂核心却必须换上爱与恩典（贝阿特丽切）？这精准复刻了阿奎那的核心公式：**理性是台阶，恩典不是毁灭理性，而是成全并超越理性**。整部《神曲》正是[[unmoved-mover|第一推动者]]“推动太阳与其他群星之爱”的壮丽交响。',
        keyQuote: '那推动太阳和其他群星的爱。',
      },
    ],
    synthesisQuestion:
      '如果你按今天的现代道德直觉重新设计一座“九层阶梯”，你还会把“冷血欺诈与背叛”排在比“暴怒冲动”更深的最底层吗？为什么？',
  },
  {
    id: '1984-algorithm-society',
    domain: 'history',
    title: '从《1984》到算法推荐：现代规训的五重解剖',
    subtitle: '为什么最令当代人警惕的控制，往往披着便利、娱乐与效率的外衣？',
    eraLabel: '1651 年 – 当代数字时代',
    hook: '没有拿着皮鞭的狱卒，也没有强制观看的电幕，为什么我们还是忍不住每隔三分钟刷一次手机并默默自我审查？',
    overview:
      '从霍布斯对秩序的渴望，到福柯揭示隐蔽监控、阿多诺解剖娱乐麻醉、阿伦特警告平庸服从，再到哈贝马斯呼唤重振理性讨论——这五位哲学家联手拼出了一张看透现代社会与算法平台的 X 光片。',
    compareIds: ['foucault', 'habermas', 'arendt'],
    relatedReadingId: 'arendt-eichmann',
    layers: [
      {
        id: 'alg-hobbes',
        sceneTitle: '01 · 秩序交易的古老诱惑',
        sceneDetail: '每当社会动荡、治安恶化或信息诈骗横行，大众总会自发呼唤一个更强硬、无所不知的超级守夜人来接管一切。',
        philosopherId: 'hobbes',
        philosophicalLens: '利维坦与安全契约',
        analysis:
          '霍布斯一针见血地指出现代权力获得合法性的根源：人类对混乱与[[state-of-nature|自然状态]]的恐惧，往往远大于对失去自由的恐惧。无论古代极权还是当代全城无缝监控系统，最初打动人们的永远是同一笔交易——“让渡一部分隐私与自主，换取安全与效率”。',
      },
      {
        id: 'alg-foucault',
        sceneTitle: '02 · 从电幕凝视到数字全景敞视塔',
        sceneDetail: '《1984》里的电幕必须时时咆哮威吓；而今天的社交平台只需要给你打上信用分、粉丝数、完播率与热搜排名。',
        philosopherId: 'foucault',
        philosophicalLens: '生命权力与自我规训',
        analysis:
          '米歇尔·福柯早已看穿：暴力镇压其实成本极高，真正高级的现代控制是让人内化他者目光。在[[biopower|规训]]与数据画像中，你不用等老大哥敲门，就会自觉追逐符合算法胃口的标题、表情与生活方式——监控者与被监控者悄悄合二为一。',
      },
      {
        id: 'alg-adorno',
        sceneTitle: '03 · 娱乐至死：多巴胺流水线的温柔镇静',
        sceneDetail: '比起《1984》的严酷禁书，人们往往更难抗拒《美丽新世界》式的精准投喂——源源不断的反转短剧、爽文与情绪爆点。',
        philosopherId: 'adorno',
        philosophicalLens: '文化工业与批判麻痹',
        analysis:
          '法兰克福学派的阿多诺早在 1940 年代就预警：高度标准化的[[culture-industry|文化工业]]并不是单纯供你放松，而是用廉价爽感抚平你在现实工作中的疲惫与质疑，让你在哈哈大笑中逐渐失去想象“另一种生活”的能力。',
      },
      {
        id: 'alg-arendt',
        sceneTitle: '04 · 屏幕后面的“停止思考”与跟风网暴',
        sceneDetail: '当一条煽动性碎片新闻引爆热搜，数万名普通网民在根本没核实前情的情况下，便义愤填膺地转发并宣称“大家都在骂他”。',
        philosopherId: 'arendt',
        philosophicalLens: '平庸之恶与公共思考',
        analysis:
          '汉娜·阿伦特在艾希曼审判中留下的最痛洞察就是[[banality-of-evil|平庸之恶]]：可怕的残酷未必需要邪恶狂人，只要大量普通人习惯用流行口号替代独立思考、把判断外包给上级或热搜，理性的公民护栏就会在无声中崩塌。',
      },
      {
        id: 'alg-habermas',
        sceneTitle: '05 · 解药何在？夺回真正的公共领域',
        sceneDetail: '离开充满怒火与带节奏的极化回音室，人们能否在尊重证据与对手的前提下展开耐心说理？',
        philosopherId: 'habermas',
        philosophicalLens: '交往行动与公共领域',
        analysis:
          '尤尔根·哈贝马斯拒绝彻底悲观。他以 18 世纪启蒙咖啡馆为原型提出[[public-sphere|公共领域]]与[[communicative-action|交往行动]]理想：对抗算法操纵的解药不是砸毁手机退回石器时代，而是捍卫透明、去商业操控、只服从“更好论证之力”的理性公共对话空间。',
      },
    ],
    synthesisQuestion:
      '回顾自己昨天刷屏的 1 小时：哪一部分是“主动选择探索世界”，哪一部分是被算法[[culture-industry|文化工业]]和排行榜推着走？你可以为自己设计一条简单的“数字自由守则”吗？',
  },
  {
    id: 'faith-vs-reason',
    domain: 'religion',
    title: '信仰与理性的五次正面交锋',
    subtitle: '从雅典神庙到后世俗社会，人类如何同时安放头脑的严谨与心灵的敬畏？',
    eraLabel: '前 399 年 – 2004 年',
    hook: '宗教真的只等于盲信，理性真的能回答“我为什么活下去”吗？看看历史上五场最顶级的灵魂对决。',
    overview:
      '两千多年来，西方文明围绕“理性论证”与“超越信仰”上演过五次截然不同的姿态切换：从借神谕开启自省、用逻辑筑起神学教堂，到以生命代价打破教条、孤勇跃入不确定信仰，最终在多元社会里学会相互倾听。',
    compareIds: ['aquinas', 'spinoza', 'kierkegaard'],
    relatedReadingId: 'res-job-theodicy',
    layers: [
      {
        id: 'fr-socrates',
        sceneTitle: '01 · 神谕召唤的理性反诘',
        sceneDetail: '德尔斐神庙说“无人比苏格拉底更有智慧”，他没有骄傲自封教主，反而跑遍雅典找贤人辩论想证明神谕也有疑问。',
        philosopherId: 'socrates',
        philosophicalLens: '谦卑理性与内在良知',
        analysis:
          '古典开篇就打破了非黑即白：在苏格拉底身上，虔敬神谕与冷峻[[elenchus|反诘法]]竟然融为一体。真正的敬神不是压制提问，而是以最诚实的理智承认自己有限、不断追问美德。',
      },
      {
        id: 'fr-aquinas',
        sceneTitle: '02 · 双翼齐飞的盛期经院综合',
        sceneDetail: '面临“亚里士多德科学理性”与“圣经启示”激烈对撞的 13 世纪危机，阿奎那没有焚烧异教典籍，而是写出恢宏的《神学大全》。',
        philosopherId: 'aquinas',
        philosophicalLens: '自然理性与启示和谐',
        analysis:
          '阿奎那提出著名的分工和谐论：宇宙是否存在[[unmoved-mover|第一推动者]]、何谓基本道德自然法，凭人类理性就能推知；而超越经验的终极救赎，则由启示予以成全。真理不可能自我矛盾，因为两者同出一源。',
      },
      {
        id: 'fr-spinoza',
        sceneTitle: '03 · 镜片匠人的激进革命：“神即自然”',
        sceneDetail: '23 岁遭犹太公会最严厉放逐的斯宾诺莎，安静地在阁楼里用几何公理写下惊世命题：上帝不是坐在云端发怒的君王。',
        philosopherId: 'spinoza',
        philosophicalLens: '泛神论与必然法则',
        analysis:
          '斯宾诺莎彻底拆除了拟人化奇迹神学，把上帝等同于永恒自足的[[substance|唯一自然实体]]（[[pantheism|泛神论]]）。这种冰冷而壮丽的宇宙敬畏深深震撼了三百年后的爱因斯坦——理性走到极致时，同样可以抵达宗教般的崇敬。',
      },
      {
        id: 'fr-kierkegaard',
        sceneTitle: '04 · 拒绝温顺教条的孤独“信仰之跃”',
        sceneDetail: '当欧洲中产把去教堂变成舒适的体面社交时，克尔凯郭尔愤怒宣称：若上帝可以用数学公式稳妥证明，那还叫什么信仰？',
        philosopherId: 'kierkegaard',
        philosophicalLens: '主体性真理与信仰之跃',
        analysis:
          '面对冰冷的理性大全体系，克尔凯郭尔指出：人生最关键的抉择——爱谁、信什么、为什么愿为正义付出代价——永远没有百分之百的逻辑保险单。唯有在不确定与颤栗中亲自纵身[[leap-of-faith|信仰之跃]]，生命才真正成为自己的。',
        relatedExperimentId: 'pascals-wager',
      },
      {
        id: 'fr-habermas',
        sceneTitle: '05 · 后世俗社会：相互翻译与共抗冷漠',
        sceneDetail: '2004 年慕尼黑，世俗马克思主义传人哈贝马斯与未来教皇本笃十六世平起平坐，探索多元民主该如何应对虚无危机。',
        philosopherId: 'habermas',
        philosophicalLens: '后世俗公共理性',
        analysis:
          '哈贝马斯抛弃了“理性发达必然淘汰宗教”的傲慢预测，倡导双方保持谦逊：宗教公民需学会把自身主张翻译成非信徒也能懂的公共理由；而世俗公民也应珍惜古老传统中关于怜悯、团结与敬畏的道德宝藏，抵御[[instrumental-reason|工具理性]]独大。',
      },
    ],
    synthesisQuestion:
      '面对人生中无法靠数据 100% 算出对错的重大抉择（比如是否投入一段未知的事业或感情），你更认同斯宾诺莎的“看清必然”，还是克尔凯郭尔的“带风险跃迁”？',
  },
  {
    id: 'enlightenment-revolution',
    domain: 'history',
    title: '从书斋到街垒：启蒙哲学如何写进宪法与革命',
    subtitle: '社会契约的五种演化：我们究竟为什么愿意服从法律与政府？',
    eraLabel: '1651 年 – 1971 年',
    hook: '你手中那张身份证、投票权、言论边界与最低医保底线，最初居然诞生于几位哲学家吵了三百年的纸上草稿。',
    overview:
      '很少有哪条思想脉络像政治哲学这样深刻地改写人类现实命运。从英国内战废墟出发，历经《独立宣言》、法国大革命的烈火与断头台、工业时代的平权请愿，直到二战后的正义重建——点击五个切面，看懂现代民主宪政的底层图纸。',
    compareIds: ['hobbes', 'locke', 'rousseau'],
    relatedReadingId: 'kant-enlightenment',
    layers: [
      {
        id: 'rev-hobbes',
        sceneTitle: '01 · 1649 内战废墟：和平优先于一切',
        sceneDetail: '亲眼目睹国家撕裂、国王断头，流亡巴黎的霍布斯提出残酷假设：如果没有法律铁拳，所有人都会陷入互防互杀的丛林地狱。',
        philosopherId: 'hobbes',
        philosophicalLens: '强力主权与自然状态',
        analysis:
          '霍布斯彻底抛弃“君权神授”，首次把国家合法性改写为理性的[[social-contract|社会契约]]——但因对[[state-of-nature|自然状态]]极度绝望，他宁可让市民交出几乎全部权力换取一个绝对安全的“利维坦”。',
      },
      {
        id: 'rev-locke',
        sceneTitle: '02 · 1689 光荣革命与 1776《独立宣言》',
        sceneDetail: '洛克反驳：如果利维坦本身变成吃人的怪兽怎么办？生命、自由与财产是国家诞生前就属于每个人的天赋权利。',
        philosopherId: 'locke',
        philosophicalLens: '有限政府与反抗权',
        analysis:
          '政府不是高高在上的主人，而是受人民委托保管秩序的“受托人”。一旦统治者越权侵犯公民权利，人民就拥有撤销授权的合法权利——这几句话几乎被原封不动写进了《美国独立宣言》与现代分权宪法。',
      },
      {
        id: 'rev-rousseau',
        sceneTitle: '03 · 1789 巴士底狱：人民主权的辉煌与阴影',
        sceneDetail: '法国大革命高举“自由、平等、博爱”横扫封建贵族特权，却在四年后滑入雅各宾派“以美德之名处决异己”的恐怖时期。',
        philosopherId: 'rousseau',
        philosophicalLens: '公意与主权在民',
        analysis:
          '卢梭用极富感染力的笔触唤醒了普通人的公民尊严——法律唯有自己参与制定，服从法律才等同于服从自由。然而，他关于[[general-will|公意]]“永远正确”且可“迫使人自由”的模糊措辞，也被激进派误读为碾压少数异见的工具，留下深刻教训。',
      },
      {
        id: 'rev-mill',
        sceneTitle: '04 · 1866 议会请愿：保护少数免受多数碾压',
        sceneDetail: '即便人人都有了选票，多数人难道就有权禁止离经叛道的思想、或剥夺女性参与公共生活的资格吗？',
        philosopherId: 'mill',
        philosophicalLens: '伤害原则与多数暴政防范',
        analysis:
          '密尔精准修补了古典民主的致命盲区。他提出简洁锋利的[[harm-principle|伤害原则]]：只要你的言行没有伤害他人，哪怕全社会 99% 的人都觉得你怪异冒犯，法律与舆论也没有资格强迫你闭嘴。现代言论自由与女性平权由此起航。',
      },
      {
        id: 'rev-rawls',
        sceneTitle: '05 · 1971 正义重建：给社会最底层一张安全网',
        sceneDetail: '形式上的选票和自由固然珍贵，但如果一个孩子一出生就因家庭赤贫失去教育与医疗机会，这场游戏真的公平吗？',
        philosopherId: 'rawls',
        philosophicalLens: '无知之幕与差异原则',
        analysis:
          '约翰·罗尔斯用[[veil-of-ignorance|无知之幕]]重启社会契约实验：假如你不知道自己投胎后是富豪还是残障孤儿，你绝不会同意纯粹弱肉强食的规则。由此推导出现代宪政福利国家的黄金公式——基本自由绝不打折，且社会不平等必须[[difference-principle|最有利于最不利处境者]]。',
        relatedExperimentId: 'veil-of-ignorance',
      },
    ],
    synthesisQuestion:
      '如果让你亲自把“霍布斯的秩序、洛克的限权、卢梭的参与、密尔的少数自由、罗尔斯的兜底公平”按优先级排成一座城市宪章的前五条，你会怎么排序？',
  },
  {
    id: 'school-of-athens',
    domain: 'art',
    title: '《雅典学院》：拉斐尔一幅画里的西方哲学宇宙',
    subtitle: '指天与指地之间，藏着两千年认识论与人生观的全部张力',
    eraLabel: '前 6 世纪 – 1511 年',
    hook: '为什么文艺复兴教皇的私人书房墙上，画满的却是一群非基督教的古希腊哲学家在热烈争吵？',
    overview:
      '1509 至 1511 年间，26 岁的拉斐尔在梵蒂冈签名厅画下了全艺术史最具思想密度的杰作《雅典学院》。五十余位跨越千年的思想家在宏大穹顶下同框辩论——点击五个切面，像侦探一样读懂画家埋在手势、服饰与眼神里的哲学密码。',
    compareIds: ['plato', 'aristotle', 'epicurus'],
    layers: [
      {
        id: 'soa-plato',
        artworkId: 'school-of-athens',
        sceneTitle: '01 · 中央左侧红袍老者：坚定指天',
        sceneDetail: '全画透视灭点正中央，年长的柏拉图以达·芬奇容貌登场，左夹《蒂迈欧篇》，右手食指笔直指向无垠苍穹。',
        philosopherId: 'plato',
        philosophicalLens: '理念高于感官表象',
        analysis:
          '红色长袍象征火与以太的轻盈升腾。那一记指天的手势浓缩了柏拉图的整套形而上学：眼前流动生灭的树木、政权与躯体都只是副本，唯有超越时空的永恒[[eidos|理念]]（善、真、美与数学秩序）才是绝对真实。',
        keyQuote: '智慧的灵魂应当不断离开易逝的阴影，仰望永恒不变的实在。',
        relatedExperimentId: 'cave-prisoner',
      },
      {
        id: 'soa-aristotle',
        artworkId: 'school-of-athens',
        sceneTitle: '02 · 中央右侧蓝袍青年：掌心按地',
        sceneDetail: '紧挨老师并肩前行的亚里士多德身穿象征水与大地的蓝褐长袍，手托《尼各马可伦理学》，五指舒展稳稳指向脚下大地。',
        philosopherId: 'aristotle',
        philosophicalLens: '经验观察与现世伦理',
        analysis:
          '拉斐尔让这两只手形成震撼的视觉对话：亚里士多德既不否认理性，却坚决拉住老师飘向云端的手——真理不在遥远的彼岸天界，而在每一片树叶、每一次解剖分类与公民日常的[[eudaimonia|幸福实践]]（[[hylomorphism|质形论]]）之中。',
      },
      {
        id: 'soa-socrates',
        artworkId: 'school-of-athens',
        sceneTitle: '03 · 左侧绿袍辩者：掰手指逐条追问',
        sceneDetail: '柏拉图左方稍远处，一位塌鼻子老者正掰着手指头逐条拆解概念，身旁围满专注倾听的年轻将军与公民。',
        philosopherId: 'socrates',
        philosophicalLens: '产婆术与广场对话',
        analysis:
          '拉斐尔特意没把苏格拉底画成端坐王座的教主，而是让他在人群里眉飞色舞地扳指反诘。这个动作完美再现了[[elenchus|反诘法]]的精神——真正的智慧永远发生在平等公开的现场提问之中，而不是写在密室金板上的死教条。',
      },
      {
        id: 'soa-heraclitus',
        artworkId: 'school-of-athens',
        sceneTitle: '04 · 前景独坐石块：以米开朗基罗化身',
        sceneDetail: '整幅画最喧嚣的群体辩论正下方，一位身穿重靴、面容阴郁的孤独哲人独自伏在大理石块上奋笔疾书。',
        philosopherId: 'heraclitus',
        philosophicalLens: '流变宇宙与孤独洞见',
        analysis:
          '原本设计稿里并没有这一位——拉斐尔是在偷看完隔壁西斯廷礼拜堂米开朗基罗的惊人壁画后，深受震撼才临时添上的“彩蛋”。他把米开朗基罗画作“哭泣的哲人”赫拉克利特，象征深邃洞悉万物[[logos|流变秩序]]的思想家注定与浅薄喧嚣保持孤独距离。',
      },
      {
        id: 'soa-epicurus',
        artworkId: 'school-of-athens',
        sceneTitle: '05 · 左下角头戴葡萄藤冠：微笑翻书',
        sceneDetail: '人群边缘，一位头戴茂密藤蔓花冠的胖哲人正兴致勃勃翻阅厚书，周围小孩与老人凑在一起满脸轻松欢笑。',
        philosopherId: 'epicurus',
        philosophicalLens: '节制欢愉与友谊花园',
        analysis:
          '头戴葡萄藤并不意味着纵欲酗酒，而是文艺复兴对伊壁鸠鲁“回归自然、免除恐惧”的温柔致敬。他在教皇书房墙上拥有一席之地，恰恰印证了这幅画的最高精神：无论是高蹈理念、经验科学还是[[ataraxia|心灵宁静]]，人类一切诚实的理性探索都配得上彼此尊重。',
      },
    ],
    synthesisQuestion:
      '如果让你在今天续画一幅《21 世纪学院》，站在最中央相互辩论的两位代表人物应该摆出什么手势？他们手里又会各自捧着什么？',
  },
  {
    id: 'fountain-to-ai-art',
    domain: 'art',
    title: '从杜尚《泉》到 AI 绘画：“什么才算艺术”的五次美学地震',
    subtitle: '从精致模仿、崇高震撼，一路走到小便池与提示词生成的世纪之争',
    eraLabel: '前 375 年 – 2026 年',
    hook: '一只买自五金店、签上假名的小便池摆进博物馆就成了镇馆艺术品；那今天 AI 花三秒钟画出的绝美油画，算不算艺术？',
    overview:
      '我们平时凭直觉觉得“画得像、看着美、有手工难度”就是艺术；可两千多年的哲学与艺术史一次次亲手砸碎这些直觉。点击五个透镜，看透从柏拉图到 AI 时代“美学定义”如何经历五轮惊心动魄的大洗牌。',
    compareIds: ['plato', 'kant', 'adorno'],
    layers: [
      {
        id: 'art-plato',
        artworkId: 'parthenon',
        sceneTitle: '01 · 柏拉图：艺术家只是在模仿影子？',
        sceneDetail: '画家画出一张木床——木匠已经模仿了“床的理念”，画家又在模仿木匠的木床，因此艺术离终极真理足足隔了三层！',
        philosopherId: 'plato',
        philosophicalLens: '模仿论与审美警惕',
        analysis:
          '在《理想国》第 10 卷，柏拉图抛出史上第一记美学重锤：如果艺术只是逼真复制感官表象，甚至靠煽动悲伤与欲望迷惑灵魂，它凭什么比数学家和哲学家更有资格教化城邦？此后两千年几乎所有艺术辩护书，都是在回应柏拉图的这一发难。',
      },
      {
        id: 'art-kant',
        artworkId: 'friedrich-wanderer',
        sceneTitle: '02 · 康德：不为赚钱、不为说教的自由愉悦',
        sceneDetail: '你觉得超市货架上的水果诱人是因为想吃掉它；你凝视一朵玫瑰或一场暴风雪却觉得震撼美妙，并不打算占为己有。',
        philosopherId: 'kant',
        philosophicalLens: '无功利审美与崇高',
        analysis:
          '康德在《判断力批判》中首次把“审美”从实用、道德与科学认识中独立出来：纯粹美感源于不带占有欲的“无功利愉悦”；而在面对无限山海与贝多芬《第九交响曲》时的“崇高”震撼，更唤醒人心中超越物理局限的[[noumenon|自由尊严]]。',
      },
      {
        id: 'art-nietzsche',
        artworkId: 'wagner-tristan',
        sceneTitle: '03 · 尼采：科学拆穿一切后，艺术拯救生命',
        sceneDetail: '当《悲剧的诞生》直面古希腊人深知人生充满苦难与短暂却依然高歌起舞时，尼采顿悟：艺术不是闲暇消遣，而是生存护盾。',
        philosopherId: 'nietzsche',
        philosophicalLens: '日神秩序与酒神狂醉',
        analysis:
          '面对旧信仰坍塌后的[[nihilism|虚无主义]]深渊，纯粹逻辑无法给人活下去的热情。尼采因此高呼“唯有作为审美现象，生存与世界才获得了永恒辩护”——把艺术从客厅装饰升格为对抗绝望、主动创造意义的生命引擎。',
        keyQuote: '没有音乐，生活将是一个错误。',
      },
      {
        id: 'art-adorno',
        artworkId: 'duchamp-fountain',
        sceneTitle: '04 · 杜尚《泉》与阿多诺：拒绝甜腻的清醒刺痛',
        sceneDetail: '1917 年杜尚把工业瓷质小便池签上 R. Mutt 送展引爆美学地震；几十年后好莱坞与流行工业又把叛逆迅速收编成热卖商品。',
        philosopherId: 'adorno',
        philosophicalLens: '文化工业与先锋张力',
        analysis:
          '当杜尚证明“观念语境也能定义艺术”后，新的危险接踵而至：资本与[[culture-industry|文化工业]]开始按固定公式批量生产“看起来很感动、很前卫”的标准商品。阿多诺因此捍卫令人略感不适、拒绝廉价迎合的先锋艺术，保留住最后一寸拒绝驯化的自由呼吸。',
      },
      {
        id: 'art-chalmers',
        sceneTitle: '05 · AI 绘画时代：没有肉身痛感，还能算艺术吗？',
        sceneDetail: '输入二十个提示词，算法几秒渲染出媲美伦勃朗光影的油画并在比赛夺冠——观众一半惊叹魔法，一半愤怒感觉灵魂被冒犯。',
        philosopherId: 'chalmers',
        philosophicalLens: '意识感质与虚拟实在',
        analysis:
          'AI 把柏拉图、康德与杜尚同时推回了同一个考场：如果艺术只看最终视觉像素，AI 早已过关；可如果我们珍视的是作品背后那个曾经犹豫、痛哭、活生生体验过世界的意识[[qualia|感质]]（[[hard-problem|意识困难问题]]），那么人类“为何而画”的意图与生命重量，依然是算法最难替代的边界。',
        relatedExperimentId: 'chinese-room',
      },
    ],
    synthesisQuestion:
      '假如一幅打动你流泪的画作后来被揭示是 AI 根据百万幅人类画作生成的，你的那份感动会瞬间打折吗？这说明我们爱的是“画面本身”，还是“背后那个人”？',
  },
  {
    id: 'vocal-philosophy',
    domain: 'art',
    title: '当哲学开口歌唱：从格里高利圣咏到《欢乐颂》与先锋人声',
    subtitle: '五段可点击试听的声乐动机，听见两千年人类心灵与理性的呼吸',
    eraLabel: '6 世纪 – 1912 年',
    hook: '当语言太薄、逻辑太冷时，人类把最深沉的敬畏、自由、欲望焦灼与清醒刺痛全都交给了歌声。',
    overview:
      '本专题每个切面都内置了 **Web Audio 离线声乐动机试听器**——点开对应作品的「试听声乐动机」，亲耳感受平静的修道院圣咏、巴赫对位和谐、贝多芬《欢乐颂》的崇高、瓦格纳拒绝落地的“特里斯坦和弦”，以及勋伯格刺破甜腻舒适区的无调性人声。',
    compareIds: ['kant', 'schopenhauer', 'adorno'],
    layers: [
      {
        id: 'voc-chant',
        artworkId: 'gregorian-chant',
        sceneTitle: '01 · 黎明修道院里的无伴奏单声部呼吸',
        sceneDetail: '没有任何乐器喧嚣，修士们以拉丁文自由节拍吟唱《安魂弥撒曲》，声音在石穹顶下轻柔回荡。',
        philosopherId: 'augustine',
        philosophicalLens: '时间安顿与心灵收敛',
        analysis:
          '奥古斯丁曾痛感灵魂在过去悔恨与未来忧虑间被拉扯为[[distentio-animi|心灵的伸展]]。格里高利圣咏刻意放弃炫技与剧烈冲突，用平稳的级进线条把纷乱念头轻轻拢回宁静的“当下”。',
        keyQuote: '歌唱的人是在双倍地祈祷。',
      },
      {
        id: 'voc-bach',
        artworkId: 'bach-st-matthew',
        sceneTitle: '02 · 双合唱团隔空应答的精密声音教堂',
        sceneDetail: '在莱比锡圣托马斯教堂，两组合唱团如对称石拱般交织回应，受难高潮处响起朴素四部众赞歌。',
        philosopherId: 'leibniz',
        philosophicalLens: '数理秩序与前定和谐',
        analysis:
          '听巴赫《马太受难曲》就像用耳朵走进一座精密无比的几何大教堂：每一条独立旋律都遵循自身轨迹（宛如[[monad|单子]]），合在一起却严丝合缝地汇入宏大慈悲的[[theodicy|宇宙和谐]]。',
      },
      {
        id: 'voc-beethoven',
        artworkId: 'beethoven-ode-to-joy',
        sceneTitle: '03 · 失聪巨人打破交响禁忌高唱《欢乐颂》',
        sceneDetail: '交响乐史上首次请出大型混声合唱团，将前三乐章的命运风暴彻底转化为人类手足相拥的庄严圣歌。',
        philosopherId: 'kant',
        philosophicalLens: '崇高美学与普遍自由',
        analysis:
          '这正是康德“崇高”与启蒙自律的巅峰听觉化身：物理感官（失聪、贫病、苦难）可以极其有限，但人心中遵循[[categorical-imperative|普遍尊重]]的自由尊严却能冲破一切牢笼高歌。',
        keyQuote: '亿万人民，拥抱起来！这献给全世界的吻。',
      },
      {
        id: 'voc-wagner',
        artworkId: 'wagner-tristan',
        sceneTitle: '04 · 拒绝落地的“特里斯坦和弦”',
        sceneDetail: '开场四个音符悬空悬了整整四个多小时，反复把听众推向渴望顶点却又偏偏推迟满足，直到女高音《爱之死》方归于寂静。',
        philosopherId: 'schopenhauer',
        philosophicalLens: '盲目意志与永恒焦渴',
        analysis:
          '没有哪段旋律比“特里斯坦和弦”更精准地翻译了叔本华：人类生命就是永不停歇的[[wille|欲望意志]]，得不到就痛苦，得到了转瞬无聊，唯有在纯粹审美与放下执念的终章中才能短暂获释。',
      },
      {
        id: 'voc-schoenberg',
        artworkId: 'schoenberg-pierrot',
        sceneTitle: '05 · 撕碎甜美副歌的“说唱人声”',
        sceneDetail: '歌者不稳稳唱出圆润美声，而以梦呓般的滑音穿透尖锐的无调性音列，在柏林夜色中发出刺耳低语。',
        philosopherId: 'adorno',
        philosophicalLens: '反抗文化工业的清醒先锋',
        analysis:
          '当流行乐流水线按固定套路批发“听起来很治愈”的廉价抚慰时，阿多诺推崇勋伯格《月迷彼埃罗》的冷峻诚实——宁可保留拒绝讨好耳朵的不协和，也不替[[culture-industry|文化工业]]粉饰太平。',
      },
    ],
    synthesisQuestion:
      '把这五段声乐动机依次试听一遍：哪一段的声音质感最接近你此刻对人生的感受？是修道院的宁静、巴赫的秩序、贝多芬的昂扬、瓦格纳的焦渴，还是勋伯格的清醒？',
  },
  {
    id: 'pol-econ-justice',
    domain: 'economy',
    title: '权力、市场与公平：四百年政经哲学交锋',
    subtitle: '从《君主论》《国富论》到《资本论》与《正义论》',
    eraLabel: '1513 年 – 1974 年',
    hook: '为什么社会既害怕权力失控，又担忧市场撕裂？四百年政经哲学争论其实只围绕同一个核心难题。',
    overview:
      '政治与经济从来不是纯粹技术公式，每一次制度转型背后都有一场深刻的哲学赌注：马基雅维利与霍布斯先解决“如何止住乱世”，洛克与斯密释放“产权与分工协作”，马克思揭开“异化与剥削代价”，罗尔斯与诺齐克则围绕“公平底线还是绝对产权”展开世纪对决。',
    compareIds: ['hobbes', 'marx', 'rawls'],
    relatedReadingId: 'res-wealth-of-nations',
    layers: [
      {
        id: 'pe-machiavelli',
        sceneTitle: '01 · 1513 佛罗伦萨：政治脱离圣徒道德',
        sceneDetail: '目睹意大利城邦在强邻夹击下四分五裂，马基雅维利直面“人们实际如何生活”，把政治确立为抗衡混乱的独立技艺。',
        philosopherId: 'hobbes',
        philosophicalLens: '现实主义主权与防恶制度',
        analysis:
          '马基雅维利与随后的霍布斯共同奠定近代政治现实主义底线：制度设计不能寄希望于每位掌权者都是圣人，必须先用法律、主权与[[social-contract|社会契约]]止住丛林互害。',
        keyQuote: '没有利剑守护的契约不过是一纸空文。',
      },
      {
        id: 'pe-locke',
        sceneTitle: '02 · 1689 光荣革命：劳动产权与有限政府',
        sceneDetail: '商业阶级崛起，人们开始追问：国王凭什么随意征税没收财产？洛克给出了“我流汗开垦的土地属于我”的现代答案。',
        philosopherId: 'locke',
        philosophicalLens: '自然权利与产权边界',
        analysis:
          '洛克把个体拥有自己身体与劳动的权利推演为不可侵犯的私有产权，并将政府降格为受市民委托的“守夜人”——从根本上开启了宪政限权时代。',
      },
      {
        id: 'pe-smith',
        sceneTitle: '03 · 1776 苏格兰启蒙：陌生人的分工协作',
        sceneDetail: '道德哲学教授亚当·斯密发现，无需人人相爱，公平规则下的自愿交易就能把数百万陌生人的才能编织成繁荣网络。',
        philosopherId: 'hume',
        philosophicalLens: '同情伦理与自发协作',
        analysis:
          '与挚友休谟一样，斯密反对把人性简化为冷血算计：真正稳健的市场仰赖《道德情操论》中的同情与信任护栏，并须警惕极端分工带来的心智钝化。',
      },
      {
        id: 'pe-marx',
        sceneTitle: '04 · 19 世纪工厂车间：效率背后的异化账单',
        sceneDetail: '蒸汽织机日夜轰鸣，财富飙升十倍，但工人每天劳作十四小时却日益沦为机器的活零件。',
        philosopherId: 'marx',
        philosophicalLens: '劳动异化与历史唯物主义',
        analysis:
          '马克思锋利揭示：看似“自由平等的雇佣契约”背后隐藏着生产资料的不对称占有；当劳动只剩糊口手段，[[alienation|异化]]就会吞噬人的创造尊严。',
      },
      {
        id: 'pe-rawls-nozick',
        sceneTitle: '05 · 1971 哈佛走廊：正义论 vs 最小国家',
        sceneDetail: '同一栋楼里的两位同事罗尔斯与诺齐克，在战后福利国家巅峰期写下了影响至今的公平大辩论。',
        philosopherId: 'rawls',
        philosophicalLens: '无知之幕与差别原则',
        analysis:
          '罗尔斯邀请所有人蒙上[[veil-of-ignorance|无知之幕]]重新设计规则：唯有让最不利者也受益的不平等才算正当；而诺齐克反击强行再分配侵犯个体产权，这场张力至今仍在每一次税收与 AI 红利辩论中回响。',
        relatedExperimentId: 'veil-of-ignorance',
      },
    ],
    synthesisQuestion:
      '如果让你为一个进入 AI 自动化时代的新城市起草宪章，你会如何平衡斯密的市场活力、马克思的异化警示与罗尔斯的公平底线？',
  },
  {
    id: 'geo-philosophy-migration',
    domain: 'geography',
    title: '思想的地理迁徙：空间如何改写西方哲学史',
    subtitle: '从爱琴海港湾、巴格达译介走廊到阿姆斯特丹与大西洋流亡',
    eraLabel: '前 6 世纪 – 20 世纪',
    hook: '西方哲学不是在密闭无窗的书房里自己长出来的——每一次伟大跃迁，几乎都发生在港口、译馆与避难所的交汇处。',
    overview:
      '地理与贸易路线悄悄决定了思想的命运：海岸碎片化让古希腊容得下百家争鸣，巴格达与托莱多替欧洲抢救了亚里士多德，阿姆斯特丹的宽容港湾庇护了近代理性先锋，而二战中欧知识分子的跨海大流亡，则彻底重塑了当代世界哲学格局。点击下方地图枢纽或切换镜头，纵览 2,600 年空间迁徙。',
    compareIds: ['thales', 'aquinas', 'spinoza'],
    layers: [
      {
        id: 'geo-aegean',
        sceneTitle: '01 · 爱琴海港湾：米利都与雅典（前 6–4 世纪）',
        sceneDetail: '小亚细亚商港汇集埃及几何测量与巴比伦天文表，多山多岛的城邦格局让不同律法与神明观念日日对撞。',
        philosopherId: 'thales',
        philosophicalLens: '多元碰撞催生理性（Logos）',
        analysis:
          '地理上的分散阻止了单一帝国大一统神权的彻底封锁；泰勒斯与苏格拉底正是站在航海贸易与公民广场的交汇点上，首次敢于跳过神话追问宇宙[[arche|本原]]与公共正义。',
      },
      {
        id: 'geo-alexandria',
        sceneTitle: '02 · 亚历山大港：帝国走廊与世界公民（前 3–公元 4 世纪）',
        sceneDetail: '亚历山大东征后，埃及港都矗立起汇聚数十万卷抄本的图书馆，希腊语哲学首次与波斯、犹太和印度思潮正面相遇。',
        philosopherId: 'plotinus',
        philosophicalLens: '从城邦公民到宇宙静观',
        analysis:
          '城邦消失让人在庞大版图里显得渺小，但也打开了超越单一民族的“世界公民”视野，直接滋养了斯多葛派心灵自足与新柏拉图主义的太一静观。',
      },
      {
        id: 'geo-baghdad-toledo',
        sceneTitle: '03 · 巴格达智慧宫 → 托莱多译介走廊（9–13 世纪）',
        sceneDetail: '当西欧陷入早中世纪文献散佚时，阿拉伯与犹太学者在巴格达精注亚里士多德，数百年后经西班牙托莱多译坊回流拉丁欧洲。',
        philosopherId: 'aquinas',
        philosophicalLens: '跨文明翻译引爆经院综合',
        analysis:
          '阿维森纳与阿威罗伊的评注如同思想火箭，瞬间点燃了巴黎与牛津大学课堂，逼出了阿奎那《神学大全》“理性与信仰双翼齐飞”的宏伟建筑。',
      },
      {
        id: 'geo-amsterdam',
        sceneTitle: '04 · 阿姆斯特丹：近代思想避难飞地（17 世纪）',
        sceneDetail: '这座填海兴起的商业共和国拥有全欧洲最发达的匿名印刷厂与相对宽松的宗教宽容度。',
        philosopherId: 'spinoza',
        philosophicalLens: '宽容港口孕育启蒙星火',
        analysis:
          '笛卡尔在这里安心发表《方法谈》，斯宾诺莎在阁楼磨着镜片写出震撼时代的《伦理学》，流亡的洛克也在这里酝酿《政府论》与《论宗教宽容》。思想自由往往需要一块能遮风挡雨的真实地理坐标。',
      },
      {
        id: 'geo-atlantic-exile',
        sceneTitle: '05 · 维也纳 / 法兰克福 → 纽约：跨大西洋大流亡（1933–1945）',
        sceneDetail: '纳粹铁蹄横扫欧陆，逻辑实证主义者、法兰克福批判学派、阿伦特与波普尔被迫渡海迁往美国、英国与新西兰。',
        philosopherId: 'arendt',
        philosophicalLens: '流亡创伤重塑当代哲学版图',
        analysis:
          '这场悲壮的地理大迁徙意外催化了 20 世纪最惊人的思想混血：分析哲学扎根英美高校，批判理论直面好莱坞[[culture-industry|文化工业]]，阿伦特则从无国籍流亡经验出发写下对极权与人权的传世警示。',
      },
    ],
    synthesisQuestion:
      '回顾这五个地理枢纽：今天的互联网与开源协作是否扮演了新的“阿姆斯特丹港口”？或者它反而正在制造新的看不见的边界？',
  },
];

export const CULTURAL_DECODER_MAP: Record<string, CulturalDecoderCase> = Object.fromEntries(
  CULTURAL_DECODERS.map((c) => [c.id, c]),
);

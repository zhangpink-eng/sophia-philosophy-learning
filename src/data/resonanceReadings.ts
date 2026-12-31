import type { ClassicReading } from '../types/philosophy';

/**
 * 8 部五域跨界共振原典细读（文学 / 艺术 / 历史 / 科学 / 宗教）
 * 每篇均配「哲学对照锚点」，让文明共振馆与经典细读室形成双向闭环。
 */
export const RESONANCE_READINGS: ClassicReading[] = [
  {
    id: 'res-oedipus',
    title: '俄狄浦斯王：理性追凶与宿命反讽',
    workTitle: '《俄狄浦斯王》精选',
    originalWorkTitle: 'Oedipus Rex (c. 429 BCE)',
    philosopherId: 'aristotle',
    authorName: '索福克勒斯',
    eraId: 'ancient-greek',
    period: '约前 429 年',
    difficulty: '入门',
    estimatedMinutes: 14,
    originalLang: '古希腊语',
    copyrightMode: 'public-domain',
    category: 'resonance',
    resonanceDomain: 'literature',
    sourceEchoKey: 'literature::《俄狄浦斯王》与古希腊悲剧',
    relatedExperimentId: 'trolley-problem',
    intro:
      '西方悲剧史最锋利的认识论惊悚剧。俄狄浦斯越是以清醒理性追查真相、越想逃避神谕，就越在每一步自主选择中亲手完成宿命——这迫使古希腊哲学正视“人的知识边界与道德运气”。',
    readingTips: '读时重点留意“眼睛”与“盲视”的反转：肉眼雪亮时浑然不觉，自刺双目后反而第一次看清自己的位置。',
    philosophyAnchor: {
      thinkerId: 'aristotle',
      thinkerName: '亚里士多德',
      work: '《诗学》第 11 & 13 章',
      quote: '最动人的悲剧，发生在主人公因一项重大失误（hamartia）而非卑劣恶行骤然跌入厄运之时。',
      bridgeNote: '亚里士多德借《俄狄浦斯王》反驳柏拉图“诗歌败坏理性”的指控：悲剧让我们在怜悯与恐惧中排演认知局限与道德判断。',
    },
    passages: [
      {
        id: 'oed-1',
        marker: '开场 · 65–77',
        heading: '明知追查凶险，仍以城邦理智立誓',
        chinese:
          '可怜的孩子们，你们所求的我并非不知。我知道全城都在受苦，却没有谁比我更深切地承受这份痛楚。我已经流尽无数思虑与眼泪，唯独想到一条救路：派克瑞翁去德尔斐神庙问询阿波罗，究竟要我做何事、说何话，才能拯救这座城邦。我一定会彻底查清，凡神明指示的，我都必将贯彻。',
        original: 'οὐδὲν ἐπισταμένῳ… ἀλλ’ ἴστε πολλὰ μὲν με δακρύσαντα δή, πολλὰς δ’ ὁδοὺς ἐλθόντα φροντίδος πλάνοις.',
        originalLang: '古希腊语',
        keySentence: '我知道全城都在受苦，却没有谁比我更深切地承受这份痛楚。',
        logicBreakdown: {
          premise: '忒拜城陷入瘟疫，俄狄浦斯作为曾解开斯芬克斯之谜的智者君王自认负有绝对责任。',
          inference: '他信任人类理性推理与德尔斐神谕的合一，坚信只要把问题查清即可根除灾难。',
          conclusion: '正是这份高度负责的理性勇气，启动了一台最终反噬自身的真相机器。',
        },
        keyWords: [
          {
            word: '思虑漫游',
            original: 'φροντίδος πλάνοις',
            nuance: '字面是“思想在迷途中徘徊”，精准预示了他引以为傲的理性正在绕向盲区。',
          },
          {
            word: '德尔斐神谕',
            original: 'Πυθικὰ δώματα',
            nuance: '阿波罗神庙刻有“认识你自己”，本剧即把这句哲学箴言演成了一场残酷的自我审判。',
          },
        ],
        hiddenTarget: '直接质询雅典黄金时代的理性自负——人以为掌握了计算与秩序就能掌控一切命运。',
        microCheck: {
          question: '俄狄浦斯在剧初的悲剧根源首先体现为？',
          options: [
            {
              label: '他出于傲慢与责任感过度确信自己的判断能掌控真相',
              isCorrect: true,
              explanation: '悲剧的震撼在于他并非坏人，而是把“理性救世”推到极致却未怀疑自身盲区。',
            },
            {
              label: '他对城邦瘟疫冷漠旁观、贪图享乐',
              isCorrect: false,
              explanation: '恰恰相反，他早已彻夜思虑并率先遣人问神，是个极具担当的领袖。',
            },
          ],
        },
      },
      {
        id: 'oed-2',
        marker: '冲突 · 370–389',
        heading: '盲眼先知与“有眼无珠”的认识论反转',
        chinese:
          '忒瑞西阿斯回答道：“你嘲笑我是瞎子，我却要告诉你：你虽生着雪亮的双眼，却看不见自己身处怎样的深渊，看不见自己住在何处，也不知与谁同榻。你知道自己究竟从谁而出吗？真理自带力量，而你浑然不觉自己已成了亲族活人死人共同的仇敌。”',
        original: 'σὺ καὶ δέδορκας κοὐ βλέπεις ἵν’ εἶ κακοῦ, οὐδ’ ἔνθα ναίεις, οὐδ’ ὅτων οἰκεῖς μέτα.',
        originalLang: '古希腊语',
        keySentence: '你虽生着雪亮的双眼，却看不见自己身处怎样的深渊。',
        logicBreakdown: {
          premise: '感官视力完好与否，并不等同于对自身存在处境的真实洞察。',
          inference: '当人被身份、功绩与既定叙事遮蔽时，最刺耳的真相反而会被怒斥为疯话。',
          conclusion: '“视觉清晰”可能掩盖着更深的认识论失明，唯有卸下自我辩护才能看见真相。',
        },
        keyWords: [
          {
            word: '看见 vs 洞察',
            original: 'δέδορκας / βλέπεις',
            nuance: '双关修辞，把“物理视觉”与“真理视力”撕开，直接呼应柏拉图洞穴寓言里的光明与盲目。',
          },
        ],
        hiddenTarget: '反驳“眼见为实”的朴素经验论，指出身份偏见与心理防御会扭曲我们对最基本事实的辨认。',
        microCheck: {
          question: '先知忒瑞西阿斯在剧中承担什么哲学功能？',
          options: [
            {
              label: '以“盲者见真、明者自欺”的反差揭示人的认知盲区',
              isCorrect: true,
              explanation: '全剧通过视觉悖论提醒人们：未经自我怀疑的清晰往往是最危险的幻觉。',
            },
            {
              label: '证明人类只要放弃思考就能自动获得幸福',
              isCorrect: false,
              explanation: '剧作并未赞美愚昧，而是揭示傲慢与缺乏自知之明造成的悲剧反讽。',
            },
          ],
        },
      },
      {
        id: 'oed-3',
        marker: '终场 · 1524–1530',
        heading: '歌队箴言：未走完一生，莫言幸福',
        chinese:
          '瞧啊，忒拜的居民们，这就是那位曾解开著名谜语、权势无双的俄狄浦斯！曾几何时，全城无不对他的荣光心生羡艳，如今他却落入如此可怖的厄运浪涛。因此，凡作为必死之人等待生命最后一天到来者，在未曾无痛跨越终点之前，切勿轻言谁是真正的幸福之人。',
        original: 'ὥστε θνητὸν ὄντα κείνην τὴν τελευταίαν ἰδεῖν ἡμέραν ἐπισκοποῦντα μηδέν’ ὀλβίζειν…',
        originalLang: '古希腊语',
        keySentence: '在未曾无痛跨越终点之前，切勿轻言谁是真正的幸福之人。',
        logicBreakdown: {
          premise: '即使像俄狄浦斯这般兼具智慧、美德与权位的人，也可能在瞬间被命运逆转。',
          inference: '若[[eudaimonia|幸福]]只看一时成就与运气，便随时可能在一场真相曝光后崩塌。',
          conclusion: '伦理学必须正视生命的脆弱性与“道德运气”，不可将成功简单等同于圆满人生。',
        },
        keyWords: [
          {
            word: '幸福 / 蒙福',
            original: 'ὀλβίζειν (olbizein)',
            nuance: '古典希腊语中强调“整个人生的兴盛圆满”，而非瞬时的情绪快感。',
          },
        ],
        hiddenTarget: '直接引出亚里士多德《尼各马可伦理学》关于“运气是否能摧毁有德者幸福”的著名争论。',
      },
    ],
  },
  {
    id: 'res-melian-dialogue',
    title: '米洛斯对话：强权即公理还是正义法则？',
    workTitle: '《伯罗奔尼撒战争史》卷五',
    originalWorkTitle: 'History of the Peloponnesian War, Book V (84–116)',
    philosopherId: 'hobbes',
    authorName: '修昔底德',
    eraId: 'ancient-greek',
    period: '约前 416 年事件',
    difficulty: '进阶',
    estimatedMinutes: 15,
    originalLang: '古希腊语',
    copyrightMode: 'public-domain',
    category: 'resonance',
    resonanceDomain: 'history',
    sourceEchoKey: 'history::伯罗奔尼撒战争与苏格拉底之死',
    relatedExperimentId: 'veil-of-ignorance',
    intro:
      '西方政治现实主义与国际关系学的开山现场。民主的雅典帝国兵临中立小岛米洛斯，毫不掩饰地撕下道德礼仪面具：“强者做其所能，弱者受其所必受。”这是检验一切正义理论的最冰冷试金石。',
    readingTips: '把雅典使节的话当成一位残酷的“思想实验对手”：如果你反驳他，你必须拿出比空洞祈愿更有力的正义理由。',
    philosophyAnchor: {
      thinkerId: 'hobbes',
      thinkerName: '托马斯·霍布斯',
      work: '《利维坦》第十三章',
      quote: '在缺乏共同威权的自然状态中，不存在正义与非正义，武力与欺诈反而是战争中的两大美德。',
      bridgeNote: '霍布斯年轻时亲手翻译过修昔底德《伯罗奔尼撒战争史》——米洛斯对话正是他推演国际无政府状态与社会契约论的历史原型。',
    },
    passages: [
      {
        id: 'mel-1',
        marker: 'V.89',
        heading: '撕下遮羞布：强者做所能，弱者受所必',
        chinese:
          '雅典人说：“我们不必用动听的辞藻相互敷衍，说什么我们打败了波斯便有权统治，也不必抱怨你们伤害过我们。在世人的衡量尺度里，正义只在双方力量势均力敌时才被讨论；其余情形下，强者只管做他们力所能及的事，而弱者只能承受他们不得不承受的命运。”',
        original: 'δυνατὰ δὲ οἱ προύχοντες πράσσουσι καὶ οἱ ἀσθενεῖς ξυγχωροῦσιν.',
        originalLang: '古希腊语',
        keySentence: '强者只管做他们力所能及的事，而弱者只能承受他们不得不承受的命运。',
        logicBreakdown: {
          premise: '在城邦与国家之上缺乏具有强制力的最高裁判者。',
          inference: '若违背道义没有任何实打实的惩罚代价，诉诸正义便沦为弱者的单方面奢求。',
          conclusion: '在赤裸的力量对比中，利益计算与生存必然压倒道德修辞。',
        },
        keyWords: [
          {
            word: '势均力敌',
            original: 'ἀπὸ τῆς ἴσης ἀνάγκης',
            nuance: '原意是“出于同等的必然性/逼迫”，指出秩序往往生自互相制衡而非天生善意。',
          },
        ],
        hiddenTarget: '冷酷驳斥将道德口号当作现实护身符的幼稚理想主义，与柏拉图《理想国》中的色拉叙马霍斯同声呼应。',
        microCheck: {
          question: '雅典使节认为“正义”在什么条件下才真正起作用？',
          options: [
            {
              label: '双方实力相近、彼此都能给对方造成实质代价之时',
              isCorrect: true,
              explanation: '这正是现实主义政治哲学的冷峻内核：缺乏制衡的道德容易变成单方面乞怜。',
            },
            {
              label: '只要弱小一方在祭坛前虔诚祈祷之时',
              isCorrect: false,
              explanation: '雅典人随后明确指出，神明本身似乎也按自然法则统治弱者。',
            },
          ],
        },
      },
      {
        id: 'mel-2',
        marker: 'V.90',
        heading: '米洛斯的反击：共同的规则也是强者的退路',
        chinese:
          '米洛斯人答道：“既然你们撇开正义只谈利益，那么请听我们用同样现实的眼光说一句：摧毁‘普遍公义与公平对待’这条共同原则，对你们自己也绝无好处。因为你们有朝一日若遭逢败局、跌落低谷，将同样无法指望世人以宽仁相待，反倒会招来最惨烈的报复示例。”',
        original: 'τὸ μὴ καταλύειν ὑμᾶς τὸ κοινὸν ἀγαθόν… ἐν τοῖς μεγίστοις κινδύνοις γενόμενοι…',
        originalLang: '古希腊语',
        keySentence: '摧毁“普遍公义”这条共同原则，对你们自己也绝无好处。',
        logicBreakdown: {
          premise: '没有任何帝国能保证自己永远处于优势与顶峰。',
          inference: '若强者亲手破坏约束强权的公共规范，便等于亲手拆掉了自己未来跌落时的安全网。',
          conclusion: '“普遍正义”并非软弱的慈善，而是理性参与者着眼长期存续的制度保险。',
        },
        keyWords: [
          {
            word: '共同之善',
            original: 'τὸ κοινὸν ἀγαθόν',
            nuance: '跨越阵营的最低程序底线——直接预演了罗尔斯“无知之幕”的制度推理逻辑。',
          },
        ],
        hiddenTarget: '用强者自身的长期利益来反制短视强权论，证明秩序与道德契约具有超越当下胜负的理性根基。',
      },
      {
        id: 'mel-3',
        marker: 'V.105',
        heading: '自然法则的冰冷宣判与历史回声',
        chinese:
          '雅典人最后说：“据我们推测于神明、并确知于人类：一条永恒的自然法则驱使着一切拥有力量者施行统治。这条法则既不是我们制定，也不是我们率先使用；我们只是继承它，并知道它将永远存续。即便你们或世上任何别国拥有我们这般力量，也定会做出同样选择。”',
        original: 'οὗ ἂν κρατῇ, ἄρχειν… νόμον κείμενον παραλαβόντες.',
        originalLang: '古希腊语',
        keySentence: '一条永恒的自然法则驱使着一切拥有力量者施行统治。',
        logicBreakdown: {
          premise: '把“强权统治弱者”归因于不可抗拒的人性与自然铁律。',
          inference: '一旦行为被包装为“谁上去都这么干的必然法则”，加害者便彻底豁免了道德内疚。',
          conclusion: '这是历史上一切帝国主义与技术霸权用以自我免责的经典修辞范本。',
        },
        keyWords: [
          {
            word: '自然必然法则',
            original: 'φύσεως ἀναγκαίας',
            nuance: '与人类自主立法的伦理规范（Nomos）形成古希腊哲学最核心的“自然 vs 约定”之争。',
          },
        ],
        hiddenTarget: '令人脊背发凉的是，米洛斯陷落数月后，雅典自己也在远征西西里中惨败覆灭——历史替米洛斯人验证了第 V.90 节的预言。',
      },
    ],
  },
  {
    id: 'res-poetics-catharsis',
    title: '诗学：为什么我们爱看悲剧？净化与模仿',
    workTitle: '《诗学》第 4–14 章选读',
    originalWorkTitle: 'Poetics (c. 335 BCE)',
    philosopherId: 'aristotle',
    authorName: '亚里士多德',
    eraId: 'ancient-greek',
    period: '约前 335 年',
    difficulty: '入门',
    estimatedMinutes: 12,
    originalLang: '古希腊语',
    copyrightMode: 'public-domain',
    category: 'resonance',
    resonanceDomain: 'art',
    sourceEchoKey: 'literature::《诗学》与好莱坞三幕剧法则',
    intro:
      '如果现实已经够苦了，为什么人类还要买票走进剧场看他人落难、甚至因此感到释然？亚里士多德用这部薄薄的讲义替文学、戏剧与一切叙事艺术完成了一场影响两千多年的哲学正名。',
    readingTips: '重点把《诗学》当成亚里士多德写给老师柏拉图的温和答辩信：每一句“模仿”和“净化”都在回应老师对艺术的警惕。',
    philosophyAnchor: {
      thinkerId: 'plato',
      thinkerName: '柏拉图',
      work: '《理想国》卷十（597e–607a）',
      quote: '悲剧诗人所模仿的，距真理已隔了三层；它只会喂养灵魂中脆弱的激情，理应被请出理想城邦。',
      bridgeNote: '柏拉图担心艺术让人沉溺假象；亚里士多德则反转定义——好的艺术不是抄袭个别现象，而是照见“普遍可能发生的事”。',
    },
    passages: [
      {
        id: 'poe-1',
        marker: 'Ch. 4 · 1448b',
        heading: '模仿不是抄袭，而是人类最本源的求知喜悦',
        chinese:
          '模仿乃是人类自幼即有的天性；人之所以胜过其他生灵，恰恰在于最擅长模仿，最初的知识也往往借由模仿习得。不仅如此，人人都乐于观赏逼真的模仿之作——即便现实中令我们畏惧厌恶的尸骸或猛兽，一旦化作精妙的图画，我们却愿意凝神细看，因为观看的过程本身就是一种“认出这是什么”的学习乐趣。',
        original: 'τὸ γὰρ μιμεῖσθαι σύμφυτον τοῖς ἀνθρώποις ἐκ παίδων ἐστί… καὶ τὸ χαίρειν τοῖς μιμήμασι πάντας.',
        originalLang: '古希腊语',
        keySentence: '观看的过程本身就是一种“认出这是什么”的学习乐趣。',
        logicBreakdown: {
          premise: '人类对现实中令人不适的事物，却能在艺术再现中获得审美快感。',
          inference: '艺术快感不等于感官刺激，而是源自智性识别形式、结构与意义的过程。',
          conclusion: '艺术并非欺骗理性的鸦片，而是一种与哲学同源的认识活动。',
        },
        keyWords: [
          {
            word: '模仿 / 再现',
            original: 'μίμησις (mimēsis)',
            nuance: '远不止机械复制，更包含提炼本质结构与创造性地重现可能世界。',
          },
        ],
        hiddenTarget: '直接翻转老师柏拉图对“模仿”的贬义用法，把它重新绑定到人类天生的求知欲上。',
      },
      {
        id: 'poe-2',
        marker: 'Ch. 6 · 1449b',
        heading: '悲剧定义与著名的“净化（Catharsis）”',
        chinese:
          '悲剧是对一个严肃、完整、具有一定长度的行动的模仿，以润饰过的语言分别呈现于各部分，借行动演出而非纯粹叙述，通过引发怜悯与恐惧，使这类情感获得净化与澄清（catharsis）。',
        original: 'δι’ ἐλέου καὶ φόβου περαίνουσα τὴν τῶν τοιούτων παθημάτων κάθαρσιν.',
        originalLang: '古希腊语',
        keySentence: '通过引发怜悯与恐惧，使这类情感获得净化与澄清。',
        logicBreakdown: {
          premise: '压抑或放纵恐惧与怜悯都会破坏公民的心理与道德平衡。',
          inference: '在安全的剧场边界内经历他人命运的跌宕，能把混沌情绪疏导为清醒洞察。',
          conclusion: '审美体验具有伦理与心理双重疗愈价值，让人学会恰当地悲悯与戒惧。',
        },
        keyWords: [
          {
            word: '净化 / 宣泄澄清',
            original: 'κάθαρσις (katharsis)',
            nuance: '兼有医学“排毒疏通”、宗教“涤除污垢”与伦理“校准情感分寸”三重意蕴。',
          },
        ],
        hiddenTarget: '反驳“悲剧只会让公民变得软弱爱哭”的指控，主张受过艺术锤炼的情感才是理性判断的盟友。',
        microCheck: {
          question: '亚里士多德眼中“怜悯与恐惧”的对象有何区别？',
          options: [
            {
              label: '怜悯献给不配遭此厄运的人，恐惧源于意识到类似厄运也可能降临自己',
              isCorrect: true,
              explanation: '正是这两种情感的共振，让观众超越冷漠旁观而产生真正的伦理共情。',
            },
            {
              label: '两者都是因为舞台特效不够逼真产生的厌烦',
              isCorrect: false,
              explanation: '恰恰源自情节逻辑严密且人物像我们一样有瑕疵、可共鸣。',
            },
          ],
        },
      },
      {
        id: 'poe-3',
        marker: 'Ch. 9 · 1451b',
        heading: '诗比历史更富哲学意味',
        chinese:
          '因此，诗比历史更富于哲学意味，也更值得严肃对待：因为诗所描述的多为“普遍之事”，而历史记述的多为“个别之事”。所谓个别，是指阿尔基比亚德究竟做过什么、遭遇过什么；所谓普遍，则是指某一种性格的人，按或然律与必然律，将会怎样说话与行动。',
        original: 'διὸ καὶ φιλοσοφώτερον καὶ σπουδαιότερον ποίησις ἱστορίας ἐστίν.',
        originalLang: '古希腊语',
        keySentence: '诗比历史更富于哲学意味，也更值得严肃对待。',
        logicBreakdown: {
          premise: '单纯堆砌“昨天发生了什么”只能提供零散事实，未必揭示人性规律。',
          inference: '杰出虚构作品剥离偶然噪音，把必然的人性冲突与因果链条浓缩于同一叙事。',
          conclusion: '文学与艺术借助具体故事触及普遍真理，是通往哲学理解的另一条康庄大道。',
        },
        keyWords: [
          {
            word: '或然律与必然律',
            original: 'τὸ εἰκὸς ἢ τὸ ἀναγκαῖον',
            nuance: '好故事之所以让人信服，不在于它“真的发生过”，而在于它合乎人性与因果必然。',
          },
        ],
        hiddenTarget: '打破“哲学只归属于抽象概念、艺术只是感性消遣”的僵化分工——这一洞见也是本平台文明共振馆的核心理念。',
      },
    ],
  },
  {
    id: 'res-job-theodicy',
    title: '约伯记：无辜受苦与神正论的边界',
    workTitle: '《旧约·约伯记》精选',
    originalWorkTitle: 'Book of Job (c. 6th–4th century BCE)',
    philosopherId: 'leibniz',
    authorName: '希伯来古诗作者',
    eraId: 'hellenistic-roman',
    period: '约前 6–4 世纪',
    difficulty: '进阶',
    estimatedMinutes: 14,
    originalLang: '古希伯来语',
    copyrightMode: 'public-domain',
    category: 'resonance',
    resonanceDomain: 'religion',
    relatedDecoderId: 'faith-vs-reason',
    intro:
      '古代世界对“恶与苦难问题（Problem of Evil）”最震撼的文学追问：一个彻底义人无端失去儿女、产业与健康，拒绝廉价的“因果报应安慰”，直逼穹苍追问宇宙秩序是否公义。',
    readingTips: '留意约伯如何连续击穿三位朋友的“标准答案”——真正的敬畏从不靠掩盖痛苦和假装一切合理来维持。',
    philosophyAnchor: {
      thinkerId: 'leibniz',
      thinkerName: '莱布尼茨',
      work: '《神正论》§10–21',
      quote: '全能、全知且全善的上帝，不会创造一个无缺陷的静止宇宙，而是允许局部阴影以成就所有可能世界中最好的一个。',
      bridgeNote: '两千多年后，莱布尼茨试图用精密逻辑回答约伯的控诉；而伏尔泰的《老实人》又反过来带着约伯式的冷嘲击穿乐观主义。',
    },
    passages: [
      {
        id: 'job-1',
        marker: '9:22–24 · 21:7',
        heading: '拒绝廉价安慰：拆穿“善有善报”的机械账本',
        chinese:
          '这都是一样的，所以我说：完全人和恶人，他都一并灭绝。若忽然遭灾致死，他必讥笑无辜人的绝望。世界交在恶人手中，蒙蔽世界审判官的脸……恶人为何存活，享大寿数，势力强盛呢？',
        original: 'תָּם וְרָשָׁע הוּא מְכַלֶּה… מַדּוּעַ רְשָׁעִים יִחְיוּ.',
        originalLang: '古希伯来语',
        keySentence: '恶人为何存活，享大寿数，势力强盛呢？',
        logicBreakdown: {
          premise: '约伯的朋友们坚称“受苦必因隐秘犯罪”，试图用简单因果维护世界正义感。',
          inference: '真实历史经验却反复呈现无辜者凋零、恶人享福的残酷反例。',
          conclusion: '若为了维护教条而强迫受苦者认罪，道德就会堕落为冷血的受害者有罪论。',
        },
        keyWords: [
          {
            word: '神正论',
            original: 'Theodicy (Θεοδικία)',
            nuance: '如何同时维持“至善全能的秩序”与“真实存在的无辜苦难”，是西方宗教与伦理学的永恒尖刺。',
          },
        ],
        hiddenTarget: '直接反击一切“你过得不好肯定是你自己不够努力/福报不够”的庸俗报应论。',
      },
      {
        id: 'job-2',
        marker: '38:1–7',
        heading: '旋风中的答复：放大尺度，打破人类中心主义',
        chinese:
          '于是耶和华从旋风中回答约伯说：“谁用无知的言语使我的旨意暗昧不明？你要如勇士束腰；我问你，你可以指示我。我立大地根基的时候，你在哪里呢？你若有聪明，只管说吧！那时晨星一同歌唱，神的众子也都欢呼。”',
        original: 'אֵיפֹה הָיִיתָ בְּיָסְדִי־אָרֶץ הַגֵּד אִם־יָדַעְתָּ בִינָה.',
        originalLang: '古希伯来语',
        keySentence: '我立大地根基的时候，你在哪里呢？',
        logicBreakdown: {
          premise: '人类习惯以自身成败和短期利害充当衡量整个宇宙价值的唯一标尺。',
          inference: '面对浩瀚无垠、先于人类而存在的星辰与荒野生命，有限理性无法穷尽宇宙的全部运作逻辑。',
          conclusion: '真正的敬畏，在于谦逊承认认知有限，并在未知的壮阔中放下自大。',
        },
        keyWords: [
          {
            word: '崇高',
            original: 'Sublime (Erhabene)',
            nuance: '康德在《判断力批判》中正是用类似体验界定“崇高”：先感自身渺小战栗，继而在理性与敬畏中站直。',
          },
        ],
        hiddenTarget: '并非用强权堵嘴，而是掀翻“宇宙必须围着人类账本运转”的狭隘假设——令约伯在惊叹中重获精神视野。',
        microCheck: {
          question: '旋风中的声音为何没有直接给约伯列一张“受苦原因清单”？',
          options: [
            {
              label: '因为任何人类账本式的因果清单都会把宇宙与信仰缩水成冷冰冰的交易',
              isCorrect: true,
              explanation: '诗篇通过野驴、晨星与海怪的壮阔画面，邀请约伯从狭隘自我中心跃升至敬畏整体实在。',
            },
            {
              label: '因为古希伯来诗人忘记写结局了',
              isCorrect: false,
              explanation: '刻意不给简单答案，正是《约伯记》能持续震撼几千年哲学家与艺术家的原因。',
            },
          ],
        },
      },
      {
        id: 'job-3',
        marker: '42:5–6',
        heading: '从“风闻”到“亲眼”：诚实的困惑胜过虚伪的顺从',
        chinese:
          '我从前风闻有你，现在亲眼看见你。因此我厌恶自己的虚妄，在尘土与炉灰中懊悔。——而旋风对那三位处处替神辩护的朋友却说：“你们议论我不如我的仆人约伯说得是。”',
        original: 'לְשֵׁמַע־אֹזֶן שְׁמַעְתִּיךָ וְעַתָּה עֵינִי רָאָתְךָ.',
        originalLang: '古希伯来语',
        keySentence: '我从前风闻有你，现在亲眼看见你。',
        logicBreakdown: {
          premise: '三位朋友背诵标准神学答案，却不敢直面现实的痛楚。',
          inference: '约伯带着眼泪诚实追问，反而打破了“二手风闻”的套话外壳。',
          conclusion: '在追求真理的道路上，坦诚的疑问远比温顺而虚假的正确话语更接近真实。',
        },
        keyWords: [
          {
            word: '风闻 vs 亲见',
            original: 'שֵׁמַע־אֹזֶן / עֵינִי',
            nuance: '从听信权威转述的二手信念，跃迁为穿越危机后的一手生命体证。',
          },
        ],
        hiddenTarget: '为独立思考、诚实怀疑与拒绝道德粉饰颁发了最古老的精神通行证。',
      },
    ],
  },
  {
    id: 'res-divine-comedy',
    title: '神曲·天堂篇：爱、理性与推动星辰的宇宙秩序',
    workTitle: '《神曲·天堂篇》精选',
    originalWorkTitle: 'Divina Commedia, Paradiso (1320)',
    philosopherId: 'aquinas',
    authorName: '但丁·阿利吉耶里',
    eraId: 'medieval',
    period: '约 1320 年',
    difficulty: '进阶',
    estimatedMinutes: 14,
    originalLang: '意大利语',
    copyrightMode: 'public-domain',
    category: 'resonance',
    resonanceDomain: 'literature',
    sourceEchoKey: 'literature::但丁《神曲》',
    relatedDecoderId: 'divine-comedy-cosmos',
    intro:
      '中世纪经院哲学最壮丽的诗学大教堂。但丁把亚里士多德的天体物理学、普罗提诺的太一流溢与阿奎那的“理性×恩典”融合成一趟从地狱深渊攀升至太阳星穹的灵魂朝圣之旅。',
    readingTips: '留意全诗最后一行：“推动太阳和群星的爱”——中世纪并不认为宇宙冰冷机械，而是把秩序、求知与爱视为同一个引擎。',
    philosophyAnchor: {
      thinkerId: 'aquinas',
      thinkerName: '托马斯·阿奎那',
      work: '《神学大全》第一部第 2 题',
      quote: '恩典并不摧毁自然，而是完善自然。理性是仰望真理的阶梯，而爱与静观完成最后的跃升。',
      bridgeNote: '在《神曲》中，古罗马诗人维吉尔象征人类自然理性，引路至炼狱之巅；贝雅特丽齐象征恩典与超越沉思，接引他走完最后的天国穹顶。',
    },
    passages: [
      {
        id: 'dan-1',
        marker: 'Paradiso I · 1–6',
        heading: '穿透宇宙的荣耀与语言的边界',
        chinese:
          '推动万有的那位之荣耀，穿透了整个宇宙，在此处更显辉煌，在彼处略微黯淡。我曾到过他光芒最炽烈的天穹，看见了那些重返人间者既无知也无力复述的景象；因为我们的理智愈靠近渴望的终点，便沉入愈深的境界，记忆再无法跟随返回。',
        original: 'La gloria di colui che tutto move / per l’universo penetra, e risplende / in una parte più e meno altrove.',
        originalLang: '意大利语',
        keySentence: '我们的理智愈靠近渴望的终点，便沉入愈深的境界，记忆再无法跟随返回。',
        logicBreakdown: {
          premise: '宇宙各层级并非杂乱无章，而是分享同一终极源头的不同光辉梯度。',
          inference: '人类有限的记忆与日常语言，只能捕获部分经验而难以完整转译终极洞见。',
          conclusion: '语言有其边界——正如维特根斯坦所言，超越边界处只能以诗性象征与静默敬畏去触碰。',
        },
        keyWords: [
          {
            word: '推动万有者',
            original: 'colui che tutto move',
            nuance: '直接把亚里士多德《形而上学》中冷峻的“[[unmoved-mover|第一推动者]]”化作有温度的宇宙乐章。',
          },
        ],
        hiddenTarget: '回应中世纪“信仰是否压垮理智”的刻板印象：但丁恰恰以理智的无限渴望作为攀升起点。',
      },
      {
        id: 'dan-2',
        marker: 'Paradiso XXXIII · 85–90',
        heading: '宇宙如一本书：万象在爱中重新合订',
        chinese:
          '在那光辉深处，我看见凡散落于整个宇宙间零碎的一页页万物，竟都被爱紧紧装订成唯一的一卷书！实体、偶性与它们的种种关联，全都如此奇妙地熔融在一起，以致我此刻所述，不过是那团光明的一道微弱闪光。',
        original: 'Nel suo profondo vidi che s’interna, / legato con amore in un volume, / ciò che per l’universo si squaderna.',
        originalLang: '意大利语',
        keySentence: '凡散落于整个宇宙间零碎的一页页万物，竟都被爱紧紧装订成唯一的一卷书！',
        logicBreakdown: {
          premise: '日常经验中的世界显得支离破碎、相互冲突、转瞬即逝。',
          inference: '站在更高整合维度俯瞰，看似孤立的碎片其实共享同一内在关联。',
          conclusion: '哲学与诗学的最高野心，正是抵抗碎片化，重新看见宇宙与人生的整体意义。',
        },
        keyWords: [
          {
            word: '实体与偶性',
            original: 'sustanze e accidenti',
            nuance: '标准经院哲学术语，被但丁用“散页装订成书”的绝妙意象瞬间点活。',
          },
        ],
        hiddenTarget: '批判把世界拆成彼此无关冷硬部件的还原论视野。',
      },
      {
        id: 'dan-3',
        marker: 'Paradiso XXXIII · 142–145',
        heading: '绝唱：推动太阳和群星的爱',
        chinese:
          '至此，我崇高的想象终于力竭；然而此刻我的意愿与渴望，已像一只平稳均匀旋转的圆轮，被那推动太阳和群星的爱轻轻带动。',
        original: 'A l’alta fantasia qui mancò possa; / ma già volgeva il mio disio e ’l velle, / sì come rota ch’igualmente è mossa, / l’amor che move il sole e l’altre stelle.',
        originalLang: '意大利语',
        keySentence: '推动太阳和群星的爱。',
        logicBreakdown: {
          premise: '人的痛苦往往源自“我想抓住的”与“宇宙本来运转的”之间激烈撕扯。',
          inference: '当内在意志（velle）与渴望（disio）不再逆着整体强求，便像圆轮般进入和谐匀转。',
          conclusion: '最高自由不是任性对抗世界，而是在清明认知与爱中与真理秩序同频。',
        },
        keyWords: [
          {
            word: '意愿与渴望',
            original: 'il mio disio e ’l velle',
            nuance: '感性渴求与理性意志的彻底统一，完成从地狱分裂到天堂圆融的旅程。',
          },
        ],
        hiddenTarget: '与斯多葛派“顺应自然理性”、斯宾诺莎“对神的理智之爱”隔空形成跨千年和声。',
        microCheck: {
          question: '“圆轮平稳均匀旋转”的意象在全诗收尾处表达什么？',
          options: [
            {
              label: '个人渴望与理性意志彻底和谐，不再陷于内在撕裂',
              isCorrect: true,
              explanation: '地狱象征欲望僵死或失控，天堂则象征心灵的澄明运转与秩序合一。',
            },
            {
              label: '主人公变成了一架没有情感的机器',
              isCorrect: false,
              explanation: '推动这只圆轮的力量恰恰是“爱”（amor），而非冷冰冰的发条。',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'res-hamlet-doubt',
    title: '哈姆雷特：生存还是毁灭与现代自我的诞生',
    workTitle: '《哈姆雷特》第三幕独白',
    originalWorkTitle: 'Hamlet, Act III Scene 1 (c. 1601)',
    philosopherId: 'descartes',
    authorName: '威廉·莎士比亚',
    eraId: 'early-modern',
    period: '约 1601 年',
    difficulty: '入门',
    estimatedMinutes: 12,
    originalLang: '英语',
    copyrightMode: 'public-domain',
    category: 'resonance',
    resonanceDomain: 'literature',
    sourceEchoKey: 'literature::莎士比亚《哈姆雷特》',
    relatedExperimentId: 'brain-in-a-vat',
    intro:
      '文艺复兴向近代哲学转折的精神分水岭。比笛卡尔写出《第一哲学沉思集》早约 40 年，莎士比亚就让一位丹麦王子独自站在舞台中央，在“怀疑、死亡、良知与行动瘫痪”的漩涡中开启了现代内省主体性。',
    readingTips: '把“生存还是毁灭”从滥熟的格言中剥出来，当作一次严酷的存在主义与怀疑论成本核算来重读。',
    philosophyAnchor: {
      thinkerId: 'descartes',
      thinkerName: '勒内·笛卡尔',
      work: '《第一哲学沉思集》第二沉思',
      quote: '哪怕所有感官与外部世界都只是幻觉，唯有“我正在怀疑、我正在思考”的我本身无法被怀疑。',
      bridgeNote: '哈姆雷特被无止境的自我审视困在行动门前，而笛卡尔试图反手把这种彻底怀疑铸成重建确定性的第一块基石。',
    },
    passages: [
      {
        id: 'ham-1',
        marker: 'III.1 · 56–64',
        heading: '生存还是毁灭：一场关于忍受与反抗的拷问',
        chinese:
          '生存还是毁灭，这是一个值得思考的问题：默然忍受命运那暴虐的矢石摧残，还是挺身反抗这无边无际的苦难之海，通过抗争将它们一扫而空，哪一种行为更显高贵？死去，不过是睡去；若是睡着就能终结心痛与千百种肉身继承的煎熬，那该是多么令人向往的归宿！',
        original: 'To be, or not to be, that is the question: Whether ’tis nobler in the mind to suffer the slings and arrows of outrageous fortune…',
        originalLang: '英语',
        keySentence: '生存还是毁灭，这是一个值得思考的问题。',
        logicBreakdown: {
          premise: '现代个体告别了“神谕替我做决定”的庇护，被迫独自承担存在价值与苦难意义的裁决。',
          inference: '若把死亡简单等同于无痛安睡，它似乎成了摆脱现世荒谬的捷径。',
          conclusion: '“我为何继续存在”首次不再是宗教预设，而变成必须由个人理性亲手回答的问题。',
        },
        keyWords: [
          {
            word: 'To be',
            original: '存在 / 存有',
            nuance: '既是“活下去还是死去”，更是哲学意义上的“作为清醒主体去存在”。',
          },
        ],
        hiddenTarget: '直接冲击中世纪将生命与行动完全归于外在等级规范的旧世界观，孕育加缪“自杀是唯一严肃哲学问题”的先声。',
      },
      {
        id: 'ham-2',
        marker: 'III.1 · 65–76',
        heading: '未知彼岸的噩梦：怀疑论悬置了我们的抉择',
        chinese:
          '然而，死去，睡着了——也许还会做梦！对，这才是那道棘手的阻障：当我们卸下这具凡尘躯壳之后，在那场死亡长眠里究竟会做些什么梦？这念头迫使我们踌躇不前，也正是这念头，让一场原本短暂的灾厄拖延成漫长的一生。',
        original: 'To die, to sleep; To sleep: perchance to dream: ay, there’s the rub.',
        originalLang: '英语',
        keySentence: '当我们卸下这具凡尘躯壳之后，在那场死亡长眠里究竟会做些什么梦？',
        logicBreakdown: {
          premise: '人类既无从证实死后绝对虚无，也无从确知彼岸的奖惩细节。',
          inference: '面对“未知之域（the undiscovered country）”的彻底不确定性，理性无法给出无风险保证。',
          conclusion: '怀疑论不仅动摇知识，更直接塑造了人类的恐惧、忍耐与伦理犹豫。',
        },
        keyWords: [
          {
            word: '那道阻障',
            original: 'the rub',
            nuance: '借用保龄球道上绊偏球路的凹凸，形象点出“绝对未知”卡住了轻率的决断。',
          },
        ],
        hiddenTarget: '与帕斯卡赌注及休谟怀疑论互为镜像——人类常常不是因为确定才活下去，而是因为敬畏未知而悬置极端。',
      },
      {
        id: 'ham-3',
        marker: 'III.1 · 83–88',
        heading: '过度的意识：思虑苍白了决断的血色',
        chinese:
          '正是如此，良知与自我意识把我们全都变成了懦夫；原本决断那健康红润的肤色，被反复思虑披上了一层惨白的病容；原本宏大峻伟的事业，也因这般犹疑而偏离轨道，再也配不上“行动”之名。',
        original: 'Thus conscience does make cowards of us all; And thus the native hue of resolution is sicklied o’er with the pale cast of thought.',
        originalLang: '英语',
        keySentence: '原本决断那健康红润的肤色，被反复思虑披上了一层惨白的病容。',
        logicBreakdown: {
          premise: '高度发达的内省意识会不断拆解每一个行动方案背后的假设与风险。',
          inference: '若缺乏止损机制与存在决断，无限分析会演变为“分析瘫痪”。',
          conclusion: '思考必须与勇气共生——过度内省若不落地为责任行动，反而会沦为逃避世界的借口。',
        },
        keyWords: [
          {
            word: '良知 / 自我意识',
            original: 'conscience',
            nuance: '伊丽莎白时期英语中兼具“道德良知”与“过度清醒的反思意识”双重含义。',
          },
        ],
        hiddenTarget: '早于尼采、萨特三百年便精准诊断出“现代知识分子行动力枯竭”的精神病症。',
        microCheck: {
          question: '哈姆雷特说“思虑让决断染上苍白病容”，是在劝人彻底别思考吗？',
          options: [
            {
              label: '不是，而是痛苦地揭示“缺乏决断支撑的无限内省会让人失去行动力”',
              isCorrect: true,
              explanation: '全剧始终展现他在清醒思虑与现实责任之间的剧烈撕扯，最终逼迫观众思索思与行的平衡。',
            },
            {
              label: '是的，全剧最赞美的是冲动行事的莽夫',
              isCorrect: false,
              explanation: '莎士比亚恰恰借他复杂的内心戏宣告了肤浅武力时代的终结。',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'res-origin-of-species',
    title: '物种起源尾声：纠缠的河岸与目的论退场',
    workTitle: '《物种起源》第十四章尾声',
    originalWorkTitle: 'On the Origin of Species, Ch. XIV (1859)',
    philosopherId: 'hume',
    authorName: '查尔斯·达尔文',
    eraId: 'nineteenth-century',
    period: '1859 年',
    difficulty: '入门',
    estimatedMinutes: 12,
    originalLang: '英语',
    copyrightMode: 'public-domain',
    category: 'resonance',
    resonanceDomain: 'science',
    sourceEchoKey: 'science::达尔文《物种起源》',
    relatedDecoderId: 'five-scientific-revolutions',
    intro:
      '科学史上最具哲学颠覆力的文学收尾之一。达尔文仅凭一片爬满草木与昆虫的“纠缠河岸”，就将延续两千年的亚里士多德目的论与神创设计论改写为宏伟的自然演化史诗，同时保留了对生命繁茂的深邃惊叹。',
    readingTips: '读时对比你熟悉的目的论直觉：一只鸟的翅膀或人的眼睛，是否一定需要一位像钟表匠一样预先画图的设计师？',
    philosophyAnchor: {
      thinkerId: 'hume',
      thinkerName: '大卫·休谟',
      work: '《自然宗教对话录》第五 & 八部',
      quote: '宇宙秩序未必来自人类工匠式的精密蓝图；也许在漫长尝试中，唯有恰巧稳固的结构得以延续至今。',
      bridgeNote: '休谟早在 1779 年就用逻辑动摇了“钟表匠设计论证”，八十年后达尔文用自然选择为这个哲学猜想补上了惊天动地的实证机制。',
    },
    passages: [
      {
        id: 'dar-1',
        marker: 'Ch. XIV · 1859',
        heading: '纠缠的河岸：无须蓝图却极度有序的复杂度',
        chinese:
          '试着凝视一片杂草丛生的河岸吧：那里覆盖着无数形态各异的植物，鸣禽在灌木间歌唱，各色昆虫纷飞穿梭，蠕虫在湿润泥土中潜行；试想这些构造精妙、彼此迥异又以如此复杂的方式相互依存的生命，竟全都由我们身边一直运行着的自然法则孕育而出。',
        original: 'It is interesting to contemplate an entangled bank, clothed with many plants of many kinds… produced by laws acting around us.',
        originalLang: '英语',
        keySentence: '竟全都由我们身边一直运行着的自然法则孕育而出。',
        logicBreakdown: {
          premise: '自然界充斥着高度精巧且彼此协作的生态结构。',
          inference: '若日常持续运行的简单法则（遗传、变异、竞争与选择）在漫长时间里累积，同样能塑造惊人复杂度。',
          conclusion: '“精巧秩序”并不必然证明事先存在固定蓝图，无目的机制也可涌现出高度适应性。',
        },
        keyWords: [
          {
            word: '纠缠的河岸',
            original: 'entangled bank',
            nuance: '以充满生机的生态网意象取代冷硬机械钟表，宣告生态整体观与演化时间观的诞生。',
          },
        ],
        hiddenTarget: '温和而彻底地瓦解威廉·佩利“地上拾表必有钟表匠”的经典目的论论证。',
      },
      {
        id: 'dar-2',
        marker: 'Ch. XIV · 法则',
        heading: '自然的残酷与丰饶：打破物种永恒不变的理念',
        chinese:
          '于是，从自然界的生存战争中，从饥荒与死亡之中，竟直接诞生出我们所能构想的最崇高之物——高等动物的繁衍演化。在这样的生命观里，蕴含着一种无与伦比的壮美：当初只被吹入寥寥数种乃至一种源初形态的生命，却在行星循着万有引力定律周而复始运转之际，从如此微小的开端演化出无穷无尽、至美至奇的万千形态。',
        original: 'There is grandeur in this view of life… from so simple a beginning endless forms most beautiful and most wonderful have been, and are being, evolved.',
        originalLang: '英语',
        keySentence: '从如此微小的开端演化出无穷无尽、至美至奇的万千形态。',
        logicBreakdown: {
          premise: '传统形而上学往往认为“完美永恒者先在，变化堕落者在后”（如柏拉图[[eidos|理念]]）。',
          inference: '演化论颠倒了箭头：最丰富的智慧与美感，是从简单微小的开端在时间里逐步长出来的。',
          conclusion: '去掉永恒固定设计并不意味着剥夺世界之美，反而赋予生命历史前所未有的开放壮美。',
        },
        keyWords: [
          {
            word: '生命之壮美',
            original: 'grandeur in this view of life',
            nuance: '回应“科学会杀死诗意与敬畏”的忧虑，展示去神秘化之后依然存在更深邃的宇宙惊叹。',
          },
        ],
        hiddenTarget: '从柏拉图主义“本质先于变化”转向现代演化视角下的“过程与生成”。',
        microCheck: {
          question: '达尔文“纠缠的河岸”给西方哲学带来的最大范式冲击是什么？',
          options: [
            {
              label: '证明复杂精妙的生命秩序无需事先设计的固定蓝图也能在时间中涌现',
              isCorrect: true,
              explanation: '这动摇了延续两千年的目的论与“本质永恒不变”假设，深刻重塑了伦理学、认识论与心智哲学。',
            },
            {
              label: '证明人类只要互相吞并就不需要任何道德规则',
              isCorrect: false,
              explanation: '那是后来“社会达尔文主义”对生物学的粗暴误用——恰恰触犯了休谟“不能从实然直接推出应然”的警诫。',
            },
          ],
        },
      },
      {
        id: 'dar-3',
        marker: '延伸 · 哲学边界',
        heading: '警惕“自然主义谬误”：演化说明来源，不替道德拍板',
        chinese:
          '读懂达尔文结尾的哲学家（如休谟的后继者与当代伦理学家）特别提醒：理解我们“如何演化而来”并不自动规定我们“应当如何生活”。自然选择造就了竞争，也造就了同情、合作与抚育；把弱肉强食包装成“科学规律”，正是混淆事实（is）与价值（ought）的危险滑坡。',
        original: '“From ‘is’ alone, no ‘ought’ follows.”（休谟法则提示）',
        originalLang: '英语 / 精析',
        keySentence: '理解我们“如何演化而来”并不自动规定我们“应当如何生活”。',
        logicBreakdown: {
          premise: '科学擅长揭示现象生成的客观因果机制。',
          inference: '但价值规范（正义、仁慈、平等）需要独立的伦理辩护，无法直接从残酷筛选中抄答案。',
          conclusion: '科学革命破除旧神话后，反而把“亲自书写道德准则”的沉重责任更清醒地交回人类手中。',
        },
        keyWords: [
          {
            word: '休谟法则',
            original: 'is–ought gap',
            nuance: '提醒人们警惕把“自然界常见”偷换为“人类社会应该模仿”。',
          },
        ],
        hiddenTarget: '直接划清达尔文科学发现与粗暴“社会达尔文主义”的哲学防火墙。',
      },
    ],
  },
  {
    id: 'res-grand-inquisitor',
    title: '宗教大法官：人类真的想要沉重的自由吗？',
    workTitle: '《卡拉马佐夫兄弟》第五卷第五章',
    originalWorkTitle: 'The Grand Inquisitor, The Brothers Karamazov (1880)',
    philosopherId: 'nietzsche',
    authorName: '陀思妥耶夫斯基',
    eraId: 'nineteenth-century',
    period: '1880 年',
    difficulty: '硬核',
    estimatedMinutes: 16,
    originalLang: '俄语',
    copyrightMode: 'public-domain',
    category: 'resonance',
    resonanceDomain: 'literature',
    sourceEchoKey: 'literature::陀思妥耶夫斯基《罪与罚》《卡拉马佐夫兄弟》',
    relatedExperimentId: 'experience-machine',
    intro:
      '文学史上最锋利、也最令所有自由主义者与存在主义者坐立不安的一段独白。塞维利亚的老主教宣称：你给了人类自由，却把他们推入无法承受的良心焦虑；而我们收回自由、赐予面包与安宁，才是真正怜悯人类。',
    readingTips: '读时试着把自己代入今天被算法推荐、标准答案和“帮我决定”包裹的现代生活——大法官的诱惑离我们比想象中近得多。',
    philosophyAnchor: {
      thinkerId: 'sartre',
      thinkerName: '让-保罗·萨特',
      work: '《存在主义是一种人道主义》',
      quote: '人被判定为自由。因为一旦被抛入世界，他就必须为自己所做的一切负起全部责任。',
      bridgeNote: '宗教大法官揭示了人类逃避自由焦虑的心理诱惑；萨特则将这种不敢承担的逃避命名为“[[bad-faith|自欺]]”，坚持自由与尊严密不可分。',
    },
    passages: [
      {
        id: 'inq-1',
        marker: 'Book V · Ch. 5',
        heading: '自由的重负：比饥饿更折磨人的是独自抉择',
        chinese:
          '老主教凝视着沉默的囚徒低声说：“你想要的，是人类出于自由之爱追随你，而不是被奇迹征服。你高估了他们！殊不知对于脆弱的凡人而言，没有什么比自由更令他们心碎且沉重——世上再没有比这更迫切、更折磨人的烦恼：一旦成了自由人，就必须匆忙寻找一个可以安心俯首膜拜、并把这副自由重担亲手交托出去的对象。”',
        original: 'Нет у человека заботы мучительнее, как найти того, кому бы передать поскорее тот дар свободы…',
        originalLang: '俄语',
        keySentence: '没有什么比自由更令他们心碎且沉重。',
        logicBreakdown: {
          premise: '真正的自由意味着没有现成权威替你裁决善恶、承担失败的悔恨。',
          inference: '为了摆脱这种撕心裂肺的良心不安，绝大多数人宁愿拿自由去换取确定感与被安排好的幸福。',
          conclusion: '极权与家长式包办的根基，往往不止于暴力镇压，更源于人们对逃避责任的内在渴求。',
        },
        keyWords: [
          {
            word: '自由之重',
            original: 'дар свободы（自由的馈赠/重负）',
            nuance: '俄语原词同时携带“礼赠”与“重负”的反讽，精准预演弗洛姆《逃避自由》与萨特焦虑。',
          },
        ],
        hiddenTarget: '冷酷检验启蒙运动“只要推翻暴君、人人自然会拥抱理性自由”的乐观信念。',
        microCheck: {
          question: '宗教大法官认为什么力量比纯暴力更能让人们乖乖放弃自由？',
          options: [
            {
              label: '提供确定的“标准答案、物质保障与安心感”，帮人卸下自己做决定的焦虑',
              isCorrect: true,
              explanation: '大法官以“奇迹、神秘与权威”替代自由抉择，深刻预言了当代算法保姆与温顺舒适的诱惑。',
            },
            {
              label: '把所有人关进没有食物的黑屋子',
              isCorrect: false,
              explanation: '大法官明确强调要先赐予“地上的面包”，用温顺安稳换取灵魂顺从。',
            },
          ],
        },
      },
      {
        id: 'inq-2',
        marker: '三大诱惑',
        heading: '奇迹、神秘与权威：温柔控制的三角公式',
        chinese:
          '“我们纠正了你的事业，并将它建立在奇迹、神秘与权威之上。人们高兴极了，因为他们又像羊群一样被人温柔领着走，胸口那可怕的自由礼物终于被拿走了！他们会在我们给予的幸福中像孩子一样快乐，而所有违逆与罪责，统统由我们替他们承担。”',
        original: 'Мы исправили подвиг твой и основали его на чуде, тайне и авторитете.',
        originalLang: '俄语',
        keySentence: '我们纠正了你的事业，并将它建立在奇迹、神秘与权威之上。',
        logicBreakdown: {
          premise: '如果一个人连“什么是对错”都可以交给权威代办，就会瞬间收获巨大的心理轻松。',
          inference: '统治者只需垄断“面包+奇迹+神秘解释”，就能在几乎无须流血的情况下赢得心甘情愿的服从。',
          conclusion: '“为你好”的温柔包办，往往是比粗暴锁链更难察觉、更难挣脱的精神奴役。',
        },
        keyWords: [
          {
            word: '面包与良心',
            original: 'хлеб земной',
            nuance: '直指物质安全与精神自主之间最残酷的交换困境——今天则化身“免费便利与数据隐私/注意力的交换”。',
          },
        ],
        hiddenTarget: '直接对照诺齐克“体验机”与赫胥黎《美丽新世界》：如果被温柔圈养真的更舒服，我们还愿意醒来吗？',
      },
      {
        id: 'inq-3',
        marker: '沉默的一吻',
        heading: '不辩论的回应：尊严无法用功利算计买断',
        chinese:
          '老主教说尽了人间最犀利、最无懈可击的功利算计，停下来等待囚徒反驳或宣判。然而囚徒自始至终一言未发，只是静静走近，在九十岁老人干枯无血色的双唇上轻轻印下一吻。老主教浑身震颤，转身打开牢门说：“走吧，不要再来了——永远不要再来。”',
        original: 'Старик вздрагивает… Он идет к двери, отворяет ее и говорит ему: “Ступай и не приходи более…”',
        originalLang: '俄语',
        keySentence: '囚徒自始至终一言未发，只是静静走近，在老人双唇上轻轻印下一吻。',
        logicBreakdown: {
          premise: '若只比拼冷峻的效率和幸福总量计算，大法官的论证几乎滴水不漏。',
          inference: '但真正的慈爱与尊重，从不靠“把人降格为无须选择的孩子”来换取快乐。',
          conclusion: '人的尊严是一种无法折算进面包与舒适度的内在价值——沉默的一吻，守住了自由本身不灭的微光。',
        },
        keyWords: [
          {
            word: '拒绝功利化约',
            original: '尊严 vs 舒适',
            nuance: '正如康德[[categorical-imperative|绝对命令]]所守护的：人本身永远是目的，而不能只当作幸福安抚的容器。',
          },
        ],
        hiddenTarget: '把全章升华成一场未完的开放审判——留给每一位读者在自己的人生里亲手投票。',
      },
    ],
  },
  {
    id: 'res-prince-machiavelli',
    title: '君主论：政治现实主义、德性与命运',
    workTitle: '《君主论》第 15、18、25 章选读',
    originalWorkTitle: 'Il Principe (1513)',
    philosopherId: 'hobbes',
    authorName: '尼科洛·马基雅维利',
    eraId: 'early-modern',
    period: '1513 年',
    difficulty: '进阶',
    estimatedMinutes: 14,
    originalLang: '意大利语',
    copyrightMode: 'public-domain',
    category: 'resonance',
    resonanceDomain: 'politics',
    sourceEchoKey: 'politics::马基雅维利《君主论》与主权国家诞生',
    relatedDecoderId: 'pol-econ-justice',
    intro:
      '现代政治哲学的冷峻破晓。马基雅维利撕碎中世纪“君主应如圣徒”的道德童话，首次把政治视作独立于私德的权力与秩序技艺——迫使后世从霍布斯到罗尔斯正面回应“人性的真实与制度防恶”。',
    readingTips: '留意他口中的 virtù 并非温和善良的“美德”，而是驾驭混乱危机、对抗无常命运（fortuna）的果敢政治能力。',
    philosophyAnchor: {
      thinkerId: 'hobbes',
      thinkerName: '托马斯·霍布斯',
      work: '《利维坦》第十三 & 十七章',
      quote: '没有利剑守护的契约不过是一纸空文，根本无力保卫任何人免遭恐惧。',
      bridgeNote: '马基雅维利看穿了政治秩序不能仅靠祈愿道德；一百多年后霍布斯把这种现实主义冷静进一步系统化为现代国家主权理论。',
    },
    passages: [
      {
        id: 'pri-1',
        marker: 'Ch. XV',
        heading: '直面“实际如何”：告别只存在于书中的理想国',
        chinese:
          '我的意图在于写出对理解此事者真正有用的东西，因此我觉得遵循事物的“实际真相”而非关于它的幻想更为恰当。许多人曾凭空设想出历史上从未见过的共和国与君主国；然而“人们实际如何生活”与“人们应当如何生活”之间相距如此遥远，若谁抛弃眼前的事实去追求应然，只会加速自己的毁灭。',
        original: '…andare drieto alla verità effettuale della cosa, che alla imaginazione di essa.',
        originalLang: '意大利语',
        keySentence: '遵循事物的“实际真相”而非关于它的幻想更为恰当。',
        logicBreakdown: {
          premise: '古典政治哲学常把最高政治目标锚定在理想化的人性美德之上。',
          inference: '若在充满欺诈与野心的真实世界里单方面奉行圣人准则，反而会让共同体倾覆。',
          conclusion: '政治判断必须率先立足于冷峻的现实真相（verità effettuale），而非空洞的道德自恋。',
        },
        keyWords: [
          {
            word: '实际真相',
            original: 'verità effettuale',
            nuance: '标志政治学与伦理学的近代分家，比“实然/应然”之分早了两百余年。',
          },
        ],
        hiddenTarget: '直接对峙柏拉图《理想国》与中世纪“君王镜鉴”类道德劝诫书。',
        microCheck: {
          question: '马基雅维利强调“实际真相”，意在说明什么？',
          options: [
            {
              label: '政治理论不能脱离人性弱点与真实权力约束，否则会酿成灾难',
              isCorrect: true,
              explanation: '他并非纯粹嗜恶，而是警惕天真的道德表演在乱世中摧毁公共秩序。',
            },
            {
              label: '只要喜欢，任何人都应该在日常生活中诈骗亲友',
              isCorrect: false,
              explanation: '马基雅维利讨论的是城邦存亡与公共秩序边界，而非私人生活纵欲。',
            },
          ],
        },
      },
      {
        id: 'pri-2',
        marker: 'Ch. XVIII',
        heading: '狮与狐的隐喻：法律之外的秩序博弈',
        chinese:
          '有两种斗争方式：一种诉诸法律，另一种诉诸武力。前者属于人类，后者属于野兽；但既然前者常常不足以济事，君主就必须懂得如何同时扮演狮子与狐狸——因为狮子无法防备陷阱，而狐狸无法抵御豺狼。因此，必须成为狐狸以识破陷阱，并成为狮子以震慑豺狼。',
        original: 'Bisogna adunque essere golpe a conoscere e’ lacci, e lione a sbigottire e’ lupi.',
        originalLang: '意大利语',
        keySentence: '必须成为狐狸以识破陷阱，并成为狮子以震慑豺狼。',
        logicBreakdown: {
          premise: '纯粹依赖道义规则难以制伏不守规则的野心家与外部侵略。',
          inference: '守护秩序需要兼备威慑力量（狮）与敏锐审势（狐）。',
          conclusion: '政治责任要求领导者在理想规则失效的边缘具备清醒的战略现实感。',
        },
        keyWords: [
          {
            word: '政治能力 / 德性',
            original: 'virtù',
            nuance: '词根源自拉丁语“男子气概/力量”，指面对危机时的胆魄、判断力与韧性，而非温顺顺从。',
          },
        ],
        hiddenTarget: '撕开了传统伦理把“诚实无谋”等同于“政治合格”的虚伪幻象。',
      },
      {
        id: 'pri-3',
        marker: 'Ch. XXV',
        heading: '命运如洪流：筑堤与审时度势',
        chinese:
          '命运（Fortuna）就像一条暴虐的河流：一旦泛滥，就会淹没平原、连根拔起树木与房屋；但人在风平浪静之时，并非不能预先修筑堤坝与沟渠，让洪水来年即便来临也不致彻底失控。因此我判断：命运主宰我们行动的一半，而将另一半——或略少于一半——交给我们自己的能力去引导。',
        original: '…la fortuna sia arbitra della metà delle azioni nostre, ma che ancora lei ne lasci governare l’altra metà…',
        originalLang: '意大利语',
        keySentence: '命运主宰我们行动的一半，而将另一半交给我们自己的能力去引导。',
        logicBreakdown: {
          premise: '历史上充满了不可预测的偶然危机与时代浪潮。',
          inference: '既不能傲慢幻想完全掌控未来，也不能消极宿命地放弃事先准备。',
          conclusion: '真正成熟的主体能动性，在于平日筑堤防患、危机来临时果断应变。',
        },
        keyWords: [
          {
            word: '命运女神',
            original: 'Fortuna',
            nuance: '既代表冷酷无常的外部机遇与危机，也映照人类在偶然性面前的有限自由。',
          },
        ],
        hiddenTarget: '反击中世纪将一切成败归结为天意注定的消极宿命论，宣告文艺复兴“人能塑造命运”的觉醒。',
      },
    ],
  },
  {
    id: 'res-wealth-of-nations',
    title: '道德情操与国富论：同情、分工与看不见的手',
    workTitle: '《道德情操论》×《国富论》对读',
    originalWorkTitle: 'Theory of Moral Sentiments (1759) & Wealth of Nations (1776)',
    philosopherId: 'hume',
    authorName: '亚当·斯密',
    eraId: 'enlightenment-idealism',
    period: '1759 / 1776 年',
    difficulty: '入门',
    estimatedMinutes: 14,
    originalLang: '英语',
    copyrightMode: 'public-domain',
    category: 'resonance',
    resonanceDomain: 'economy',
    sourceEchoKey: 'economy::亚当·斯密《道德情操论》与《国富论》',
    relatedDecoderId: 'pol-econ-justice',
    intro:
      '西方思想史最常被断章取义的一对经典。把亚当·斯密只读成“自私万岁”是巨大误解：他首先是道德哲学教授，把市场分工的“看不见的手”建立在人类天生的“同情共感”与“公正旁观者”地基之上。',
    readingTips: '对照着读第 1 段（同情）与第 2 段（自利交换），体会“市场机制需要信任与公平护栏，而非鼓励冷血”的深意。',
    philosophyAnchor: {
      thinkerId: 'hume',
      thinkerName: '大卫·休谟',
      work: '《人性论》第三卷',
      quote: '理性应当并且只能是情感的奴隶；同情之心让我们能够分享他人的喜乐与痛楚。',
      bridgeNote: '休谟是斯密最亲密的思想挚友；斯密把休谟的“同情伦理”推进为“公正旁观者”，又将商业交换的互利机制写进现代经济学开山之作。',
    },
    passages: [
      {
        id: 'smi-1',
        marker: '道德情操论 I.1',
        heading: '无论人看起来多自私，天性中仍有同情共感',
        chinese:
          '无论人们认为人是如何自私，在他的天性中显然仍存在某些原则，使他关心他人的命运，并把他们的幸福视为自己所必需，尽管他从中除了看到他人快乐之外一无所得。怜悯与同情，就是这类情感最显著的例证——它并不局限于少数贤人，即便最粗鲁的恶棍也不会彻底丧失。',
        original: 'How selfish soever man may be supposed, there are evidently some principles in his nature, which interest him in the fortune of others…',
        originalLang: '英语',
        keySentence: '在他的天性中显然仍存在某些原则，使他关心他人的命运。',
        logicBreakdown: {
          premise: '极端自私假设无法解释人类日常的怜悯、公愤与诚实守信。',
          inference: '我们通过想象置身对方处境（同情共感），在内心养出一位衡量是非的“公正旁观者”。',
          conclusion: '良知与公共道德是正常社会与长期市场信任得以运转的隐形地基。',
        },
        keyWords: [
          {
            word: '同情 / 共感',
            original: 'sympathy',
            nuance: '斯密笔下指“换位想象他者处境的情感共鸣机制”，远不止居高临下的施舍怜悯。',
          },
        ],
        hiddenTarget: '直接反击霍布斯与曼德维尔“人类纯粹只受赤裸私利与恐惧驱动”的狭隘人性观。',
      },
      {
        id: 'smi-2',
        marker: '国富论 I.2',
        heading: '屠夫、酿酒师与烘焙师：陌生人如何大规模协作',
        chinese:
          '我们每天得以享用晚餐，并非出于屠夫、酿酒师或烘焙师的仁慈，而是因为他们顾及自身的利益。我们诉诸的不是他们的人道之心，而是他们的自爱；我们从不向他们倾诉自己的急需，而是向他们说明这样做对他们自己有什么好处。',
        original: 'It is not from the benevolence of the butcher, the brewer, or the baker, that we expect our dinner, but from their regard to their own interest.',
        originalLang: '英语',
        keySentence: '我们每天得以享用晚餐，并非出于屠夫、酿酒师或烘焙师的仁慈。',
        logicBreakdown: {
          premise: '熟人小社区可以靠亲情与仁慈分配食物，但百万人的现代大城市做不到。',
          inference: '自愿交易与精细分工让无数素不相识的人在无需彼此相爱的情况下高效协作。',
          conclusion: '规则健全的市场交换是拓展大规模合作、摆脱匮乏的强大文明引擎。',
        },
        keyWords: [
          {
            word: '自爱 / 审慎利益',
            original: 'self-love / regard to own interest',
            nuance: '不同于损人利己的贪婪（selfishness），而是受公平规则与名誉约束的理性照顾自身。',
          },
        ],
        hiddenTarget: '回应重商主义特权垄断：唯有平等自由的交易而非皇家特许权才能普遍增进国民富裕。',
        microCheck: {
          question: '把《道德情操论》与《国富论》合读，最关键的防误读结论是？',
          options: [
            {
              label: '市场互利机制必须建立在正义规则、信任与“公正旁观者”的道德底线之上',
              isCorrect: true,
              explanation: '斯密从未主张弱肉强食的丛林资本主义；他强烈反对特权垄断与欺诈剥削。',
            },
            {
              label: '斯密晚年彻底否定了同情心，认为撒谎骗人越狠越好',
              isCorrect: false,
              explanation: '恰恰相反，斯密在《国富论》出版后依然多次亲自修订《道德情操论》直至临终。',
            },
          ],
        },
      },
      {
        id: 'smi-3',
        marker: '国富论 IV.2',
        heading: '看不见的手与分工的阴暗面警示',
        chinese:
          '斯密一方面指出，个人在平等法治下追求自身合理收益时，往往像被一只“看不见的手”引导去促进原本并非他本意的公共繁荣；然而他紧接着在卷五同样清醒地警示：极度细碎的流水线分工可能让工人一辈子只重复一两道简单动作，若无公共教育补位，心智将变得麻木迟钝——这恰恰呼应了后来马克思[[alienation|异化]]批判的源头。',
        original: '…he is in this, as in many other cases, led by an invisible hand to promote an end which was no part of his intention.',
        originalLang: '英语',
        keySentence: '极度细碎的流水线分工可能让工人心智变得麻木迟钝。',
        logicBreakdown: {
          premise: '自发协调的市场价格能汇聚无数分散者的信息与需求，效率远胜僵化命令。',
          inference: '但市场本身不会自动解决极度分工导致的教育匮乏、垄断寻租与人的片面化。',
          conclusion: '自由市场与公正制度、公共教育之间不是非此即彼，而是必须彼此制衡。',
        },
        keyWords: [
          {
            word: '看不见的手',
            original: 'invisible hand',
            nuance: '斯密全集里其实仅出现过三次，更多形容“分散理性互动产生的非预期秩序”，而非万能神话。',
          },
        ],
        hiddenTarget: '同时击穿两种极端教条：既批判盲目计划垄断，也警惕把市场神化为无需伦理与法治的万能神祇。',
      },
    ],
  },
];

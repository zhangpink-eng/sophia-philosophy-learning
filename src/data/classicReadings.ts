import type { ClassicReading } from '../types/philosophy';
import { RESONANCE_READINGS } from './resonanceReadings';

export { RESONANCE_READINGS };

export const PHILOSOPHY_READINGS: ClassicReading[] = [
  {
    id: 'plato-cave',
    title: '洞穴寓言：感官阴影与灵魂转向',
    workTitle: '《理想国》卷七',
    originalWorkTitle: 'Republic, Book VII (514a–517c)',
    philosopherId: 'plato',
    authorName: '柏拉图',
    eraId: 'ancient-greek',
    period: '约前 375 年',
    difficulty: '入门',
    estimatedMinutes: 15,
    originalLang: '古希腊语',
    copyrightMode: 'public-domain',
    intro:
      '西方哲学史最著名的思想寓言。柏拉图用一座地下洞穴把认识论、教育观与政治责任编织进同一幅震撼画面：我们习惯称为“现实”的一切，究竟是不是石壁上的摇曳影子？',
    readingTips: '重点盯住每一段里的“视线转移”与“身体疼痛”——柏拉图认为真正的启蒙从不是舒服地记笔记，而是一场连根拔起的灵魂转向。',
    relatedExperimentId: 'cave-prisoner',
    relatedDecoderId: 'matrix-epistemology',
    passages: [
      {
        id: 'cave-1',
        marker: '514a–515b',
        heading: '地下洞穴与锁链中的囚徒',
        chinese:
          '请想象这样一个地下洞穴：它敞开的入口通向光明，人们自幼就住在里面，脖颈和双腿被锁链缚住，只能死死盯着正前方的洞壁，连回头张望都办不到。他们身后高处燃着一团火光；火光与囚徒之间有一道矮墙，木偶戏班在墙后高举各式器物与人畜塑像来回走动。对于这些从未见过别的画面的囚徒而言，投在石壁上的影子便是他们深信不疑的唯一真实。',
        original:
          'Ἰδὲ γὰρ ἀνθρώπους οἷον ἐν καταγείῳ οἰκήσει σπηλαιώδει… τοὺς τοιούτους οὐκ ἄλλο τι νομίζειν τὸ ἀληθὲς ἢ τὰς τῶν σκευαστῶν σκιάς.',
        originalLang: '古希腊语',
        keySentence: '投在石壁上的影子便是他们深信不疑的唯一真实。',
        logicBreakdown: {
          premise: '囚徒自幼被身体与视角双重限制，毕生仅接收石壁投影与回声。',
          inference: '若缺乏更高参照物，人会把习以为常的二手经验默认等同于实在本身。',
          conclusion: '日常感官世界很可能只是受限于视野的“影子集合”，而非终极真理。',
        },
        keyWords: [
          {
            word: '影子',
            original: 'σκιάς (skias)',
            nuance: '不仅指光学投影，更隐喻二手成见、社会标签与未经审查的感官表象。',
          },
          {
            word: '唯一真实',
            original: 'τὸ ἀληθές (to alēthes)',
            nuance: '希腊语原意是“去蔽 / 未被遮盖”，暗示真相必须掀开遮蔽才能显现。',
          },
        ],
        hiddenTarget: '暗批雅典智者派与沉迷流言、剧院表演及民主情绪的大众——他们误把“显得像真的”当成“本来是真的”。',
        microCheck: {
          question: '柏拉图让囚徒“自幼被缚”，在论证上起什么关键作用？',
          options: [
            {
              label: '强调人类最顽固的偏见往往来自早期习得、从未怀疑过的环境默认值',
              isCorrect: true,
              explanation: '正是因为从小没见过光，囚徒才不会觉得自己受限，甚至会本能捍卫锁链里的“常识”。',
            },
            {
              label: '说明只要监狱管理员更仁慈，影子就会变成真实物体',
              isCorrect: false,
              explanation: '影子是本体论层级更低的映象，换谁举木偶都不会改变它并非真太阳的事实。',
            },
          ],
        },
      },
      {
        id: 'cave-2',
        marker: '515c–516a',
        heading: '松绑的剧痛与“被迫转向”',
        chinese:
          '假若有人突然解开一位囚徒的锁链，强迫他猛然起身、转过脖颈，迈步朝火光走去——每一步都会令他双目刺痛、眩晕发慌，根本看不清那些先前只见影子的真器物。如果有人此时告诉他：“你过去看的全是幻影，此刻离真实更近了”，他多半会固执地相信，原先石壁上的影子反而更清晰、更真实；甚至想立刻转身逃回熟悉的黑暗里。',
        original:
          'καὶ ἀλγοῖ τε καὶ διὰ τὰς μαρμαρυγὰς ἀδυνατοῖ καθορᾶν ἐκεῖνα ὧν τότε τὰς σκιὰς ἑώρα…',
        originalLang: '古希腊语',
        keySentence: '他多半会固执地相信，原先石壁上的影子反而更清晰、更真实。',
        logicBreakdown: {
          premise: '长期习惯暗处的双眼骤然直面强光，会产生生理与认知上的剧痛不适。',
          inference: '人们评价真伪时常把“熟悉感 / 清晰度”误当成“真实性”。',
          conclusion: '真正的教育（Paideia）并非轻松灌输，而是一场伴随着阵痛与抵触的[[dialectic|灵魂转向]]。',
        },
        keyWords: [
          {
            word: '强迫转向',
            original: 'ἀναγκάζοιτο ἀνίστασθαι',
            nuance: '柏拉图刻意使用带强制意味的动词，表明打破认知舒适区极少靠自然发生。',
          },
          {
            word: '眩晕刺痛',
            original: 'μαρμαρυγάς',
            nuance: '描述由暗入明时的短暂失明，象征刚接触深奥概念或反直觉真相时的挫败感。',
          },
        ],
        hiddenTarget: '反击当时流行于雅典的“轻松速成教育观”——以为教师能像把视力塞进盲眼那样无痛塞进知识。',
        microCheck: {
          question: '为什么刚被松绑的囚徒宁愿相信旧影子更真实？',
          options: [
            {
              label: '因为旧影子与他多年经验无缝衔接，而新光线令他的旧框架暂时失效',
              isCorrect: true,
              explanation: '这正是认知失调的生动写照——人在真相刺眼时会本能退回熟悉的舒适叙述。',
            },
            {
              label: '因为洞穴里的火光根本不发光',
              isCorrect: false,
              explanation: '火光比影子更接近真实源头，问题出在囚徒双眼尚未适应层级更高的光明。',
            },
          ],
        },
      },
      {
        id: 'cave-3',
        marker: '516a–516c',
        heading: '渐进适应与凝视太阳本身',
        chinese:
          '要是再有人把他沿崎岖陡坡一路拖拽到洞外阳光下，他最初恐怕连任何一件真物都望不见。他必须先看阴影，再看水中倒映的人和物，继而看实物体本身，再趁夜色仰望星辰与月亮；直到最后，他才终于有能力直视太阳——不是水中的虚影，而是太阳在自身本位上的光明，并悟出正是它主宰着四季更替与万物的生长秩序。',
        original:
          'τελευταῖον δὴ οἶμαι τὸν ἥλιον, οὐκ ἐν ὕδασιν οὐδ’ ἐν ἀλλοτρίᾳ ἕδρᾳ φαντάσματα αὐτοῦ, ἀλλ’ αὐτὸν καθ’ αὑτὸν…',
        originalLang: '古希腊语',
        keySentence: '正是它主宰着四季更替与万物的生长秩序。',
        logicBreakdown: {
          premise: '从影子 → 倒影 → 实物 → 星月 → 太阳，认识必须循序渐进地攀升。',
          inference: '太阳不仅是众多发光物之一，更是使一切事物得以被看见、得以存在的总源头。',
          conclusion: '“善的[[eidos|理念]]”处于最高本体论层级，赋予真理以可知性与价值秩序。',
        },
        keyWords: [
          {
            word: '太阳',
            original: 'ἥλιος (hēlios)',
            nuance: '柏拉图用来比拟“至善之相”（Idea of the Good），既是认知之光也是存在之源。',
          },
          {
            word: '在自身本位',
            original: 'αὐτὸν καθ’ αὑτόν',
            nuance: '意为“就其本身而言”，即不再依赖外在媒介或角度的永恒自足真实。',
          },
        ],
        hiddenTarget: '回应相对主义口号“人是万物的尺度”：真理并非各说各话的投票共识，而拥有独立于人喜好的最高光源。',
      },
      {
        id: 'cave-4',
        marker: '516e–517c',
        heading: '重返洞穴与哲人的公共困境',
        chinese:
          '试想，如果这位见过太阳的人重新走回地下旧居，双目一时难适应昏暗，又得与从未解开锁链的囚徒比拼“谁猜影子最准”——众人岂不会放声嘲笑他去了一趟高处反倒把眼睛看瞎了？甚至如果他执意解救他们、领他们往上走，只要逮到机会，那些囚徒难道不会联手杀了他吗？',
        original:
          'οὐ γέλωτ’ ἂν παράσχοι, καὶ λέγοιτο ἂν περὶ αὐτοῦ ὡς ἀναβὰς ἄνω διεφθαρμένος ἥκει τὰ ὄμματα…',
        originalLang: '古希腊语',
        keySentence: '只要逮到机会，那些囚徒难道不会联手杀了他吗？',
        logicBreakdown: {
          premise: '觉醒者回到黑暗环境后短期内笨拙不适，反而失去对世俗表象游戏的熟练度。',
          inference: '拒绝反省的大众会把挑战自身安逸的清醒者视作威胁与异端。',
          conclusion: '这既解释了苏格拉底之死的历史悲剧，也确立了真正哲人“不能独享阳光、须返身照亮城邦”的责任。',
        },
        keyWords: [
          {
            word: '把眼睛看瞎',
            original: 'διεφθαρμένος τὰ ὄμματα',
            nuance: '充满反讽：世俗人眼里的“迂腐笨拙”，有时恰恰因为灵魂曾望见过更高维度。',
          },
        ],
        hiddenTarget: '直接指向公元前 399 年雅典公民陪审团处死苏格拉底的政治创伤，并回应“知识分子可否只顾独善其身”的质疑。',
        microCheck: {
          question: '读完这四段，柏拉图在洞穴结局里揭示了什么政治悖论？',
          options: [
            {
              label: '最清楚光明本质的人重返尘世时，反而最容易显得不合时宜甚至遭遇敌意',
              isCorrect: true,
              explanation: '这正是《理想国》为何提出“哲学王必须肩负治理重担”——若清醒者躲避政治，城邦就只能由追逐影子的人统治。',
            },
            {
              label: '一旦走出洞穴，就再也没有必要关心洞里的普通人了',
              isCorrect: false,
              explanation: '恰好相反，柏拉图在紧接的 519d 明确要求被教育好的哲人必须“回到囚徒中间共担光亮与阴影”。',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'aristotle-ergon',
    title: '功能论证：人类独有的幸福是什么？',
    workTitle: '《尼各马可伦理学》卷一',
    originalWorkTitle: 'Nicomachean Ethics I.7 (1097b–1098a)',
    philosopherId: 'aristotle',
    authorName: '亚里士多德',
    eraId: 'ancient-greek',
    period: '约前 340 年',
    difficulty: '进阶',
    estimatedMinutes: 14,
    originalLang: '古希腊语',
    copyrightMode: 'public-domain',
    intro:
      '如果一个人躺在温暖床垫上睡足八十年，他算不算幸福？亚里士多德用精巧的“功能论证（Ergon Argument）”给出千古名答：幸福不是瞬间的感官多巴胺，而是灵魂合乎卓越德性的清醒活动。',
    readingTips: '留意亚里士多德如何像生物学家一样发问——先问“眼睛/竖琴手/人”各自的独特功能是什么，再推出何谓“活得好”。',
    passages: [
      {
        id: 'ergon-1',
        marker: '1097b22–28',
        heading: '寻找人类的“独特功能”',
        chinese:
          '人人都同意称最高善为“幸福”（[[eudaimonia|Eudaimonia]]），但这听上去仍有点空泛。要把它说得更明白，或许应当先弄清人的独特功能（Ergon）是什么。正如长笛手、雕塑家与一切匠人各有本职，且他们的“优秀”就体现在出色完成本职上——难道唯独作为“人”本身没有自己的功能，天生只是一团无所事事的肉体吗？',
        original:
          'πλὴν τάχ’ ἂν σαφέστερον λεχθείη, εἰ ληφθείη τὸ ἔργον τοῦ ἀνθρώπου…',
        originalLang: '古希腊语',
        keySentence: '要把它说得更明白，或许应当先弄清人的独特功能是什么。',
        logicBreakdown: {
          premise: '任何具有特定功能的角色（乐手、匠人、器官），其卓越标准皆源于功能本身。',
          inference: '若人体各器官（眼、手、足）都有明确作用，整个人类存在也应有其独特[[telos|目的]]。',
          conclusion: '定义人类最高善之前，必须先找到将人与他物区分开来的独特活动。',
        },
        keyWords: [
          {
            word: '功能 / 事业',
            original: 'ἔργον (ergon)',
            nuance: '既是“工作功能”，也是“生命得以施展的本性活动”，英文 energy 即源于此。',
          },
          {
            word: '幸福',
            original: 'εὐδαιμονία (eudaimonia)',
            nuance: '原意是“拥有善的守护灵”，指一整生蓬勃展开的圆满状态，而非短暂开心。',
          },
        ],
        hiddenTarget: '反对把幸福纯粹主观化为“我觉得爽就行”——如果幸福有客观根基，它就必须扎根于人之本性。',
      },
      {
        id: 'ergon-2',
        marker: '1097b33–1098a7',
        heading: '排除植物性与动物性的重叠层',
        chinese:
          '显然，单纯维持营养与生长算不上人类独有，因为连花草树木也都在这么做；单单拥有知觉与欲望同样算不上，因为马、牛以及一切禽兽也都有感觉。那么余下来唯独属于人的，便是灵魂依照理性原则展开的清醒活动——不仅包括听从理性，更包括主动运用理性进行思辨与抉择。',
        original:
          'λείπεται δὴ πρακτική τις τοῦ λόγον ἔχοντος…',
        originalLang: '古希腊语',
        keySentence: '余下来唯独属于人的，便是灵魂依照理性原则展开的清醒活动。',
        logicBreakdown: {
          premise: '营养生长为植物共有；感官欲望为动物共有。',
          inference: '“独特功能”必须排除与植物、动物重叠的层面。',
          conclusion: '人类之为人的独特本领在于合乎[[logos|理性]]的实践与思辨活动。',
        },
        keyWords: [
          {
            word: '理性原则',
            original: 'λόγος (logos)',
            nuance: '在这里既指逻辑推理，也指审慎节制的生活判断与公共理由交流能力。',
          },
        ],
        hiddenTarget: '正面反击只追逐口腹欢愉与感官刺激的粗俗享乐主义——那顶多是把人活成了幸福的牛马。',
        microCheck: {
          question: '亚里士多德为何在功能论证里排除了“生长与感官享受”？',
          options: [
            {
              label: '因为它们并非人类独有，无法界定“人之所以为人”的最高实现',
              isCorrect: true,
              explanation: '亚里士多德并不憎恶身体快乐，但他坚持最高善必须由人类独有的理性潜能来统领。',
            },
            {
              label: '因为他认为吃饭睡觉在道德上是有罪的',
              isCorrect: false,
              explanation: '完全相反，亚里士多德非常重视适度的物质条件与身体健康作为幸福的辅助基础。',
            },
          ],
        },
      },
      {
        id: 'ergon-3',
        marker: '1098a7–18',
        heading: '“出色地”完成：德性与一整生的跨度',
        chinese:
          '拨弦乐手的功能是弹琴，而优秀乐手的功能则是“出色地弹琴”。同理，人的善便是灵魂合乎德性（Arete）的清醒活动；如果有多种德性，便应合乎其中最高、最完满的那一种。此外还要补上一句——这必须贯穿完整的一生。正如一只燕子带不来春天，一天或片刻的晴朗也造就不出一个幸福圆满的人。',
        original:
          'μία γὰρ χελιδὼν ἔαρ οὐ ποιεῖ, οὐδὲ μία ἡμέρα…',
        originalLang: '古希腊语',
        keySentence: '正如一只燕子带不来春天，一天或片刻的晴朗也造就不出一个幸福圆满的人。',
        logicBreakdown: {
          premise: '好的人类生活不仅在于“运用理性”，更在于“卓越地（合乎德性地）运用理性”。',
          inference: '品质与人格需要长期习惯锻造，而非靠一次好运或周末狂欢检验。',
          conclusion: '幸福是**灵魂在完整一生中合乎卓越德性的持续实践**。',
        },
        keyWords: [
          {
            word: '德性 / 卓越',
            original: 'ἀρετή (aretē)',
            nuance: '绝不仅指“道德乖巧”，而是指任何事物达到其潜能最佳状态的出色品格。',
          },
        ],
        hiddenTarget: '回应只凭单次事件或短期情绪打分的评价方式：真正的幸福经得起时间跨度的检验。',
      },
      {
        id: 'ergon-4',
        marker: '1098a18–26',
        heading: '画好草图，再让实践慢慢填色',
        chinese:
          '关于最高的善，我们不妨先勾勒出一张大致的轮廓草图；之后若轮廓本身端正清晰，任何人都能随着经验推进把细节一步步补全。不要在伦理与政治里强求数学证明那样的绝对精确——就像木匠追求直角是为了做家具，几何学家研究直角则是为了看清本质，一切探索都应当匹配对象自身的性质。',
        original:
          'τὸ γὰρ ἀκριβὲς οὐχ ὁμοίως ἐν ἅπασι τοῖς λόγοις ἐπιζητητέον…',
        originalLang: '古希腊语',
        keySentence: '不要在伦理与政治里强求数学证明那样的绝对精确。',
        logicBreakdown: {
          premise: '人类事务充满变动、情境与例外，与永恒不变的几何定理截然不同。',
          inference: '要求人生智慧达到“公式级精确”反而是不成熟的教条主义。',
          conclusion: '伦理学提供的是清晰可靠的方向草图，需由实践智慧在具体处境中灵活裁决。',
        },
        keyWords: [
          {
            word: '精确',
            original: 'τὸ ἀκριβές (to akribes)',
            nuance: '提醒不同学科有不同精度标准，智慧之人懂得分寸。',
          },
        ],
        hiddenTarget: '温和地纠偏老师柏拉图——拒绝把鲜活的日常伦理压缩进僵死不变的“单一善之理念”几何公式里。',
      },
    ],
  },
  {
    id: 'epictetus-enchiridion',
    title: '控制二分法：动荡世界里的自由术',
    workTitle: '《手册》第 1–5 节',
    originalWorkTitle: 'Enchiridion §1–§5',
    philosopherId: 'epictetus',
    authorName: '爱比克泰德',
    eraId: 'hellenistic-roman',
    period: '约 125 年',
    difficulty: '入门',
    estimatedMinutes: 10,
    originalLang: '古希腊语',
    copyrightMode: 'public-domain',
    intro:
      '从奴隶走向罗马最具影响力的斯多葛导师，爱比克泰德这本薄薄的《手册》两千年来被皇帝、战俘与现代心理学家共同奉为精神铠甲。读懂开篇这几段，你就握住了斯多葛派最锋利的一把瑞士军刀。',
    readingTips: '试着拿一件你今天正焦虑的小事，套进第 1 节的“可控 / 不可控”筛子里走一遍。',
    passages: [
      {
        id: 'epi-1',
        marker: '§1',
        heading: '第一刀：划分可控与不可控',
        chinese:
          '世界上的事情分为两类：一类取决于我们自己，另一类不取决于我们。取决于我们的，是我们的判断、冲动、欲望与厌恶——简言之，一切出自我们自身的行动；不取决于我们的，则是肉体、财产、名声与官位——一切并非由我们一手主宰的外物。前者天生自由不受阻挠；后者脆弱易逝，受制于他人。',
        original:
          'Τῶν ὄντων τὰ μέν ἐστιν ἐφ’ ἡμῖν, τὰ δὲ οὐκ ἐφ’ ἡμῖν…',
        originalLang: '古希腊语',
        keySentence: '取决于我们的，是我们的判断、冲动、欲望与厌恶。',
        logicBreakdown: {
          premise: '万事万物严格划分为“在我权限内”与“在我权限外”。',
          inference: '若把安宁押在名声、财富等受制于他人的外物上，失望与怨恨便注定难免。',
          conclusion: '唯有把精力收回到[[prohairesis|道德抉择]]与内心判断，人才可能真正自由。',
        },
        keyWords: [
          {
            word: '取决于我们',
            original: 'ἐφ’ ἡμῖν (eph’ hēmin)',
            nuance: '字面是“就在我们手中”，指没有任何暴君或厄运能强行夺走的内在主权。',
          },
        ],
        hiddenTarget: '戳破“只要我更努力就能把结果百分百捏在手里”的全能控制幻觉。',
        microCheck: {
          question: '按爱比克泰德的二分法，“明天的面试能不能通过”属于哪一类？',
          options: [
            {
              label: '最终录取结果属“不取决于我们”，但“如何真诚准备与从容应答”属“取决于我们”',
              isCorrect: true,
              explanation: '面试官偏爱、竞争者发挥都不在你手中，唯有当下的准备姿态与情绪判断归你掌控。',
            },
            {
              label: '完全属于“取决于我们”，没通过就说明自己毫无价值',
              isCorrect: false,
              explanation: '这恰恰是斯多葛派最想治愈的焦虑源头——把不可控的结果当成自我价值的裁判。',
            },
          ],
        },
      },
      {
        id: 'epi-2',
        marker: '§3',
        heading: '直面无常：爱的东西本就易碎',
        chinese:
          '每逢你珍爱某件器物时，别忘了在心里认清它的本性。哪怕只是一个平凡的陶罐，也该对自己说：“我喜欢的是一个陶罐”；如此一来，它真摔碎时你才不会惊慌失措。若你亲吻孩子或伴侣，也在心底清醒记着：你爱着的是一位必有一死的人——如此在别离降临时，你才不致彻底崩溃。',
        original:
          'Ἐφ’ ἑκάστου τῶν ψυχαγωγούντων… μέμνησο ἐπιλέγειν ὁποῖόν ἐστιν…',
        originalLang: '古希腊语',
        keySentence: '你爱着的是一位必有一死的人。',
        logicBreakdown: {
          premise: '一切外部拥有物与亲密关系在本性上都短暂无常。',
          inference: '若误以为它们理应永恒属于我，丧失就显得像是宇宙对我犯下的不公。',
          conclusion: '清醒认知事物脆弱本性，反而让人更珍惜当下并保住[[ataraxia|心灵宁静]]。',
        },
        keyWords: [
          {
            word: '它的本性',
            original: 'ὁποῖόν ἐστιν',
            nuance: '不是冷酷无情，而是摘掉“永远不会失去”的粉红滤镜，看清现实真容。',
          },
        ],
        hiddenTarget: '驳斥大众误解：清醒面对无常并不是叫人不再去爱，而是学会以诚实的目光去爱。',
      },
      {
        id: 'epi-3',
        marker: '§5a',
        heading: '震动心理学两千年的名句',
        chinese:
          '真正扰乱人心的，从来不是事物本身，而是人们对事物所下的判断。例如死亡本身并不可怕——若它真可怕，苏格拉底当初也该吓得发抖；真正可怕的，是我们认定“死亡是桩可怕灾祸”的那个念头。因此，每当遭遇受挫、烦恼或悲痛时，绝别去怨怪别人，而应回头检视自己贴上的评判标签。',
        original:
          'Ταράσσει τοὺς ἀνθρώπους οὐ τὰ πράγματα, ἀλλὰ τὰ περὶ τῶν πραγμάτων δόγματα.',
        originalLang: '古希腊语',
        keySentence: '真正扰乱人心的，从来不是事物本身，而是人们对事物所下的判断。',
        logicBreakdown: {
          premise: '同一事件（如被拒、衰老、死亡）在不同人眼中会引发截然相反的情绪。',
          inference: '可见制造痛苦的直接开关不是事件本身，而是中间那层主观信念（Dogma）。',
          conclusion: '情绪重塑的入口永远在于审查并修正自己未经验证的灾难化信念。',
        },
        keyWords: [
          {
            word: '判断 / 信念',
            original: 'δόγματα (dogmata)',
            nuance: '不是宗教教条，而是你对眼前景象默认按下的“太糟了 / 完蛋了”评价印章。',
          },
        ],
        hiddenTarget: '直接预演并启发了两千年后现代心理学中的认知行为疗法（CBT）ABC 情绪模型。',
      },
      {
        id: 'epi-4',
        marker: '§5b',
        heading: '从怨天尤人走向内在成年',
        chinese:
          '毫无教养的人遇到不顺，总忙着怪罪别人；刚刚入门学哲学的人，开始回头责怪自己；而真正受过哲学涵养的人，既不怪罪他人，也不沉溺自责——他只是平静地看清因果，修正自己的判断与行动。',
        original:
          'ἀπαιδεύτου ἔργον τὸ ἄλλοις ἐγκαλεῖν, ἐφ’ οἷς αὐτὸς πράσσει κακῶς…',
        originalLang: '古希腊语',
        keySentence: '真正受过哲学涵养的人，既不怪罪他人，也不沉溺自责。',
        logicBreakdown: {
          premise: '怪人把控制权拱手让人；沉溺自责则陷入无效情绪内耗。',
          inference: '两者的共同盲点是依然在情绪层面纠缠“谁该背锅”。',
          conclusion: '成熟的智慧是停止指责，把全部力量投入下一个可控的选择。',
        },
        keyWords: [
          {
            word: '受过涵养者',
            original: 'πεπαιδευμένου',
            nuance: '指经过长期自我反思与现实摔打、真正活出哲学而非仅背诵术语的人。',
          },
        ],
        hiddenTarget: '击破“反省 = 拼命骂自己”的误区，为情绪自洽提供清爽出口。',
      },
    ],
  },
  {
    id: 'augustine-time',
    title: '时间究竟是什么？心灵的伸展',
    workTitle: '《忏悔录》卷十一',
    originalWorkTitle: 'Confessions, Book XI (§14–§28)',
    philosopherId: 'augustine',
    authorName: '奥古斯丁',
    eraId: 'medieval',
    period: '约 397–400 年',
    difficulty: '进阶',
    estimatedMinutes: 14,
    originalLang: '拉丁语',
    copyrightMode: 'public-domain',
    intro:
      '维特根斯坦曾惊叹这一章是哲学史上最深邃的语言与时间叩问。奥古斯丁在追问“上帝创世之前在做什么”时，意外撕开了“时间”看似理所当然却一碰即碎的神秘面纱。',
    readingTips: '读的时候顺便试着回答奥古斯丁的问题：过去已经没了，未来还没来，那“今天”到底有多宽？',
    passages: [
      {
        id: 'aug-1',
        marker: 'XI.14',
        heading: '最熟悉的陌生词：一问就答不上来',
        chinese:
          '时间到底是什么？没有人问我的时候，我心里清清楚楚；一旦有人问我、我想把它讲明白，我反而什么都不知道了！但我还是能凭直觉确信：如果世上没有任何东西逝去，就没有过去的时间；如果没有什么即将来临，就没有未来的时间；而如果什么都不存在，也就没有所谓“现在”。',
        original:
          'Quid est ergo tempus? si nemo ex me quaerat, scio; si quaerenti explicare velim, nescio.',
        originalLang: '拉丁语',
        keySentence: '没有人问我的时候，我心里清清楚楚；一旦有人问我，我反而什么都不知道了！',
        logicBreakdown: {
          premise: '日常语言里我们每秒都在熟练使用“时间”一词。',
          inference: '可一旦抽离语境要求给出本质定义，熟悉感瞬间瓦解为深邃困惑。',
          conclusion: '最日常的概念往往隐藏着最深奥的哲学悖论，这正是哲学追问的起点。',
        },
        keyWords: [
          {
            word: '时间',
            original: 'tempus',
            nuance: '古典哲学多把时间绑在天体运动上，奥古斯丁则把追问拽进了人的内心意识。',
          },
        ],
        hiddenTarget: '反驳粗浅的常识傲慢，也呼应了后世维特根斯坦对“词义与日常使用错位”的洞察。',
      },
      {
        id: 'aug-2',
        marker: 'XI.15',
        heading: '消融的“现在”：到底有多宽？',
        chinese:
          '过去已经不再存在，未来尚未到来——那么这两段时间怎么还能算“存在”呢？至于“现在”，假如它一直停留不逝，那它就是永恒而不是时间了；可它偏偏唯有不断溜进“过去”才配叫时间！试着把“一百年、一年、一天、一秒”不停切细，凡是还能被分成“前一半与后一半”的，都不算真正的“现在”——真正的现在竟然毫无长度可言！',
        original:
          'Praesens autem si semper esset praesens nec in praeteritum transiret, non iam esset tempus, sed aeternitas.',
        originalLang: '拉丁语',
        keySentence: '凡是还能被分成“前一半与后一半”的，都不算真正的“现在”。',
        logicBreakdown: {
          premise: '过去已无，未来未至，而可切分的“现在”瞬间滑向过去与未来。',
          inference: '若把时间当成独立飘浮在心智外的尺子，三段时态竟全都无处落脚。',
          conclusion: '纯粹物理意义上客观流逝的“时间长度”陷入严峻的存在[[paradox|悖论]]。',
        },
        keyWords: [
          {
            word: '永恒',
            original: 'aeternitas',
            nuance: '在奥古斯丁看来，永恒不是“无限拉长的时间”，而是完全无前后消逝的圆满当下。',
          },
        ],
        hiddenTarget: '挑战仅靠太阳升落和沙漏刻度来解释时间的纯粹物理主义定义。',
        microCheck: {
          question: '奥古斯丁无限切分“现在”这一步想逼出什么结论？',
          options: [
            {
              label: '时间并不能像桌面木尺那样客观摆在外界，我们必须转向内在心灵寻找它',
              isCorrect: true,
              explanation: '如果外界“现在”宽度为零，那我们对“昨天漫长、明天迫近”的真实度量感必定藏在意识里。',
            },
            {
              label: '人类根本没有办法感知任何变化',
              isCorrect: false,
              explanation: '奥古斯丁恰恰承认我们确实能感知长短变化，因此才急着追问这份度量从何而来。',
            },
          ],
        },
      },
      {
        id: 'aug-3',
        marker: 'XI.20',
        heading: '惊人的心理学转向：“三重当下”',
        chinese:
          '或许我们平时说“过去、现在、未来”其实并不准确。更恰当的说法应该是三种“当下”：关于过去的当下、关于现在的当下、以及关于未来的当下。它们并不是飘浮在外界的三个抽屉，而全都栖息在我们的灵魂之中：关于过去的当下叫做**记忆**，关于现在的当下叫做**直接注意**，关于未来的当下叫做**期待**。',
        original:
          'praesens de praeteritis memoria, praesens de praesentibus contuitus, praesens de futuris expectatio.',
        originalLang: '拉丁语',
        keySentence: '关于过去的当下叫做记忆，关于现在的当下叫做直接注意，关于未来的当下叫做期待。',
        logicBreakdown: {
          premise: '过去与未来在外界并不存在，却在人类体验中清晰可感。',
          inference: '我们是在“此时此刻的心智”里同时回望记忆、凝视眼前并预想未来。',
          conclusion: '时间的现实家园在于主观意识的三种当下姿态——这比胡塞尔早了一千五百年。',
        },
        keyWords: [
          {
            word: '记忆 / 注意 / 期待',
            original: 'memoria / contuitus / expectatio',
            nuance: '惊人地预演了现代认知神经科学里的工作记忆、当下注意与预测加工模型。',
          },
        ],
        hiddenTarget: '打破“过去是身后已封存的录像带”的直觉，凸显主观意识才是缝合时间流的织布机。',
      },
      {
        id: 'aug-4',
        marker: 'XI.26–27',
        heading: '“心灵的伸展”：歌唱一首圣诗的隐喻',
        chinese:
          '由此我仿佛看清了，时间无非是一种**[[distentio-animi|心灵的伸展]]**。譬如我正准备哼唱一首熟悉的诗篇：开口之前，我的期待朝整首诗伸展开；一旦开口吟唱，已唱过的诗句滑入记忆，未唱完的仍悬在期待中，而当下注意力正像一道渡口，把未来源源不断渡进过去——整个人生仿佛也是如此。',
        original:
          'Inde mihi visum est nihil esse aliud tempus quam distentionem; sed cuius rei, nescio, et mirum, si non ipsius animi.',
        originalLang: '拉丁语',
        keySentence: '时间无非是一种心灵的伸展。',
        logicBreakdown: {
          premise: '一首刚听过的歌已消逝，未唱的词尚未发出，可我们却能精确觉得这一句比上一句长。',
          inference: '能够同时跨度丈量音节长短的，只能是把记忆与期待拉成一张弦的心灵本身。',
          conclusion: '时间感是心灵被过去、现在与未来同时拉扯伸展所形成的体验结构。',
        },
        keyWords: [
          {
            word: '心灵的伸展',
            original: 'distentio animi',
            nuance: '既有“向前后舒展度量”之意，也带着灵魂在世俗流变中被撕扯分散的隐隐痛感。',
          },
        ],
        hiddenTarget: '把干枯的物理学钟表辩论升华为深刻的人类存在焦虑：我们为何总是被悔恨与担忧拉裂？',
      },
    ],
  },
  {
    id: 'descartes-cogito',
    title: '恶魔假说与我思：寻找第一块基石',
    workTitle: '《第一哲学沉思集》一、二沉思',
    originalWorkTitle: 'Meditationes de Prima Philosophia (I–II)',
    philosopherId: 'descartes',
    authorName: '勒内·笛卡尔',
    eraId: 'early-modern',
    period: '1641 年',
    difficulty: '入门',
    estimatedMinutes: 15,
    originalLang: '拉丁语 / 法语',
    copyrightMode: 'public-domain',
    intro:
      '现代哲学从这里按下重启键。笛卡尔坐在冬夜火炉旁，决定像拆毁摇摇欲坠的旧屋那样推倒一切旧成见——他不惜请来一位全能“欺骗恶魔”，只为找到哪怕一粒绝对骗不了的钻石。',
    readingTips: '欣赏笛卡尔层层加码的怀疑阶梯：先怀疑感官 → 再怀疑清醒与梦境 → 最后连 2+3=5 也推上怀疑的断头台。',
    relatedExperimentId: 'brain-in-a-vat',
    relatedDecoderId: 'matrix-epistemology',
    passages: [
      {
        id: 'desc-1',
        marker: 'Med. I.1',
        heading: '推倒旧屋：怀疑一切成见',
        chinese:
          '很久以前我就察觉，自幼信以为真的许多意见其实掺杂着错误；建立在如此不可靠地基上的学问自然摇摇欲坠。因此趁如今精神安宁、独居无扰，我决心严肃而彻底地把旧有观念来一次总清算——只要在某条信念里找出一丁点可疑之处，我就干脆把它当作彻底虚假的暂且拒之门外。',
        original:
          'Animadverti iam ante aliquot annos quam multa, ineunte aetate, falsa pro veris admiserim…',
        originalLang: '拉丁语',
        keySentence: '只要在某条信念里找出一丁点可疑之处，我就干脆把它当作彻底虚假的暂且拒之门外。',
        logicBreakdown: {
          premise: '童年接受的常识、权威与习惯里混杂着不少虚假信念。',
          inference: '若想重建坚如磐石的科学知识，逐条修补太慢，须直接检验整套信念的地基。',
          conclusion: '启动“方法论怀疑”：以最高严苛门槛筛查一切认识来源。',
        },
        keyWords: [
          {
            word: '方法论怀疑',
            original: 'dubitatio methodica',
            nuance: '笛卡尔不是想永远当怀疑派，而是把怀疑当成淘金筛子，用来逼出绝对确定性。',
          },
        ],
        hiddenTarget: '直接瞄准经院哲学“诉诸亚里士多德与古老权威”的旧习惯，宣告知识必须由个人理性重新验资。',
      },
      {
        id: 'desc-2',
        marker: 'Med. I.5',
        heading: '梦境论证：火炉前的衣袍是真是梦？',
        chinese:
          '当然，感官平时只骗我们那些遥远细微的事，眼前明明是我裹着睡袍坐在火炉边、手捧这张白纸。可是等等！我难道不曾无数次在梦里也同样逼真地以为自己正坐在火炉旁？细想之下，居然找不出任何绝对可靠的标志，能把清醒与酣眠彻底区分开来——想到这里我简直惊呆了，惊呆到差点以为自己此刻也在做梦！',
        original:
          '…nullis certis indiciis vigiliam a somno posse distingui, obstupescam…',
        originalLang: '拉丁语',
        keySentence: '居然找不出任何绝对可靠的标志，能把清醒与酣眠彻底区分开来。',
        logicBreakdown: {
          premise: '最鲜活逼真的日常体验（火炉、双手、白纸）在梦境中也曾原样出现。',
          inference: '体验的“逼真感”本身无法充当辨别清醒与做梦的铁证。',
          conclusion: '一切依赖感官提供的关于外部世界存在之信念，都暂时失去绝对担保。',
        },
        keyWords: [
          {
            word: '可靠标志',
            original: 'certis indiciis',
            nuance: '追问认识论里的“判准问题”：我们凭什么确信此刻的“清晰”不是梦中错觉？',
          },
        ],
        hiddenTarget: '击穿素朴[[empiricism|经验论]]直觉——“眼见为实”根本挡不住最简单的梦境反例。',
      },
      {
        id: 'desc-3',
        marker: 'Med. I.12',
        heading: '欺骗恶魔登场：连数学也动摇',
        chinese:
          '于是我索性再往前推一步，假想存在一个既法力无边又极其狡猾的欺骗恶魔，倾尽全部心智来哄骗我：天空、大地、颜色、声音乃至我的肉体和双手全都是它编织的幻术；甚至每当我数“二加三等于五”或数正方形有四条边时，它也在背后悄悄篡改我的判断。',
        original:
          'Supponam igitur… genium aliquem malignum, eundemque summe potentem et callidum…',
        originalLang: '拉丁语',
        keySentence: '假想存在一个既法力无边又极其狡猾的欺骗恶魔，倾尽全部心智来哄骗我。',
        logicBreakdown: {
          premise: '即便梦境也要借用色彩与简单算术素材，但全能恶魔甚至能篡改逻辑与数学直觉。',
          inference: '这是认识论史上最极端的压力测试——恰似现代版的“缸中之脑”与模拟宇宙。',
          conclusion: '将怀疑推向理论极限，以确认究竟还剩什么东西不可摧毁。',
        },
        keyWords: [
          {
            word: '邪恶天才 / 恶魔',
            original: 'genius malignus',
            nuance: '并非神学里的撒旦，而是哲学史上最锋利的“极端怀疑假想敌”。',
          },
        ],
        hiddenTarget: '测试纯粹理性的最后防线——如果连 2+3=5 也能被怀疑，知识大厦还有没有救？',
        microCheck: {
          question: '笛卡尔引入“欺骗恶魔”，比前一步“梦境论证”多怀疑了什么？',
          options: [
            {
              label: '连最抽象、看似与感官无关的数学与几何真理也被纳入了怀疑射程',
              isCorrect: true,
              explanation: '即便做梦，三角形似乎仍有三个角；只有全能恶魔能逼我们连数学直觉也重新检验。',
            },
            {
              label: '只是为了把恐怖故事写得更吓人',
              isCorrect: false,
              explanation: '恶魔是一个严密的逻辑工具，用来把“不可能被怀疑的支点”彻底逼出来。',
            },
          ],
        },
      },
      {
        id: 'desc-4',
        marker: 'Med. II.3',
        heading: '触底反弹：我思，故我在！',
        chinese:
          '等等——即使真有一个法力无边的欺骗者时刻哄骗我，只要他能哄骗我，那就毫无疑问地证明：**我必然存在**！任他怎么愚弄，只要我正在思考着哪怕“我是谁”或“这一切都是假的”，他永远无法让我成为虚无。由此我终于牢牢抓住了这句命题：“我是，我存在”（[[cogito|我思故我在]]）——每当我说出或默念它时，它必然是真的！',
        original:
          'Haud dubie igitur ego etiam sum, si me fallit… Ego sum, ego existo, quoties a me profertur, vel mente concipitur, necessario esse verum.',
        originalLang: '拉丁语',
        keySentence: '只要他能哄骗我，那就毫无疑问地证明：我必然存在！',
        logicBreakdown: {
          premise: '怀疑、受骗、思考本身都是一种正在发生的心智活动。',
          inference: '若“我”完全不存在，便没有任何东西可供恶魔去欺骗，也无人能执行“怀疑”。',
          conclusion: '“我存在（作为一个思考着的东西）”是连全能恶魔也无法击穿的绝对第一真理。',
        },
        keyWords: [
          {
            word: '我思故我在',
            original: 'Cogito, ergo sum',
            nuance: '原版见于《谈谈方法》法语；在《沉思集》中表述得更像瞬间直觉：“我是，我存在”。',
          },
        ],
        hiddenTarget: '一击粉碎极端怀疑主义，确立现代哲学以“自我意识主体”为核心的新阿基米德支点。',
      },
    ],
  },
  {
    id: 'hume-causation',
    title: '台球碰撞之谜：习惯取代必然因果',
    workTitle: '《人类理解研究》第四章',
    originalWorkTitle: 'An Enquiry Concerning Human Understanding §IV',
    philosopherId: 'hume',
    authorName: '大卫·休谟',
    eraId: 'early-modern',
    period: '1748 年',
    difficulty: '进阶',
    estimatedMinutes: 14,
    originalLang: '英语',
    copyrightMode: 'public-domain',
    intro:
      '正是这几段看似冷静清澈的文字，把伊曼努尔·康德从长达数十年的“独断论迷梦”中猛然惊醒。休谟拿着台球与面包做实验，无情问出：我们究竟凭什么担保明天太阳照样升起？',
    readingTips: '把每一段里的“经验见过什么”与“我们偷偷脑补了什么”用荧光笔分开来看。',
    relatedExperimentId: 'humes-turkey',
    passages: [
      {
        id: 'hume-1',
        marker: 'IV.1.20',
        heading: '知识双叉：观念关系 vs. 实际事情',
        chinese:
          '人类理性所能研究的一切对象，天然分成两类：**观念之间的关系**与**实际事情**。第一类包括几何、代数与算术，只凭纯粹思维便绝对必然（如三角形内角和）；第二类则截然不同——其反面永远同样可以想象而不自相矛盾。“明天太阳不会升起”并没有“圆的方形”那种逻辑矛盾，它的论证丝毫不能靠纯算术得出。',
        original:
          'All the objects of human reason or enquiry may naturally be divided into two kinds, to wit, Relations of Ideas, and Matters of Fact… That the sun will not rise to-morrow is no less intelligible a proposition, and implies no more contradiction…',
        originalLang: '英语',
        keySentence: '“明天太阳不会升起”并没有逻辑矛盾。',
        logicBreakdown: {
          premise: '真理分为逻辑分析命题（观念关系）与经验事实命题（实际事情）。',
          inference: '凡关于现实世界的预测，其相反情况在逻辑上皆不自相矛盾。',
          conclusion: '科学预测与日常经验永远达不到纯数学那样的先验必然性。',
        },
        keyWords: [
          {
            word: '休谟之叉',
            original: 'Hume’s Fork',
            nuance: '后来分析哲学与逻辑实证主义最爱的利器，一刀砍开先验逻辑与后天经验。',
          },
        ],
        hiddenTarget: '直指[[rationalism|唯理论]]（斯宾诺莎、莱布尼茨）企图仅靠公理推导整个真实宇宙的野心。',
      },
      {
        id: 'hume-2',
        marker: 'IV.1.23',
        heading: '台球桌前的“亚当”难题',
        chinese:
          '一切关于现实事实的推理，似乎都建立在因果关系之上。那么我们是如何知道因果的呢？答案绝非纯先验推演！设想一个刚刚降生到世界上、智商超群却毫无经验的人（比如亚当），哪怕他死死盯着一颗滚动的白球撞向静止的红球，他也绝对算不出红球会不会飞出去、还是停下来、还是化成一阵紫烟——唯有亲眼经历之后，他才知道结果。',
        original:
          'Mind can never possibly find the effect in the supposed cause, by the most accurate scrutiny and examination.',
        originalLang: '英语',
        keySentence: '哪怕盯着白球撞红球，仅凭纯逻辑也绝对算不出红球会怎样。',
        logicBreakdown: {
          premise: '原因（白球滚来）与结果（红球滚走）是两件各自独立的事件。',
          inference: '单纯解剖白球概念，里面根本不包含“红球必然弹开”的逻辑信息。',
          conclusion: '人类对因果规律的全部认知，100% 源自经验观察而非纯理性洞察。',
        },
        keyWords: [
          {
            word: '恒常联结',
            original: 'constant conjunction',
            nuance: '休谟的核心[[constant-conjunction|术语]]：眼睛只看见“A 后常跟着 B”，从未见过一条叫“必然因果”的铁链。',
          },
        ],
        hiddenTarget: '打破牛顿机械时代“我们能透视宇宙必然因果链”的过度自信。',
        microCheck: {
          question: '休谟说“白球撞红球”哪怕分析一万年也推不出结果，是为了说明什么？',
          options: [
            {
              label: '因果联系不是逻辑蕴涵，我们无法凭空在“原因”里看出隐藏的“结果”',
              isCorrect: true,
              explanation: '这逼出了下一个更致命的问题：既然靠经验，凭什么过去见过一百次，第一零一次还必然一样？',
            },
            {
              label: '物理学家研究碰撞定律是在浪费时间',
              isCorrect: false,
              explanation: '休谟承认经验科学极度有用，他只是冷静指出经验科学缺乏纯逻辑的绝对必然保障。',
            },
          ],
        },
      },
      {
        id: 'hume-3',
        marker: 'IV.2.32',
        heading: '面包会继续滋养我吗？归纳循环死结',
        chinese:
          '昨天吃下的面包滋养了我，所以我便以为明天的面包也必然滋养我。可是等等：这种从“过去”推向“未来”的信心，隐含着一个无人证明的超级前提——**未来必然与过去相似**！你打算怎么证明“未来像过去”呢？靠纯逻辑？不行，因为自然律突然改写毫无矛盾；靠“过去一直如此，所以未来也一直如此”？那正是循环论证！',
        original:
          'It is impossible, therefore, that any arguments from experience can prove this resemblance of the past to the future; since all these arguments are founded on the supposition of that resemblance.',
        originalLang: '英语',
        keySentence: '靠“过去一直如此，所以未来也一直如此”——那正是循环论证！',
        logicBreakdown: {
          premise: '一切[[induction-problem|归纳推理]]都暗中依赖“自然齐一性（未来类似过去）”。',
          inference: '用先验逻辑无法证明自然齐一；用过去经验去证明它则是乞题循环。',
          conclusion: '“从过去推未来”在严格理性法庭上根本找不到最终逻辑担保。',
        },
        keyWords: [
          {
            word: '循环论证',
            original: 'circular argument',
            nuance: '拿“我想证明的假设本身”偷偷充当前提来担保它自己，令整个推理原地打转。',
          },
        ],
        hiddenTarget: '直接引爆哲学史最难缠的“归纳问题”，两百年后波普尔与塔勒布仍在全力回应它。',
      },
      {
        id: 'hume-4',
        marker: 'V.1.36',
        heading: '习惯：人类人生的真正伟大向导',
        chinese:
          '幸亏大自然没把人类生存的钥匙锁在脆弱慢吞吞的理性推导里！每当同一对事件反复成对出现，无需任何额外推理，我们的心智就会生出一种内在惯性——**习惯（Custom / Habit）**。正是习惯，而非冷冰冰的理性，让我们一听雷声就预期雨落、一看见太阳东升就安心踏实，成为人生的真正伟大向导。',
        original:
          'Custom, then, is the great guide of human life.',
        originalLang: '英语',
        keySentence: '正是习惯，而非冷冰冰的理性，成为人生的真正伟大向导。',
        logicBreakdown: {
          premise: '理性既无法彻底证立因果必然，也无法担保未来如常。',
          inference: '但人类并未因此瘫痪在原地——我们靠重复强化出的心理期待行动。',
          conclusion: '维系日常生活的不是逻辑必然性，而是深深植根于本性的心理习惯。',
        },
        keyWords: [
          {
            word: '习惯 / 惯性',
            original: 'Custom or Habit',
            nuance: '休谟的“温和怀疑论”出口：在书斋里认清理性局限，出门照样安心喝咖啡下棋。',
          },
        ],
        hiddenTarget: '既谦卑地刺破理性全能神话，也拒绝了皮浪式彻底躺平不行动的荒谬。',
      },
    ],
  },
  {
    id: 'kant-enlightenment',
    title: '什么是启蒙？敢于运用你的理智',
    workTitle: '《答“什么是启蒙？”》',
    originalWorkTitle: 'Beantwortung der Frage: Was ist Aufklärung?',
    philosopherId: 'kant',
    authorName: '伊曼努尔·康德',
    eraId: 'enlightenment-idealism',
    period: '1784 年',
    difficulty: '入门',
    estimatedMinutes: 12,
    originalLang: '德语',
    copyrightMode: 'public-domain',
    intro:
      '全哲学史最燃、也最平易近人的一篇短文。59 岁的康德用滚烫利落的几段话，给出了“启蒙”最经典的定义——它不只是多读几本科普书，而是人类终于鼓起勇气走出精神上的“未成年状态”。',
    readingTips: '留意康德对“懒惰与怯懦”的犀利解剖，以及他极具现实智慧的“公共运用 vs. 私人运用”区分。',
    passages: [
      {
        id: 'kant-1',
        marker: 'AA 8:35',
        heading: '启蒙的定义与人类自我招致的未成年',
        chinese:
          '启蒙就是人类脱离自己所招致的**未成年状态**。所谓未成年，是指没有他人的引导，就没有勇气运用自己的理智。之所以说是“自己招致的”，并不是因为头脑蠢笨、缺乏理解力，而是缺乏**决心与勇气**去独立思考。**Sapere aude！敢于求知！** 有勇气运用你自己的理智吧——这就是启蒙运动的口号！',
        original:
          'Aufklärung ist der Ausgang des Menschen aus seiner selbst verschuldeten Unmündigkeit… Sapere aude! Habe Muth dich deines eigenen Verstandes zu bedienen!',
        originalLang: '德语 / 拉丁语',
        keySentence: '有勇气运用你自己的理智吧——这就是启蒙运动的口号！',
        logicBreakdown: {
          premise: '独立思考障碍主要源于缺乏决心与勇气，而非智力先天不足。',
          inference: '把判断权交给导师、权威或算法的人，是在主动维持“未成年状态”。',
          conclusion: '启蒙是一种道德勇气——敢于亲自为自己的判断负责。',
        },
        keyWords: [
          {
            word: '未成年状态',
            original: 'Unmündigkeit',
            nuance: '法律词源指“没有发言权、需监护人代签的孩童状态”，暗喻精神上放弃自主。',
          },
          {
            word: '敢于求知',
            original: 'Sapere aude',
            nuance: '引自罗马诗人贺拉斯，意为“敢于智慧、敢于亲自品味真相”。',
          },
        ],
        hiddenTarget: '反驳“大众天生愚昧只配听精英安排”的家长式专制论调。',
        microCheck: {
          question: '康德为什么说这种未成年状态是“自己招致的”？',
          options: [
            {
              label: '因为根源往往不是智商不够，而是习惯依赖别人代为思考、不敢独立担责',
              isCorrect: true,
              explanation: '康德紧接着点明：懒惰和怯懦让人乐于长期花钱请专家、神父和书本替自己做决定。',
            },
            {
              label: '因为他认定贫穷的人天生不该接受教育',
              isCorrect: false,
              explanation: '恰好相反，康德捍卫的恰是每一个普通理性公民都应获得独立思考的权利与空间。',
            },
          ],
        },
      },
      {
        id: 'kant-2',
        marker: 'AA 8:35–36',
        heading: '懒惰与怯懦：精神舒适区的双重锁链',
        chinese:
          '懒惰与怯懦，就是如此多人在大自然早就赋予他们成年之后，仍心甘情愿终身停留在未成年状态的根本原因。做个未成年人太方便了！只要我有本书替我理解、有位牧师替我良心把关、有位医生替我决定饮食——我干嘛还要辛苦动脑筋呢？只要我付得起钱，自然有热心的“监护人”抢着替我挑起麻烦。',
        original:
          'Faulheit und Feigheit sind die Ursachen, warum ein so großer Theil der Menschen… gerne zeitlebens unmündig bleiben… Es ist so bequem, unmündig zu sein.',
        originalLang: '德语',
        keySentence: '做个未成年人太方便了！只要我付得起钱，自然有“监护人”抢着替我挑起麻烦。',
        logicBreakdown: {
          premise: '独立判断耗时费力且伴随犯错风险。',
          inference: '外包思考换取廉价省心，使“监护人”与“顺民”达成共谋。',
          conclusion: '最难推翻的精神牢笼不是外在皮鞭，而是我们对省心顺从的暗自享受。',
        },
        keyWords: [
          {
            word: '太方便了',
            original: 'Es ist so bequem',
            nuance: '康德少见地露出锋利幽默，提前两百年刺穿了算法推荐与“外包大脑”的现代诱惑。',
          },
        ],
        hiddenTarget: '同时批评了高高在上的“替民做主者”与甘之如饴的“思想懒汉”。',
      },
      {
        id: 'kant-3',
        marker: 'AA 8:37',
        heading: '理性运用的巧妙双轨：服从与公开批判',
        chinese:
          '然而只要给予自由，公众自我启蒙几乎是必然的。这里必须区分两种理性运用：**公共运用**必须永远自由，唯它能推动全人类启蒙；**私人运用**却常常可以严格受限。也就是说，一位军官、纳税人或神父在履行职务岗位时应当服从规程（私人运用），但作为一位面向全社会读者发言的学者，他完全有权公开指出制度的荒谬与缺陷（公共运用）。',
        original:
          'Der öffentliche Gebrauch seiner Vernunft muß jederzeit frei sein… der Privatgebrauch derselben aber darf öfters sehr enge eingeschränkt sein…',
        originalLang: '德语',
        keySentence: '公共运用必须永远自由，唯有它能推动全人类启蒙。',
        logicBreakdown: {
          premise: '社会协作需要岗位纪律，而文明进化需要自由纠错的公开辩论。',
          inference: '将“职务服从”与“作为公民学者向公众说理”拆开，可同时保住秩序与进步。',
          conclusion: '“随便你们尽情论证吧，只要先服从”——构成了早期温和却极有效的[[public-sphere|公共理性]]护栏。',
        },
        keyWords: [
          {
            word: '公共运用',
            original: 'öffentlicher Gebrauch',
            nuance: '指超越具体饭碗与头衔，以理性世界公民身份面向所有阅读公众自由发声。',
          },
        ],
        hiddenTarget: '巧妙化解专制君主的恐惧——自由讨论并非煽动暴乱，而是防止制度僵化的最佳保险阀。',
      },
      {
        id: 'kant-4',
        marker: 'AA 8:40',
        heading: '启蒙的时代，而非已经启蒙的时代',
        chinese:
          '若有人问：“我们此刻是否已经生活在一个**已经启蒙了的时代**？”答案是：**不，但我们正生活在一个启蒙的时代。** 总体而言，距离人人在无须外部导引下可靠而勇敢地运用理智还差得很远；然而只要障碍逐渐撤除、讨论之门敞开，人性中自由思考的种子就再也无法被永久压扁。',
        original:
          'Wenn denn nun gefragt wird: leben wir jetzt in einem aufgeklärten Zeitalter? so ist die Antwort: Nein, aber wohl in einem Zeitalter der Aufklärung.',
        originalLang: '德语',
        keySentence: '不，但我们正生活在一个启蒙的时代。',
        logicBreakdown: {
          premise: '现实社会依然充斥偏见与畏惧，远非尽善尽美。',
          inference: '但启蒙不是一次性竣工的纪念碑，而是永无止境的自我解放过程。',
          conclusion: '保持清醒谦卑：既不虚幻庆祝“早已大功告成”，也不轻言绝望。',
        },
        keyWords: [
          {
            word: '启蒙的时代',
            original: 'Zeitalter der Aufklärung',
            nuance: '完成时（aufgeklärt）vs. 进行时（Aufklärung）的一字之差，堪称全篇最点睛的克制。',
          },
        ],
        hiddenTarget: '反击盲目自大的启蒙傲慢，警示每一代人都必须重新亲手赢回自己的理性成年。',
      },
    ],
  },
  {
    id: 'hegel-master-slave',
    title: '主奴辩证法：承认之争与劳动的逆转',
    workTitle: '《精神现象学》B.IV.A',
    originalWorkTitle: 'Phänomenologie des Geistes (1807)',
    philosopherId: 'hegel',
    authorName: '格奥尔格·黑格尔',
    eraId: 'enlightenment-idealism',
    period: '1807 年',
    difficulty: '硬核',
    estimatedMinutes: 16,
    originalLang: '德语',
    copyrightMode: 'public-domain',
    intro:
      '全西方哲学史上最具爆炸力的 5 页纸。它不仅重写了自我意识如何诞生的秘密，还直接点燃了马克思的阶级劳动观、萨特的“他人凝视”与波伏娃的女性处境分析。',
    readingTips: '别被黑格尔的长句吓住——把它想象成一场两人的西部决斗：谁先眨眼怕死，谁就沦为奴隶；可一百年后，究竟谁才真正离不开谁？',
    passages: [
      {
        id: 'ms-1',
        marker: '§178',
        heading: '自我意识唯有在另一个自我意识中获得承认',
        chinese:
          '自我意识并非独自对着镜子照出来的——**自我意识只有在并且因为另一个自我意识承认它时，才真正是自在自为的。** 我吃掉一块苹果、踩碎一块石头，只能证明物质臣服于我；唯有另一个同样自由的意识主动说“我承认你的尊严”，我才真正看见自己作为自由主体的价值。',
        original:
          'Das Selbstbewußtsein ist an und für sich, indem, und dadurch, daß es für ein anderes an und für sich ist; d. h. es ist nur als ein Anerkanntes.',
        originalLang: '德语',
        keySentence: '自我意识只有在另一个自我意识承认它时，才真正存在。',
        logicBreakdown: {
          premise: '单纯吞噬或毁灭无生命的物体，只会让对象消失，无法提供平等回音。',
          inference: '真正的自我确认必须来自另一个拥有自由意志的主体。',
          conclusion: '人的自我本质是关系性的——人类从根子上渴望相互“承认”。',
        },
        keyWords: [
          {
            word: '承认',
            original: 'Anerkennung',
            nuance: '后来演化为政治哲学“承认政治”的核心词——人不仅要面包，更渴望被平等看见与尊重。',
          },
        ],
        hiddenTarget: '打破笛卡尔式的孤独“我思”幻觉：一个完全隔绝于他者的孤岛大脑根本建立不起完整自我。',
      },
      {
        id: 'ms-2',
        marker: '§187–189',
        heading: '生死决斗与主奴诞生',
        chinese:
          '于是两个尚未学会相互平等的意识迎面撞上，爆发了一场赌上生死的**承认之争**。只有敢于拿肉体生命去冒险的人，才证明自己不被生物求生本能捆绑。倘若一方吓得颤抖妥协、宁愿屈服保命，胜者便成了**主人（Herr）**，败者沦为**奴隶（Knecht）**——主人享有一切，奴隶则被迫替他改造冰冷沉重的世界。',
        original:
          'Sie müssen in diesen Kampf gehen, denn sie müssen die Gewißheit ihrer selbst… zur Wahrheit erheben.',
        originalLang: '德语',
        keySentence: '只有敢于拿肉体生命去冒险的人，才证明自己不被生物求生本能捆绑。',
        logicBreakdown: {
          premise: '两个自我意识都想成为宇宙唯一中心，拒绝平等妥协。',
          inference: '一方压倒求生恐惧，另一方屈从恐惧而放弃独立。',
          conclusion: '人类最初的等级统治关系（[[master-slave|主奴辩证法]]）诞生于对死亡恐惧的不对称分配。',
        },
        keyWords: [
          {
            word: '生死搏斗',
            original: 'Kampf auf Leben und Tod',
            nuance: '象征一切社会权力与身份层级背后的张力：谁更承受得起失去，谁就短暂握住主动。',
          },
        ],
        hiddenTarget: '揭示暴力的内在荒诞：如果决斗真把对手杀了，赢家反而什么承认也得不到。',
      },
      {
        id: 'ms-3',
        marker: '§191–192',
        heading: '主人的致命空虚：被贬低者的承认不算数',
        chinese:
          '然而胜利的果实竟苦涩异常！主人此刻得到的承认，来自一个被他踩在脚下、失去了自由意志的工具人——**一个毫无尊严之人的鞠躬谄媚，怎么可能真正证明主人自己的高贵呢？** 更讽刺的是，主人整日只懂享乐消费，反而越来越依赖奴隶的双手才能吃上饭、穿上衣，暗地里沦为“奴隶的奴隶”。',
        original:
          'Die Wahrheit des selbständigen Bewußtseins ist demnach das knechtische Bewußtsein.',
        originalLang: '德语',
        keySentence: '独立意识的真理，反倒落在了奴隶的意识里。',
        logicBreakdown: {
          premise: '高质量的承认必须来自一个平等且自由的主体。',
          inference: '主人越是奴役对方，对方给予的顺从就越廉价空洞；同时主人自己丧失了劳动能力。',
          conclusion: '统治关系本身蕴含着不可避免的内在反转与[[aufhebung|扬弃]]种子。',
        },
        keyWords: [
          {
            word: '依赖与反转',
            original: 'Umkehrung',
            nuance: '辩证法最惊心动魄的一笔：看似掌控一切的强者，往往正被自己创造的舒适系统反向驯化。',
          },
        ],
        hiddenTarget: '刺穿古代贵族与一切特权阶层的自我陶醉——脱离真实劳动与平等互动的权力必将空心化。',
        microCheck: {
          question: '黑格尔为什么说“主人的承认最终落空了”？',
          options: [
            {
              label: '因为主人只愿承认自己是人，却从被他压扁为工具的奴隶那里得不到真正平等的承认',
              isCorrect: true,
              explanation: '这就像一位老板永远无法确定下属的赞美是真心敬佩还是出于怕丢饭碗。',
            },
            {
              label: '因为奴隶拒绝给主人端饭',
              isCorrect: false,
              explanation: '恰恰因为奴隶日夜劳动改造世界，反而在现实能力上悄悄超越了只会享乐的主人。',
            },
          ],
        },
      },
      {
        id: 'ms-4',
        marker: '§195',
        heading: '劳动即塑形：恐惧与双手锻造出真正自由',
        chinese:
          '与此同时，奴隶却经历了一场静悄悄的蜕变：他曾颤栗直面绝对主人（死亡），因此褪去了肤浅任性；在日复一日的**劳动**中，他必须克制眼前的冲动欲望，学习铁、木与泥土的真实规律，亲手把自己的智慧与汗水刻进外在作品之中——当他在自己造出的世界里认出自己的印记时，奴隶终于赢得了真正坚实不可夺走的独立自我！',
        original:
          'Die Arbeit hingegen ist gehemmte Begierde, aufgehaltenes Verschwinden, oder sie bildet.',
        originalLang: '德语',
        keySentence: '劳动是被克制的欲望，它塑造世界，也塑造了人自己。',
        logicBreakdown: {
          premise: '主人的消费是转瞬即逝的吞噬；奴隶的劳动却持久改变了外在世界。',
          inference: '通过克制冲动、掌握规律与创造作品，奴隶获得了真实的能力与自我确证。',
          conclusion: '历史上的自由觉醒从来不是白白赐予的，而是在克制、磨砺与创造性劳动中生长出来的。',
        },
        keyWords: [
          {
            word: '塑形 / 陶冶',
            original: 'bilden (Bildung)',
            nuance: '既指雕塑塑形，也指人的内在教育与精神成长——改变世界的同时也就重写了自己。',
          },
        ],
        hiddenTarget: '直接点燃了马克思关于“劳动创造人类自身与历史”的宏大哲学革命。',
      },
    ],
  },
  {
    id: 'mill-liberty',
    title: '为何容忍异见是全人类的共同利益',
    workTitle: '《论自由》第二章',
    originalWorkTitle: 'On Liberty, Chapter II (1859)',
    philosopherId: 'mill',
    authorName: '约翰·密尔',
    eraId: 'nineteenth-century',
    period: '1859 年',
    difficulty: '入门',
    estimatedMinutes: 13,
    originalLang: '英语',
    copyrightMode: 'public-domain',
    intro:
      '哪怕全世界 99.9% 的人达成一致，他们难道就有权让最后那 1 个人闭嘴吗？密尔写下史上最有力的言论与思想自由辩护书——即便面对彻底荒谬的观点，压制它也是人类自断双臂。',
    readingTips: '留意密尔极高明的辩论策略：他依次假设异见“全对”“半对半错”乃至“全错”，证明无论哪种情况都必须容忍。',
    relatedDecoderId: 'enlightenment-revolution',
    passages: [
      {
        id: 'mill-1',
        marker: 'II.1',
        heading: '哪怕只有一个人反对，人类也无权捂嘴',
        chinese:
          '假若全人类除了区区一个人之外都持有同一意见，而唯有那一个人持相反意见，那么全人类让这一个人闭嘴的不正当性，丝毫不亚于假如那一个人手握大权让全人类闭嘴！捂住一个异见的特殊罪恶在于：**它抢劫了全人类**——如果那意见是对的，我们失去了以错换真的机会；如果它是错的，我们同样失去了真理在与谬误碰撞中变得更鲜活澄澈的契机。',
        original:
          'If all mankind minus one, were of one opinion, and only one person were of the contrary opinion, mankind would be no more justified in silencing that one person…',
        originalLang: '英语',
        keySentence: '捂住一个异见的特殊罪恶在于：它抢劫了全人类。',
        logicBreakdown: {
          premise: '言论自由的受益者不仅是说话的少数人，更是倾听与检验的所有人。',
          inference: '压制异见无论对错，都会剥夺人类纠错或深化理解的宝贵机会。',
          conclusion: '保护少数异见恰恰是[[utilitarianism|功利最大化]]与集体智识保鲜的铁律。',
        },
        keyWords: [
          {
            word: '抢劫全人类',
            original: 'robbing the human race',
            nuance: '把言论自由从“照顾怪人的施舍”抬升为“整个人类共同的智识生命线”。',
          },
        ],
        hiddenTarget: '直击民主社会独有的危险——并非君主暴政，而是令人窒息的“多数暴政”与舆论封口。',
      },
      {
        id: 'mill-2',
        marker: 'II.3',
        heading: '预设绝对无谬：最危险的自负',
        chinese:
          '凡是想借权力压制讨论的人，都在偷偷默认自己**绝不可能犯错**。历史无情地打了无数次耳光：当年处死苏格拉底、在罗马斗兽场焚烧异端、审判伽利略的人们，哪一个不是深信自己绝对正确、正在替天行道？',
        original:
          'All silencing of discussion is an assumption of infallibility.',
        originalLang: '英语',
        keySentence: '一切压制讨论的做法，本质上都是在预设自己绝对不会犯错。',
        logicBreakdown: {
          premise: '人类认知永远有限且受时代偏见蒙蔽。',
          inference: '只有确保讨论永远开放，我们才具备发现自己盲区并修正错误的能力。',
          conclusion: '拒绝听取反证就等于自封上帝，这是[[harm-principle|伤害原则]]与理性谦卑绝对不容的。',
        },
        keyWords: [
          {
            word: '无谬性',
            original: 'infallibility',
            nuance: '密尔提醒：即便你的信念今天看起来铁板钉钉，只要不敢让它受质疑，它就只是侥幸猜中的偏见。',
          },
        ],
        hiddenTarget: '戳穿宗教审查与世俗道德警察最爱使用的借口：“我们只是在保护大家不被坏思想毒害。”',
      },
      {
        id: 'mill-3',
        marker: 'II.22',
        heading: '若无交锋，活的真理也会蜕变成死教条',
        chinese:
          '即便某种主流观念百分之百正确，若不让它时常接受最强烈的挑战与拷问，多数人很快就会把它当成一种莫名其妙的**死教条**来背诵，彻底遗忘它当年为何成立、有何边界。真理只有经受住反方律师最犀利的质询，才能像鲜活肌肉一样保持真实力量。',
        original:
          '…if it is not fully, frequently, and fearlessly discussed, it will be held as a dead dogma, not a living truth.',
        originalLang: '英语',
        keySentence: '如果得不到充分、频繁且无畏的讨论，真理就会沦为死教条，而非活的真理。',
        logicBreakdown: {
          premise: '知道一个正确答案本身不足以形成真正的理解。',
          inference: '只有亲自反驳过最强的反对理由，你才真正懂得自己为什么相信它。',
          conclusion: '异见者并非真理的破坏者，而是让真理保持呼吸与生命力的磨刀石。',
        },
        keyWords: [
          {
            word: '死教条 vs. 活真理',
            original: 'dead dogma / living truth',
            nuance: '完美解释了为什么许多流传千古的美好口号，到了后代手里却变得空洞虚伪。',
          },
        ],
        hiddenTarget: '回应“既然我们确定它已经是对的，还有什么必要继续争论？”的实用主义懒惰。',
        microCheck: {
          question: '即使某主流观点 100% 正确，密尔为何依然坚持欢迎反对声音？',
          options: [
            {
              label: '避免人们只背结论不懂理由，使活的真理退化为僵硬的死教条',
              isCorrect: true,
              explanation: '密尔甚至认为，若找不到真正的反对者，学者也该像“魔鬼代言人”那样替反方想出最强论据。',
            },
            {
              label: '因为所有错误观点最终都会变成正确答案',
              isCorrect: false,
              explanation: '谬误仍是谬误，它的宝贵之处在于逼迫真理不断亮出理由、维持清醒。',
            },
          ],
        },
      },
      {
        id: 'mill-4',
        marker: 'II.34',
        heading: '真理往往分裂成两半，各自握着对方缺失的一块',
        chinese:
          '而在绝大多数现实争议里，真相根本不是非黑即白：主流观点往往只握住了真理的一半，而被人嗤之以鼻的异端反倒悄悄保管着另一半。秩序与进步、自由与平等、传统与革新——唯有让双方在自由公开的空气里正面交锋、彼此补全，人类社会才不会翻车。',
        original:
          'Conflicting doctrines, instead of being one true and the other false, share the truth between them…',
        originalLang: '英语',
        keySentence: '冲突的学说往往不是一真一假，而是共同瓜分着真理。',
        logicBreakdown: {
          premise: '社会议题极其复杂，单一视角几乎必然存在盲区。',
          inference: '压制对手往往等于亲手删掉了自己急需的那一半拼图。',
          conclusion: '开放多元的公共讨论是修正片面性、实现动态平衡的唯一可靠道路。',
        },
        keyWords: [
          {
            word: '瓜分真理',
            original: 'share the truth between them',
            nuance: '为今天充满极端站队与非黑即白撕裂的舆论场提供了一剂极度珍贵的清醒解药。',
          },
        ],
        hiddenTarget: '驳斥“辩论就是赢者通吃、彻底消灭对方声音”的党派极化思维。',
      },
    ],
  },
  {
    id: 'nietzsche-madman',
    title: '疯子与“上帝已死”：虚无荒漠的警钟',
    workTitle: '《快乐的科学》§125',
    originalWorkTitle: 'Die fröhliche Wissenschaft §125 (1882)',
    philosopherId: 'nietzsche',
    authorName: '弗里德里希·尼采',
    eraId: 'nineteenth-century',
    period: '1882 年',
    difficulty: '进阶',
    estimatedMinutes: 12,
    originalLang: '德语',
    copyrightMode: 'public-domain',
    intro:
      '全哲学史最被误读的一声呐喊！许多人以为“上帝已死”是狂妄的叛逆欢呼，可真正逐字细读 §125，你会听见一阵令人脊背发凉的颤抖与悲悯——疯子大白天提着灯笼，其实在替全人类哀悼。',
    readingTips: '重点感受广场上“嘻嘻哈哈的世俗市民”和“浑身发抖的提灯疯子”之间的强烈戏剧反差。',
    relatedExperimentId: 'sisyphus-rock',
    passages: [
      {
        id: 'nie-1',
        marker: '§125a',
        heading: '大白天提着灯笼闯进集市',
        chinese:
          '你可曾听说过那个疯子？他在大白天点起一盏灯笼，冲进人声鼎沸的集市，不停喊着：“我在找上帝！我在找上帝！”广场上正巧站着许多早已不信上帝的时髦人，见状爆发出阵阵哄笑：“他是走丢了吗？还是像小孩一样迷路了？是不是躲起来怕我们了？”',
        original:
          'Habt ihr nicht von jenem tollen Menschen gehört, der am hellen Vormittage eine Laterne anzündete, auf den Markt lief und unaufhörlich schrie: „Ich suche Gott!“',
        originalLang: '德语',
        keySentence: '广场上正巧站着许多早已不信上帝的时髦人，见状爆发出阵阵哄笑。',
        logicBreakdown: {
          premise: '集市里的现代市民早就淡漠了宗教，却觉得日子照样过得挺舒服。',
          inference: '尼采刻意让不信教的现代人充当嘲笑者，而非虔诚教徒。',
          conclusion: '真正麻木的不是旧信徒，而是随手抛弃了终极意义锚点却毫不自知的世俗庸众。',
        },
        keyWords: [
          {
            word: '疯子',
            original: 'der tolle Mensch',
            nuance: '致敬古希腊犬儒哲人第欧根尼“白昼提灯找真的人”，是看穿时代盲区的孤独先知。',
          },
        ],
        hiddenTarget: '直接讽刺 19 世纪自鸣得意的浅薄无神论与舒适世俗主义——以为换掉神像就天下太平。',
      },
      {
        id: 'nie-2',
        marker: '§125b',
        heading: '惊天宣告：是我们亲手杀死了他！',
        chinese:
          '疯子猛然跃进人群，眼神如刀刺穿他们：“上帝去了哪里？我来告诉你们！**我们杀死了他——你们和我！** 我们全都是凶手！我们怎么喝得干整片大海？谁给了我们一块海绵，好抹去整个地平线？当我们把大地从它的太阳上解开铁链时，我们究竟在干什么？”',
        original:
          '„Wohin ist Gott? ich will es euch sagen! Wir haben ihn getödtet, — ihr und ich! … Was thaten wir, als wir diese Erde von ihrer Sonne losketteten?“',
        originalLang: '德语',
        keySentence: '我们杀死了他——你们和我！我们全都是凶手！',
        logicBreakdown: {
          premise: '两千年来西方道德、真理、目的与安慰都系于“上帝”这颗精神太阳之上。',
          inference: '随着科学理性与历史怀疑兴起，这个旧意义坐标已彻底失去公信力。',
          conclusion: '“上帝已死”不是生物学死亡，而是一场震撼文明根基的[[nihilism|虚无主义]]海啸。',
        },
        keyWords: [
          {
            word: '抹去地平线',
            original: 'den ganzen Horizont wegzuwischen',
            nuance: '地平线是人类辨别上下左右的最后参照系，失去了它，一切价值立刻失重坠落。',
          },
        ],
        hiddenTarget: '击碎“科学顺理成章就能无缝接管人生意义”的廉价乐观幻想。',
        microCheck: {
          question: '疯子在 §125 中喊出“上帝已死”，他的情绪底色更接近哪一种？',
          options: [
            {
              label: '深沉的震撼与焦灼——警示人类还没准备好承担失去终极意义锚点后的重压',
              isCorrect: true,
              explanation: '从“抹去地平线”“坠向无限虚无”“难道我们不需要自己变成神吗”可见他无比沉重而清醒。',
            },
            {
              label: '幸灾乐祸的恶作剧，想气一气教堂里的牧师',
              isCorrect: false,
              explanation: '恰恰相反，他面对的是一群早已不信神、却盲目嬉笑的世俗市民。',
            },
          ],
        },
      },
      {
        id: 'nie-3',
        marker: '§125c',
        heading: '坠向无限虚无与自我造神的重负',
        chinese:
          '我们难道不是正在朝着各个方向永无止境地坠落吗？还有上与下吗？我们难道不是在一片无尽的虚无中游荡吗？为了配得上这桩如此巨大的事件，难道我们自己不必须先成为神吗？从今往后，凡生在此时此刻之后的人，都将属于一段比以往任何历史都更崇高的历史。',
        original:
          'Irren wir nicht wie durch ein unendliches Nichts? … Müssen wir nicht selber zu Göttern werden, um nur ihrer würdig zu erscheinen?',
        originalLang: '德语',
        keySentence: '难道我们自己不必须先成为神吗？',
        logicBreakdown: {
          premise: '旧的彼岸权威一旦崩溃，再也没有人替人类预先规定善恶与人生标准。',
          inference: '人类要么坠入麻木绝望的[[nihilism|虚无主义]]，要么鼓起勇气亲手扛起价值创造的重担。',
          conclusion: '“上帝已死”最终通向[[ubermensch|超人]]与主动创造新价值的艰难使命。',
        },
        keyWords: [
          {
            word: '无限的虚无',
            original: 'unendliches Nichts',
            nuance: '当外在绝对标尺消失，既意味着令人眩晕的恐惧，也意味着前所未有的自由画布。',
          },
        ],
        hiddenTarget: '驳斥只懂破坏旧偶像却不敢承担创造责任的犬儒躺平心态。',
      },
      {
        id: 'nie-4',
        marker: '§125d',
        heading: '“我来得太早了”：教堂是上帝的陵墓',
        chinese:
          '疯子陷入沉默，四周众人也面面相觑。他把灯笼狠狠摔碎在石板上，说：“**我来得太早了，现在还不是时候！** 这件巨响尚在路上，就像遥远星辰的光线仍需漫长时间才能抵达人眼。”那天他又闯进几座教堂唱起挽歌，被拖出时反问：“如今这些教堂若不是上帝的陵墓与墓碑，又是什么呢？”',
        original:
          '„Ich komme zu früh, sagte er dann, ich bin noch nicht an der Zeit.“',
        originalLang: '德语',
        keySentence: '这件巨响尚在路上，就像遥远星辰的光线仍需漫长时间才能抵达人眼。',
        logicBreakdown: {
          premise: '人们嘴上早已抛弃神圣权威，骨子里却仍靠惯性沿用旧道德与旧安慰。',
          inference: '重大文明震荡的真正后果往往延迟数十年乃至一个世纪才彻底引爆。',
          conclusion: '尼采以令人毛骨悚然的远见，提前预言了 20 世纪的精神真空与价值大撕裂。',
        },
        keyWords: [
          {
            word: '遥远星光',
            original: 'das Licht der Gestirne',
            nuance: '星星早已熄灭，光却仍让人以为它亮着——绝妙比喻了文化观念滞后于现实崩解的真相。',
          },
        ],
        hiddenTarget: '敲响 20 世纪极权主义、消费拜金与意义危机来临前最尖锐的一声警钟。',
      },
    ],
  },
  {
    id: 'sartre-humanism',
    title: '存在先于本质：被判处自由的人',
    workTitle: '《存在主义是一种人道主义》短引精析',
    originalWorkTitle: 'L’existentialisme est un humanisme (1946)',
    philosopherId: 'sartre',
    authorName: '让-保罗·萨特',
    eraId: 'twentieth-contemporary',
    period: '1946 年',
    difficulty: '入门',
    estimatedMinutes: 12,
    originalLang: '法语',
    copyrightMode: 'guided-excerpt',
    intro:
      '本篇属 20 世纪版权保护作品，采用合规核心短引 + 忠实论点精析方式呈现。1945 年战后巴黎，萨特面对挤满演讲厅的迷茫青年，用“裁纸刀 vs. 人”的绝妙对比彻底点燃了存在主义风暴。',
    readingTips: '每读一段，试着把自己曾说过的一句“我性格就是这样改不了”，放进萨特的自由法庭里重审一遍。',
    relatedExperimentId: 'sisyphus-rock',
    passages: [
      {
        id: 'sar-1',
        marker: '核心短引 I',
        heading: '裁纸刀的逻辑，套不到人头上',
        chinese:
          '萨特先拿出工匠制作裁纸刀的例子：工匠动工前脑海里早已有一张设计图纸与用途定义，因此对裁纸刀而言是“本质先于存在”。但人完全不同——无神论存在主义宣告，**没有一位预先画好人类图纸的上帝**；人总是先赤手空拳降临到这个世界上（存在），然后才在行动与选择中一笔笔把自己定义为怎样的人（本质）。',
        original:
          '« L’existence précède l’essence. »',
        originalLang: '法语',
        keySentence: '没有一位预先画好人类图纸的上帝；人先存在，然后才定义自己。',
        logicBreakdown: {
          premise: '人造器物（如裁纸刀）在制造之前已有固定用途与本质定义。',
          inference: '若无造物主预先赋予人“固定使命”，人类便不存在出场自带的标准说明书。',
          conclusion: '[[existence-precedes-essence|存在先于本质]]：你此刻的行为总和，就是你的全部定义。',
        },
        keyWords: [
          {
            word: '存在先于本质',
            original: 'l’existence précède l’essence',
            nuance: '彻底推翻亚里士多德与中世纪“固定人性本质”传统，把人从剧本角色还原为自由编剧。',
          },
        ],
        hiddenTarget: '同时反驳了宗教宿命论与科学/社会决定论——别拿“基因”“原生家庭”当终身免责金牌。',
      },
      {
        id: 'sar-2',
        marker: '核心短引 II',
        heading: '被判处自由：无法推卸的绝对责任',
        chinese:
          '既然背后没有可以推诿的天命，前方也没有代你写好的答案，那么萨特给出了令人窒息却无比醒脑的判断——**人是被判处自由的**。你固然没有选择自己出生在哪里，可从你开口清醒思索的那一秒起，你不得不为自己做的每一个决定负全责；甚至“不选择”，本身也是一种选择。',
        original:
          '« L’homme est condamné à être libre. »',
        originalLang: '法语',
        keySentence: '人是被判处自由的——甚至“不选择”本身也是一种选择。',
        logicBreakdown: {
          premise: '不存在能替人承担终极后果的绝对权威或借口。',
          inference: '人在每一处境里都面对多种可能行动，且必须亲自拍板。',
          conclusion: '自由并非轻松享受的甜点，而是逃不掉的沉重肩负。',
        },
        keyWords: [
          {
            word: '被判处',
            original: 'condamné',
            nuance: '故意用冰冷的司法判刑词来形容自由，击碎一切关于自由轻飘飘的浪漫误解。',
          },
        ],
        hiddenTarget: '揭穿日常的[[bad-faith|自欺（Mauvaise Foi）]]——假装自己只是“被命运/领导/规则逼得没法选”。',
        microCheck: {
          question: '按萨特的说法，“我害怕选错所以干脆躺平听别人安排”算不算放弃自由？',
          options: [
            {
              label: '不算放弃——你依然自由地“选择了听别人安排”，且须为这个放弃承担后果',
              isCorrect: true,
              explanation: '你永远逃不开选择权；把方向盘递给他人，本身就是你亲自踩下的油门。',
            },
            {
              label: '算放弃，只要听别人的就再也不用对结果负责了',
              isCorrect: false,
              explanation: '萨特尖锐地将这种“借口脱责”称为典型的自欺。',
            },
          ],
        },
      },
      {
        id: 'sar-3',
        marker: '导读精析 III',
        heading: '选择自己时，你也在为全人类立法',
        chinese:
          '很多人误以为存在主义鼓励自私任性：“既然没有标准，那我想干嘛就干嘛？”萨特立刻严厉纠偏——恰恰相反！当你认真选择结婚、撒谎或参加抵抗时，你的行动实际上是在向世界大声示范：**“我认可这样的活法对人是值得的。”** 因此我们的肩上压着一种深沉的“焦灼”（Angoisse），因为我们每一次拍板都在悄悄重写全人类的形象。',
        original:
          '« En se choisissant, il choisit tous les hommes. »',
        originalLang: '法语',
        keySentence: '我们每一次拍板，都在悄悄为全人类树立示范。',
        logicBreakdown: {
          premise: '每个人都在用实际选择公开宣示某种“值得过的生活”价值。',
          inference: '这份示范力量绝不只影响自己，而是悄悄塑造了整个人类的价值空气。',
          conclusion: '存在主义不仅不鼓吹虚无摆烂，反倒蕴含着康德式极严苛的普世责任伦理。',
        },
        keyWords: [
          {
            word: '焦灼 / 责任焦虑',
            original: 'angoisse',
            nuance: '区别于害怕具体危险的恐惧（fear），是对“一切后果竟全落在我自由肩上”的颤栗。',
          },
        ],
        hiddenTarget: '回击基督教评论家与马克思主义者对存在主义“只会制造颓废自私”的猛烈围攻。',
      },
      {
        id: 'sar-4',
        marker: '导读精析 IV',
        heading: '你是你全部行动的总和，别再藏进“未兑现潜力”',
        chinese:
          '人们总爱用虚无缥缈的“梦想”安慰自己：“虽然我这辈子没写出一页好书，但我心里其实是个伟大作家。”萨特毫不留情地撕下这层温情面纱——**除了你在现实里真正做出来的行动之外，你什么都不是！** 懦夫不是天生基因写死懦弱，而是靠一次次逃避把自己做成了懦夫；而此刻他依然保留着转身站起的自由。',
        original:
          '« L’homme n’est rien d’autre que son projet… que l’ensemble de ses actes. »',
        originalLang: '法语',
        keySentence: '除了你在现实里真正做出来的行动之外，你什么都不是。',
        logicBreakdown: {
          premise: '未经行动兑现的空想与自我感觉，没有任何现实存在分量。',
          inference: '人格既不靠过往标签钉死，也不靠嘴上宏愿美化。',
          conclusion: '这既是冷峻的清算，也是极度振奋的希望：只要还活着，下一刻仍可重写自己。',
        },
        keyWords: [
          {
            word: '筹划 / 投射',
            original: 'projet',
            nuance: '意为不断把自己“抛向未来目标”并在实际行动中亲手成形的生命蓝图。',
          },
        ],
        hiddenTarget: '直接扇醒沉迷空想与自我感动的[[bad-faith|自欺]]心态。',
      },
    ],
  },
  {
    id: 'arendt-eichmann',
    title: '平庸之恶：当普通人停止了思考',
    workTitle: '《艾希曼在耶路撒冷》短引精析',
    originalWorkTitle: 'Eichmann in Jerusalem (1963)',
    philosopherId: 'arendt',
    authorName: '汉娜·阿伦特',
    eraId: 'contemporary-frontiers',
    period: '1963 年',
    difficulty: '进阶',
    estimatedMinutes: 13,
    originalLang: '英语 / 德语',
    copyrightMode: 'guided-excerpt',
    intro:
      '本篇属 20 世纪版权保护作品，采用合规短引 + 结构化论点精析方式呈现。1961 年耶路撒冷庭审现场，阿伦特原本以为会直面一头嗜血恶魔，却惊骇地看见一个满口官僚套话的平庸职员。',
    readingTips: '读的时候不妨自检：在日常生活、职场或社交媒体热搜里，有哪些“大家都是这么说的”正在悄悄替你关掉大脑？',
    relatedDecoderId: '1984-algorithm-society',
    passages: [
      {
        id: 'are-1',
        marker: '核心短引 I',
        heading: '玻璃亭里的震惊：恶魔并不狰狞',
        chinese:
          '坐在防弹玻璃亭里的阿道夫·艾希曼曾亲手调度数百万犹太人乘火车赴死，但半打精神科医生检查后都证明他“完全正常，甚至比医生还正常”。阿伦特惊骇地写下：他既不邪恶残暴，也不疯狂偏执——他身上最骇人的特征，正是那种**惊人的浅薄与彻底的缺乏思考**。',
        original:
          '“the banality of evil”',
        originalLang: '英语',
        keySentence: '他身上最骇人的特征，正是那种惊人的浅薄与彻底的缺乏思考。',
        logicBreakdown: {
          premise: '大众直觉认为制造史无前例屠杀的罪魁必然是青面獠牙的狂魔。',
          inference: '庭审实录却呈现出一个极度平庸、只关心升职加薪与把列车表排整齐的官僚。',
          conclusion: '现代最庞大的灾难往往并非出自恶魔激情，而诞生于[[banality-of-evil|平庸之恶]]。',
        },
        keyWords: [
          {
            word: '平庸之恶',
            original: 'banality of evil',
            nuance: '绝不是“把大屠杀轻描淡写成小事”，而是指出制造恶的动机可以极其平庸、毫无深度。',
          },
        ],
        hiddenTarget: '戳穿我们最舒适的心理防线：“只要我本性不坏、没有仇恨心，我就绝不可能参与系统性的恶。”',
      },
      {
        id: 'are-2',
        marker: '导读精析 II',
        heading: '陈词滥调语言：替良知打上的麻醉针',
        chinese:
          '阿伦特注意到一个令人毛骨悚然的细节：艾希曼根本说不出一句原创诚实的话，他满嘴都是“官方套话”“标准术语”与空洞口号（甚至把大屠杀包装成“最终解决”“迁移调度”）。语言并非仅仅用来传递信息——**陈词滥调筑起了一道高墙，挡住了现实中活生生的血肉与他人的痛苦。**',
        original:
          '“Clichés, stock phrases, adherence to conventional, standardized codes…”',
        originalLang: '英语',
        keySentence: '陈词滥调筑起了一道高墙，挡住了现实中活生生的血肉与他人的痛苦。',
        logicBreakdown: {
          premise: '官僚委婉语与陈词滥调将具体的杀人事件翻译成抽象的“效率与指标”。',
          inference: '人一旦习惯躲在标准化套话背后，就不必直面真实受害者的面孔。',
          conclusion: '语言的麻木与空洞化，正是社会滑向集体冷血的危险前奏。',
        },
        keyWords: [
          {
            word: '无思想性',
            original: 'thoughtlessness',
            nuance: '不同于笨或没学历，是指彻底放弃站在另一个人的位置上想象其处境的能力。',
          },
        ],
        hiddenTarget: '警醒现代技术与企业管理语境中泛滥的“降本增效、优化、指标”等去人格化词汇。',
        microCheck: {
          question: '阿伦特笔下的“缺乏思考（thoughtlessness）”究竟是指什么？',
          options: [
            {
              label: '躲在套话与规章背后，拒绝站在他者处境里独立反思自身行为后果',
              isCorrect: true,
              explanation: '艾希曼执行调度极其“聪明高效”，他丧失的不是智商，而是道德换位与内在自问。',
            },
            {
              label: '数学不好、算不清火车发车时间',
              isCorrect: false,
              explanation: '恰恰因为他在工具效率上极其精明却放弃了价值反思，这种平庸才格外可怕。',
            },
          ],
        },
      },
      {
        id: 'are-3',
        marker: '导读精析 III',
        heading: '把“服从”拆开：在政治世界里没有纯粹服从',
        chinese:
          '面对艾希曼反复辩解“我只是在忠实履行上级指令、甚至背诵康德法律义务”，阿伦特给出了一记震耳欲聋的政治哲学重击：**在政治领域里，服从与支持其实是一回事。** 一个有独立判断力的成年人不是幼童——当你持续服从一套非正义命令并维持其运转时，你就是在用行动投票支持它。',
        original:
          '“In politics, obedience and support are the same.”',
        originalLang: '英语',
        keySentence: '在政治领域里，服从与支持其实是一回事。',
        logicBreakdown: {
          premise: '现代分工制度常借“我就一打螺丝/执行流程的”替参与者洗白责任。',
          inference: '若无人配合执行，最疯狂的命令也不过是一张废纸。',
          conclusion: '在公共伦理法庭上，“我只是按规章办事”绝不构成免除个人道德责任的挡箭牌。',
        },
        keyWords: [
          {
            word: '积极生活',
            original: 'Vita Activa',
            nuance: '提醒每个公民都不能只埋头谋生（劳动/工作），还必须参与判断并守护[[vita-activa|公共行动]]空间。',
          },
        ],
        hiddenTarget: '直接驳斥艾希曼对康德[[categorical-imperative|绝对命令]]的恶劣扭曲——康德从不叫人盲从暴君法律。',
      },
      {
        id: 'are-4',
        marker: '导读精析 IV',
        heading: '思考本身就是最寂静却最坚韧的防线',
        chinese:
          '后来在《精神生活》中，阿伦特继续追问：思考到底能不能阻止作恶？她给出极为清醒的回答——思考虽不能自动算出所有完美方案，但在“人人都被裹挟着往前冲”的危机时刻，**哪怕只是停下来在心里与自己展开一场诚实的对话，问一句“我愿不愿意和一个做过这种事的自己共处一生”，就能生出拒绝随波逐流的道德免疫力。**',
        original:
          '“Could the activity of thinking as such be among the conditions that make men abstain from evil-doing?”',
        originalLang: '英语',
        keySentence: '我愿不愿意和一个做过这种事的自己共处一生？',
        logicBreakdown: {
          premise: '危机时刻，社会旧规则与大多数人共识可能在一夜之间集体翻转。',
          inference: '唯有在内在自我对话中保持诚实的人，才不至于被风向瞬间裹挟。',
          conclusion: '持续而清醒的哲学自省（正如苏格拉底所践行），是黑暗年代公民最后的道德免疫系统。',
        },
        keyWords: [
          {
            word: '二合一的内在对话',
            original: 'two-in-one',
            nuance: '苏格拉底式的良知定义：你随时都可以逃离别人的目光，却永远逃不开回家后独处时的自己。',
          },
        ],
        hiddenTarget: '把全书沉痛的警示转化为今天每个普通人立刻就能践行的每日良知操练。',
      },
    ],
  },
];

export const CLASSIC_READINGS: ClassicReading[] = [
  ...PHILOSOPHY_READINGS,
  ...RESONANCE_READINGS,
];

export const CLASSIC_READING_MAP: Record<string, ClassicReading> = Object.fromEntries(
  CLASSIC_READINGS.map((r) => [r.id, r]),
);

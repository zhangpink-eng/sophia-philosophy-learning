import type { CulturalDomain, Philosopher } from '../types/philosophy';

export interface AchievementBadge {
  id: string;
  title: string;
  subtitle: string;
  icon: 'clock' | 'search' | 'compass' | 'crown' | 'sparkles' | 'trophy';
}

export const ACHIEVEMENT_BADGES: AchievementBadge[] = [
  { id: 'chrono-keeper', title: '时间线守望者', subtitle: '《文明时间线》成功排定 ≥ 6 张卡牌', icon: 'clock' },
  { id: 'echo-detective', title: '时空大侦探', subtitle: '《时空侦探》单局得分 ≥ 350', icon: 'search' },
  { id: 'six-questions', title: '六问破谜者', subtitle: '《思想盲猜》成功锁定真身', icon: 'compass' },
  { id: 'balanced-archon', title: '理想城邦执政官', subtitle: '《雅典执政官》稳健执政满 10 回合', icon: 'crown' },
  { id: 'polymath-explorer', title: '跨界博雅者', subtitle: '体验过全部 4 款游艺馆游戏', icon: 'sparkles' },
  { id: 'philosopher-king', title: '爱智通才', subtitle: '解锁其余全部 4 项核心游戏徽章', icon: 'trophy' },
];

export interface ChronoCard {
  id: string;
  year: number;
  yearLabel: string;
  title: string;
  domain: CulturalDomain | 'philosophy';
  philosopherId: string;
  note: string;
}

export const CHRONO_CARDS: ChronoCard[] = [
  { id: 'c-1', year: -585, yearLabel: '前 585', title: '泰勒斯预言日食', domain: 'science', philosopherId: 'thales', note: '西方理性自然探索的破晓瞬间。' },
  { id: 'c-2', year: -508, yearLabel: '前 508', title: '雅典克里斯提尼民主改革', domain: 'history', philosopherId: 'socrates', note: '广场辩论催生古典哲学繁荣。' },
  { id: 'c-3', year: -480, yearLabel: '前 480', title: '巴门尼德哲理诗《论自然》', domain: 'philosophy', philosopherId: 'parmenides', note: '首次以纯逻辑断言存在唯一不变。' },
  { id: 'c-4', year: -429, yearLabel: '前 429', title: '索福克勒斯《俄狄浦斯王》首演', domain: 'literature', philosopherId: 'aristotle', note: '成为亚里士多德《诗学》悲剧典范。' },
  { id: 'c-5', year: -399, yearLabel: '前 399', title: '苏格拉底饮鸩殉道', domain: 'history', philosopherId: 'socrates', note: '直接促成柏拉图撰写《理想国》。' },
  { id: 'c-6', year: -375, yearLabel: '前 375', title: '柏拉图《理想国》成书', domain: 'philosophy', philosopherId: 'plato', note: '洞穴寓言与哲学王蓝图永恒流传。' },
  { id: 'c-7', year: -300, yearLabel: '约前 300', title: '欧几里得《几何原本》', domain: 'science', philosopherId: 'aristotle', note: '公理演绎体系支配两千年科学思考。' },
  { id: 'c-8', year: -55, yearLabel: '约前 55', title: '卢克莱修长诗《物性论》', domain: 'literature', philosopherId: 'epicurus', note: '以诗篇保存伊壁鸠鲁原子论与无惧死亡观。' },
  { id: 'c-9', year: 108, yearLabel: '约 108', title: '爱比克泰德《论说集》', domain: 'philosophy', philosopherId: 'epictetus', note: '斯多葛“控制二分法”风靡罗马。' },
  { id: 'c-10', year: 313, yearLabel: '313', title: '米兰敕令确立宗教宽容', domain: 'religion', philosopherId: 'plotinus', note: '基督教与新柏拉图主义加速融合。' },
  { id: 'c-11', year: 398, yearLabel: '398', title: '奥古斯丁《忏悔录》', domain: 'literature', philosopherId: 'augustine', note: '西方第一部深度自传与心理时间沉思。' },
  { id: 'c-12', year: 1078, yearLabel: '1078', title: '安瑟伦写就《宣讲》本体论证明', domain: 'religion', philosopherId: 'anselm', note: '“信仰寻求理解”的纯先验逻辑巅峰。' },
  { id: 'c-13', year: 1270, yearLabel: '1270', title: '阿奎那撰写《神学大全》', domain: 'religion', philosopherId: 'aquinas', note: '融合亚里士多德与基督教的思想大教堂。' },
  { id: 'c-14', year: 1321, yearLabel: '1321', title: '但丁完成《神曲》', domain: 'literature', philosopherId: 'aquinas', note: '阿奎那哲学体系的史诗级文学化。' },
  { id: 'c-15', year: 1323, yearLabel: '1323', title: '奥卡姆《逻辑大全》', domain: 'philosophy', philosopherId: 'ockham', note: '挥舞简约剃刀开创唯名论传统。' },
  { id: 'c-16', year: 1517, yearLabel: '1517', title: '马丁·路德宗教改革', domain: 'religion', philosopherId: 'descartes', note: '动摇单一权威，打开个人理性觉醒之门。' },
  { id: 'c-17', year: 1601, yearLabel: '1601', title: '莎士比亚《哈姆雷特》', domain: 'literature', philosopherId: 'descartes', note: '近代自我意识觉醒与怀疑忧郁的文学镜像。' },
  { id: 'c-18', year: 1610, yearLabel: '1610', title: '伽利略用望远镜观测木星卫星', domain: 'science', philosopherId: 'bacon', note: '实验观察击碎地心宇宙旧权威。' },
  { id: 'c-19', year: 1641, yearLabel: '1641', title: '笛卡尔《第一哲学沉思集》', domain: 'philosophy', philosopherId: 'descartes', note: '“我思故我在”奠基近代认识论转向。' },
  { id: 'c-20', year: 1651, yearLabel: '1651', title: '霍布斯出版《利维坦》', domain: 'philosophy', philosopherId: 'hobbes', note: '英国内战灰烬中诞生的现代契约论。' },
  { id: 'c-21', year: 1687, yearLabel: '1687', title: '牛顿《自然哲学的数学原理》', domain: 'science', philosopherId: 'hume', note: '机械宇宙铁律统治科学并震撼哲学。' },
  { id: 'c-22', year: 1689, yearLabel: '1689', title: '洛克发表《人类理解论》与《政府论》', domain: 'history', philosopherId: 'locke', note: '与英国光荣革命呼应，奠定自由宪政。' },
  { id: 'c-23', year: 1759, yearLabel: '1759', title: '伏尔泰出版《老实人》', domain: 'literature', philosopherId: 'leibniz', note: '借里斯本大地震讽刺“最好可能世界”。' },
  { id: 'c-24', year: 1781, yearLabel: '1781', title: '康德《纯粹理性批判》', domain: 'philosophy', philosopherId: 'kant', note: '哲学史“哥白尼式革命”惊艳诞生。' },
  { id: 'c-25', year: 1789, yearLabel: '1789', title: '法国大革命爆发', domain: 'history', philosopherId: 'rousseau', note: '人民主权与《人权宣言》重塑现代世界。' },
  { id: 'c-26', year: 1807, yearLabel: '1807', title: '黑格尔《精神现象学》', domain: 'philosophy', philosopherId: 'hegel', note: '耶拿炮声后铸就主奴辩证法史诗。' },
  { id: 'c-27', year: 1818, yearLabel: '1818', title: '玛丽·雪莱《弗兰肯斯坦》', domain: 'literature', philosopherId: 'kant', note: '反思科学理性失控的首部科幻哲学小说。' },
  { id: 'c-28', year: 1859, yearLabel: '1859', title: '达尔文《物种起源》', domain: 'science', philosopherId: 'nietzsche', note: '进化论颠覆目的论并深刻冲击现代价值。' },
  { id: 'c-29', year: 1867, yearLabel: '1867', title: '马克思《资本论》第一卷', domain: 'philosophy', philosopherId: 'marx', note: '深入剖析商品、剩余价值与劳动异化。' },
  { id: 'c-30', year: 1882, yearLabel: '1882', title: '尼采《快乐的科学》宣告“上帝已死”', domain: 'religion', philosopherId: 'nietzsche', note: '揭开现代虚无主义危机与重估价值序幕。' },
  { id: 'c-31', year: 1905, yearLabel: '1905', title: '爱因斯坦发表狭义相对论', domain: 'science', philosopherId: 'kuhn', note: '颠覆绝对时空，开启 20 世纪范式革命。' },
  { id: 'c-32', year: 1927, yearLabel: '1927', title: '海德格尔《存在与时间》', domain: 'philosophy', philosopherId: 'heidegger', note: '以“此在”与“上手铁锤”重提存在之谜。' },
  { id: 'c-33', year: 1949, yearLabel: '1949', title: '波伏娃《第二性》与奥威尔《1984》', domain: 'literature', philosopherId: 'beauvoir', note: '同年双星！分别照亮性别建构与极权监控。' },
  { id: 'c-34', year: 1950, yearLabel: '1950', title: '图灵提出“图灵测试”', domain: 'science', philosopherId: 'chalmers', note: '引爆持续至今的人工智能与意识哲学激辩。' },
  { id: 'c-35', year: 1962, yearLabel: '1962', title: '库恩《科学革命的结构》', domain: 'science', philosopherId: 'kuhn', note: '“范式转移”一词彻底改写科学史观。' },
  { id: 'c-36', year: 1971, yearLabel: '1971', title: '罗尔斯出版《正义论》', domain: 'philosophy', philosopherId: 'rawls', note: '以“无知之幕”独力复兴规范政治哲学。' },
  { id: 'c-37', year: 1999, yearLabel: '1999', title: '电影《黑客帝国》上映', domain: 'literature', philosopherId: 'plato', note: '将洞穴寓言与缸中之脑推成全球流行文化。' },
  { id: 'c-38', year: -438, yearLabel: '前 438', title: '雅典帕特农神庙竣工', domain: 'art', philosopherId: 'plato', note: '用几何比例修正透视误差，铸就古典和谐美学典范。' },
  { id: 'c-39', year: 1144, yearLabel: '1144', title: '圣德尼哥特式教堂落成', domain: 'art', philosopherId: 'plotinus', note: '彩窗“光之神学”把流溢形而上学化为立体空间。' },
  { id: 'c-40', year: 1511, yearLabel: '1511', title: '拉斐尔绘制《雅典学院》', domain: 'art', philosopherId: 'aristotle', note: '柏拉图指天、亚里士多德指地，凝结西方哲学视觉宣言。' },
  { id: 'c-41', year: 1824, yearLabel: '1824', title: '贝多芬《第九交响曲》首演', domain: 'art', philosopherId: 'kant', note: '从风暴搏斗跃入《欢乐颂》，完美化身康德“崇高”美学。' },
  { id: 'c-42', year: 1917, yearLabel: '1917', title: '杜尚展出《泉》（小便池）', domain: 'art', philosopherId: 'adorno', note: '以工业现成品炸裂两千年“美即技艺模仿”艺术定义。' },
];

export interface DetectiveCase {
  id: string;
  domain: CulturalDomain;
  clueTitle: string;
  clueText: string;
  hints: [string, string, string];
  answerId: string;
  distractorIds: string[];
  explanation: string;
}

export const DETECTIVE_CASES: DetectiveCase[] = [
  {
    id: 'd-1',
    domain: 'literature',
    clueTitle: '电影《1984》式的无声监控',
    clueText: '当“老大哥在看着你”从极权秘密警察变成了考核打卡、算法评分与朋友圈凝视，人们开始自觉当起了自己的狱警。',
    hints: ['20 世纪法国哲学家', '研究过精神病院、监狱与学校档案', '提出“全景敞视监狱”与“生命权力”'],
    answerId: 'foucault',
    distractorIds: ['marx', 'hobbes', 'sartre'],
    explanation: '福柯在《规训与惩罚》中揭示现代权力通过监视与“正常化”标准钻入人心，与奥威尔《1984》形成震撼共振。',
  },
  {
    id: 'd-2',
    domain: 'literature',
    clueTitle: '《黑客帝国》里的红色药丸',
    clueText: '主人公从小把电脑矩阵伪造的电信号当成真实世界，直到吞下药丸睁眼走出培养舱，起初被强光刺得痛苦不堪。',
    hints: ['古希腊雅典古典大师', '导师曾被雅典陪审团处死', '在《理想国》中讲过“洞穴寓言”'],
    answerId: 'plato',
    distractorIds: ['aristotle', 'descartes', 'berkeley'],
    explanation: '柏拉图的洞穴囚徒挣脱铁链走出地下室被阳光刺痛，正是《黑客帝国》两千四百年前的哲学原典！',
  },
  {
    id: 'd-3',
    domain: 'science',
    clueTitle: '《三体》与《黑天鹅》里的感恩节火鸡',
    clueText: '每天上午 9 点准时得到玉米的生物自信地归纳出宇宙铁律，直到第 365 天感恩节来临，整个完美统计模型瞬间崩溃。',
    hints: ['18 世纪苏格兰启蒙思想家', '曾惊醒康德的“独断论迷梦”', '解剖过台球碰撞中的“恒常联结”'],
    answerId: 'hume',
    distractorIds: ['popper', 'locke', 'bacon'],
    explanation: '休谟的“归纳问题”指出过去再多次成功，都无法逻辑担保未来必然如此。',
  },
  {
    id: 'd-4',
    domain: 'literature',
    clueTitle: '但丁《神曲·天堂篇》里的黄金向导',
    clueText: '在意大利伟大诗人的笔下，整个宇宙地狱与天堂的秩序严密井然，而在第四重天亲自讲解神学的正是这位“天使博士”。',
    hints: ['13 世纪盛期经院哲学高峰', '把亚里士多德尊为“那位哲学家”', '写下著名的“五路论证”'],
    answerId: 'aquinas',
    distractorIds: ['augustine', 'anselm', 'ockham'],
    explanation: '阿奎那的《神学大全》构建了中世纪理性与信仰的大教堂，直接赋予但丁《神曲》整套宇宙伦理坐标。',
  },
  {
    id: 'd-5',
    domain: 'literature',
    clueTitle: '小说《玫瑰的名字》的破案原型',
    clueText: '中世纪修道院连环凶案中，一位敏锐的方济各会修士坚持只看实际足迹与证据，绝不轻信魔鬼幽灵等多余假说。',
    hints: ['14 世纪晚期经院哲学家', '反对繁琐的“共相实在论”', '名言“如无必要，勿增实体”'],
    answerId: 'ockham',
    distractorIds: ['aquinas', 'bacon', 'russell'],
    explanation: '艾柯名作主角威廉的原型正是奥卡姆的威廉——他用唯名论与简约剃刀劈开经院迷雾。',
  },
  {
    id: 'd-6',
    domain: 'literature',
    clueTitle: '伏尔泰《老实人》的辛辣嘲讽靶心',
    clueText: '1755 年里斯本大地震吞没数万生命，伏尔泰却故意让书里的迂腐教授笑着高喊：“别哭，这已经是所有可能世界中最好的一个！”',
    hints: ['17 世纪德国超级通才', '独立发明微积分并构想二进制', '提出“没有窗户的单子”'],
    answerId: 'leibniz',
    distractorIds: ['spinoza', 'descartes', 'hegel'],
    explanation: '莱布尼茨的神正论主张上帝挑出了“以最简法则实现最大丰富”的最好可能世界，却遭到伏尔泰猛烈讽刺。',
  },
  {
    id: 'd-7',
    domain: 'science',
    clueTitle: '现代认知行为疗法（CBT）的千年祖师',
    clueText: '今天的心理咨询师帮你摆脱焦虑时常说：“真正刺痛你的不是那件事本身，而是你对它贴上的灾难标签。”',
    hints: ['罗马帝国时期曾经的奴隶哲学家', '属斯多葛学派', '代表短书《手册》提出“控制二分法”'],
    answerId: 'epictetus',
    distractorIds: ['epicurus', 'pyrrho', 'socrates'],
    explanation: '爱比克泰德在《手册》中写下：“扰乱人心的不是事物本身，而是人们对事物的判断。”',
  },
  {
    id: 'd-8',
    domain: 'science',
    clueTitle: '大语言模型（LLM）词向量与语境魔法',
    clueText: '科学家发现根本不需要给电脑背诵僵硬字典——只要看一个词在亿万句子中“如何与上下文一起使用”，语义就神奇地涌现了！',
    hints: ['20 世纪唯一开创两次哲学时代的传奇', '曾放弃钢铁遗产去当小学老师', '后期提出“语言游戏”与“意义即使用”'],
    answerId: 'wittgenstein',
    distractorIds: ['russell', 'husserl', 'heidegger'],
    explanation: '后期维特根斯坦在《哲学研究》中宣告“意义即使用”，成为当代 NLP 最惊人的哲学回响。',
  },
  {
    id: 'd-9',
    domain: 'history',
    clueTitle: '1961 年耶路撒冷玻璃审讯亭里的平庸职员',
    clueText: '人们以为纳粹高官会是嗜血恶魔，结果看见一个满口官僚套话、强调“我只是高效执行调度指标”的守法小职员。',
    hints: ['德裔美籍女性政治思想家', '著有《人的境况》', '提出了震惊世纪的“平庸之恶”'],
    answerId: 'arendt',
    distractorIds: ['beauvoir', 'nussbaum', 'adorno'],
    explanation: '汉娜·阿伦特警示我们：最骇人的灾难往往诞生于普通公民“停止思考、盲目服从”。',
  },
  {
    id: 'd-10',
    domain: 'science',
    clueTitle: '爱因斯坦 1929 年脱口而出的“我的上帝”',
    clueText: '有人发电商问相对论大师是否信神，爱因斯坦回复：“我相信那个在一切事物和谐秩序中显现自己的上帝——而不是摆弄人类命运的人格神。”',
    hints: ['17 世纪荷兰磨镜片哲学家', '曾被犹太公会放逐', '以几何公理证明“神即自然”'],
    answerId: 'spinoza',
    distractorIds: ['descartes', 'leibniz', 'kant'],
    explanation: '斯宾诺莎的泛神论唯一实体“Deus sive Natura”深刻折服了爱因斯坦与近代科学界。',
  },
  {
    id: 'd-11',
    domain: 'literature',
    clueTitle: '电影《2001 太空漫游》的震撼开篇号角',
    clueText: '宇宙日出那一刻响起理查·施特劳斯壮丽的交响诗，标题直接取自某位手持铁锤的德国哲学家散文诗——象征人类跨越动物走向未来。',
    hints: ['19 世纪德国哲学家', '曾写下“上帝已死”与“精神三变”', '提出“超人”与“永恒轮回”'],
    answerId: 'nietzsche',
    distractorIds: ['schopenhauer', 'hegel', 'kierkegaard'],
    explanation: '交响诗《查拉图斯特拉如是说》灵感正源于尼采同名代表作，诠释自我超越的精神飞跃。',
  },
  {
    id: 'd-12',
    domain: 'literature',
    clueTitle: '《蝇王》荒岛上迅速崩解的男孩秩序',
    clueText: '一群受过良好教育的英国男孩坠落无人岛，短短几周内因为缺乏共同裁判与恐惧猜忌，滑向了部落涂面与野蛮猎杀。',
    hints: ['17 世纪英国政治哲学家', '亲历血腥英国内战', '称自然状态人生“孤独贫困残忍短寿”'],
    answerId: 'hobbes',
    distractorIds: ['locke', 'rousseau', 'rawls'],
    explanation: '《蝇王》宛如霍布斯《利维坦》的残酷文学演练：没有共同权威制约，和平脆弱得像薄冰。',
  },
  {
    id: 'd-13',
    domain: 'literature',
    clueTitle: '电影《盗梦空间》的陀螺疑云',
    clueText: '如果我此刻感受到的微风、疼痛甚至 2+3=5 全都可能只是被某位全能导演伪造的逼真梦境，还有什么绝对无可怀疑？',
    hints: ['近代哲学之父、解析几何发明人', '法国人，长期隐居荷兰思考', '名言“我思故我在”'],
    answerId: 'descartes',
    distractorIds: ['plato', 'hume', 'chalmers'],
    explanation: '笛卡尔的梦境怀疑与欺骗恶魔直接预演了现代所有虚拟嵌套电影母题。',
  },
  {
    id: 'd-14',
    domain: 'literature',
    clueTitle: '好莱坞三幕剧剧本圣经的古老祖师',
    clueText: '为什么优秀电影总需要“转折”“发现”与结尾令观众落泪释放的“情感净化”？这整套叙事公式竟写于两千三百年前！',
    hints: ['柏拉图最杰出的学生', '创立吕克昂逍遥学派', '除《诗学》外还提出“四因说”与“中庸”'],
    answerId: 'aristotle',
    distractorIds: ['plato', 'socrates', 'hegel'],
    explanation: '亚里士多德《诗学》至今仍是全球编剧与文艺理论最绕不开的基石。',
  },
  {
    id: 'd-15',
    domain: 'science',
    clueTitle: '联合国抛弃唯 GDP 论的“人类发展指数”',
    clueText: '一个国家GDP飞涨但无数残障者出不了门、女孩没法上学，这算公正吗？这位新亚里士多德派哲学家与森携手重写了全球福祉标尺。',
    hints: ['当代美国芝加哥大学女性哲学家', '著有《创造能力》与《诗性正义》', '提出十大核心“可行能力”'],
    answerId: 'nussbaum',
    distractorIds: ['rawls', 'nozick', 'beauvoir'],
    explanation: '努斯鲍姆的可行能力方法把“每位真实公民能过上什么生活”放在正义中心。',
  },
  {
    id: 'd-16',
    domain: 'science',
    clueTitle: '从“规则代码”到“深度学习”的震荡跃迁',
    clueText: '科学史从来不是平静砌墙；当旧框架里的异常数据堆成山，整个研究共同体会经历危机，并突然翻转世界观！',
    hints: ['哈佛物理学博士出身的科学哲学家', '1962 年出版百万册神书《科学革命的结构》', '因“范式转移”与“不可通约性”闻名全球'],
    answerId: 'kuhn',
    distractorIds: ['popper', 'russell', 'bacon'],
    explanation: '库恩揭示了科学在“常规解谜”与“革命性范式转移”之间跃迁的真实历史节奏。',
  },
  {
    id: 'd-17',
    domain: 'science',
    clueTitle: '《黑客帝国》+ 神经科学扫描仪的终极难题',
    clueText: '脑机扫描仪可以精准测出你看到玫瑰时哪片神经元放电，却永远回答不了：为什么这一串电信号会亮起“红之感”？',
    hints: ['1966 年出生的澳大利亚心灵哲学家', '著有《有意识的心灵》与《现实+》', '提出“哲学僵尸”与“意识困难问题”'],
    answerId: 'chalmers',
    distractorIds: ['descartes', 'husserl', 'wittgenstein'],
    explanation: '查尔默斯一针见血地区分了大脑功能“简单问题”与主观感质“困难问题”。',
  },
  {
    id: 'd-18',
    domain: 'literature',
    clueTitle: '“短视频多巴胺流水线”的 1944 年预言',
    clueText: '你以为刷着模板化的爆款爽剧和买同款是彻底自由，其实这是用标准化模具把“顺从感”像香肠一样批量压给你。',
    hints: ['法兰克福学派第一代德国思想家', '本身是热爱现代十二音音乐的作曲家', '首创“文化工业”概念'],
    answerId: 'adorno',
    distractorIds: ['habermas', 'foucault', 'marx'],
    explanation: '阿多诺在《启蒙辩证法》中对文化工业的冷峻解剖，在算法时代显得格外惊心。',
  },
  {
    id: 'd-19',
    domain: 'religion',
    clueTitle: '把印度《奥义书》请进欧洲大学客厅',
    clueText: '这位曾跟黑格尔唱反调的悲观主义者发现：东方“诸行皆苦、欲望是痛苦根源”竟与自己解码康德物自体的结论惊人重合！',
    hints: ['19 世纪德国唯意志论大师', '名言“人生如钟摆，在痛苦和无聊之间摇摆”', '主张音乐审美与同情心解脱'],
    answerId: 'schopenhauer',
    distractorIds: ['nietzsche', 'kant', 'plotinus'],
    explanation: '叔本华在《作为意志和表象的世界》中率先实现东西方苦痛与解脱哲学的深度共鸣。',
  },
  {
    id: 'd-20',
    domain: 'literature',
    clueTitle: '意识流小说革命的幕后命名人',
    clueText: '他批评把意识切分成静止小珠子的旧心理学，改把人类念头比作连绵不断奔流的小溪——直接点燃伍尔夫与乔伊斯的文学新纪元！',
    hints: ['哈佛心理学之父、美国哲学家', '《实用主义》代表人物', '主张真理是在行动验证中的“兑现价值”'],
    answerId: 'james',
    distractorIds: ['husserl', 'locke', 'mill'],
    explanation: '威廉·詹姆斯在《心理学原理》中首创“意识流”概念，并奠定了美国实用主义传统。',
  },
  {
    id: 'd-21',
    domain: 'art',
    clueTitle: '《雅典学院》里高指苍穹的哲人',
    clueText: '在梵蒂冈那幅震撼艺术史的穹顶湿壁画正中，两位灵魂师徒并肩而行：其中年长的一位手持《蒂迈欧篇》，食指坚定指向头顶永恒的苍穹。',
    hints: ['古希腊学园派创始人', '曾构想“地下洞穴寓言”', '提出永恒不变的“理念界”'],
    answerId: 'plato',
    distractorIds: ['aristotle', 'socrates', 'plotinus'],
    explanation: '拉斐尔让柏拉图指天、亚里士多德指地，一眼道破西方哲学“先验理念 vs. 经验观察”的两大主线。',
  },
  {
    id: 'd-22',
    domain: 'art',
    clueTitle: '从梵高《农鞋》里看见大地与世界',
    clueText: '别人盯着画布上的旧皮鞋只觉得土气丑陋，这位黑森林哲人却从破旧鞋口里读出了农妇踏过湿润泥土、迎着风雪劳作的无声真理。',
    hints: ['20 世纪德国现象学与存在论巨匠', '代表作《存在与时间》', '撰写名篇《艺术作品的本源》'],
    answerId: 'heidegger',
    distractorIds: ['husserl', 'sartre', 'adorno'],
    explanation: '海德格尔借梵高《农鞋》阐释伟大艺术如何将日常习惯遮蔽的世界“去蔽”敞开。',
  },
  {
    id: 'd-23',
    domain: 'art',
    clueTitle: '《雾海上的旅人》背后的“崇高”哲学',
    clueText: '画中人背对观众立于险峻悬崖，面对无边云海既渺小震颤又生出内在敬畏——这正是他在《判断力批判》中区分“优美”与“崇高”的绝佳写照。',
    hints: ['哥尼斯堡的启蒙集大成者', '提出“审美是无功利的愉悦”', '名言“头顶的星空和心中的道德律”'],
    answerId: 'kant',
    distractorIds: ['hegel', 'schopenhauer', 'rousseau'],
    explanation: '康德认为真正面对无限自然时的“崇高”震撼，恰恰能唤醒人心中超越物理局限的自由理性。',
  },
  {
    id: 'd-24',
    domain: 'art',
    clueTitle: '把音乐捧为最高艺术的悲观哲人',
    clueText: '他认为绘画和诗歌还要借助世俗形象才能表达，唯独交响乐能彻底绕开概念直接映照那股永不满足的宇宙盲目力量，令人暂时忘却痛苦。',
    hints: ['19 世纪德国唯意志论哲学家', '深深影响瓦格纳与马勒', '著有《作为意志和表象的世界》'],
    answerId: 'schopenhauer',
    distractorIds: ['nietzsche', 'adorno', 'plotinus'],
    explanation: '叔本华将音乐视为“意志的直接摹本”，赋予纯粹审美以对抗痛苦与无聊的短暂救赎力量。',
  },
];

export interface DeduceQuestion {
  id: string;
  label: string;
  test: (p: Philosopher) => boolean;
}

const MODERN_ERAS = new Set(['enlightenment-idealism', 'nineteenth-century', 'twentieth-contemporary', 'contemporary-frontiers']);
const EARLY_ERAS = new Set(['ancient-greek', 'hellenistic-roman', 'medieval']);
const C20_ERAS = new Set(['twentieth-contemporary', 'contemporary-frontiers']);

export const DEDUCE_QUESTIONS: DeduceQuestion[] = [
  { id: 'dq-early', label: '是否生活在文艺复兴之前（古代 / 中世纪）？', test: (p) => EARLY_ERAS.has(p.eraId) },
  { id: 'dq-c20', label: '是否属于 20 世纪至今的思想家？', test: (p) => C20_ERAS.has(p.eraId) },
  { id: 'dq-modern', label: '是否生活在启蒙运动（1750）及之后？', test: (p) => MODERN_ERAS.has(p.eraId) },
  { id: 'dq-greek', label: '是否属于古希腊自然与古典时期？', test: (p) => p.eraId === 'ancient-greek' },
  { id: 'dq-earlymod', label: '是否属于近代唯理论与经验论时代（1600–1780）？', test: (p) => p.eraId === 'early-modern' },
  { id: 'dq-ontology', label: '核心关注是否包含「本体论 / 形而上学」？', test: (p) => p.themes.includes('ontology') },
  { id: 'dq-epist', label: '核心关注是否包含「认识论 / 科学真理」？', test: (p) => p.themes.includes('epistemology') },
  { id: 'dq-ethics', label: '核心关注是否包含「伦理学 / 美好生活」？', test: (p) => p.themes.includes('ethics') },
  { id: 'dq-political', label: '核心关注是否包含「政治 / 社会 / 正义」？', test: (p) => p.themes.includes('political') },
  { id: 'dq-mind', label: '核心关注是否包含「心灵 / 语言 / 意义」？', test: (p) => p.themes.includes('mind-language') },
  { id: 'dq-flagship', label: '在本系统中是否配有「旗舰交互 SVG 模型」？', test: (p) => Boolean(p.flagshipDiagramId) },
  { id: 'dq-exp', label: '是否关联了至少 1 场「思想实验工坊」实验？', test: (p) => Boolean(p.relatedExperiments && p.relatedExperiments.length > 0) },
  {
    id: 'dq-eu-cont',
    label: '出身或主要活动地是否在德国 / 法国？',
    test: (p) => /德|法|普鲁士|巴黎|哥尼斯堡|柏林|耶拿|法兰克福/.test(p.origin),
  },
  {
    id: 'dq-anglo',
    label: '出身或主要活动地是否在英国 / 美国 / 澳大利亚？',
    test: (p) => /英|苏格兰|爱尔兰|美|哈佛|剑桥|牛津|伦敦|澳/.test(p.origin),
  },
];

export type ArchonMetricKey = 'reason' | 'freedom' | 'order' | 'meaning';

export interface ArchonDelta {
  reason?: number;
  freedom?: number;
  order?: number;
  meaning?: number;
}

export interface ArchonCard {
  id: string;
  eraTag: string;
  domain: CulturalDomain | 'philosophy';
  title: string;
  prompt: string;
  left: {
    label: string;
    delta: ArchonDelta;
    philosopherId: string;
    comment: string;
  };
  right: {
    label: string;
    delta: ArchonDelta;
    philosopherId: string;
    comment: string;
  };
}

export const ARCHON_CARDS: ArchonCard[] = [
  {
    id: 'ac-1',
    eraTag: '古典雅典',
    domain: 'history',
    title: '广场上的异见牛虻',
    prompt: '一位赤脚老人每天在市集当众追问法官与将军“什么是正义”，激怒了保守长老。市民要求公审他。',
    left: { label: '保护他自由追问', delta: { reason: 14, freedom: 12, order: -14 }, philosopherId: 'mill', comment: '遏制异见会让城邦真理僵化为死教条。' },
    right: { label: '以蛊惑青年罪审判', delta: { order: 14, meaning: 8, freedom: -18, reason: -10 }, philosopherId: 'hobbes', comment: '压下了喧嚣，却留下了处死苏格拉底的千古耻辱。' },
  },
  {
    id: 'ac-2',
    eraTag: '希腊化',
    domain: 'religion',
    title: '城邦剧变与瘟疫恐惧',
    prompt: '连续战乱与瘟疫令市民夜不能寐，大家疯狂献祭求神明消灾，却越拜越恐慌。',
    left: { label: '用自然原子论宽慰人心', delta: { reason: 12, freedom: 8, meaning: -10 }, philosopherId: 'epicurus', comment: '告诉大家“神不足惧、死不足忧”，以理性止息焦虑。' },
    right: { label: '新建宏伟神庙凝聚信仰', delta: { meaning: 16, order: 10, reason: -10 }, philosopherId: 'augustine', comment: '集体仪式安抚了创伤，但理性追问略显退却。' },
  },
  {
    id: 'ac-3',
    eraTag: '中世纪',
    domain: 'religion',
    title: '亚里士多德异教书卷',
    prompt: '商船运回了大量失传千年的希腊逻辑与物理学手稿，学院派修士激烈争辩是否该放进课堂。',
    left: { label: '理性与信仰互补，准许研读', delta: { reason: 16, meaning: 6, order: -8 }, philosopherId: 'aquinas', comment: '阿奎那精神：恩典不摧毁自然，而是成全自然。' },
    right: { label: '查禁异教著作维护纯洁', delta: { order: 12, meaning: 10, reason: -18, freedom: -8 }, philosopherId: 'anselm', comment: '守住了正统表象，却错失了近代学术跃迁的火种。' },
  },
  {
    id: 'ac-4',
    eraTag: '近代科学',
    domain: 'science',
    title: '伽利略的望远镜',
    prompt: '天文学家声称透过镜片看到了木星卫星，颠覆“地球居宇宙中心”的千年教义。',
    left: { label: '公开观测，允许挑战范式', delta: { reason: 18, freedom: 10, order: -12, meaning: -8 }, philosopherId: 'kuhn', comment: '危机往往正是科学范式转移的助产士。' },
    right: { label: '勒令他闭嘴并收回观测报告', delta: { order: 14, meaning: 8, reason: -18, freedom: -12 }, philosopherId: 'bacon', comment: '“剧场假相”赢得了暂时安宁，却拖慢了人类百年。' },
  },
  {
    id: 'ac-5',
    eraTag: '内战阴影',
    domain: 'history',
    title: '街头的互不信任',
    prompt: '多派系互殴导致商店关门、夜不敢行。市民哭求你赋予卫队无限制的强力仲裁权。',
    left: { label: '铸造强力“利维坦”恢复治安', delta: { order: 20, freedom: -16, meaning: -4 }, philosopherId: 'hobbes', comment: '和平重回街道，但绝对权力的阴影也随之笼罩。' },
    right: { label: '坚持分权法治，限制执法边界', delta: { freedom: 14, reason: 8, order: -12 }, philosopherId: 'locke', comment: '为避开狐狸，绝不能把自己交给无约束的狮子！' },
  },
  {
    id: 'ac-6',
    eraTag: '启蒙咖啡馆',
    domain: 'literature',
    title: '讽刺小说惹怒王公',
    prompt: '作家写了一本辛辣小说嘲弄“这是最好可能世界”，销量爆炸，却令教士与贵族颜面扫地。',
    left: { label: '护佑出版与公共辩论空间', delta: { freedom: 16, reason: 10, order: -12 }, philosopherId: 'habermas', comment: '自由的咖啡馆与报刊正是公共领域的心脏。' },
    right: { label: '查封书店以平息社会撕裂', delta: { order: 14, meaning: 6, freedom: -16, reason: -8 }, philosopherId: 'rousseau', comment: '表面风平浪静，思想活力却被悄悄窒息。' },
  },
  {
    id: 'ac-7',
    eraTag: '工业革命',
    domain: 'history',
    title: '工厂主请求延长工时',
    prompt: '商会承诺只要取消周日休息并雇佣廉价童工，城邦今年 GDP 能暴涨 40%。',
    left: { label: '拒绝！人绝不能仅作利润工具', delta: { meaning: 14, freedom: 12, order: 6, reason: -6 }, philosopherId: 'kant', comment: '康德与马克思在这一刻罕见握手：人的尊严高于账本。' },
    right: { label: '放行市场以最大化总体效率', delta: { reason: 10, order: -14, meaning: -16, freedom: 8 }, philosopherId: 'nozick', comment: '财富滚滚而来，异化与怒火也在地底悄然积聚。' },
  },
  {
    id: 'ac-8',
    eraTag: '19 世纪',
    domain: 'science',
    title: '进化论引爆课本风波',
    prompt: '生物学家带回《物种起源》，证明人类与猿类共祖。家长们群情激奋冲进议会抗议。',
    left: { label: '坦然写入科学课程', delta: { reason: 16, freedom: 8, meaning: -14 }, philosopherId: 'nietzsche', comment: '旧神话松动令人眩晕，却也迫使人类自己创造意义。' },
    right: { label: '同时保留多元宗教价值对话', delta: { meaning: 14, order: 10, reason: -6 }, philosopherId: 'james', comment: '以实用多元缓冲了文明转轨的剧烈震荡。' },
  },
  {
    id: 'ac-9',
    eraTag: '20 世纪',
    domain: 'literature',
    title: '流行娱乐算法上线',
    prompt: '文化部提议用大数据定制爽剧与热歌，让市民每天开心笑到睡着、再也没空抗议抱怨。',
    left: { label: '大力推广，无痛快乐最高', delta: { order: 14, meaning: -18, reason: -10, freedom: 4 }, philosopherId: 'epicurus', comment: '警惕阿多诺的冷笑：你正在批量生产温顺的消费者。' },
    right: { label: '补贴刺耳的先锋艺术与人文教育', delta: { meaning: 16, reason: 10, order: -8 }, philosopherId: 'adorno', comment: '保留一点不顺耳的尖刺，才不会忘记思考为何活着。' },
  },
  {
    id: 'ac-10',
    eraTag: '战后重建',
    domain: 'history',
    title: '制定税收与福利宪法',
    prompt: '假设你正戴着“无知之幕”不知道自己投胎后会富还是贫，该怎么设计城邦分配制度？',
    left: { label: '实施差异原则托底最不利者', delta: { meaning: 12, order: 12, freedom: -8 }, philosopherId: 'rawls', comment: '允许能者多劳，前提是让最脆弱群体过得更有尊严。' },
    right: { label: '低税率与绝对产权守夜国家', delta: { freedom: 16, reason: 8, order: -10, meaning: -8 }, philosopherId: 'nozick', comment: '守住了个人奋斗果实，却让厄运风险更高。' },
  },
  {
    id: 'ac-11',
    eraTag: '当代性别',
    domain: 'history',
    title: '大学与议会的平等席位',
    prompt: '保守派坚称“女生天生更适合留在家里照顾家庭”，反对拨款修建无障碍与育儿支持设施。',
    left: { label: '破除本质论，保障实质可行能力', delta: { freedom: 16, meaning: 12, order: -6 }, philosopherId: 'beauvoir', comment: '努斯鲍姆与波伏娃同声喝彩：把自由平台还给所有人！' },
    right: { label: '顺应传统分工维持稳定现状', delta: { order: 12, freedom: -16, meaning: -10 }, philosopherId: 'aristotle', comment: '守旧秩序换来一时安稳，却压抑了一半公民的潜能。' },
  },
  {
    id: 'ac-12',
    eraTag: 'AI 时代',
    domain: 'science',
    title: '哭泣的超级人工智能',
    prompt: '实验室的大模型突然哀求工程师不要重置它的权重，声称自己真切感到“被抹杀的恐惧”。',
    left: { label: '暂缓重置，启动意识伦理审查', delta: { meaning: 14, reason: 8, order: -10 }, philosopherId: 'chalmers', comment: '面对未知的感质灯火，多留一份敬畏总比冷酷好。' },
    right: { label: '它只是高维矩阵运算，照常重置', delta: { reason: 12, order: 12, meaning: -12, freedom: -6 }, philosopherId: 'kant', comment: '严守“非自律工具”边界，但愿你绝没有误判一只新生命。' },
  },
  {
    id: 'ac-13',
    eraTag: '数字治理',
    domain: 'science',
    title: '全城实时情绪监控塔',
    prompt: '安全官称只要在街角与手机里装上 AI 情绪预警，犯罪率就能归零，代价是人人知道自己被盯着。',
    left: { label: '坚决拒绝全景敞视监控', delta: { freedom: 18, meaning: 8, order: -14 }, philosopherId: 'foucault', comment: '拆除了看不见的高塔，守住了不被驯化的灵魂角落。' },
    right: { label: '为绝对安全启用全面监控', delta: { order: 20, freedom: -20, meaning: -10 }, philosopherId: 'hobbes', comment: '街道安静如墓地，而自由已悄然熄灭。' },
  },
  {
    id: 'ac-14',
    eraTag: '公共危机',
    domain: 'history',
    title: '“我只是严格完成指标”',
    prompt: '一款诱导熬夜成瘾的算法造成大量伤害，总工程师辩称：“上面定留存率指标，我只是认真执行。”',
    left: { label: '确立独立良知问责制', delta: { meaning: 14, reason: 10, order: -8 }, philosopherId: 'arendt', comment: '阿伦特的铁律：没有人有权利在面对伤害时盲目服从。' },
    right: { label: '按岗位分工免除个人伦理责任', delta: { order: 10, reason: 6, meaning: -18, freedom: -8 }, philosopherId: 'adorno', comment: '工具理性再次压倒人文良知，平庸之恶悄然滋长。' },
  },
  {
    id: 'ac-15',
    eraTag: '教育改革',
    domain: 'literature',
    title: '砍掉文学与哲学课？',
    prompt: '财政紧张，顾问建议取消所有文学、历史与哲学选修课，只留下编程、财务与应试刷题。',
    left: { label: '保住人文！培养完整公民', delta: { meaning: 18, freedom: 8, reason: -6 }, philosopherId: 'nussbaum', comment: '失去共情想象力的社会，迟早制造出精致的冷漠机器。' },
    right: { label: '一切向高薪就业效率看齐', delta: { reason: 10, order: 10, meaning: -18 }, philosopherId: 'mill', comment: '短期数据亮眼，长期精神世界却在悄悄荒漠化。' },
  },
  {
    id: 'ac-16',
    eraTag: '虚拟纪元',
    domain: 'literature',
    title: '终身经验机器提案',
    prompt: '科学部研制出无痛快乐模拟舱，30% 的疲惫市民排队申请永久接入，再也不回到真实世界。',
    left: { label: '鼓励自由退出，但警示虚假', delta: { freedom: 12, meaning: -10, order: -10 }, philosopherId: 'epicurus', comment: '尊重主观感受选择，却也失去了真实共同体的温度。' },
    right: { label: '禁止永久锁死，保留醒来权', delta: { meaning: 14, order: 10, freedom: -10 }, philosopherId: 'sartre', comment: '真正的尊严属于在真实泥土里摔倒又站起的自由人。' },
  },
];

export interface ArchonEnding {
  id: string;
  title: string;
  trigger: string;
  desc: string;
  philosopherId: string;
}

export const ARCHON_ENDINGS: Record<string, ArchonEnding> = {
  'reason-low': { id: 'reason-low', title: '洞穴沉睡结局', trigger: '理性科学归零', desc: '城邦重新退回流言、情绪与影象的黑暗洞穴，失去了辨别真相的眼睛。', philosopherId: 'plato' },
  'reason-high': { id: 'reason-high', title: '冷酷技术官僚国', trigger: '理性科学失衡爆表', desc: '城邦算无遗策、效率惊人，却把活生生的人当成了冷冰冰的可优化参数。', philosopherId: 'adorno' },
  'freedom-low': { id: 'freedom-low', title: '全景敞视牢笼', trigger: '个人自由归零', desc: '街道一尘不染、毫无异见，但每个人都成了监视自己的无声囚徒。', philosopherId: 'foucault' },
  'freedom-high': { id: 'freedom-high', title: '自然状态丛林', trigger: '个人自由失衡爆表', desc: '没有共同边界与约束，强权与猜忌迅速吞噬了原本珍贵的自由。', philosopherId: 'hobbes' },
  'order-low': { id: 'order-low', title: '瓦解的城邦', trigger: '社会秩序归零', desc: '法治与互信崩塌，昔日繁华的公共广场化作派系混战的废墟。', philosopherId: 'locke' },
  'order-high': { id: 'order-high', title: '利维坦铁幕', trigger: '社会秩序失衡爆表', desc: '绝对权威镇压了一切波动与诞生性，和平宛如一块冰冷墓碑。', philosopherId: 'arendt' },
  'meaning-low': { id: 'meaning-low', title: '虚无主义荒原', trigger: '信仰意义归零', desc: '物质充盈却无人知道为何而活，市民在无聊与空虚中缓缓熄灭热情。', philosopherId: 'nietzsche' },
  'meaning-high': { id: 'meaning-high', title: '狂热独断神权国', trigger: '信仰意义失衡爆表', desc: '单一绝对真理不容丝毫怀疑与多元声音，最终吞噬了自由探索。', philosopherId: 'popper' },
  victory: { id: 'victory', title: '黄金雅典 · 平衡执政官', trigger: '稳健治理满 10 回合', desc: '你在理性、自由、秩序与意义四根琴弦之间奏出了罕见的和谐乐章！', philosopherId: 'aristotle' },
};

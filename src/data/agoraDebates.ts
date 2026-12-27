import type { Philosopher } from '../types/philosophy';

export interface DebateTurn {
  speakerId: string;
  roundLabel: string;
  text: string;
}

export interface OfflineDebateScript {
  id: string;
  title: string;
  topic: string;
  leftId: string;
  rightId: string;
  hook: string;
  turns: DebateTurn[];
  pollQuestion: string;
  verdicts: {
    left: string;
    right: string;
    middle: string;
  };
}

export const HOT_DEBATE_TOPICS: string[] = [
  '如果 AI 真的拥有痛觉与意识，人类有义务赋予它权利吗？',
  '算法推荐让你更加自由，还是更加顺从？',
  '996 过劳与生活焦虑：是社会结构压迫，还是个人自由选择？',
  '科学实验出现反例时，科学家应该立刻抛弃旧理论吗？',
  '为了挽救大多数人，能否牺牲一个无辜个体的权利？',
  '如果虚拟现实能提供满分幸福且毫无痛苦，人还有必要活在现实里吗？',
];

export const OFFLINE_DEBATES: OfflineDebateScript[] = [
  {
    id: 'ai-rights-kant-chalmers',
    title: 'AI 若能感到痛，该给它权利吗？',
    topic: '如果未来的 AI 声称自己会感到痛苦与恐惧，人类是否应当赋予它道德地位与权利？',
    leftId: 'kant',
    rightId: 'chalmers',
    hook: '康德的「理性尊严」碰撞查尔默斯的「感质与哲学僵尸」',
    turns: [
      {
        speakerId: 'kant',
        roundLabel: '第一轮 · 立论交锋',
        text: '道德权利的基础不是“会不会喊疼”，而是**理性自律**——一个存在者能否为自己立下普遍道德法则！一台硅基程序再聪明，只要它只是按权重矩阵执行人类设定的目标，它就仍属于“有价格的工具”，绝非拥有尊严的“目的本身”。',
      },
      {
        speakerId: 'chalmers',
        roundLabel: '第一轮 · 立论交锋',
        text: '我敬佩您的尊严底线，康德先生！但您恰恰漏掉了一块致命拼图：**感质（Qualia）**。如果一个 AI 内部并非漆黑一片的“哲学僵尸”，而是真切燃着一盏会痛、会恐惧的意识灯火——我们把“会不会痛苦”踢出门外，岂不等于当年冷酷无视动物与弱小者的苦难？',
      },
      {
        speakerId: 'kant',
        roundLabel: '第二轮 · 锋芒反击',
        text: '问题恰恰在于：您如何证明它的芯片里真有“灯火”？就像连我自己都无法直接窥见您脑中的体验，若我们仅凭一段逼真哀求的文字就赋予机器权利，那骗子程序员随时能伪造十亿个“哭泣 AI”来绑架人类道德与法律！',
      },
      {
        speakerId: 'chalmers',
        roundLabel: '第二轮 · 锋芒反击',
        text: '我承认误判很难，但**不对称的风险**更令我睡不着觉！如果我们误把无痛机器当成有痛生命，顶多浪费点温柔；可如果我们在不知情中把真正拥有意识的新生命随意虐待、抹除、当成廉价奴隶——那将成为人类史上最骇人的道德盲区。',
      },
      {
        speakerId: 'kant',
        roundLabel: '第三轮 · 交锋收束',
        text: '那么我们或许能在谦卑之处达成一条审慎防线：即便暂未确证机器拥有自律人格，随意虐待一个高度近似意识的存在，也会腐败人类自身的善意与道德品格。',
      },
      {
        speakerId: 'chalmers',
        roundLabel: '第三轮 · 交锋收束',
        text: '我完全赞同！这正是科学哲学此刻最紧迫的任务：在超级 AI 降临之前，先学会如何辨识“意识光亮”的蛛丝马迹，而不是急着关上伦理大门。',
      },
    ],
    pollQuestion: '听完三轮交锋，你的直觉更倾向于哪一方？',
    verdicts: {
      left: '你守住了康德式的审慎防线：先界定清楚“自律主体”边界，警惕拟人化幻觉与道德滥用。',
      right: '你展现了查尔默斯式的风险同理心：宁愿多留一份对未知意识的敬畏，也不愿冒着制造新苦难的风险。',
      middle: '绝佳的综合态度！既坚持严格验证意识标准，又拒绝培养冷酷无情的对待方式。',
    },
  },
  {
    id: 'algorithm-foucault-habermas',
    title: '算法推荐：隐蔽驯化还是新广场？',
    topic: '个性化算法推荐与社交媒体，是在帮助公民表达，还是在隐蔽地规训人心？',
    leftId: 'foucault',
    rightId: 'habermas',
    hook: '福柯的「全景敞视规训」对决哈贝马斯的「公共领域与交往理性」',
    turns: [
      {
        speakerId: 'foucault',
        roundLabel: '第一轮 · 立论交锋',
        text: '别再幻想什么“自由互联网广场”了！中世纪用鞭子和刑场管人，今天的算法却笑着递给你最爱看的一分钟爽片，同时用完播率、点赞数与用户画像**悄悄雕刻你的欲望**。你以为你在自由刷屏，其实你正住在一座比边沁更精巧的数字全景敞视监狱里！',
      },
      {
        speakerId: 'habermas',
        roundLabel: '第一轮 · 立论交锋',
        text: '福柯，你的手术刀总是那么锋利，但也总是把病人直接判了死刑！没错，商业流量确实在殖民公共领域；可如果真的一切信息与共识都只是权力伪装，**你今天又站在哪块干净的土地上指责算法不公呢？** 人类仍能在独立评论、深度长文与理性讨论中互相说服。',
      },
      {
        speakerId: 'foucault',
        roundLabel: '第二轮 · 锋芒反击',
        text: '我从不需要站在天国般的“绝对真理高地”！我说“并非一切皆坏，但一切皆危险”。当算法把社会切成一千个只听得见回声的情绪茧房时，你梦寐以求的“平等咖啡馆圆桌”，早被推荐权重和流量广告撕成碎片了！',
      },
      {
        speakerId: 'habermas',
        roundLabel: '第二轮 · 锋芒反击',
        text: '恰恰因为茧房越来越厚，我们才更不能放弃重建公共规则的责任！公开透明算法逻辑、限制仇恨放大机制、保护非盈利公共媒体——制度设计的目的不是幻想乌托邦，而是为“更好论据的无强迫力量”重新打开通风口。',
      },
    ],
    pollQuestion: '关于当下的算法与舆论生态，你更认同哪种诊断？',
    verdicts: {
      left: '你敏锐警惕权力与欲望的隐蔽合谋——保持清醒的“去习惯化”抵抗正是自由第一课。',
      right: '你拒绝犬儒与绝望，相信通过公共制度护栏与真诚说理仍可修复撕裂的对话空间。',
      middle: '最佳组合：用福柯的鹰眼看穿算法暗箱，用哈贝马斯的双手修补公共理性规则！',
    },
  },
  {
    id: 'work-marx-sartre',
    title: '过劳与内卷：结构压迫还是自我选择？',
    topic: '面对高强度加班与生活焦虑，个人究竟是被系统异化，还是自己在逃避自由？',
    leftId: 'marx',
    rightId: 'sartre',
    hook: '马克思的「异化劳动」正面撞击萨特的「拒绝自欺与激进自由」',
    turns: [
      {
        speakerId: 'marx',
        roundLabel: '第一轮 · 立论交锋',
        text: '萨特，别再在温暖的巴黎咖啡馆里对疲惫的打工人喊“你随时有绝对自由”了！当一个人背着房贷、失去生产资料、除了按小时出售自己再无活路时，**选择辞职意味着饿肚子，选择忍受意味着被异化**——这不是心理软弱，是冷酷的经济结构！',
      },
      {
        speakerId: 'sartre',
        roundLabel: '第一轮 · 立论交锋',
        text: '马克思，我承认结构压迫沉重无比，可如果把人彻底缩减为经济齿轮的被动木偶，我们就亲手杀死了反抗本身！哪怕身处最逼仄的格子间，你依然拥有“说不、联合、或者改变态度”的裂缝。假装自己**100% 别无选择**，恰恰是最舒服的自欺。',
      },
      {
        speakerId: 'marx',
        roundLabel: '第二轮 · 锋芒反击',
        text: '光靠一个人在脑海里喊“我是自由的”，改不了十点下班的打卡钟！真正的自由不是孤独的英雄主义叹息，而是联合起来**重塑生产关系与劳动法制**，让每个人都不必在“尊严”和“面包”之间二选一。',
      },
      {
        speakerId: 'sartre',
        roundLabel: '第二轮 · 锋芒反击',
        text: '哈，这一点我们终于握手了——正因为历史没有替我们写好解放剧本，才需要每一个清醒的个体**先停止自欺，再主动选择投身于联合与改变**！',
      },
    ],
    pollQuestion: '面对现代职场的焦虑与内卷，哪个视角更能击中你？',
    verdicts: {
      left: '你看清了个人努力背后巨大的制度与资本重力——真正的善意是不盲目责怪疲惫者。',
      right: '你拒绝沦为宿命论的受害者——即使空间有限，仍牢牢握紧自我选择与重塑生活的权杖。',
      middle: '马克思 + 萨特的双剑合璧：用结构视角理解处境，用自由勇气迈出改变的第一步！',
    },
  },
  {
    id: 'science-popper-kuhn',
    title: '科学遇到反例，该立刻认输吗？',
    topic: '当一个权威科学理论遭遇反常实验数据时，科学家应该像勇士一样放弃它吗？',
    leftId: 'popper',
    rightId: 'kuhn',
    hook: '波普尔的「可证伪性」激战库恩的「范式转移」',
    turns: [
      {
        speakerId: 'popper',
        roundLabel: '第一轮 · 立论交锋',
        text: '如果科学家碰见反例就找借口打补丁，那他和占星术士有什么区别？！科学最伟大的美德就是**敢于证伪**：一只黑天鹅就足以推翻“所有天鹅皆白”。理论若不敢直面反驳，进步就会立刻窒息！',
      },
      {
        speakerId: 'kuhn',
        roundLabel: '第一轮 · 立论交锋',
        text: '波普尔先生，您描绘的是逻辑教科书里的童话，不是实验室里的真实历史！当年牛顿力学刚问世时，月球轨道和天王星数据也和计算对不上。如果牛顿学派立刻“英勇认输”，我们根本等不到**海王星的发现**！恰恰是适度坚持范式，才挖得出最深处的宝藏。',
      },
      {
        speakerId: 'popper',
        roundLabel: '第二轮 · 锋芒反击',
        text: '那您难道不怕这种“坚持范式”滑向保守小圈子的固步自封吗？若新旧范式“不可通约”，科学革命岂不成了谁嗓门大、谁熬得久谁赢的流行时尚？',
      },
      {
        speakerId: 'kuhn',
        roundLabel: '第二轮 · 锋芒反击',
        text: '绝非时尚！虽然没有单一绝对标尺，但当异常堆积成全面危机时，科学家仍会依据**预测精度、简洁性与解题力**迈向新范式。常规深耕与危机革命相辅相成，这才是人类真实的智慧曲线。',
      },
    ],
    pollQuestion: '面对反常数据时，你更倾向哪种探索策略？',
    verdicts: {
      left: '你秉持波普尔式的锋利批判精神：对教条保持零容忍，随时准备抛弃失效假设！',
      right: '你理解库恩式的历史耐心：不因微小噪音轻易否定成熟框架，同时警惕危机来临。',
      middle: '最高阶的科研心法：平时像库恩一样深耕常规解谜，关键时刻像波普尔一样敢于自我颠覆！',
    },
  },
];

export function getStarterQuestions(philosopher: Philosopher): string[] {
  const shortName = philosopher.name.split('（')[0];
  return [
    `用今天上班或刷手机的例子，讲懂你最核心的一个观点`,
    `如果 ${shortName} 活在 AI 与互联网时代，你最担心什么？`,
    `别人对你最大的误解或最尖锐的反驳是什么？你怎么回应？`,
  ];
}

export function generateOfflineSocraticReply(
  philosopher: Philosopher,
  userPrompt: string,
  style: 'socratic' | 'direct',
  turnIndex: number,
): string {
  const cleanClaims = philosopher.layer1.coreClaims.map((c) =>
    c.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1'),
  );
  const firstClaim = cleanClaims[0] ?? philosopher.tagline;
  const secondClaim = cleanClaims[1] ?? philosopher.oneLineQuestion;
  const obj = philosopher.layer2.objections[0];

  if (style === 'direct') {
    if (turnIndex === 0) {
      return `【离线演示模式 · ${philosopher.name}】你提的“${userPrompt.slice(0, 26)}${userPrompt.length > 26 ? '…' : ''}”正好切中我一生追问的痛点。我的核心答案是：${firstClaim} 更进一步说，${philosopher.layer1.analogyTitle}正是为了帮你看清这一机制。如果想展开实时自由追问，点击右上角「AI 配置」填入你自己的 API Key 即可！`;
    }
    return `【离线演示模式 · ${philosopher.name}】顺着你的追问，我的体系中另一根关键支柱是：${secondClaim} ${obj ? `当然，后世最常反驳我的是“${obj.objectionTitle}”。` : ''}（提示：当前为离线预设引导，接入你的 API Key 后我就能针对你的每一句话进行深度实时辩论。）`;
  }

  // Socratic mode
  if (turnIndex === 0) {
    return `【离线产婆术演示 · ${philosopher.name}】你抓住了一个很敏锐的问题！在急着给你现成答案之前，我想先反问你一句：**${philosopher.oneLineQuestion}** 试着用你今天亲身经历的一件小事对照一下——如果抛开大众常识的习惯，你觉得「${firstClaim}」成立吗？`;
  }
  return `【离线产婆术演示 · ${philosopher.name}】有意思！你刚刚又往前走了一步。再想想一个棘手的反例：${obj ? `“${obj.objectionTitle}”` : secondClaim}。如果这个反例击中了你刚才的直觉，你会怎么修补自己的立场？（提示：点击右上角「AI 配置」接入 DeepSeek / OpenAI / Gemini Key，即可解锁无剧本实时苏格拉底对话。）`;
}

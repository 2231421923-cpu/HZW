const traits = [
  { key: "freedom", label: "自由", color: "#c3362f" },
  { key: "courage", label: "胆识", color: "#f0b84d" },
  { key: "loyalty", label: "羁绊", color: "#266c90" },
  { key: "wisdom", label: "谋略", color: "#5f7f39" },
  { key: "ambition", label: "野心", color: "#7f3f98" },
  { key: "empathy", label: "温柔", color: "#d46a77" }
];

const traitInsights = {
  freedom: {
    title: "自由驱动",
    text: "你更容易被新鲜感、未知海域和自主选择点燃。"
  },
  courage: {
    title: "正面突破",
    text: "你在压力里更倾向先行动，用胆量打开局面。"
  },
  loyalty: {
    title: "伙伴优先",
    text: "你很重视承诺和归属感，不愿让重要的人独自承担。"
  },
  wisdom: {
    title: "冷静判断",
    text: "你习惯先读懂局势，再用信息和策略降低风险。"
  },
  ambition: {
    title: "目标牵引",
    text: "你需要明确的顶点和成长反馈，越难越能激发斗志。"
  },
  empathy: {
    title: "情绪感知",
    text: "你能敏锐捕捉别人的状态，也愿意把温柔变成行动。"
  }
};

const defaultQuestions = [
  {
    category: "性格",
    text: "新的岛屿就在眼前，但情报很少。你会怎么做？",
    options: [
      { text: "先冲上岸，机会和冒险都不能错过。", scores: { freedom: 3, courage: 2 } },
      { text: "让伙伴分工探查，保证退路再行动。", scores: { wisdom: 3, loyalty: 1 } },
      { text: "观察居民和港口，判断这里是否值得停留。", scores: { wisdom: 2, ambition: 2 } },
      { text: "先确认船员状态，没人掉队才出发。", scores: { loyalty: 3, empathy: 2 } }
    ]
  },
  {
    category: "羁绊",
    text: "伙伴因为失误让全船陷入危机，你第一反应是？",
    options: [
      { text: "先把人救回来，之后再一起承担后果。", scores: { loyalty: 3, empathy: 2 } },
      { text: "立刻接手局面，把损失压到最低。", scores: { wisdom: 2, courage: 2 } },
      { text: "提醒大家别慌，失败也是变强的线索。", scores: { empathy: 2, freedom: 2 } },
      { text: "明确责任，下次必须用实力证明自己。", scores: { ambition: 3, courage: 1 } }
    ]
  },
  {
    category: "冒险",
    text: "你最想追逐的宝藏是什么？",
    options: [
      { text: "无拘无束的人生，目的地反而没那么重要。", scores: { freedom: 4 } },
      { text: "能让所有伙伴骄傲的巨大成就。", scores: { loyalty: 2, ambition: 2 } },
      { text: "失落历史、地图和世界真相。", scores: { wisdom: 4 } },
      { text: "守护重要之人的力量。", scores: { courage: 2, empathy: 2 } }
    ]
  },
  {
    category: "战斗",
    text: "面对明显强过自己的敌人，你会？",
    options: [
      { text: "笑着迎上去，越强越值得挑战。", scores: { courage: 4 } },
      { text: "寻找破绽，用环境和节奏拖垮对方。", scores: { wisdom: 3, courage: 1 } },
      { text: "把伙伴转移到安全处，再决定战法。", scores: { loyalty: 3, empathy: 1 } },
      { text: "记住这次差距，之后一定超越他。", scores: { ambition: 4 } }
    ]
  },
  {
    category: "船员定位",
    text: "如果加入一艘船，你更像哪种位置？",
    options: [
      { text: "点燃气氛的人，带大家往前走。", scores: { freedom: 2, courage: 2 } },
      { text: "稳定军心的人，关键时刻不让队伍散掉。", scores: { loyalty: 3, wisdom: 1 } },
      { text: "规划航线的人，让每一步都有胜算。", scores: { wisdom: 3, ambition: 1 } },
      { text: "照顾大家的人，让船上始终有人情味。", scores: { empathy: 4 } }
    ]
  },
  {
    category: "抉择",
    text: "你发现一条捷径，但风险很高。你会怎么说服大家？",
    options: [
      { text: "人生就是要赌一把，错过才会后悔。", scores: { freedom: 3, courage: 2 } },
      { text: "列清收益、损失和撤退方案。", scores: { wisdom: 4 } },
      { text: "只要大家愿意，我会站在最前面。", scores: { loyalty: 2, courage: 2 } },
      { text: "如果它能更快实现目标，就值得承担。", scores: { ambition: 4 } }
    ]
  },
  {
    category: "性格",
    text: "别人第一次见你，最可能记住你的哪一点？",
    options: [
      { text: "直率，有什么想法都写在脸上。", scores: { freedom: 3, empathy: 1 } },
      { text: "可靠，遇到事会自然被拜托。", scores: { loyalty: 3, courage: 1 } },
      { text: "冷静，总能发现别人忽略的细节。", scores: { wisdom: 4 } },
      { text: "目标感强，不太容易被说服放弃。", scores: { ambition: 4 } }
    ]
  },
  {
    category: "羁绊",
    text: "朋友被世界误解，你会做什么？",
    options: [
      { text: "站到他旁边，让所有人知道他不是一个人。", scores: { loyalty: 4 } },
      { text: "找证据和时机，用事实反击。", scores: { wisdom: 3, loyalty: 1 } },
      { text: "先听他讲完，把他的痛苦接住。", scores: { empathy: 4 } },
      { text: "带他变强，强到不需要别人认可。", scores: { ambition: 2, courage: 2 } }
    ]
  },
  {
    category: "冒险",
    text: "旅途中你最受不了什么？",
    options: [
      { text: "被规矩困住，明明想走却不能走。", scores: { freedom: 4 } },
      { text: "伙伴互相隐瞒，队伍失去信任。", scores: { loyalty: 4 } },
      { text: "毫无准备地浪费机会。", scores: { wisdom: 3, ambition: 1 } },
      { text: "明明能帮人，却选择袖手旁观。", scores: { empathy: 3, courage: 1 } }
    ]
  },
  {
    category: "战斗",
    text: "你的战斗风格更接近？",
    options: [
      { text: "靠气势和爆发打破局面。", scores: { courage: 3, freedom: 1 } },
      { text: "靠训练和纪律一点点压制对手。", scores: { ambition: 2, loyalty: 2 } },
      { text: "靠判断和连环布局制造胜机。", scores: { wisdom: 4 } },
      { text: "不到必要不出手，但出手会守到底。", scores: { empathy: 2, loyalty: 2 } }
    ]
  },
  {
    category: "梦想",
    text: "如果世界说你的梦想不可能，你会？",
    options: [
      { text: "继续笑着说：那就由我来证明。", scores: { freedom: 2, courage: 3 } },
      { text: "拆成阶段目标，先赢下最近的一步。", scores: { wisdom: 3, ambition: 2 } },
      { text: "找到同路人，一起把不可能变成可能。", scores: { loyalty: 3, freedom: 1 } },
      { text: "默默坚持，不让任何人定义我的价值。", scores: { ambition: 3, courage: 1 } }
    ]
  },
  {
    category: "船上日常",
    text: "平静的一天，你最可能在船上做什么？",
    options: [
      { text: "找点新鲜事，把大家都拉进来。", scores: { freedom: 3, empathy: 1 } },
      { text: "训练、保养装备，让自己随时能上场。", scores: { courage: 2, ambition: 2 } },
      { text: "研究海图、记录信息、整理线索。", scores: { wisdom: 4 } },
      { text: "做饭、聊天、照顾某个状态低落的人。", scores: { empathy: 3, loyalty: 1 } }
    ]
  },
  {
    category: "价值观",
    text: "你认为什么最能证明一个人的强大？",
    options: [
      { text: "敢按自己的方式活。", scores: { freedom: 4 } },
      { text: "重要的人需要你时，你一定到场。", scores: { loyalty: 3, courage: 1 } },
      { text: "能看清局势，也能看清自己。", scores: { wisdom: 4 } },
      { text: "有目标，并愿意为它付出代价。", scores: { ambition: 4 } }
    ]
  },
  {
    category: "危机",
    text: "风暴突然来临，船员都看向你。你会？",
    options: [
      { text: "大声下令，让大家先动起来。", scores: { courage: 3, loyalty: 1 } },
      { text: "判断风向和船况，分配具体任务。", scores: { wisdom: 3, loyalty: 1 } },
      { text: "安抚最紧张的人，稳住船上情绪。", scores: { empathy: 3, loyalty: 1 } },
      { text: "抓住风暴带来的速度，冲向目的地。", scores: { freedom: 2, ambition: 2 } }
    ]
  },
  {
    category: "关系",
    text: "你与伙伴发生争执后，通常会？",
    options: [
      { text: "冷静后直接说开，不喜欢拖着。", scores: { freedom: 2, empathy: 2 } },
      { text: "先确认问题根源，再给出解决办法。", scores: { wisdom: 3, empathy: 1 } },
      { text: "用行动证明自己仍然站在他这边。", scores: { loyalty: 4 } },
      { text: "保留立场，等结果证明谁更正确。", scores: { ambition: 3, courage: 1 } }
    ]
  },
  {
    category: "冒险",
    text: "看到弱小的人被欺负，你会？",
    options: [
      { text: "先打一拳再说，道理之后再讲。", scores: { courage: 3, empathy: 1 } },
      { text: "让对方付出代价，同时保护受害者。", scores: { loyalty: 2, courage: 2 } },
      { text: "判断背景，避免把事情变得更糟。", scores: { wisdom: 3, empathy: 1 } },
      { text: "给他重新站起来的机会和资源。", scores: { empathy: 3, ambition: 1 } }
    ]
  },
  {
    category: "成长",
    text: "你最想补上的短板是什么？",
    options: [
      { text: "更强的执行力，想到就能做到。", scores: { courage: 2, ambition: 2 } },
      { text: "更自由的心态，不被过去束缚。", scores: { freedom: 3, empathy: 1 } },
      { text: "更清晰的判断，不被情绪带偏。", scores: { wisdom: 4 } },
      { text: "更坦率的表达，让重要的人听见。", scores: { empathy: 3, loyalty: 1 } }
    ]
  },
  {
    category: "梦想",
    text: "成功之后，你最想得到什么？",
    options: [
      { text: "继续出发，下一片海一定更有趣。", scores: { freedom: 4 } },
      { text: "让伙伴和家乡都以我为荣。", scores: { loyalty: 2, ambition: 2 } },
      { text: "掌握真相，理解这个世界如何运转。", scores: { wisdom: 4 } },
      { text: "能保护更多人，不再留下遗憾。", scores: { empathy: 2, courage: 2 } }
    ]
  },
  {
    category: "船员定位",
    text: "团队陷入低迷时，你会扮演什么角色？",
    options: [
      { text: "把气氛搅热，让大家重新笑出来。", scores: { freedom: 2, empathy: 2 } },
      { text: "指出必须完成的事，让队伍恢复节奏。", scores: { wisdom: 2, ambition: 2 } },
      { text: "安静地守住关键岗位，不让情况恶化。", scores: { loyalty: 3, courage: 1 } },
      { text: "陪低落的人走一段，直到他愿意抬头。", scores: { empathy: 4 } }
    ]
  },
  {
    category: "价值观",
    text: "你最不能接受哪种胜利？",
    options: [
      { text: "靠背叛伙伴换来的胜利。", scores: { loyalty: 4 } },
      { text: "靠牺牲无辜者换来的胜利。", scores: { empathy: 4 } },
      { text: "靠放弃自我换来的胜利。", scores: { freedom: 4 } },
      { text: "靠侥幸而非实力换来的胜利。", scores: { ambition: 3, courage: 1 } }
    ]
  },
  {
    category: "战斗",
    text: "如果必须单独执行任务，你最依赖什么？",
    options: [
      { text: "直觉和胆量。", scores: { freedom: 2, courage: 2 } },
      { text: "计划、信息和备用路线。", scores: { wisdom: 4 } },
      { text: "对伙伴的承诺。", scores: { loyalty: 4 } },
      { text: "不想输的执念。", scores: { ambition: 4 } }
    ]
  },
  {
    category: "性格",
    text: "别人说你固执时，通常是因为你？",
    options: [
      { text: "不愿过别人安排好的人生。", scores: { freedom: 4 } },
      { text: "答应过的事一定要做到。", scores: { loyalty: 3, courage: 1 } },
      { text: "没有足够理由就不会改变判断。", scores: { wisdom: 3, ambition: 1 } },
      { text: "不肯放弃某个看起来太难的目标。", scores: { ambition: 4 } }
    ]
  },
  {
    category: "关系",
    text: "你表达喜欢和重视的方式是？",
    options: [
      { text: "带对方去体验新的世界。", scores: { freedom: 3, empathy: 1 } },
      { text: "在危险来临前站到对方面前。", scores: { courage: 2, loyalty: 2 } },
      { text: "默默记住细节，在需要时帮上忙。", scores: { wisdom: 2, empathy: 2 } },
      { text: "推动对方变得更好。", scores: { ambition: 2, empathy: 2 } }
    ]
  },
  {
    category: "冒险",
    text: "你更愿意相信什么？",
    options: [
      { text: "只要还在海上，就一定会有奇迹。", scores: { freedom: 3, courage: 1 } },
      { text: "真正的伙伴不会在关键时刻逃走。", scores: { loyalty: 4 } },
      { text: "答案藏在细节里。", scores: { wisdom: 4 } },
      { text: "人可以靠意志改变命运。", scores: { ambition: 3, courage: 1 } }
    ]
  },
  {
    category: "危机",
    text: "如果必须牺牲一件东西才能救团队，你会优先放弃？",
    options: [
      { text: "眼前的利益，伙伴更重要。", scores: { loyalty: 3, empathy: 1 } },
      { text: "原计划，活下来才有下一步。", scores: { wisdom: 4 } },
      { text: "自己的安全，只要能争取时间。", scores: { courage: 3, loyalty: 1 } },
      { text: "短暂的安稳，目标不能停。", scores: { ambition: 3, freedom: 1 } }
    ]
  },
  {
    category: "船上日常",
    text: "你最适合保管船上的哪样东西？",
    options: [
      { text: "旗帜，因为它代表自由和方向。", scores: { freedom: 2, loyalty: 2 } },
      { text: "武器和训练计划，因为实力不能松懈。", scores: { courage: 2, ambition: 2 } },
      { text: "海图和账本，因为细节决定能走多远。", scores: { wisdom: 4 } },
      { text: "厨房和医药箱，因为大家要好好活着。", scores: { empathy: 4 } }
    ]
  },
  {
    category: "梦想",
    text: "你希望别人如何描述你的旅程？",
    options: [
      { text: "他活得像风，谁也困不住。", scores: { freedom: 4 } },
      { text: "他守住了每一个重要的人。", scores: { loyalty: 4 } },
      { text: "他把看不见的真相带到阳光下。", scores: { wisdom: 4 } },
      { text: "他从不认输，最终站上了顶点。", scores: { ambition: 3, courage: 1 } }
    ]
  },
  {
    category: "成长",
    text: "你的力量最容易在哪种情况下爆发？",
    options: [
      { text: "有人试图夺走你的自由。", scores: { freedom: 3, courage: 1 } },
      { text: "伙伴被伤害或否定。", scores: { loyalty: 3, courage: 1 } },
      { text: "局势复杂到所有人都看不清。", scores: { wisdom: 3, ambition: 1 } },
      { text: "有人需要被理解和拯救。", scores: { empathy: 4 } }
    ]
  },
  {
    category: "终局",
    text: "抵达最终之岛前一晚，你会想什么？",
    options: [
      { text: "明天之后，也还会有新的冒险吧。", scores: { freedom: 4 } },
      { text: "一路走来的每个人，都没有白白相信我。", scores: { loyalty: 3, empathy: 1 } },
      { text: "把所有线索再过一遍，别漏掉关键答案。", scores: { wisdom: 4 } },
      { text: "终于到了证明自己的时候。", scores: { ambition: 3, courage: 1 } }
    ]
  },
  {
    category: "终局",
    text: "如果你能给过去的自己一句话，会说？",
    options: [
      { text: "别怕，海比你想象得更大。", scores: { freedom: 3, courage: 1 } },
      { text: "你会遇见值得托付后背的人。", scores: { loyalty: 3, empathy: 1 } },
      { text: "慢慢看清真相，别急着给自己定论。", scores: { wisdom: 3, empathy: 1 } },
      { text: "坚持下去，你会比现在强很多。", scores: { ambition: 3, courage: 1 } }
    ]
  }
];

const questions = Array.isArray(window.expandedQuestions)
  ? window.expandedQuestions
  : Array.isArray(window.sceneQuestions)
    ? window.sceneQuestions
    : defaultQuestions;

let profiles = [
  {
    id: "luffy",
    name: "蒙奇·D·路飞型",
    role: "船长 / 自由发动机",
    symbol: "☀",
    photo: "assets/portraits/luffy.png",
    weights: { freedom: 1.4, courage: 1.2, loyalty: 1.1, empathy: .6, ambition: .5, wisdom: .2 },
    headline: "你会把不可能变成一场出航。",
    description: "你最强的地方不是计划有多精密，而是能用纯粹的信念把人聚到一起。你讨厌被束缚，也很难对求救视而不见。",
    strength: "直觉、感染力和临场爆发很强，适合做团队的开路者。",
    risk: "太相信感觉时，容易低估代价；重要决定前给冷静的人一点发言时间。",
    tags: ["自由", "热血", "伙伴优先"]
  },
  {
    id: "zoro",
    name: "罗罗诺亚·索隆型",
    role: "战斗员 / 可靠副手",
    symbol: "⚔",
    photo: "assets/portraits/zoro.png",
    weights: { courage: 1.35, loyalty: 1.25, ambition: 1.1, freedom: .5, wisdom: .4, empathy: .2 },
    headline: "你用行动替承诺背书。",
    description: "你相信真正的安全感来自实力和担当。你不一定说很多，但关键时刻会站在最前面，把责任扛住。",
    strength: "抗压、专注、执行力强，能在混乱里成为团队支点。",
    risk: "别把所有压力都咽下去，偶尔求助不会削弱你的可靠。",
    tags: ["担当", "训练", "不退"]
  },
  {
    id: "nami",
    name: "娜美型",
    role: "航海士 / 局势掌控者",
    symbol: "☁",
    photo: "assets/portraits/nami.png",
    weights: { wisdom: 1.35, ambition: 1, empathy: .85, loyalty: .7, freedom: .5, courage: .3 },
    headline: "你能在风暴前看见风向。",
    description: "你擅长评估风险、争取资源，也知道什么时候该强硬。你的现实感不是冷漠，而是想让重要的人真的活下来。",
    strength: "判断精准，资源意识强，能把混乱整理成可执行路线。",
    risk: "当你太习惯自己精打细算，别人可能看不见你的温柔。",
    tags: ["判断", "资源", "生存智慧"]
  },
  {
    id: "sanji",
    name: "山治型",
    role: "厨师 / 温柔守门人",
    symbol: "✦",
    photo: "assets/portraits/sanji.png",
    weights: { empathy: 1.35, courage: 1, loyalty: 1, freedom: .55, wisdom: .45, ambition: .35 },
    headline: "你把温柔练成了战斗力。",
    description: "你对人的痛苦很敏感，也愿意为了保护别人变得强硬。你在乎体面、情义和细节，常常用行动表达关心。",
    strength: "共情力、保护欲和审美都突出，能让团队保持温度。",
    risk: "别把所有委屈都藏进优雅里，真正的伙伴也想保护你。",
    tags: ["温柔", "守护", "体面"]
  },
  {
    id: "robin",
    name: "妮可·罗宾型",
    role: "考古学家 / 真相阅读者",
    symbol: "✧",
    photo: "assets/portraits/robin.png",
    weights: { wisdom: 1.45, empathy: .85, loyalty: .8, freedom: .45, ambition: .45, courage: .35 },
    headline: "你在安静处看见世界的暗流。",
    description: "你更相信深度理解，而不是表面的热闹。你能承受复杂信息，也会珍惜那些真正接纳你的人。",
    strength: "洞察、学习和长期思考能力强，适合处理复杂问题。",
    risk: "不要总等到完全确定才表达需要，关系也需要及时回应。",
    tags: ["洞察", "历史", "克制"]
  },
  {
    id: "usopp",
    name: "乌索普型",
    role: "狙击手 / 想象力战术家",
    symbol: "◎",
    photo: "assets/portraits/usopp.png",
    weights: { wisdom: 1, courage: .85, empathy: .8, freedom: .75, loyalty: .7, ambition: .55 },
    headline: "你的勇敢，是害怕但仍然留下。",
    description: "你有想象力，也很懂得用小办法解决大问题。你不总是无所畏惧，但你会为了重要的人一次次迈出去。",
    strength: "创造力、观察力和临场应变很强，能找到非标准解法。",
    risk: "别让自我怀疑先替你投降，你已经比自己以为的更勇敢。",
    tags: ["创造", "成长", "机变"]
  },
  {
    id: "brook",
    name: "布鲁克型",
    role: "音乐家 / 承诺守夜人",
    symbol: "♬",
    photo: "assets/portraits/brook.png",
    weights: { loyalty: 1.25, empathy: 1.1, freedom: .95, courage: .75, wisdom: .55, ambition: .35 },
    headline: "你把孤独熬成了仍会歌唱的灵魂。",
    description: "你看起来轻松、幽默，内在却很重视承诺和记忆。你擅长用玩笑缓和沉重，也会把很久以前的约定放在心里，走到最后都不愿辜负。",
    strength: "情绪复原力强，能在低谷里维持气氛，也能用艺术、幽默或仪式感支撑团队。",
    risk: "习惯用轻松掩盖痛苦时，别人可能看不见你的孤独；重要的伤口值得被认真说出来。",
    tags: ["音乐", "承诺", "孤独后的乐观"]
  },
  {
    id: "chopper",
    name: "托尼托尼·乔巴型",
    role: "船医 / 治愈型成长者",
    symbol: "✚",
    photo: "assets/portraits/chopper.png",
    weights: { empathy: 1.45, wisdom: 1.1, loyalty: 1, courage: .65, ambition: .45, freedom: .25 },
    headline: "你想成为能治好伤口，也治好孤独的人。",
    description: "你对痛苦很敏感，也很容易因为被认可而获得力量。你的成长不是为了证明自己可爱或有用，而是为了在关键时刻真正救下别人。",
    strength: "学习力、照顾力和责任感突出，适合成为团队里的恢复点和专业支援。",
    risk: "不要把被需要等同于被爱。你值得被接纳，不只是因为你能帮上忙。",
    tags: ["治愈", "被接纳", "专业成长"]
  },
  {
    id: "law",
    name: "特拉法尔加·罗型",
    role: "船长 / 冷静布局者",
    symbol: "◇",
    photo: "assets/portraits/law.png",
    weights: { wisdom: 1.35, ambition: 1.15, loyalty: .65, courage: .6, empathy: .45, freedom: .35 },
    headline: "你习惯把胜利藏进计划里。",
    description: "你擅长看见局势中的交换、代价和时机。你不轻易信任别人，但一旦认可，就会把责任放进计划核心。",
    strength: "策略、忍耐和目标拆解能力强，适合高压决策。",
    risk: "计划可以保护你，但也可能让你错过别人主动靠近的善意。",
    tags: ["谋略", "目标", "克制"]
  },
  {
    id: "jinbe",
    name: "甚平型",
    role: "舵手 / 稳定核心",
    symbol: "◈",
    photo: "assets/portraits/jinbe.svg",
    weights: { loyalty: 1.25, wisdom: 1.05, empathy: 1, courage: .8, freedom: .35, ambition: .25 },
    headline: "你像压舱石，让船能穿过大浪。",
    description: "你重视承诺、原则和整体局面。你不急着表现自己，却能在最危险的时候稳住所有人的心。",
    strength: "成熟、可信、抗压，适合做团队的调停者和守舵人。",
    risk: "太顾全大局时，别忘了你的个人愿望也值得被放上航线。",
    tags: ["稳重", "原则", "大局"]
  }
];

if (Array.isArray(window.expandedProfiles)) {
  profiles = window.expandedProfiles;
}

const state = {
  index: 0,
  answers: Array(questions.length).fill(null),
  currentResult: null
};

const screens = {
  start: document.getElementById("start-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen")
};

const nodes = {
  startButton: document.getElementById("start-button"),
  sampleResultButton: document.getElementById("sample-result-button"),
  backToStart: document.getElementById("back-to-start"),
  closeResult: document.getElementById("close-result"),
  questionCategory: document.getElementById("question-category"),
  questionCount: document.getElementById("question-count"),
  answeredCount: document.getElementById("answered-count"),
  progressBar: document.getElementById("progress-bar"),
  questionKicker: document.getElementById("question-kicker"),
  questionTitle: document.getElementById("question-title"),
  optionsGrid: document.getElementById("options-grid"),
  prevButton: document.getElementById("prev-button"),
  nextButton: document.getElementById("next-button"),
  resultPhoto: document.getElementById("result-photo"),
  resultName: document.getElementById("result-name"),
  resultRole: document.getElementById("result-role"),
  resultScore: document.getElementById("result-score"),
  posterInterpretation: document.getElementById("poster-interpretation"),
  posterDrive: document.getElementById("poster-drive"),
  posterBackground: document.getElementById("poster-background"),
  posterShadow: document.getElementById("poster-shadow"),
  resultHeadline: document.getElementById("result-headline"),
  resultDescription: document.getElementById("result-description"),
  resultTags: document.getElementById("result-tags"),
  strongestTraits: document.getElementById("strongest-traits"),
  crewPosition: document.getElementById("crew-position"),
  traitBreakdown: document.getElementById("trait-breakdown"),
  resultStrength: document.getElementById("result-strength"),
  resultRisk: document.getElementById("result-risk"),
  relationMode: document.getElementById("relation-mode"),
  pressureMode: document.getElementById("pressure-mode"),
  growthDirection: document.getElementById("growth-direction"),
  psychologyGrid: document.getElementById("psychology-grid"),
  retakeButton: document.getElementById("retake-button"),
  shareLinkButton: document.getElementById("share-link-button"),
  saveScreenshotButton: document.getElementById("save-screenshot-button"),
  chart: document.getElementById("radar-chart"),
  toast: document.getElementById("toast")
};

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("is-active"));
  screens[name].classList.add("is-active");
}

function startQuiz() {
  state.index = 0;
  renderQuestion();
  showScreen("quiz");
}

function resetQuiz() {
  state.index = 0;
  state.answers = Array(questions.length).fill(null);
  renderQuestion();
  showScreen("quiz");
}

function renderQuestion() {
  const question = questions[state.index];
  const currentAnswer = state.answers[state.index];
  const answered = state.answers.filter((answer) => answer !== null).length;

  nodes.questionCategory.textContent = question.scene
    ? `${question.category} · ${question.scene}`
    : question.category;
  nodes.questionCount.textContent = `${state.index + 1} / ${questions.length}`;
  nodes.answeredCount.textContent = answered;
  nodes.progressBar.style.width = `${((state.index + 1) / questions.length) * 100}%`;
  nodes.questionKicker.textContent = `航海日志 ${String(state.index + 1).padStart(2, "0")}`;
  nodes.questionTitle.textContent = question.text;

  nodes.optionsGrid.innerHTML = "";
  question.options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-button";
    if (currentAnswer === optionIndex) {
      button.classList.add("is-selected");
    }
    button.innerHTML = `<strong>${String.fromCharCode(65 + optionIndex)}</strong><span>${option.text}</span>`;
    button.addEventListener("click", () => {
      state.answers[state.index] = optionIndex;
      renderQuestion();
    });
    nodes.optionsGrid.appendChild(button);
  });

  nodes.prevButton.disabled = state.index === 0;
  nodes.nextButton.textContent = state.index === questions.length - 1 ? "查看结果" : "下一题";
}

function nextQuestion() {
  if (state.answers[state.index] === null) {
    showToast("请选择一个答案再继续");
    return;
  }

  if (state.index < questions.length - 1) {
    state.index += 1;
    renderQuestion();
    return;
  }

  if (state.answers.some((answer) => answer === null)) {
    const firstMissing = state.answers.findIndex((answer) => answer === null);
    state.index = firstMissing;
    renderQuestion();
    showToast("还有题目没有完成");
    return;
  }

  showResult(calculateResult());
}

function previousQuestion() {
  if (state.index > 0) {
    state.index -= 1;
    renderQuestion();
  }
}

function calculateScores() {
  const scores = Object.fromEntries(traits.map((trait) => [trait.key, 0]));

  state.answers.forEach((answerIndex, questionIndex) => {
    const option = questions[questionIndex].options[answerIndex];
    Object.entries(option.scores).forEach(([key, value]) => {
      scores[key] += value;
    });
  });

  return scores;
}

function calculateAffinityScores() {
  const scores = Object.fromEntries(profiles.map((profile) => [profile.id, 0]));

  state.answers.forEach((answerIndex, questionIndex) => {
    const option = questions[questionIndex].options[answerIndex];
    if (!option || !option.profiles) {
      return;
    }

    Object.entries(option.profiles).forEach(([key, value]) => {
      scores[key] = (scores[key] || 0) + value;
    });
  });

  return scores;
}

function calculateResult() {
  const scores = calculateScores();
  const affinities = calculateAffinityScores();
  const maxTraitScore = Math.max(...Object.values(scores));
  const normalized = Object.fromEntries(
    Object.entries(scores).map(([key, value]) => [key, Math.round((value / maxTraitScore) * 100)])
  );

  const rankedProfiles = profiles
    .map((profile) => ({
      profile,
      score: Object.entries(profile.weights).reduce((sum, [key, weight]) => sum + scores[key] * weight, 0)
        + (affinities[profile.id] || 0) * 14
    }))
    .sort((a, b) => b.score - a.score);

  return {
    scores: normalized,
    rawScores: scores,
    profile: rankedProfiles[0].profile,
    match: Math.min(99, Math.round((rankedProfiles[0].score / rankedProfiles[1].score) * 72))
  };
}

function showResult(result) {
  const { profile, scores, match } = result;
  const topTraits = getTopTraits(scores);
  state.currentResult = result;

  nodes.resultPhoto.src = profile.photo;
  nodes.resultPhoto.alt = `${profile.name}人物照片`;
  nodes.resultName.textContent = profile.name;
  nodes.resultRole.textContent = profile.role;
  nodes.resultScore.textContent = `匹配度 ${match}%`;
  nodes.posterInterpretation.textContent = buildPosterInterpretation(profile);
  nodes.posterDrive.textContent = buildPosterDrive(profile);
  nodes.posterBackground.textContent = buildPosterBackground(profile);
  nodes.posterShadow.textContent = profile.shadow || profile.risk;
  nodes.resultHeadline.textContent = profile.headline;
  nodes.resultDescription.textContent = profile.description;
  nodes.resultStrength.textContent = profile.strength;
  nodes.resultRisk.textContent = profile.risk;
  nodes.resultTags.innerHTML = profile.tags.map((tag) => `<span>${tag}</span>`).join("");
  nodes.strongestTraits.textContent = topTraits.map((trait) => `${trait.label} ${trait.value}`).join(" / ");
  nodes.crewPosition.textContent = profile.role;
  nodes.relationMode.textContent = buildRelationMode(scores);
  nodes.pressureMode.textContent = buildPressureMode(scores);
  nodes.growthDirection.textContent = buildGrowthDirection(scores);
  nodes.psychologyGrid.innerHTML = renderPsychology(profile);
  nodes.traitBreakdown.innerHTML = traits
    .map((trait) => {
      const insight = traitInsights[trait.key];
      return `<div class="trait-card"><span>${trait.label}</span><strong>${scores[trait.key]}</strong><p>${insight.title}：${insight.text}</p></div>`;
    })
    .join("");

  drawRadar(scores);
  showScreen("result");
}

function renderPsychology(profile) {
  const psychology = profile.psychology || {};
  const items = [
    ["防御机制", psychology.defense],
    ["关系模式", psychology.relation],
    ["压力反应", psychology.pressure],
    ["成长课题", psychology.growth]
  ];

  return items
    .filter(([, value]) => value)
    .map(([label, value]) => `<div class="psych-card"><span>${label}</span><p>${value}</p></div>`)
    .join("");
}

function buildPosterInterpretation(profile) {
  return profile.description;
}

function buildPosterDrive(profile) {
  const psychology = profile.psychology || {};
  return psychology.drive || profile.headline;
}

function buildPosterBackground(profile) {
  const beats = Array.isArray(profile.storyBeats) ? profile.storyBeats : [];
  const story = beats.slice(0, 2).join(" ");
  return story || profile.headline;
}

function getTopTraits(scores) {
  return traits
    .map((trait) => ({ ...trait, value: scores[trait.key] }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 2);
}

function buildRelationMode(scores) {
  if (scores.loyalty >= 82 && scores.empathy >= 70) {
    return "你会把信任看得很重，关系里更愿意先保护、先承担。";
  }

  if (scores.freedom >= 82) {
    return "你需要彼此保留空间，越被理解，越愿意主动靠近。";
  }

  if (scores.wisdom >= 82) {
    return "你更习惯用理性处理关系，行动比情绪表达更稳定。";
  }

  return "你在关系里重视真实反馈，既需要并肩作战，也需要被看见。";
}

function buildPressureMode(scores) {
  if (scores.courage >= 82) {
    return "压力越大，你越容易进入迎战状态，但也可能过快承担正面冲突。";
  }

  if (scores.wisdom >= 82) {
    return "你会先收集信息和拆解问题，容易显得冷静，也可能让别人误以为你不在乎。";
  }

  if (scores.empathy >= 82) {
    return "你会先照顾他人的情绪，但要小心把自己的消耗放到最后。";
  }

  return "你会在短暂混乱后寻找能抓住的目标，并用行动恢复掌控感。";
}

function buildGrowthDirection(scores) {
  const lowest = traits
    .map((trait) => ({ ...trait, value: scores[trait.key] }))
    .sort((a, b) => a.value - b.value)[0];
  const advice = {
    freedom: "给自己安排更多自主选择，不要只按别人的航线前进。",
    courage: "遇到关键机会时，试着先迈出一步，再在行动中修正。",
    loyalty: "把信任说出口，别只用沉默承担来证明自己。",
    wisdom: "重要决定前多留一个观察窗口，信息会让你的选择更稳。",
    ambition: "设定一个能量化的小目标，让成长不只停在想象里。",
    empathy: "练习表达需求，温柔也应该包括对自己的照顾。"
  };

  return `当前最值得补强的是「${lowest.label}」。${advice[lowest.key]}`;
}

function drawRadar(scores) {
  const canvas = nodes.chart;
  const context = canvas.getContext("2d");
  const size = canvas.width;
  const center = size / 2;
  const radius = 132;
  const angleStep = (Math.PI * 2) / traits.length;

  context.clearRect(0, 0, size, size);
  context.lineWidth = 1;
  context.font = "700 16px serif";
  context.textAlign = "center";
  context.textBaseline = "middle";

  for (let ring = 1; ring <= 4; ring += 1) {
    const ringRadius = (radius / 4) * ring;
    context.beginPath();
    traits.forEach((_, index) => {
      const point = radarPoint(center, ringRadius, index, angleStep);
      if (index === 0) {
        context.moveTo(point.x, point.y);
      } else {
        context.lineTo(point.x, point.y);
      }
    });
    context.closePath();
    context.strokeStyle = "rgba(75, 50, 31, .2)";
    context.stroke();
  }

  traits.forEach((trait, index) => {
    const outer = radarPoint(center, radius, index, angleStep);
    const label = radarPoint(center, radius + 34, index, angleStep);
    context.beginPath();
    context.moveTo(center, center);
    context.lineTo(outer.x, outer.y);
    context.strokeStyle = "rgba(75, 50, 31, .18)";
    context.stroke();
    context.fillStyle = trait.color;
    context.fillText(`${trait.label} ${scores[trait.key]}`, label.x, label.y);
  });

  context.beginPath();
  traits.forEach((trait, index) => {
    const valueRadius = radius * (scores[trait.key] / 100);
    const point = radarPoint(center, valueRadius, index, angleStep);
    if (index === 0) {
      context.moveTo(point.x, point.y);
    } else {
      context.lineTo(point.x, point.y);
    }
  });
  context.closePath();
  context.fillStyle = "rgba(195, 54, 47, .26)";
  context.strokeStyle = "#c3362f";
  context.lineWidth = 3;
  context.fill();
  context.stroke();

  traits.forEach((trait, index) => {
    const valueRadius = radius * (scores[trait.key] / 100);
    const point = radarPoint(center, valueRadius, index, angleStep);
    context.beginPath();
    context.arc(point.x, point.y, 5, 0, Math.PI * 2);
    context.fillStyle = trait.color;
    context.fill();
  });
}

function radarPoint(center, radius, index, angleStep) {
  const angle = -Math.PI / 2 + index * angleStep;
  return {
    x: center + Math.cos(angle) * radius,
    y: center + Math.sin(angle) * radius
  };
}

async function copyShareLink() {
  const resultUrl = buildResultUrl();
  const profile = state.currentResult?.profile;
  const text = profile
    ? `我的伟大航路人格报告：${profile.name}。${profile.description} ${resultUrl}`
    : resultUrl;

  if (await copyTextWithFallback(text)) {
    showToast("角色描述和链接已复制");
  } else {
    showToast("复制失败，请长按或手动复制当前链接");
  }
}

async function copyTextWithFallback(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (error) {
    // Fall through to the textarea fallback below.
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.top = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);

  try {
    return document.execCommand("copy");
  } catch (error) {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

async function saveResultScreenshot() {
  if (!state.currentResult) {
    showToast("请先完成测试生成报告");
    return;
  }

  try {
    const dataUrl = await createResultImage();
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `one-piece-profile-${state.currentResult.profile.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("报告截图已生成");
  } catch (error) {
    showToast("保存失败，请稍后重试");
  }
}

async function createResultImage() {
  const { profile, scores, match } = state.currentResult;
  const width = 1080;
  const height = 1920;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  canvas.width = width;
  canvas.height = height;

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const heroBackground = await loadImage("assets/backgrounds/grand-line-hero.png");
  const brandLogo = await loadImage("assets/logo/zxh-badge-transparent.png");
  const shareUrl = `${window.location.origin}${window.location.pathname}`;
  const qrDataUrl = createQrDataUrl(shareUrl);
  const qrImage = qrDataUrl ? await loadImage(qrDataUrl) : null;
  if (heroBackground) {
    drawCoverImage(context, heroBackground, 0, 0, width, height);
  }

  const baseGradient = context.createLinearGradient(0, 0, width, height);
  baseGradient.addColorStop(0, "rgba(4, 16, 27, .96)");
  baseGradient.addColorStop(.52, "rgba(11, 55, 82, .84)");
  baseGradient.addColorStop(1, "rgba(255, 221, 137, .5)");
  context.fillStyle = baseGradient;
  context.fillRect(0, 0, width, height);

  roundRect(context, 42, 42, width - 84, height - 84, 44, "rgba(255, 244, 210, .94)");
  context.lineWidth = 10;
  context.strokeStyle = "#0c2638";
  roundedStroke(context, 42, 42, width - 84, height - 84, 44);
  context.lineWidth = 2;
  context.strokeStyle = "rgba(137, 86, 39, .35)";
  roundedStroke(context, 72, 72, width - 144, height - 144, 28);

  context.textAlign = "left";
  context.fillStyle = "#8a241f";
  context.font = "900 34px serif";
  context.fillText("GRAND LINE PERSONALITY REPORT", 104, 126);
  context.font = "900 88px serif";
  context.fillText(profile.name, 104, 238);

  roundRect(context, 760, 106, 190, 86, 43, "#8a241f");
  context.fillStyle = "#fff2cf";
  context.font = "900 38px serif";
  context.textAlign = "center";
  context.fillText(`${match}%`, 855, 158);
  context.font = "800 18px 'Noto Serif SC', serif";
  context.fillText("MATCH", 855, 182);

  const portrait = await loadImage(profile.photo);
  if (portrait) {
    const size = 330;
    const x = 104;
    const y = 305;
    context.save();
    roundedClip(context, x, y, size, size, 36);
    context.drawImage(portrait, x, y, size, size);
    context.restore();
    context.lineWidth = 12;
    context.strokeStyle = "#102537";
    roundedStroke(context, x, y, size, size, 36);
    context.lineWidth = 4;
    context.strokeStyle = "#f0b84d";
    roundedStroke(context, x + 12, y + 12, size - 24, size - 24, 26);
  }

  context.textAlign = "left";
  context.fillStyle = "#765536";
  context.font = "800 30px 'Noto Serif SC', serif";
  context.fillText(profile.role, 470, 336);

  context.fillStyle = "#2b180d";
  context.font = "900 42px 'Noto Serif SC', serif";
  wrapTextLimit(context, profile.headline, 470, 408, 462, 54, 3);

  const psychology = profile.psychology || {};
  drawReportCard(context, 104, 700, 420, 260, "角色解读", buildPosterInterpretation(profile), "#8a241f");
  drawReportCard(context, 556, 700, 420, 260, "核心驱动力", psychology.drive || profile.headline, "#0f405f");
  drawReportCard(context, 104, 990, 420, 260, "关系模式", psychology.relation || buildRelationMode(scores), "#6a4b1f");
  drawReportCard(context, 556, 990, 420, 260, "阴影面", profile.shadow || profile.risk, "#79341f");

  roundRect(context, 104, 1280, 872, 300, 26, "rgba(10, 35, 52, .92)");
  context.fillStyle = "#ffe083";
  context.font = "900 32px 'Noto Serif SC', serif";
  context.fillText("人格维度", 140, 1330);
  let y = 1380;
  traits.forEach((trait) => {
    const value = scores[trait.key];
    context.fillStyle = "#fff2cf";
    context.font = "800 24px 'Noto Serif SC', serif";
    context.fillText(`${trait.label} ${value}`, 140, y);
    roundRect(context, 292, y - 23, 590, 20, 10, "rgba(255, 242, 207, .22)");
    roundRect(context, 292, y - 23, 590 * value / 100, 20, 10, trait.color);
    y += 34;
  });

  context.strokeStyle = "rgba(137, 86, 39, .28)";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(104, 1605);
  context.lineTo(976, 1605);
  context.stroke();

  if (brandLogo) {
    context.drawImage(brandLogo, 104, 1630, 108, 108);
  }
  context.textAlign = "left";
  context.fillStyle = "#8a241f";
  context.font = "900 32px 'Noto Serif SC', serif";
  context.fillText("微信扫码测试", 240, 1668);
  context.fillStyle = "#4b321f";
  context.font = "700 23px 'Noto Serif SC', serif";
  context.fillText("进入测试，生成你的航海人格报告", 240, 1710);
  context.fillStyle = "#765536";
  context.font = "700 20px 'Noto Serif SC', serif";
  wrapTextLimit(context, shareUrl.replace(/^https?:\/\//, ""), 240, 1752, 450, 30, 2);

  if (qrImage) {
    roundRect(context, 748, 1608, 214, 214, 20, "#ffffff");
    context.save();
    context.imageSmoothingEnabled = false;
    context.drawImage(qrImage, 760, 1620, 190, 190);
    context.restore();
    context.textAlign = "center";
    context.fillStyle = "#4b321f";
    context.font = "800 20px 'Noto Serif SC', serif";
    context.fillText("微信扫一扫", 855, 1842);
  }

  return canvas.toDataURL("image/png");
}

function createQrDataUrl(text) {
  if (typeof qrcode !== "function") {
    return "";
  }

  const code = qrcode(0, "M");
  code.addData(text);
  code.make();
  return code.createDataURL(8, 2);
}

function loadImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

function drawSection(context, title, text, x, y, width) {
  context.fillStyle = "#8a241f";
  context.font = "900 30px 'Noto Serif SC', serif";
  context.fillText(title, x, y);
  context.fillStyle = "#4b321f";
  context.font = "700 27px 'Noto Serif SC', serif";
  return wrapText(context, text, x, y + 44, width, 42) + 24;
}

function drawReportCard(context, x, y, width, height, title, text, accent) {
  roundRect(context, x, y, width, height, 26, "rgba(255, 248, 226, .9)");
  context.fillStyle = accent;
  context.fillRect(x, y, 8, height);
  context.fillStyle = accent;
  context.font = "900 30px 'Noto Serif SC', serif";
  context.textAlign = "left";
  context.fillText(title, x + 28, y + 52);
  context.fillStyle = "#4b321f";
  const fontSize = String(text).length > 54 ? 22 : 24;
  const lineHeight = fontSize + 12;
  context.font = `700 ${fontSize}px 'Noto Serif SC', serif`;
  wrapTextLimit(context, text, x + 28, y + 96, width - 56, lineHeight, Math.floor((height - 96) / lineHeight));
}

function drawCoverImage(context, image, x, y, width, height) {
  const imageRatio = image.width / image.height;
  const boxRatio = width / height;
  let sourceWidth = image.width;
  let sourceHeight = image.height;
  let sourceX = 0;
  let sourceY = 0;

  if (imageRatio > boxRatio) {
    sourceWidth = image.height * boxRatio;
    sourceX = (image.width - sourceWidth) / 2;
  } else {
    sourceHeight = image.width / boxRatio;
    sourceY = (image.height - sourceHeight) / 2;
  }

  context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height);
}

function wrapText(context, text, x, y, maxWidth, lineHeight) {
  const lines = splitTextLines(context, text, maxWidth);
  lines.forEach((line) => {
    context.fillText(line, x, y);
    y += lineHeight;
  });
  return y;
}

function wrapTextLimit(context, text, x, y, maxWidth, lineHeight, maxLines) {
  const lines = splitTextLines(context, text, maxWidth);
  const visibleLines = lines.slice(0, maxLines);
  if (lines.length > maxLines) {
    visibleLines[maxLines - 1] = ellipsisToFit(context, visibleLines[maxLines - 1], maxWidth);
  }

  visibleLines.forEach((line) => {
    context.fillText(line, x, y);
    y += lineHeight;
  });

  return y;
}

function splitTextLines(context, text, maxWidth) {
  const closingPunctuation = new Set("，。！？；：、）》】〕〉”’…".split(""));
  const openingPunctuation = new Set("（《【〔〈“‘".split(""));
  const chars = Array.from(String(text));
  const lines = [];
  let line = "";

  chars.forEach((char) => {
    const testLine = line + char;
    if (!line || context.measureText(testLine).width <= maxWidth) {
      line = testLine;
      return;
    }

    if (closingPunctuation.has(char)) {
      lines.push(line + char);
      line = "";
      return;
    }

    let nextLine = char;
    while (line && openingPunctuation.has(line.at(-1))) {
      nextLine = line.at(-1) + nextLine;
      line = line.slice(0, -1);
    }
    if (line) {
      lines.push(line);
    }
    line = nextLine;
  });

  if (line) {
    lines.push(line);
  }
  return lines;
}

function ellipsisToFit(context, text, maxWidth) {
  let base = String(text).trimEnd();
  let value = `${base}…`;
  while (base.length > 1 && context.measureText(value).width > maxWidth) {
    base = base.slice(0, -1).trimEnd();
    value = `${base}…`;
  }
  return value;
}

function roundRect(context, x, y, width, height, radius, fillStyle) {
  context.fillStyle = fillStyle;
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
  context.fill();
}

function roundedClip(context, x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
  context.clip();
}

function roundedStroke(context, x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
  context.stroke();
}

function buildResultUrl() {
  if (!state.currentResult) {
    return window.location.href.split("?")[0];
  }

  const params = new URLSearchParams();
  params.set("v", "1");
  params.set("profile", state.currentResult.profile.id);
  params.set("match", String(state.currentResult.match));
  params.set("scores", traits.map((trait) => state.currentResult.scores[trait.key]).join(","));

  return `${window.location.href.split("?")[0]}?${params.toString()}`;
}

function showSampleResult() {
  const sampleAnswers = questions.map((question) => {
    const preferredIndex = question.options.findIndex((option) => option.scores.freedom || option.scores.loyalty);
    return preferredIndex === -1 ? 0 : preferredIndex;
  });
  state.answers = sampleAnswers;
  showResult(calculateResult());
}

function showToast(message) {
  nodes.toast.textContent = message;
  nodes.toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    nodes.toast.classList.remove("is-visible");
  }, 1800);
}

nodes.startButton.addEventListener("click", startQuiz);
nodes.sampleResultButton.addEventListener("click", showSampleResult);
nodes.backToStart.addEventListener("click", () => showScreen("start"));
nodes.closeResult.addEventListener("click", () => showScreen("start"));
nodes.prevButton.addEventListener("click", previousQuestion);
nodes.nextButton.addEventListener("click", nextQuestion);
nodes.retakeButton.addEventListener("click", resetQuiz);
nodes.shareLinkButton.addEventListener("click", copyShareLink);
nodes.saveScreenshotButton.addEventListener("click", saveResultScreenshot);

restoreSharedResult();

function restoreSharedResult() {
  const params = new URLSearchParams(window.location.search);
  const profile = profiles.find((item) => item.id === params.get("profile"));
  const scoreValues = (params.get("scores") || "").split(",").map((value) => Number(value));
  const hasScores = scoreValues.length === traits.length && scoreValues.every((value) => Number.isFinite(value));

  if (!profile || !hasScores) {
    return;
  }

  const scores = Object.fromEntries(traits.map((trait, index) => [trait.key, clampScore(scoreValues[index])]));
  showResult({
    profile,
    scores,
    rawScores: scores,
    match: clampScore(Number(params.get("match")) || 88)
  });
}

function clampScore(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

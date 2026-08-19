export type QuestionTypeId =
  | "trend"
  | "action"
  | "love"
  | "choice"
  | "self";

export type Orientation = "upright" | "reversed";

export type TarotCard = {
  id: string;
  name: string;
  nameEn: string;
  arcana: "major" | "minor";
  suit?: "wands" | "cups" | "swords" | "pentacles";
  keywords: string[];
  shadow: string[];
  essence: string;
};

export type Spread = {
  id: QuestionTypeId;
  title: string;
  subtitle: string;
  positions: [string, string, string];
};

export type QuestionType = {
  id: QuestionTypeId;
  label: string;
  microcopy: string;
  placeholder: string;
};

export type DrawnCard = TarotCard & {
  orientation: Orientation;
  position: string;
};

export const QUESTION_TYPES: QuestionType[] = [
  {
    id: "trend",
    label: "发展趋势",
    microcopy: "适合了解一件事从过去到未来可能呈现的脉络",
    placeholder: "例如：未来三个月，我目前的职业方向会如何发展？"
  },
  {
    id: "action",
    label: "行动决策",
    microcopy: "适合分析当下局面、主要阻碍与可执行建议",
    placeholder: "例如：我该如何推进目前停滞的项目？"
  },
  {
    id: "love",
    label: "感情关系",
    microcopy: "适合探索你、对方以及关系之间的真实状态",
    placeholder: "例如：我和对方目前的关系需要看见什么？"
  },
  {
    id: "choice",
    label: "二选一",
    microcopy: "问题中需明确写出选择 A 与选择 B",
    placeholder: "例如：我应该选择 A 留在现岗位，还是 B 接受新机会？"
  },
  {
    id: "self",
    label: "自我困惑",
    microcopy: "适合理解反复出现的情绪、卡点与深层原因",
    placeholder: "例如：我最近反复焦虑的深层原因是什么？"
  }
];

export const SPREADS: Record<QuestionTypeId, Spread> = {
  trend: {
    id: "trend",
    title: "时间之流牌阵",
    subtitle: "沿时间脉络观察一件事的演变。",
    positions: ["过去", "现在", "未来"]
  },
  action: {
    id: "action",
    title: "行动罗盘牌阵",
    subtitle: "拆开局面、阻力和可执行的推进方式。",
    positions: ["现状", "阻碍", "建议"]
  },
  love: {
    id: "love",
    title: "关系三角牌阵",
    subtitle: "看见你、对方，以及关系本身的状态。",
    positions: ["我", "对方", "关系"]
  },
  choice: {
    id: "choice",
    title: "双径抉择牌阵",
    subtitle: "比较两个明确选项及牌面给出的建议。",
    positions: ["选择 A", "选择 B", "建议"]
  },
  self: {
    id: "self",
    title: "内在镜像牌阵",
    subtitle: "从核心、表层与深层理解自己的困惑。",
    positions: ["问题核心", "表面原因", "深层原因"]
  }
};

export const TAROT_DECK: TarotCard[] = [
  {
    id: "major-00-fool",
    name: "愚人",
    nameEn: "The Fool",
    arcana: "major",
    keywords: ["开始", "自由", "信任"],
    shadow: ["鲁莽", "逃避", "准备不足"],
    essence: "一段新旅程正在打开，重点是保留好奇心，同时别忽略现实边界。"
  },
  {
    id: "major-01-magician",
    name: "魔术师",
    nameEn: "The Magician",
    arcana: "major",
    keywords: ["行动", "资源", "显化"],
    shadow: ["操控", "分心", "空谈"],
    essence: "你已经握有关键工具，真正的问题是能否把想法转成行动。"
  },
  {
    id: "major-02-high-priestess",
    name: "女祭司",
    nameEn: "The High Priestess",
    arcana: "major",
    keywords: ["直觉", "秘密", "等待"],
    shadow: ["封闭", "误读", "迟疑"],
    essence: "答案还没有完全显露，先听见自己的直觉，再决定是否行动。"
  },
  {
    id: "major-03-empress",
    name: "皇后",
    nameEn: "The Empress",
    arcana: "major",
    keywords: ["滋养", "创造", "丰盛"],
    shadow: ["依赖", "过度付出", "停滞享乐"],
    essence: "事情需要被温柔地养成，而不是靠压力硬推。"
  },
  {
    id: "major-04-emperor",
    name: "皇帝",
    nameEn: "The Emperor",
    arcana: "major",
    keywords: ["秩序", "边界", "掌控"],
    shadow: ["僵硬", "控制欲", "权威压力"],
    essence: "建立规则和边界，会比单纯凭感觉更有效。"
  },
  {
    id: "major-05-hierophant",
    name: "教皇",
    nameEn: "The Hierophant",
    arcana: "major",
    keywords: ["传统", "学习", "承诺"],
    shadow: ["教条", "顺从", "外界评判"],
    essence: "你需要辨认哪些规则值得遵守，哪些只是惯性。"
  },
  {
    id: "major-06-lovers",
    name: "恋人",
    nameEn: "The Lovers",
    arcana: "major",
    keywords: ["选择", "吸引", "价值一致"],
    shadow: ["摇摆", "诱惑", "关系失衡"],
    essence: "这不是只看感觉的时刻，你需要选择真正符合价值观的方向。"
  },
  {
    id: "major-07-chariot",
    name: "战车",
    nameEn: "The Chariot",
    arcana: "major",
    keywords: ["推进", "意志", "胜利"],
    shadow: ["蛮干", "失控", "内耗"],
    essence: "目标明确后要集中力量，但别让速度掩盖方向问题。"
  },
  {
    id: "major-08-strength",
    name: "力量",
    nameEn: "Strength",
    arcana: "major",
    keywords: ["勇气", "耐心", "温柔掌控"],
    shadow: ["压抑", "逞强", "耗竭"],
    essence: "真正的力量来自稳定地面对，而不是强行压住情绪。"
  },
  {
    id: "major-09-hermit",
    name: "隐士",
    nameEn: "The Hermit",
    arcana: "major",
    keywords: ["独处", "内省", "寻找答案"],
    shadow: ["孤立", "过度分析", "拒绝连接"],
    essence: "暂时退后能看清事情，但不要把沉默误当成解决。"
  },
  {
    id: "major-10-wheel",
    name: "命运之轮",
    nameEn: "Wheel of Fortune",
    arcana: "major",
    keywords: ["转折", "周期", "机会"],
    shadow: ["失控感", "重复旧模式", "侥幸"],
    essence: "局势在变化，你能做的是看准节奏并减少无谓抵抗。"
  },
  {
    id: "major-11-justice",
    name: "正义",
    nameEn: "Justice",
    arcana: "major",
    keywords: ["公平", "判断", "因果"],
    shadow: ["偏见", "逃避责任", "过度审判"],
    essence: "把事实和情绪分开，会让你的判断更清楚。"
  },
  {
    id: "major-12-hanged-man",
    name: "倒吊人",
    nameEn: "The Hanged Man",
    arcana: "major",
    keywords: ["暂停", "换角度", "臣服"],
    shadow: ["拖延", "牺牲过度", "卡住"],
    essence: "现在强推未必有效，换个角度可能比继续用力更重要。"
  },
  {
    id: "major-13-death",
    name: "死神",
    nameEn: "Death",
    arcana: "major",
    keywords: ["结束", "转化", "清理"],
    shadow: ["抗拒变化", "执着", "断裂感"],
    essence: "某个旧阶段正在结束，释放它才能给新阶段腾出空间。"
  },
  {
    id: "major-14-temperance",
    name: "节制",
    nameEn: "Temperance",
    arcana: "major",
    keywords: ["调和", "疗愈", "平衡"],
    shadow: ["过度妥协", "稀释目标", "节奏混乱"],
    essence: "答案不在极端里，而在重新调配比例和节奏。"
  },
  {
    id: "major-15-devil",
    name: "恶魔",
    nameEn: "The Devil",
    arcana: "major",
    keywords: ["欲望", "束缚", "成瘾模式"],
    shadow: ["依附", "诱惑", "自我欺骗"],
    essence: "你需要看清自己被什么牵着走，尤其是短期满足。"
  },
  {
    id: "major-16-tower",
    name: "高塔",
    nameEn: "The Tower",
    arcana: "major",
    keywords: ["震动", "真相", "重建"],
    shadow: ["崩塌", "冲突", "抗拒现实"],
    essence: "不稳的结构会被暴露，痛点本身也是重建入口。"
  },
  {
    id: "major-17-star",
    name: "星星",
    nameEn: "The Star",
    arcana: "major",
    keywords: ["希望", "疗愈", "愿景"],
    shadow: ["空想", "距离感", "期待过高"],
    essence: "你可以重新相信未来，但需要把愿景落到具体行动上。"
  },
  {
    id: "major-18-moon",
    name: "月亮",
    nameEn: "The Moon",
    arcana: "major",
    keywords: ["迷雾", "潜意识", "不确定"],
    shadow: ["恐惧", "误会", "投射"],
    essence: "信息不完整时，不要把想象当事实。"
  },
  {
    id: "major-19-sun",
    name: "太阳",
    nameEn: "The Sun",
    arcana: "major",
    keywords: ["清晰", "喜悦", "生命力"],
    shadow: ["过度乐观", "曝光焦虑", "自我中心"],
    essence: "事情有机会变得更明朗，坦诚会带来能量。"
  },
  {
    id: "major-20-judgement",
    name: "审判",
    nameEn: "Judgement",
    arcana: "major",
    keywords: ["觉醒", "召唤", "复盘"],
    shadow: ["自责", "逃避回应", "旧账翻涌"],
    essence: "你正在被邀请升级判断，而不是继续按旧版本生活。"
  },
  {
    id: "major-21-world",
    name: "世界",
    nameEn: "The World",
    arcana: "major",
    keywords: ["完成", "整合", "扩展"],
    shadow: ["收尾困难", "害怕毕业", "循环未闭"],
    essence: "一个阶段接近整合，关键是把成果带到下一层。"
  },
  {
    id: "wands-01-ace",
    name: "权杖王牌",
    nameEn: "Ace of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["灵感", "冲动", "启动"],
    shadow: ["热度不足", "乱开始", "缺乏计划"],
    essence: "新的火花出现了，先让它变成一个小行动。"
  },
  {
    id: "wands-02-two",
    name: "权杖二",
    nameEn: "Two of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["规划", "远景", "选择路线"],
    shadow: ["犹豫", "眼高手低", "迟迟不动"],
    essence: "你已经看到更大的可能，下一步是选路线。"
  },
  {
    id: "wands-03-three",
    name: "权杖三",
    nameEn: "Three of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["扩张", "等待成果", "合作"],
    shadow: ["期待落空", "信息延迟", "视野受限"],
    essence: "前期投入开始向外延展，留意远方反馈。"
  },
  {
    id: "wands-04-four",
    name: "权杖四",
    nameEn: "Four of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["庆祝", "稳定", "归属"],
    shadow: ["表面和谐", "基础松动", "过早庆祝"],
    essence: "当基础足够稳，关系或项目会需要一次确认。"
  },
  {
    id: "wands-05-five",
    name: "权杖五",
    nameEn: "Five of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["竞争", "摩擦", "练习"],
    shadow: ["内耗", "争执", "方向混乱"],
    essence: "冲突未必是坏事，它暴露了各方真正的立场。"
  },
  {
    id: "wands-06-six",
    name: "权杖六",
    nameEn: "Six of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["认可", "胜利", "公开成果"],
    shadow: ["虚荣", "怕被看见", "成功压力"],
    essence: "你的努力有机会被看见，但认可也需要承担可见度。"
  },
  {
    id: "wands-07-seven",
    name: "权杖七",
    nameEn: "Seven of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["防守", "坚持", "立场"],
    shadow: ["过度戒备", "孤军奋战", "争强"],
    essence: "你需要守住重要边界，但别把所有人都当成对手。"
  },
  {
    id: "wands-08-eight",
    name: "权杖八",
    nameEn: "Eight of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["加速", "消息", "推进"],
    shadow: ["急躁", "信息过载", "失控"],
    essence: "事情会动得更快，提前整理优先级。"
  },
  {
    id: "wands-09-nine",
    name: "权杖九",
    nameEn: "Nine of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["韧性", "警觉", "最后防线"],
    shadow: ["疲惫", "防御过强", "不信任"],
    essence: "你已经走了很远，休整不是放弃。"
  },
  {
    id: "wands-10-ten",
    name: "权杖十",
    nameEn: "Ten of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["负担", "责任", "收尾"],
    shadow: ["过劳", "独自承担", "目标压迫"],
    essence: "责任太重时，必须重新分配，而不是继续硬扛。"
  },
  {
    id: "wands-11-page",
    name: "权杖侍从",
    nameEn: "Page of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["探索", "消息", "热情"],
    shadow: ["三分钟热度", "幼稚冲动", "经验不足"],
    essence: "新想法值得试，但先用小成本验证。"
  },
  {
    id: "wands-12-knight",
    name: "权杖骑士",
    nameEn: "Knight of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["冒险", "速度", "热烈行动"],
    shadow: ["莽撞", "不稳定", "来得快去得快"],
    essence: "行动力很强，但需要一个刹车机制。"
  },
  {
    id: "wands-13-queen",
    name: "权杖王后",
    nameEn: "Queen of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["自信", "魅力", "创造力"],
    shadow: ["强势", "占有欲", "情绪化表达"],
    essence: "把能量放回自己身上，会让你更有吸引力。"
  },
  {
    id: "wands-14-king",
    name: "权杖国王",
    nameEn: "King of Wands",
    arcana: "minor",
    suit: "wands",
    keywords: ["领导", "愿景", "决断"],
    shadow: ["专断", "急于掌控", "忽略细节"],
    essence: "你需要用愿景带队，也需要让计划能落地。"
  },
  {
    id: "cups-01-ace",
    name: "圣杯王牌",
    nameEn: "Ace of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["情感开启", "疗愈", "柔软"],
    shadow: ["情绪泛滥", "封闭心门", "期待过满"],
    essence: "新的情感流动正在出现，先允许自己感受。"
  },
  {
    id: "cups-02-two",
    name: "圣杯二",
    nameEn: "Two of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["互相回应", "连接", "和解"],
    shadow: ["依赖", "误把吸引当承诺", "关系失衡"],
    essence: "真正的连接需要双向回应，而不是单方面投射。"
  },
  {
    id: "cups-03-three",
    name: "圣杯三",
    nameEn: "Three of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["庆祝", "朋友", "支持"],
    shadow: ["小圈子压力", "逃避独处", "过度社交"],
    essence: "支持系统会带来恢复，也要留出自己的声音。"
  },
  {
    id: "cups-04-four",
    name: "圣杯四",
    nameEn: "Four of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["倦怠", "观望", "重新评估"],
    shadow: ["冷漠", "错过机会", "沉在情绪里"],
    essence: "你可能不是没有选择，而是暂时感受不到它们。"
  },
  {
    id: "cups-05-five",
    name: "圣杯五",
    nameEn: "Five of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["失落", "遗憾", "哀悼"],
    shadow: ["执着过去", "看不见余地", "自责"],
    essence: "承认失落之后，还要看见没有倒下的部分。"
  },
  {
    id: "cups-06-six",
    name: "圣杯六",
    nameEn: "Six of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["回忆", "童真", "旧人旧事"],
    shadow: ["怀旧滤镜", "困在过去", "不成熟"],
    essence: "过去能给你线索，但不能替你做现在的选择。"
  },
  {
    id: "cups-07-seven",
    name: "圣杯七",
    nameEn: "Seven of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["幻想", "选择很多", "欲望"],
    shadow: ["迷惑", "逃避现实", "无法落地"],
    essence: "选项越多，越需要用现实标准筛掉幻象。"
  },
  {
    id: "cups-08-eight",
    name: "圣杯八",
    nameEn: "Eight of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["离开", "寻找意义", "断舍离"],
    shadow: ["逃跑", "情感疏离", "半途而废"],
    essence: "当旧满足不再成立，离开也可能是诚实。"
  },
  {
    id: "cups-09-nine",
    name: "圣杯九",
    nameEn: "Nine of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["满足", "愿望", "享受"],
    shadow: ["自满", "表面快乐", "忽略他人"],
    essence: "你可以承认自己的渴望，也要看清它的代价。"
  },
  {
    id: "cups-10-ten",
    name: "圣杯十",
    nameEn: "Ten of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["幸福", "家庭", "情感圆满"],
    shadow: ["理想化关系", "压抑冲突", "讨好和谐"],
    essence: "圆满不是没有冲突，而是能在真实里继续连接。"
  },
  {
    id: "cups-11-page",
    name: "圣杯侍从",
    nameEn: "Page of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["心动", "创意", "温柔消息"],
    shadow: ["敏感", "幼稚期待", "情绪化"],
    essence: "柔软的讯号值得珍惜，但先别急着定义。"
  },
  {
    id: "cups-12-knight",
    name: "圣杯骑士",
    nameEn: "Knight of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["浪漫", "邀请", "追寻理想"],
    shadow: ["不切实际", "暧昧", "承诺不足"],
    essence: "情感表达很重要，也需要行为来证明。"
  },
  {
    id: "cups-13-queen",
    name: "圣杯王后",
    nameEn: "Queen of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["共情", "照顾", "直觉"],
    shadow: ["情绪吸收", "边界模糊", "过度牺牲"],
    essence: "你能感受很多，但不要把所有情绪都背在自己身上。"
  },
  {
    id: "cups-14-king",
    name: "圣杯国王",
    nameEn: "King of Cups",
    arcana: "minor",
    suit: "cups",
    keywords: ["成熟情绪", "包容", "稳定支持"],
    shadow: ["压抑", "情感距离", "表面平静"],
    essence: "成熟不是没有情绪，而是能让情绪服务于判断。"
  },
  {
    id: "swords-01-ace",
    name: "宝剑王牌",
    nameEn: "Ace of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["真相", "清晰", "决断"],
    shadow: ["尖锐", "误伤", "过度理性"],
    essence: "一个清楚的判断正在形成，语言会变得很关键。"
  },
  {
    id: "swords-02-two",
    name: "宝剑二",
    nameEn: "Two of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["僵持", "回避", "两难"],
    shadow: ["拒绝看见", "拖延决定", "情绪屏蔽"],
    essence: "你不能一直停在中间，至少要先承认真正的冲突。"
  },
  {
    id: "swords-03-three",
    name: "宝剑三",
    nameEn: "Three of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["心痛", "真相刺痛", "释放"],
    shadow: ["伤口反复", "自我攻击", "冷酷"],
    essence: "刺痛的事实需要被处理，而不是被美化。"
  },
  {
    id: "swords-04-four",
    name: "宝剑四",
    nameEn: "Four of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["休息", "恢复", "暂停思考"],
    shadow: ["逃避沟通", "停滞", "过度抽离"],
    essence: "恢复精力后再判断，会比疲惫时做决定更稳。"
  },
  {
    id: "swords-05-five",
    name: "宝剑五",
    nameEn: "Five of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["争执", "代价", "胜负心"],
    shadow: ["伤害", "不择手段", "关系破损"],
    essence: "赢了争论不等于赢了局面，先看代价。"
  },
  {
    id: "swords-06-six",
    name: "宝剑六",
    nameEn: "Six of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["过渡", "离开混乱", "慢慢变好"],
    shadow: ["逃避残局", "带着旧伤前进", "不安"],
    essence: "局面不会立刻完美，但你正在离开最混乱的阶段。"
  },
  {
    id: "swords-07-seven",
    name: "宝剑七",
    nameEn: "Seven of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["策略", "隐藏", "绕路"],
    shadow: ["欺瞒", "逃责", "不透明"],
    essence: "需要策略，但不要让隐瞒破坏信任。"
  },
  {
    id: "swords-08-eight",
    name: "宝剑八",
    nameEn: "Eight of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["限制感", "困住", "思维牢笼"],
    shadow: ["自我设限", "无助感", "害怕行动"],
    essence: "束缚中有一部分来自现实，也有一部分来自想法。"
  },
  {
    id: "swords-09-nine",
    name: "宝剑九",
    nameEn: "Nine of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["焦虑", "失眠", "内疚"],
    shadow: ["灾难化", "过度自责", "恐惧循环"],
    essence: "焦虑在放大风险，先把事实从想象里拆出来。"
  },
  {
    id: "swords-10-ten",
    name: "宝剑十",
    nameEn: "Ten of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["结束", "触底", "无法再拖"],
    shadow: ["受害感", "崩溃叙事", "旧痛复燃"],
    essence: "某个痛苦循环到头了，停止重复比继续证明更重要。"
  },
  {
    id: "swords-11-page",
    name: "宝剑侍从",
    nameEn: "Page of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["观察", "学习", "消息"],
    shadow: ["多疑", "口无遮拦", "信息不足"],
    essence: "先收集信息，再发表判断。"
  },
  {
    id: "swords-12-knight",
    name: "宝剑骑士",
    nameEn: "Knight of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["快速行动", "直接", "冲锋"],
    shadow: ["鲁莽表达", "攻击性", "忽略感受"],
    essence: "你的判断很快，但表达方式决定事情会推进还是爆炸。"
  },
  {
    id: "swords-13-queen",
    name: "宝剑王后",
    nameEn: "Queen of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["清醒", "界限", "诚实"],
    shadow: ["冷漠", "苛刻", "防御心"],
    essence: "清晰表达边界，会比含糊忍耐更公平。"
  },
  {
    id: "swords-14-king",
    name: "宝剑国王",
    nameEn: "King of Swords",
    arcana: "minor",
    suit: "swords",
    keywords: ["理性", "规则", "判断力"],
    shadow: ["冷硬", "控制叙事", "缺少共情"],
    essence: "用原则做判断，同时别让理性变成隔离。"
  },
  {
    id: "pentacles-01-ace",
    name: "星币王牌",
    nameEn: "Ace of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["机会", "种子", "现实资源"],
    shadow: ["错过机会", "只想不做", "资源误判"],
    essence: "一个现实机会出现了，关键是把它种下去。"
  },
  {
    id: "pentacles-02-two",
    name: "星币二",
    nameEn: "Two of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["平衡", "调度", "多任务"],
    shadow: ["顾此失彼", "混乱", "资源紧绷"],
    essence: "你需要重新分配时间、精力或金钱。"
  },
  {
    id: "pentacles-03-three",
    name: "星币三",
    nameEn: "Three of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["协作", "技能", "建设"],
    shadow: ["配合不良", "低估专业", "沟通成本"],
    essence: "专业协作会让事情更稳，不必独自完成全部。"
  },
  {
    id: "pentacles-04-four",
    name: "星币四",
    nameEn: "Four of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["守住", "安全感", "控制资源"],
    shadow: ["吝啬", "恐惧失去", "僵化"],
    essence: "稳定很重要，但抓太紧会让流动停下来。"
  },
  {
    id: "pentacles-05-five",
    name: "星币五",
    nameEn: "Five of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["匮乏", "困难", "求助"],
    shadow: ["孤立", "贫乏感", "羞于开口"],
    essence: "困难真实存在，但帮助也可能比你以为的更近。"
  },
  {
    id: "pentacles-06-six",
    name: "星币六",
    nameEn: "Six of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["给予", "交换", "公平资源"],
    shadow: ["不平等", "施舍感", "债务感"],
    essence: "资源交换需要清楚边界，别让帮助变成控制。"
  },
  {
    id: "pentacles-07-seven",
    name: "星币七",
    nameEn: "Seven of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["等待", "评估", "长期投入"],
    shadow: ["焦躁", "投入产出不明", "怀疑成果"],
    essence: "现在适合评估回报，而不是立刻推翻全部。"
  },
  {
    id: "pentacles-08-eight",
    name: "星币八",
    nameEn: "Eight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["练习", "专注", "打磨技能"],
    shadow: ["重复劳作", "完美主义", "忽略方向"],
    essence: "持续打磨会带来结果，但要确认你练的是对的技能。"
  },
  {
    id: "pentacles-09-nine",
    name: "星币九",
    nameEn: "Nine of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["独立", "成果", "自给自足"],
    shadow: ["孤独成功", "过度自控", "难以接受支持"],
    essence: "你有能力建立自己的安全感，也可以选择更舒服的节奏。"
  },
  {
    id: "pentacles-10-ten",
    name: "星币十",
    nameEn: "Ten of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["长期稳定", "传承", "系统"],
    shadow: ["家族压力", "利益绑定", "保守"],
    essence: "真正的稳定来自系统，而不是一次性的好运。"
  },
  {
    id: "pentacles-11-page",
    name: "星币侍从",
    nameEn: "Page of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["学习", "实践", "机会观察"],
    shadow: ["慢热", "缺经验", "只研究不行动"],
    essence: "把想法变成练习，你会更快知道它是否可行。"
  },
  {
    id: "pentacles-12-knight",
    name: "星币骑士",
    nameEn: "Knight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["稳定推进", "责任", "耐心"],
    shadow: ["固执", "慢到停滞", "保守过头"],
    essence: "慢一点没关系，只要每天确实向前。"
  },
  {
    id: "pentacles-13-queen",
    name: "星币王后",
    nameEn: "Queen of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["照料现实", "稳定", "丰盛管理"],
    shadow: ["操心过度", "现实压力", "自我忽略"],
    essence: "照顾现实生活，也是照顾自己的能量。"
  },
  {
    id: "pentacles-14-king",
    name: "星币国王",
    nameEn: "King of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    keywords: ["掌控资源", "成熟稳定", "成果"],
    shadow: ["物质执念", "固化", "权力交换"],
    essence: "成熟的资源观，是让稳定服务于长期价值。"
  }
];

export function getQuestionType(id: unknown): QuestionType | undefined {
  return QUESTION_TYPES.find((type) => type.id === id);
}

export function getSpread(id: QuestionTypeId): Spread {
  return SPREADS[id];
}

export function drawTarotCards(spread: Spread): DrawnCard[] {
  const cards = [...TAROT_DECK];

  for (let index = cards.length - 1; index > 0; index -= 1) {
    const target = Math.floor(randomUnit() * (index + 1));
    [cards[index], cards[target]] = [cards[target], cards[index]];
  }

  return cards.slice(0, 3).map((card, index) => ({
    ...card,
    orientation: randomUnit() < 0.24 ? "reversed" : "upright",
    position: spread.positions[index]
  }));
}

function randomUnit(): number {
  const cryptoApi = globalThis.crypto;

  if (cryptoApi?.getRandomValues) {
    const values = new Uint32Array(1);
    cryptoApi.getRandomValues(values);
    return values[0] / 4294967296;
  }

  return Math.random();
}

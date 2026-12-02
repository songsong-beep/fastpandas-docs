const questions = [
    {
        id: 1,
        text: "周末的早晨，你更倾向于？",
        options: [
            { text: "睡到自然醒，随心所欲", scores: { freedom: 2, emotion: 1 } },
            { text: "按计划起床，做好安排", scores: { logic: 2, discipline: 1 } },
            { text: "看心情决定，没有定数", scores: { emotion: 1, freedom: 1 } },
            { text: "早起读书或思考人生", scores: { wisdom: 2, introspection: 1 } }
        ]
    },
    {
        id: 2,
        text: "朋友约你参加一个大型聚会，你的第一反应是？",
        options: [
            { text: "太好了！我喜欢热闹", scores: { social: 2, emotion: 1 } },
            { text: "考虑一下，看有没有价值", scores: { logic: 2, pragmatism: 1 } },
            { text: "内心抗拒，更想独处", scores: { introspection: 2, freedom: 1 } },
            { text: "会去，但不会待太久", scores: { balance: 1, discipline: 1 } }
        ]
    },
    {
        id: 3,
        text: "工作中遇到难题，你通常会？",
        options: [
            { text: "立即行动，边做边调整", scores: { action: 2, courage: 1 } },
            { text: "先分析原因，制定方案", scores: { logic: 2, wisdom: 1 } },
            { text: "寻求他人帮助和建议", scores: { social: 2, pragmatism: 1 } },
            { text: "静下来思考本质问题", scores: { wisdom: 2, introspection: 1 } }
        ]
    },
    {
        id: 4,
        text: "你对金钱的态度是？",
        options: [
            { text: "够用就好，不必太多", scores: { freedom: 2, balance: 1 } },
            { text: "越多越好，安全感来源", scores: { pragmatism: 2, discipline: 1 } },
            { text: "钱财身外物，不必在意", scores: { wisdom: 1, introspection: 2 } },
            { text: "会赚会花，享受当下", scores: { emotion: 2, freedom: 1 } }
        ]
    },
    {
        id: 5,
        text: "面对不公平的事情，你会？",
        options: [
            { text: "直接站出来，仗义执言", scores: { courage: 2, action: 2 } },
            { text: "私下帮助，不张扬", scores: { balance: 2, wisdom: 1 } },
            { text: "保持沉默，明哲保身", scores: { pragmatism: 2, introspection: 1 } },
            { text: "看情况，权衡利弊", scores: { logic: 2, discipline: 1 } }
        ]
    },
    {
        id: 6,
        text: "你更喜欢的阅读类型是？",
        options: [
            { text: "诗歌散文，抒发情感", scores: { emotion: 2, freedom: 1 } },
            { text: "历史传记，以史为鉴", scores: { wisdom: 2, logic: 1 } },
            { text: "武侠小说，快意恩仇", scores: { courage: 2, action: 1 } },
            { text: "哲学思辨，探索真理", scores: { introspection: 2, wisdom: 1 } }
        ]
    },
    {
        id: 7,
        text: "团队决策时，你通常扮演什么角色？",
        options: [
            { text: "主导者，拍板决定", scores: { leadership: 2, action: 1 } },
            { text: "智囊，提供分析建议", scores: { logic: 2, wisdom: 2 } },
            { text: "执行者，落实方案", scores: { discipline: 2, pragmatism: 1 } },
            { text: "观察者，很少发言", scores: { introspection: 1, balance: 1 } }
        ]
    },
    {
        id: 8,
        text: "你的情绪表达方式是？",
        options: [
            { text: "喜怒形于色，真性情", scores: { emotion: 2, freedom: 1 } },
            { text: "含蓄内敛，不轻易表露", scores: { discipline: 2, introspection: 1 } },
            { text: "通过创作抒发感受", scores: { emotion: 1, wisdom: 1 } },
            { text: "理性控制，很少情绪化", scores: { logic: 2, discipline: 1 } }
        ]
    },
    {
        id: 9,
        text: "选择职业时，你最看重？",
        options: [
            { text: "自由度和兴趣", scores: { freedom: 2, emotion: 1 } },
            { text: "稳定性和保障", scores: { pragmatism: 2, discipline: 1 } },
            { text: "挑战性和成就感", scores: { courage: 2, action: 1 } },
            { text: "意义和社会价值", scores: { wisdom: 2, balance: 1 } }
        ]
    },
    {
        id: 10,
        text: "失败后，你会？",
        options: [
            { text: "迅速调整，继续尝试", scores: { courage: 2, action: 1 } },
            { text: "深刻反思，总结教训", scores: { wisdom: 2, introspection: 1 } },
            { text: "需要时间平复心情", scores: { emotion: 2, balance: 1 } },
            { text: "分析原因，制定新策略", scores: { logic: 2, pragmatism: 1 } }
        ]
    },
    {
        id: 11,
        text: "你对传统文化的态度是？",
        options: [
            { text: "深深着迷，常常研习", scores: { wisdom: 2, introspection: 1 } },
            { text: "尊重但不执着", scores: { balance: 2, freedom: 1 } },
            { text: "取其精华，实用为主", scores: { pragmatism: 2, logic: 1 } },
            { text: "兴趣不大，更看重当下", scores: { action: 1, freedom: 1 } }
        ]
    },
    {
        id: 12,
        text: "独处时，你最常做的事是？",
        options: [
            { text: "思考人生和世界", scores: { introspection: 2, wisdom: 1 } },
            { text: "看书、听音乐、享受宁静", scores: { emotion: 1, balance: 1 } },
            { text: "规划未来，做计划", scores: { logic: 2, discipline: 1 } },
            { text: "做自己喜欢的事", scores: { freedom: 2, emotion: 1 } }
        ]
    },
    {
        id: 13,
        text: "你更认同哪种人生观？",
        options: [
            { text: "人生如梦，及时行乐", scores: { freedom: 2, emotion: 2 } },
            { text: "修身齐家，兼济天下", scores: { wisdom: 2, balance: 2 } },
            { text: "建功立业，名垂青史", scores: { leadership: 2, courage: 2 } },
            { text: "顺其自然，知足常乐", scores: { balance: 2, introspection: 1 } }
        ]
    },
    {
        id: 14,
        text: "朋友向你倾诉烦恼，你会？",
        options: [
            { text: "认真倾听，感同身受", scores: { emotion: 2, social: 1 } },
            { text: "提供具体建议和方案", scores: { logic: 2, pragmatism: 1 } },
            { text: "陪伴安慰，给予温暖", scores: { balance: 2, emotion: 1 } },
            { text: "分享相似经历，共同探讨", scores: { wisdom: 1, social: 1 } }
        ]
    },
    {
        id: 15,
        text: "你的决策风格是？",
        options: [
            { text: "果断迅速，相信直觉", scores: { action: 2, courage: 1 } },
            { text: "谨慎细致，反复斟酌", scores: { logic: 2, discipline: 1 } },
            { text: "征求意见，集思广益", scores: { social: 1, balance: 1 } },
            { text: "顺应内心，随性而为", scores: { freedom: 2, emotion: 1 } }
        ]
    },
    {
        id: 16,
        text: "面对冲突，你倾向于？",
        options: [
            { text: "直接对抗，据理力争", scores: { courage: 2, action: 1 } },
            { text: "冷静分析，寻求解决", scores: { logic: 2, wisdom: 1 } },
            { text: "回避退让，息事宁人", scores: { balance: 2, discipline: 1 } },
            { text: "借助他人，调解矛盾", scores: { social: 1, pragmatism: 1 } }
        ]
    },
    {
        id: 17,
        text: "你对名利的看法是？",
        options: [
            { text: "积极追求，这是人生动力", scores: { leadership: 2, action: 1 } },
            { text: "顺其自然，不刻意强求", scores: { balance: 2, freedom: 1 } },
            { text: "看淡名利，追求内心充实", scores: { introspection: 2, wisdom: 1 } },
            { text: "务实对待，该争取就争取", scores: { pragmatism: 2, logic: 1 } }
        ]
    },
    {
        id: 18,
        text: "旅行时，你更喜欢？",
        options: [
            { text: "详细攻略，按部就班", scores: { discipline: 2, pragmatism: 1 } },
            { text: "随走随看，自由探索", scores: { freedom: 2, emotion: 1 } },
            { text: "人文古迹，感受历史", scores: { wisdom: 2, introspection: 1 } },
            { text: "自然风光，放松身心", scores: { balance: 1, emotion: 1 } }
        ]
    },
    {
        id: 19,
        text: "你的朋友圈通常是？",
        options: [
            { text: "广泛而多元，三教九流", scores: { social: 2, freedom: 1 } },
            { text: "精选而深交，知己几人", scores: { introspection: 1, emotion: 1 } },
            { text: "务实为主，互利共赢", scores: { pragmatism: 2, logic: 1 } },
            { text: "志同道合，共同理想", scores: { wisdom: 1, balance: 1 } }
        ]
    },
    {
        id: 20,
        text: "压力大时，你会？",
        options: [
            { text: "找朋友聊天倾诉", scores: { social: 2, emotion: 1 } },
            { text: "运动或其他方式发泄", scores: { action: 2, freedom: 1 } },
            { text: "独自待着，静心思考", scores: { introspection: 2, balance: 1 } },
            { text: "制定计划，逐个击破", scores: { logic: 2, discipline: 1 } }
        ]
    },
    {
        id: 21,
        text: "你更欣赏什么样的人？",
        options: [
            { text: "智慧深邃，运筹帷幄", scores: { wisdom: 2, logic: 2 } },
            { text: "勇敢果决，敢作敢为", scores: { courage: 2, action: 2 } },
            { text: "才华横溢，情感丰富", scores: { emotion: 2, freedom: 2 } },
            { text: "淡泊宁静，超然物外", scores: { introspection: 2, balance: 2 } }
        ]
    },
    {
        id: 22,
        text: "你对规则的态度是？",
        options: [
            { text: "严格遵守，这是底线", scores: { discipline: 2, logic: 1 } },
            { text: "灵活变通，不必死板", scores: { pragmatism: 2, freedom: 1 } },
            { text: "质疑反思，合理则从", scores: { wisdom: 2, introspection: 1 } },
            { text: "视情况而定，没有定论", scores: { balance: 1, freedom: 1 } }
        ]
    },
    {
        id: 23,
        text: "创作或表达时，你倾向于？",
        options: [
            { text: "感性抒发，情绪驱动", scores: { emotion: 2, freedom: 1 } },
            { text: "理性架构，逻辑清晰", scores: { logic: 2, discipline: 1 } },
            { text: "深刻思辨，哲理思考", scores: { wisdom: 2, introspection: 1 } },
            { text: "实用导向，解决问题", scores: { pragmatism: 2, action: 1 } }
        ]
    },
    {
        id: 24,
        text: "你理想的生活状态是？",
        options: [
            { text: "山水之间，归隐田园", scores: { introspection: 2, freedom: 2 } },
            { text: "繁华都市，成就事业", scores: { leadership: 2, action: 2 } },
            { text: "诗酒年华，快意人生", scores: { emotion: 2, freedom: 2 } },
            { text: "平淡安稳，家庭美满", scores: { balance: 2, discipline: 1 } }
        ]
    },
    {
        id: 25,
        text: "学习新技能时，你会？",
        options: [
            { text: "系统学习，打牢基础", scores: { discipline: 2, logic: 1 } },
            { text: "实践为主，边做边学", scores: { action: 2, pragmatism: 1 } },
            { text: "寻找导师，虚心请教", scores: { wisdom: 1, social: 1 } },
            { text: "凭兴趣学，不求系统", scores: { freedom: 2, emotion: 1 } }
        ]
    },
    {
        id: 26,
        text: "你如何看待变化？",
        options: [
            { text: "拥抱变化，这是机会", scores: { courage: 2, action: 1 } },
            { text: "谨慎对待，评估风险", scores: { logic: 2, pragmatism: 1 } },
            { text: "顺应变化，以不变应万变", scores: { wisdom: 2, balance: 1 } },
            { text: "内心抗拒，更爱稳定", scores: { discipline: 1, introspection: 1 } }
        ]
    },
    {
        id: 27,
        text: "你的时间管理方式是？",
        options: [
            { text: "严格计划，精确到分钟", scores: { discipline: 2, logic: 1 } },
            { text: "大致安排，保留弹性", scores: { balance: 2, pragmatism: 1 } },
            { text: "随心而动，不做规划", scores: { freedom: 2, emotion: 1 } },
            { text: "专注当下，活在此刻", scores: { introspection: 1, balance: 1 } }
        ]
    },
    {
        id: 28,
        text: "面对诱惑，你通常？",
        options: [
            { text: "理性分析，权衡得失", scores: { logic: 2, discipline: 1 } },
            { text: "跟随内心，该享受就享受", scores: { emotion: 2, freedom: 1 } },
            { text: "保持警惕，克制欲望", scores: { discipline: 2, wisdom: 1 } },
            { text: "视情况而定，没有定式", scores: { balance: 1, pragmatism: 1 } }
        ]
    },
    {
        id: 29,
        text: "你对权力的看法是？",
        options: [
            { text: "追求权力，实现抱负", scores: { leadership: 2, action: 2 } },
            { text: "权力是责任，需谨慎", scores: { wisdom: 2, balance: 1 } },
            { text: "不感兴趣，不愿束缚", scores: { freedom: 2, introspection: 1 } },
            { text: "工具而已，务实利用", scores: { pragmatism: 2, logic: 1 } }
        ]
    },
    {
        id: 30,
        text: "你更喜欢的沟通方式是？",
        options: [
            { text: "直接坦率，有话直说", scores: { courage: 2, action: 1 } },
            { text: "委婉含蓄，点到为止", scores: { balance: 2, discipline: 1 } },
            { text: "文字表达，深思熟虑", scores: { wisdom: 1, introspection: 1 } },
            { text: "情绪化表达，真情流露", scores: { emotion: 2, freedom: 1 } }
        ]
    },
    {
        id: 31,
        text: "你如何定义成功？",
        options: [
            { text: "世俗认可，名利双收", scores: { leadership: 2, pragmatism: 1 } },
            { text: "内心充实，自我实现", scores: { introspection: 2, wisdom: 1 } },
            { text: "自由自在，随心所欲", scores: { freedom: 2, emotion: 1 } },
            { text: "平衡和谐，家庭事业兼顾", scores: { balance: 2, discipline: 1 } }
        ]
    },
    {
        id: 32,
        text: "遇到不喜欢的人，你会？",
        options: [
            { text: "直接表现出来", scores: { emotion: 2, courage: 1 } },
            { text: "保持距离，礼貌应对", scores: { discipline: 2, balance: 1 } },
            { text: "试图理解，包容差异", scores: { wisdom: 2, social: 1 } },
            { text: "视情况处理，灵活应对", scores: { pragmatism: 2, logic: 1 } }
        ]
    },
    {
        id: 33,
        text: "你对孤独的感受是？",
        options: [
            { text: "享受孤独，这是自由", scores: { introspection: 2, freedom: 1 } },
            { text: "害怕孤独，需要陪伴", scores: { social: 2, emotion: 1 } },
            { text: "孤独是思考的良机", scores: { wisdom: 2, introspection: 1 } },
            { text: "偶尔可以，不能太久", scores: { balance: 2, social: 1 } }
        ]
    },
    {
        id: 34,
        text: "你的消费观是？",
        options: [
            { text: "精打细算，注重性价比", scores: { pragmatism: 2, logic: 1 } },
            { text: "喜欢就买，不必纠结", scores: { emotion: 2, freedom: 1 } },
            { text: "极简主义，够用即可", scores: { introspection: 1, balance: 1 } },
            { text: "看情况，该省省该花花", scores: { balance: 2, discipline: 1 } }
        ]
    },
    {
        id: 35,
        text: "你对竞争的态度是？",
        options: [
            { text: "享受竞争，激发潜能", scores: { courage: 2, action: 2 } },
            { text: "理性竞争，策略为先", scores: { logic: 2, pragmatism: 1 } },
            { text: "不喜竞争，更重合作", scores: { balance: 2, social: 1 } },
            { text: "超然物外，不参与其中", scores: { introspection: 2, freedom: 1 } }
        ]
    },
    {
        id: 36,
        text: "你会为了梦想放弃稳定吗？",
        options: [
            { text: "会，梦想更重要", scores: { courage: 2, freedom: 2 } },
            { text: "不会，稳定是基础", scores: { pragmatism: 2, discipline: 1 } },
            { text: "看情况，权衡后决定", scores: { logic: 2, balance: 1 } },
            { text: "梦想和稳定不矛盾", scores: { wisdom: 1, balance: 1 } }
        ]
    },
    {
        id: 37,
        text: "你对艺术的态度是？",
        options: [
            { text: "深深热爱，不可或缺", scores: { emotion: 2, freedom: 2 } },
            { text: "欣赏但不痴迷", scores: { balance: 1, wisdom: 1 } },
            { text: "通过艺术理解人生", scores: { wisdom: 2, introspection: 1 } },
            { text: "兴趣有限，更重实际", scores: { pragmatism: 1, action: 1 } }
        ]
    },
    {
        id: 38,
        text: "你更相信？",
        options: [
            { text: "命运注定，顺应天命", scores: { introspection: 2, balance: 1 } },
            { text: "人定胜天，努力改变", scores: { courage: 2, action: 2 } },
            { text: "命运与努力各占一半", scores: { wisdom: 2, balance: 1 } },
            { text: "务实行动，不论命运", scores: { pragmatism: 2, logic: 1 } }
        ]
    },
    {
        id: 39,
        text: "你理想中的人际关系是？",
        options: [
            { text: "君子之交淡如水", scores: { introspection: 2, balance: 1 } },
            { text: "热情温暖，彼此依靠", scores: { emotion: 2, social: 2 } },
            { text: "志同道合，共同成长", scores: { wisdom: 1, balance: 1 } },
            { text: "互利共赢，务实合作", scores: { pragmatism: 2, logic: 1 } }
        ]
    },
    {
        id: 40,
        text: "如果可以，你最想要的超能力是？",
        options: [
            { text: "预知未来，洞察先机", scores: { wisdom: 2, logic: 2 } },
            { text: "过目不忘，博学多识", scores: { wisdom: 2, discipline: 1 } },
            { text: "飞行自由，无拘无束", scores: { freedom: 2, emotion: 2 } },
            { text: "超强力量，战无不胜", scores: { courage: 2, action: 2 } }
        ]
    }
];

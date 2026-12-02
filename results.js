const historicalFigures = [
    {
        name: "诸葛亮",
        tagline: "智谋天下，运筹帷幄",
        type: "谋士",
        traits: "你拥有超凡的智慧和缜密的思维，善于分析局势、制定策略。做事讲究逻辑和计划，很少冲动行事。你内敛沉稳，不轻易表露情绪，但内心有着坚定的信念和使命感。",
        reason: "就像诸葛亮一样，你习惯于在行动前深思熟虑，善于从全局把握问题的本质。你更愿意在幕后运筹帷幄，而非冲在最前线。你的决策往往经过理性分析，注重长远利益而非一时得失。",
        advantage: "你的逻辑思维能力极强，能够在复杂的局面中找到突破口。在关键时刻，你的冷静和智慧往往能拯救整个局面。你适合做战略规划、咨询分析或需要深度思考的工作。",
        easter: "如果你生在三国，刘备一定会三顾茅庐来请你。不过要小心，太完美的人设容易被神化，记得偶尔展现一下人性的一面。",
        dimensions: { wisdom: 90, logic: 95, discipline: 85, introspection: 75, balance: 80 },
        requiredScores: { wisdom: 25, logic: 25 }
    },
    {
        name: "李白",
        tagline: "诗酒年华，仗剑天涯",
        type: "诗人",
        traits: "你是天生的浪漫主义者，情感丰富、想象力非凡。崇尚自由，不愿受世俗束缚，喜欢随心所欲地生活。你有艺术天赋，善于用独特的方式表达内心世界，对美的事物有着敏锐的感知力。",
        reason: "就像李白一样，你向往「人生得意须尽欢」的洒脱人生。你不喜欢按部就班的生活，更愿意追随内心的声音。你的情绪表达直接而热烈，有时显得不够现实，但这正是你的魅力所在。",
        advantage: "你的创造力和感受力是你最大的财富。在艺术、文学、设计等需要灵感和想象力的领域，你往往能创造出令人惊艳的作品。你的真性情也让你在人际交往中显得格外真诚可爱。",
        easter: "你可能经常在深夜emo,写出一些自己都不好意思看的文字。不过没关系，李白也是这样，他的很多诗都是喝醉后写的。",
        dimensions: { emotion: 95, freedom: 90, wisdom: 70, balance: 60, introspection: 65 },
        requiredScores: { emotion: 25, freedom: 20 }
    },
    {
        name: "秦始皇",
        tagline: "一统六合，千古一帝",
        type: "帝王",
        traits: "你有强烈的领导欲和掌控欲,目标明确、执行力超强。你不满足于平凡，渴望成就一番大事业。你果敢决断，敢于承担风险，在关键时刻能够做出艰难的选择。你相信规则和秩序，善于建立体系。",
        reason: "就像秦始皇一样，你有着改变世界的野心和魄力。你不会被传统束缚，敢于打破旧有格局创造新秩序。你相信通过自己的努力和智慧可以掌控命运，实现宏大的目标。",
        advantage: "你的领导力和执行力是你最大的优势。在需要决策和推动的场合，你往往能够脱颖而出。你适合做管理者、创业者或任何需要开拓和建立的工作。你的意志力能让你克服常人难以想象的困难。",
        easter: "建议你定期做做心理建设，因为站在高处确实有点冷。另外，记得多听听身边人的意见，毕竟孟姜女哭倒长城的故事你应该听过。",
        dimensions: { leadership: 95, action: 90, courage: 85, discipline: 90, logic: 80 },
        requiredScores: { leadership: 20, action: 20, courage: 15 }
    },
    {
        name: "庄子",
        tagline: "逍遥游世，物我两忘",
        type: "隐士",
        traits: "你是深刻的思考者，喜欢探索生命和宇宙的本质。你看淡世俗的名利，更在意精神世界的充实和自由。你享受独处，在孤独中你能找到平静和智慧。你对世界有着独特而深刻的理解。",
        reason: "就像庄子一样，你追求精神上的绝对自由，不愿被任何外在的东西束缚。你能够超脱于世俗之外，用哲学的眼光看待一切。在别人纠结于得失的时候，你已经看到了更深层的真相。",
        advantage: "你的思想深度是你最大的财富。你能够在复杂的世界中保持清醒和独立，不被外界的喧嚣所迷惑。你适合从事哲学、写作、研究等需要深度思考的工作。你的智慧能够帮助他人跳出困境,看到新的可能。",
        easter: "你可能经常被朋友吐槽太佛系、不接地气。但没关系，庄子当年也是这样，他连宰相都不稀罕做。有时候，不合群恰恰说明你是对的。",
        dimensions: { introspection: 95, wisdom: 90, freedom: 85, balance: 80, emotion: 60 },
        requiredScores: { introspection: 25, wisdom: 20 }
    },
    {
        name: "关羽",
        tagline: "义薄云天，忠勇无双",
        type: "侠客",
        traits: "你重情重义，把承诺和信用看得比生命还重。你勇敢果决，面对困难从不退缩，有着强烈的正义感。你性格直率，不喜欢拐弯抹角，做事光明磊落。你尊重传统价值，相信忠诚和道义。",
        reason: "就像关羽一样，你是天生的行动派，说到做到，绝不食言。你无法容忍不公和背叛，会毫不犹豫地站出来维护正义。在朋友需要帮助时，你永远是最可靠的那个人。",
        advantage: "你的忠诚和勇气是你最大的魅力。在这个复杂的世界里，你的真诚和正直显得格外珍贵。你适合需要执行力和担当的工作，在关键时刻，人们会本能地信任你、依靠你。",
        easter: "你可能因为太讲义气而吃过亏，也可能因为太直而得罪过人。但这就是你，宁可自己吃亏也不愿背弃原则。记得，关羽最后也是因为太骄傲才大意失荆州的，适当圆融一点没坏处。",
        dimensions: { courage: 95, action: 90, discipline: 85, emotion: 75, social: 70 },
        requiredScores: { courage: 25, action: 20 }
    },
    {
        name: "苏轼",
        tagline: "把酒问月，豁达一生",
        type: "文人",
        traits: "你才华横溢、兴趣广泛，对生活充满热情。你既能感受深刻的情感，又能保持豁达的心态。你善于在逆境中寻找意义，把人生的苦难转化为艺术和智慧。你热爱生活的美好，也能接受它的不完美。",
        reason: "就像苏轼一样，你是个充满矛盾又和谐统一的人。你有诗人的情怀，也有哲人的通透；你会为世事感伤，也能转头一笑而过。你不完全出世，也不完全入世，在两者之间找到了自己的平衡。",
        advantage: "你的这种平衡感是极为难得的品质。你既能够深刻感受生活,又不会被情绪淹没；既有理想追求，又能脚踏实地。你适合需要创造力和人文关怀的工作，你的作品往往能够触动人心。",
        easter: "你可能是朋友圈里最会自我安慰的人，无论遇到什么事都能找到积极的一面。苏轼被贬黄州，还发明了东坡肉。你大概也是那种能在困境中发现乐趣的人。",
        dimensions: { wisdom: 85, emotion: 85, balance: 90, freedom: 75, introspection: 75 },
        requiredScores: { wisdom: 18, emotion: 18, balance: 18 }
    },
    {
        name: "韩信",
        tagline: "国士无双，兵仙奇谋",
        type: "将领",
        traits: "你善于捕捉机会，在关键时刻能够做出精准判断。你既有勇气又有谋略，懂得何时进攻何时防守。你不满足于按照常规方式做事，常能想出出人意料的方案。你有着强烈的进取心和证明自己的欲望。",
        reason: "就像韩信一样，你能够在逆境中看到转机，在别人认为不可能的地方创造可能。你的战略眼光和灵活变通让你在竞争中占据优势。你忍辱负重，知道真正的强大不是一时的意气用事。",
        advantage: "你在实战中的应变能力是你最大的优势。你不会被理论束缚，而是根据实际情况灵活调整策略。你适合需要策略和执行并重的工作，特别是在快速变化、竞争激烈的环境中，你往往能脱颖而出。",
        easter: "你可能经历过「胯下之辱」式的委屈，但你懂得隐忍和等待。不过要记住韩信的教训：再有能力也要学会处理人际关系，毕竟他最后就是死在这上面的。",
        dimensions: { logic: 85, action: 85, courage: 80, pragmatism: 90, wisdom: 75 },
        requiredScores: { logic: 18, action: 18, pragmatism: 18 }
    },
    {
        name: "王阳明",
        tagline: "知行合一，致良知",
        type: "智者",
        traits: "你既是思想者也是实践者，不满足于纸上谈兵。你相信真正的智慧来自于内心的觉察和实际的行动。你善于反思，不断追问事物的本质。你有很强的自律性，能够言行一致。",
        reason: "就像王阳明一样，你追求的不仅是知识的积累，更是智慧的修炼和实践的统一。你相信每个人都有内在的良知，问题的答案不在外部而在内心。你既能打仗平叛，又能讲学授道，文武双全。",
        advantage: "你的「知行合一」是最珍贵的品质。在这个充满焦虑和空谈的时代，你能够真正做到言行一致、知道做到。你适合需要深度思考又需要实际执行的工作，你能够在理论和实践之间建立真正的桥梁。",
        easter: "你可能经常半夜爬起来记录突然的顿悟，朋友们都觉得你有点神神叨叨。但王阳明就是在被贬贵州的破庙里「龙场悟道」的，所以艰难的处境反而可能是你突破的契机。",
        dimensions: { wisdom: 90, discipline: 85, action: 80, introspection: 85, balance: 80 },
        requiredScores: { wisdom: 20, discipline: 18, action: 15 }
    },
    {
        name: "范仲淹",
        tagline: "先忧后乐，心怀天下",
        type: "贤者",
        traits: "你有着强烈的社会责任感和使命感，关心他人胜过关心自己。你做事讲原则、有底线,不会为了个人利益放弃正义。你既有理想主义的一面，又很务实，懂得如何在现实中推进理想。",
        reason: "就像范仲淹一样，你「先天下之忧而忧，后天下之乐而乐」。你无法对苦难视而不见，总想做点什么来改善现状。你相信个人的价值在于对社会的贡献，这种信念支撑着你在困难中坚持。",
        advantage: "你的这种济世情怀在今天尤其珍贵。你适合公共服务、教育、公益等领域的工作。人们信任你，因为他们知道你是真心为他们考虑。你的人格魅力往往能够凝聚起一群志同道合的人。",
        easter: "你可能是朋友里最操心的那个，别人的事都能让你焦虑半天。记得偶尔也要「后天下之忧而忧」，先把自己照顾好，才有能力照顾别人。范仲淹那么忙，也要抽空喝喝茶、写写诗。",
        dimensions: { balance: 90, wisdom: 85, discipline: 85, social: 80, pragmatism: 75 },
        requiredScores: { balance: 20, wisdom: 18, discipline: 15 }
    },
    {
        name: "陶渊明",
        tagline: "采菊东篱，不为五斗米折腰",
        type: "隐士",
        traits: "你向往简单自然的生活，不愿为了外在的东西牺牲内心的自由。你看重精神生活胜过物质享受，更愿意过质朴但自主的日子。你有自己的原则和底线，不会轻易妥协。",
        reason: "就像陶渊明一样，你不愿「为五斗米折腰」，宁可清贫也要保持人格独立。你向往「采菊东篱下，悠然见南山」的生活状态，不追求功名利禄，只求内心安宁。你可能在职场上显得不够积极，但那是因为你有不同的人生追求。",
        advantage: "你的这种清醒和坚持是难能可贵的。在这个物欲横流的时代，你能够保持内心的纯净和独立。你适合做自由职业者、艺术家或任何能让你掌控自己生活节奏的工作。你的生活态度能够感染他人，让人反思什么才是真正重要的。",
        easter: "你可能经常被催婚、催升职、催买房，但你内心毫无波澜。陶渊明辞官回家种田，亲戚朋友肯定也觉得他疯了。不过几百年后，大家都记得他，那些劝他的人早就没人知道了。",
        dimensions: { freedom: 90, introspection: 85, balance: 85, emotion: 70, wisdom: 75 },
        requiredScores: { freedom: 22, introspection: 18 }
    },
    {
        name: "武则天",
        tagline: "巾帼不让须眉，唯一女帝",
        type: "帝王",
        traits: "你有强大的内心和坚定的意志，不会因为他人的眼光改变自己的目标。你聪明、有手腕，善于在复杂的环境中生存和发展。你不甘于平庸，渴望证明自己的价值。你敢于挑战传统和权威。",
        reason: "就像武则天一样，你不会接受社会给你设定的界限，你要自己定义成功。你有着超乎常人的野心和魄力，也有实现目标的智慧和手段。在别人说不可能的时候，你偏要做给他们看。",
        advantage: "你的开拓精神和坚韧性格是你最大的武器。你适合在需要突破和创新的领域发展，你不会被「这事没人做过」吓倒，反而会因此更加兴奋。你能够在逆境中越挫越勇，最终达到别人想都不敢想的高度。",
        easter: "你可能经常被说太强势、不好相处，但你知道这只是因为你威胁到了某些人。武则天当年也被骂了一千多年，但这不妨碍她成为历史上唯一的女皇帝。记住，做自己就好，不需要所有人都喜欢你。",
        dimensions: { leadership: 90, courage: 90, pragmatism: 85, action: 85, logic: 80 },
        requiredScores: { leadership: 20, courage: 18, pragmatism: 15 }
    },
    {
        name: "张衡",
        tagline: "博学多才，科学先驱",
        type: "学者",
        traits: "你对世界充满好奇心，喜欢探索未知的领域。你逻辑严密、善于观察，能够从细节中发现规律。你做事认真细致，追求精确和完美。你相信知识的力量，愿意用一生去研究和创造。",
        reason: "就像发明地动仪的张衡一样，你是天生的科学家。你不满足于表面的答案，总想弄清楚事物的原理。你有着超越时代的眼光，能够看到别人看不到的可能性。你的价值可能不会立刻被认可，但时间会证明一切。",
        advantage: "你的求知欲和钻研精神是你最宝贵的品质。你适合从事研究、技术、工程等需要深度专业知识的工作。你能够在某个领域做到极致，成为真正的专家。你的发现和创造可能会改变世界。",
        easter: "你可能经常因为太专注而忘记吃饭，或者和朋友聊天时不自觉就讲起了专业知识把人聊跑了。不过没关系，张衡当年研究天文时,估计也被人当成怪人。天才总是孤独的，享受这种孤独吧。",
        dimensions: { logic: 95, wisdom: 85, discipline: 90, introspection: 75, pragmatism: 70 },
        requiredScores: { logic: 25, discipline: 20 }
    }
];

// 计算匹配结果的函数
function calculateResult(scores) {
    let bestMatch = null;
    let bestScore = -1;

    historicalFigures.forEach(figure => {
        // 检查必要条件
        let meetsRequirements = true;
        for (let dim in figure.requiredScores) {
            if (scores[dim] < figure.requiredScores[dim]) {
                meetsRequirements = false;
                break;
            }
        }

        if (!meetsRequirements) return;

        // 计算匹配度
        let matchScore = 0;
        for (let dim in figure.dimensions) {
            if (scores[dim]) {
                // 使用权重计算，越接近人物维度得分越高
                let diff = Math.abs(figure.dimensions[dim] - scores[dim]);
                matchScore += (100 - diff) * (figure.requiredScores[dim] || 1);
            }
        }

        if (matchScore > bestScore) {
            bestScore = matchScore;
            bestMatch = figure;
        }
    });

    // 如果没有完美匹配，使用降级匹配
    if (!bestMatch) {
        bestMatch = historicalFigures.reduce((best, figure) => {
            let score = 0;
            for (let dim in figure.dimensions) {
                if (scores[dim]) {
                    score += Math.min(scores[dim], figure.dimensions[dim]);
                }
            }
            return score > (best.score || 0) ? { figure, score } : best;
        }, {}).figure || historicalFigures[5]; // 默认苏轼
    }

    return bestMatch;
}

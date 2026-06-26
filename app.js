/**
 * 儿童多元智能测评系统 - 核心逻辑 (app.js)
 * 严格基于霍华德·加德纳多元智能理论 (8个智能维度，各5道题，共40题)
 */

// 智能维度元数据定义
const INTELLIGENCE_METADATA = {
    linguistic: {
        name: '语言智能',
        enName: 'Linguistic',
        emoji: '💬',
        color: '#ff7043', // 活力橙
        gradient: 'linear-gradient(135deg, #ff8a65, #ff7043)',
        desc: '对语言、文字的敏感度，包括阅读、写作、口头表达及外语学习能力。'
    },
    logical: {
        name: '数理逻辑智能',
        enName: 'Logical-Mathematical',
        emoji: '🔢',
        color: '#42a5f5', // 智慧蓝
        gradient: 'linear-gradient(135deg, #64b5f6, #42a5f5)',
        desc: '运用数字、逻辑推理和解决科学问题的能力，对因果关系敏感。'
    },
    spatial: {
        name: '空间智能',
        enName: 'Spatial',
        emoji: '🎨',
        color: '#ab47bc', // 创造紫
        gradient: 'linear-gradient(135deg, #ba68c8, #ab47bc)',
        desc: '在脑海中重现、旋转和操作三维空间的能力，对色彩、线条和空间敏感。'
    },
    kinesthetic: {
        name: '身体运动智能',
        enName: 'Bodily-Kinesthetic',
        emoji: '🏃‍♂️',
        color: '#26a69a', // 敏捷绿
        gradient: 'linear-gradient(135deg, #4db6ac, #26a69a)',
        desc: '协调身体各部分、动手制作、控制物体以及进行体育或舞蹈的能力。'
    },
    musical: {
        name: '音乐智能',
        enName: 'Musical',
        emoji: '🎵',
        color: '#ffca28', // 韵律黄
        gradient: 'linear-gradient(135deg, #ffd54f, #ffca28)',
        desc: '感知、欣赏、表达和创作音调、旋律、音色和节奏的能力。'
    },
    interpersonal: {
        name: '人际交往智能',
        enName: 'Interpersonal',
        emoji: '👥',
        color: '#ec407a', // 暖心粉
        gradient: 'linear-gradient(135deg, #f06292, #ec407a)',
        desc: '理解、察觉他人情绪、动机和需求，并与他人和谐沟通合作的能力。'
    },
    intrapersonal: {
        name: '内省智能',
        enName: 'Intrapersonal',
        emoji: '🧘‍♂️',
        color: '#78909c', // 深邃蓝灰
        gradient: 'linear-gradient(135deg, #90a4ae, #78909c)',
        desc: '自我认知、反思、管理情绪、明确目标以及保持独立见解的能力。'
    },
    naturalist: {
        name: '自然观察智能',
        enName: 'Naturalist',
        emoji: '🍀',
        color: '#66bb6a', // 生态绿
        gradient: 'linear-gradient(135deg, #81c784, #66bb6a)',
        desc: '认识、分类和利用自然界中动植物、岩石和环境要素的能力。'
    }
};

// 40道儿童化测试题库（针对6-12岁适配）
const QUESTIONS = [
    // === 语言智能 (Linguistic) ===
    {
        id: 1,
        category: 'linguistic',
        text: '我非常喜欢听好听的故事、看课外书，或者向别人讲笑话。',
        enText: 'I love listening to stories, reading books, or telling jokes.'
    },
    {
        id: 2,
        category: 'linguistic',
        text: '我很容易记住听过的新词语、好玩的句子，或者是动画片里的台词。',
        enText: 'I easily remember new words, phrases, or movie lines.'
    },
    {
        id: 3,
        category: 'linguistic',
        text: '我喜欢写日记、编有趣的小故事，或者给亲友写贺卡、写信。',
        enText: 'I enjoy writing journals, stories, or letters/cards.'
    },
    {
        id: 4,
        category: 'linguistic',
        text: '我喜欢玩字谜、成语接龙，或者学校里的拼写、古诗词游戏。',
        enText: 'I like word puzzles, idiom chain games, or spelling challenges.'
    },
    {
        id: 5,
        category: 'linguistic',
        text: '我很擅长向别人解释我的想法，别人总能听懂我讲的意思。',
        enText: 'I am good at explaining my ideas so others can easily understand.'
    },

    // === 数理逻辑智能 (Logical) ===
    {
        id: 6,
        category: 'logical',
        text: '我喜欢做数学谜题、玩数独，或者研究各种和数字有关的游戏。',
        enText: 'I like math puzzles, Sudoku, or number games.'
    },
    {
        id: 7,
        category: 'logical',
        text: '我喜欢玩象棋、五子棋、飞行棋等需要动脑筋想策略的棋类或卡牌游戏。',
        enText: 'I enjoy strategy board games like chess, checkers, or cards.'
    },
    {
        id: 8,
        category: 'logical',
        text: '我经常好奇地问“为什么”，喜欢研究玩具、钟表或电脑是怎样运转的。',
        enText: 'I often ask "why" and love exploring how toys, clocks, or computers work.'
    },
    {
        id: 9,
        category: 'logical',
        text: '我喜欢把自己的文具、积木或玩具分门别类整理好，比如按颜色或大小分类。',
        enText: 'I like sorting my stationeries, Lego, or toys by color, shape, or size.'
    },
    {
        id: 10,
        category: 'logical',
        text: '我喜欢做简单的科学小实验，或者解答推理侦探类的题目。',
        enText: 'I love doing simple science experiments or solving detective riddles.'
    },

    // === 空间智能 (Spatial) ===
    {
        id: 11,
        category: 'spatial',
        text: '我喜欢画画、涂鸦、做手工泥塑，或者用彩笔设计好看的卡片。',
        enText: 'I love drawing, painting, making crafts, or designing colorful cards.'
    },
    {
        id: 12,
        category: 'spatial',
        text: '我特别喜欢玩乐高积木、拼图，或者用废纸盒拼搭复杂的城堡。',
        enText: 'I enjoy Lego, jigsaw puzzles, or building model castles from boxes.'
    },
    {
        id: 13,
        category: 'spatial',
        text: '我看地图或图画说明书很轻松，在去过的地方不容易迷路。',
        enText: 'I read maps or manuals easily and seldom get lost in places I visited.'
    },
    {
        id: 14,
        category: 'spatial',
        text: '我能在脑海里想象出立体图形从侧面或者后面看过去是什么样子的。',
        enText: 'I can easily imagine what a 3D shape looks like from the side or back.'
    },
    {
        id: 15,
        category: 'spatial',
        text: '我很容易注意到画面或风景中的细节，常发现别人没注意到的小东西。',
        enText: 'I quickly notice fine details in pictures or scenes that others miss.'
    },

    // === 身体运动智能 (Kinesthetic) ===
    {
        id: 16,
        category: 'kinesthetic',
        text: '我喜欢奔跑、跳跃、打球、跳舞，或者参加各种体育运动。',
        enText: 'I love running, jumping, playing ball, dancing, or other sports.'
    },
    {
        id: 17,
        category: 'kinesthetic',
        text: '我的平衡感很好，喜欢玩平衡车、轮滑、攀爬架或爬树。',
        enText: 'I have good balance and enjoy scooting, rollerblading, or climbing.'
    },
    {
        id: 18,
        category: 'kinesthetic',
        text: '我喜欢用双手制作东西，比如切水果泥、拧螺丝、缝沙包或做模型。',
        enText: 'I love using my hands to make things, assemble tools, or craft models.'
    },
    {
        id: 19,
        category: 'kinesthetic',
        text: '学习新的体育技巧或跳舞动作时，我模仿几遍就能掌握。',
        enText: 'I learn new physical sports or dance moves very quickly by copying.'
    },
    {
        id: 20,
        category: 'kinesthetic',
        text: '让我长时间坐着不动很困难，我喜欢一边动身体一边做事情。',
        enText: 'It is hard for me to sit still for long; I like moving while thinking.'
    },

    // === 音乐智能 (Musical) ===
    {
        id: 21,
        category: 'musical',
        text: '在写作业、画画或玩耍时，我喜欢轻声哼歌或者跟着节奏摇摆。',
        enText: 'I like humming songs or swaying to the rhythm while studying or playing.'
    },
    {
        id: 22,
        category: 'musical',
        text: '我能很容易听出别人唱歌是不是跑调，或者曲子的节奏变快了。',
        enText: 'I can easily tell if someone sings off-key or if the tempo changes.'
    },
    {
        id: 23,
        category: 'musical',
        text: '我正在学习一种乐器（如钢琴、小提琴、笛子），或者我非常想学一门乐器。',
        enText: 'I play a musical instrument, or I would strongly love to learn one.'
    },
    {
        id: 24,
        category: 'musical',
        text: '听歌时，我常忍不住用手敲击桌子，或者用脚打节拍。',
        enText: 'I often tap my fingers or stamp my feet to the beat of a song.'
    },
    {
        id: 25,
        category: 'musical',
        text: '我记忆歌曲旋律特别快，一首歌听上两三遍，我就能哼唱出大体旋律。',
        enText: 'I memorize melodies quickly; after listening a few times, I can hum it.'
    },

    // === 人际交往智能 (Interpersonal) ===
    {
        id: 26,
        category: 'interpersonal',
        text: '我喜欢和大家一起玩，在班里或者小区里很容易交到新朋友。',
        enText: 'I love group games and make new friends very easily.'
    },
    {
        id: 27,
        category: 'interpersonal',
        text: '我能看懂别人的脸色或动作，快速知道他们是开心、难过还是生气。',
        enText: 'I can read others expressions to know if they are happy, sad, or angry.'
    },
    {
        id: 28,
        category: 'interpersonal',
        text: '当朋友或同学吵架时，我乐意去当“和事佬”帮他们和好。',
        enText: 'I like helping classmates resolve arguments and reconcile.'
    },
    {
        id: 29,
        category: 'interpersonal',
        text: '在小组讨论或者联欢会中，别人觉得我能出好主意，喜欢听我指挥。',
        enText: 'In groups, others often look up to me and follow my lead.'
    },
    {
        id: 30,
        category: 'interpersonal',
        text: '我非常愿意和朋友分享我的玩具、零食，或者交流自己知道的趣事。',
        enText: 'I enjoy sharing my toys, snacks, or interesting news with friends.'
    },

    // === 内省智能 (Intrapersonal) ===
    {
        id: 31,
        category: 'intrapersonal',
        text: '我很清楚自己的优点是什么，也知道自己哪些地方需要更加努力。',
        enText: 'I know my strengths well and understand where I need to improve.'
    },
    {
        id: 32,
        category: 'intrapersonal',
        text: '我喜欢有自己独处的时间，一个人静静画画、拼图、写日记或思考。',
        enText: 'I enjoy having time alone to paint, reflect, write, or think.'
    },
    {
        id: 33,
        category: 'intrapersonal',
        text: '当我心情不好（生气或伤心）时，我能够通过听歌、看书让自己静下来。',
        enText: 'When upset, I know how to calm down by listening to music or reading.'
    },
    {
        id: 34,
        category: 'intrapersonal',
        text: '我会给自己设定目标（比如学会骑车、写完练习），并努力想办法去完成。',
        enText: 'I set goals for myself and put effort into achieving them.'
    },
    {
        id: 35,
        category: 'intrapersonal',
        text: '我有自己独立的想法，不会因为别人都在做某件事就盲目跟着学。',
        enText: 'I have my own opinions and do not just follow what everyone else is doing.'
    },

    // === 自然观察智能 (Naturalist) ===
    {
        id: 36,
        category: 'naturalist',
        text: '我非常喜爱小动物，乐于照顾它们，比如给小狗喂食、观察小鸟飞翔。',
        enText: 'I love animals and enjoy caring for them or watching wild birds.'
    },
    {
        id: 37,
        category: 'naturalist',
        text: '我喜欢养植物花草，喜欢去公园、郊外爬山或者在树林里散步。',
        enText: 'I like gardening, growing plants, or hiking in forests and parks.'
    },
    {
        id: 38,
        category: 'naturalist',
        text: '我喜欢收集特别的石头、漂亮的落叶、贝壳，或者用放大镜观察昆虫。',
        enText: 'I enjoy collecting stones, fallen leaves, shells, or observing bugs.'
    },
    {
        id: 39,
        category: 'naturalist',
        text: '我很容易发现天气的细微变化，比如云朵的形状、空气的味道或者季节转换。',
        enText: 'I easily notice weather shifts, shape of clouds, or seasonal cues.'
    },
    {
        id: 40,
        category: 'naturalist',
        text: '我爱看关于大自然、野生动物、恐龙或宇宙奥秘的电视科普片和科普读物。',
        enText: 'I love watching nature documentaries or reading science books about space.'
    }
];

// 评估报告模板内容（针对4个得分等级：卓越、优势、平衡、潜能）
const EVALUATION_DATABASE = {
    linguistic: {
        levels: {
            excellent: {
                levelName: '卓越智能',
                description: '你是一个天生的小演讲家与故事创作家！对文字、节奏和语调非常敏感，具有极强的口头与书面表达能力。你不仅能轻松记忆复杂信息，还能用精彩的词汇组织出说服力十足的发言。',
                studyTips: '在学习中，可以试着把难懂的内容“讲”给玩偶或爸爸妈妈听，在教授别人的过程中加深理解；鼓励自己写创意日记、甚至开始尝试写小说；可以通过辩论或演讲活动来提高逻辑表达。',
                parentGuide: '建议为孩子提供开放式的讨论氛围，多就社会话题、科普现象进行交流；购买深度文学著作或传记类书籍；支持孩子参加演讲、话剧、创意写作等进阶俱乐部。',
                activities: '亲子角色扮演辩论赛、撰写专属的“家族报纸”或“每日故事卡”、词语接龙与接飞花令游戏。',
                careerPaths: '作家、新闻记者、律师、演说家、主持人、外事翻译人员、教育家。'
            },
            strong: {
                levelName: '优势明显',
                description: '你很善于使用文字来传递心声，喜欢阅读，且说话做事有条有理。你能够熟练使用学过的新词语，并且能在交谈中表现得自信得体。',
                studyTips: '多利用思维导图将文字要点整理出来；在朗读或默读课文时，配合写读书笔记；遇到生词时，通过造句来加深记忆。',
                parentGuide: '丰富家中的藏书库，从连环画平稳过渡到纯文字书籍；鼓励孩子大声朗读，并询问“你对这个故事有什么看法？”以刺激深层思考。',
                activities: '每日睡前故事反转大赛（改写结局）、猜词谜、词汇拼接桌游（如拼字卡牌）。',
                careerPaths: '编辑、文案策划、教师、公关顾问、广播主播。'
            },
            balanced: {
                levelName: '平稳过渡',
                description: '你具备正常的语言交流和表达能力，能清晰地读写和阐述基本内容，但在将复杂思绪化为华丽词藻或克服公开演讲的紧张感上，还有提升的空间。',
                studyTips: '每天坚持出声朗读10分钟，培养对语言的肌肉记忆；在表达之前，先在纸上写下三句最想说的话，帮助理清思路。',
                parentGuide: '在孩子说话时给予耐心的倾听，不要急着打断或代其表达；多赞美孩子用得好的词汇，降低公开表达的挫败感。',
                activities: '亲子轮流朗读绘本、制作精美的节日手抄报、进行简单的日常心情播报。',
                careerPaths: '行政助理、业务专员、客户支持、文秘工作者。'
            },
            potential: {
                levelName: '潜能待发',
                description: '在语言表达、长篇阅读或书面写作上，你或许觉得有些吃力。别灰心，这可能意味着你更倾向于直观的视觉、运动等其他通道来接受世界，语言的潜能正在后台静静蓄力。',
                studyTips: '可以把文字和画面结合起来，利用图画书、漫画书或图表来辅助记忆文字；每次只背诵或默写一句短短的话，循序渐进。',
                parentGuide: '减少枯燥的抄写任务；采用“亲子共读”形式，由家长读主线，孩子念拟声词或简单对话；把说话写成小卡片，以游戏化的方式累积词汇。',
                activities: '“你看图画我配音”游戏、通过手势辅助背诵古诗、用录音笔录下孩子平时随口哼的小调或说的话。',
                careerPaths: '需要结合空间或运动等智能的多维工作，如工艺制作者、技术操作员等。'
            }
        }
    },
    logical: {
        levels: {
            excellent: {
                levelName: '卓越智能',
                description: '你拥有强大的探险家大脑，对数字、因果关系和抽象概念极具天赋！你能够飞快地从杂乱无章的数据中提取规律，并用严密的逻辑一步步剖析问题，是一个绝佳的科学理科苗子。',
                studyTips: '尝试学习初级少儿编程（如Scratch），通过编写小游戏训练逻辑思维；在做错题时，梳理出其底层的公式和原理，建立自己的“错题原理库”；多做一些高强度的逻辑解谜和数理竞赛题。',
                parentGuide: '不要只问孩子最终答案，要多问“你是怎么一步步推导出来的？”；为孩子购置乐高机械组、电路实验盒等探索玩具；带孩子去科学馆、参加少儿黑客松或数学沙龙。',
                activities: '编程控制小机器人、逻辑解谜挑战（如高级数独、九连环）、建立日常记账或模拟投资的趣味家庭理财游戏。',
                careerPaths: '软件工程师、数学家、数据分析师、科研学者、金融精算师、侦探。'
            },
            strong: {
                levelName: '优势明显',
                description: '你在理科思维上表现出色，喜欢寻找规律和解决实际问题。对于生活中的“十万个为什么”，你总希望能得到科学合理的答复，数字敏感度较高。',
                studyTips: '学习时注重分类归纳，可以用列表和表格对比不同的知识点；多挑战一些中等难度的应用题或策略性卡牌桌游。',
                parentGuide: '为孩子准备关于科学原理的科普立体书；引导孩子观察日常现象背后的科学解释，例如“水开时为什么会冒热气？”。',
                activities: '玩魔方、研究趣味物理小百科、参与具有资源分配性质的多人桌游（如大富翁、卡坦岛）。',
                careerPaths: '会计师、系统架构师、研究助理、技术工程师、理财分析师。'
            },
            balanced: {
                levelName: '平稳过渡',
                description: '你对数理逻辑有着中等的适应能力，能够应付课本上的基本运算和日常的逻辑判断。但在面对十分复杂的几何证明或多变量问题时，可能会觉得有点累。',
                studyTips: '做题时，把抽象的公式具象化，比如用实物水果或小石子来代表数字；将复杂的步骤拆分成一小段一小段，每次只推理一步。',
                parentGuide: '不要强迫孩子进行过度超前的奥数培训，避免挫伤积极性；将数理计算带入到生活实景中，例如超市购物算账、计划家庭出行公里数。',
                activities: '超市“小小收银员”算账游戏、用扑克牌玩“24点”、简单折纸中的对称性观察。',
                careerPaths: '行政管理人员、产品运营、零售分析员、业务主管。'
            },
            potential: {
                levelName: '潜能待发',
                description: '纯数字和长链条的逻辑推理可能会让你感到迷茫或枯燥。这很正常，这说明你的大脑更喜欢温暖的叙事或者跃动的感觉。我们可以通过更有趣的通路逐步唤醒你的逻辑智能。',
                studyTips: '把数学题编成一个小小的冒险故事来做（例如：“3个骑士去打怪，各带了4把剑……”）；用彩色的荧光笔标注出公式里的不同字母。',
                parentGuide: '严禁说“你怎么这么笨”之类的话；尽量把逻辑问题实体化、图形化；利用生活中的日常例行活动来教导时间和顺序的概念（如：先穿衣服，再刷牙，接着吃早餐）。',
                activities: '乐高拼插数数游戏、烘焙过程中的量杯刻度称重、用彩珠串起具有特定颜色周期规律的项链。',
                careerPaths: '需要感性体验与直觉驱动的艺术设计、客户服务、市场推广等职业。'
            }
        }
    },
    spatial: {
        levels: {
            excellent: {
                levelName: '卓越智能',
                description: '你是个拥有立体透视眼和超级脑海画板的视觉大师！你能轻松看懂地图、拼搭复杂的乐高，大脑中能瞬间生成事物的立体结构。你对色彩、形状及空间构图的捕捉能力惊人，拥有无限的艺术创造力。',
                studyTips: '充分利用“视觉化学习法”，使用彩笔做图文并茂的思维导图、图卡来记忆历史事件和科学流程；在学习几何时，尝试用橡皮泥或牙签搭建模型来观察三维截面；可以涉猎3D动画设计或手绘排版。',
                parentGuide: '多带孩子参观艺术展览馆、设计双年展；提供专业画材与雕刻泥土，不要限制孩子的创作方向；鼓励其负责家中的房间软装设计或物品布局调整。',
                activities: '搭建宏伟的微缩沙盘或乐高城镇、担任户外旅行的“领航员”（带路和看图）、进行折纸建筑或趣味立体雕塑。',
                careerPaths: '建筑师、工业设计师、三维动画师、画家、摄影师、城市规划师、雕塑家。'
            },
            strong: {
                levelName: '优势明显',
                description: '你对美感、颜色和三维空间有很好的知觉。你喜爱在纸上创作，在方向感和读图上表现得轻车熟路，喜欢摆弄能动手组装的精巧物件。',
                studyTips: '在复习课文时，多看图解、表格和配图；对于难记的历史事件，在脑海里想象成一场电影画面。',
                parentGuide: '提供各种手工材料包，如木刻、布艺、拼图等；鼓励孩子将旅游所见通过画笔或摄影记录下来。',
                activities: '玩拼图和七巧板、尝试用相机或手机拍摄微距风景、亲自动手做立体生日卡片。',
                careerPaths: '室内设计师、平面设计师、时装搭配师、园艺师、摄影助理。'
            },
            balanced: {
                levelName: '平稳过渡',
                description: '你可以正常理解空间方位，能画出通俗易懂的画，也能拼装一般的桌椅和积木。但在面对极为复杂的透视画法或没有说明书的立体组装时可能会遇到挑战。',
                studyTips: '做手工时，多参考视频教程而非只看平面纸质图纸；在做几何题时，用不同颜色的笔勾勒出不同的折线，帮助视觉聚焦。',
                parentGuide: '多与孩子玩藏宝游戏，绘制家里的小地图，培养方向感；陪伴孩子一起拼装结构简单的积木，逐步建立三维信心。',
                activities: '家庭“寻找宝藏”游戏（按简易地图寻宝）、涂色解压本填色、画出自己的学校平面图。',
                careerPaths: '产品营销推广、舞台陈设、店面陈列、教育工作者。'
            },
            potential: {
                levelName: '潜能待发',
                description: '三维图形、地图方向或者抽象的几何线条可能让你脑壳疼，你或许常有些小迷糊、分不清东南西北。别担心，视觉能力可以通过多维感官的配合慢慢训练出来。',
                studyTips: '多用手指沿着物体的边缘去抚摸，借助触觉感知三维形状；学习时尽量采用具体实物模型，看动画视频解释胜过看静止图纸。',
                parentGuide: '给孩子指路时，避免使用“东”“南”等抽象词，多用“往大树方向走”、“超市右转”等标志性指示；鼓励孩子多触摸不同材质和形状的物体。',
                activities: '黏土捏捏乐（揉捏简单的球体、正方体）、贴纸画创作、闭眼触摸猜测几何积木形状。',
                careerPaths: '对空间结构依赖度低、更侧重听觉或人际交往的高频交流型职业。'
            }
        }
    },
    kinesthetic: {
        levels: {
            excellent: {
                levelName: '卓越智能',
                description: '你是能量满满的“动力火车”，对身体肌肉的控制和手眼协调能力达到了惊人的高度！无论是复杂的运动技巧、高难度的舞蹈动作，还是精细的手工微操，你都能迅速掌握并做得优美顺畅。你用整个身体在感受这个世界。',
                studyTips: '适合“做中学”，将背诵和动作结合（如一边拍球一边背单词）；学习疲劳时每隔20分钟起来做一下拉伸运动，有助于大脑供氧；多参加体育俱乐部、武术或舞蹈特长训练。',
                parentGuide: '不要把好动视作缺点，为孩子充沛的精力提供安全的体育发泄口；购置轮滑鞋、滑板、自行车、攀岩墙票券等；鼓励孩子承担家里电器组装或物件修理。',
                activities: '攀岩、长跑、花式跳绳、皮划艇体验，或者拆解并重新组装坏掉的玩具钟表、制作精致的手工木艺模型。',
                careerPaths: '运动员、舞蹈家、外科医生、手工艺匠人、机械工程师、动作指导、特技演员。'
            },
            strong: {
                levelName: '优势明显',
                description: '你非常喜欢户外活动和体育锻炼，身体灵活，学习自行车、滑板等运动上手极快。你的双手也很灵巧，喜欢拆拆装装，做一些能看到实体成果的事。',
                studyTips: '读书累了的时候，可以闭上眼睛在虚空中用手指“写”单词或概念；经常变换学习姿势，或者站在高桌旁学习。',
                parentGuide: '鼓励孩子每天有至少1-2小时的户外活动时间；多赞美孩子的手工成果；允许他们用手去摆弄、拆解一些安全的废旧小家电。',
                activities: '周末家庭骑行、踢足球、捏复杂黏土模型、组装家里的简易置物架。',
                careerPaths: '理疗师、机械技师、户外拓展教练、糕点烘焙师、牙科医生。'
            },
            balanced: {
                levelName: '平稳过渡',
                description: '你的身体协调性良好，能够胜任绝大多数日常运动和精细操作（如系鞋带、写字、手工剪纸），但在面对非常高水平的体育技巧或高度精密的微型手工作业时，需要更多时间的刻意练习。',
                studyTips: '练习手脑配合，可以用左右手轮流写字或抛接小球；多进行慢节奏、强调控制力的身体活动，如太极、简易瑜伽或做广播体操。',
                parentGuide: '多和孩子一起进行手眼协调训练，例如扔沙包、接飞盘；不给孩子贴上“手脚笨拙”的标签，以陪伴和趣味互动为主。',
                activities: '亲子接沙包游戏、剪纸窗花贴纸、组装中等难度的塑料模型。',
                careerPaths: '行政人员、业务经理、大众教育、销售与客户联络工作。'
            },
            potential: {
                levelName: '潜能待发',
                description: '你可能不太喜欢流大汗的体育项目，有时走路会磕碰，或者做手工时手不够听使唤。这是因为你的运动神经元在精细或力量通道上的发育还在起步阶段。',
                studyTips: '做手工时可以把步骤画下来，每做完一步就对照一下；利用带有阻力感的弹力带、史莱姆黏土等温和训练肌肉感知。',
                parentGuide: '从最基础的身体协调游戏开始（如单脚跳、原地转圈不倒）；多带孩子进行远足散步，慢慢提升体能，而非一下子报名高强度的竞技体育课。',
                activities: '踩水坑游戏、玩史莱姆太空泥（增强手指力量）、亲子双人运球（用背部夹着气球走路）。',
                careerPaths: '对激烈体育运动和手工微操要求低的高感性或高逻辑性职业。'
            }
        }
    },
    musical: {
        levels: {
            excellent: {
                levelName: '卓越智能',
                description: '你拥有被上帝亲吻过的灵敏双耳！你对旋律、和弦和环境中的节奏有着超凡的直觉。不仅能极快背过歌词旋律，还能捕捉到旁人无法察觉的微弱声音细节。音乐不仅是你的爱好，更是你表达内心世界的最强工具。',
                studyTips: '把要背诵的历史朝代歌、乘法表、英语词汇编成有节奏的说唱（Rap）或哼唱曲调，复习时效率会翻倍；学习背景音乐可以选择巴洛克音乐或没有歌词的古典轻音乐，协助情绪聚焦；高度建议系统学习一门乐器并接触声乐。',
                parentGuide: '为孩子添置高品质的音响、耳机和乐器；支持他们参加合唱团、器乐乐团或作曲启蒙课；多一起看音乐剧、古典交响乐会。',
                activities: '学习吉他/钢琴/尤克里里、尝试使用手机音乐App自主混音或录制自创的电子乐、在家庭聚会上演奏乐曲。',
                careerPaths: '音乐家、作曲家、指挥家、录音师、歌手、调音师、声乐指导、乐器制作家。'
            },
            strong: {
                levelName: '优势明显',
                description: '你的节奏感很好，听歌时心情会变得特别愉悦，能轻松哼唱出时下流行的歌曲。你对旋律有较好的记忆力，能辨别出不同乐器的声音。',
                studyTips: '在学英语等语言时，着重模仿其标准的抑扬顿挫和语调升降；可以利用打拍子的方法来辅助背诵具有特定格式的诗词。',
                parentGuide: '在家中做背景播放时，多切换不同风格的音乐（如爵士、古典、民乐、白噪音）；多赞美孩子的美妙歌声，为他提供表演平台。',
                activities: '家庭KTV歌王争霸赛、用空玻璃瓶灌不同量的水做成“水琴”敲击演奏、听前奏猜歌名游戏。',
                careerPaths: '音乐教师、电台DJ、声学产品测试员、活动策划、艺术活动协调人。'
            },
            balanced: {
                levelName: '平稳过渡',
                description: '音乐对你而言是一个美好的调味品。你能正常地跟唱儿歌、辨识出常见的音乐类型，但如果没有经过刻意的指导和训练，你可能觉得创作旋律或者精准识谱有点难。',
                studyTips: '在朗读时注意轻重缓急，把文字当成乐谱来读；可以利用节拍器在写作业时帮助自己保持稳定的工作速度。',
                parentGuide: '不需要把考级当成唯一目的，让音乐回归快乐的本源；多让孩子接触基础的打击乐器（如木琴、三角铁、碰铃），训练节奏感。',
                activities: '拍手律动游戏（家长打一段节奏，孩子模仿敲击）、跟着欢快音乐随意摇摆、制作简易环保乐器（如把豆子装进空塑料瓶当沙锤）。',
                careerPaths: '大多数常规行业，音乐可作为缓解工作压力的个人优秀业余爱好。'
            },
            potential: {
                levelName: '潜能待发',
                description: '你常常会觉得歌词旋律挺难记，或者觉得自己唱歌容易找不准调调（俗称跑调）。这表明你的大脑听觉中枢目前更擅长识别语义，而非抽象的音高波动。',
                studyTips: '背诵时着重文字的逻辑关联，而非声调变化；如果想改善音准，可以先从一两句简单的儿歌录音开始，回听自己的声音进行校正。',
                parentGuide: '绝不能嘲笑孩子“唱歌跑调”或“五音不全”；可以通过大自然的声音（虫鸣、风声、流水声）作为切入点，培养听觉敏锐度。',
                activities: '亲子闭眼听音辨物游戏（猜是钥匙掉地上还是纸张撕开的声音）、倾听雨声并用铅笔在纸上点出“雨点落下的节奏”。',
                careerPaths: '主要依赖视觉、逻辑或触觉感知的职业类型。'
            }
        }
    },
    interpersonal: {
        levels: {
            excellent: {
                levelName: '卓越智能',
                description: '你拥有仿佛会读心术般的超级社交超能力！你是天生的团队领袖与社交明星。你总能极快察觉到别人的微小情绪变化，深谙沟通与说服的艺术。大家都喜欢围在你身边，向你倾诉心声，你能在各种团队中如鱼得水。',
                studyTips: '非常适合“同伴合作学习法”，可以通过组织学习小组、给同学讲题、或者和同伴互相提问来高效掌握新知；积极参加学校的班委选举、社团管理或志愿公益活动。',
                parentGuide: '放手让孩子组织同学聚会、生日派对，甚至规划全家的家庭旅行日程；多与孩子探讨如何处理复杂的人际冲突（如“如果同学误会了你，该怎么办？”）；支持孩子参与社会实践和公益项目。',
                activities: '担任小导演编排学校戏剧、策划家庭主题聚会、参与需要紧密配合的多人拓展运动或复杂的角色扮演桌游。',
                careerPaths: '外交官、管理人员、公关专家、心理咨询师、销售总监、社会工作者、谈判专家。'
            },
            strong: {
                levelName: '优势明显',
                description: '你是一个贴心、懂礼貌且招人喜欢的人。在学校里，你很关心朋友，能设身处地地为他人着想。你乐于帮助老师分担班级事务，是个优秀的协作伙伴。',
                studyTips: '在复习时，试着把学到的知识讲给爸爸妈妈听，以验证自己的掌握度；在合作做小组作业时，多承担沟通、汇报或统筹的工作。',
                parentGuide: '在孩子跟同伴发生摩擦时，引导他思考对方的感受（“你觉得他刚才哭是因为什么呢？”）；支持孩子经常邀请朋友到家里做客。',
                activities: '亲子角色互换聊天、合作拼搭巨型模型、参与环保义卖或社区服务活动。',
                careerPaths: '客户关系经理、人力资源师、行政管理、教师、咨询顾问。'
            },
            balanced: {
                levelName: '平稳过渡',
                description: '你拥有健康的社交状态，能和同龄人愉快相处，维持几个稳定的死党。但在面对陌生环境或需要主动破冰的重大社交场合时，你可能有些害羞和退缩。',
                studyTips: '准备一两个常用的社交“破冰话题”（如最新看的动画、玩的游戏），在需要融入新团队时大胆抛出；在合作学习中，先做自己最擅长的那部分任务，建立社交信心。',
                parentGuide: '不要强迫孩子在亲戚面前展示才艺或过度礼貌；给孩子适应新环境的缓冲期；多通过绘本讲授社交礼仪和冲突解决的小窍门。',
                activities: '亲子角色模拟练习（模拟第一天去新班级自我介绍）、进行家庭内部的卡牌对战游戏、邀请一两位熟悉的小伙伴做简单的烘焙。',
                careerPaths: '技术专员、文案编辑、研究分析师等主要与事情打交道的职位。'
            },
            potential: {
                levelName: '潜能待发',
                description: '你可能更喜欢沉浸在自己的小世界里，有时觉得猜别人的心思挺麻烦，或者不知道该怎么表达好意，容易被误会成“冷漠”。没关系，这说明你更看重内在的精神世界，人际技巧可以通过刻意演练学会。',
                studyTips: '在合作学习中，先担任观察者或安静的资料整理者；如果有困惑，直接、明确地用文字向老师或同伴提问，避免复杂的口头博弈。',
                parentGuide: '给孩子提供足够安静的私人时间；切忌拿他与别的“社交能手”作对比；以结构化的方式告诉他社交规则（如“别人对你微笑并问好时，你可以点点头并说你好”）。',
                activities: '“情绪表情连连看”游戏（看照片猜心情）、日常社交场景的情境卡片对战模拟、通过文字/邮件与朋友写信交流。',
                careerPaths: '独立创作者、程序架构师、精细实验室科研人员等高度自主的岗位。'
            }
        }
    },
    intrapersonal: {
        levels: {
            excellent: {
                levelName: '卓越智能',
                description: '你拥有一个年龄远超同龄人的睿智灵魂！你的自省和自我管理智能极其耀眼。你非常清楚自己是谁、想要什么、情绪因何而起，且具有不可思议的意志力与执行力。你善于反思，不盲从，有一种沉静而强大的内在力量。',
                studyTips: '高度契合“高度自主的个别化学习”。为自己制定每周、每月的独立学习计划并自我打卡；准备一个精美的“成长反思日记本”，记录自己的情绪曲线和解决办法；适合独立钻研深奥的课题。',
                parentGuide: '给予孩子充分的决策尊严与个人隐私权，不要偷看日记，房门锁上时请敲门；多进行关于人生目标、金钱观、哲学观的深层对话；支持孩子按照自己的步调探索，而非填鸭式安排日程。',
                activities: '写每日心情反思日记、做年度个人目标视觉板（Vision Board）、冥想放松练习或独立进行科学探索研究项目。',
                careerPaths: '哲学家、心理学家、小说作家、独立创业者、战略规划师、神学家、研究员。'
            },
            strong: {
                levelName: '优势明显',
                description: '你是个很有主见、办事让人放心的孩子。你了解自己的情绪波动，并且能在不开心时找到调节的方法。你喜欢为自己设立小目标，并为之付出踏实的努力。',
                studyTips: '可以利用番茄工作法（专注25分钟休息5分钟）进行自我监督；多写错题分析，除了写正确答案，还要写下“我当时为什么想错了”。',
                parentGuide: '在做关于孩子的决定时（如选兴趣班、买衣服），征求并高度尊重他的意见；引导孩子将庞大的目标分解为可量化的小步骤。',
                activities: '使用手账本规划自己的一天、进行个人物品极简断舍离整理、阅读关于自我调节和克服挫折的心灵成长绘本。',
                careerPaths: '自由职业者、咨询顾问、项目经理、创作型艺术家、教育研究员。'
            },
            balanced: {
                levelName: '平稳过渡',
                description: '你能够大致理解自己的喜怒哀乐，也能在提醒下完成自己该做的任务。但在面对重大挫折时，你可能仍然极度依赖父母的安慰；有时也会盲目跟风，忽略了自己内心深处真实的渴望。',
                studyTips: '每次遇到挫折或考砸了，先停下来深呼吸，用一张纸列出“我可以改变的事情”和“我无法改变的事情”；多与懂你的长辈交流心声。',
                parentGuide: '当孩子哭闹时，协助他识别情绪（“你现在是委屈，还是嫉妒？”）；帮助孩子建立自信，让他明白每个人的成长节奏是不同的，不需要总拿别人作标杆。',
                activities: '家庭“悄悄话信箱”（通过写小纸条表达平时不好意思说的心声）、情绪气温表打卡（早中晚用晴雨表表示情绪）。',
                careerPaths: '大多数需要遵循行业规章、有明确指导方案的职业，能让你有安全感。'
            },
            potential: {
                levelName: '潜能待发',
                description: '你可能觉得很难把控自己的情绪，经常一激动就做出后悔的事；或者在没有家长和老师的监督下，很难自律地完成作业。这说明你的内省中枢还沉浸在外部感官输入中，有待引导唤醒。',
                studyTips: '将任务清单“视觉化”，每完成一个小任务就贴上一颗金星；在书桌旁贴上温馨的自我提醒卡片（如“写作业时，手机要放进客厅”）。',
                parentGuide: '切勿实施严厉的体罚或斥责，那会增加孩子的内心对抗；陪伴孩子一起制定行为规约，并通过积分奖励制度帮助他建立早期的习惯自律。',
                activities: '沙漏计时挑战（比如沙漏流完前保持专注）、情绪模拟卡牌扮演（教孩子遇到冲突时该如何冷静的动作模范）。',
                careerPaths: '需要强有力的外界指导、拥有明确分工和团队互助框架的工作。'
            }
        }
    },
    naturalist: {
        levels: {
            excellent: {
                levelName: '卓越智能',
                description: '你是大自然最信赖的“绿色小守护者”！对动植物、生态环境和天气变化有着本能的热爱与超常的观察力。你总能一眼发现树皮上的奇异甲虫，认出不同形状的树叶，和大自然有着最纯粹的灵魂感应。',
                studyTips: '适合“户外场景化学习”。把地理、科学知识搬到大自然中去印证；学习生物知识时多亲手做动植物标本或参与田野调查；可以通过撰写“自然笔记”将科学观察与艺术手绘融为一体。',
                parentGuide: '家里一定要有一片植物角或者允许养温和的宠物；多带孩子去野外露营、国家地质公园、自然历史博物馆；购置专业级别的显微镜、植物标本夹、望远镜等探索工具。',
                activities: '种植一棵属于自己的盆栽并撰写观察日记、采集并制作精致的蝴蝶/树叶标本、用显微镜观察池塘水样中的微观世界。',
                careerPaths: '生物学家、兽医、生态学家、地质学家、气象学家、园艺设计师、环保专家。'
            },
            strong: {
                levelName: '优势明显',
                description: '你非常喜欢大自然，对小动物充满爱心，喜欢在户外探索，而不是一直憋在家里看电视。你能辨别出许多动植物的名字，且对四季交替的变化很敏锐。',
                studyTips: '遇到生物或地理概念时，多去花鸟市场或动物园实地看一看；可以通过看精彩的自然纪录片（如《人与自然》、《美丽中国》）进行拓展学习。',
                parentGuide: '支持孩子做自然日记；带孩子参与社区的垃圾分类、绿植种植等环保公益活动；在安全范围内支持孩子喂养小仓鼠、小乌龟等。',
                activities: '去郊区林地采摘野菜或坚果、制作树皮拓印画、给流浪小猫小狗设立爱心喂食点。',
                careerPaths: '兽医助理、农林技术员、户外向导、环保志愿者、国家公园管理员。'
            },
            balanced: {
                levelName: '平稳过渡',
                description: '你觉得大自然和小动物挺有趣的，偶尔也乐意去公园散心。不过，对于极其细微的昆虫结构或者冷门植物的名字，你可能不会主动去深究，基本处于一般认知状态。',
                studyTips: '在自然科学课上，试着画一画细胞或者地质分层的简图；通过有趣的拟人化动物故事书来学习生物知识。',
                parentGuide: '在晴朗的夜晚，带孩子抬头数星星，对照星空App认一认星座；周末多去草地上野餐，给孩子创造解除水泥森林、亲近自然的机会。',
                activities: '制作简单的植物干花书签、在阳台水培发芽的红薯、给家里的宠物梳毛投喂。',
                careerPaths: '与室内设计、常规管理、文案等相关的职业，平时将自然接触作为生活调节。'
            },
            potential: {
                levelName: '潜能待发',
                description: '对于泥土、昆虫或户外复杂的日晒环境，你可能感到有些排斥或者不感兴趣，更喜欢整洁现代的室内环境。别担心，对自然的敏感度可以通过轻松有趣的微型活动慢慢感受。',
                studyTips: '从观察天空中云朵的变化或窗外的雨水味道等极简的日常天气变化开始，逐步培养对自然的连接感。',
                parentGuide: '切勿强迫孩子去触摸他害怕的毛毛虫或泥土；可以通过看唯美的自然科幻电影、玩包含动植物要素的虚拟养成小游戏作为桥梁，间接感受自然的魅力。',
                activities: '在手机上玩云养猫/云种树游戏、隔着窗户画出下雨的样子、收集家里吃剩的水果果核观察其在水里浸泡发芽。',
                careerPaths: '主要在整洁舒适、高科技感或高度行政化的室内环境中工作的职业。'
            }
        }
    }
};

// 状态管理
const state = {
    childName: '',
    childAge: 9,
    mode: 'joint', // 'joint': 亲子共评, 'independent': 孩子自评
    currentQuestionIndex: 0,
    answers: Array(QUESTIONS.length).fill(null), // 保存每道题的分数 (1-5)
    history: []
};

// 初始化函数
document.addEventListener('DOMContentLoaded', () => {
    loadHistory();
    setupEventListeners();
    updateWelcomeText();
});

// 加载历史记录
function loadHistory() {
    try {
        const saved = localStorage.getItem('mi_assessment_history');
        if (saved) {
            state.history = JSON.parse(saved);
            renderHistoryList();
        }
    } catch (e) {
        console.error('Failed to load history:', e);
    }
}

// 保存历史记录
function saveToHistory(record) {
    try {
        state.history.unshift(record); // 最新记录放最前
        if (state.history.length > 10) state.history.pop(); // 最多保存10条
        localStorage.setItem('mi_assessment_history', JSON.stringify(state.history));
        renderHistoryList();
    } catch (e) {
        console.error('Failed to save history:', e);
    }
}

// 绑定事件监听
function setupEventListeners() {
    // 欢迎页设置
    const ageSlider = document.getElementById('child-age');
    if (ageSlider) {
        ageSlider.addEventListener('input', (e) => {
            const val = e.target.value;
            document.getElementById('age-display').innerText = val + ' 岁';
            updateWelcomeText();
        });
    }

    const nameInput = document.getElementById('child-name');
    if (nameInput) {
        nameInput.addEventListener('input', () => {
            updateWelcomeText();
        });
    }

    // 测评启动
    const startBtn = document.getElementById('start-btn');
    if (startBtn) {
        startBtn.addEventListener('click', startTest);
    }

    // 答题Emoji按钮绑定
    const emojiButtons = document.querySelectorAll('.option-emoji-btn');
    emojiButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const score = parseInt(btn.dataset.score);
            selectAnswer(score);
        });
    });

    // 上一题按钮
    const prevBtn = document.getElementById('prev-btn');
    if (prevBtn) {
        prevBtn.addEventListener('click', prevQuestion);
    }

    // 重新测评按钮
    const restartButtons = document.querySelectorAll('.restart-btn');
    restartButtons.forEach(btn => {
        btn.addEventListener('click', resetTest);
    });

    // 打印PDF按钮
    const printBtn = document.getElementById('print-btn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }
}

// 动态更新欢迎界面的指引文本
function updateWelcomeText() {
    const age = parseInt(document.getElementById('child-age').value);
    const name = document.getElementById('child-name').value.trim() || '探险家';
    const guideEl = document.getElementById('age-guide-text');
    
    state.childAge = age;
    state.childName = name;

    let guideText = '';
    if (age >= 6 && age <= 8) {
        guideText = `💡 适合由<strong>家长陪同读题</strong>并引导孩子按直观感受作答。`;
        state.mode = 'joint';
    } else {
        guideText = `💡 孩子理解能力棒极了，<strong>可以自己独立阅读</strong>并快速作答。`;
        state.mode = 'independent';
    }
    guideEl.innerHTML = guideText;
}

// 转换视图
function switchView(viewId) {
    document.querySelectorAll('.view-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    const target = document.getElementById(viewId);
    if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// 开始测试
function startTest() {
    const name = document.getElementById('child-name').value.trim();
    if (!name) {
        alert('请输入孩子的姓名或小名，以便生成专属的测评报告哦！');
        document.getElementById('child-name').focus();
        return;
    }
    
    state.childName = name;
    state.childAge = parseInt(document.getElementById('child-age').value);
    // 重置答题卡状态
    state.currentQuestionIndex = 0;
    state.answers.fill(null);

    switchView('test-view');
    renderQuestion();
}

// 渲染当前题目
function renderQuestion() {
    const q = QUESTIONS[state.currentQuestionIndex];
    const total = QUESTIONS.length;
    const progressPercent = ((state.currentQuestionIndex + 1) / total) * 100;

    // 更新进度条和进度数字
    document.getElementById('test-progress-fill').style.width = `${progressPercent}%`;
    document.getElementById('progress-text').innerText = `已完成 ${state.currentQuestionIndex} / ${total} 题`;
    document.getElementById('current-index-num').innerText = state.currentQuestionIndex + 1;

    // 进度小球动效
    const avatar = document.getElementById('progress-avatar');
    if (avatar) {
        avatar.style.left = `calc(${progressPercent}% - 15px)`;
    }

    // 填充题目文本和英文副标题
    const questionTextEl = document.getElementById('question-text');
    const questionEnTextEl = document.getElementById('question-en-text');
    
    // 添加切换动效
    questionTextEl.style.opacity = '0';
    questionTextEl.style.transform = 'translateY(10px)';
    questionEnTextEl.style.opacity = '0';
    questionEnTextEl.style.transform = 'translateY(10px)';

    setTimeout(() => {
        questionTextEl.innerText = q.text;
        questionEnTextEl.innerText = q.enText;
        
        questionTextEl.style.opacity = '1';
        questionTextEl.style.transform = 'translateY(0)';
        questionEnTextEl.style.opacity = '0.6';
        questionEnTextEl.style.transform = 'translateY(0)';
    }, 150);

    // 修改卡片分类主题色
    const meta = INTELLIGENCE_METADATA[q.category];
    const cardEl = document.querySelector('.quiz-card-box');
    cardEl.style.borderColor = meta.color;
    document.getElementById('question-badge').innerText = meta.emoji + ' ' + meta.name;
    document.getElementById('question-badge').style.background = meta.color;

    // 控制“上一题”按钮显隐
    const prevBtn = document.getElementById('prev-btn');
    if (state.currentQuestionIndex === 0) {
        prevBtn.style.opacity = '0.3';
        prevBtn.style.pointerEvents = 'none';
    } else {
        prevBtn.style.opacity = '1';
        prevBtn.style.pointerEvents = 'auto';
    }

    // 高亮已经选择的答案按钮
    const activeScore = state.answers[state.currentQuestionIndex];
    document.querySelectorAll('.option-emoji-btn').forEach(btn => {
        btn.classList.remove('selected');
        if (activeScore && parseInt(btn.dataset.score) === activeScore) {
            btn.classList.add('selected');
        }
    });
}

// 选择答案
function selectAnswer(score) {
    state.answers[state.currentQuestionIndex] = score;

    // 播放按钮轻微反弹效果
    const clickedBtn = document.querySelector(`.option-emoji-btn[data-score="${score}"]`);
    if (clickedBtn) {
        clickedBtn.classList.add('selected');
        clickedBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            clickedBtn.style.transform = '';
        }, 100);
    }

    // 延时进入下一题，给孩子一个视觉缓冲
    setTimeout(() => {
        if (state.currentQuestionIndex < QUESTIONS.length - 1) {
            state.currentQuestionIndex++;
            renderQuestion();
        } else {
            // 完成测评，生成报告
            finishTest();
        }
    }, 200);
}

// 返回上一题
function prevQuestion() {
    if (state.currentQuestionIndex > 0) {
        state.currentQuestionIndex--;
        renderQuestion();
    }
}

// 完成测试，计算结果并呈现报告
function finishTest() {
    const scores = calculateScores();
    const dominantIntelligences = getDominantIntelligences(scores);
    
    const record = {
        id: Date.now(),
        name: state.childName,
        age: state.childAge,
        mode: state.mode,
        date: new Date().toLocaleDateString('zh-CN'),
        scores: scores,
        dominant: dominantIntelligences
    };

    saveToHistory(record);
    renderReport(record);
    switchView('report-view');
}

// 重置/重新测试
function resetTest() {
    if (confirm('确定要重新开始测评吗？当前答题进度将会丢失。')) {
        switchView('welcome-view');
        document.getElementById('child-name').value = state.childName === '探险家' ? '' : state.childName;
    }
}

// 计算各维度的百分制得分
function calculateScores() {
    const scoreMap = {
        linguistic: 0,
        logical: 0,
        spatial: 0,
        kinesthetic: 0,
        musical: 0,
        interpersonal: 0,
        intrapersonal: 0,
        naturalist: 0
    };

    // 汇总各维度得分
    QUESTIONS.forEach((q, idx) => {
        const ans = state.answers[idx];
        scoreMap[q.category] += ans || 3; // 漏答默认给中间分
    });

    // 换算成百分制 (满分 25 分，百分制 = 得分 / 25 * 100)
    const convertedScores = {};
    for (const key in scoreMap) {
        convertedScores[key] = Math.round((scoreMap[key] / 25) * 100);
    }
    return convertedScores;
}

// 获取得分最高的前三个智能
function getDominantIntelligences(scores) {
    const sorted = Object.keys(scores).map(key => {
        return { key: key, score: scores[key] };
    }).sort((a, b) => b.score - a.score);
    return sorted.slice(0, 3).map(item => item.key);
}

// 根据得分判定等级
function getLevelKey(score) {
    if (score >= 88) return 'excellent';   // 卓越 (22-25分)
    if (score >= 72) return 'strong';      // 优势 (18-21分)
    if (score >= 52) return 'balanced';    // 平稳 (13-17分)
    return 'potential';                    // 潜能 (<12分)
}

// 渲染雷达图 (纯手工动态SVG绘制，免除CDN依赖)
function renderRadarChart(scores) {
    const svg = document.getElementById('radar-svg');
    if (!svg) return;

    svg.innerHTML = ''; // 清空之前渲染的元素

    const width = 340;
    const height = 340;
    const center = { x: width / 2, y: height / 2 };
    const radius = 120;
    const categories = Object.keys(INTELLIGENCE_METADATA);
    const count = categories.length;

    // 角度计算
    const getCoordinates = (index, currentRadius) => {
        const angle = (Math.PI * 2 / count) * index - Math.PI / 2; // -Math.PI/2 使首个轴朝上
        return {
            x: center.x + Math.cos(angle) * currentRadius,
            y: center.y + Math.sin(angle) * currentRadius
        };
    };

    // 1. 绘制背景网格（同心圆多边形，5个刻度）
    const levelCount = 5;
    for (let rLevel = 1; rLevel <= levelCount; rLevel++) {
        const r = (radius / levelCount) * rLevel;
        const points = [];
        for (let i = 0; i < count; i++) {
            const coord = getCoordinates(i, r);
            points.push(`${coord.x},${coord.y}`);
        }
        const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        polygon.setAttribute('points', points.join(' '));
        polygon.setAttribute('fill', 'none');
        polygon.setAttribute('stroke', '#3a3a4c');
        polygon.setAttribute('stroke-width', '1');
        if (rLevel === levelCount) {
            polygon.setAttribute('stroke', '#5c5c7a');
            polygon.setAttribute('stroke-width', '1.5');
        }
        svg.appendChild(polygon);

        // 绘制同心圆刻度标签
        const labelCoord = getCoordinates(0, r);
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', labelCoord.x + 5);
        text.setAttribute('y', labelCoord.y + 4);
        text.setAttribute('fill', '#6b7280');
        text.setAttribute('font-size', '8');
        text.textContent = rLevel * 20;
        svg.appendChild(text);
    }

    // 2. 绘制辐轴线（放射状线条）
    for (let i = 0; i < count; i++) {
        const outerCoord = getCoordinates(i, radius);
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', center.x);
        line.setAttribute('y1', center.y);
        line.setAttribute('x2', outerCoord.x);
        line.setAttribute('y2', outerCoord.y);
        line.setAttribute('stroke', '#3a3a4c');
        line.setAttribute('stroke-width', '1.2');
        svg.appendChild(line);
    }

    // 3. 计算并绘制得分覆盖区域 (得分多边形)
    const scorePoints = [];
    categories.forEach((cat, index) => {
        const score = scores[cat];
        const r = (score / 100) * radius;
        const coord = getCoordinates(index, r);
        scorePoints.push(`${coord.x},${coord.y}`);
    });

    const scorePolygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    scorePolygon.setAttribute('points', scorePoints.join(' '));
    scorePolygon.setAttribute('fill', 'rgba(41, 182, 246, 0.2)'); // 主题半透明充填
    scorePolygon.setAttribute('stroke', '#29b6f6');
    scorePolygon.setAttribute('stroke-width', '3');
    scorePolygon.setAttribute('filter', 'drop-shadow(0px 0px 8px rgba(41, 182, 246, 0.6))');
    svg.appendChild(scorePolygon);

    // 4. 绘制得分节点（数据圆点）与文字标签
    categories.forEach((cat, index) => {
        const score = scores[cat];
        const r = (score / 100) * radius;
        const coord = getCoordinates(index, r);
        const meta = INTELLIGENCE_METADATA[cat];

        // 绘制圆点
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', coord.x);
        circle.setAttribute('cy', coord.y);
        circle.setAttribute('r', '5');
        circle.setAttribute('fill', meta.color);
        circle.setAttribute('stroke', '#fff');
        circle.setAttribute('stroke-width', '1.5');
        circle.setAttribute('filter', `drop-shadow(0px 0px 4px ${meta.color})`);
        svg.appendChild(circle);

        // 绘制文字分类标签 (稍微往外偏移以防遮挡)
        const labelDistance = radius + 22;
        const labelCoord = getCoordinates(index, labelDistance);
        
        const labelGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        
        // 名字文字
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', labelCoord.x);
        text.setAttribute('y', labelCoord.y - 2);
        text.setAttribute('fill', '#ffffff');
        text.setAttribute('font-size', '11');
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('text-anchor', 'middle');
        text.textContent = meta.emoji + ' ' + meta.name;
        labelGroup.appendChild(text);

        // 分数文字
        const scoreText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        scoreText.setAttribute('x', labelCoord.x);
        scoreText.setAttribute('y', labelCoord.y + 10);
        scoreText.setAttribute('fill', meta.color);
        scoreText.setAttribute('font-size', '10');
        scoreText.setAttribute('font-weight', '800');
        scoreText.setAttribute('text-anchor', 'middle');
        scoreText.textContent = score + '分';
        labelGroup.appendChild(scoreText);

        svg.appendChild(labelGroup);
    });
}

// 填充评估报告页面
function renderReport(record) {
    const { name, age, date, scores, dominant } = record;

    // 基本信息展示
    document.getElementById('report-child-name').innerText = name;
    document.getElementById('report-child-age').innerText = `${age} 岁`;
    document.getElementById('report-date').innerText = date;

    // 渲染雷达图
    renderRadarChart(scores);

    // 渲染“超能力组合”（Top 3 优势智能展示）
    const superPowerBox = document.getElementById('superpower-combo-box');
    superPowerBox.innerHTML = '';
    dominant.forEach((key, index) => {
        const meta = INTELLIGENCE_METADATA[key];
        const score = scores[key];
        const card = document.createElement('div');
        card.className = `superpower-badge-card card-rank-${index + 1}`;
        card.style.borderTop = `5px solid ${meta.color}`;
        card.innerHTML = `
            <div class="super-rank-badge">Top ${index + 1}</div>
            <div class="super-emoji" style="text-shadow: 0 0 10px ${meta.color}55">${meta.emoji}</div>
            <h3>${meta.name}</h3>
            <span class="super-score-pill" style="background-color: ${meta.color}">${score}分</span>
            <p>${meta.desc}</p>
        `;
        superPowerBox.appendChild(card);
    });

    // 渲染详细测评卡片列表
    const detailsContainer = document.getElementById('report-details-accordion');
    detailsContainer.innerHTML = '';

    Object.keys(INTELLIGENCE_METADATA).forEach(key => {
        const meta = INTELLIGENCE_METADATA[key];
        const score = scores[key];
        const levelKey = getLevelKey(score);
        const evalData = EVALUATION_DATABASE[key].levels[levelKey];

        const card = document.createElement('div');
        card.className = 'intelligence-detail-item';
        card.id = `detail-item-${key}`;
        card.innerHTML = `
            <div class="intelligence-detail-header" onclick="toggleDetailCard('${key}')">
                <div class="header-left">
                    <span class="header-emoji" style="background-color: ${meta.color}22; border: 1.5px solid ${meta.color}">${meta.emoji}</span>
                    <div>
                        <h4>${meta.name} <span class="en-name">${meta.enName}</span></h4>
                        <div class="score-progress-line">
                            <div class="score-progress-bar" style="width: ${score}%; background: ${meta.color}"></div>
                        </div>
                    </div>
                </div>
                <div class="header-right">
                    <span class="score-val" style="color: ${meta.color}">${score}分</span>
                    <span class="level-tag tag-${levelKey}">${evalData.levelName}</span>
                    <span class="arrow-icon">▼</span>
                </div>
            </div>
            
            <div class="intelligence-detail-content">
                <div class="content-section">
                    <h5>✨ 智能潜质画像</h5>
                    <p class="section-text">${evalData.description}</p>
                </div>
                <div class="content-grid-suggestions">
                    <div class="suggestion-col">
                        <h5>📚 适合学习技巧</h5>
                        <p class="section-text">${evalData.studyTips}</p>
                    </div>
                    <div class="suggestion-col">
                        <h5>👨‍👩‍👧‍👦 亲子共练指南</h5>
                        <p class="section-text">${evalData.parentGuide}</p>
                    </div>
                </div>
                <div class="content-section border-top-dash">
                    <h5>🏓 推荐兴趣活动</h5>
                    <p class="section-text-highlight">${evalData.activities}</p>
                </div>
                <div class="content-section">
                    <h5>🚀 兴趣职业契合</h5>
                    <p class="section-text-career" style="color: ${meta.color}">${evalData.careerPaths}</p>
                </div>
            </div>
        `;
        detailsContainer.appendChild(card);
    });

    // 默认展开第一个优势智能卡片
    setTimeout(() => {
        const topKey = dominant[0];
        toggleDetailCard(topKey);
    }, 200);
}

// 展开/收起测评详细项卡片
window.toggleDetailCard = function(key) {
    const item = document.getElementById(`detail-item-${key}`);
    if (!item) return;

    const isActive = item.classList.contains('active');
    
    // 如果是关闭的，先关掉其他已打开的，再打开当前卡片；也可以直接做手风琴效果
    document.querySelectorAll('.intelligence-detail-item').forEach(el => {
        el.classList.remove('active');
    });

    if (!isActive) {
        item.classList.add('active');
    }
};

// 渲染历史记录列表
function renderHistoryList() {
    const listEl = document.getElementById('history-records-list');
    if (!listEl) return;

    if (state.history.length === 0) {
        listEl.innerHTML = '<div class="no-history-hint">📭 暂无历史测评，去帮孩子做一次吧！</div>';
        return;
    }

    listEl.innerHTML = '';
    state.history.forEach((record) => {
        const item = document.createElement('div');
        item.className = 'history-item';
        
        // 渲染Top3的小表情
        const emojiPills = record.dominant.map(key => {
            const meta = INTELLIGENCE_METADATA[key];
            return `<span class="hist-emoji-pill" style="background-color: ${meta.color}22" title="${meta.name}">${meta.emoji}</span>`;
        }).join('');

        item.innerHTML = `
            <div class="hist-left">
                <span class="hist-name">${record.name}</span>
                <span class="hist-age">${record.age}岁</span>
                <span class="hist-date">${record.date}</span>
            </div>
            <div class="hist-mid">
                ${emojiPills}
            </div>
            <div class="hist-right">
                <button class="btn btn-secondary btn-sm" onclick="viewHistoricReport(${record.id})">查看报告</button>
                <button class="btn-delete-hist" onclick="deleteHistoryRecord(event, ${record.id})" title="删除此记录">×</button>
            </div>
        `;
        listEl.appendChild(item);
    });
}

// 查看某次历史测试报告
window.viewHistoricReport = function(recordId) {
    const record = state.history.find(r => r.id === recordId);
    if (record) {
        renderReport(record);
        switchView('report-view');
    }
};

// 删除某条历史记录
window.deleteHistoryRecord = function(e, recordId) {
    e.stopPropagation();
    if (confirm('确定要删除这条测评历史记录吗？')) {
        state.history = state.history.filter(r => r.id !== recordId);
        localStorage.setItem('mi_assessment_history', JSON.stringify(state.history));
        renderHistoryList();
    }
};

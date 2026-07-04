import type { LucideIcon } from "lucide-react";
import {
  Map,
  MapPin,
  Ticket,
  Moon,
  Sparkles,
  Brain,
  Activity,
  Gauge,
  Sprout,
  Lightbulb,
  Timer,
  RotateCcw,
  Eye,
  Zap,
  Search,
  BookOpen,
  GitGraph,
  FileText,
  ListTree,
} from "lucide-react";

export interface ToolStep {
  title: string;
  description: string;
}

export interface ToolModalContent {
  description: string;
  steps: ToolStep[];
  techStack: string[];
  highlights: string[];
}

export interface Tool {
  id: string;
  name: string;
  nameZh: string;
  slogan: string;
  tags: string[];
  icon: LucideIcon;
  accentIcon: LucideIcon;
  colSpan: 1 | 2;
  rowSpan: 1 | 2;
  variant: "default" | "warm" | "dark" | "dashboard";
  accentColor: string;
  /** Bento 卡片封面截图路径 */
  coverImage: string;
  /** 弹窗内多图画廊路径数组 */
  gallery: string[];
  /** 工具真实访问链接 */
  link: string;
  /** GitHub 仓库链接 */
  github: string;
  modalContent: ToolModalContent;
}

export const tools: Tool[] = [
  {
    id: "taiwan-culture-map",
    name: "Taiwan Culture Map",
    nameZh: "台湾文化探索地图",
    slogan: "点开票根，看见地方的音乐、食物和历史纹理。",
    tags: ["旅行手账", "静态前端", "三语本地化"],
    icon: Map,
    accentIcon: Ticket,
    colSpan: 2,
    rowSpan: 2,
    variant: "warm",
    accentColor: "#d4a574",
    coverImage: "/images/taiwan culture map/1.png",
    gallery: [
      "/images/taiwan culture map/1.png",
      "/images/taiwan culture map/2.png",
      "/images/taiwan culture map/3.png",
    ],
    link: "https://taiwanmapping.netlify.app/",
    github: "https://github.com/Konnnn123/cultural-map",
    modalContent: {
      description:
        "一份以旅行手账为设计隐喻的台湾文化探索地图。不堆砌景点列表，而是用票根、邮戳、手绘标记串联起每个地方的音乐、食物与历史纹理。支持中、英、日三语本地化。",
      steps: [
        {
          title: "人文与艺术",
          description:
            "探索各地独立书店、手作市集、传统戏曲表演场域，以手绘插画和在地人推荐语录呈现。每一张卡片都是一段故事。",
        },
        {
          title: "美食性格",
          description:
            "不只是推荐餐厅，而是捕捉每座城市的「味觉性格」——台南的甜、台中的创意融合、花莲的山海原味，搭配手绘食材图谱。",
        },
        {
          title: "历史事件",
          description:
            "以时间轴票根的形式，标记每个地点发生过的关键历史瞬间。点击票根，旋转随机邮戳，展开那个年代的影像与文字记录。",
        },
      ],
      techStack: [
        "Next.js (SSG)",
        "Leaflet / MapLibre",
        "i18next",
        "Tailwind CSS",
        "Framer Motion",
        "MDX",
      ],
      highlights: [
        "手绘风格地图标记与票根动画",
        "中/英/日三语无缝切换",
        "离线 PWA 支持，旅行中无需网络",
        "随机邮戳生成器（每次刷新不同戳记）",
      ],
    },
  },
  {
    id: "nightfall-reverie",
    name: "Nightfall Reverie",
    nameZh: "深夜拾遗",
    slogan: "将你的日常思绪转化为一篇治愈的睡前读物。",
    tags: ["Local-First", "RPG式引导", "流式生成"],
    icon: Moon,
    accentIcon: Sparkles,
    colSpan: 2,
    rowSpan: 1,
    variant: "dark",
    accentColor: "#a78bfa",
    coverImage: "/images/nightfall reverie/1.png",
    gallery: [
      "/images/nightfall reverie/1.png",
      "/images/nightfall reverie/2.png",
      "/images/nightfall reverie/3.png",
    ],
    link: "https://wishsweetdream.netlify.app/",
    github: "https://github.com/kon0616/story-creator",
    modalContent: {
      description:
        "一款 Local-First 的睡前写作工具。通过 RPG 角色创建式的六步引导（初心、场景、化身、奇物、陪伴、氛围），将白天的零散思绪编织为一篇温暖的睡前叙事。所有数据存储在 LocalStorage 中，完全离线可用。",
      steps: [
        {
          title: "初心 · Origin",
          description:
            "你今天最想被记住的一个瞬间是什么？一句话即可，无需修饰。",
        },
        {
          title: "场景 · Setting",
          description:
            "选择一个场景氛围——雨夜窗边、森林篝火、海边黄昏、城市天台——系统会据此调整后续文本的色调与节奏。",
        },
        {
          title: "化身 · Avatar",
          description:
            "今晚你想成为谁？不是真实的你，而是一个今晚的「叙事者身份」——旅行者、观察者、收藏家、或只是窗边的一只猫。",
        },
        {
          title: "奇物 · Artifact",
          description:
            "今天你收集到了什么「奇物」？可以是一句话、一张照片、一段旋律的名字、或一杯咖啡的温度。",
        },
        {
          title: "陪伴 · Companion",
          description:
            "今晚谁陪你入睡？真实的陪伴、记忆中的声音、或是一本正在读的书。",
        },
        {
          title: "氛围 · Atmosphere",
          description:
            "选择一篇 AI 生成的睡前读物风格——温柔散文诗、日系私小说、童话绘本风、或极简俳句集。流式生成，字句缓缓浮现。",
        },
      ],
      techStack: [
        "React + IndexedDB",
        "LocalStorage",
        "OpenAI Streaming API",
        "Tailwind CSS",
        "Framer Motion",
        "Web Audio API",
      ],
      highlights: [
        "六步 RPG 式引导流程",
        "LocalStorage 历史回读与重写",
        "流式 AI 生成睡前文本",
        "暗色呼吸光效氛围",
        "完全离线可用",
      ],
    },
  },
  {
    id: "neuro-dashboard",
    name: "Neuro Dashboard",
    nameZh: "神经仪表盘",
    slogan: "不问你感觉如何，只观察可测量的变化。",
    tags: ["神经多样性", "零打字签到", "AI三层洞察"],
    icon: Brain,
    accentIcon: Activity,
    colSpan: 1,
    rowSpan: 2,
    variant: "dashboard",
    accentColor: "#60a5fa",
    coverImage: "/images/neuro dashboard/1.png",
    gallery: [
      "/images/neuro dashboard/1.png",
      "/images/neuro dashboard/2.png",
      "/images/neuro dashboard/3.png",
      "/images/neuro dashboard/4.png",
    ],
    link: "https://neuro-dash-board.netlify.app/",
    github: "https://github.com/kon0616/neuro-dashboard",
    modalContent: {
      description:
        "一个为神经多样性人群设计的自我观察面板。摒弃「你今天感觉如何」的主观提问，改用可测量的物理指标（思考速度、精力电量、感官负荷）进行零打字签到。通过 Observer → Pattern Finder → Insight Engine 三层 AI 架构，发现你未曾注意到的自我规律。",
      steps: [
        {
          title: "Observer · 观察层",
          description:
            "通过简单滑块（CPU 思考速度、电量精力、传感器负荷、社交带宽、情绪温度）快速签到，每次耗时不超过 10 秒。无需打字，无需解释。",
        },
        {
          title: "Pattern Finder · 模式发现",
          description:
            "AI 在后台分析签到数据的周期性规律——是否每周三下午精力最低？阴天时感官负荷是否显著升高？用可视化热力图呈现。",
        },
        {
          title: "Insight Engine · 洞察引擎",
          description:
            "当数据积累到阈值，系统生成自然语言洞察：「你似乎在连续两天高强度社交后需要约 1.5 天的恢复期」——不是建议，只是观察。",
        },
      ],
      techStack: [
        "Next.js + D3.js",
        "IndexedDB",
        "TensorFlow.js",
        "Tailwind CSS",
        "Framer Motion",
        "Keyboard Navigation",
      ],
      highlights: [
        "零打字、10 秒完成签到",
        "所有数据本地存储，绝不上传",
        "本地 AI 推理，无需联网",
        "完全键盘导航友好",
        "无闪烁动画，感官友好设计",
      ],
    },
  },
  {
    id: "brainstorm-garden",
    name: "Brainstorm Garden",
    nameZh: "脑洞收集容器",
    slogan: "把零散想法、群聊吐槽温柔地培育。让想法慢慢发芽。",
    tags: ["灵感温室", "两层降级保护", "画廊模式"],
    icon: Sprout,
    accentIcon: Lightbulb,
    colSpan: 1,
    rowSpan: 1,
    variant: "default",
    accentColor: "#34d399",
    coverImage: "/images/brainstorm garden/1.png",
    gallery: [
      "/images/brainstorm garden/1.png",
      "/images/brainstorm garden/2.png",
      "/images/brainstorm garden/3.png",
    ],
    link: "https://brainstorm-garden.netlify.app/",
    github: "https://github.com/kon0616/brainstorm",
    modalContent: {
      description:
        "一个灵感温室——把微信群聊的吐槽、洗澡时冒出的点子、开会时的涂鸦，统统种进来。采用两层降级保护（草稿 → 温室 → 花园），配合画廊模式让想法之间的关联自然浮现。",
      steps: [
        {
          title: "播种 · Seed",
          description:
            "任何入口（浏览器扩展、快捷指令、粘贴板监听）都能一秒捕获想法。标记「野生」（来自聊天）或「培育」（自己思考）。",
        },
        {
          title: "温室 · Greenhouse",
          description:
            "想法在温室中静置 48 小时。如果仍觉得有趣，自动升级到「花园」。如果遗忘，温和归档，不删除——或许未来某天会发芽。",
        },
        {
          title: "花园 · Garden",
          description:
            "进入花园的想法按主题自动聚类。画廊模式展示想法之间的关联网络，拖拽连线发现隐藏的连接。",
        },
      ],
      techStack: [
        "Tauri",
        "React + Zustand",
        "SQLite",
        "Tailwind CSS",
        "Framer Motion",
        "Canvas API",
      ],
      highlights: [
        "两层降级保护，温柔不删除",
        "48 小时静置过滤机制",
        "画廊模式拖拽连线",
        "浏览器扩展一键捕获",
      ],
    },
  },
  {
    id: "continuity",
    name: "Continuity",
    nameZh: "连续管理",
    slogan: "中断不是效率的敌人，丢失上下文才是。",
    tags: ["重启笔记", "手动规划时间线", "AI任务拆解"],
    icon: Timer,
    accentIcon: RotateCcw,
    colSpan: 2,
    rowSpan: 1,
    variant: "default",
    accentColor: "#f59e0b",
    coverImage: "/images/continuity/1.png",
    gallery: [
      "/images/continuity/1.png",
      "/images/continuity/2.png",
      "/images/continuity/3.png",
      "/images/continuity/4.png",
      "/images/continuity/5.png",
    ],
    link: "https://continuity-task.netlify.app/",
    github: "https://github.com/kon0616/continuity",
    modalContent: {
      description:
        "一个重新定义「专注」的时间管理工具。不显示实时计时数字（消除时间焦虑），而是关注上下文的保存与恢复。每次中断时自动弹出结算窗口，引导你写下 30 字的「重启笔记」——下次回来时，零摩擦回到状态。",
      steps: [
        {
          title: "专注 · Focus",
          description:
            "无计时器数字的心流模式。只显示一个柔和的呼吸光环。你的目标是沉浸，不是倒计时。",
        },
        {
          title: "中断 · Interrupt",
          description:
            "被微信消息打断？弹出轻量结算窗口。30 字以内写下「刚才在想什么」和「下一步要做什么」——这就是重启笔记。耗时不超过 15 秒。",
        },
        {
          title: "恢复 · Resume",
          description:
            "回到 Continuity，看到你上次留下的重启笔记，一键回到心流状态。AI 可选地将大任务拆解为子步骤，降低重新进入的阻力。",
        },
      ],
      techStack: [
        "React + Zustand",
        "IndexedDB",
        "Tauri",
        "Tailwind CSS",
        "Web Workers",
      ],
      highlights: [
        "无数字计时器，消除时间焦虑",
        "中断结算窗口 + 重启笔记",
        "AI 任务拆解降低恢复阻力",
        "手动规划时间线（非自动追踪）",
      ],
    },
  },
  {
    id: "sparkle-log",
    name: "Sparkle Log",
    nameZh: "闪光日记",
    slogan: "让每一个微小的行动，都值得被看见。",
    tags: ["自我关怀", "桌面级PWA", "可编辑闪光点"],
    icon: Sparkles,
    accentIcon: Eye,
    colSpan: 1,
    rowSpan: 1,
    variant: "default",
    accentColor: "#f472b6",
    coverImage: "/images/sparkle log/1.png",
    gallery: [
      "/images/sparkle log/1.png",
      "/images/sparkle log/2.png",
    ],
    link: "https://sparkle-log.netlify.app/",
    github: "https://github.com/kon0616/sparkle-log",
    modalContent: {
      description:
        "一面让你看见自己的镜子。不记录待办，不追踪习惯，只记录那些微小但真实的闪光时刻——今天准时吃了早餐、回复了一封拖了很久的邮件、或者在阳光下发了 5 分钟呆。每个闪光点都可以编辑、装饰、回看。桌面级 PWA，打开即写。",
      steps: [
        {
          title: "记录 · Capture",
          description:
            "极简输入框，写下今天的一个微小的闪光时刻。可以是一句话、一个 emoji、或一张照片。没有字数要求，没有格式规范。",
        },
        {
          title: "装饰 · Embellish",
          description:
            "为闪光点选择一颗「星」（不同颜色和形状），可选的简短标签（如 #小确幸 #勇气 #第一次）。让你的记忆更立体。",
        },
        {
          title: "回看 · Reflect",
          description:
            "按周/月/年回看闪光点合集。精美的卡片墙展示，支持按标签和颜色筛选。你会发现——原来每一天都有值得被看见的时刻。",
        },
      ],
      techStack: [
        "Next.js (PWA)",
        "IndexedDB",
        "Tailwind CSS",
        "Framer Motion",
        "Workbox",
      ],
      highlights: [
        "极简输入，无需格式",
        "闪光星装饰系统",
        "桌面级 PWA 体验",
        "周/月/年回看卡片墙",
        "完全离线可用",
      ],
    },
  },
  {
    id: "quick-start",
    name: "Quick Start",
    nameZh: "三分钟启动卡",
    slogan: "把陌生概念变成一张低压力的认知支点——先点火，再给路。",
    tags: ["多层检索", "概念归一", "四层降级保护"],
    icon: Zap,
    accentIcon: Search,
    colSpan: 1,
    rowSpan: 1,
    variant: "default",
    accentColor: "#f97316",
    coverImage: "/images/quick start/1.png",
    gallery: [
      "/images/quick start/1.png",
      "/images/quick start/2.png",
      "/images/quick start/3.png",
      "/images/quick start/4.png",
    ],
    link: "https://symphonious-gecko-cca0fe.netlify.app/",
    github: "https://github.com/Konnnn123/quick-start",
    modalContent: {
      description:
        "认知点火器。面对一个陌生概念时，不直接扔给你一篇维基百科，而是先用三层递进的方式帮你建立一个「认知支点」——一句话解释 → 一个类比 → 一个反例 → 然后才是深度学习路径。四层降级保护确保在任何网络条件下都能拿到有效结果。",
      steps: [
        {
          title: "L1: 一句话 · One Sentence",
          description:
            "用不超过 30 个字解释这个概念。如果 AI 不可用，回退到本地缓存的预计算词条库（覆盖 10 万+ 常见概念）。",
        },
        {
          title: "L2: 一个类比 · Analogy",
          description:
            "用你已经知道的东西来解释它。「微服务就像餐厅的后厨——每个岗位只做一件事，但协作出一桌菜。」",
        },
        {
          title: "L3: 学习路径 · Path",
          description:
            "三条不同深度的学习路径——5 分钟速览、30 分钟入门、2 小时深入——每条路径附带精确到段落的学习材料。",
        },
        {
          title: "L4: 降级保护 · Fallback",
          description:
            "四层降级：AI API → 本地缓存词条库 → 离线 Wikipedia 摘要 → 纯文本关键词解释。在任何网络条件下都能得到一个有用的答案。",
        },
      ],
      techStack: [
        "React + Service Worker",
        "IndexedDB",
        "OpenAI / Claude API",
        "Tailwind CSS",
        "PGlite",
      ],
      highlights: [
        "四层降级保护，永不断线",
        "认知支点生成（一句话 + 类比 + 反例）",
        "三条深度学习路径",
        "本地缓存 10 万+ 词条",
      ],
    },
  },
  {
    id: "reading-universe",
    name: "Reading Universe",
    nameZh: "阅读宇宙",
    slogan: "记录阅读，而非管理阅读。记录一本书的成本趋近于零。",
    tags: ["PGlite", "知识图谱", "向量深度关联"],
    icon: BookOpen,
    accentIcon: GitGraph,
    colSpan: 2,
    rowSpan: 1,
    variant: "default",
    accentColor: "#6366f1",
    coverImage: "/images/reading universe/1.png",
    gallery: [
      "/images/reading universe/1.png",
      "/images/reading universe/2.png",
      "/images/reading universe/3.png",
      "/images/reading universe/4.png",
    ],
    link: "https://book-universe1.netlify.app/",
    github: "https://github.com/kon0616/book-universe",
    modalContent: {
      description:
        "一个桌面优先的知识网络工具。核心理念：记录一本书的成本应该趋近于零。通过 PGlite（PostgreSQL in WASM）在浏览器内运行完整的关系型数据库，结合向量嵌入实现书籍之间的深度关联发现。不是管理阅读，而是让阅读之间自然连接。",
      steps: [
        {
          title: "极速录入 · Instant Capture",
          description:
            "输入书名（或 ISBN 扫码），自动补全书籍信息。一键标记阅读状态：想读/在读/已读/暂停。录入成本 < 5 秒。",
        },
        {
          title: "知识图谱 · Knowledge Graph",
          description:
            "书籍之间自动建立关联——相同主题、互引关系、相似风格。可视化拓扑网络，发现隐藏的阅读线索。拖拽、缩放、点击展开。",
        },
        {
          title: "向量关联 · Vector Links",
          description:
            "基于 pgvector 在浏览器内运行向量相似度搜索。两本看似无关的书可能因为相似的叙事结构或哲学底色而被连接在一起。",
        },
      ],
      techStack: [
        "Next.js",
        "PGlite (PostgreSQL in WASM)",
        "pgvector",
        "D3.js / Canvas",
        "Tailwind CSS",
        "OpenLibrary API",
      ],
      highlights: [
        "PGlite 浏览器内运行 PostgreSQL",
        "向量嵌入深度关联发现",
        "可视化知识拓扑网络",
        "5 秒极速录入",
        "桌面优先，大屏优化",
      ],
    },
  },
  {
    id: "context-analysis",
    name: "Context Analysis",
    nameZh: "长文字要点总结",
    slogan: "粘贴文本，Ctrl+Enter，几秒内生成分层要点。",
    tags: ["纯静态", "原语言输出", "零依赖"],
    icon: FileText,
    accentIcon: ListTree,
    colSpan: 1,
    rowSpan: 1,
    variant: "default",
    accentColor: "#14b8a6",
    coverImage: "/images/context analysis/1.png",
    gallery: [
      "/images/context analysis/1.png",
    ],
    link: "https://contextanalysis.netlify.app/",
    github: "https://github.com/Konnnn123/context-analysis",
    modalContent: {
      description:
        "一个极简的纯前端文本结构化工具。粘贴任意长文本，一键生成分层要点总结。核心原则：用原文的语言输出（不翻译）、保持原文的关键措辞（不改写）、按逻辑层级组织（不堆砌）。零外部依赖，完全在浏览器内运行。",
      steps: [
        {
          title: "输入 · Input",
          description:
            "粘贴文本或拖拽文件（支持 .txt, .md, .pdf）。支持任意长度——从一段话到一整本书的笔记。Ctrl+Enter 一键开始分析。",
        },
        {
          title: "提炼 · Extract",
          description:
            "AI 模型在浏览器内运行（WebLLM / Transformers.js），按逻辑层级提炼要点——一级主题 → 二级论点 → 三级细节。保序、保措辞、不翻译。",
        },
        {
          title: "交互 · Interact",
          description:
            "点击任一层级节点展开/折叠。支持导出为 Markdown 大纲、思维导图、或 Anki 卡组。所有处理在本地完成，文本不会离开你的设备。",
        },
      ],
      techStack: [
        "React",
        "Transformers.js / WebLLM",
        "Service Worker",
        "Tailwind CSS",
        "Zero Dependencies",
      ],
      highlights: [
        "完全本地运行，零外部依赖",
        "原文语言输出，不做翻译",
        "保持原文关键措辞",
        "导出 Markdown / 思维导图 / Anki",
        "支持 PDF 拖拽解析",
      ],
    },
  },
];

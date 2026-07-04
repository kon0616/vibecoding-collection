/* ============================================================
   三语翻译数据：简体中文 (zh) / English (en) / 日本語 (ja)
   ============================================================ */

export type Locale = "zh" | "en" | "ja";

export const locales: { key: Locale; label: string; flag: string }[] = [
  { key: "zh", label: "中文", flag: "🇨🇳" },
  { key: "en", label: "EN", flag: "🇺🇸" },
  { key: "ja", label: "日本語", flag: "🇯🇵" },
];

/* ---------- UI 文案 ---------- */
export const uiText: Record<
  Locale,
  {
    headerTag: string;
    headerTitle1: string;
    headerTitle2: string;
    headerSubtitle: string;
    footerText: string;
    visitTool: string;
    stepsTitle: string;
    techStackTitle: string;
    highlightsTitle: string;
    sourceCode: string;
    liveSite: string;
    galleryAlt: string;
  }
> = {
  zh: {
    headerTag: "Personal Digital Greenhouse",
    headerTitle1: "Vibe Coding",
    headerTitle2: "Collection",
    headerSubtitle:
      "一些用来接住零散思绪、温柔校准状态的本地优先（Local-first）数字栖息地。不追求绝对的生产力，只为了让未来的自己，能温柔地接住过去的每一次闪光与停顿。",
    footerText: "用心构建 · 本地优先 · 默认温柔",
    visitTool: "访问工具",
    stepsTitle: "核心体验步骤",
    techStackTitle: "技术栈",
    highlightsTitle: "亮点",
    sourceCode: "GitHub",
    liveSite: "在线访问",
    galleryAlt: "截图",
  },
  en: {
    headerTag: "Personal Digital Greenhouse",
    headerTitle1: "Vibe Coding",
    headerTitle2: "Collection",
    headerSubtitle:
      "A collection of local-first digital habitats designed to catch scattered thoughts and gently recalibrate your state of mind. Not about absolute productivity — just about letting your future self tenderly catch every spark and pause from the past.",
    footerText: "Built with care · Local-first by default · Gentle by design",
    visitTool: "Visit Tool",
    stepsTitle: "Core Experience",
    techStackTitle: "Tech Stack",
    highlightsTitle: "Highlights",
    sourceCode: "GitHub",
    liveSite: "Live Site",
    galleryAlt: "Screenshot",
  },
  ja: {
    headerTag: "パーソナル・デジタル・グリーンハウス",
    headerTitle1: "Vibe Coding",
    headerTitle2: "Collection",
    headerSubtitle:
      "散らばった思考を受け止め、心の状態を優しく整えるローカルファーストなデジタルの居場所。絶対的な生産性を求めるのではなく、未来の自分が過去の輝きと一息を優しく受け止められるように。",
    footerText:
      "心を込めて構築 · ローカルファースト · 優しさをデフォルトに",
    visitTool: "ツールを開く",
    stepsTitle: "コア体験",
    techStackTitle: "技術スタック",
    highlightsTitle: "ハイライト",
    sourceCode: "GitHub",
    liveSite: "公開サイト",
    galleryAlt: "スクリーンショット",
  },
};

/* ---------- 工具文案 (翻译 text 字段，保持结构字段不变) ---------- */
export interface ToolText {
  nameZh: string;
  slogan: string;
  tags: string[];
  modalDescription: string;
  steps: { title: string; description: string }[];
  highlights: string[];
}

export const toolText: Record<string, Record<Locale, ToolText>> = {
  /* ===== 1. Taiwan Culture Map ===== */
  "taiwan-culture-map": {
    zh: {
      nameZh: "台湾文化探索地图",
      slogan: "点开票根，看见地方的音乐、食物和历史纹理。",
      tags: ["旅行手账", "静态前端", "三语本地化"],
      modalDescription:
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
      highlights: [
        "手绘风格地图标记与票根动画",
        "中/英/日三语无缝切换",
        "离线 PWA 支持，旅行中无需网络",
        "随机邮戳生成器（每次刷新不同戳记）",
      ],
    },
    en: {
      nameZh: "Taiwan Culture Map",
      slogan:
        "Tap a ticket stub to uncover the music, food, and historical texture of a place.",
      tags: ["Travel Journal", "Static Frontend", "Trilingual i18n"],
      modalDescription:
        "A Taiwan cultural exploration map designed as a travel journal. Rather than piling up attraction lists, it weaves together music, food, and historical texture of each place through ticket stubs, postmarks, and hand-drawn markers. Supports Chinese, English, and Japanese.",
      steps: [
        {
          title: "Culture & Arts",
          description:
            "Explore independent bookstores, craft markets, and traditional performance venues, presented with hand-drawn illustrations and quotes from local insiders.",
        },
        {
          title: "Flavor Personality",
          description:
            "Not just restaurant recommendations — capture each city's 'flavor personality': Tainan's sweetness, Taichung's creative fusion, Hualien's mountain-sea essence, with illustrated ingredient maps.",
        },
        {
          title: "Historical Events",
          description:
            "Mark key historical moments at each location as timeline ticket stubs. Tap to spin a random postmark and reveal imagery and text from that era.",
        },
      ],
      highlights: [
        "Hand-drawn map markers & ticket stub animations",
        "Seamless CN/EN/JP language switching",
        "Offline PWA — no network needed while traveling",
        "Random postmark generator (new stamp every refresh)",
      ],
    },
    ja: {
      nameZh: "台湾文化探索マップ",
      slogan:
        "半券をタップして、その土地の音楽、食、歴史の織りなす模様を覗いてみよう。",
      tags: ["旅行手帳", "静的フロントエンド", "三言語対応"],
      modalDescription:
        "旅行手帳をデザインモチーフにした台湾文化探索マップ。観光地の羅列ではなく、半券や消印、手描きのマーカーで各地の音楽・食・歴史の織りなす模様を紡ぎます。中国語・英語・日本語に対応。",
      steps: [
        {
          title: "文化と芸術",
          description:
            "各地の独立書店、手作り市、伝統芸能の舞台を、手描きイラストと地元の人々の推薦コメントで紹介。一枚一枚が物語です。",
        },
        {
          title: "味の個性",
          description:
            "単なるレストラン紹介ではなく、街ごとの「味覚の個性」——台南の甘さ、台中の創意融合、花蓮の山海の滋味——を手描きの食材図鑑とともに捉えます。",
        },
        {
          title: "歴史的出来事",
          description:
            "各地点で起きた重要な歴史的瞬間をタイムライン半券としてマーク。タップでランダムな消印が回転し、その時代の映像と言葉が広がります。",
        },
      ],
      highlights: [
        "手描きマップマーカーと半券アニメーション",
        "中国語・英語・日本語のシームレス切替",
        "オフラインPWA対応、旅行中もネット不要",
        "ランダム消印ジェネレーター",
      ],
    },
  },

  /* ===== 2. Nightfall Reverie ===== */
  "nightfall-reverie": {
    zh: {
      nameZh: "深夜拾遗",
      slogan: "将你的日常思绪转化为一篇治愈的睡前读物。",
      tags: ["Local-First", "RPG式引导", "流式生成"],
      modalDescription:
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
      highlights: [
        "六步 RPG 式引导流程",
        "LocalStorage 历史回读与重写",
        "流式 AI 生成睡前文本",
        "暗色呼吸光效氛围",
        "完全离线可用",
      ],
    },
    en: {
      nameZh: "Nightfall Reverie",
      slogan:
        "Weave your daily thoughts into a soothing bedtime story.",
      tags: ["Local-First", "RPG-Guided", "Streaming AI"],
      modalDescription:
        "A local-first bedtime writing tool. Through a six-step RPG-inspired flow (Origin, Setting, Avatar, Artifact, Companion, Atmosphere), it weaves scattered daytime thoughts into a warm bedtime narrative. All data stored in LocalStorage — fully offline capable.",
      steps: [
        {
          title: "Origin",
          description:
            "What's one moment from today you want to be remembered? Just one sentence — no embellishment needed.",
        },
        {
          title: "Setting",
          description:
            "Choose an atmosphere — rainy window, forest campfire, seaside dusk, city rooftop — the system adapts the tone and rhythm of the text accordingly.",
        },
        {
          title: "Avatar",
          description:
            "Who do you want to be tonight? Not the real you, but a 'narrator identity' — a traveler, an observer, a collector, or simply a cat by the window.",
        },
        {
          title: "Artifact",
          description:
            "What 'artifact' did you collect today? A phrase, a photo, a song title, or the warmth of a cup of coffee.",
        },
        {
          title: "Companion",
          description:
            "Who keeps you company tonight? A real companion, a voice in your memory, or a book you're reading.",
        },
        {
          title: "Atmosphere",
          description:
            "Choose an AI-generated bedtime story style — gentle prose poetry, Japanese I-novel, picture-book fairy tale, or minimalist haiku collection. Stream-generated, words slowly emerging.",
        },
      ],
      highlights: [
        "Six-step RPG-style guided flow",
        "LocalStorage history re-read & rewrite",
        "Streaming AI bedtime text generation",
        "Dark breathing glow ambiance",
        "Fully offline capable",
      ],
    },
    ja: {
      nameZh: "夜更けの拾いもの",
      slogan:
        "日々の想いを、癒しの眠り前の読み物に変えて。",
      tags: ["ローカルファースト", "RPG式ガイド", "ストリーミング生成"],
      modalDescription:
        "ローカルファーストの眠り前の執筆ツール。RPGのキャラクター作成のような6ステップ（初心・場景・化身・奇物・陪伴・雰囲気）で、日中に散らばった思考を温かな眠り前の物語に紡ぎます。すべてのデータはLocalStorageに保存され、完全にオフラインで使用可能です。",
      steps: [
        {
          title: "初心 · Origin",
          description:
            "今日、一番覚えていてほしい瞬間は？飾らなくていい、一言で十分。",
        },
        {
          title: "場景 · Setting",
          description:
            "シーンの雰囲気を選んで——雨の夜の窓辺、森の焚き火、海辺の夕暮れ、都会の屋上——システムがそれに合わせてテキストの色調とリズムを調整します。",
        },
        {
          title: "化身 · Avatar",
          description:
            "今夜は誰になりたい？本当の自分ではなく、今夜の「語り手」として——旅人、観察者、収集家、あるいはただ窓辺の一匹の猫。",
        },
        {
          title: "奇物 · Artifact",
          description:
            "今日はどんな「奇物」を集めた？一言、一枚の写真、あるメロディーの名前、あるいは一杯のコーヒーの温度。",
        },
        {
          title: "陪伴 · Companion",
          description:
            "今夜は誰があなたの眠りに寄り添う？本当の伴侶、記憶の中の声、あるいは読みかけの一冊。",
        },
        {
          title: "雰囲気 · Atmosphere",
          description:
            "AIが生成する眠り前の読み物のスタイルを選んで——優しい散文詩、日本の私小説、絵本風の童話、あるいはミニマルな俳句集。ストリーミングで言葉がゆっくりと浮かび上がります。",
        },
      ],
      highlights: [
        "6ステップのRPG式ガイドフロー",
        "LocalStorageによる履歴の再読と書き直し",
        "ストリーミングAIによる眠り前テキスト生成",
        "暗色の呼吸光エフェクト",
        "完全オフライン対応",
      ],
    },
  },

  /* ===== 3. Neuro Dashboard ===== */
  "neuro-dashboard": {
    zh: {
      nameZh: "神经仪表盘",
      slogan: "不问你感觉如何，只观察可测量的变化。",
      tags: ["神经多样性", "零打字签到", "AI三层洞察"],
      modalDescription:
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
      highlights: [
        "零打字、10 秒完成签到",
        "所有数据本地存储，绝不上传",
        "本地 AI 推理，无需联网",
        "完全键盘导航友好",
        "无闪烁动画，感官友好设计",
      ],
    },
    en: {
      nameZh: "Neuro Dashboard",
      slogan:
        "We don't ask how you feel — we observe what can be measured.",
      tags: ["Neurodiversity", "Zero-Type Check-in", "3-Layer AI Insight"],
      modalDescription:
        "A self-observation panel designed for neurodivergent minds. Replaces subjective 'How do you feel?' questions with measurable physical metrics (thinking speed, energy level, sensory load) for zero-typing check-ins. The Observer → Pattern Finder → Insight Engine architecture reveals patterns you never noticed.",
      steps: [
        {
          title: "Observer",
          description:
            "Quick check-in via simple sliders (CPU speed, energy battery, sensor load, social bandwidth, emotional temperature). Each check-in takes under 10 seconds — no typing, no explaining.",
        },
        {
          title: "Pattern Finder",
          description:
            "AI analyzes periodic patterns in the background — is energy lowest every Wednesday afternoon? Does sensory load spike on cloudy days? Visualized as heatmaps.",
        },
        {
          title: "Insight Engine",
          description:
            "When data reaches threshold, the system generates natural-language insights: 'You seem to need about 1.5 days of recovery after two consecutive high-intensity social days.' Not advice — just observation.",
        },
      ],
      highlights: [
        "Zero typing — 10-second check-in",
        "All data stored locally, never uploaded",
        "On-device AI inference, no network needed",
        "Full keyboard navigation support",
        "No flashing animations — sensory-friendly design",
      ],
    },
    ja: {
      nameZh: "ニューロ・ダッシュボード",
      slogan:
        "「どんな気分？」とは聞かない。観測できる変化だけを見つめる。",
      tags: ["ニューロダイバーシティ", "ゼロタイピング", "AI三層洞察"],
      modalDescription:
        "ニューロダイバーシティのための自己観察パネル。「今日の気分は？」という主観的な質問をやめ、測定可能な身体的指標（思考速度、エネルギーレベル、感覚負荷）でゼロタイピングのチェックインを実現。Observer → Pattern Finder → Insight Engine の三層AIアーキテクチャが、あなたが気づかなかった自己のパターンを発見します。",
      steps: [
        {
          title: "Observer · 観察層",
          description:
            "シンプルなスライダー（CPU思考速度、バッテリー残量、センサー負荷、社会的帯域幅、感情温度）で素早くチェックイン。毎回10秒以内。タイピング不要、説明不要。",
        },
        {
          title: "Pattern Finder · パターン発見",
          description:
            "AIがバックグラウンドでチェックインデータの周期的パターンを分析——毎週水曜の午後はエネルギーが最低？曇りの日は感覚負荷が著しく上昇？ヒートマップで可視化。",
        },
        {
          title: "Insight Engine · 洞察エンジン",
          description:
            "データが閾値に達すると、自然言語の洞察を生成：「あなたは2日連続の高強度な社交の後、約1.5日の回復期間を必要とするようです」——これはアドバイスではなく、ただの観察です。",
        },
      ],
      highlights: [
        "ゼロタイピング、10秒でチェックイン完了",
        "全データをローカル保存、アップロード一切なし",
        "オンデバイスAI推論、ネット不要",
        "完全キーボードナビゲーション対応",
        "フラッシュアニメなし、感覚に優しい設計",
      ],
    },
  },

  /* ===== 4. Brainstorm Garden ===== */
  "brainstorm-garden": {
    zh: {
      nameZh: "脑洞收集容器",
      slogan: "把零散想法、群聊吐槽温柔地培育。让想法慢慢发芽。",
      tags: ["灵感温室", "两层降级保护", "画廊模式"],
      modalDescription:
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
      highlights: [
        "两层降级保护，温柔不删除",
        "48 小时静置过滤机制",
        "画廊模式拖拽连线",
        "浏览器扩展一键捕获",
      ],
    },
    en: {
      nameZh: "Brainstorm Garden",
      slogan:
        "Gently nurture scattered thoughts and group-chat rants. Let ideas slowly sprout.",
      tags: ["Inspiration Greenhouse", "2-Tier Protection", "Gallery Mode"],
      modalDescription:
        "An inspiration greenhouse — plant your group-chat rants, shower thoughts, and meeting doodles here. Uses two-tier degradation protection (Draft → Greenhouse → Garden), with a gallery mode that reveals natural connections between ideas.",
      steps: [
        {
          title: "Seed",
          description:
            "Capture ideas in one second from any entry point — browser extension, shortcut, clipboard watcher. Tag as 'wild' (from chat) or 'cultivated' (your own thinking).",
        },
        {
          title: "Greenhouse",
          description:
            "Ideas rest in the greenhouse for 48 hours. If still interesting, auto-promote to Garden. If forgotten, gently archived, never deleted — they might sprout someday.",
        },
        {
          title: "Garden",
          description:
            "Garden ideas auto-cluster by theme. Gallery mode shows the idea connection network — drag to connect and discover hidden links.",
        },
      ],
      highlights: [
        "Two-tier degradation protection — gentle, not delete",
        "48-hour resting filter mechanism",
        "Gallery mode drag-to-connect",
        "One-click capture via browser extension",
      ],
    },
    ja: {
      nameZh: "ブレインストーム・ガーデン",
      slogan:
        "散らばったアイデアやグループチャットのつぶやきを優しく育てよう。ゆっくり芽吹かせよう。",
      tags: ["ひらめき温室", "二層保護", "ギャラリーモード"],
      modalDescription:
        "ひらめきの温室——グループチャットのつぶやき、シャワー中に浮かんだアイデア、会議中の落書きを、すべてここに植えましょう。二層のデグレード保護（下書き → 温室 → 庭園）と、アイデア同士のつながりが自然に浮かび上がるギャラリーモードを搭載。",
      steps: [
        {
          title: "種まき · Seed",
          description:
            "あらゆる入口（ブラウザ拡張、ショートカット、クリップボード監視）から1秒でアイデアをキャプチャ。「野生」（チャット由来）か「栽培」（自分の思考）かをタグ付け。",
        },
        {
          title: "温室 · Greenhouse",
          description:
            "アイデアは温室で48時間静置。まだ面白いと感じたら自動的に「庭園」へ昇格。忘れられても優しくアーカイブ、削除はしない——いつか芽吹くかもしれない。",
        },
        {
          title: "庭園 · Garden",
          description:
            "庭園に入ったアイデアはテーマごとに自動クラスタリング。ギャラリーモードでアイデア同士のつながりネットワークを表示、ドラッグで線をつないで隠れた関連性を発見。",
        },
      ],
      highlights: [
        "二層のデグレード保護——削除ではなく優しく",
        "48時間の静置フィルター",
        "ギャラリーモードでドラッグ接続",
        "ブラウザ拡張でワンクリックキャプチャ",
      ],
    },
  },

  /* ===== 5. Continuity ===== */
  continuity: {
    zh: {
      nameZh: "连续管理",
      slogan: "中断不是效率的敌人，丢失上下文才是。",
      tags: ["重启笔记", "手动规划时间线", "AI任务拆解"],
      modalDescription:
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
      highlights: [
        "无数字计时器，消除时间焦虑",
        "中断结算窗口 + 重启笔记",
        "AI 任务拆解降低恢复阻力",
        "手动规划时间线（非自动追踪）",
      ],
    },
    en: {
      nameZh: "Continuity",
      slogan:
        "Interruptions aren't the enemy of productivity — losing context is.",
      tags: ["Restart Notes", "Manual Timeline", "AI Task Breakdown"],
      modalDescription:
        "A time-management tool that redefines 'focus.' No visible countdown timer (eliminating time anxiety) — instead, it centers on context preservation and recovery. Every interruption triggers a lightweight settlement window prompting a 30-character 'restart note' — so when you return, you slide back into flow with zero friction.",
      steps: [
        {
          title: "Focus",
          description:
            "A flow mode with no timer digits. Just a soft breathing halo. Your goal is immersion — not a countdown.",
        },
        {
          title: "Interrupt",
          description:
            "Interrupted by a message? A lightweight settlement window appears. Write down 'what I was thinking' and 'what to do next' in under 30 characters — this is your restart note. Takes less than 15 seconds.",
        },
        {
          title: "Resume",
          description:
            "Return to Continuity, see your last restart note, and jump back into flow with one click. Optional AI task breakdown reduces re-entry friction.",
        },
      ],
      highlights: [
        "No visible timer — eliminates time anxiety",
        "Interruption settlement window + restart notes",
        "AI task breakdown for low-friction resumption",
        "Manual timeline planning (not auto-tracking)",
      ],
    },
    ja: {
      nameZh: "コンティニュイティ",
      slogan:
        "効率の敵は中断ではなく、コンテキストの喪失だ。",
      tags: ["再開メモ", "手動タイムライン", "AIタスク分解"],
      modalDescription:
        "「集中」を再定義する時間管理ツール。リアルタイムのタイマー数字を表示せず（時間不安を解消）、コンテキストの保存と回復に焦点を当てます。中断のたびに軽量な清算ウィンドウが表示され、30文字の「再開メモ」を書くよう促します——次に戻ってきたとき、ゼロ摩擦でフロー状態に復帰できます。",
      steps: [
        {
          title: "集中 · Focus",
          description:
            "タイマー数字のないフローモード。柔らかな呼吸の光輪だけが表示されます。あなたの目標は没入であって、カウントダウンではありません。",
        },
        {
          title: "中断 · Interrupt",
          description:
            "メッセージで中断？軽量な清算ウィンドウが表示されます。30文字以内で「さっき考えていたこと」と「次にやるべきこと」をメモ——これが再開メモです。15秒もかかりません。",
        },
        {
          title: "回復 · Resume",
          description:
            "Continuityに戻ると、前回の再開メモが表示されます。ワンクリックでフロー状態に復帰。オプションのAIタスク分解が再エントリーの抵抗を下げます。",
        },
      ],
      highlights: [
        "タイマー数字なし——時間不安を解消",
        "中断清算ウィンドウ＋再開メモ",
        "AIタスク分解で復帰の摩擦を低減",
        "手動タイムライン計画（自動追跡ではない）",
      ],
    },
  },

  /* ===== 6. Sparkle Log ===== */
  "sparkle-log": {
    zh: {
      nameZh: "闪光日记",
      slogan: "让每一个微小的行动，都值得被看见。",
      tags: ["自我关怀", "桌面级PWA", "可编辑闪光点"],
      modalDescription:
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
      highlights: [
        "极简输入，无需格式",
        "闪光星装饰系统",
        "桌面级 PWA 体验",
        "周/月/年回看卡片墙",
        "完全离线可用",
      ],
    },
    en: {
      nameZh: "Sparkle Log",
      slogan:
        "Let every tiny action be worth noticing.",
      tags: ["Self-Care", "Desktop PWA", "Editable Sparks"],
      modalDescription:
        "A mirror that lets you see yourself. No to-dos, no habit tracking — only those tiny but real sparkle moments: eating breakfast on time today, replying to that long-dreaded email, or simply sitting in the sun for 5 minutes. Every spark can be edited, embellished, and revisited. Desktop-grade PWA — open and write.",
      steps: [
        {
          title: "Capture",
          description:
            "A minimalist input box — write down one tiny sparkle moment from today. A sentence, an emoji, or a photo. No word count, no formatting rules.",
        },
        {
          title: "Embellish",
          description:
            "Choose a 'star' for your spark (different colors and shapes), with an optional short tag (e.g., #littlejoy #courage #firsttime). Make your memory more dimensional.",
        },
        {
          title: "Reflect",
          description:
            "Review your sparkle collection by week, month, or year. A beautiful card wall with filtering by tag and color. You'll discover — every day holds moments worth noticing.",
        },
      ],
      highlights: [
        "Minimal input, no formatting required",
        "Sparkle star embellishment system",
        "Desktop-grade PWA experience",
        "Weekly/monthly/yearly card wall review",
        "Fully offline capable",
      ],
    },
    ja: {
      nameZh: "スパークル・ログ",
      slogan:
        "どんなに小さな行動も、見える価値がある。",
      tags: ["セルフケア", "デスクトップPWA", "編集可能な輝き"],
      modalDescription:
        "自分自身を見つめるための鏡。ToDoリストでも習慣トラッカーでもなく、小さくても確かな輝きの瞬間だけを記録——今日は朝ごはんをちゃんと食べた、ずっと先延ばしにしていたメールを返信した、あるいはただ日向で5分ぼんやりした。すべての輝きは編集でき、飾り付けられ、振り返ることができます。",
      steps: [
        {
          title: "記録 · Capture",
          description:
            "ミニマルな入力欄に、今日の小さな輝きの瞬間を一言。文章でも、絵文字でも、写真でも。文字数制限もフォーマットもありません。",
        },
        {
          title: "装飾 · Embellish",
          description:
            "輝きに「星」を選んで（さまざまな色と形）、短いタグ（#小さな幸せ #勇気 #初めて など）を付けて。思い出をより立体的に。",
        },
        {
          title: "振り返り · Reflect",
          description:
            "週ごと、月ごと、年ごとに輝きのコレクションを振り返り。美しいカードウォールで、タグや色でフィルターも可能。気づくはず——毎日に、見える価値のある瞬間があることを。",
        },
      ],
      highlights: [
        "ミニマル入力、フォーマット不要",
        "スパークルスター装飾システム",
        "デスクトップ級PWA体験",
        "週/月/年ごとのカードウォール",
        "完全オフライン対応",
      ],
    },
  },

  /* ===== 7. Quick Start ===== */
  "quick-start": {
    zh: {
      nameZh: "三分钟启动卡",
      slogan: "把陌生概念变成一张低压力的认知支点——先点火，再给路。",
      tags: ["多层检索", "概念归一", "四层降级保护"],
      modalDescription:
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
      highlights: [
        "四层降级保护，永不断线",
        "认知支点生成（一句话 + 类比 + 反例）",
        "三条深度学习路径",
        "本地缓存 10 万+ 词条",
      ],
    },
    en: {
      nameZh: "Quick Start",
      slogan:
        "Turn unfamiliar concepts into low-pressure cognitive anchors — ignite first, then chart the path.",
      tags: ["Multi-Layer Search", "Concept Unification", "4-Tier Fallback"],
      modalDescription:
        "A cognitive igniter. Facing an unfamiliar concept? Instead of throwing a Wikipedia article at you, it builds you a 'cognitive anchor' in three progressive layers — one-sentence explanation → an analogy → a counterexample → then deep learning paths. Four-tier fallback ensures you get a useful result under any network condition.",
      steps: [
        {
          title: "L1: One Sentence",
          description:
            "Explain the concept in under 30 characters. If AI is unavailable, fall back to a locally cached term library (covering 100,000+ common concepts).",
        },
        {
          title: "L2: An Analogy",
          description:
            "Explain it using something you already know. 'Microservices are like a restaurant kitchen — each station does one thing, but together they create a meal.'",
        },
        {
          title: "L3: Learning Path",
          description:
            "Three depth levels — 5-minute overview, 30-minute intro, 2-hour deep dive — each with paragraph-precise learning materials.",
        },
        {
          title: "L4: Fallback",
          description:
            "Four-tier fallback: AI API → local term cache → offline Wikipedia abstracts → plain-text keyword explanation. You always get a useful answer.",
        },
      ],
      highlights: [
        "Four-tier fallback, never disconnected",
        "Cognitive anchor generation (sentence + analogy + counterexample)",
        "Three deep learning paths",
        "100,000+ locally cached terms",
      ],
    },
    ja: {
      nameZh: "クイックスタート",
      slogan:
        "知らない概念を低圧の認知的足場に——まず火をつけ、それから道を示す。",
      tags: ["多層検索", "概念統一", "四層フォールバック"],
      modalDescription:
        "認知的着火装置。知らない概念に直面したとき、いきなりWikipediaを投げるのではなく、三段階の漸進的アプローチで「認知的足場」を築きます——一文説明 → 類推 → 反例 → そして深層学習パス。四層のフォールバック保護により、どんなネットワーク状況でも有用な結果を得られます。",
      steps: [
        {
          title: "L1: 一文 · One Sentence",
          description:
            "30文字以内でこの概念を説明。AIが利用不可の場合、ローカルキャッシュの事前計算語彙ライブラリ（10万以上の一般概念をカバー）にフォールバック。",
        },
        {
          title: "L2: 類推 · Analogy",
          description:
            "すでに知っていることで説明する。「マイクロサービスはレストランの厨房のようなもの——各持ち場が一つのことだけを担当し、それでいて協力して一つの食卓を完成させる。」",
        },
        {
          title: "L3: 学習パス · Path",
          description:
            "3つの深さの学習パス——5分概観、30分入門、2時間深掘り——各パスには段落単位で正確な学習教材が付属。",
        },
        {
          title: "L4: フォールバック · Fallback",
          description:
            "四層フォールバック：AI API → ローカル用語キャッシュ → オフラインWikipedia要約 → プレーンテキストキーワード説明。どんなネットワーク状況でも有用な答えが得られます。",
        },
      ],
      highlights: [
        "四層フォールバック、常に接続可能",
        "認知的足場の生成（一文＋類推＋反例）",
        "3つの深層学習パス",
        "10万以上のローカルキャッシュ用語",
      ],
    },
  },

  /* ===== 8. Reading Universe ===== */
  "reading-universe": {
    zh: {
      nameZh: "阅读宇宙",
      slogan: "记录阅读，而非管理阅读。记录一本书的成本趋近于零。",
      tags: ["PGlite", "知识图谱", "向量深度关联"],
      modalDescription:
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
      highlights: [
        "PGlite 浏览器内运行 PostgreSQL",
        "向量嵌入深度关联发现",
        "可视化知识拓扑网络",
        "5 秒极速录入",
        "桌面优先，大屏优化",
      ],
    },
    en: {
      nameZh: "Reading Universe",
      slogan:
        "Record reading, don't manage reading. The cost of logging a book approaches zero.",
      tags: ["PGlite", "Knowledge Graph", "Vector Deep Links"],
      modalDescription:
        "A desktop-first knowledge network tool. Core philosophy: the cost of logging a book should approach zero. Runs a full relational database in the browser via PGlite (PostgreSQL in WASM), with vector embeddings enabling deep cross-book connections. Not managing your reading — letting books naturally connect.",
      steps: [
        {
          title: "Instant Capture",
          description:
            "Type a book title (or scan ISBN) — auto-complete book info. One-tap reading status: want-to-read / reading / finished / paused. Logging takes under 5 seconds.",
        },
        {
          title: "Knowledge Graph",
          description:
            "Auto-build connections between books — shared themes, cross-citations, similar styles. Visual topological network reveals hidden reading threads. Drag, zoom, tap to expand.",
        },
        {
          title: "Vector Links",
          description:
            "In-browser vector similarity search via pgvector. Two seemingly unrelated books might connect through similar narrative structure or philosophical undertones.",
        },
      ],
      highlights: [
        "PGlite — PostgreSQL running in the browser",
        "Vector embedding deep-connection discovery",
        "Visual knowledge topology network",
        "5-second instant logging",
        "Desktop-first, large-screen optimized",
      ],
    },
    ja: {
      nameZh: "リーディング・ユニバース",
      slogan:
        "読書を管理するのではなく、記録する。一冊の記録コストをゼロに近づける。",
      tags: ["PGlite", "知識グラフ", "ベクトル深層連関"],
      modalDescription:
        "デスクトップファーストの知識ネットワークツール。核心理念：本を記録するコストはゼロに近づくべき。PGlite（PostgreSQL in WASM）によりブラウザ内で完全なリレーショナルデータベースを実行し、ベクトル埋め込みによって書籍間の深い関連性を発見します。読書を管理するのではなく、読書同士を自然につなげる。",
      steps: [
        {
          title: "高速入力 · Instant Capture",
          description:
            "書名を入力（またはISBNをスキャン）するだけで書籍情報を自動補完。読書状態をワンタップでマーク：読みたい/読書中/読了/中断。記録コストは5秒未満。",
        },
        {
          title: "知識グラフ · Knowledge Graph",
          description:
            "書籍間に自動的に関連性を構築——同じテーマ、相互引用、類似スタイル。トポロジカルネットワークを可視化し、隠れた読書の糸を発見。ドラッグ、ズーム、タップで展開。",
        },
        {
          title: "ベクトル連関 · Vector Links",
          description:
            "pgvectorによるブラウザ内ベクトル類似度検索。一見無関係な二冊の本が、類似した物語構造や哲学的基調によって結びつくことがあります。",
        },
      ],
      highlights: [
        "PGlite——ブラウザ内でPostgreSQLが動作",
        "ベクトル埋め込みによる深層連関発見",
        "可視化知識トポロジーネットワーク",
        "5秒の高速記録",
        "デスクトップファースト、大画面最適化",
      ],
    },
  },

  /* ===== 9. Context Analysis ===== */
  "context-analysis": {
    zh: {
      nameZh: "长文字要点总结",
      slogan: "粘贴文本，Ctrl+Enter，几秒内生成分层要点。",
      tags: ["纯静态", "原语言输出", "零依赖"],
      modalDescription:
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
      highlights: [
        "完全本地运行，零外部依赖",
        "原文语言输出，不做翻译",
        "保持原文关键措辞",
        "导出 Markdown / 思维导图 / Anki",
        "支持 PDF 拖拽解析",
      ],
    },
    en: {
      nameZh: "Context Analysis",
      slogan:
        "Paste text, Ctrl+Enter — layered key points in seconds.",
      tags: ["Pure Static", "Source-Language Output", "Zero Dependencies"],
      modalDescription:
        "A minimalist, pure-frontend text structuring tool. Paste any long text and generate layered key-point summaries in one click. Core principles: output in the source language (no translation), preserve key original phrasing (no rewriting), organize by logical hierarchy (no wall of text). Zero external dependencies — runs entirely in the browser.",
      steps: [
        {
          title: "Input",
          description:
            "Paste text or drag-and-drop files (.txt, .md, .pdf supported). Any length — from a paragraph to an entire book's notes. Ctrl+Enter to start analysis.",
        },
        {
          title: "Extract",
          description:
            "AI models run in-browser (WebLLM / Transformers.js) to extract layered key points — primary themes → secondary arguments → tertiary details. Preserves order, preserves phrasing, no translation.",
        },
        {
          title: "Interact",
          description:
            "Click any node to expand/collapse. Export as Markdown outline, mind map, or Anki deck. All processing is local — your text never leaves your device.",
        },
      ],
      highlights: [
        "Fully local execution, zero external dependencies",
        "Source-language output, no translation",
        "Preserves original key phrasing",
        "Export Markdown / mind map / Anki",
        "PDF drag-and-drop parsing supported",
      ],
    },
    ja: {
      nameZh: "コンテキスト分析",
      slogan:
        "テキストを貼り付けて、Ctrl+Enter——数秒で階層的な要点を生成。",
      tags: ["純静的", "原文言語出力", "ゼロ依存"],
      modalDescription:
        "ミニマルな純粋フロントエンドのテキスト構造化ツール。任意の長文を貼り付けてワンクリックで階層的な要点サマリーを生成。核心原則：原文の言語で出力（翻訳しない）、原文のキーフレーズを保持（書き換えない）、論理階層で整理（壁のように積み上げない）。外部依存ゼロ——完全にブラウザ内で実行。",
      steps: [
        {
          title: "入力 · Input",
          description:
            "テキストを貼り付けるかファイルをドラッグ＆ドロップ（.txt, .md, .pdf対応）。任意の長さに対応——一文から本一冊分のノートまで。Ctrl+Enterで分析開始。",
        },
        {
          title: "抽出 · Extract",
          description:
            "AIモデルがブラウザ内で実行され（WebLLM / Transformers.js）、論理階層で要点を抽出——一次テーマ → 二次論点 → 三次詳細。順序を保ち、表現を保ち、翻訳しない。",
        },
        {
          title: "操作 · Interact",
          description:
            "任意の階層ノードをクリックして展開/折りたたみ。Markdownアウトライン、マインドマップ、Ankiカードとしてエクスポート可能。すべての処理はローカルで完了し、テキストがデバイスから出ることはありません。",
        },
      ],
      highlights: [
        "完全ローカル実行、外部依存ゼロ",
        "原文言語で出力、翻訳なし",
        "原文のキーフレーズを保持",
        "Markdown / マインドマップ / Ankiにエクスポート",
        "PDFドラッグ＆ドロップ解析対応",
      ],
    },
  },
};

/**
 * Floodloom Centralized Configuration (`src/config/siteConfig.ts`)
 * -----------------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH for Global Division & China Division synchronization.
 * Brand spelling globally locked to `Floodloom`.
 *
 * CONRAD CHALLENGE CONFIDENTIALITY RED-LINE NOTICE:
 * Zero unit prices, manufacturing costs, gross margins, financial forecasts,
 * funding targets, chemical coating formulas, or proprietary tolerances.
 */

export type Language = 'en' | 'zh';
export type EngineeringStatusType = 'target' | 'verified';

export interface MetricItem {
  id: string;
  value: Record<Language, string>;
  label: Record<Language, string>;
  detail: Record<Language, string>;
  statusType: EngineeringStatusType;
  statusLabel: Record<Language, string>;
}

export interface FeaRevisionItem {
  id: string;
  code: string;
  fromRev: string;
  toRev: string;
  image: string;
  meshSize: string;
  title: Record<Language, string>;
  verticalChange: string;
  pullChange: string;
  weldEndChange: string;
  gradedNote?: Record<Language, string>;
  insight: Record<Language, string>;
}

export interface TeamMember {
  id: string;
  order: string;
  nameEn: string;
  nameZh: string;
  isCaptain?: boolean;
  role: Record<Language, string>;
  focus: Record<Language, string>;
  email: string;
}

export const siteConfig = {
  // 1. Brand Identity (Globally locked to exact casing: "Floodloom")
  brand: {
    name: 'Floodloom',
    chineseProductTitle: '防洪毯',
    fullTitle: {
      en: 'Floodloom — Rapid Roll-Out Textile Flood Barrier',
      zh: 'Floodloom 防洪毯 — 整卷速展自稳式柔性防洪屏障',
    },
    tagline: {
      en: 'Unroll protection before the surge reaches your threshold.',
      zh: '在洪水漫过门槛前，展开即刻成坝。',
    },
    competitionBadge: {
      en: 'CONRAD CHALLENGE · OFFICIAL INNOVATION SHOWCASE',
      zh: '康莱德创新挑战赛 (CONRAD CHALLENGE) · 官方参赛项目展示',
    },
    logos: {
      lightSurface: '/assets/logo.png',
      darkSurface: '/assets/logo-on-dark.png',
    },
    contactEmail: 'donliuyh@163.com',
    websiteUrl: 'https://floodloom.us',
  },

  // 2. Top Navigation Anchors (6 Mandatory Anchors)
  navigation: [
    { id: 'problem', index: '01', label: { en: 'Background & Problem', zh: '背景与痛点' } },
    { id: 'product', index: '02', label: { en: 'Product & 3D', zh: '产品与3D演示' } },
    { id: 'innovation', index: '03', label: { en: 'Innovation', zh: '核心创新' } },
    { id: 'technology', index: '04', label: { en: 'Mechanics & FEA', zh: '力学与验证' } },
    { id: 'sdg', index: '05', label: { en: 'SDG', zh: '可持续发展' } },
    { id: 'team', index: '06', label: { en: 'Team', zh: '团队与初心' } },
  ],

  // 3. Hero Section — Impending Floodstorm Atmosphere + Core Telemetry
  hero: {
    alertTag: {
      en: 'STORM SURGE WARNING · LAST-METER THRESHOLD DEFENSE',
      zh: '极端暴雨预警 · 城市低洼入口最后一米应急防线',
    },
    headlinePrefix: {
      en: 'The flood is minutes away. Seal a 10 m entrance in ',
      zh: '洪水迫在眉睫，',
    },
    headlineItalicAccent: {
      en: 'sixty seconds',
      zh: '60 秒封堵 10 米入口',
    },
    headlineSuffix: {
      en: '.',
      zh: '。',
    },
    definition: {
      en: 'Floodloom is a pre-assembled 8 m / 10 m continuous roll-out textile flood barrier with sculpted 4-hole internal diaphragms and water-activated hydrostatic self-sealing.',
      zh: 'Floodloom 是一款预装配 8 米 / 10 米一体卷收式柔性防洪毯：内置 31 片四孔优化隔片与前缘浮力脊，借洪水自身重力压紧底裙、即刻筑起 0.5 米拦水防线。',
    },
    scenario: {
      en: 'As extreme cloudburst runoff races down streets and garage ramps, two duty staff unroll 10 m in 20s and anchor end-seals in 40s—or a single resident seals a home or storefront doorway in under 3 minutes.',
      zh: '当暴雨积水沿街面与车库坡道奔涌而来，2 名值班人员 20 秒连续铺展 10 米防线、40 秒完成端封锚定；单人亦可于 3 分钟内独立守护住宅或临街商铺门槛。',
    },
    ctaPrimary: {
      en: 'Launch 3D R12 Simulation',
      zh: '体验实时 3D 防洪演示',
    },
    ctaSecondary: {
      en: 'Inspect FEA Mechanics',
      zh: '查看 R04–R12 力学分析',
    },
    liveAlertCard: {
      header: {
        en: 'IMPENDING SURGE TELEMETRY',
        zh: '暴雨漫水临境监测',
      },
      status: {
        en: 'BREACH RISK: CRITICAL',
        zh: '入口倒灌风险：高危',
      },
      lines: [
        {
          label: { en: 'Climate Driver', zh: '气候推手' },
          value: { en: 'Approaching Super El Niño', zh: '超强厄尔尼诺周期逼近' },
        },
        {
          label: { en: 'Ingress Window', zh: '黄金封堵窗口' },
          value: { en: '< 15–30 min Flash Flood', zh: '< 15–30 分钟短时强降雨' },
        },
        {
          label: { en: 'Floodloom Response', zh: 'Floodloom 响应' },
          value: { en: '20s Unroll + 40s End-Seal', zh: '20s 铺展 + 40s 端封锚定' },
        },
        {
          label: { en: 'Structural Proof', zh: '结构力学验证' },
          value: { en: '-82.3% FEA Peak Stress (R12)', zh: 'R12 隔片峰值应力降 82.3%' },
        },
      ],
    },
    metrics: [
      {
        id: 'speed',
        value: { en: '60s / 10m', zh: '60s / 10m' },
        label: {
          en: 'Rapid Barrier Deployment',
          zh: '十米防线极速布防',
        },
        detail: {
          en: '20s continuous unroll + 40s end-seal anchoring (2 staff) · < 3 min single-person doorway seal',
          zh: '20s 连续铺展 + 40s 端封锚定（双人值守）· 单人住宅/商铺门槛 < 3 min',
        },
        statusType: 'target',
        statusLabel: { en: 'Design Target', zh: '设计目标' },
      },
      {
        id: 'fea',
        value: { en: '-82.3% Stress', zh: '应力降 82.3%' },
        label: {
          en: 'R04 → R12 FEA Optimization',
          zh: 'R04 → R12 有限元力学迭代',
        },
        detail: {
          en: 'Diaphragm peak vertical stress ratio cut from 8.43 to 1.493; lower weld end E reduced 90.7%',
          zh: '隔片竖向峰值应力比从 8.43 降至 1.493，下焊缝端点 E 应力集中骤降 90.7%',
        },
        statusType: 'verified',
        statusLabel: { en: 'FEA Verified', zh: '有限元实证' },
      },
      {
        id: 'reuse',
        value: { en: '100+ Cycles', zh: '100+ 次复用' },
        label: {
          en: '2.5 kg/m & Modular Renewal',
          zh: '2.5 kg/m 轻量与模块化替换',
        },
        detail: {
          en: '0.5 m / 4h static head (≤ 0.5 L/min·m) · Replaceable ground-wear skirt & end-seals',
          zh: '0.5 m / 4h 静水压保持 (≤ 0.5 L/min·m) · 底部磨损层与端封胶条可独立替换',
        },
        statusType: 'target',
        statusLabel: { en: 'Design Target', zh: '设计目标' },
      },
    ] as MetricItem[],
  },

  // 4. Section 02 — Project Background (Super El Niño) & Problem Urgency
  problem: {
    indexLabel: {
      en: '02 — CLIMATE BACKGROUND & URBAN URGENCY',
      zh: '02 — 项目背景（超强厄尔尼诺）与防洪痛点',
    },
    // NEW: Project Background — Approaching Super El Niño
    elNino: {
      eyebrow: {
        en: 'PROJECT BACKGROUND · APPROACHING SUPER EL NIÑO CYCLE',
        zh: '项目背景 · 即将来袭的最强厄尔尼诺气候危机',
      },
      headline: {
        en: 'An intensifying El Niño is loading the atmosphere for unprecedented urban deluges.',
        zh: '新一轮超强厄尔尼诺正在太平洋蓄势，极端城市暴雨内涝已迫在眉睫。',
      },
      narrative: {
        en: 'Equatorial Pacific warming and shifting subtropical high-pressure systems during strong El Niño phases supercharge atmospheric water-vapor transport. Historically, peak El Niño and post-El Niño summers (1997–98, 2015–16, 2023–24) have triggered record-shattering monsoon cloudbursts, stalled rainbands, and sudden urban inundation across East Asia and global coastal basins. Municipal drainage upgrades take decades—yet the next extreme flood wave is already forming.',
        zh: '赤道中东太平洋海温异常偏暖叠加西太平洋副热带高压剧烈摆动，将在强厄尔尼诺周期内大幅放大水汽输送与极端对流降水。历史气象记录（1997–98、2015–16、2023–24 强厄尔尼诺及其次年汛期）反复印证：强厄尔尼诺往往直接引爆破纪录的短时特大暴雨、持续梅雨洪峰与城市内涝。市政排水管网扩容动辄十年以上，而下一轮最强暴雨季已在路上——城市建筑的“最后一米入口”急需零土建、分钟级响应的防洪装备。',
      },
      signals: [
        {
          code: 'SIGNAL 01',
          metric: { en: '+7% / +1°C', zh: '每升温 1°C +7%' },
          title: { en: 'Clausius–Clapeyron Moisture Surge', zh: '大气持水能力指数级攀升' },
          detail: {
            en: 'Warmer El Niño ocean surfaces inject ~7% more moisture per °C into convective storm cells, intensifying hourly cloudburst peaks.',
            zh: '异常偏暖的太平洋海面使强对流云团水汽含量骤增，直接推高城市 1 小时极端降水峰值。',
          },
        },
        {
          code: 'SIGNAL 02',
          metric: { en: '43 Events / 2025', zh: '2025 年 43 次区域暴雨' },
          title: { en: 'Accelerating Extreme Rain Frequency', zh: '区域性极端强降雨高频常态化' },
          detail: {
            en: 'Even ahead of the next super El Niño peak, China recorded 43 regional heavy rainfall events in 2025 alone (China MEM).',
            zh: '即便在下一轮超强峰值到来前，2025 年中国已录得 43 次区域暴雨过程，地下车库与低洼临街商铺首当其冲。',
          },
        },
        {
          code: 'SIGNAL 03',
          metric: { en: 'Last-Meter Gap', zh: '最后一米布防真空' },
          title: { en: 'Drainage Overload Before Crews Arrive', zh: '管网超载与抢险到场的致命时间差' },
          detail: {
            en: 'When cloudburst intensity exceeds municipal sewer capacity, floodwater hits garage ramps and shops long before sandbag crews can mobilize.',
            zh: '当短历时强降雨瞬间击穿管网排涝上限，积水在十余分钟内漫过门槛，远快于传统沙袋调集速度。',
          },
        },
      ],
      sourceNote: {
        en: 'Climate context synthesized from WMO Global Climate Updates, NOAA ENSO Diagnostics & China Meteorological Administration (CMA) seasonal flood assessments.',
        zh: '气候背景综合自世界气象组织 (WMO) 全球气候公报、NOAA ENSO 厄尔尼诺监测及中国气象局汛期极端降水评估。',
      },
    },
    title: {
      en: 'When floodwater surges, legacy defenses fail on time, labor, and footprint.',
      zh: '当洪水奔涌而至，传统防洪手段在时间、人力与空间上全面失守。',
    },
    lead: {
      en: 'Underground garages, commercial storefronts, logistics parks, and low-lying homes face flash-flood ingress within minutes—yet legacy options still rely on mass hauling, bulky aprons, or permanent civil construction.',
      zh: '地下车库、临街商铺、工业园区与低洼住宅往往在预警后十余分钟内面临雨水倒灌，但现有方案仍困于人海搬运、超大前裙占地或破坏性土建施工。',
    },
    part1Title: {
      en: 'PART I · AUTHORITATIVE DISASTER & ENGINEERING BENCHMARKS',
      zh: '第一部分 · 第三方权威灾损与工程基准数据',
    },
    stats: [
      {
        id: 'mem-loss',
        figure: {
          en: '~$23B USD',
          zh: '1,665.76 亿元',
        },
        subFigure: {
          en: 'RMB 166.58 Billion · 43 Regional Heavy Rainfall Events (2025)',
          zh: '约 $23B USD · 2025 年全国 43 次区域暴雨过程直接经济损失',
        },
        description: {
          en: 'Direct economic losses from floods and geological hazards in China alone during 2025, heavily concentrated around urban underground infrastructure, parking, and ground-level facilities.',
          zh: '仅 2025 年我国洪涝与地质灾害造成的直接经济损失，地下车库、设备机房与首层商业设施进水停摆是核心受灾场景。',
        },
        source: {
          en: 'Source: Ministry of Emergency Management of China (China MEM), 2025 National Natural Disaster Report',
          zh: '数据来源：中华人民共和国应急管理部《2025 年全国自然灾害情况》官方通报',
        },
      },
      {
        id: 'usace-sandbags',
        figure: {
          en: '~197 Bags',
          zh: '~197 袋沙袋',
        },
        subFigure: {
          en: 'Required per 10 m × 0.3 m Entrance (~3.0+ Metric Tons Wet Mass)',
          zh: '单条 10m × 0.3m 入口防线所需沙袋量（湿重逾 3 吨）',
        },
        description: {
          en: 'Standard pyramidal stacking required just to achieve 0.305 m protection height across a 10-meter entrance—impossible for small duty crews to fill and haul during sudden storm alerts.',
          zh: '按工程标准堆筑仅 0.305 米高、10 米宽的入口防线即需约 197 袋沙袋，常规 1–2 人物业值班岗根本无法在暴雨来水前完成填装搬运。',
        },
        source: {
          en: 'Source: U.S. Army Corps of Engineers (USACE) Flood Fight Engineering Manual, Sec. 2, p. 25',
          zh: '数据来源：美国陆军工程兵团 (USACE) 防洪工程手册 Section 2, 第 25 页换算基准',
        },
      },
      {
        id: 'global-window',
        figure: {
          en: '< 15–30 min',
          zh: '< 15–30 分钟',
        },
        subFigure: {
          en: 'Urban Flash-Flood Warning-to-Threshold Ingress Window',
          zh: '城市极端强降雨从积水预警到低洼门槛漫入的应急窗口',
        },
        description: {
          en: 'Intensifying El Niño convective rainstorms compress facility response windows globally, turning deployment speed per operator into the decisive variable between zero damage and total inundation.',
          zh: '强厄尔尼诺放大短历时强降水，留给社区与物业团队的现场封堵窗口被极度压缩，“单岗分钟级响应”成为防灾成败关键。',
        },
        source: {
          en: 'Source: WMO State of Global Water Resources & UNDRR / EM-DAT Urban Flood Risk Synthesis',
          zh: '数据来源：世界气象组织 (WMO) 与联合国减灾办 (UNDRR / EM-DAT) 城市洪涝灾害评估',
        },
      },
    ],
    part2Title: {
      en: 'PART II · THREE STRUCTURAL FAILURES OF LEGACY BARRIERS',
      zh: '第二部分 · 传统防洪方案的三大结构性痛点',
    },
    legacyPainPoints: [
      {
        index: '01',
        title: {
          en: 'Prohibitive Deployment Latency',
          zh: '部署极其缓慢，错失拦水黄金期',
        },
        metricHighlight: {
          en: '45–90+ min for 10 m sandbag wall',
          zh: '10 米沙袋墙需 45–90 分钟以上',
        },
        description: {
          en: 'Filling, hauling, and interlocking ~197 sandbags—or fetching and bolting dozens of rigid panels—routinely takes longer than the storm warning window itself.',
          zh: '填装并码放近 200 袋沙袋，或往返搬运并逐块锁紧金属挡水板，往往尚未合龙积水便已涌入车库与室内。',
        },
      },
      {
        index: '02',
        title: {
          en: 'Heavy Manpower & Footprint Constraints',
          zh: '耗费大量人力，且受限于场地前裙与土建条件',
        },
        metricHighlight: {
          en: '6.78 kg/m rigid boxes · 2.0 m apron depth',
          zh: '刚性模块 ~6.78 kg/m · 传统水驱坝需 2 米前裙空间',
        },
        description: {
          en: 'Rigid L-shaped barriers (e.g., NOAQ BW52 at ~6.78 kg/m) demand multi-trip piecewise assembly, conventional water-inflated dams (e.g., Water Gate) need ~2 m forward ground depth for 0.5 m protection, and fixed gates require permanent masonry retrofits.',
          zh: '刚性挡板（如 NOAQ BW52 约 6.78 kg/m）需逐件搬运拼接且占库房；传统柔性水驱坝（如 Water Gate 0.5m 防护）需约 2 米长的前置铺地空间；固定防洪闸则需破坏墙体进行定制施工。',
        },
      },
      {
        index: '03',
        title: {
          en: 'Bulky Year-Round Storage & Contaminated Waste',
          zh: '平时仓储占地巨大，灾后废弃物污染严重',
        },
        metricHighlight: {
          en: 'Single-use sewage-soaked sandbag disposal',
          zh: '吸满污水的废弃沙袋沦为一次性污染固废',
        },
        description: {
          en: 'Sandbags rot during off-season storage and absorb oil and urban sewage during floods, creating tons of non-recyclable hazardous waste after every storm event.',
          zh: '沙袋闲置期极易霉变破损，过水后吸附市政污水与油污，每次退水后均产生数以吨计难以清理的污染固废。',
        },
      },
    ],
    part3Label: {
      en: 'PART III · THE IDEAL SOLUTION IMPERATIVE',
      zh: '第三部分 · 市场真正渴望的防洪形态',
    },
    idealStatementPrefix: {
      en: 'Frontline operators need a flood barrier that stores compactly by the door, ',
      zh: '城市社区与设施真正需要的，是一套平时就近卷收待命、预警时',
    },
    idealStatementItalic: {
      en: 'unrolls continuously in sixty seconds',
      zh: '单卷 60 秒连续展开即刻止水',
    },
    idealStatementSuffix: {
      en: ' without civil retrofits, and renews cleanly across a hundred storms—this is Floodloom.',
      zh: '、无需土建改造且可百次循环复用的轻量化防线——这正是 Floodloom。',
    },
  },

  // 5. Section 03 — Real Product: Live 3D R12 WebGL Centerpiece, Real 3D CAD Model, 180s Console & Matrix
  product: {
    indexLabel: {
      en: '03 — REAL PRODUCT ARCHITECTURE & 3D DIGITAL TWIN',
      zh: '03 — 真实产品构型、实时 3D 场景与竞争对比',
    },
    title: {
      en: 'Continuous roll-out wedge architecture. Driven by water, restrained by sculpted 4-hole diaphragms.',
      zh: '一体卷收楔形自稳防线：水压驱动抬升，四孔隔片精准承力。',
    },
    subtitle: {
      en: 'Inspect our authentic R12 8-meter storefront interactive WebGL 2 digital twin and actual 3D CAD structural model—engineered from 2 m prototype cross-sections at 250 mm diaphragm pitch.',
      zh: '直接交互体验团队自主构建的 R12 8 米街铺实时 3D WebGL 演示与真实 3D CAD 结构模型（沿用 2 米样机截面与 250 mm 隔片节距）。',
    },
    simulation3d: {
      eyebrow: {
        en: 'LIVE INTERACTIVE 3D WEBGL 2 DIGITAL TWIN · R12 8M STOREFRONT',
        zh: '实时交互式 3D WebGL 2 数字孪生 · R12 8 米街铺防洪演示',
      },
      title: {
        en: 'Watch Floodloom R12 unroll, lift with incoming floodwater, and lock 31 internal diaphragms in real time.',
        zh: '实时观察 Floodloom R12 沿店面展开、随街侧积水自动抬升并张紧内部 31 片四孔隔片。',
      },
      subtitle: {
        en: 'Drag to orbit 360°, scroll to zoom, switch across 6 cameras (including X-Ray baffle mode), scrub the 0–64s sequence, and click the inset cross-section to expand.',
        zh: '支持 360° 拖动旋转、滚轮缩放、切换 6 组视角（含“透视”查看内部 31 片四孔隔片）、拖动时间轴及点击右下角动态剖面图放大。',
      },
      iframeUrl: '/demos/floodloom-r12-8m-storefront.html',
      rigorBadge: {
        en: 'CONCEPTUAL 3D MODEL · NON-MEASURED',
        zh: '概念结构仿真 · 非实测数据',
      },
      activateButton: {
        en: 'Enter Interactive 3D Control',
        zh: '点击进入 3D 自由交互控制',
      },
      releaseButton: {
        en: 'Release 3D Focus (Resume Page Scroll)',
        zh: '退出 3D 聚焦（恢复页面滚动）',
      },
      fullscreenButton: {
        en: 'Open Fullscreen 3D',
        zh: '全屏打开 3D 演示',
      },
      specsBar: [
        { label: { en: 'Simulated Span', zh: '模拟防线长度' }, value: { en: '8.0 m Continuous Roll (R12)', zh: '8.0 米一体卷材 (R12)' } },
        { label: { en: 'Internal Diaphragms', zh: '内部隔片构型' }, value: { en: '31 Sculpted Baffles · 32 Intake Openings (250 mm)', zh: '31 片四孔隔片 · 32 处进水口（250 mm 节距）' } },
        { label: { en: 'Final Frame Setting', zh: '末帧水位设定' }, value: { en: '51.4 cm Water Depth · 50 cm Point A Crest', zh: '街侧水深 51.4 cm · A 点高度 50 cm' } },
      ],
    },
    cadShowcase: {
      eyebrow: {
        en: 'AUTHENTIC 3D CAD STRUCTURAL ASSEMBLY · R12 GEOMETRY',
        zh: '真实 3D CAD 内部结构装配模型 · R12 定型构型',
      },
      title: {
        en: 'Inside Floodloom: Outer Membrane, Buoyant Crest Float & Sculpted One-Piece Diaphragms.',
        zh: '拆解真实结构：迎水主膜、前缘浮条与一体加强四孔柔性隔片。',
      },
      image: '/images/cad-diaphragm-model.png',
      parts: [
        {
          id: 'float',
          code: 'PART 01',
          name: { en: 'Leading-Edge Buoyant Crest Float (~6.4 cm Ø)', zh: '前缘圆柱浮条（外径约 6.4 cm）' },
          tag: { en: 'Water-Activated Automatic Lift', zh: '遇水浮力自动抬升上沿' },
          desc: {
            en: 'Mounted along the upstream intake lip (Point A), the slender cylindrical buoyant float rises immediately as floodwater enters beneath the roof membrane—raising the barrier crest to 50 cm without pumps or electricity.',
            zh: '固定于迎水主膜前缘连接点 A，来水进入膜下开口后立即借助浮力带动上沿自动升起至 50 cm 高度，全程无需充气泵或外部电力。',
          },
        },
        {
          id: 'diaphragm',
          code: 'PART 02',
          name: { en: '31 Four-Hole Elliptical Internal Diaphragms', zh: '31 片四椭圆孔内部柔性隔片（250 mm 节距）' },
          tag: { en: 'Lateral Water Flow + Vertical Load Restraint', zh: '横向四孔连通均衡水压 + 竖向拉紧约束' },
          desc: {
            en: 'Spaced at 250 mm pitch along the 8 m roll, each sculpted internal diaphragm connects the upper membrane to the ground apron. Four elliptical cutouts (H1–H4) allow lateral water equalization while transitioning from slack to taut under water lift.',
            zh: '沿 8 米防线按 250 mm 节距排布，上下分别焊接连接主膜与底裙。四处椭圆开孔 (H1–H4) 既保留水流横向均压通道，又在水位升高时由松弛转为张紧，精准锁定 50 cm 截面对角姿态。',
          },
        },
        {
          id: 'reinforcement',
          code: 'PART 03',
          name: { en: 'One-Piece Wavy Reinforcement & Lower Weld Relief', zh: '一体连续波浪加强层与下焊缝应力释放构型' },
          tag: { en: 'R08–R12 FEA Breakthrough (-82.3% Peak Stress)', zh: 'R08–R12 力学优化核心（峰值应力降 82.3%）' },
          desc: {
            en: 'Replacing seven discrete patches (R07) with a continuous one-piece contoured reinforcement layer around all four elliptical holes and lower weld end E eliminated localized tear hotspots across 100+ roll-up cycles.',
            zh: '将 R07 的七块独立补丁升级为环绕四孔与焊缝端 E 的一体连续波浪形加强贴片，结合 R10–R12 开孔及下焊缝末端优化，彻底消除局部撕裂应力集中。',
          },
        },
        {
          id: 'membrane',
          code: 'PART 04',
          name: { en: 'Continuous Outer Membrane, Ground Apron & Replaceable Wear Base', zh: '一体防水主膜、水压底裙与可替换底部耐磨层' },
          tag: { en: 'Hydrostatic Ground Pinning + Modular Renewal', zh: '洪水自重压紧底裙 + 易损件独立更换' },
          desc: {
            en: 'Floodwater fills the internal wedge chamber and presses directly downward on the bottom ground apron, converting water weight into ground friction and micro-sealing. Sacrificial bottom wear strips & end-seals replace modularly like water filters.',
            zh: '来水涌入楔形腔体后直接向下压紧底裙，将洪水自身重力转化为贴地密封力与抗滑摩擦力；底部高频接触磨损层与端封胶条采用类滤芯式可拆卸替换设计。',
          },
        },
      ],
    },
    simulator: {
      eyebrow: {
        en: 'RECESSED COMMAND CONSOLE · 180-SECOND FLASH-FLOOD COUNTDOWN',
        zh: '交互式应急推演台 · 180 秒暴雨预警布防对比（10 米入口基准）',
      },
      title: {
        en: '3-Minute Storm Countdown: Floodloom vs. 197 Sandbags',
        zh: '黄金 3 分钟倒计时：Floodloom 对比 197 袋传统沙袋',
      },
      note: {
        en: 'Select storm checkpoints or launch real-time countdown to contrast entrance sealing speed against rising water.',
        zh: '切换预警时间节点或点击“运行推演”，直观对比 10 米宽入口在积水漫来前的封堵完成度。',
      },
      checkpoints: [
        {
          seconds: 20,
          waterCm: 14,
          label: { en: '00:20 — Continuous Unroll Complete', zh: '00:20 — 10 米主防线连续铺开' },
          floodloomPct: 55,
          sandbagPct: 2,
          floodloomStatus: {
            en: '10 m continuous roll unrolled flat across threshold; intake apron aligned toward oncoming runoff.',
            zh: '10 米整卷防洪毯已沿入口全线平铺展开，迎水开口与底裙就位。',
          },
          sandbagStatus: {
            en: '4–6 crew unlocking storage & staging empty bags (~4 / 197 bags placed).',
            zh: '4–6 人刚搬出空袋与沙料，仅码放约 4 / 197 袋。',
          },
        },
        {
          seconds: 60,
          waterCm: 32,
          label: { en: '01:00 — Full 10 m End-Seal Locked (Target)', zh: '01:00 — 10 米防线端封合龙（设计目标）' },
          floodloomPct: 100,
          sandbagPct: 5,
          floodloomStatus: {
            en: '100% READY (20s unroll + 40s end-seal anchoring). Buoyant float & 4-hole diaphragms auto-rise as water hits.',
            zh: '100% 部署完毕（20s 连续铺展 + 40s 端封锚定），浮条与四孔隔片随来水自动抬升锁定。',
          },
          sandbagStatus: {
            en: 'First wheelbarrow reaches doorway (~10 / 197 bags; 95% of entrance completely open to rising water).',
            zh: '首车沙袋刚推到门口（仅约 10 / 197 袋，95% 门幅仍完全暴露于涨水风险中）。',
          },
        },
        {
          seconds: 180,
          waterCm: 50,
          label: { en: '03:00 — Surge Peak (50 cm) · Solo Doorway Sealed', zh: '03:00 — 洪峰抵近 (50 cm) · 单人住宅亦已封堵' },
          floodloomPct: 100,
          sandbagPct: 12,
          floodloomStatus: {
            en: '10 m ramp crew safely indoors; even a solo resident (< 3 min) has sealed a home or storefront threshold.',
            zh: '10 米车库值班员已安全撤离；即便单人住宅/商铺门槛（< 3 min）也已完成全部密封。',
          },
          sandbagStatus: {
            en: 'Only ~23 / 197 bags stacked (< 12%). Surge breaches the unfinished gap and floods basement/interior.',
            zh: '仅堆筑约 23 / 197 袋（不足 12%），洪峰从敞口涌入地下室与室内。',
          },
        },
      ],
    },
    matrix: {
      eyebrow: {
        en: 'COMPETITIVE ADVANTAGE MATRIX (NON-CONFIDENTIAL OPERATIONAL DIMENSIONS)',
        zh: '竞争优势对比矩阵（聚焦实战部署、场地适应性与可持续性）',
      },
      columns: {
        dimension: { en: 'Evaluation Dimension', zh: '核心评估维度' },
        floodloom: { en: 'Floodloom Textile Barrier', zh: 'Floodloom 整卷防洪毯' },
        sandbags: { en: 'Traditional Sandbags', zh: '传统防汛沙袋' },
        fixedOrRigid: { en: 'Rigid Boxes / Fixed Flood Gates', zh: '刚性拼装板 / 固定防洪闸' },
      },
      rows: [
        {
          dimension: { en: 'Deployment Speed (10 m Span)', zh: '10 米宽入口部署耗时' },
          floodloom: {
            en: '60s target (20s unroll + 40s end-seal) · < 3 min solo doorway',
            zh: '60 秒设计目标（20s 铺展 + 40s 端封）· 单人门槛 < 3 min',
          },
          sandbags: {
            en: '45 – 90+ min (~197 bags for 10m × 0.3m per USACE)',
            zh: '45 – 90 分钟以上（按 USACE 10m × 0.3m 需约 197 袋）',
          },
          fixedOrRigid: {
            en: '15 – 35 min piecewise hauling & multi-joint locking',
            zh: '15 – 35 分钟逐块往返搬运与多接缝锁紧',
          },
        },
        {
          dimension: { en: 'Required Manpower', zh: '所需现场人力' },
          floodloom: {
            en: '1 – 2 existing duty staff (no emergency labor call-up)',
            zh: '1 – 2 名现有值班员（无需临时召集抢险队伍）',
          },
          sandbags: {
            en: '4 – 8+ people continuous filling, hauling & stacking',
            zh: '4 – 8 人以上高强度填装、搬运与堆码',
          },
          fixedOrRigid: {
            en: '2 – 4 trained staff handling rigid panels / heavy beams',
            zh: '2 – 4 名专职人员搬运刚性模块与横梁立柱',
          },
        },
        {
          dimension: { en: 'Storage Portability & Mass', zh: '收纳便携性与单位重量' },
          floodloom: {
            en: '2.5 kg/m compact cylindrical roll stored right at doorway',
            zh: '2.5 kg/m 紧凑圆柱卷袋，直接就近立放于入口角落',
          },
          sandbags: {
            en: '3,000+ kg palletized sand & bags occupying dry warehouse',
            zh: '逾 3 吨沙料与袋体，占用大量干燥库房面积',
          },
          fixedOrRigid: {
            en: '~6.78 kg/m bulky nested rigid units or permanent side frames',
            zh: '约 6.78 kg/m 大体积刚性堆叠件，或永久占用门框净宽',
          },
        },
        {
          dimension: { en: 'Site & Civil Compatibility', zh: '场地空间与土建要求' },
          floodloom: {
            en: 'Compact ground apron; no permanent ground trench excavation',
            zh: '紧凑受压底裙，免开挖地面滑槽，多卷可连接延长',
          },
          sandbags: {
            en: 'High seepage between burlap gaps on uneven pavement',
            zh: '袋间缝隙漏水率高，需多排金字塔式宽基底堆叠',
          },
          fixedOrRigid: {
            en: 'Fixed gates need masonry retrofit; conventional flexible dams need ~2m apron',
            zh: '固定闸需定制土建改造；传统水驱软坝 0.5m 防护需约 2m 前裙',
          },
        },
        {
          dimension: { en: 'Environmental Sustainability', zh: '环境友好与可持续性' },
          floodloom: {
            en: '100+ reuse cycles (Design Target); zero post-flood solid waste',
            zh: '100+ 次循环卷收复用（设计目标），退水零固废污染',
          },
          sandbags: {
            en: 'Single-use; sewage-soaked bags become hazardous landfill waste',
            zh: '一次性消耗，吸附油污污水后沦为难处理污染固废',
          },
          fixedOrRigid: {
            en: 'Reusable rigid plastics/aluminum, high embodied material mass',
            zh: '可重复使用，但大体积金属/硬塑整体报废更换资源消耗高',
          },
        },
        {
          dimension: { en: 'Maintenance & Consumable Renewal', zh: '维护与易损耗材替换' },
          floodloom: {
            en: 'Filter-style modular replacement of bottom wear skirt & end-seals only',
            zh: '类净水器滤芯设计：仅单独更换底部磨损密封条与端封件',
          },
          sandbags: {
            en: '100% total replacement & messy cleanup after every flood',
            zh: '每次过水后需全量清运报废并重新采购填装',
          },
          fixedOrRigid: {
            en: 'Damaged rigid shells or warped frame gaskets require unit replacement',
            zh: '刚性壳体磕碰开裂或框体变形需整件返厂更换',
          },
        },
      ],
    },
  },

  // 6. Section 04 — First-Principles Innovation (Interactive 3-Stage Mechanics Theater)
  innovation: {
    indexLabel: {
      en: '04 — FIRST-PRINCIPLES INNOVATION',
      zh: '04 — 第一性原理与核心结构创新',
    },
    title: {
      en: 'Turn the flood’s own weight into sealing force—not brute human mass.',
      zh: '借洪水自身重力锁死地面，彻底告别人力硬抗。',
    },
    thesis: {
      en: 'Instead of fighting water horizontally with tons of hauled sand, Floodloom opens its intake lip to oncoming water: buoyancy raises the upper crest to 50 cm while internal water fills the wedge chamber, pressing the bottom apron tightly onto pavement as 31 four-hole diaphragms lock the geometry.',
      zh: '不再靠人海搬运吨级沙袋硬抗水平水推力。Floodloom 迎水开口主动纳水：浮条随水位自动抬升至 50 cm，进入腔体的洪水自身重量将底裙死死压贴地面，内部 31 片四孔隔片受拉张紧锁定结构几何形态。',
    },
    steps: [
      {
        step: 'STEP 01',
        timing: { en: '00s – 20s', zh: '00 秒 – 20 秒' },
        title: {
          en: 'Continuous Pre-Assembled Roll-Out',
          zh: '单卷主防线连续滚开，消除中间拼接缝',
        },
        mechanism: {
          en: 'Stored coiled beside the threshold, the single 8 m or 10 m roll unrolls flat along the entrance line in 20 seconds—eliminating dozens of leak-prone field joints along the main span.',
          zh: '平时就近卷收于入口旁，预警时沿防线在 20 秒内一气呵成平铺滚开，彻底消除传统拼装挡板在主防线上的数十处漏水接缝与逐块对位耗时。',
        },
        keyMetric: {
          en: '20s Unroll / 10 m Main Span',
          zh: '20 秒铺开 10 米连续主防线',
        },
      },
      {
        step: 'STEP 02',
        timing: { en: '20s – 60s & Incoming Surge', zh: '20 秒 – 60 秒及洪水自激成坝' },
        title: {
          en: 'End-Seal Anchoring, Buoyant Lift & 4-Hole Diaphragm Tensioning',
          zh: '40 秒端封压紧 + 浮条抬升与四孔隔片张紧自稳',
        },
        mechanism: {
          en: 'Operators lock both compression end-seals in 40s. When floodwater enters the upstream intake openings, the ~6.4 cm buoyant float lifts Point A to 50 cm, hydrostatic weight pins the ground apron, and the 31 sculpted 4-hole diaphragms tension uniformly across the full span.',
          zh: '40 秒内锁紧两端受力压紧式端封接口。积水涌入迎水口后，约 6.4 cm 浮条带动前缘 A 点自动抬升至 50 cm，水重垂直压紧底裙防滑止渗，内部 31 片四孔优化隔片由松弛转为均匀张紧承力。',
        },
        keyMetric: {
          en: '0.5 m Static Head · 4h Hold (≤ 0.5 L/min·m Target)',
          zh: '0.5m 静水压保持 4h（≤ 0.5 L/min·m 设计目标）',
        },
      },
      {
        step: 'STEP 03',
        timing: { en: 'Post-Storm Turnaround', zh: '退水卷收与跨汛期循环维护' },
        title: {
          en: 'Drain, Re-Coil & Filter-Style Modular Wear Renewal',
          zh: '快速卷收复位 + 类滤芯式易损密封件独立替换',
        },
        mechanism: {
          en: 'Once floodwater recedes, Floodloom drains flat, wipes clean, and coils back into its storage bag. Sacrificial bottom wear strips and compression end gaskets detach and swap independently—preserving the structural textile body across 100+ deployments.',
          zh: '退水后放平冲洗拭干即可重新卷收待命。针对长期与粗糙地面摩擦的底部止水磨损条及端部密封胶垫，采用模块化可拆卸设计——磨损后像更换净水器滤芯一样单独替换，主体寿命延长至百次以上。',
        },
        keyMetric: {
          en: '100+ Reuse Cycles (Design Target) · Modular Wear Parts',
          zh: '100+ 次卷收复用（设计目标）· 局部耗材按需替换',
        },
      },
    ],
    modularSpotlight: {
      eyebrow: {
        en: 'SUSTAINABLE HARDWARE ARCHITECTURE & IP PROTECTION',
        zh: '可持续硬件架构与知识产权保护',
      },
      modularTitle: {
        en: 'Modular Replaceable Wear & Seal Core',
        zh: '主体长效耐用 + 密封磨损件模块化替换',
      },
      modularBody: {
        en: 'Rough concrete and asphalt inevitably abrade ground-contact surfaces over repeated storms. Instead of discarding a full 10-meter barrier, Floodloom isolates ground friction and abutment compression into replaceable sacrificial seal strips and end gaskets—maximizing lifecycle reliability while minimizing waste.',
        zh: '粗糙混凝土与沥青路面在多次布防中不可避免会磨损接地部位。Floodloom 将高频受磨的底裙止水接触层与端部压缩密封件独立为标准化可替换模块，避免因局部磨损报废整条主防线，兼具长期工程可靠性与环保减废价值。',
      },
      ipTitle: {
        en: 'Patent Pending · Sculpted Diaphragm & Compression End-Seal Design',
        zh: 'Patent Pending · 一体加强四孔隔片与受拉压紧端封构型',
      },
      ipBody: {
        en: 'Protectable intellectual property centers on our R12 contoured one-piece 4-hole diaphragm reinforcement, tension-maintained compression end-seal joint, and quick-swap wear-layer interface. Specific manufacturing tolerances, coating chemistry, and weld process sequences remain confidential.',
        zh: '核心知识产权围绕 R12 一体连续波浪加强四孔隔片构型、受拉保压端部密封接口及快拆地面磨损层构建保护壁垒。具体加工公差、疏水复合配方及热合止水工艺参数作为核心机密不予公开披露。',
      },
    },
  },

  // 7. Section 05 — Structural Mechanics & FEA Optimization Lab (Real R04 -> R12 Data!)
  technology: {
    indexLabel: {
      en: '05 — STRUCTURAL MECHANICS & FEA OPTIMIZATION LAB',
      zh: '05 — 真实有限元 (FEA) 隔片力学分析与迭代验证',
    },
    title: {
      en: 'Eight structural revisions (R04 → R12). Peak diaphragm stress cut by 82.3%.',
      zh: '历经 R04 至 R12 八轮有限元力学迭代，隔片峰值应力骤降 82.3%。',
    },
    subtitle: {
      en: 'Every opening shape, reinforcement patch, and lower weld termination inside Floodloom was systematically engineered through 2D plane-stress finite element analysis (mesh refined from 4.0 mm down to 2.2 mm).',
      zh: 'Floodloom 内部每一处开孔形状、加强贴片路径与下焊缝末端，均经过严格的二维平面应力有限元分析（网格精度由 4.0 mm 逐步加密至 2.2 mm，10 mm 半径面积加权平均）定量迭代优化。',
    },
    feaSummaryKpis: [
      {
        label: { en: 'Vertical Tension Peak Ratio', zh: '均匀竖向受拉峰值应力比' },
        before: '8.43',
        after: '1.493',
        delta: '-82.3%',
        note: { en: 'R04 (3 slots) → R12 (4 elliptical + one-piece rib)', zh: 'R04 (三孔) → R12 (四椭圆孔 + 一体加强层)' },
      },
      {
        label: { en: '25% Upstream Pull Peak Ratio', zh: '斜拉工况（+25% 上游拉力）峰值' },
        before: '12.47',
        after: '2.425',
        delta: '-80.6%',
        note: { en: 'Combined vertical + lateral flood drag loading', zh: '叠加 25% 迎水侧水平拖曳力复合工况' },
      },
      {
        label: { en: 'Lower Weld End E Stress Ratio', zh: '下焊缝末端 E 应力集中系数' },
        before: '8.43',
        after: '0.78',
        delta: '-90.7%',
        note: { en: 'Eliminated weld-tip tearing failure mode (< 1.0 nominal)', zh: '彻底消除下焊缝末端起裂风险（降至名义应力以下）' },
      },
    ],
    // Exact convergence curve data points from the 6 real FEA sheets (R04 -> R12)
    feaCurvePoints: [
      { rev: 'R04', vertical: 8.43, pull: 12.47, stageIdx: 0 },
      { rev: 'R05', vertical: 2.62, pull: 4.39, stageIdx: 0 },
      { rev: 'R06', vertical: 2.16, pull: 3.53, stageIdx: 1 },
      { rev: 'R07', vertical: 1.99, pull: 3.31, stageIdx: 2 },
      { rev: 'R08', vertical: 1.75, pull: 2.91, stageIdx: 3 },
      { rev: 'R09', vertical: 1.70, pull: 2.82, stageIdx: 4 },
      { rev: 'R10', vertical: 1.66, pull: 2.69, stageIdx: 4 },
      { rev: 'R11', vertical: 1.622, pull: 2.605, stageIdx: 5 },
      { rev: 'R12', vertical: 1.493, pull: 2.425, stageIdx: 5 },
    ],
    feaRevisions: [
      {
        id: 'r04-r05',
        code: 'STAGE 01',
        fromRev: 'R04',
        toRev: 'R05',
        image: '/images/fea-01-r04-r05.png',
        meshSize: '4.0 mm nominal mesh',
        title: {
          en: 'R04 → R05 · 3 Openings to 4 Openings + Rear Reinforcement',
          zh: 'R04 → R05 · 三孔升级四孔并增设后缘加强贴片',
        },
        verticalChange: '8.43 → 2.62 (-68.9%)',
        pullChange: '12.47 → 4.39 (-64.8%)',
        weldEndChange: 'E: 8.43 → 2.41 (-71.4%)',
        insight: {
          en: 'In original 3-opening R04, stress concentrated dangerously at lower weld end E (8.43 vertical / 12.47 inclined). Rebalancing load paths into 4 openings with rear-corner patch reinforcement slashed peak stress by ~70% in one step.',
          zh: '初代三孔构型 R04 在下焊缝末端 E 出现极高应力集中（竖向 8.43 / 斜拉 12.47）。改为四孔均载布局并在下游角部引入补强后，峰值应力一步暴降约 70%。',
        },
      },
      {
        id: 'r05-r06',
        code: 'STAGE 02',
        fromRev: 'R05',
        toRev: 'R06',
        image: '/images/fea-02-r05-r06.png',
        meshSize: '4.0 mm nominal mesh',
        title: {
          en: 'R05 → R06 · Revised Diaphragm Ligament Proportions',
          zh: 'R05 → R06 · 隔片韧带宽度与开孔间距重构',
        },
        verticalChange: '2.62 → 2.16 (-17.6%)',
        pullChange: '4.39 → 3.53 (-19.6%)',
        weldEndChange: 'E: 2.41 → 1.75 (-27.4%)',
        insight: {
          en: 'Tuning diaphragm bridge proportions and boundary patch geometry equalized tension across H2, H3, and H4 ligaments (2.14 / 2.16 / 2.12), pulling downstream pull peak down from 4.39 to 3.53.',
          zh: '重新分配四孔间承力韧带宽度并优化边缘补强轮廓，使 H2/H3/H4 竖向应力高度均衡（2.14 / 2.16 / 2.12），斜拉工况峰值从 4.39 降至 3.53。',
        },
      },
      {
        id: 'r06-r07',
        code: 'STAGE 03',
        fromRev: 'R06',
        toRev: 'R07',
        image: '/images/fea-03-r06-r07.png',
        meshSize: '4.0 mm nominal mesh',
        title: {
          en: 'R06 → R07 · Straight Slots to Smooth Elliptical Openings',
          zh: 'R06 → R07 · 跑道槽孔升级为流畅椭圆开孔',
        },
        verticalChange: '2.16 → 1.99 (-7.9%)',
        pullChange: '3.53 → 3.31 (-6.2%)',
        weldEndChange: 'E: 1.75 → 1.67 (-4.6%)',
        insight: {
          en: 'Replacing straight-sided stadium slots with continuous-curvature elliptical openings eliminated corner curvature discontinuities, breaking below the 2.0 vertical stress-ratio threshold (1.99).',
          zh: '以连续曲率的椭圆开孔替代直边跑道孔，消除圆角过渡处的曲率突变，竖向峰值应力比首次突破 2.0 关口（降至 1.99）。',
        },
      },
      {
        id: 'r07-r08',
        code: 'STAGE 04',
        fromRev: 'R07',
        toRev: 'R08',
        image: '/images/fea-04-r07-r08.png',
        meshSize: '4.0 mm nominal mesh',
        title: {
          en: 'R07 → R08 · Seven Separate Patches to One-Piece Reinforcement',
          zh: 'R07 → R08 · 七片分散补丁升级为一体连续波浪加强层',
        },
        verticalChange: '1.99 → 1.75 (-12.1%)',
        pullChange: '3.31 → 2.91 (-12.1%)',
        weldEndChange: 'E: 1.67 → 1.17 (-29.9%)',
        insight: {
          en: 'Unifying seven separate reinforcement patches into a single continuous wavy reinforcement layer eliminated inter-patch step transitions, cutting vertical peak to 1.75 and slashing weld-end E stress nearly 30%.',
          zh: '将七块独立加强贴片合并为一体连续波浪轮廓加强层，彻底消除贴片交界处的刚度阶跃，斜拉峰值首次跌破 3.0（降至 2.91），焊缝端 E 应力再降近 30%。',
        },
      },
      {
        id: 'r09-r10',
        code: 'STAGE 05',
        fromRev: 'R09',
        toRev: 'R10',
        image: '/images/fea-05-r09-r10.png',
        meshSize: '2.8 mm refined mesh',
        title: {
          en: 'R09 → R10 · Fold-Back Relief & Finer 2.8 mm Mesh Check',
          zh: 'R09 → R10 · 折边释放优化与 2.8 mm 细化网格复核',
        },
        verticalChange: '1.70 → 1.66 (-2.4%)',
        pullChange: '2.82 → 2.69 (-4.6%)',
        weldEndChange: 'E: 1.01 → 0.97 (Below 1.0)',
        insight: {
          en: 'Refining FEA resolution to 2.8 mm nominal mesh and tuning fold-back relief geometry brought lower weld end E below nominal tensile stress (0.97) while harmonizing H1–H4 peaks (1.66 / 1.62 / 1.60 / 1.48).',
          zh: '网格进一步加密至 2.8 mm 并优化折边与开孔应力释放区，使下焊缝端点 E 竖向应力比首次低于 1.0 名义基准（0.97），四孔峰值分布趋于完美均衡。',
        },
      },
      {
        id: 'r11-r12',
        code: 'STAGE 06 · FINAL',
        fromRev: 'R11',
        toRev: 'R12',
        image: '/images/fea-06-r11-r12.png',
        meshSize: '2.2 mm fine mesh · 3 load cases',
        title: {
          en: 'R11 → R12 · Final Openings, Lower Weld & Graded Flood Load Proof',
          zh: 'R11 → R12 · 终版开孔与下焊缝定型 + 三工况梯度载荷验证',
        },
        verticalChange: '1.622 → 1.493 (-8.0%)',
        pullChange: '2.605 → 2.425 (-6.9%)',
        weldEndChange: 'E: 0.93 → 0.78 (-16.1%)',
        gradedNote: {
          en: 'Case 03 Graded Load + 25% Upstream Pull: Peak 2.997 → 2.790 (E zone 2.89 → 2.60)',
          zh: '新增工况 03（向后递增梯度水压 + 25% 上游拉拽）：峰值由 2.997 降至 2.790（E 区 2.89 → 2.60）',
        },
        insight: {
          en: 'Verified at high-precision 2.2 mm mesh across 3 load cases—including graded load increasing toward the rear—R12 achieves a 1.493 vertical peak and 0.78 lower weld end E ratio, completing an 82.3% overall stress reduction from R04.',
          zh: '在 2.2 mm 高精度网格下通过全部 3 组严苛载荷工况（含向后递增的真实梯度水压工况），R12 最终将竖向峰值锁定在 1.493、下焊缝端 E 压低至 0.78，较 R04 累计降幅高达 82.3%。',
        },
      },
    ] as FeaRevisionItem[],
    confidentialityNotice: {
      en: 'ENGINEERING RIGOR & DISCLOSURE BOUNDARY: 2D plane-stress FEA reports dimensionless principal tensile stress ratios (area-weighted over 10 mm radius; fully bonded layers; excludes weld peeling and dynamic flood impact). Proprietary coating formulations, welding tolerances, and internal sealing parameters remain confidential.',
      zh: '工程严谨性与保密声明：以上二维平面应力有限元结果展示无量纲主拉应力比（10 mm 半径面积加权平均，假定完全贴合，不含焊缝剥离与动态波浪冲击模型）。核心疏水配方、热合公差及止水工艺参数受商业保密保护未予披露。',
    },
    macroLayers: [
      {
        code: 'LAYER 01',
        name: { en: 'Hydrophobic Outer Membrane', zh: '表层耐磨疏水防水主膜' },
        spec: { en: 'Debris impact resistance · Rapid post-flood wipe-dry & compact re-coiling', zh: '抵御漂浮物冲击 · 疏水快干便于退水卷收' },
      },
      {
        code: 'LAYER 02',
        name: { en: 'R12 Sculpted 4-Hole Diaphragm Core & ~6.4 cm Float', zh: 'R12 四椭圆孔一体加强隔片与 ~6.4 cm 前缘浮条' },
        spec: { en: '31 baffles at 250 mm pitch · -82.3% peak stress reduction (R04→R12)', zh: '31 片 250 mm 节距隔片 · R04→R12 峰值应力降 82.3%' },
      },
      {
        code: 'LAYER 03',
        name: { en: 'Hydrostatic Ground Apron & Replaceable Wear Strip', zh: '水压自锁高摩擦底裙与模块化耐磨条' },
        spec: { en: 'Water weight pins apron to concrete · Filter-style detachable sacrificial wear strip', zh: '水重垂直压紧地面微纹理 · 类滤芯式独立更换磨损层' },
      },
      {
        code: 'LAYER 04',
        name: { en: 'Tension-Tight Compression End-Seal & Interlock', zh: '受拉保压侧墙端封锁扣与多卷延伸接口' },
        spec: { en: '40s dual-end wall abutment anchoring · Linkable for > 10 m wide entrances', zh: '40 秒双端侧墙压紧收口 · 支持超宽入口多卷串联延长' },
      },
    ],
  },

  // 8. Section 06 — Innovation Video Showcase (Dual Division Switch + 4m50s Chapters)
  video: {
    indexLabel: {
      en: '06 — INNOVATION VIDEO SHOWCASE',
      zh: '06 — 康莱德创新视频展映（双赛区直连切换）',
    },
    title: {
      en: 'See Floodloom deploy and hold back water in 4 minutes 50 seconds.',
      zh: '4 分 50 秒，直击 Floodloom 从气候痛点到 3D 与力学验证全过程。',
    },
    subtitle: {
      en: 'Switch seamlessly between Global Division (YouTube Unlisted) and China Division (Bilibili / Mainland Direct) playback routes.',
      zh: '内置全球赛区（YouTube 非公开链接）与中国赛区（Bilibili / 大陆免翻墙直连）双线路一键切换；填入正式链接即刻生效。',
    },
    posterImage: '/images/hero-storm-atmosphere.jpg',
    routes: {
      global: {
        id: 'global',
        label: {
          en: 'Global Division (YouTube Unlisted)',
          zh: '全球赛区线路 (YouTube Unlisted)',
        },
        embedUrl: '',
        externalUrl: '',
        statusNote: {
          en: 'YouTube Unlisted embed slot ready in src/config/siteConfig.ts (zero external timeout before click).',
          zh: 'YouTube 非公开视频链接槽位已就绪（配置于 src/config/siteConfig.ts，点击前零外网阻塞）。',
        },
      },
      china: {
        id: 'china',
        label: {
          en: 'China Division (Bilibili / Direct)',
          zh: '中国赛区直连 (Bilibili / 本地直链)',
        },
        embedUrl: '',
        externalUrl: '',
        statusNote: {
          en: 'Mainland China direct-play slot ready in src/config/siteConfig.ts (Bilibili HD / Direct MP4).',
          zh: '中国大陆免翻墙直连槽位已就绪（支持一键填入 Bilibili 高清无弹幕嵌入链或直连 MP4）。',
        },
      },
    },
    chapters: [
      {
        time: '00:00',
        seconds: 0,
        title: { en: 'Super El Niño & Urban Urgency', zh: '超强厄尔尼诺背景与城市内涝痛点' },
        detail: {
          en: 'Approaching extreme rainstorms, 2025 flood losses & why 197 sandbags fail narrow warning windows.',
          zh: '极端暴雨周期逼近、2025 灾损数据与 197 袋沙袋的人力时间困局。',
        },
      },
      {
        time: '00:30',
        seconds: 30,
        title: { en: 'How Floodloom Works (R12 3D)', zh: '第一性原理与 R12 8 米整卷展开机制' },
        detail: {
          en: '20s unroll, 40s end-seal, buoyant crest lift & 31 four-hole internal diaphragms.',
          zh: '20s 铺开 + 40s 端封锚定、浮条随水位自抬升与 31 片四孔隔片张紧。',
        },
      },
      {
        time: '02:30',
        seconds: 150,
        title: { en: 'FEA Mechanics & Testing (R04→R12)', zh: 'R04–R12 有限元力学迭代与样机验证' },
        detail: {
          en: '82.3% diaphragm stress reduction across 8 FEA iterations, 0.5 m static head & modular wear strip.',
          zh: '八轮 FEA 迭代降应力 82.3%、0.5m 静水压设计及可替换磨损密封层验证。',
        },
      },
      {
        time: '03:30',
        seconds: 210,
        title: { en: 'Impact & Resilient Vision', zh: '社会减灾价值与可持续城市愿景' },
        detail: {
          en: 'Empowering existing facility teams & families while eliminating single-use sandbag waste.',
          zh: '赋能日常物业与社区家庭分钟级防灾备灾，彻底告别一次性污染沙袋。',
        },
      },
    ],
  },

  // 9. Section 07 — UN Sustainable Development Goals (SDG 11, 12, 13)
  sdg: {
    indexLabel: {
      en: '07 — UN SUSTAINABLE DEVELOPMENT GOALS',
      zh: '07 — 联合国可持续发展目标 (SDGs) 价值响应',
    },
    title: {
      en: 'Climate resilience engineered without single-use disaster waste.',
      zh: '以可循环工程硬件，构筑零一次性固废的气候韧性防线。',
    },
    goals: [
      {
        numeral: '11',
        number: 'SDG 11',
        title: {
          en: 'Sustainable Cities & Communities',
          zh: '可持续城市和社区',
        },
        metric: {
          en: '60s / 10m Frontline Readiness',
          zh: '60s / 10m 基层分钟级防洪韧性',
        },
        description: {
          en: 'Equips underground transit nodes, hospital equipment basements, commercial blocks, and residential communities to seal critical low entrances using everyday on-duty staff before flood ingress paralyzes operations.',
          zh: '让地下车库、医院机房、商业街区与老旧社区仅凭日常值班人手即可在 60 秒内封堵 10 米关键低洼入口，大幅降低城市内涝停摆与财产损失（呼应 SDG 11.5）。',
        },
      },
      {
        numeral: '12',
        number: 'SDG 12',
        title: {
          en: 'Responsible Consumption & Production',
          zh: '负责任消费和生产',
        },
        metric: {
          en: '~197 Single-Use Sandbags Displaced per 10m',
          zh: '每 10 米防线替代约 197 袋一次性污染沙袋',
        },
        description: {
          en: 'Replaces tons of sewage-contaminated disposable sandbags with a 100+ cycle (Design Target) industrial textile roll whose sacrificial ground-wear strips and end gaskets swap modularly—extending hardware life instead of scrapping whole barriers.',
          zh: '以设计目标百次以上复用的高强织物卷材与“仅换易损密封条、不废整卷主体”的模块化耗材机制，替代每次暴雨后数以吨计吸满污水的报废沙袋，从源头削减防汛固废。',
        },
      },
      {
        numeral: '13',
        number: 'SDG 13',
        title: {
          en: 'Climate Action',
          zh: '气候行动',
        },
        metric: {
          en: 'Frontline Adaptation for Super El Niño Storms',
          zh: '面向超强厄尔尼诺极端暴雨的普惠气候适应装备',
        },
        description: {
          en: 'Translates macro climate-adaptation urgency into deployable last-meter protection—bridging the widening gap between intensifying El Niño cloudbursts and fixed municipal drainage capacity.',
          zh: '在市政管网扩容难以追赶超强厄尔尼诺短时强降雨的现实下，提供轻量化、免土建的“最后一米”入口气候适应屏障，提升基层社区灾害恢复力（SDG 13.1）。',
        },
      },
    ],
  },

  // 10. Section 08 — Brand Story, Advisors & Team Roster (Captain #1 Strict Order)
  team: {
    indexLabel: {
      en: '08 — ORIGIN STORY & TEAM ROSTER',
      zh: '08 — 品牌初心、顾问支持与核心团队名录',
    },
    title: {
      en: 'Five student innovators engineering last-meter defense before the next storm hits.',
      zh: '五位青年创新者，在下一场极端暴雨来临前重构门槛防线。',
    },
    originTitle: {
      en: 'WHY WE BUILT FLOODLOOM',
      zh: '品牌起源与使命初心',
    },
    originStory: {
      en: 'Floodloom began after our team witnessed sudden summer cloudbursts flood urban underground garages and streetfront shops while exhausted property crews struggled to haul sandbags in rising water. With climate models signaling an approaching strong El Niño and even harsher rainstorms ahead, we spent eight structural FEA revisions (R04 → R12) engineering a continuous roll-out barrier that turns emergency defense into an effortless sixty-second unroll.',
      zh: 'Floodloom 诞生于团队成员亲眼目睹夏季突发特大暴雨倒灌城市地下车库与临街商铺的经历——在积水迅速漫过台阶的十几分钟里，疲惫的物业人员根本来不及填装和搬运沉重的沙袋。面对新一轮超强厄尔尼诺可能引发的更严峻暴雨汛情，我们历经 R04 至 R12 八轮有限元力学结构迭代，致力于让每一道低洼入口都拥有“一卷在旁、60 秒成坝”的从容防线。',
    },
    advisorSlot: {
      label: {
        en: 'ENGINEERING & HYDRAULIC TESTING ADVISORS',
        zh: '外部工程指导与水工测试顾问支持',
      },
      value: {
        en: 'Structural Mechanics FEA & Industrial Textile Prototyping Guidance · Facility Duty-Team Field Drill Partners (Configurable Advisor Slot)',
        zh: '结构力学有限元分析与工业防水织物工艺指导顾问 · 本地商业物业汛前演练联合测试支持（可于 siteConfig.ts 随时填入具体导师姓名与机构）',
      },
    },
    /**
     * TEAM ROSTER — STRICT ORDER LOCKED:
     * #1 Liu Yuhan (Team Captain) MUST remain in first position.
     * Titles for #2–#5 editable directly below.
     */
    members: [
      {
        id: 'liu-yuhan',
        order: '01',
        nameEn: 'Liu Yuhan',
        nameZh: '刘羽翰',
        isCaptain: true,
        role: {
          en: 'Team Captain · Strategy & System Coordination',
          zh: '队长 (Team Captain) · 总体战略与系统统筹',
        },
        focus: {
          en: 'Project architecture, Conrad Challenge roadmap, facility stakeholder interviews & cross-disciplinary integration.',
          zh: '负责项目顶层架构、赛事商业与工程统筹、物业需求深度调研及跨学科团队协同。',
        },
        email: 'donliuyh@163.com',
      },
      // NOTE: Editable member title (#2 Pan Ziou)
      {
        id: 'pan-ziou',
        order: '02',
        nameEn: 'Pan Ziou',
        nameZh: '潘子鸥',
        role: {
          en: 'Product Design & Mechanical Engineering',
          zh: '产品结构设计与机械工程负责人',
        },
        focus: {
          en: 'R04–R12 3D CAD diaphragm geometry, buoyant crest & hydrostatic apron mechanics, and compression end-seal design.',
          zh: '负责 R04–R12 隔片 3D CAD 结构建模、浮力脊与水压底裙力学构型及受拉压紧端封接口设计。',
        },
        email: '236599067@qq.com',
      },
      // NOTE: Editable member title (#3 Qin Zixi)
      {
        id: 'qin-zixi',
        order: '03',
        nameEn: 'Qin Zixi',
        nameZh: '秦子溪',
        role: {
          en: 'Materials Engineering & Testing Validation',
          zh: '材料工程与实验测试验证负责人',
        },
        focus: {
          en: '2D plane-stress FEA validation, hydrophobic composite selection, multi-cycle folding durability & seepage verification.',
          zh: '负责二维平面应力有限元分析验证、高密疏水织物选型、百次卷收耐折止水与渗漏率定量测试。',
        },
        email: '457119370@qq.com',
      },
      // NOTE: Editable member title (#4 Li Junhan)
      {
        id: 'li-junhan',
        order: '04',
        nameEn: 'Li Junhan',
        nameZh: '李俊翰',
        role: {
          en: 'Systems, Digital Architecture & Brand Experience',
          zh: '数字系统工程与品牌视觉体验负责人',
        },
        focus: {
          en: 'Official web engineering, R12 3D WebGL interactive experience, brand identity system, and innovation film direction.',
          zh: '负责官方网站全栈研发、R12 3D WebGL 交互展示、品牌视觉规范体系与创新视频叙事制作。',
        },
        email: 'hoshhiino@gmail.com',
      },
      // NOTE: Editable member title (#5 Du Yihang)
      {
        id: 'du-yihang',
        order: '05',
        nameEn: 'Du Yihang',
        nameZh: '杜亦航',
        role: {
          en: 'Operations, Market Research & Sustainability Impact',
          zh: '市场运营调研与可持续发展影响力负责人',
        },
        focus: {
          en: 'El Niño flood-risk benchmarking, facility deployment drills, UN SDG impact evaluation & operational documentation.',
          zh: '负责厄尔尼诺洪涝基准调研、应用场景演练评估、联合国 SDG 社会环境价值测算与商业文档统筹。',
        },
        email: 'duyihang1314@outlook.com',
      },
    ] as TeamMember[],
  },

  // 11. Minimal Architectural Footer
  footer: {
    declaration: {
      en: 'Official project showcase built for the Conrad Challenge. Public technical descriptions exclude confidential manufacturing parameters and commercial pricing.',
      zh: '本网站为康莱德创新挑战赛 (Conrad Challenge) Floodloom 参赛团队官方项目展示窗口。为遵守商业保密规范，公开页面已隐去核心工艺参数与商业财务细节。',
    },
    socialLinks: [
      { label: 'Official Site (floodloom.us)', href: 'https://floodloom.us' },
      { label: 'Live 3D R12 Simulation', href: '#simulation-3d' },
      { label: 'FEA Mechanics Lab', href: '#technology' },
      { label: 'Project Contact', href: 'mailto:donliuyh@163.com' },
    ],
    copyright: {
      en: '© 2026 Floodloom Innovation Team. All rights reserved. Patent Pending.',
      zh: '© 2026 Floodloom 创新团队保留所有权利 · 核心结构设计申请专利保护中。',
    },
  },
};

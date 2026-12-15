/**
 * Floodloom Centralized Configuration (`src/config/siteConfig.ts`)
 * -----------------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH for Global Division & China Division synchronization.
 * Ensure brand spelling (`Floodloom`), technical specs, video links, and team
 * titles remain 100% aligned with the Business Plan & Innovation Video.
 *
 * CONRAD CHALLENGE CONFIDENTIALITY RED-LINE NOTICE:
 * Never add unit prices, manufacturing costs, gross margins, financial projections,
 * funding targets, chemical coating formulas, or internal tolerance tables here.
 */

export type Language = 'en' | 'zh';

export type EngineeringStatusType = 'target' | 'verified';

export interface MetricItem {
  id: string;
  value: Record<Language, string>;
  unit?: Record<Language, string>;
  label: Record<Language, string>;
  detail: Record<Language, string>;
  statusType: EngineeringStatusType;
  /** Rigorous engineering status label (e.g. "Design Target" vs "Prototype Verified") */
  statusLabel: Record<Language, string>;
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
      en: 'Unroll protection. Keep critical entrances dry.',
      zh: '展开防线，在暴雨进水前守护日常运营。',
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
    repositoryUrl: '#technology',
  },

  // 2. Top Navigation Anchors (6 Mandatory Anchors)
  navigation: [
    { id: 'problem', index: '01', label: { en: 'Problem', zh: '痛点与机遇' } },
    { id: 'product', index: '02', label: { en: 'Product', zh: '产品与对比' } },
    { id: 'innovation', index: '03', label: { en: 'Innovation', zh: '核心创新' } },
    { id: 'technology', index: '04', label: { en: 'Technology', zh: '技术与验证' } },
    { id: 'sdg', index: '05', label: { en: 'SDG', zh: '可持续发展' } },
    { id: 'team', index: '06', label: { en: 'Team', zh: '团队与初心' } },
  ],

  // 3. Hero Section & Core Engineering Telemetry
  // Note: Update `statusLabel` from "Design Target" to "Prototype Verified" as tests sign off.
  hero: {
    eyebrow: {
      en: '01 — RAPID THRESHOLD FLOOD DEFENSE SYSTEM',
      zh: '01 — 城市低洼入口快速防洪密封系统',
    },
    headlinePrefix: {
      en: 'Seal a 10-meter entrance in ',
      zh: '在暴雨漫入前，',
    },
    headlineItalicAccent: {
      en: 'sixty seconds',
      zh: '60 秒封堵 10 米入口',
    },
    headlineSuffix: {
      en: ' before floodwater arrives.',
      zh: '的整卷柔性防洪毯。',
    },
    definition: {
      en: 'Floodloom is a pre-assembled 8 m / 10 m continuous roll-out textile flood barrier—eliminating sandbag hauling and piecewise assembly.',
      zh: 'Floodloom 是一款预装配 8 米 / 10 米整卷连续展开式工业织物防洪毯，彻底省去沙袋填装搬运与多模块逐件拼装。',
    },
    scenario: {
      en: 'Under sudden storm warnings, two duty staff unroll 10 m in 20s and anchor end-seals in 40s—or a single resident seals a home or shop doorway in under 3 minutes.',
      zh: '暴雨预警拉响时，2 名值班人员 20 秒连续铺展 10 米主防线、40 秒完成端封锚定；单人亦可于 3 分钟内独立密封住宅或临街商铺门槛。',
    },
    ctaPrimary: {
      en: 'Watch Innovation Video',
      zh: '观看创新展示视频',
    },
    ctaSecondary: {
      en: 'Explore Engineering',
      zh: '探索工程结构',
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
        id: 'mass',
        value: { en: '2.5 kg/m', zh: '2.5 kg/m' },
        label: {
          en: 'Lightweight Textile Roll',
          zh: '轻量化工业织物卷材',
        },
        detail: {
          en: '~25 kg per 10 m roll · Handled by existing duty teams with zero heavy equipment',
          zh: '10 米整卷约 25 kg · 现有物业值班或家庭单人即可搬运展开，无需重型器械',
        },
        statusType: 'verified',
        statusLabel: { en: 'Prototype Verified', zh: '样机实测' },
      },
      {
        id: 'reuse',
        value: { en: '100+ Cycles', zh: '100+ 次复用' },
        label: {
          en: 'Modular Consumable Renewal',
          zh: '模块化密封件独立更换',
        },
        detail: {
          en: '0.5 m / 4h static head (≤ 0.5 L/min·m) · Replaceable wear skirt & end-seals',
          zh: '0.5 m / 4h 静水压保持 (≤ 0.5 L/min·m) · 底部磨损层与端封胶条可独立替换',
        },
        statusType: 'target',
        statusLabel: { en: 'Design Target', zh: '设计目标' },
      },
    ] as MetricItem[],
  },

  // 4. Section 02 — Problem (3-Part Narrative + Dual-Currency Global Data + USACE)
  problem: {
    indexLabel: {
      en: '02 — THE PROBLEM & URGENCY',
      zh: '02 — 痛点与市场迫切机遇',
    },
    title: {
      en: 'Extreme cloudbursts outpace legacy flood defenses.',
      zh: '极端短时强降雨，正在击穿传统人工布防的时间窗口。',
    },
    lead: {
      en: 'Underground garages, commercial storefronts, logistics parks, and low-lying homes face flash-flood ingress within minutes—yet existing defenses demand mass labor, deep apron space, or permanent civil construction.',
      zh: '地下车库、临街商铺、工业园区与低洼住宅往往在预警后十余分钟内面临雨水倒灌，但现有防洪手段仍困于人海搬运、超大场地占用或永久土建改造。',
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
          en: 'Intensifying convective rainstorms compress facility response windows globally, turning deployment speed per operator into the decisive variable between zero damage and total inundation.',
          zh: '全球气候变暖加剧短历时强降水，留给社区与物业团队的现场封堵窗口被极度压缩，“单岗分钟级响应”成为防灾成败关键。',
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
          en: 'Rigid L-shaped barriers (e.g., NOAQ BW52 at ~6.78 kg/m) demand multi-trip piecewise assembly, conventional water-inflated dams (e.g., Water Gate) need ~2 m forward ground depth for 0.5 m protection, and fixed gates require costly masonry retrofits.',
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

  // 5. Section 03 — Product Form, Scenarios, 180s Simulator & Competitive Matrix
  product: {
    indexLabel: {
      en: '03 — PRODUCT ARCHITECTURE & COMPETITIVE BENCHMARK',
      zh: '03 — 产品形态、实景应用与竞争优势矩阵',
    },
    title: {
      en: 'One continuous textile roll. Zero piecewise assembly.',
      zh: '单卷连续成坝，零现场散件拼装。',
    },
    subtitle: {
      en: 'Pre-engineered in standard 8 m and 10 m rolls (linkable for wider spans), Floodloom pairs matte high-denier hydrophobic fabric with water-pressure ground sealing.',
      zh: '提供 8 米与 10 米标准整卷规格（多卷可连接延长），将高密疏水抗撕裂工业织物与水压自锁底裙融为一体。',
    },
    scenarios: [
      {
        id: 'garage',
        code: 'SCENARIO 01',
        tabLabel: {
          en: 'Underground Garage & Logistics',
          zh: '地下车库与园区通道',
        },
        title: {
          en: '8 m – 10 m+ Multi-Lane Ramp Protection',
          zh: '8m – 10m+ 地下车库坡道与物流仓储宽入口',
        },
        image: '/images/hero-flood-threshold.jpg',
        caption: {
          en: 'Continuous 10 m roll deployed across an underground facility ramp threshold during storm runoff.',
          zh: '10 米标准整卷在地下设施入口坡道前迎水展开，前端平铺地裙受水压紧贴地面。',
        },
        specs: [
          {
            label: { en: 'Standard Roll Span', zh: '适用卷材规格' },
            value: { en: '8 m / 10 m (Linkable)', zh: '8 米 / 10 米整卷（可串联延长）' },
          },
          {
            label: { en: 'Deployment Crew & Time', zh: '布防人力与耗时' },
            value: { en: '2 Duty Staff · 60s (20s unroll + 40s seal)', zh: '2 名值班员 · 60 秒（20s 铺展 + 40s 端封）' },
          },
          {
            label: { en: 'Design Protection Head', zh: '设计静水防护高度' },
            value: { en: '0.5 m Static Water · 4h Hold (Target)', zh: '0.5 米静水压 · 4 小时保持（设计目标）' },
          },
        ],
        summary: {
          en: 'Stored right beside the guard booth. Duty security unrolls the main barrier across the ramp top before runoff gathers—avoiding dozens of trips carrying rigid panels or sandbags.',
          zh: '平时紧邻岗亭卷收存放，预警后现有安保人员沿坡道口一气呵成滚开并锁紧两端压紧接口，无需临时召集大批人手搬运沙袋。',
        },
      },
      {
        id: 'commercial',
        code: 'SCENARIO 02',
        tabLabel: {
          en: 'Commercial Streetfront',
          zh: '商业临街店铺',
        },
        title: {
          en: 'Compact Footprint for Narrow Urban Sidewalks',
          zh: '适应狭窄人行道与玻璃门框的紧凑型临街封堵',
        },
        image: '/images/product-macro-weave.jpg',
        caption: {
          en: 'Macro detail: matte #081E2E hydrophobic industrial weave, #007870 load-transfer seam stitching, and elastomer ground seal.',
          zh: '微距材质细节：哑光深海蓝高密疏水织物、深青绿承力缝线隔舱与底部高摩擦止水弹性密封层。',
        },
        specs: [
          {
            label: { en: 'Threshold Span', zh: '适用门幅宽度' },
            value: { en: '2 m – 8 m Modular Roll', zh: '2 米 – 8 米门幅规格' },
          },
          {
            label: { en: 'Deployment Crew & Time', zh: '布防人力与耗时' },
            value: { en: '1–2 Staff · < 2–3 min Total', zh: '1–2 名店员 · < 2–3 分钟完成' },
          },
          {
            label: { en: 'Civil Modification', zh: '门框土建改造需求' },
            value: { en: 'Minimal / No Permanent Track Excavation', zh: '免开挖地面滑槽 · 压缩端封快速贴合' },
          },
        ],
        summary: {
          en: 'Unlike conventional water-inflated dams requiring 2 meters of sidewalk depth, Floodloom uses restrained internal baffles and a compact ground apron suited for tight streetfronts.',
          zh: '告别传统柔性水坝动辄占用 2 米人行道前裙的弊端，通过织带隔舱约束与紧凑受压底裙，在狭窄街面即可稳固拦水。',
        },
      },
      {
        id: 'residential',
        code: 'SCENARIO 03',
        tabLabel: {
          en: 'Residential Threshold',
          zh: '住宅门槛与设备间',
        },
        title: {
          en: 'Single-Person < 3 Min Emergency Doorway Seal',
          zh: '单人 3 分钟内独立完成的住宅入户与机房门槛防护',
        },
        image: '/images/rd-04-fieldtest.jpg',
        caption: {
          en: 'Rapid threshold deployment and sidewall compression end-seal locking on wet concrete.',
          zh: '湿滑混凝土入口处的快速展开与侧壁压缩端封锁紧实测。',
        },
        specs: [
          {
            label: { en: 'Handling Weight', zh: '单人操作重量' },
            value: { en: '~5–10 kg Compact Roll (2.5 kg/m)', zh: '约 5–10 kg 轻量卷（2.5 kg/m）' },
          },
          {
            label: { en: 'Deployment Crew & Time', zh: '布防人力与耗时' },
            value: { en: '1 Person · < 3 min Ready', zh: '单人即可操作 · < 3 分钟完成密封' },
          },
          {
            label: { en: 'Off-Season Storage', zh: '日常收纳体积' },
            value: { en: 'Closet / Utility Corner Roll Bag', zh: '玄关柜或设备间角落竖立卷袋收纳' },
          },
        ],
        summary: {
          en: 'Weighing just 2.5 kg per meter, any homeowner or facility technician can carry, unroll, and clamp a doorway threshold barrier solo before midnight flash floods peak.',
          zh: '每米仅约 2.5 kg 的轻量化柔性结构，普通住户或单名机房巡检员在夜间突发暴雨时也能轻松单人提拿、展开并锁定门框。',
        },
      },
    ],
    simulator: {
      eyebrow: {
        en: 'INTERACTIVE DEPLOYMENT EFFICIENCY SIMULATION (10 M ENTRANCE)',
        zh: '交互式 180 秒暴雨预警布防效率推演（以 10 米宽标准入口为基准）',
      },
      title: {
        en: '3-Minute Storm Countdown: Floodloom vs. 197 Sandbags',
        zh: '黄金 3 分钟倒计时：Floodloom 对比 197 袋传统沙袋',
      },
      note: {
        en: 'Drag time markers or run simulation to compare 10 m threshold completion under urgent flash-flood alert.',
        zh: '点击时间节点或播放模拟，直观对比突发暴雨预警下 10 米宽入口的封堵完成度。',
      },
      checkpoints: [
        {
          seconds: 20,
          label: { en: '00:20 — Unroll Phase', zh: '00:20 — 主防线连续铺开' },
          floodloomPct: 55,
          sandbagPct: 2,
          floodloomStatus: {
            en: '10 m continuous roll fully unrolled flat across threshold; ground apron aligned.',
            zh: '10 米整卷防洪毯已沿入口全线平铺展开，迎水底裙就位。',
          },
          sandbagStatus: {
            en: '4–6 crew unlocking sand storage room and staging empty bags & shovels (~4 / 197 bags).',
            zh: '4–6 人刚打开物资库搬运空袋与铁锹，仅码放约 4 / 197 袋。',
          },
        },
        {
          seconds: 60,
          label: { en: '01:00 — Full 10m Seal (Target)', zh: '01:00 — 10 米防线端封合龙（目标）' },
          floodloomPct: 100,
          sandbagPct: 5,
          floodloomStatus: {
            en: '100% READY (20s unroll + 40s end-seal anchoring). Buoyant crest primed for incoming water.',
            zh: '100% 部署完毕（20s 连续铺展 + 40s 端封锚定），浮力上脊进入迎水自抬升待命状态。',
          },
          sandbagStatus: {
            en: 'First wheelbarrow trip reaches entrance (~10 / 197 bags placed; 95% of threshold still exposed).',
            zh: '首车沙袋刚运抵入口（约完成 10 / 197 袋，95% 门幅仍处于敞开进水风险中）。',
          },
        },
        {
          seconds: 180,
          label: { en: '03:00 — Single-Person Doorway / Sandbag Lag', zh: '03:00 — 单人住宅封堵完毕 / 沙袋严重滞后' },
          floodloomPct: 100,
          sandbagPct: 12,
          floodloomStatus: {
            en: '10 m garage team already evacuated indoors; even a solo resident (< 3 min) has finished doorway sealing.',
            zh: '10 米车库值班员已安全撤回室内；即便单人住宅/商铺门槛（< 3 min）也已完成全部密封。',
          },
          sandbagStatus: {
            en: 'Only ~23 / 197 bags stacked (< 12%). Flash-flood runoff breaches the unsealed gap.',
            zh: '仅堆筑约 23 / 197 袋（不足 12%），地面径流已从敞口处涌入地下空间。',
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

  // 6. Section 04 — First-Principles Innovation & Modular Consumable Core
  innovation: {
    indexLabel: {
      en: '04 — FIRST-PRINCIPLES INNOVATION',
      zh: '04 — 第一性原理与核心结构创新',
    },
    title: {
      en: 'Use the flood’s own weight to seal the ground—not brute human mass.',
      zh: '用洪水自身的静水压力锁死地面，而非靠人力搬运吨级重物。',
    },
    thesis: {
      en: 'Traditional sandbags fight water horizontally using dead weight hauled by humans. Floodloom decomposes flood defense to first principles: let water buoyancy lift the crest while vertical hydrostatic pressure pins a flexible apron tightly to the pavement.',
      zh: '传统防洪依赖人力搬运沙土重物去硬抗水平推力。Floodloom 回归防洪第一性原理：借来水浮力自动抬升上沿，同时将洪水自身的垂直静水压转化为底裙对地面的严密压紧力。',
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
        timing: { en: '20s – 60s & Water Arrival', zh: '20 秒 – 60 秒及来水自激阶段' },
        title: {
          en: 'Compression End-Sealing & Hydrostatic Self-Stabilization',
          zh: '40 秒端封压紧 + 浮力抬升与底裙水压自稳',
        },
        mechanism: {
          en: 'Operators lock both compression end-seal interfaces in 40s. As water arrives, integrated buoyant segments automatically lift the leading crest while water weight presses the forward ground apron firmly into pavement micro-textures, stabilized by internal tensile webbing baffles.',
          zh: '40 秒内锁紧两端受力压紧式端封接口。积水涌来时，前缘浮力脊随水位自动抬升拦水，洪水重力则将平铺底裙死死压紧在地面微纹理上，内部高强织带与隔舱均匀传递膜面载荷。',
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
          en: 'Rinse, Re-Coil & Filter-Style Modular Seal Renewal',
          zh: '快速卷收复位 + 类滤芯式易损密封件独立替换',
        },
        mechanism: {
          en: 'Once floodwater recedes, Floodloom drains, wipes clean, and coils back into its storage bag. High-abrasion bottom contact strips and end-seal gaskets detach and swap independently—preserving the structural textile body across 100+ deployments.',
          zh: '退水后冲洗拭干即可重新卷收待命。针对长期与粗糙地面摩擦的底部止水磨损条及端部密封胶垫，采用模块化可拆卸设计——磨损或老化后仅需像更换净水器滤芯一样单独替换耗材，主体织物寿命延长至百次以上。',
        },
        keyMetric: {
          en: '100+ Reuse Cycles (Design Target) · Modular Wear Parts',
          zh: '100+ 次卷收复用（设计目标）· 局部耗材按需替换',
        },
      },
    ],
    modularSpotlight: {
      eyebrow: {
        en: 'SUSTAINABLE HARDWARE ARCHITECTURE',
        zh: '可持续硬件架构与知识产权保护',
      },
      modularTitle: {
        en: 'Modular Replaceable Wear & Seal Core',
        zh: '主体长效耐用 + 密封磨损件模块化替换',
      },
      modularBody: {
        en: 'Rough concrete and asphalt inevitably abrade ground-contact surfaces over repeated storms. Instead of discarding a full 10-meter barrier, Floodloom isolates ground friction and abutment compression into replaceable sacrificial seal strips and end gaskets—maximizing lifecycle reliability while minimizing material waste.',
        zh: '粗糙混凝土与沥青路面在多次布防中不可避免会磨损接地部位。Floodloom 将高频受磨的底裙止水接触层与端部压缩密封件独立为标准化可替换模块，避免因局部磨损报废整条 10 米主防线，兼具长期工程可靠性与环保减废价值。',
      },
      ipTitle: {
        en: 'Patent Pending · Proprietary Structural & Sealing Design',
        zh: 'Patent Pending · 专有受力压紧端封与耐折叠止水架构',
      },
      ipBody: {
        en: 'Protectable intellectual property centers on our tension-maintained compression end-seal joint, multi-cycle crease-resistant water-stop architecture, and quick-swap wear-layer interface. Specific manufacturing tolerances, lamination parameters, and assembly sequences are safeguarded as confidential trade know-how.',
        zh: '核心知识产权围绕“膜面受拉时仍保持侧向压紧的端部密封接口”、“百次卷收折痕止水结构”及“快拆式地面磨损密封层”构建保护壁垒。具体加工公差、复合层压工艺参数与止水装配顺序作为团队核心技术机密不予公开披露。',
      },
    },
  },

  // 7. Section 05 — Technology Macro 4-Layer Cross-Section & 35mm R&D Validation Wall
  technology: {
    indexLabel: {
      en: '05 — MACRO ENGINEERING & R&D VALIDATION',
      zh: '05 — 宏观四层工程结构与研发验证闭环',
    },
    title: {
      en: 'Four-layer macro composite structure, validated from CAD to floodwater.',
      zh: '四层宏观复合协同架构，历经从图纸到实景积水的工程闭环。',
    },
    confidentialityNotice: {
      en: 'PUBLIC DISCLOSURE BOUNDARY: Diagram depicts macro physical layers and load-transfer geometry only. Proprietary coating formulations, welding tolerances, and internal sealing sequence parameters are withheld.',
      zh: '公开技术披露说明：本剖面图仅展示宏观物理结构层级与力学协同机制；核心疏水复合配方、热合公差及内部止水工艺参数受商业保密保护未予展示。',
    },
    layers: [
      {
        id: 'layer-01',
        code: 'LAYER 01',
        shortName: {
          en: 'Abrasion-Resistant Hydrophobic Shield',
          zh: '表层耐磨疏水抗撕裂护面',
        },
        roleTag: {
          en: 'Debris Impact & Surface Water Shedding',
          zh: '抵御漂浮物冲击 · 疏水快干易卷收',
        },
        description: {
          en: 'High-denier matte marine-navy (#081E2E) woven industrial outer fabric resists floating urban debris puncture, UV aging, and abrasion while shedding muddy surface water for rapid post-flood drying and compact re-coiling.',
          zh: '采用高旦数哑光深海蓝高密工业编织护面，具备优异的抗穿刺、抗撕裂与耐候性能，有效抵御城市积水中的树枝杂物冲击，同时表面疏水易清洁，便于退水后快速擦干卷收。',
        },
        engineeringSpec: {
          en: 'High-tensile ripstop woven industrial matrix · Rapid surface runoff',
          zh: '高强防撕裂工业编织基布 · 低吸水率快速干燥表层',
        },
      },
      {
        id: 'layer-02',
        code: 'LAYER 02',
        shortName: {
          en: 'Buoyant Crest & Baffled Load-Transfer Core',
          zh: '前缘自浮抬升脊与织带隔舱承压核',
        },
        roleTag: {
          en: 'Self-Rising Crest + Hydrostatic Membrane Restraint',
          zh: '来水浮力自抬升 · 均匀传递 0.5m 静水载荷',
        },
        description: {
          en: 'Closed-cell buoyant leading segments lift the upper barrier edge automatically upon water contact, while internal high-tensile deep-teal (#007870) webbing straps and baffled partitions transfer hydrostatic load down to the anchored apron without excessive forward footprint.',
          zh: '上沿内置闭孔浮力单元，遇水即自动抬升形成挡水脊；内部高强深青绿承力织带与立体隔舱结构协同约束膜面形变，将 0.5 米静水推力稳定传导至底裙，大幅缩减前置占地深度。',
        },
        engineeringSpec: {
          en: '0.5 m static head geometry · Restrained compact apron profile',
          zh: '0.5m 静水压几何约束设计 · 免 2 米长前裙紧凑构型',
        },
      },
      {
        id: 'layer-03',
        code: 'LAYER 03',
        shortName: {
          en: 'High-Friction Hydrostatic Skirt & Replaceable Wear Strip',
          zh: '水压自锁高摩擦底裙与可替换止水磨损层',
        },
        roleTag: {
          en: 'Ground Micro-Sealing + Modular Consumable',
          zh: '水重压紧密封微缝隙 · 模块化独立更换',
        },
        description: {
          en: 'Positioned beneath incoming water, the compliant elastomer-backed ground skirt converts vertical hydrostatic weight into downward sealing pressure and anti-slip friction across concrete or tile—engineered as a modular replaceable wear consumable.',
          zh: '平铺于迎水侧底部的柔性高摩擦止水裙边，利用上方积水自身重力紧贴混凝土或石材地面的微小凹凸纹理以阻断底渗与滑移；底部高频接触磨损条支持模块化独立拆卸更换。',
        },
        engineeringSpec: {
          en: 'Target seepage ≤ 0.5 L/min·m · Quick-swap sacrificial wear interface',
          zh: '目标漏水率 ≤ 0.5 L/min·m · 快拆式可替换底部磨损密封条',
        },
      },
      {
        id: 'layer-04',
        code: 'LAYER 04',
        shortName: {
          en: 'Tension-Tight Compression End-Seal & Roll Interlock',
          zh: '受拉保压端部密封锁扣与多卷串联接口',
        },
        roleTag: {
          en: '40s Wall Abutment Seal & Multi-Roll Extension',
          zh: '40 秒侧墙压紧收口 · 支持超宽入口多卷延长',
        },
        description: {
          en: 'Where most flexible barriers leak—the two vertical wall ends—Floodloom uses a mechanical compression end-seal interface designed to stay tightly pressed against doorjambs or adjacent rolls even when the main membrane bows under water tension.',
          zh: '针对柔性挡水产品最易漏水的两侧墙体收口痛点，设计在膜面受水拉紧时仍能保持侧向压紧力的端部密封锁紧机构（40 秒完成两端锚定），并支持标准接口多卷串联覆盖超宽通道。',
        },
        engineeringSpec: {
          en: '40s dual-end anchoring · Modular roll-to-roll extension compatibility',
          zh: '40 秒双端快速锁紧 · 标准化多卷连接延长接口',
        },
      },
    ],
    rdWallTitle: {
      en: 'ITERATION & VALIDATION WALL · 35MM ENGINEERING EVIDENCE',
      zh: '研发历程验证墙 · 从图纸到实测的持续工程迭代',
    },
    simulation3d: {
      eyebrow: {
        en: 'INTERACTIVE 3D WEBGL 2 SIMULATION · R12 8M STOREFRONT',
        zh: '交互式 3D WebGL 2 场景模拟 · R12 8 米街铺防洪演示',
      },
      title: {
        en: 'Explore the 8-meter R12 storefront deployment & internal baffle mechanics in real-time 3D.',
        zh: '实时 3D 交互体验：8 米 R12 临街商铺防洪毯展开与四孔隔片自稳机制。',
      },
      subtitle: {
        en: 'Drag to orbit, scroll to zoom, switch across 6 camera angles (including X-Ray baffle view), scrub the water-rise timeline, and click the inset cross-section to expand.',
        zh: '支持鼠标拖动旋转、滚轮缩放、切换 6 组机位（含透视内部 31 片四孔隔片视角）、拖动时间轴观察浮条随水位抬升，并可点击右下角剖面图放大查看。',
      },
      iframeUrl: '/demos/floodloom-r12-8m-storefront.html',
      rigorBadge: {
        en: 'CONCEPTUAL 3D MODEL · NON-MEASURED',
        zh: '概念结构仿真 · 非实测数据',
      },
      activateButton: {
        en: 'Click to Orbit & Control 3D Scene',
        zh: '点击激活 3D 交互视角控制',
      },
      releaseButton: {
        en: 'Lock Scroll (Exit 3D Focus)',
        zh: '退出交互聚焦（恢复页面滚动）',
      },
      fullscreenButton: {
        en: 'Open Fullscreen 3D',
        zh: '全屏打开 3D 演示',
      },
      specsBar: [
        { label: { en: 'Simulated Span', zh: '模拟防线长度' }, value: { en: '8.0 m Continuous Roll (R12)', zh: '8.0 米一体卷材 (R12)' } },
        { label: { en: 'Internal Architecture', zh: '内部隔舱构型' }, value: { en: '31 Baffles · 32 Intake Openings (250 mm pitch)', zh: '31 片四孔隔片 · 32 处迎水口（250 mm 节距）' } },
        { label: { en: 'Final Frame Setting', zh: '末帧工况设定' }, value: { en: '51.4 cm Water Depth · 50 cm Crest Point A', zh: '街侧水深 51.4 cm · A 点抬升高度 50 cm' } },
      ],
    },
    rdWallSubtitle: {
      en: 'Documenting our four-stage closed-loop engineering process (slots pre-configured for continuous real-photo updates).',
      zh: '完整记录从结构建模、样机试制到静水压与户外实景迭代的四步工程验证闭环。',
    },
    rdStages: [
      {
        code: 'R&D 01',
        phase: { en: 'CAD & Hydrostatic Geometry', zh: 'CAD 结构建模与静水力学几何设计' },
        image: '/images/rd-01-sketch.jpg',
        metricBadge: { en: 'Apron-to-Crest Load Ratio Optimized', zh: '底裙与浮力脊载荷传递比建模优化' },
        summary: {
          en: 'Modeled membrane tension vectors, webbing restraint angles, and flat apron contact width to hold 0.5 m static head without needing a 2 m forward apron.',
          zh: '针对 0.5 米静水压工况进行膜面张力矢量、织带约束角度与底裙接地宽度计算，在保证抗滑移安全系数下大幅压缩前裙纵深。',
        },
      },
      {
        code: 'R&D 02',
        phase: { en: 'Material Cutting & Seam Encapsulation', zh: '高密织物裁切、隔舱封装与样机试制' },
        image: '/images/rd-02-fabrication.jpg',
        metricBadge: { en: '2 m Scale Prototype & 20-min Cut Cycle', zh: '2 米验证样机试制与止水接缝工艺打样' },
        summary: {
          en: 'Fabricated multi-layer woven textile prototypes, testing seam water-tightness after repeated tight coiling and verifying modular bottom wear-strip attachment.',
          zh: '完成 2 米级功能样机裁切、浮条套管封装与止水缝线打样，重点测试反复卷收折弯后的接缝气密水密表现及可替换底条拆装便利度。',
        },
      },
      {
        code: 'R&D 03',
        phase: { en: 'Laboratory Flume Hydrostatic Testing', zh: '实验室水槽静水压与底渗定量测试' },
        image: '/images/rd-03-tanktest.jpg',
        metricBadge: { en: 'Target: 0.5 m / 4h · ≤ 0.5 L/min·m', zh: '验证基准：0.5m 静水 4h · ≤ 0.5 L/min·m' },
        summary: {
          en: 'Evaluated buoyant crest self-lifting speed, ground apron downward pressure seal, and downstream seepage rates under sustained static water heads.',
          zh: '在透明水槽中实测不同水位上升速率下浮力脊的自动抬升响应、底裙接地压紧效果以及下游单位米分钟渗漏量。',
        },
      },
      {
        code: 'R&D 04',
        phase: { en: 'Real Stormwater Ramp Field Iteration', zh: '户外地下车库坡道真实积水布防迭代' },
        image: '/images/rd-04-fieldtest.jpg',
        metricBadge: { en: '60s / 10m Drill & Sidewall End-Seal Check', zh: '60s / 10m 演练与侧墙端封压紧迭代' },
        summary: {
          en: 'Conducted timed two-person roll-out drills on wet textured concrete ramps, iterating end-seal compression brackets across uneven curb and wall transitions.',
          zh: '在湿滑粗糙混凝土坡道开展双人 60 秒全流程展开收口演练，针对侧墙转角与地面接缝公差持续迭代端部压紧密封结构。',
        },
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
      zh: '4 分 50 秒，直击 Floodloom 从痛点调研到拦水实测全过程。',
    },
    subtitle: {
      en: 'Switch seamlessly between Global Division (YouTube Unlisted) and China Division (Bilibili / Mainland Direct) playback routes.',
      zh: '内置全球赛区（YouTube 非公开链接）与中国赛区（Bilibili / 大陆免翻墙直连）双线路一键切换；填入正式链接即刻生效。',
    },
    posterImage: '/images/hero-flood-threshold.jpg',
    routes: {
      global: {
        id: 'global',
        label: {
          en: 'Global Division (YouTube Unlisted)',
          zh: '全球赛区线路 (YouTube Unlisted)',
        },
        /**
         * TEAM CONFIG NOTE:
         * Paste your YouTube Unlisted embed URL below once uploaded, e.g.:
         * 'https://www.youtube-nocookie.com/embed/YOUR_VIDEO_ID?autoplay=1'
         * Leave empty string '' while editing video to display the architectural preview card cleanly.
         */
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
        /**
         * TEAM CONFIG NOTE:
         * Paste your Bilibili embed URL or direct MP4 URL below once uploaded, e.g.:
         * 'https://player.bilibili.com/player.html?bvid=BV1xxxxxxxxx&high_quality=1&danmaku=0'
         */
        embedUrl: '',
        externalUrl: '',
        statusNote: {
          en: 'Mainland China direct-play slot ready in src/config/siteConfig.ts (Bilibili HD / Cloudflare R2 MP4).',
          zh: '中国大陆免翻墙直连槽位已就绪（支持一键填入 Bilibili 高清无弹幕嵌入链或直连 MP4）。',
        },
      },
    },
    chapters: [
      {
        time: '00:00',
        seconds: 0,
        title: { en: 'Problem & Urban Urgency', zh: '极端暴雨痛点与传统沙袋局限' },
        detail: {
          en: '2025 urban entrance flooding losses & why 197 sandbags fail narrow warning windows.',
          zh: '2025 城市低洼入口内涝痛点与 197 袋沙袋的人力时间困局。',
        },
      },
      {
        time: '00:30',
        seconds: 30,
        title: { en: 'How Floodloom Works', zh: '第一性原理与 60 秒整卷展开机制' },
        detail: {
          en: '20s continuous unroll, 40s compression end-seal, buoyant crest lift & hydrostatic apron.',
          zh: '20s 铺开 + 40s 端封锚定、浮力上脊自动抬升与底裙水压自锁演示。',
        },
      },
      {
        time: '02:30',
        seconds: 150,
        title: { en: 'Validation & Testing', zh: '材料打样、水槽静水压与坡道实测' },
        detail: {
          en: '4-layer composite prototyping, 0.5 m static head seepage verification & modular seal swap.',
          zh: '四层复合结构试制、0.5m 静水压渗漏测试及可替换磨损密封条验证。',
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
          zh: '让地下车库、医院机房、商业街区与老旧社区仅凭日常值班人手即可在 60 秒内封堵 10 米关键低洼入口，大幅降低城市内涝停摆与财产损失（呼应 SDG 11.5 减少水灾经济损失）。',
        },
      },
      {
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
        number: 'SDG 13',
        title: {
          en: 'Climate Action',
          zh: '气候行动',
        },
        metric: {
          en: 'Practical Adaptation to Extreme Rainfall',
          zh: '面向极端强降雨常态化的普惠气候适应工具',
        },
        description: {
          en: 'Translates macro climate-adaptation policy into deployable last-meter protection—bridging the widening gap between intensifying convective storm frequency and fixed municipal drainage capacity.',
          zh: '在市政管网扩容难以追赶极端短时强降雨频次的现实下，提供轻量化、免土建的“最后一米”入口气候适应屏障，提升基层社区应对极端天气灾害的恢复力（SDG 13.1）。',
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
      en: 'Five student innovators rethinking flood defense from the threshold up.',
      zh: '五位青年创新者，从一道门槛重构城市暴雨应急防线。',
    },
    originTitle: {
      en: 'WHY WE BUILT FLOODLOOM',
      zh: '品牌起源与使命初心',
    },
    originStory: {
      en: 'Floodloom began after our team witnessed sudden summer cloudbursts flood urban underground garages and streetfront shops while exhausted property crews struggled to haul sandbags in rising water. Interviewing facility managers revealed a universal gap: warnings arrive in minutes, yet legacy defenses still assume hours of labor or permanent construction. Our mission is to turn emergency flood defense into an effortless sixty-second unroll.',
      zh: 'Floodloom 诞生于团队成员亲眼目睹夏季突发特大暴雨倒灌城市地下车库与临街商铺的经历——在积水迅速漫过台阶的十几分钟里，疲惫的物业人员根本来不及填装和搬运沉重的沙袋。深入走访物业与设施管理方后我们发现：预警时间以分钟计，传统防洪装备却仍停留在“人海战术”或昂贵土建改造。我们的使命，是让每一道低洼入口都拥有“一卷在旁、60 秒成坝”的从容防线。',
    },
    advisorSlot: {
      label: {
        en: 'ENGINEERING & HYDRAULIC TESTING ADVISORS',
        zh: '外部工程指导与水工测试顾问支持',
      },
      value: {
        en: 'Civil Hydraulics & Industrial Textile Prototyping Guidance · Facility Duty-Team Field Drill Partners (Configurable Advisor Slot)',
        zh: '水工流体实验与工业防水织物工艺指导顾问 · 本地商业物业汛前演练联合测试支持（可于 siteConfig.ts 随时填入具体导师姓名与机构）',
      },
    },
    /**
     * TEAM ROSTER — STRICT ORDER LOCKED:
     * #1 Liu Yuhan (Team Captain) MUST remain in first position.
     * Titles and focus descriptions for #2–#5 (#Pan Ziou, #Qin Zixi, #Li Junhan, #Du Yihang)
     * can be fine-tuned directly below to match final Conrad Challenge registration forms.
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
      // NOTE: Editable member title (#2 Pan Ziou) — adjust `role` / `focus` below anytime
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
          en: 'CAD cross-section modeling, buoyant crest & hydrostatic apron geometry, and compression end-seal joint design.',
          zh: '负责防洪毯 CAD 结构建模、浮力脊与水压底裙力学构型及受拉压紧端封接口设计。',
        },
        email: '236599067@qq.com',
      },
      // NOTE: Editable member title (#3 Qin Zixi) — adjust `role` / `focus` below anytime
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
          en: 'Hydrophobic woven composite selection, multi-cycle folding durability, flume hydrostatic pressure & seepage validation.',
          zh: '负责高密疏水织物选型、百次卷收耐折止水工艺、水槽静水压与渗漏率定量实验验证。',
        },
        email: '457119370@qq.com',
      },
      // NOTE: Editable member title (#4 Li Junhan) — adjust `role` / `focus` below anytime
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
          en: 'Official web engineering, interactive deployment simulation, visual identity system, and innovation video direction.',
          zh: '负责官方网站全栈研发、布防效率交互仿真、品牌视觉规范体系与创新视频叙事制作。',
        },
        email: 'hoshhiino@gmail.com',
      },
      // NOTE: Editable member title (#5 Du Yihang) — adjust `role` / `focus` below anytime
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
          en: 'Urban flood hazard benchmarking, facility deployment drills, UN SDG impact evaluation & operational documentation.',
          zh: '负责防洪行业基准调研、应用场景演练评估、联合国 SDG 社会环境价值测算与商业文档统筹。',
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
      { label: 'Official Domain (floodloom.us)', href: 'https://floodloom.us' },
      { label: '3D WebGL Simulation', href: '#simulation-3d' },
      { label: 'Project Contact', href: 'mailto:donliuyh@163.com' },
      { label: 'Video Showcase', href: '#video' },
    ],
    copyright: {
      en: '© 2026 Floodloom Innovation Team. All rights reserved. Patent Pending.',
      zh: '© 2026 Floodloom 创新团队保留所有权利 · 核心结构设计申请专利保护中。',
    },
  },
};

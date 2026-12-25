/**
 * Floodloom Centralized Configuration (`src/config/siteConfig.ts`)
 * -----------------------------------------------------------------------------
 * Single source of truth for bilingual EN / ZH copy, verified engineering data,
 * media paths, and team roster. Brand spelling locked strictly to `Floodloom`.
 *
 * Conrad Challenge Confidentiality Boundary:
 * Zero unit pricing, manufacturing costs, margins, funding targets,
 * chemical formulas, or proprietary tolerances.
 */

export type Language = 'en' | 'zh';

export interface FeaRevisionItem {
  id: string;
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
  photo?: string;
  role: Record<Language, string>;
  focus: Record<Language, string>;
  email: string;
}

export const siteConfig = {
  brand: {
    name: 'Floodloom',
    fullTitle: {
      en: 'Floodloom — Rapid Roll-Out Textile Flood Barrier',
      zh: 'Floodloom 防洪毯 — 整卷速展自稳式柔性防洪屏障',
    },
    tagline: {
      en: 'A roll-out flood barrier that uses incoming water to seal building entrances.',
      zh: '平时收卷待命，来水时借洪水自身力量升起并压紧门槛。',
    },
    logos: {
      lightSurface: '/assets/logo.png',
      darkSurface: '/assets/logo-on-dark.png',
    },
    contactEmail: 'donliuyh@163.com',
    websiteUrl: 'https://floodloom.us',
  },

  // Streamlined 4-anchor navigation (+ EN/中文 switch)
  navigation: [
    { id: 'product', label: { en: 'Product', zh: '产品' } },
    { id: 'innovation', label: { en: 'Technology', zh: '原理' } },
    { id: 'technology', label: { en: 'Validation', zh: '力学验证' } },
    { id: 'team', label: { en: 'Team', zh: '团队' } },
  ],

  // 1. Opening 4K Flood Hero & Unrolled R12 Product Reveal
  hero: {
    videoSrc: '/media/Overflow-4K.mp4',
    posterSrc: '/media/Overflow-4K.webp',
    questionTitle: {
      en: 'How do you keep floodwater out?',
      zh: '洪水来了，怎么守住门口？',
    },
    introLine: {
      en: 'Floodloom unrolls across your doorway and rises with the water.',
      zh: 'Floodloom 防洪毯铺在门前，随水位升起。',
    },
    scrollCue: {
      en: 'Scroll to unroll',
      zh: '向下滚动，展开防线',
    },
    videoControl: {
      pause: { en: 'Pause flood video', zh: '暂停洪水视频' },
      play: { en: 'Play flood video', zh: '播放洪水视频' },
    },
    unrolled: {
      headline: {
        en: 'A flood barrier that rises with water.',
        zh: '一张遇水升起的防洪毯。',
      },
      lead: {
        en: 'Water lifts the leading float and presses the bottom apron tight against the ground.',
        zh: '水抬起浮条，也把底裙压紧。',
      },
      cta: {
        en: 'Explore how it works',
        zh: '查看防洪原理',
      },
      productAlt: {
        en: 'Floodloom R12 structural model showing outer waterproof membrane, leading buoyant float, four-hole internal diaphragms, and ground apron',
        zh: 'Floodloom R12 产品结构模型，展示防水主膜、前缘浮条、四孔内部隔片与接地底裙',
      },
    },
  },

  // 2. El Niño Satellite Climate Context (Florence 3000x2000 master)
  climate: {
    videoSrc: '/media/Florence-3000x2000.mp4',
    posterSrc: '/media/Florence-3000x2000.webp',
    headline: {
      en: 'El Niño is reshaping rainfall.',
      zh: '厄尔尼诺正在改变降雨格局。',
    },
    body: {
      en: 'During El Niño phases, sustained warming across the central and eastern equatorial Pacific shifts atmospheric circulation and rainfall patterns—bringing heavier cloudbursts to some regions and drought to others. When sudden downpours outpace urban drainage, garages and storefronts have only minutes to seal their thresholds.',
      zh: '厄尔尼诺期间，赤道中东太平洋海水持续偏暖，改变大气环流与降雨分布——部分地区强降雨显著加剧，另一些地区则趋于干旱。当短时强降雨超过市政排水上限，地下车库与临街入口往往只有十几分钟的封堵窗口。',
    },
    learnMoreOpen: { en: 'Read rainfall & flood data', zh: '了解更多' },
    learnMoreClose: { en: 'Hide details', zh: '收起详情' },
    replayLabel: { en: 'Replay timelapse', zh: '重播延时' },
    pauseLabel: { en: 'Pause timelapse', zh: '暂停延时' },
    caption: {
      en: 'Hurricane Florence, North Atlantic, 11 September 2018. Color composite derived from NOAA GOES-16 observations.',
      zh: '飓风“佛罗伦斯”｜北大西洋，2018 年 9 月 11 日。基于 NOAA GOES-16 观测制作的彩色卫星延时。',
    },
    detailsNote: {
      en: 'Satellite imagery depicts a specific North Atlantic tropical cyclone to illustrate storm circulation; it is not attributed directly to El Niño.',
      zh: '卫星影像展示具体热带气旋的环流形态，仅作气象现象参考，不代表该飓风由厄尔尼诺直接导致。',
    },
    benchmarks: [
      {
        figure: { en: '~$23B USD', zh: '1,665.76 亿元' },
        title: {
          en: 'Direct flood & geological hazard losses in China (2025)',
          zh: '2025 年中国洪涝与地质灾害直接经济损失',
        },
        detail: {
          en: 'RMB 166.58 billion across 43 regional heavy rainfall events (China Ministry of Emergency Management, 2025).',
          zh: '约 230 亿美元，全年发生 43 次区域暴雨过程（中华人民共和国应急管理部《2025 年全国自然灾害情况》）。',
        },
      },
      {
        figure: { en: '~197 sandbags', zh: '约 197 袋沙袋' },
        title: {
          en: 'Required to build a 10 m × 0.3 m doorway wall',
          zh: '封堵 10 米宽、0.3 米高入口所需沙袋量',
        },
        detail: {
          en: 'Over 3 metric tons of wet mass to fill and haul—far beyond 1–2 on-duty staff (U.S. Army Corps of Engineers Flood Fight Manual, Sec. 2, p. 25).',
          zh: '湿重超过 3 吨，常规 1–2 名值班人员在预警时间内难以完成填装搬运（美国陆军工程兵团防洪工程手册 Sec. 2, p. 25）。',
        },
      },
      {
        figure: { en: '< 15–30 min', zh: '不足 15–30 分钟' },
        title: {
          en: 'Warning-to-threshold urban ingress window',
          zh: '城市短时强降雨从预警到漫过门槛的窗口',
        },
        detail: {
          en: 'Drainage upgrades take decades, while garage ramps and street-level shops need compact, minute-scale entry protection today (WMO / UNDRR).',
          zh: '市政管网扩容周期漫长，地下车库坡道与临街商铺急需就近收纳、分钟级展开的入口防护（WMO / UNDRR）。',
        },
      },
    ],
  },

  // 3. Product Architecture, Live 3D R12 Model, Hotspots & Deployment Comparison
  product: {
    title: {
      en: 'Unroll in a minute. Let the flood seal itself out.',
      zh: '一分钟展平，让来水自己把防线撑稳。',
    },
    lead: {
      en: 'Explore the interactive R12 8-meter storefront model—drag to orbit, switch cameras including X-ray baffle view, and scrub through roll-out to 50 cm flood lift.',
      zh: '直接体验 R12 八米街铺交互式 3D 模型——拖动旋转、切换包括透视隔片在内的 6 组视角，完整查看从铺开到 50 厘米水深抬升的全过程。',
    },
    simulation3d: {
      iframeUrl: '/demos/floodloom-r12-8m-storefront.html',
      activateButton: {
        en: 'Interact with 3D model',
        zh: '进入 3D 交互',
      },
      releaseButton: {
        en: 'Done interacting',
        zh: '退出交互以继续浏览',
      },
      fullscreenButton: {
        en: 'Open fullscreen',
        zh: '全屏查看',
      },
      disclaimer: {
        en: 'Accelerated conceptual 3D animation (8 m roll, 31 internal diaphragms at 250 mm pitch, 51.4 cm final water depth / 50 cm Point A crest). Playback duration does not represent measured field deployment time.',
        zh: '加速原理演示（概念模型，非实测数据）：8 米一体卷材、31 片 250 mm 节距隔片、末帧街侧水深 51.4 cm / A 点高度 50 cm。动画播放时长不代表实际部署耗时。',
      },
    },
    hotspotsTitle: {
      en: 'Anatomy of the R12 barrier',
      zh: 'R12 关键部件结构',
    },
    hotspotsLead: {
      en: 'Select any point on the model to inspect how each component carries hydrostatic load.',
      zh: '点击模型上的编号圆点，查看各部件如何在来水时协同受力。',
    },
    parts: [
      {
        id: 'float',
        number: '1',
        x: 59,
        y: 34,
        name: { en: 'Leading buoyant float (~6.4 cm Ø)', zh: '前缘圆柱浮条（外径约 6.4 cm）' },
        summary: {
          en: 'Mounted along the upstream intake lip (Point A), this lightweight float lifts immediately as water enters under the top membrane—raising the crest to 50 cm without electricity or pumps.',
          zh: '沿迎水前缘连接点 A 布置。积水进入膜下开口后，浮条借浮力自动带动上沿升起至 50 cm，全程无需电力或充气泵。',
        },
      },
      {
        id: 'diaphragm',
        number: '2',
        x: 42,
        y: 62,
        name: { en: 'Four-hole internal diaphragms', zh: '四椭圆孔内部柔性隔片' },
        summary: {
          en: '31 baffles spaced at 250 mm along an 8 m roll connect the top roof to the bottom apron. Four elliptical openings let floodwater equalize laterally while restraining the raised wedge profile.',
          zh: '沿 8 米防线以 250 mm 节距排布 31 片。四处椭圆开孔让水压在腔体内横向均衡流通，同时随水位升高由松弛转为拉紧锁定截面高度。',
        },
      },
      {
        id: 'reinforcement',
        number: '3',
        x: 27,
        y: 66,
        name: { en: 'One-piece wavy reinforcement', zh: '一体连续波浪加强层' },
        summary: {
          en: 'Replacing seven discrete patches with a continuous contoured reinforcement layer around the openings and lower weld end E eliminated localized tear hotspots across FEA iterations R08 to R12.',
          zh: '以环绕四孔与下焊缝端 E 的一体连续波浪加强贴片替代分散补丁，在 R08 至 R12 有限元迭代中彻底消除局部撕裂热点。',
        },
      },
      {
        id: 'apron',
        number: '4',
        x: 52,
        y: 86,
        name: { en: 'Ground apron & replaceable wear base', zh: '水压贴地底裙与可换耐磨层' },
        summary: {
          en: 'Incoming water inside the wedge presses directly down on the apron, turning flood weight into ground friction and sealing. High-wear ground strips and end gaskets replace independently without scrapping the roll.',
          zh: '进入楔形腔体的水重直接向下压紧底裙，将洪水重力转化为贴地密封与抗滑摩擦力；底部磨损条与端封胶条可像滤芯一样独立更换。',
        },
      },
    ],
    deployment: {
      title: {
        en: 'Three minutes before floodwater reaches a 10-meter entrance',
        zh: '暴雨来水前 3 分钟，10 米入口的封堵差距',
      },
      subtitle: {
        en: 'Design target: 60 s for 10 m with 2 staff (20 s continuous unroll + 40 s end-seal), or under 3 min solo for a residential doorway.',
        zh: '设计目标：2 人 60 秒完成 10 米入口布防（20 秒铺开 + 40 秒端封）；单人住宅门槛部署时间小于 3 分钟。',
      },
      checkpoints: [
        {
          seconds: 20,
          label: { en: '20 s', zh: '20 秒' },
          floodloomPct: 55,
          sandbagPct: 2,
          floodloomNote: {
            en: '10 m roll unrolled flat across threshold with zero middle joints.',
            zh: '10 米整卷连续铺展就位，消除中段拼接缝。',
          },
          sandbagNote: {
            en: '4–6 staff opening storage and staging empty bags (~4 of 197 placed).',
            zh: '4–6 人刚搬出沙袋，仅码放约 4 / 197 袋。',
          },
        },
        {
          seconds: 60,
          label: { en: '60 s', zh: '60 秒' },
          floodloomPct: 100,
          sandbagPct: 5,
          floodloomNote: {
            en: 'Both wall end-seals locked (design target). Ready to rise automatically on water contact.',
            zh: '双端侧墙压紧锁扣完成（设计目标），遇水即自动抬升挡水。',
          },
          sandbagNote: {
            en: 'Roughly 10 of 197 sandbags placed; 95% of entrance remains open.',
            zh: '仅码放约 10 / 197 袋，95% 门幅仍完全敞开。',
          },
        },
        {
          seconds: 180,
          label: { en: '180 s', zh: '180 秒' },
          floodloomPct: 100,
          sandbagPct: 12,
          floodloomNote: {
            en: '10 m ramp sealed for 2 minutes; even a solo homeowner has finished sealing a doorway.',
            zh: '10 米车库入口已封堵待命 2 分钟，单人住宅门口也已完全密封。',
          },
          sandbagNote: {
            en: 'Only ~23 of 197 bags stacked (< 12%) as surge reaches 50 cm.',
            zh: '仅堆筑约 23 / 197 袋（不足 12%），积水已漫过敞口。',
          },
        },
      ],
    },
    comparison: {
      title: { en: 'Operational comparison', zh: '实战运维对比' },
      note: {
        en: 'Non-confidential operational metrics only; commercial pricing excluded per Conrad Challenge rules.',
        zh: '仅对比部署、场地与可持续运维表现，按康莱德竞赛规范不含商业报价。',
      },
      columns: {
        dimension: { en: 'Dimension', zh: '对比维度' },
        floodloom: { en: 'Floodloom', zh: 'Floodloom 防洪毯' },
        sandbags: { en: 'Sandbags', zh: '传统沙袋' },
        rigid: { en: 'Rigid Panels / Fixed Gates', zh: '刚性拼板 / 固定防洪闸' },
      },
      rows: [
        {
          dimension: { en: 'Deployment speed (10 m)', zh: '10 米入口耗时' },
          floodloom: { en: '60 s target (20 s unroll + 40 s seal) · < 3 min solo doorway', zh: '60 秒设计目标（20s 展平 + 40s 端封）· 单人门槛 < 3 分钟' },
          sandbags: { en: '45–90+ min (~197 bags for 10 m × 0.3 m, USACE)', zh: '45–90 分钟以上（10 m × 0.3 m 约需 197 袋，USACE）' },
          rigid: { en: '15–35 min piecewise hauling and joint locking', zh: '15–35 分钟逐块搬运与多接缝锁紧' },
        },
        {
          dimension: { en: 'Crew size', zh: '所需人力' },
          floodloom: { en: '1–2 everyday duty staff', zh: '1–2 名现有值班人员' },
          sandbags: { en: '4–8+ people continuous hauling', zh: '4–8 人以上高强度搬运' },
          rigid: { en: '2–4 trained personnel', zh: '2–4 名专职人员' },
        },
        {
          dimension: { en: 'Weight & storage', zh: '重量与收纳' },
          floodloom: { en: '2.5 kg/m compact roll stored beside entrance', zh: '2.5 kg/m 紧凑卷收，立放于入口旁' },
          sandbags: { en: '3,000+ kg wet mass; bulky dry storage', zh: '湿重逾 3 吨，占用大量干燥库房' },
          rigid: { en: '~6.78 kg/m stacked units or permanent wall frames', zh: '约 6.78 kg/m 刚性堆叠件，或永久占用门框净宽' },
        },
        {
          dimension: { en: 'Site footprint', zh: '场地与土建' },
          floodloom: { en: 'Compact apron; zero civil excavation; linkable', zh: '紧凑底裙，免开挖土建，支持多卷串联' },
          sandbags: { en: 'Wide pyramid base; seepage between bags', zh: '宽底金字塔堆叠，袋间渗漏高' },
          rigid: { en: 'Masonry retrofit for fixed gates; ~2 m apron for conventional soft dams', zh: '固定闸需墙体施工；传统水驱软坝 0.5 m 防护需约 2 m 前裙' },
        },
        {
          dimension: { en: 'Reuse & maintenance', zh: '复用与维护' },
          floodloom: { en: '100+ cycles (design target); replaceable wear strips & end gaskets', zh: '设计目标 100+ 次复用；底部磨损条与端封胶条可单独替换' },
          sandbags: { en: 'Single-use; sewage-soaked landfill waste', zh: '一次性消耗，吸满污水后沦为污染固废' },
          rigid: { en: 'Reusable, but damaged panels require whole-unit replacement', zh: '可复用，但磕碰变形后需整件更换' },
        },
      ],
    },
  },

  // 4. First-Principles Innovation (Single-focus interactive cross-section)
  innovation: {
    title: {
      en: 'Five physical mechanisms working as one continuous textile.',
      zh: '五个物理机制，集成于一卷柔性织物。',
    },
    lead: {
      en: 'Instead of stacking heavy mass to resist water horizontally, Floodloom channels water inside its wedge chamber so hydrostatic pressure does the anchoring.',
      zh: '不再靠人工堆砌吨级重物硬抗水流推力，而是主动引水进入楔形腔体，让水的重力完成贴地锚固。',
    },
    mechanisms: [
      {
        id: 'buoyancy',
        title: { en: 'Buoyant lift activation', zh: '浮力自动启动' },
        metric: { en: '50 cm target crest height', zh: '50 cm 目标挡水高度' },
        body: {
          en: 'As oncoming water enters beneath the upstream lip, the ~6.4 cm cylindrical float rises passively with the water surface—eliminating pumps, power supplies, or manual inflation.',
          zh: '积水进入迎水开口后，约 6.4 cm 的前缘圆柱浮条随水位同步浮起，自动撑开挡水高度，无需任何电源或充气设备。',
        },
      },
      {
        id: 'pinning',
        title: { en: 'Hydrostatic ground pinning', zh: '水压自锁贴地' },
        metric: { en: '0.5 m / 4 h hold · ≤ 0.5 L/min·m (Design target)', zh: '0.5 m 静水保持 4 小时 · 渗漏 ≤ 0.5 L/min·m（设计目标）' },
        body: {
          en: 'Water filling the internal wedge exerts uniform downward pressure across the bottom apron, increasing friction and micro-sealing against concrete or asphalt as flood depth rises.',
          zh: '涌入楔形腔体的水体对底裙施加均匀向下的静水压力：水位越高，底裙与地面贴合越紧密，抗滑摩擦力越强。',
        },
      },
      {
        id: 'diaphragm',
        title: { en: 'Internal four-hole diaphragm support', zh: '内部四孔隔片支撑' },
        metric: { en: '31 baffles at 250 mm pitch (8 m model)', zh: '8 米模型内设 31 片 250 mm 节距隔片' },
        body: {
          en: 'Flexible diaphragms tie the top membrane to the ground apron. Four elliptical cutouts allow lateral water equalization while transitioning from slack to uniformly taut under lift.',
          zh: '柔性隔片上下焊接连接主膜与底裙。四处椭圆开孔让腔内水压横向贯通均衡，同时在浮条升起后由松弛转为张紧，精准锁定截面姿态。',
        },
      },
      {
        id: 'endseal',
        title: { en: 'Modular compression end-seal', zh: '模块化压紧端封' },
        metric: { en: '40 s dual-end anchoring (Design target)', zh: '40 秒双端锁紧（设计目标）' },
        body: {
          en: 'Tension-maintained end brackets compress soft gaskets cleanly against left and right doorway walls—requiring zero permanent ground trenches and allowing rolls to link across wide spans.',
          zh: '受拉保压端封支架将弹性密封条紧压于入口两侧墙体，免开挖地面滑槽，并支持多卷无缝串联以覆盖超宽车库坡道。',
        },
      },
      {
        id: 'wear',
        title: { en: 'Replaceable wear base & IP protection', zh: '耐磨可换结构与专利保护' },
        metric: { en: '100+ reuse cycles (Design target) · Patent Pending', zh: '设计目标 100+ 次复用 · 核心结构申请专利中' },
        body: {
          en: 'Rough pavement abrades ground-contact zones first. Sacrificial bottom wear strips and end gaskets detach and swap independently like water-filter cartridges, extending the life of the structural roll. Proprietary coating formulas and weld tolerances remain confidential.',
          zh: '粗糙路面最先磨损接地部位。底部止水耐磨条与端封胶条采用类滤芯式可拆换结构，局部磨损无需报废整卷主体。具体疏水配方与热合公差按竞赛规范保密不予披露。',
        },
      },
    ],
  },

  // 5. Structural Mechanics & Real R04 -> R12 FEA Validation
  technology: {
    title: {
      en: '82.3% lower peak stress across eight structural revisions.',
      zh: '八轮有限元力学迭代，隔片峰值应力降低 82.3%。',
    },
    lead: {
      en: 'From initial three-slot R04 to final four-elliptical-hole R12, every ligament width, reinforcement contour, and lower weld termination was validated in 2D plane-stress FEA (mesh refined from 4.0 mm to 2.2 mm).',
      zh: '从最初的三孔方案 R04 到定型的四椭圆孔一体加强构型 R12，每一处开孔曲率、加强层边界与下焊缝末端，均经过二维平面应力有限元定量验证（网格从 4.0 mm 细化至 2.2 mm）。',
    },
    headlineMetrics: [
      {
        label: { en: 'Vertical tension peak ratio', zh: '均匀竖向受拉峰值应力比' },
        before: '8.43',
        after: '1.493',
        delta: '−82.3%',
      },
      {
        label: { en: '+25% upstream pull peak', zh: '+25% 上游斜拉峰值应力比' },
        before: '12.47',
        after: '2.425',
        delta: '−80.6%',
      },
      {
        label: { en: 'Lower weld end E ratio', zh: '下焊缝末端 E 应力比' },
        before: '8.43',
        after: '0.78',
        delta: '−90.7%',
      },
    ],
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
        fromRev: 'R04',
        toRev: 'R05',
        image: '/images/fea-01-r04-r05.png',
        meshSize: '4.0 mm nominal mesh',
        title: {
          en: 'R04 → R05: Three openings to four openings with rear corner patch',
          zh: 'R04 → R05：三孔改四孔并增设后缘加强贴片',
        },
        verticalChange: '8.43 → 2.62 (−68.9%)',
        pullChange: '12.47 → 4.39 (−64.8%)',
        weldEndChange: 'E: 8.43 → 2.41 (−71.4%)',
        insight: {
          en: 'Original three-opening R04 concentrated stress sharply at lower weld end E (8.43 vertical / 12.47 inclined). Rebalancing into four openings with a rear reinforcement patch cut peak stress by nearly 70%.',
          zh: '初代三孔构型 R04 在下焊缝末端 E 出现严重应力集中（竖向 8.43 / 斜拉 12.47）。调整为四孔均载并在下游角部补强后，峰值应力一步降低约 70%。',
        },
      },
      {
        id: 'r05-r06',
        fromRev: 'R05',
        toRev: 'R06',
        image: '/images/fea-02-r05-r06.png',
        meshSize: '4.0 mm nominal mesh',
        title: {
          en: 'R05 → R06: Rebalanced diaphragm ligament proportions',
          zh: 'R05 → R06：隔片承力韧带宽度重构',
        },
        verticalChange: '2.62 → 2.16 (−17.6%)',
        pullChange: '4.39 → 3.53 (−19.6%)',
        weldEndChange: 'E: 2.41 → 1.75 (−27.4%)',
        insight: {
          en: 'Re-proportioning ligament bridges equalized vertical tension across H2, H3, and H4 (2.14 / 2.16 / 2.12) and reduced inclined peak from 4.39 to 3.53.',
          zh: '重新分配孔间韧带比例，使 H2/H3/H4 竖向应力高度均衡（2.14 / 2.16 / 2.12），斜拉峰值由 4.39 降至 3.53。',
        },
      },
      {
        id: 'r06-r07',
        fromRev: 'R06',
        toRev: 'R07',
        image: '/images/fea-03-r06-r07.png',
        meshSize: '4.0 mm nominal mesh',
        title: {
          en: 'R06 → R07: Straight slots replaced by elliptical openings',
          zh: 'R06 → R07：直边槽孔升级为连续曲率椭圆孔',
        },
        verticalChange: '2.16 → 1.99 (−7.9%)',
        pullChange: '3.53 → 3.31 (−6.2%)',
        weldEndChange: 'E: 1.75 → 1.67 (−4.6%)',
        insight: {
          en: 'Continuous-curvature elliptical cutouts eliminated corner transitions, bringing vertical peak stress below 2.0 for the first time (1.99).',
          zh: '以连续曲率椭圆孔取代直边跑道孔，消除圆角曲率突变，竖向峰值应力比首次低于 2.0（降至 1.99）。',
        },
      },
      {
        id: 'r07-r08',
        fromRev: 'R07',
        toRev: 'R08',
        image: '/images/fea-04-r07-r08.png',
        meshSize: '4.0 mm nominal mesh',
        title: {
          en: 'R07 → R08: Seven separate patches merged into one-piece reinforcement',
          zh: 'R07 → R08：七片分散补丁合并为一体连续波浪加强层',
        },
        verticalChange: '1.99 → 1.75 (−12.1%)',
        pullChange: '3.31 → 2.91 (−12.1%)',
        weldEndChange: 'E: 1.67 → 1.17 (−29.9%)',
        insight: {
          en: 'Replacing seven separate patches with a single wavy reinforcement contour eliminated stiffness jumps between patches, cutting inclined peak below 3.0 (2.91) and weld-end E stress by nearly 30%.',
          zh: '合并七块分散补丁为一体连续波浪加强层，消除补丁边界刚度阶跃，斜拉峰值首次跌破 3.0（2.91），焊缝端 E 应力再降近 30%。',
        },
      },
      {
        id: 'r09-r10',
        fromRev: 'R09',
        toRev: 'R10',
        image: '/images/fea-05-r09-r10.png',
        meshSize: '2.8 mm refined mesh',
        title: {
          en: 'R09 → R10: Fold-back relief verified at 2.8 mm mesh',
          zh: 'R09 → R10：折边释放优化与 2.8 mm 加密网格复核',
        },
        verticalChange: '1.70 → 1.66 (−2.4%)',
        pullChange: '2.82 → 2.69 (−4.6%)',
        weldEndChange: 'E: 1.01 → 0.97',
        insight: {
          en: 'At finer 2.8 mm mesh resolution, tuned fold-back relief pushed lower weld end E below nominal tensile stress (0.97) with evenly balanced H1–H4 peaks.',
          zh: '网格细化至 2.8 mm 后优化折边与开孔应力释放，使下焊缝端 E 首次低于 1.0 名义应力基准（0.97），四孔峰值趋于均衡。',
        },
      },
      {
        id: 'r11-r12',
        fromRev: 'R11',
        toRev: 'R12',
        image: '/images/fea-06-r11-r12.png',
        meshSize: '2.2 mm fine mesh · 3 load cases',
        title: {
          en: 'R11 → R12: Final openings, lower weld & graded flood load check',
          zh: 'R11 → R12：终版开孔与下焊缝定型 + 三工况梯度载荷复核',
        },
        verticalChange: '1.622 → 1.493 (−8.0%)',
        pullChange: '2.605 → 2.425 (−6.9%)',
        weldEndChange: 'E: 0.93 → 0.78 (−16.1%)',
        gradedNote: {
          en: 'Case 03 graded load (increasing toward rear) + 25% upstream pull: peak 2.997 → 2.790 (E zone 2.89 → 2.60).',
          zh: '工况 03（向后递增梯度载荷 + 25% 上游拉力）：峰值由 2.997 降至 2.790（E 区 2.89 → 2.60）。',
        },
        insight: {
          en: 'Verified at 2.2 mm mesh across three load cases including rearward-increasing graded load, R12 reaches 1.493 vertical peak and 0.78 lower weld end E—an 82.3% reduction from R04.',
          zh: '在 2.2 mm 细化网格下通过全部三组工况（含向后递增的梯度水压载荷），R12 将竖向峰值锁定在 1.493、焊缝端 E 降至 0.78，较 R04 累计降幅达 82.3%。',
        },
      },
    ] as FeaRevisionItem[],
    methodologyNote: {
      en: 'Simulation scope & limits: 2D plane-stress models report dimensionless maximum principal tensile stress divided by nominal tensile stress (area-weighted over 10 mm radius; fixed lower edge; fully bonded layers; excludes weld peeling and dynamic flood impact). Colorbar scales differ between R04–R05 (0–13) and R08–R12 (0–3.5), so numeric callouts provide the exact comparison.',
      zh: '模拟条件与边界说明：二维平面应力模型输出无量纲最大主拉应力与名义拉应力之比（10 mm 半径面积加权平均，下缘固定，假定层间完全贴合，不含焊缝剥离与动态水力冲击模型）。R04–R05 色标上限为 13，R08–R12 色标上限为 3.5，对比时以图中定量标注数值为准。',
    },
  },

  // 6. Innovation Video (Automatically hidden on live page while embedUrl is empty — zero broken controls!)
  video: {
    routes: {
      global: { embedUrl: '', label: { en: 'Global (YouTube)', zh: '全球线路 (YouTube)' } },
      china: { embedUrl: '', label: { en: 'Mainland China (Bilibili)', zh: '中国大陆线路 (Bilibili)' } },
    },
  },

  // 7. UN Sustainable Development Goals
  sdg: {
    title: {
      en: 'Resilience without single-use flood waste.',
      zh: '构筑社区防洪韧性，而不制造一次性灾后固废。',
    },
    goals: [
      {
        code: 'SDG 11',
        title: { en: 'Sustainable Cities and Communities', zh: '可持续城市和社区' },
        impact: { en: '60 s / 10 m entry readiness (Design target)', zh: '60 秒 / 10 米入口快速备灾（设计目标）' },
        description: {
          en: 'Enables everyday staff at residential garages, clinics, and ground-floor businesses to seal critical low entrances before floodwater disrupts power and operations.',
          zh: '让社区物业、医院机房与临街商铺仅凭日常值班人手即可在短预警窗口内封堵低洼入口，降低内涝停摆风险。',
        },
      },
      {
        code: 'SDG 12',
        title: { en: 'Responsible Consumption and Production', zh: '负责任消费和生产' },
        impact: { en: '~197 single-use sandbags displaced per 10 m', zh: '每 10 米防线替代约 197 袋一次性沙袋' },
        description: {
          en: 'Replaces tons of sewage-soaked disposable sandbags with a reusable textile barrier whose bottom wear strips and end seals swap modularly rather than scrapping the whole unit.',
          zh: '以可百次循环复用（设计目标）且易损底条可独立替换的织物卷材，替代每次暴雨后吸满污水的数吨废弃沙袋。',
        },
      },
      {
        code: 'SDG 13',
        title: { en: 'Climate Action', zh: '气候行动' },
        impact: { en: 'Zero-excavation last-meter climate adaptation', zh: '免土建的“最后一米”气候适应装备' },
        description: {
          en: 'Bridges the decades-long gap between intensifying extreme rainfall and municipal drainage upgrades with compact, deployable building-level protection.',
          zh: '在市政管网扩容周期难以追上极端暴雨频率的当下，为建筑入口提供轻量化、可即刻落地的适应性防线。',
        },
      },
    ],
  },

  // 8. Team Story & Roster (Zero developer placeholders; Captain #1 first)
  team: {
    title: {
      en: 'Built by five students who saw sandbags arrive too late.',
      zh: '五位学生创新者，希望在暴雨来临前把防线留给现场的人。',
    },
    originStory: {
      en: 'Floodloom started after our team watched sudden summer downpours flood urban underground garages and street-level shops while duty staff struggled to haul heavy sandbags in rising water. Across eight finite-element revisions (R04 to R12), we set out to engineer a continuous textile roll light enough for one or two people to unroll in a minute—and strong enough to let the flood itself hold the seal.',
      zh: 'Floodloom 源于我们亲眼目睹夏季突发暴雨倒灌地下车库与临街商铺的经历——积水在十几分钟内漫过台阶，值班人员根本来不及填装和搬运沉重的沙袋。历经 R04 至 R12 八轮有限元力学迭代，我们希望做一卷一两个人一分钟就能展平、靠洪水自重压紧地面的可靠防线。',
    },
    members: [
      {
        id: 'liu-yuhan',
        order: '01',
        nameEn: 'Liu Yuhan',
        nameZh: '刘羽翰',
        isCaptain: true,
        photo: '/images/team/liu-yuhan.jpg',
        role: {
          en: 'Strategy & System Coordination',
          zh: '总体战略与系统统筹',
        },
        focus: {
          en: 'System architecture, Conrad Challenge roadmap, facility interviews, and cross-disciplinary integration.',
          zh: '总体架构规划、赛事推进、物业场景调研及跨学科协同统筹。',
        },
        email: 'donliuyh@163.com',
      },
      {
        id: 'pan-ziou',
        order: '02',
        nameEn: 'Pan Ziou',
        nameZh: '潘子鸥',
        photo: '/images/team/pan-ziou.jpg',
        role: {
          en: 'Product Design & Mechanical Engineering',
          zh: '产品设计与机械结构工程',
        },
        focus: {
          en: 'R04–R12 3D CAD diaphragm geometry, buoyant crest mechanics, and compression end-seal hardware.',
          zh: 'R04–R12 隔片三维结构建模、浮条与底裙构型及压紧式端封设计。',
        },
        email: '236599067@qq.com',
      },
      {
        id: 'qin-zixi',
        order: '03',
        nameEn: 'Qin Zixi',
        nameZh: '秦子溪',
        photo: '/images/team/qin-zixi.jpg',
        role: {
          en: 'Materials & Structural Validation',
          zh: '材料工程与力学验证',
        },
        focus: {
          en: '2D plane-stress FEA optimization, hydrophobic coated textile evaluation, and seepage testing.',
          zh: '二维平面应力有限元分析迭代、疏水织物选型与耐折止水验证。',
        },
        email: '457119370@qq.com',
      },
      {
        id: 'li-junhan',
        order: '04',
        nameEn: 'Li Junhan',
        nameZh: '李俊翰',
        photo: '/images/team/li-junhan.jpg',
        role: {
          en: 'Digital Systems & Interactive Visualization',
          zh: '数字系统与交互视觉工程',
        },
        focus: {
          en: 'Web engineering, R12 interactive WebGL visualization, brand system, and visual storytelling.',
          zh: '官网前端工程、R12 交互式 3D 演示、品牌视觉体系与影像叙事。',
        },
        email: 'hoshhiino@gmail.com',
      },
      {
        id: 'du-yihang',
        order: '05',
        nameEn: 'Du Yihang',
        nameZh: '杜亦航',
        photo: '/images/team/du-yihang.jpg',
        role: {
          en: 'Operations, Research & Sustainability Impact',
          zh: '场景调研与可持续发展评估',
        },
        focus: {
          en: 'Urban flood-risk benchmarking, deployment drill planning, and UN SDG impact documentation.',
          zh: '城市洪涝基准数据调研、现场部署演练评估与 SDG 影响分析。',
        },
        email: 'duyihang1314@outlook.com',
      },
    ] as TeamMember[],
  },

  // 9. Footer & Accurate Footage Provenance
  footer: {
    declaration: {
      en: 'Official project showcase for the Conrad Challenge. Public technical descriptions exclude confidential manufacturing parameters and commercial pricing.',
      zh: '康莱德创新挑战赛（Conrad Challenge）Floodloom 参赛团队官方展示。为遵守竞赛保密规范，公开资料不含核心工艺参数与商业定价。',
    },
    mediaCredits: {
      en: 'Opening flood footage: Engin Akyurt (Pexels License), depicting environmental river overflow only—not a Floodloom field test. Satellite timelapse: independent color composite derived from NOAA GOES-16 ABI L2 CMIPC observations of Hurricane Florence (11 September 2018, 17:12–20:47 UTC); not an official NOAA release and implies no agency endorsement.',
      zh: '首屏洪水影像：Engin Akyurt（Pexels License），仅表现真实洪水环境，不代表 Floodloom 实际挡水试验。卫星风暴延时：基于 NOAA GOES-16 ABI L2 CMIPC（2018 年 9 月 11 日 17:12–20:47 UTC）观测数据独立合成制作的飓风“佛罗伦斯”彩色影像，并非 NOAA 官方发行视频，亦不暗示机构背书。',
    },
    links: [
      { label: { en: 'Product & 3D', zh: '产品与 3D 演示' }, href: '#product' },
      { label: { en: 'How It Works', zh: '防洪原理' }, href: '#innovation' },
      { label: { en: 'FEA Validation', zh: '力学验证' }, href: '#technology' },
      { label: { en: 'Team', zh: '团队成员' }, href: '#team' },
    ],
    copyright: {
      en: '© 2026 Floodloom. Patent Pending.',
      zh: '© 2026 Floodloom 团队。核心结构申请专利保护中。',
    },
  },
};

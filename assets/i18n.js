/* ============================================================
   航运派 Trans Pi · 中英界面切换引擎
   ------------------------------------------------------------
   用法（在 HTML 中）：
     · 纯文本元素：  <h2 data-i18n="books_title">潮汐漫读</h2>
     · 含 <br> 等：  <p data-i18n-html="hero_sub">深耕…<br />以专业…</p>
     · 文档标题：    <title data-i18n-title="title_index">…</title>
     · 切换按钮：    <button class="lang-btn" data-lang="zh">中</button>
   语言来源优先级：URL ?lang=zh|en  >  localStorage('tp-lang')  >  默认中文
   只翻译界面骨架；文章正文/书目条目/工具内部界面保持中文。
   ============================================================ */
(function () {
  'use strict';

  var DICT = {
    zh: {
      /* ---- 共享骨架 ---- */
      brand_nav: '航运派',
      brand_footer: '航运派',
      skip_link: '跳转到主内容',
      nav_menu: '导航菜单',
      nav_about: '关于',
      nav_column: '专栏',
      nav_lantern: 'AI 拾光阁',
      nav_books: '潮汐漫读',
      nav_tools: '实用工具',
      nav_contact: '联系',
      foot_about: '关于 William',
      foot_subscribe: '专栏订阅',
      foot_coop: '商务合作',
      foot_tagline: '传递资讯，更传递价值',
      foot_qr: '微信扫码 · 关注「航运派」公众号',
      foot_copy: '© 2026 航运派（Trans Pi）. 保留所有权利。',
      foot_legal1: '本网站原创的文字、图表与版式设计之著作权均归「航运派」及其主理人William 所有；未经书面授权，不得以任何形式转载、摘编或用于商业用途。',
      foot_legal2: '本站所引用的法规、政策原文均已注明来源，其著作权归原作者或相关官方机构所有；一切以官方发布的最新版本为准。',

      /* ---- 返回链接 ---- */
      back_home: '← 返回首页',
      back_column: '← 返回 · 专栏',
      back_tools: '← 返回 · 实用工具',
      back_lantern: '← 返回 · AI 拾光阁',
      back_knowledge: '← 返回 · 航运知识库',
      back_insight: '← 返回 · 行业洞察分析',
      back_site: '← 返回 航运派 Trans Pi',

      /* ---- 首页 Hero ---- */
      hero_tag: '国际航运物流专家',
      hero_sub: '深耕货代物流领域<br />以专业深度构建航运知识体系',
      slogan: '传递资讯，更传递价值',
      hero_cta1: '了解我的专栏',
      hero_cta2: '联系合作',

      /* ---- 专业背景与核心领域 ---- */
      about_title: '专业背景与核心领域',
      about_desc: '聚焦各航线的深度研究与实操经验沉淀',
      card_knowledge: '航运知识库',
      card_knowledge_d: '系统性梳理航运物流知识框架，打造可复用的方法论与最佳实践',
      card_insight: '行业洞察分析',
      card_insight_d: '追踪运价波动、港口动态与政策变化，提供具有前瞻性的市场解读',
      card_ieepa: '美国 IEEPA 关税时间线',
      card_ieepa_d: '2025–2026 年 IEEPA 关税从开征、法院裁决、最高法院审理到 CAPE 大规模退款的完整时间脉络，一键读懂关键节点',
      card_eu: '欧盟海关与关税法规',
      card_eu_d: 'UCC 法典、2026 海关改革、电商低值包裹新政与 AEO 认证——官方原文源 + 结构化速查，合规要点一图读懂',
      card_trade: '贸易协定专题',
      card_trade_d: 'RCEP、USMCA、CPTPP 三大协定的关税减让与原产地规则要点，官方原文源 + 结构化速查，一页读懂优惠关税怎么拿',
      card_hazmat: '美国 DOT 危险品法规',
      card_hazmat_d: 'PHMSA 危险品运输法规（HMR / 49 CFR）的框架、9 大类分类、危险信息传递与锂电池专项，官方原文源 + 结构化速查',

      /* ---- 实用工具 ---- */
      tools_title: '实用工具',
      tools_desc: '为航运从业者与 AI 爱好者整理的即开即用工具：世界时区对照、主流船公司直达、中国沿海主要港口业务操作 / 查询平台导航、货代报价单生成器、航运术语表中英对照、常用单位换算、实时汇率换算与文件批量重命名',
      tool_quote: '货代报价单生成器',
      tool_quote_d: '海运整柜 / 拼箱、空运、铁路与全程物流报价一键生成，支持多币种、Logo、条款与导出 PDF，专业又省时',
      tool_worldtime: '世界时间',
      tool_worldtime_d: '上海、新加坡、鹿特丹、洛杉矶等核心航运城市实时本地时间对照，跨时区沟通不再算错点',
      tool_carriers: '常见船公司查询链接',
      tool_carriers_d: 'Maersk、MSC、CMA CGM、中远海运、长荣等主流船公司官网直达，查船期、运价与提单一站搞定',
      tool_ports: '中国沿海港口平台导航',
      tool_ports_d: '环渤海、长三角、东南沿海、珠三角主要港口官方业务操作与查询平台一站直达：电子放箱、VGM、提货单、船期箱货查询、报关申报',
      tool_glossary: '航运术语表 · 中英对照',
      tool_glossary_d: '805 条航运核心术语中英文对照与释义，支持英文缩写、中文名称或释义关键词实时搜索，A–Z 字母索引快速定位，阅读本专栏文章时的随手速查工具',
      tool_units: '单位换算',
      tool_units_d: '货代物流常用单位一键互转：重量 kg↔lb、体积 CBM↔CBF、长度 英寸↔厘米、温度 ℃↔℉，输入即出结果、可交换单位',
      tool_fx: '实时汇率换算',
      tool_fx_d: '美元、人民币、欧元、港币、日元等 19 种货币一键互转，汇率来自公开接口的真实市场参考价，输入即出结果、可双向换算与交换',

      /* ---- AI 拾光阁 ---- */
      lantern_title: 'AI 拾光阁',
      lantern_subtitle: '一盏灯，照见 AI 的入门之路',
      lantern_desc: '很多朋友想学 AI，却常常苦恼文章如潮，术语如雾，越看越散。于是有了 AI 拾光阁——不教你一次看尽所有，只把散落的知识，收成几条可走的路：从概念到工具，从提问到取舍，一程一程，陪你走。先拾一束光，便是出发。',
      lantern_glossary_title: 'AI 术语表 · 中英对照',
      lantern_glossary_desc: '覆盖基础概念、大模型、提示工程到应用落地，中英双语释义，支持实时搜索与 A–Z 字母索引，随时查词不迷路。',
      lantern_glossary_go: '查看 AI 术语表 →',
      lantern_art1_title: 'AI 幻觉：机器也会「一本正经地胡说」',
      lantern_art1_desc: '为什么 AI 会编造看似合理的错误？如何识别与防范，学会和它共存。',
      lantern_art2_title: 'AI 版权风险：谁拥有机器写出来的东西？',
      lantern_art2_desc: '训练数据侵权、生成内容权属与「风格」边界，全球法规怎么看。',
      lantern_art3_title: 'AI 隐私边界：便利的尽头是数据吗？',
      lantern_art3_desc: '输入泄露、训练反推、提示注入三类风险，个人与企业如何守住边界。',
      lantern_art4_title: '什么是世界模型：AI 心里的"小世界"',
      lantern_art4_desc: '从"在梦里学开车"到 Genie、Cosmos、World Labs，看 AI 如何认识并预演物理世界。',
      lantern_art5_title: '第一次接入 API：写给普通人的困惑地图',
      lantern_art5_desc: '从申请密钥到把 Kimi 接入 WorkBuddy，全程不写代码，陪你走完第一次接入的路。',
      lantern_art6_title: '国内外主要大模型：一张地图，认识群星',
      lantern_art6_desc: 'GPT、Claude、Kimi、DeepSeek……不谈跑分，陪你认一认这片星空，看清谁是谁、谁擅长什么。',
      lantern_art7_title: '什么是 DeepSeek Harness：给大模型套上「马具」',
      lantern_art7_desc: '它不是模型，是让模型干活的底座。一切皆插件、全程留痕，附官方安全提醒。',
      lantern_art_go: '阅读全文 →',
      lantern_c1: '先懂它是什么',
      lantern_c1_d: '不写代码也能读懂：大模型究竟在做什么、擅长什么、又会在哪儿一本正经地说错。先把地基打稳，再谈用法。',
      lantern_c2: '再学会怎么用',
      lantern_c2_d: '从日常最省力的场景切入——写邮件、读长文、整理表格、查资料，一步步跟着做，用完就能上手。',
      lantern_c3: '关键在怎么问',
      lantern_c3_d: '同一件事，问法不同结果天差地别。这里整理可复用的提问结构与提示词模板，也讲怎么辨别答案的真假。',
      lantern_c4: '最后想清去向',
      lantern_c4_d: 'AI 会改变什么、又不会改变什么；哪些能力值得长期投入，哪些只是阶段性热闹。留一点时间，把判断也学会。',

      /* ---- 潮汐漫读 ---- */
      books_title: '潮汐漫读',
      books_subtitle: '随潮汐展卷，于书页远航',
      books_desc: '潮汐漫读，是属于航运人的书单自留地。这里既有集装箱革命、全球海运图景、航运先驱传记等行业经典，也收纳人文、历史与科幻佳作。不必只读海图与单证，在潮起潮落间慢读，于文字里看见更辽阔的世界。',
      books_more: '查看全部书目 →',
      books_page_desc: '潮汐漫读，是属于航运人的书单自留地。这里既有集装箱革命、全球海运图景、航运先驱传记等行业经典，也收纳人文、历史与科幻佳作。不必只读海图与单证，在潮起潮落间慢读，于文字里看见更辽阔的世界。',
      books_note: '以上为个人阅读推荐，书目信息与版本以出版社及官方最新公告为准；书目会不定期补充与调整。',

      /* ---- 数据说话 ---- */
      metrics_title: '数据说话',
      metric_years: '年行业深耕',
      metric_clients: '服务客户数',
      metric_articles: '专业文章',
      metric_satisfaction: '客户满意度',

      /* ---- 航运现场 ---- */
      gallery_title: '航运现场 · 实景记录',

      /* ---- 关于页 ---- */
      about_hero_title: '航运派 · William',
      about_hero_sub: '随潮汐展卷，于书页远航',
      about_brand_title: '航运派 · 品牌主张',
      about_pi_caption: '无限的可能性 · 永恒的探索',
      about_qr_title: '微信扫码 · 关注「航运派」',
      about_qr_sub: '公众号同步更新<br />航运洞察与实操笔记',
      about_expert_title: 'William · 专家简介',

      /* ---- 列表页 ---- */
      knowledge_title: '航运知识库',
      knowledge_desc: '系统性梳理航运物流知识框架，打造可复用的方法论与最佳实践。每一篇文章都是一次知识的沉淀，每一次阅读都是一次新的探索。',
      title_ctpat: 'CTPAT 持牌报关行名单 · 航运派 Trans Pi',
      ctpat_h1: 'CTPAT 持牌报关行名单',
      ctpat_sub: '美国海关 CBP「海关—商贸反恐伙伴计划」（CTPAT）已通过验证的报关行（Customs Broker）公开名录，含备案代码、公司名、所在城市、州与联系电话。支持按公司名 / 城市 / 备案代码实时搜索，并可按州筛选。',
      ctpat_ph: '搜索公司名 / 城市 / Filer Code / 电话',
      ctpat_count: '家',
      ctpat_th_filer: '备案代码',
      ctpat_th_name: '公司名称',
      ctpat_th_city: '城市',
      ctpat_th_state: '州',
      ctpat_th_phone: '电话',
      ctpat_empty: '没有匹配的报关行，换个关键词试试。',
      ctpat_note: '本页内容最近更新于：<b>2026-11-25</b>，数据源于 CBP 官网公开信息。最新名单请以 CBP 官网公布为准。',
      title_portdir: '全球港口中英文名称名录 · 航运派 Trans Pi',
      portdir_h1: '全球港口中英文名称名录',
      portdir_sub: '依据劳氏日报（Lloyd’s List）《One Hundred Container Ports 2026》及港口圈 2025 年全球百大集装箱港口榜单整理，收录全球 102 个主要海运集装箱港口的中文名与英文名，按九大区域分组。榜单中的「西北海港联盟」按成员拆分为西雅图港与塔科马港。仅列港口本体，不按吞吐量排名，支持中英文实时搜索与区域筛选。',
      portdir_ph: '搜索港口中文名 / 英文名 / 国家地区',
      portdir_count: '个港口',
      portdir_region_all: '全部区域',
      portdir_rg_ea: '东亚',
      portdir_rg_sea: '东南亚',
      portdir_rg_sa: '南亚',
      portdir_rg_me: '中东',
      portdir_rg_eu: '欧洲',
      portdir_rg_af: '非洲',
      portdir_rg_na: '北美',
      portdir_rg_sam: '南美',
      portdir_rg_oc: '大洋洲',
      portdir_th_zh: '中文名称',
      portdir_th_en: '英文名称',
      portdir_th_country: '国家/地区',
      portdir_th_region: '所在区域',
      portdir_empty: '没有匹配的港口，换个关键词试试。',
      portdir_note: '本页内容最近更新于：<b>2026-11-25</b>。港口范围依据上述 2025 年吞吐量榜单整理，中文名为行业通用译名，英文名为港口通用英文名称。港口名称与统计口径可能随官方调整变化，请以 Lloyd’s List 及各港口官方发布为准。',
      insight_title: '行业洞察分析',
      insight_desc: '追踪运价波动、港口动态与政策变化，提供具有前瞻性的市场解读。每周一期美加线港口汇总，给你最即时的行业脉搏。',

      /* ---- 文章页栏目标签 ---- */
      eyebrow_knowledge: '航运知识库',
      eyebrow_insight: '行业洞察分析',
      eyebrow_ieepa: '专栏 · IEEPA 关税',
      eyebrow_hazmat: '专栏 · 危险品法规',
      eyebrow_eu: '专栏 · 欧盟海关与关税',
      eyebrow_trade: '专栏 · 贸易协定',

      /* ---- 工具页标题/导语 ---- */
      toolh_worldtime: '世界时间',
      toolsub_worldtime: '核心航运城市实时本地时间对照，跨时区沟通、约会议、算截关不再算错点。每秒自动刷新。按大洲分组，同大洲依英文名首字母排列。',
      toolh_carriers: '常见船公司查询链接',
      toolsub_carriers: '主流班轮公司官网直达，查船期、运价、提单与 track & trace 一站搞定。点击卡片在新标签打开。',
      toolh_ports: '中国沿海主要港口业务操作 / 查询平台导航',
      toolsub_ports: '按环渤海及北方沿海、长三角、东南沿海、珠三角四大区域整理主要港口的官方业务操作与查询平台，涵盖电子放箱、VGM、提货单、船期箱货查询、报关申报等常用入口。点击网址在新标签打开。',
      toolh_units: '单位换算',
      toolsub_units: '货代与物流报价里最常用的单位换算：重量、体积、长度、温度一键互转。输入任意一侧数值，另一侧实时得出结果，支持单位交换。所有换算基于国际通用换算系数。',
      toolh_fx: '实时汇率换算',
      toolsub_fx: '航运报价、海运费结算与跨境付款常用的多币种一键互转。汇率来自 exchangerate-api.com 公开接口（以美元为基准，每日更新真实市场参考价），输入任意一侧金额，另一侧实时得出结果，支持双向换算与一键交换。',
      toolh_glossary: '航运术语表 · 中英对照',
      toolsub_glossary: '支持中英文实时搜索，可通过下方字母索引快速定位术语。输入英文缩写、中文名称或释义关键词即可实时筛选。',
      toolh_aiglossary: 'AI 术语表 · 中英对照',
      toolsub_aiglossary: '常用人工智能术语中英对照与通俗解释，支持中英文实时搜索，可经下方字母索引快速定位。输入英文缩写、中文名称或释义关键词即可实时筛选。',
      title_aiglossary: 'AI 术语表 · 中英对照 · 航运派 Trans Pi',
      toolh_quote: '货代报价单生成器',

      /* ---- 文档标题 ---- */
      title_index: '航运派 · William | 国际航运物流专家',
      title_about: '关于航运派 · William | 国际航运物流专家',
      title_books: '潮汐漫读 | 航运派 · Trans Pi',
      title_knowledge: '航运知识库 | 航运派 · Trans Pi',
      title_insight: '行业洞察分析 | 航运派 · Trans Pi',
      title_tools_quote: '货代报价单生成器 · 航运派 Trans Pi',
      title_tools_worldtime: '世界时间 · 航运派 Trans Pi',
      title_tools_carriers: '常见船公司查询链接 · 航运派 Trans Pi',
      title_tools_ports: '中国沿海主要港口业务操作/查询平台导航 · 航运派 Trans Pi',
      title_tools_units: '单位换算 · 航运派 Trans Pi',
      title_tools_fx: '实时汇率换算 · 航运派 Trans Pi',
      title_glossary: '航运术语表 · 中英对照 · 航运派 Trans Pi',

    },

    en: {
      /* ---- Shared chrome ---- */
      brand_nav: 'Trans Pi',
      brand_footer: 'Trans Pi',
      skip_link: 'Skip to main content',
      nav_menu: 'Navigation menu',
      nav_about: 'About',
      nav_column: 'Columns',
      nav_lantern: 'The AI Lantern',
      nav_books: 'Tide Reads',
      nav_tools: 'Toolkit',
      nav_contact: 'Contact',
      foot_about: 'About William',
      foot_subscribe: 'Subscribe',
      foot_coop: 'Partnership',
      foot_tagline: 'Delivering Insights, Creating Value.',
      foot_qr: 'Scan to follow Trans Pi on WeChat',
      foot_copy: '© 2026 Trans Pi. All rights reserved.',
      foot_legal1: 'All original text, charts and layout designs on this site are copyrighted by Trans Pi and its founder William. No reproduction, excerpting or commercial use without written permission.',
      foot_legal2: 'Referenced regulations and policies are credited to their sources and remain the property of their authors or issuing bodies. Always refer to the latest official release.',

      /* ---- Back links ---- */
      back_home: '← Back to Home',
      back_column: '← Back · Columns',
      back_tools: '← Back · Toolkit',
      back_lantern: '← Back · The AI Lantern',
      back_knowledge: '← Back · Knowledge Base',
      back_insight: '← Back · Industry Insights',
      back_site: '← Back to Trans Pi',

      /* ---- Hero ---- */
      hero_tag: 'International Shipping & Logistics Expert',
      hero_sub: 'Deeply rooted in freight forwarding &amp; logistics,<br />we build a professional, in-depth maritime knowledge system.',
      hero_cta1: 'Explore the Columns',
      hero_cta2: 'Contact for Partnerships',
      slogan: 'Delivering Insights, Creating Value.',

      /* ---- Expertise ---- */
      about_title: 'Expertise & Focus Areas',
      about_desc: 'Deep research and hands-on experience across every trade lane',
      card_knowledge: 'Knowledge Base',
      card_knowledge_d: 'A systematic shipping & logistics framework with reusable methods and best practices',
      card_insight: 'Industry Insights',
      card_insight_d: 'Tracking freight rates, port dynamics and policy shifts — forward-looking market reads',
      card_ieepa: 'U.S. IEEPA Tariff Timeline',
      card_ieepa_d: 'The full 2025–2026 arc of IEEPA tariffs — imposition, court rulings, the Supreme Court case and the mass CAPE refunds',
      card_eu: 'EU Customs & Tariff Rules',
      card_eu_d: 'The UCC, the 2026 customs reform, new e-commerce low-value parcel rules and AEO — official sources plus structured quick reference',
      card_trade: 'Trade Agreements',
      card_trade_d: 'Tariff concessions and rules of origin under RCEP, USMCA and CPTPP — how preferential duties are actually claimed',
      card_hazmat: 'U.S. DOT Dangerous Goods',
      card_hazmat_d: 'The PHMSA framework (HMR / 49 CFR): nine hazard classes, hazard communication and lithium battery specifics',

      /* ---- Tools ---- */
      tools_title: 'Toolkit',
      tools_desc: 'Ready-to-use tools for shipping professionals and AI enthusiasts: world clocks, direct carrier links, China coastal port platforms, a freight quotation builder, a bilingual shipping glossary, unit conversion, live FX rates, a batch file renamer, a container tare-weight lookup and an Incoterms 2020 interactive lookup',
      tool_quote: 'Freight Quotation Builder',
      tool_quote_d: 'One-click quotes for FCL, LCL, air, rail and door-to-door — multi-currency, logo, terms and PDF export',
      tool_worldtime: 'World Clock',
      tool_worldtime_d: 'Live local times across key shipping hubs — Shanghai, Singapore, Rotterdam, Los Angeles and more',
      tool_carriers: 'Carrier Links',
      tool_carriers_d: 'Direct links to Maersk, MSC, CMA CGM, COSCO, Evergreen and other majors — schedules, rates and B/Ls in one place',
      tool_ports: 'China Port Platforms',
      tool_ports_d: 'Official portals for ports around the Bohai Rim, Yangtze Delta, southeast coast and Pearl River Delta — e-release, VGM, D/O, schedules and customs filing',
      tool_glossary: 'Shipping Glossary (CN–EN)',
      tool_glossary_d: '805 core shipping terms with bilingual definitions; search by abbreviation, name or keyword, with an A–Z index',
      tool_units: 'Unit Converter',
      tool_units_d: 'Instant conversion of the units freight forwarders use daily: kg↔lb, CBM↔CBF, in↔cm, ℃↔℉',
      tool_fx: 'Live FX Converter',
      tool_fx_d: 'Convert 19 currencies — USD, CNY, EUR, HKD, JPY and more — at live market reference rates',

      /* ---- AI Lantern ---- */
      lantern_title: 'The AI Lantern',
      lantern_subtitle: 'A lamp to light the way into AI.',
      lantern_desc: 'Many friends want to learn AI, yet despair as articles surge like tides and jargon settles like fog — the more they read, the more it scatters. So came The AI Lantern: not to show you everything at once, but to gather the scattered knowledge into a few walkable paths — from concepts to tools, from questions to choices, walking with you, stretch by stretch. Pick up one beam of light, and that is your departure.',
      lantern_glossary_title: 'AI Glossary · CN–EN',
      lantern_glossary_desc: 'From core concepts and large models to prompt engineering and real-world use — bilingual definitions, live search, and an A–Z index. Look anything up without getting lost.',
      lantern_glossary_go: 'Open the AI Glossary →',
      lantern_art1_title: 'AI Hallucination: when the machine lies with a straight face',
      lantern_art1_desc: 'Why AI fabricates plausible errors, and how to spot and guard against them.',
      lantern_art2_title: 'AI Copyright: who owns what the machine makes?',
      lantern_art2_desc: 'Training-data infringement, ownership of generated content, and the "style" line — what global rules say.',
      lantern_art3_title: 'AI Privacy: does convenience end at your data?',
      lantern_art3_desc: 'Three risks — input leakage, training extraction, prompt injection — and how to draw the line.',
      lantern_art4_title: 'What is a World Model: the "little world" inside AI',
      lantern_art4_desc: 'From "learning to drive in a dream" to Genie, Cosmos, and World Labs — how AI learns to understand and simulate the physical world.',
      lantern_art5_title: 'Your First API: a map of questions for beginners',
      lantern_art5_desc: 'From getting a key to plugging Kimi into WorkBuddy — no code, just a guided first walk-through.',
      lantern_art6_title: "The World's Major LLMs: a map to the constellations",
      lantern_art6_desc: 'GPT, Claude, Kimi, DeepSeek... no benchmark chasing — just get to know the landscape: who is who, and what each does best.',
      lantern_art7_title: 'What Is DeepSeek Harness: putting a harness on the model',
      lantern_art7_desc: 'Not a model, but the base that lets it work: everything is a plugin, every step is logged, with the official safety notice.',
      lantern_art_go: 'Read more →',
      lantern_c1: 'Understand what it is',
      lantern_c1_d: 'Plain-language basics: what a large model actually does, what it is good at, and where it confidently gets things wrong. Steady ground first, usage second.',
      lantern_c2: 'Learn how to use it',
      lantern_c2_d: 'Start from the everyday chores that save the most time — drafting emails, reading long documents, tidying spreadsheets, digging up references — and follow along step by step.',
      lantern_c3: 'The key is how you ask',
      lantern_c3_d: 'The same task can yield wildly different answers depending on how it is framed. Here are reusable question structures and prompt templates, plus how to tell a sound answer from a shaky one.',
      lantern_c4: 'Then think about where it leads',
      lantern_c4_d: 'What AI will change, and what it will not; which skills are worth long-term investment, and which are only a passing fad. Take a moment, and learn to judge as well.',

      /* ---- Tide Reading ---- */
      books_title: 'Tide Reads',
      books_subtitle: 'Read with the tide, sail through pages.',
      books_desc: 'Tide Reads is a curated reading space for maritime practitioners. We gather essential titles on containerisation, global shipping and shipping legends, alongside selected works of literature, history and science fiction. Beyond charts and documents, take your time to read with the tides, and discover broader horizons between pages.',
      books_more: 'View All Books →',
      books_page_desc: 'Tide Reads is a curated reading space for maritime practitioners. We gather essential titles on containerisation, global shipping and shipping legends, alongside selected works of literature, history and science fiction. Beyond charts and documents, take your time to read with the tides, and discover broader horizons between pages.',
      books_note: 'A personal reading list — editions and details follow the publishers\' latest releases, and the list is updated from time to time.',

      /* ---- By the Numbers ---- */
      metrics_title: 'By the Numbers',
      metric_years: 'Years in the industry',
      metric_clients: 'Clients served',
      metric_articles: 'Articles published',
      metric_satisfaction: 'Client satisfaction',

      /* ---- Gallery ---- */
      gallery_title: 'On the Ground · Shipping in Action',

      /* ---- About page ---- */
      about_hero_title: 'Trans Pi · William',
      about_hero_sub: 'Read with the tide, sail through pages.',
      about_brand_title: 'Trans Pi · Brand Belief',
      about_pi_caption: 'Infinite possibility, endless exploration',
      about_qr_title: 'Scan to follow Trans Pi on WeChat',
      about_qr_sub: 'Shipping insights and hands-on notes,<br />updated alongside the site',
      about_expert_title: 'William · Profile',

      /* ---- List pages ---- */
      knowledge_title: 'Knowledge Base',
      knowledge_desc: 'A systematic framework of shipping & logistics knowledge, with reusable methods and best practices. Every article is a deposit; every read, a new exploration.',
      title_ctpat: 'CTPAT Certified Brokers List | Trans Pi',
      ctpat_h1: 'CTPAT Certified Customs Brokers',
      ctpat_sub: 'Public directory of customs brokers validated under U.S. CBP\'s Customs-Trade Partnership Against Terrorism (CTPAT) program, with filer code, company, city, state and phone. Search in real time by company / city / filer code and filter by state.',
      ctpat_ph: 'Search company / city / Filer Code / phone',
      ctpat_count: 'brokers',
      ctpat_th_filer: 'Filer Code',
      ctpat_th_name: 'Company',
      ctpat_th_city: 'City',
      ctpat_th_state: 'State',
      ctpat_th_phone: 'Phone',
      ctpat_empty: 'No matching brokers. Try another keyword.',
      ctpat_note: 'Last updated: <b>2026-11-25</b>. Data sourced from public information on the CBP website. Always refer to CBP\'s official site for the latest list.',
      title_portdir: 'World Port Names (CN–EN) | Trans Pi',
      portdir_h1: 'World Port Names: Chinese & English',
      portdir_sub: 'Based on Lloyd’s List One Hundred Container Ports 2026 and the 2025 Top 100 Container Ports list by Port Circle (港口圈), this directory covers 102 major seaports handling container ships worldwide, with Chinese and English names, grouped into nine regions. The Northwest Seaport Alliance is split into the Port of Seattle and the Port of Tacoma. No throughput ranking is shown — search in either language and filter by region.',
      portdir_ph: 'Search port name (CN / EN) or country',
      portdir_count: 'ports',
      portdir_region_all: 'All regions',
      portdir_rg_ea: 'East Asia',
      portdir_rg_sea: 'Southeast Asia',
      portdir_rg_sa: 'South Asia',
      portdir_rg_me: 'Middle East',
      portdir_rg_eu: 'Europe',
      portdir_rg_af: 'Africa',
      portdir_rg_na: 'North America',
      portdir_rg_sam: 'South America',
      portdir_rg_oc: 'Oceania',
      portdir_th_zh: 'Chinese name',
      portdir_th_en: 'English name',
      portdir_th_country: 'Country / territory',
      portdir_th_region: 'Region',
      portdir_empty: 'No matching ports. Try another keyword.',
      portdir_note: 'Last updated: <b>2026-11-25</b>. Port scope follows the above 2025 throughput list; Chinese names follow common industry usage and English names are the ports’ standard English names. Port names and statistical scope may change; always refer to Lloyd’s List and the respective ports.',
      /* 国家/地区中译英（英文模式表格用） */
      portdir_c_中国: 'China',
      portdir_c_中国香港: 'Hong Kong, China',
      portdir_c_中国台湾: 'Taiwan, China',
      portdir_c_韩国: 'South Korea',
      portdir_c_日本: 'Japan',
      portdir_c_新加坡: 'Singapore',
      portdir_c_马来西亚: 'Malaysia',
      portdir_c_泰国: 'Thailand',
      portdir_c_印度尼西亚: 'Indonesia',
      portdir_c_越南: 'Vietnam',
      portdir_c_菲律宾: 'Philippines',
      portdir_c_缅甸: 'Myanmar',
      portdir_c_斯里兰卡: 'Sri Lanka',
      portdir_c_印度: 'India',
      portdir_c_巴基斯坦: 'Pakistan',
      portdir_c_孟加拉国: 'Bangladesh',
      portdir_c_阿联酋: 'UAE',
      portdir_c_摩洛哥: 'Morocco',
      portdir_c_沙特阿拉伯: 'Saudi Arabia',
      portdir_c_伊朗: 'Iran',
      portdir_c_阿曼: 'Oman',
      portdir_c_卡塔尔: 'Qatar',
      portdir_c_约旦: 'Jordan',
      portdir_c_荷兰: 'Netherlands',
      portdir_c_比利时: 'Belgium',
      portdir_c_德国: 'Germany',
      portdir_c_英国: 'United Kingdom',
      portdir_c_西班牙: 'Spain',
      portdir_c_希腊: 'Greece',
      portdir_c_法国: 'France',
      portdir_c_意大利: 'Italy',
      portdir_c_波兰: 'Poland',
      portdir_c_瑞典: 'Sweden',
      portdir_c_罗马尼亚: 'Romania',
      portdir_c_俄罗斯: 'Russia',
      portdir_c_葡萄牙: 'Portugal',
      portdir_c_挪威: 'Norway',
      portdir_c_南非: 'South Africa',
      portdir_c_埃及: 'Egypt',
      portdir_c_尼日利亚: 'Nigeria',
      portdir_c_科特迪瓦: "Côte d'Ivoire",
      portdir_c_肯尼亚: 'Kenya',
      portdir_c_安哥拉: 'Angola',
      portdir_c_坦桑尼亚: 'Tanzania',
      portdir_c_美国: 'United States',
      portdir_c_加拿大: 'Canada',
      portdir_c_巴西: 'Brazil',
      portdir_c_秘鲁: 'Peru',
      portdir_c_巴拿马: 'Panama',
      portdir_c_墨西哥: 'Mexico',
      portdir_c_阿根廷: 'Argentina',
      portdir_c_智利: 'Chile',
      portdir_c_厄瓜多尔: 'Ecuador',
      portdir_c_哥伦比亚: 'Colombia',
      portdir_c_澳大利亚: 'Australia',
      portdir_c_新西兰: 'New Zealand',
      portdir_c_中国澳门: 'Macao, China',
      portdir_c_丹麦: 'Denmark',
      portdir_c_乌拉圭: 'Uruguay',
      portdir_c_以色列: 'Israel',
      portdir_c_佛得角: 'Cabo Verde',
      portdir_c_保加利亚: 'Bulgaria',
      portdir_c_冈比亚: 'Gambia',
      portdir_c_冰岛: 'Iceland',
      portdir_c_几内亚: 'Guinea',
      portdir_c_刚果: 'Congo',
      portdir_c_加纳: 'Ghana',
      portdir_c_吉布提: 'Djibouti',
      portdir_c_喀麦隆: 'Cameroon',
      portdir_c_基里巴斯: 'Kiribati',
      portdir_c_塞内加尔: 'Senegal',
      portdir_c_塞拉利昂: 'Sierra Leone',
      portdir_c_塞浦路斯: 'Cyprus',
      portdir_c_多哥: 'Togo',
      portdir_c_巴哈马: 'Bahamas',
      portdir_c_巴巴多斯: 'Barbados',
      portdir_c_巴布亚新几内亚: 'Papua New Guinea',
      portdir_c_库克群岛: 'Cook Islands',
      portdir_c_开曼群岛: 'Cayman Islands',
      portdir_c_所罗门群岛: 'Solomon Islands',
      portdir_c_拉脱维亚: 'Latvia',
      portdir_c_文莱: 'Brunei',
      portdir_c_斐济: 'Fiji',
      portdir_c_毛里求斯: 'Mauritius',
      portdir_c_汤加: 'Tonga',
      portdir_c_洪都拉斯: 'Honduras',
      portdir_c_爱尔兰: 'Ireland',
      portdir_c_牙买加: 'Jamaica',
      portdir_c_特立尼达和多巴哥: 'Trinidad and Tobago',
      portdir_c_直布罗陀: 'Gibraltar',
      portdir_c_索马里: 'Somalia',
      portdir_c_纳米比亚: 'Namibia',
      portdir_c_芬兰: 'Finland',
      portdir_c_萨摩亚: 'Samoa',
      portdir_c_贝宁: 'Benin',
      portdir_c_阿塞拜疆: 'Azerbaijan',
      portdir_c_阿尔巴尼亚: 'Albania',
      portdir_c_阿鲁巴: 'Aruba',
      portdir_c_马尔代夫: 'Maldives',
      portdir_c_马绍尔群岛: 'Marshall Islands',
      portdir_c_马耳他: 'Malta',
      portdir_c_土耳其: 'Türkiye',
      portdir_c_黎巴嫩: 'Lebanon',
      insight_title: 'Industry Insights',
      insight_desc: 'Tracking freight rates, port dynamics and policy shifts, with forward-looking market reads. A weekly North America port roundup keeps you on the industry\'s pulse.',

      /* ---- Article eyebrows ---- */
      eyebrow_knowledge: 'Knowledge Base',
      eyebrow_insight: 'Industry Insights',
      eyebrow_ieepa: 'Column · IEEPA Tariffs',
      eyebrow_hazmat: 'Column · Dangerous Goods',
      eyebrow_eu: 'Column · EU Customs & Tariffs',
      eyebrow_trade: 'Column · Trade Agreements',

      /* ---- Tool pages ---- */
      toolh_worldtime: 'World Clock',
      toolsub_worldtime: 'Live local times in core shipping hubs — no more mental maths across time zones when booking meetings or counting cut-offs. Refreshes every second, grouped by continent and alphabetically within each.',
      toolh_carriers: 'Carrier Links',
      toolsub_carriers: 'Direct links to major liner websites — schedules, rates, bills of lading and track & trace in one place. Cards open in a new tab.',
      toolh_ports: 'China Coastal Port Platforms',
      toolsub_ports: 'Official operating and enquiry portals for major ports, grouped into four regions — Bohai Rim & north coast, Yangtze Delta, southeast coast and Pearl River Delta — covering e-release, VGM, delivery orders, vessel and container schedules and customs filing. Links open in a new tab.',
      toolh_units: 'Unit Converter',
      toolsub_units: 'The unit conversions freight quotes live on — weight, volume, length and temperature. Type on either side and the other updates instantly; swap units with one click. All factors follow international standards.',
      toolh_fx: 'Live FX Converter',
      toolsub_fx: 'Multi-currency conversion for freight quotes, ocean freight settlement and cross-border payments. Rates come from the public exchangerate-api.com feed (USD-based, updated daily with real market reference rates). Type on either side and the other updates instantly, with one-click swap.',
      toolh_glossary: 'Shipping Glossary (CN–EN)',
      toolsub_glossary: 'Search in Chinese or English, or jump straight to a term via the letter index below.',
      toolh_aiglossary: 'AI Glossary (CN–EN)',
      toolsub_aiglossary: 'A quick bilingual reference of common AI terms with plain-language definitions. Search in Chinese or English, or jump to a term via the letter index below.',
      title_aiglossary: 'AI Glossary (CN–EN) · Trans Pi',
      toolh_quote: 'Freight Quotation Builder',

      /* ---- Document titles ---- */
      title_index: 'Trans Pi · William | International Shipping & Logistics Expert',
      title_about: 'About Trans Pi · William | International Shipping & Logistics Expert',
      title_books: 'Tide Reads | Trans Pi',
      title_knowledge: 'Knowledge Base | Trans Pi',
      title_insight: 'Industry Insights | Trans Pi',
      title_tools_quote: 'Freight Quotation Builder · Trans Pi',
      title_tools_worldtime: 'World Clock · Trans Pi',
      title_tools_carriers: 'Carrier Links · Trans Pi',
      title_tools_ports: 'China Coastal Port Platforms · Trans Pi',
      title_tools_units: 'Unit Converter · Trans Pi',
      title_tools_fx: 'Live FX Converter · Trans Pi',
      title_glossary: 'Shipping Glossary (CN–EN) · Trans Pi',

      /* ---- Contact page ---- */
      title_contact: 'Contact & Partnership | Trans Pi',
      contact_hero_title: 'Contact & Partnership',
      contact_hero_sub: 'For business partnerships, media, subscriptions and general enquiries',
      contact_section_title: 'Get in Touch',
      contact_card_label: 'Business & Partnership Email',
      contact_copy: 'Copy',
      contact_copied: 'Copied!',
      contact_note: 'The website domain ends with <strong>&ldquo;.cn&rdquo;</strong>, so the email suffix is also <strong>&ldquo;.cn&rdquo;</strong> &mdash; not <strong>&ldquo;.com&rdquo;</strong>. Please double-check before sending.',

      /* ---- Batch file renamer ---- */
      title_tools_rename: 'Batch File Renamer · Trans Pi',
      tool_rename: 'Batch File Renamer',
      tool_rename_d: 'Pick files, set rename rules, preview new names and export a one-click rename script for Windows / Mac / Linux. Files stay on your device.',
      toolh_rename: 'Batch File Renamer',
      toolsub_rename: 'Select files (names are read locally and never uploaded), apply rules, preview new names in real time, then download the Windows script (.bat), download the Mac/Linux script (.sh), or copy the script — place the script in the same folder as the files and run it to batch-rename.',
      rename_howto_title: 'How to use the script',
      rename_howto_1: 'Select or drag the files you want to rename on this page (file names are read locally in your browser and never uploaded to any server).',
      rename_howto_2: 'Set your rename rules above (find & replace, prefix, suffix, numbering, case, trim spaces, etc.), and confirm the new names in the live preview below — making sure there are no duplicates.',
      rename_howto_3: 'Click “Download Windows script (.bat)” or “Download Mac/Linux script (.sh)”, then place the downloaded script in the same folder as the files to be renamed.',
      rename_howto_4: 'Open that folder and run the script: on Windows double-click the .bat file; on Mac / Linux open a terminal and run <code>bash rename_files.sh</code>.',
      rename_howto_5: 'Your files are renamed exactly as previewed. We recommend copying a few files into a separate test folder and running the script once first, then processing all files after confirming it works.',
      rename_upload_tip: 'Click to select files, or drag & drop here',
      rename_rules: 'Rename Rules',
      rename_find: 'Find',
      rename_replace: 'Replace with',
      rename_regex: 'Use regular expression',
      rename_prefix: 'Add prefix',
      rename_suffix: 'Add suffix (before extension)',
      rename_number: 'Add numbering',
      rename_num_start: 'Start from',
      rename_num_digits: 'Digits (zero-padded)',
      rename_num_pos: 'Number position',
      rename_pos_before: 'Before name',
      rename_pos_after: 'After name',
      rename_case: 'Case',
      rename_case_keep: 'Keep',
      rename_case_lower: 'lowercase',
      rename_case_upper: 'UPPERCASE',
      rename_case_title: 'Title Case',
      rename_trim_space: 'Remove spaces',
      rename_strip_illegal: 'Remove illegal filename chars',
      rename_preview: 'Preview (original → new)',
      rename_old: 'Original',
      rename_new: 'New',
      rename_privacy: 'Privacy: file names are read and processed entirely in your browser. Nothing is uploaded to any server.',
      rename_dl_bat: 'Download Windows script (.bat)',
      rename_dl_sh: 'Download Mac/Linux script (.sh)',
      rename_copy: 'Copy script',
      title_tools_tare: 'Container Tare Weight Lookup · Trans Pi',
      tool_tare: 'Container Tare Weight',
      tool_tare_d: 'A directory of official tare-weight (empty container weight) lookup pages for 16 major carriers including MAERSK, CMA CGM and COSCO. Click a carrier to open its official site in a new tab.',
      toolh_tare: 'Container Tare Weight Lookup',
      toolsub_tare: 'Below is a collection of official tare-weight (empty container weight) lookup entries for major carriers. Click a carrier name to open its official lookup page in a new tab, then enter the container number there.',
      tare_dir_title: 'Tare weight lookup by carrier',
      tare_dir_sub: 'Direct links to each carrier\u2019s official tare / container weight lookup page. Click a name to open the official site in a new tab and enter the container number there.',
      tare_privacy: 'Note: this page is a navigation hub. Tare data comes from each carrier\u2019s official site. Clicking any carrier name opens its official site in a new tab; this page stores and uploads nothing.',

      title_tools_incoterms: 'Incoterms 2020 Interactive Lookup · Trans Pi',
      tool_incoterms: 'Incoterms 2020 Interactive Lookup',
      tool_incoterms_d: 'All 11 Incoterms 2020 rules grouped by transport mode. Click a term to see who pays freight, who insures, who clears customs and when risk transfers, with side-by-side comparison and a selection wizard.',
      toolh_incoterms: 'Incoterms\u00AE 2020 Interactive Lookup',
      toolsub_incoterms: 'Below are all 11 Incoterms\u00AE 2020 trade terms grouped by transport mode. Click any term to view its responsibility matrix \u2014 who pays freight, who insures, who clears customs, and when risk transfers \u2014 then compare two terms or follow the wizard to choose.',
      inc_all: 'All',
      inc_any: 'Any mode',
      inc_sea: 'Sea only',
      inc_detail_hint: 'Click any term card above to view its full responsibility matrix and risk-transfer point.',
      inc_compare_title: 'Side-by-side comparison',
      inc_compare_sub: 'Pick any two terms to compare their responsibilities; differences are highlighted automatically.',
      inc_cmp_a: 'Term A',
      inc_cmp_b: 'Term B',
      inc_compare_btn: 'Compare',
      inc_wizard_title: 'Selection wizard',
      inc_wizard_sub: 'Answer 3 questions to get recommended trade terms.',
      inc_q1: '1. Transport mode?',
      inc_q1_any: 'Any transport mode',
      inc_q1_sea: 'Sea only',
      inc_q2: '2. Who bears the freight?',
      inc_q2_seller: 'Seller pays',
      inc_q2_buyer: 'Buyer pays',
      inc_q3: '3. Should the seller arrange insurance?',
      inc_q3_seller: 'Seller insures',
      inc_q3_buyer: 'Buyer insures',
      inc_wizard_none: 'No exact match \u2014 please relax a condition.',
      inc_note: 'Note: these responsibility allocations follow the International Chamber of Commerce (ICC) Incoterms\u00AE 2020 official rules and are for study reference only. For actual business, follow the sales contract and the latest official text. This is a static page that collects no information.',

    }
  };

  var LS_KEY = 'tp-lang';
  var LANG_SWITCH_HTML =
    '<div class="lang-switch" role="group" aria-label="Language / 语言">' +
      '<button type="button" class="lang-btn" data-lang="zh" aria-pressed="true">中</button>' +
      '<button type="button" class="lang-btn" data-lang="en" aria-pressed="false">EN</button>' +
    '</div>';

  function getLang() {
    try {
      var m = /[?&]lang=(zh|en)(?=&|$)/.exec(window.location.search);
      if (m) { try { localStorage.setItem(LS_KEY, m[1]); } catch (e) {} return m[1]; }
      var s = null;
      try { s = localStorage.getItem(LS_KEY); } catch (e) {}
      return (s === 'en' || s === 'zh') ? s : 'zh';
    } catch (e) { return 'zh'; }
  }

  function setLang(lang) {
    try { localStorage.setItem(LS_KEY, lang); } catch (e) {}
    apply(lang);
  }

  function apply(lang) {
    var dict = DICT[lang] || DICT.zh;
    var nodes = document.querySelectorAll('[data-i18n],[data-i18n-html],[data-i18n-title],[data-i18n-ph]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var isTitle = el.hasAttribute('data-i18n-title');
      var isPh = el.hasAttribute('data-i18n-ph');
      var key = el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html') || el.getAttribute('data-i18n-title') || el.getAttribute('data-i18n-ph');
      if (!key) continue;

      /* 首次运行：快照原始中文，便于切回中文时精确还原 */
      if (!el.hasAttribute('data-i18n-snap')) {
        el.setAttribute('data-i18n-snap', '1');
        el.setAttribute('data-i18n-orig-html', el.innerHTML);
        el.setAttribute('data-i18n-orig-text', el.textContent);
        el.setAttribute('data-i18n-orig-ph', el.getAttribute('placeholder') || '');
      }

      var useHtml = el.hasAttribute('data-i18n-html');
      var value;
      if (lang === 'zh') {
        if (isPh) value = el.getAttribute('data-i18n-orig-ph');
        else value = useHtml ? el.getAttribute('data-i18n-orig-html') : el.getAttribute('data-i18n-orig-text');
      } else {
        value = dict[key];
        if (value == null) continue; /* 未翻译则保持中文 */
      }
      if (value == null) continue;

      if (isPh) { el.setAttribute('placeholder', value); continue; }
      if (isTitle) { document.title = value; continue; }
      if (useHtml) { el.innerHTML = value; } else { el.textContent = value; }
    }

    /* 按钮态 */
    var btns = document.querySelectorAll('.lang-btn');
    for (var j = 0; j < btns.length; j++) {
      var b = btns[j];
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    }

    /* 移动端菜单按钮的无障碍名称 */
    var menuBtn = document.getElementById('navToggle');
    if (menuBtn && dict.nav_menu) {
      menuBtn.setAttribute('aria-label', dict.nav_menu);
    }

    document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'zh-CN');
    document.documentElement.setAttribute('data-lang', lang);
  }

  function boot() {
    /* 若页面漏插按钮（极端情况），自动补一个到导航/工具行 */
    if (!document.querySelector('.lang-btn')) {
      var host = document.querySelector('.nav-actions') || document.querySelector('.tool-topline') || document.body;
      if (host) {
        var tmp = document.createElement('div');
        tmp.innerHTML = LANG_SWITCH_HTML;
        host.appendChild(tmp.firstChild);
      }
    }
    document.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('.lang-btn') : null;
      if (!btn) return;
      ev.preventDefault();
      setLang(btn.getAttribute('data-lang'));
    });

    /* 移动端菜单：button + aria-expanded 开合；点链接/外部/Esc 自动收起 */
    (function setupNavMenu() {
      var toggle = document.getElementById('navToggle');
      var menu = document.getElementById('navLinks');
      if (!toggle || !menu) return;
      function setOpen(open) { toggle.setAttribute('aria-expanded', open ? 'true' : 'false'); }
      toggle.addEventListener('click', function (ev) {
        ev.stopPropagation();
        setOpen(toggle.getAttribute('aria-expanded') !== 'true');
      });
      menu.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('a')) setOpen(false);
      });
      document.addEventListener('click', function (ev) {
        if (toggle.getAttribute('aria-expanded') === 'true' &&
            ev.target && !toggle.contains(ev.target) && !menu.contains(ev.target)) setOpen(false);
      });
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
          setOpen(false); toggle.focus();
        }
      });
    })();

    apply(getLang());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  /* 供其他脚本/调试使用 */
  window.TP_I18N = { dict: DICT, apply: apply, setLang: setLang, getLang: getLang };
})();

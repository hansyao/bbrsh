/**
 * Single source of truth for all site copy (EN / ZH) and data.
 * Every user-facing string lives here so translating the site is one file.
 * Figures, specifications and product lists are taken from bbrsh.pptx.
 */

export const brand = {
  name: 'BARBARA',
  legal: { en: 'Shanghai Barbara Co., Ltd.', zh: '上海芭芭拉有限公司' },
  tagline: { en: 'Building, Transportation & Construction', zh: '建筑 · 交通 · 建筑工业' },
  mark: 'images/brand-mark.png',
  since: 2010
}

export const nav = [
  { id: 'about', label: { en: 'Who We Are', zh: '关于我们' } },
  { id: 'film', label: { en: 'Film', zh: '宣传片' } },
  { id: 'products', label: { en: 'Products & Services', zh: '产品与服务' } },
  { id: 'capabilities', label: { en: 'Manufacturing', zh: '制造能力' } },
  { id: 'quality', label: { en: 'Quality', zh: '质量管理' } },
  { id: 'global', label: { en: 'Global Footprint', zh: '全球布局' } },
  { id: 'contact', label: { en: 'Contact', zh: '联系我们' } }
]

export const ui = {
  langLabel: { en: 'Language', zh: '语言' },
  menu: { en: 'Menu', zh: '菜单' },
  close: { en: 'Close', zh: '关闭' },
  toTop: { en: 'Back to top', zh: '返回顶部' },
  contactUs: { en: 'Contact us', zh: '联系我们' },
  viewProducts: { en: 'Explore products', zh: '浏览产品' },
  skip: { en: 'Skip to main content', zh: '跳转到主要内容' },
  navLabel: { en: 'Primary', zh: '主导航' },
  footerNavLabel: { en: 'Footer', zh: '页脚导航' }
}

export const hero = {
  eyebrow: { en: 'Company Profile 2025', zh: '公司简介 2025' },
  title: {
    en: 'Aluminum components and hardware for a global customer base.',
    zh: '面向全球客户的铝制件与五金解决方案。'
  },
  lead: {
    en: 'Shanghai Barbara exports glazing hardware, elevator and escalator components, precision stamped parts and solar mounting systems to customers across the Americas, Europe, the Middle East, Africa and Asia-Pacific — engineered and produced at a 150,000 m² aluminum manufacturing base in Nantong, China.',
    zh: '上海芭芭拉专注于出口门窗五金、电梯与扶梯零部件、精密冲压件及光伏支架系统，客户遍及美洲、欧洲、中东、非洲与亚太地区。产品由位于中国南通、占地 150,000 m² 的铝加工制造基地研发与生产。'
  },
  image: 'images/hero-architecture.jpg',
  imageAlt: {
    en: 'Rendered facade of an aluminum-clad building',
    zh: '铝制幕墙建筑立面'
  },
  highlight: {
    value: '~$140M',
    label: { en: 'Sales revenue, 2024', zh: '2024 年销售额' },
    note: { en: '~14× growth since 2010', zh: '较 2010 年增长约 14 倍' }
  },
  stats: [
    {
      value: '~$140M',
      label: { en: 'Annual sales revenue, 2024', zh: '2024 年销售额' }
    },
    {
      value: '~14×',
      label: { en: 'Sales growth, 2010–2024', zh: '2010–2024 年销售增长' }
    },
    {
      value: '150K m²',
      label: { en: 'Manufacturing site area', zh: '制造基地占地' }
    },
    {
      value: '418',
      label: { en: 'Employees, incl. 75 engineers', zh: '员工，含 75 名工程师' }
    }
  ]
}

export const about = {
  eyebrow: { en: 'Who We Are', zh: '关于我们' },
  title: {
    en: 'One manufacturing base, two export and sales arms.',
    zh: '一个制造基地，两个出口销售平台。'
  },
  paragraphs: [
    {
      en: 'Founded with a vision to deliver high-quality building and hardware solutions, Shanghai Barbara specializes in exporting aluminum components and hardware for building systems and the broader construction sector. Precision parts and assemblies for the transportation and electronics industries extend our portfolio beyond the building envelope.',
      zh: '上海芭芭拉以提供高品质建筑与五金解决方案为创立初心，专注于建筑系统及更广泛建筑领域的铝制件与五金出口业务。我们同时为交通运输与电子行业提供精密零件及组件，产品组合由此延伸至建筑之外。'
    },
    {
      en: 'Manufacturing is consolidated at a single integrated base in Nantong, supported by two dedicated sales arms: Shanghai Barbara for building, transportation and construction, and Shanghai HongBang for the elevator and escalator industry. This structure keeps engineering, production and customer communication close together.',
      zh: '制造环节集中于南通的一体化生产基地，并由两个专业销售平台对接市场：上海芭芭拉负责建筑、交通与建筑工业领域，上海宏邦负责电梯与扶梯行业。这一架构让工程、生产与客户沟通保持紧密协同。'
    }
  ],
  structure: {
    eyebrow: { en: 'Corporate structure', zh: '公司架构' },
    note: {
      en: 'One manufacturing base supports two export and sales arms.',
      zh: '一个制造基地支撑两个出口与销售平台。'
    },
    baseLabel: { en: 'Manufacturing base', zh: '制造基地' },
    base: {
      en: 'Nantong JZ Innovative Construction Materials and Metal Processing Co., Ltd.',
      zh: '南通 JZ 创新建材与金属加工有限公司'
    },
    baseFacts: [
      { value: '150K m²', label: { en: 'Site area', zh: '占地面积' } },
      { value: '250K+ t', label: { en: 'Aluminum capacity / year', zh: '年铝加工能力' } },
      { value: '418', label: { en: 'Employees', zh: '员工人数' } },
      { value: '75', label: { en: 'Engineers', zh: '工程师' } }
    ],
    armsLabel: { en: 'Export / sales arms', zh: '出口 / 销售平台' },
    arms: [
      {
        name: { en: 'Shanghai Barbara Co., Ltd.', zh: '上海芭芭拉有限公司' },
        scope: { en: 'Building, Transportation & Construction', zh: '建筑、交通与建筑工业' }
      },
      {
        name: { en: 'Shanghai HongBang Co., Ltd.', zh: '上海宏邦有限公司' },
        scope: { en: 'Elevator & Escalator', zh: '电梯与扶梯' }
      }
    ]
  }
}


export const vision = {
  eyebrow: { en: 'Vision, mission & focus', zh: '愿景、使命与聚焦' },
  title: {
    en: 'Built on quality, engineered for a greener future.',
    zh: '以品质为基，面向更绿色的未来。'
  },
  vision: {
    label: { en: 'Vision', zh: '愿景' },
    text: {
      en: 'To become a leading and trusted global supplier of aluminum components and hardware solutions for the construction, transportation, electronics and other high-performance industries — recognized for our innovation, quality and unwavering commitment to customer satisfaction.',
      zh: '成为建筑、交通、电子及其他高性能行业值得信赖的全球领先铝制件与五金方案供应商，以创新、品质与对客户满意度的坚定承诺获得市场认可。'
    }
  },
  mission: {
    label: { en: 'Mission', zh: '使命' },
    text: {
      en: 'To deliver energy-efficient, lightweight metal solutions that help our customers achieve cost savings, better product performance, advanced design and innovation, and a greener future.',
      zh: '提供节能、轻量化的金属解决方案，帮助客户实现成本节约、更优的产品性能、更先进的设计创新，以及更绿色的未来。'
    }
  },
  focusLabel: { en: 'Focus areas', zh: '聚焦领域' },
  focus: [
    {
      title: { en: 'Quality & Innovation', zh: '品质与创新' },
      icon: 'images/icons/shield.png',
      text: {
        en: 'Tested materials and continuously improved designs.',
        zh: '以可靠的材料检测与持续改进的设计为基础。'
      }
    },
    {
      title: { en: 'Customer Focus', zh: '客户导向' },
      icon: 'images/icons/people.png',
      text: {
        en: 'Customized parts and responsive project support.',
        zh: '定制化零件与快速响应的项目支持。'
      }
    },
    {
      title: { en: 'Sustainability', zh: '可持续发展' },
      icon: 'images/icons/leaf.png',
      text: {
        en: 'Lightweight aluminum that lowers energy demand.',
        zh: '以轻量化铝材降低能耗。'
      }
    },
    {
      title: { en: 'Operational Excellence', zh: '运营卓越' },
      icon: 'images/icons/gear.png',
      text: {
        en: 'Automated production and end-to-end quality control.',
        zh: '自动化生产与端到端质量控制。'
      }
    },
    {
      title: { en: 'Market Growth', zh: '市场增长' },
      icon: 'images/icons/growth.png',
      text: {
        en: 'Steady expansion across global markets since 2010.',
        zh: '自 2010 年起在全球市场持续稳步扩张。'
      }
    }
  ]
}

export const principles = {
  eyebrow: { en: 'Design concept', zh: '设计理念' },
  title: {
    en: 'Our product design stands on four principles.',
    zh: '我们的产品设计建立在四大原则之上。'
  },
  intro: {
    en: 'Every component we produce is evaluated against four criteria that connect material performance, installation efficiency and long-term environmental impact.',
    zh: '我们生产的每一个部件都会从以下四个维度进行评估，将材料性能、安装效率与长期环境影响联系起来。'
  },
  image: 'images/principles-graphic.jpg',
  imageAlt: {
    en: 'Illustration of the four design principles: lightweight, modularization, aluminum and sustainable',
    zh: '四大设计原则示意图：轻量化、模块化、铝材、可持续'
  },
  items: [
    {
      index: '01',
      title: { en: 'Lightweight', zh: '轻量化' },
      text: { en: 'Energy-efficient, lightweight metal solutions.', zh: '节能、轻量的金属解决方案。' }
    },
    {
      index: '02',
      title: { en: 'Modularization', zh: '模块化' },
      text: { en: 'Modular design that supports innovation.', zh: '支持持续创新的模块化设计。' }
    },
    {
      index: '03',
      title: { en: 'Aluminum', zh: '铝材' },
      text: { en: 'High-performance aluminum components.', zh: '高性能铝合金零部件。' }
    },
    {
      index: '04',
      title: { en: 'Sustainable', zh: '可持续' },
      text: { en: 'A greener future for our customers.', zh: '为客户创造更绿色的未来。' }
    }
  ]
}

export const growth = {
  eyebrow: { en: 'Track record', zh: '增长轨迹' },
  title: {
    en: 'Annual sales revenue has grown steadily since 2010.',
    zh: '自 2010 年以来，年销售额持续稳步增长。'
  },
  intro: {
    en: 'From a small export operation to a ~US$140 million business, growth has been driven by long-term relationships with global brands and a manufacturing base that scales with them.',
    zh: '从起步阶段的出口业务到约 1.4 亿美元规模，增长来自与全球品牌的长期合作，以及可随客户需求同步扩张的制造基地。'
  },
  chartTitle: {
    en: 'Annual sales revenue (US$ M)',
    zh: '年度销售额（百万美元）'
  },
  benchmark: 150,
  revenue: [
    { year: '2010', value: 10 },
    { year: '2011', value: 15 },
    { year: '2012', value: 20 },
    { year: '2013', value: 25 },
    { year: '2014', value: 35 },
    { year: '2015', value: 40 },
    { year: '2016', value: 50 },
    { year: '2017', value: 65 },
    { year: '2018', value: 85 },
    { year: '2019', value: 95 },
    { year: '2020', value: 120 },
    { year: '2021', value: 130 },
    { year: '2022', value: 130 },
    { year: '2023', value: 135 },
    { year: '2024', value: 140 }
  ],
  highlights: [
    { value: '~$140M', label: { en: '2024 sales revenue', zh: '2024 年销售额' } },
    { value: '~14×', label: { en: 'Growth in annual sales, 2010–2024', zh: '2010–2024 年年销售额增长' } }
  ],
  note: { en: 'Values are approximate.', zh: '以上数值为近似值。' }
}

export const products = {
  eyebrow: { en: 'What We Do', zh: '业务范围' },
  title: {
    en: 'A comprehensive product portfolio that serves diverse industries.',
    zh: '覆盖多行业的完整产品组合。'
  },
  intro: {
    en: 'Glazing solutions and architectural hardware, elevator and escalator components, precision stamped parts and solar mounting structures — plus an integrated supply channel for sealing systems and key auxiliary materials.',
    zh: '门窗系统与建筑五金、电梯与扶梯零部件、精密冲压件与光伏支架结构，并提供密封系统及关键辅料的集成供应通道。'
  },
  processLabel: { en: 'Process flow', zh: '工艺流程' },
  specLabel: { en: 'Technical data', zh: '技术参数' },
  benefitsLabel: { en: 'Key benefits', zh: '核心优势' },
  items: [
    {
      id: 'elevator-solutions',
      title: { en: 'Elevator & Escalator Solutions', zh: '电梯与扶梯整体解决方案' },
      desc: {
        en: 'Escalator installations, elevator and escalator components, and customized parts for global brands.',
        zh: '扶梯安装工程、电梯与扶梯零部件，以及面向全球品牌的定制化零件。'
      },
      image: 'images/product-escalator.jpg',
      fit: 'cover',
      alt: { en: 'Escalator installation in a shopping mall', zh: '商场内的扶梯安装实景' },
      bullets: [
        { en: 'Escalator installations', zh: '扶梯安装工程' },
        { en: 'Elevator & escalator components', zh: '电梯与扶梯零部件' },
        { en: 'Customized parts for global brands', zh: '面向全球品牌的定制件' }
      ]
    },
    {
      id: 'elevator-parts',
      title: { en: 'Elevator & Escalator Parts', zh: '电梯与扶梯零部件' },
      desc: {
        en: 'Steps and combs, door operators, drive parts, frames and home elevator components — supplied to leading elevator brands.',
        zh: '梯级与梳齿板、门机与驱动部件、机架与家用电梯部件 —— 供应给领先电梯品牌。'
      },
      image: 'images/product-elevator-parts.jpg',
      fit: 'contain',
      alt: { en: 'Elevator and escalator part assemblies', zh: '电梯与扶梯零部件组件' },
      bullets: [
        { en: 'Escalator steps and combs', zh: '扶梯梯级与梳齿板' },
        { en: 'Door operators and drive parts', zh: '门机与驱动部件' },
        { en: 'Frames, brackets and housings', zh: '机架、支架与外壳' },
        { en: 'Home elevator components', zh: '家用电梯部件' }
      ]
    },
    {
      id: 'vehicle-parts',
      title: { en: 'Vehicle & Transportation Parts', zh: '汽车与轨交精密件' },
      desc: {
        en: 'Precision stamped and machined components for passenger vehicles, EV platforms and rail applications.',
        zh: '面向乘用车、电动车型平台与轨道交通的精密冲压及机加工零件。'
      },
      image: 'images/product-vehicle-parts.jpg',
      fit: 'contain',
      alt: { en: 'Stamped and machined automotive parts', zh: '冲压与机加工汽车零件' },
      bullets: [
        { en: 'Corner brackets', zh: '角支架' },
        { en: 'Turbocharger housings', zh: '涡轮增压器壳体' },
        { en: 'Sheet support for train doors', zh: '列车门板支撑' },
        { en: 'Battery boxes', zh: '电池箱' },
        { en: 'Motor supports', zh: '电机支架' },
        { en: 'DSL support for vehicles', zh: '车辆 DSL 支架' }
      ]
    },
    {
      id: 'spigots',
      title: { en: 'Spigots for Doors & Windows', zh: '门窗插销（Spigot）' },
      desc: {
        en: 'Precision-machined spigots for glazing systems, delivered through a fully controlled seven-step process.',
        zh: '用于幕墙与门窗系统的精密插销，由七个受控工序完成生产与交付。'
      },
      image: 'images/product-spigots.jpg',
      fit: 'contain',
      alt: { en: 'Aluminum spigots and machining details', zh: '铝制插销与加工细节' },
      process: [
        { en: 'Extruding', zh: '挤出' },
        { en: 'Sawing', zh: '锯切' },
        { en: 'Deburring', zh: '去毛刺' },
        { en: 'Drilling holes', zh: '钻孔' },
        { en: 'Thread tapping', zh: '攻牙' },
        { en: 'Ultrasonic cleaning', zh: '超声清洗' },
        { en: 'Packing', zh: '包装' }
      ]
    },
    {
      id: 'hardware',
      title: { en: 'Architectural Hardware & Accessories', zh: '建筑五金与配件' },
      desc: {
        en: 'Hinges, door stops, locks and latches, and door and window accessories for building systems.',
        zh: '合页、门吸、锁具与门锁，以及门窗配套配件，服务于建筑系统。'
      },
      image: 'images/product-hardware.jpg',
      fit: 'contain',
      alt: { en: 'Door hinges, stops and locks', zh: '合页、门吸与锁具产品' },
      bullets: [
        { en: 'Hinges', zh: '合页' },
        { en: 'Door stops', zh: '门吸' },
        { en: 'Locks and latches', zh: '锁具与门锁' },
        { en: 'Door and window accessories', zh: '门窗配件' }
      ]
    },
    {
      id: 'forging',
      title: { en: 'Aluminum Forging', zh: '铝锻造' },
      desc: {
        en: 'Forged aluminum components finished with powder coating or anodizing, from tooling to packed parts.',
        zh: '采用粉末喷涂或阳极氧化工艺的铝锻件，覆盖从模具到包装的完整流程。'
      },
      image: 'images/product-forging.jpg',
      fit: 'contain',
      alt: { en: 'Forged aluminum parts and forging process', zh: '铝锻件与锻造过程' },
      process: [
        { en: 'Forging', zh: '锻造' },
        { en: 'Milling', zh: '铣削' },
        { en: 'Drilling holes', zh: '钻孔' },
        { en: 'Deburring', zh: '去毛刺' },
        { en: 'Powder coating', zh: '粉末喷涂' },
        { en: 'Anodizing', zh: '阳极氧化' },
        { en: 'Packing', zh: '包装' }
      ]
    },
    {
      id: 'warehouse',
      title: { en: 'Warehouse Consumables', zh: '仓储耗材' },
      desc: {
        en: 'Packing and warehouse consumables sourced alongside our aluminum products for one-stop delivery.',
        zh: '与铝制产品配套供应的包装及仓储耗材，实现一站式交付。'
      },
      image: 'images/product-warehouse.jpg',
      fit: 'contain',
      alt: { en: 'Corrugated board, paper rolls, cutters and fasteners', zh: '瓦楞板、纸卷、刀具与紧固件' },
      bullets: [
        { en: 'Corrugated and honeycomb board', zh: '瓦楞板与蜂窝板' },
        { en: 'Paper rolls', zh: '纸卷' },
        { en: 'Safety cutters', zh: '安全刀具' },
        { en: 'Fasteners: nuts and bolts', zh: '紧固件：螺母与螺栓' }
      ]
    },
    {
      id: 'integrated-supply',
      title: { en: 'Integrated, End-to-End Supply', zh: '集成化端到端供应' },
      desc: {
        en: 'Beyond in-house production we source advanced sealing systems and key auxiliary raw materials, giving customers a single, coordinated supply channel.',
        zh: '除自有生产外，我们还整合先进密封系统与关键辅料的采购资源，为客户提供单一、协同的供应通道。'
      },
      icon: 'images/icons/box.png',
      bullets: [
        { en: 'Advanced sealing systems', zh: '先进密封系统' },
        { en: 'Key auxiliary raw materials', zh: '关键辅助原材料' },
        { en: 'One coordinated supply channel', zh: '统一的协同供应通道' }
      ]
    }
  ],
  featured: {
    id: 'solar-carport',
    eyebrow: { en: 'Featured solution', zh: '重点方案' },
    title: { en: 'Solar Carport Systems', zh: '光伏车棚系统' },
    desc: {
      en: 'A lightweight aluminum carport structure designed for flat surfaces, with stainless steel fasteners and a maintenance-free build. Modular rails and brackets allow arrays of four, five or six panels in a horizontal row.',
      zh: '专为平整地面设计的轻量化铝制车棚结构，采用不锈钢紧固件与免维护构造。模块化导轨与支架可实现 4、5 或 6 块组件的横向阵列排布。'
    },
    image: 'images/product-solar-parts.jpg',
    fit: 'contain',
    alt: { en: 'Aluminum solar carport structure and mounting parts', zh: '铝制光伏车棚结构及安装配件' },
    imageCaption: {
      en: 'Aluminum rails, brackets and mounting components for horizontal panel arrays',
      zh: '用于横向组件阵列的铝制导轨、支架与安装组件'
    },
    specs: [
      { label: { en: 'Snow load', zh: '雪载' }, value: '1.4 kN/m²' },
      { label: { en: 'Wind resistance', zh: '抗风能力' }, value: '55 m/s' },
      { label: { en: 'Tilt angle', zh: '倾角' }, value: '0°–20°' },
      {
        label: { en: 'Arrangement', zh: '排布方式' },
        value: { en: 'Horizontal array of 4, 5 or 6', zh: '4、5 或 6 组横向阵列' }
      },
      { label: { en: 'Ground clearance', zh: '离地高度' }, value: '2500–3500 mm' },
      { label: { en: 'Warranty', zh: '质保' }, value: { en: '10 years', zh: '10 年' } }
    ],
    standards: {
      label: { en: 'Design standards', zh: '设计标准' },
      list: ['AS/NZS 1170', 'Eurocode 8', 'DIN 1055', 'IBC 2006', 'JIS C 8955:2011', 'GB 50009-2012']
    },
    benefits: [
      { en: 'Suitable for any flat surface', zh: '适用于任意平整地面' },
      { en: 'Maximum tilt angle depends on panel size', zh: '最大倾角取决于组件尺寸' },
      { en: 'Made of aluminum with stainless steel screws', zh: '铝型材配不锈钢紧固件' },
      { en: 'Maintenance-free, with easy installation', zh: '免维护，安装便捷' },
      {
        en: 'Lightweight aluminum alloy, ideal for easy transportation and secure mounting',
        zh: '轻质铝合金，便于运输与稳固安装'
      }
    ]
  }
}


export const capabilities = {
  eyebrow: { en: 'Our Strengths', zh: '我们的优势' },
  title: {
    en: 'Comprehensive manufacturing under one roof.',
    zh: '一站式综合制造能力。'
  },
  intro: {
    en: 'State-of-the-art facilities — die casting, precision machining, laser cutting, stamping and laboratory testing — let us meet the demanding requirements of high-end clients, from tooling through to inspection.',
    zh: '我们配备了先进的压铸、精密加工、激光切割、冲压及实验室检测设备，能够满足高端客户从模具开发到检验交付的严苛要求。'
  },
  cardLabel: { en: 'Equipment & lines', zh: '设备与产线' },
  items: [
    {
      title: { en: 'Die Casting & Automation', zh: '压铸与自动化' },
      image: 'images/capability-die-casting.jpg',
      alt: { en: 'High-pressure die casting machines and robotic line', zh: '高压压铸机与机器人产线' },
      points: [
        { en: 'Super-large high-pressure die casting machine, TF6100T', zh: '6100T 超大型高压压铸机 TF6100T' },
        { en: 'YIZUMI high-pressure die casting machines (2 units)', zh: '伊之密高压压铸机（2 台）' },
        { en: 'Automated production line for escalator steps', zh: '扶梯梯级自动化产线' },
        { en: 'Robotic deburring', zh: '机器人去毛刺' }
      ]
    },
    {
      title: { en: 'CNC Machining & Assembly', zh: 'CNC 加工与装配' },
      image: 'images/capability-cnc.jpg',
      alt: { en: 'CNC lathe, turn-mill machine and riveting machine', zh: 'CNC 车床、车铣复合机与铆接机' },
      points: [
        { en: 'CNC lathe', zh: 'CNC 车床' },
        { en: 'CNC turn-mill compound machine', zh: 'CNC 车铣复合加工机' },
        { en: 'Riveting machine', zh: '铆接机' }
      ]
    },
    {
      title: { en: 'Coating & Sheet Metal', zh: '涂装与钣金' },
      image: 'images/capability-coating.jpg',
      alt: { en: 'Automated powder coating line and sheet metal machines', zh: '自动化粉末喷涂线与钣金设备' },
      points: [
        { en: 'Automated powder coating lines (3 lines)', zh: '自动化粉末喷涂线（3 条）' },
        { en: 'Laser cutting machine', zh: '激光切割机' },
        { en: 'Bending machine', zh: '折弯机' },
        { en: 'Cutting machine', zh: '切割机' }
      ]
    },
    {
      title: { en: 'Extrusion & Welding', zh: '挤压与焊接' },
      image: 'images/capability-extrusion.jpg',
      alt: { en: 'Aluminum extrusion line, profiles and welding machine', zh: '铝挤压产线、型材与焊机' },
      points: [
        { en: 'Aluminum extrusion production line', zh: '铝挤压生产线' },
        { en: 'Extrusion products of all types', zh: '各类挤压型材产品' },
        { en: 'Welding machine', zh: '焊机' }
      ]
    },
    {
      title: { en: 'Testing & Inspection', zh: '检测与实验' },
      image: 'images/capability-testing.jpg',
      alt: { en: 'Fatigue tester, spectrum analyzer, CMM and salt spray chamber', zh: '疲劳试验机、光谱仪、三坐标与盐雾箱' },
      points: [
        { en: 'Dynamic fatigue testing machine', zh: '动态疲劳试验机' },
        { en: 'Spectrum analyzer', zh: '光谱分析仪' },
        { en: 'CMM', zh: '三坐标测量仪（CMM）' },
        { en: 'Salt spray test machine', zh: '盐雾试验箱' },
        { en: 'X-ray flaw detection', zh: 'X 射线探伤' }
      ]
    }
  ]
}

export const quality = {
  eyebrow: { en: 'Quality management', zh: '质量管理' },
  title: {
    en: 'Quality is managed end-to-end, from clients to suppliers.',
    zh: '质量管理贯穿端到端，从客户到供应商。'
  },
  intro: {
    en: 'Quality planning starts with the client brief and continues through process capability, supplier performance and delivery. Key indicators are tracked continuously and reviewed with each partner in the chain.',
    zh: '质量策划从客户需求开始，贯穿过程能力、供应商绩效与交付表现。关键质量指标持续跟踪，并与链条上的每个伙伴共同评审。'
  },
  columns: [
    {
      label: { en: 'Clients', zh: '客户' },
      items: [
        { en: 'Quality planning', zh: '质量策划' },
        { en: 'Quality targets', zh: '质量目标' },
        { en: 'Quality control', zh: '质量控制' }
      ]
    },
    {
      label: { en: 'Process', zh: '过程' },
      items: [
        { en: 'Function assessment', zh: '职能评估' },
        { en: 'Training', zh: '培训' },
        { en: 'PQCS', zh: 'PQCS' }
      ]
    },
    {
      label: { en: 'Supplier', zh: '供应商' },
      items: [
        { en: 'Quality planning', zh: '质量规划' },
        { en: 'Quality control', zh: '质量控制' },
        { en: 'Delivery improvement', zh: '交付改善' }
      ]
    }
  ],
  kpiLabel: { en: 'Key quality indicators', zh: '关键质量指标' },
  kpis: ['FTB', 'FPY', 'QC', 'PPM'],
  partnerNote: {
    en: 'Supplier audits and delivery improvement programmes keep inbound material and outsourced processes aligned with the same standards.',
    zh: '通过供应商审核与交付改善计划，使来料及外协工序与同一质量标准保持一致。'
  }
}



export const footprint = {
  eyebrow: { en: 'Global footprint', zh: '全球布局' },
  title: {
    en: 'Expanding across Australia, Europe, the Americas and beyond.',
    zh: '业务版图延伸至澳洲、欧洲、美洲及其他全球市场。'
  },
  intro: {
    en: 'We continue to expand our footprint across Australia, Europe, the Americas and other global markets while maintaining close cooperation with key partners.',
    zh: '我们持续拓展在澳大利亚、欧洲、美洲及其他全球市场的版图，同时与核心合作伙伴保持紧密协作。'
  },
  map: 'images/world-map.jpg',
  mapAlt: { en: 'World map showing Barbara customer markets', zh: '标注客户市场的世界地图' },
  countriesLabel: { en: 'Markets we serve', zh: '服务市场' },
  countries: [
    { en: 'United States', zh: '美国' },
    { en: 'Brazil', zh: '巴西' },
    { en: 'Argentina', zh: '阿根廷' },
    { en: 'Australia', zh: '澳大利亚' },
    { en: 'Thailand', zh: '泰国' },
    { en: 'Maldives', zh: '马尔代夫' },
    { en: 'Russia', zh: '俄罗斯' },
    { en: 'Saudi Arabia', zh: '沙特阿拉伯' },
    { en: 'Kuwait', zh: '科威特' },
    { en: 'Lebanon', zh: '黎巴嫩' },
    { en: 'Turkey', zh: '土耳其' },
    { en: 'Albania', zh: '阿尔巴尼亚' },
    { en: 'South Africa', zh: '南非' },
    { en: 'China', zh: '中国' }
  ],
  baseLabel: { en: 'JZ manufacturing base', zh: 'JZ 制造基地' },
  baseStats: [
    { value: '150K m²', label: { en: 'Site area', zh: '占地面积' } },
    { value: '250K+ tons/year', label: { en: 'Annual aluminum capacity', zh: '年铝加工能力' } },
    { value: '418', label: { en: 'Employees, including 75 engineers', zh: '员工，含 75 名工程师' } }
  ],
  workshopImage: 'images/factory-hall.jpg',
  workshopAlt: { en: 'Interior of the aluminum manufacturing workshop', zh: '铝加工车间内部' }
}

export const contact = {
  eyebrow: { en: 'Contact', zh: '联系我们' },
  title: {
    en: 'Tell us about your project.',
    zh: '告诉我们您的项目需求。'
  },
  intro: {
    en: 'Share your drawings, specifications or annual volumes and our export team will come back to you with a manufacturing and supply proposal.',
    zh: '请提供图纸、技术要求或年度需求量，我们的出口团队将为您准备制造与供应方案。'
  },
  company: { en: 'Shanghai Barbara Co., Ltd.', zh: '上海芭芭拉有限公司' },
  rows: [
    {
      icon: 'images/icons/pin.png',
      label: { en: 'Address', zh: '地址' },
      value: { en: 'No. 2758, Songjin Highway, Shanghai, China', zh: '中国上海市松金公路 2758 号' }
    },
    {
      icon: 'images/icons/user.png',
      label: { en: 'Contact', zh: '联系人' },
      value: 'Steve Zhang'
    },
    {
      icon: 'images/icons/phone.png',
      label: { en: 'Phone', zh: '电话' },
      value: '+86 138 1786 9342',
      href: 'tel:+8613817869342'
    },
    {
      icon: 'images/icons/mail.png',
      label: { en: 'Email', zh: '邮箱' },
      value: 'steve.zhang@bbrsh.com',
      href: 'mailto:steve.zhang@bbrsh.com'
    },
    {
      icon: 'images/icons/globe.png',
      label: { en: 'Website', zh: '官网' },
      value: 'www.bbrsh.com',
      href: 'http://www.bbrsh.com'
    }
  ],
  card: {
    eyebrow: { en: 'Export & sales arm', zh: '出口与销售平台' },
    title: { en: 'Building, Transportation & Construction', zh: '建筑 · 交通 · 建筑工业' },
    text: {
      en: 'Shanghai Barbara handles building systems, transportation and construction customers worldwide. Elevator and escalator enquiries are supported by our sister company Shanghai HongBang.',
      zh: '上海芭芭拉负责全球建筑系统、交通与建筑工业客户；电梯与扶梯业务由姐妹公司上海宏邦提供支持。'
    },
    image: 'images/project-facade.jpg',
    imageAlt: { en: 'Aluminum facade project', zh: '铝制幕墙项目' }
  }
}

export const film = {
  eyebrow: { en: 'Company film', zh: '企业宣传片' },
  title: {
    en: 'One minute inside the business.',
    zh: '一分钟，看懂我们的业务。'
  },
  intro: {
    en: 'A short walkthrough of the elevator, escalator and building components we supply, the Nantong base behind them, and the checks we run before delivery.',
    zh: '用一分钟了解我们供应的电梯、扶梯与建筑零部件、背后的南通制造基地，以及交付前进行的检测。'
  },
  playerLabel: { en: 'Company film, 60 seconds', zh: '企业宣传片，时长 60 秒' },
  note: {
    en: 'Narration follows the site language. Captions are built into the picture.',
    zh: '旁白随站点语言切换，字幕已嵌入画面。'
  },
  switchHint: {
    en: 'Switch the language in the header to hear the other version.',
    zh: '切换页头的语言，即可听到另一版旁白。'
  },
  duration: { en: '60 seconds', zh: '60 秒' },
  download: { en: 'Download MP4', zh: '下载 MP4' },
  subtitlesLabel: { en: 'Download subtitles (.srt)', zh: '下载字幕（.srt）' },
  versions: [
    {
      lang: 'en',
      src: 'videos/barbara-company-film-en-60s-voiced.mp4',
      poster: 'videos/barbara-company-film-en-60s.jpg',
      subtitles: 'videos/barbara-company-film-en-60s.srt',
      narration: { en: 'English narration', zh: '英文旁白' }
    },
    {
      lang: 'zh',
      src: 'videos/barbara-company-film-zh-60s-voiced.mp4',
      poster: 'videos/barbara-company-film-zh-60s.jpg',
      subtitles: 'videos/barbara-company-film-zh-60s.srt',
      narration: { en: 'Mandarin narration', zh: '中文旁白' }
    }
  ]
}

export const footer = {
  blurb: {
    en: 'Aluminum components and hardware solutions for building, transportation and construction — produced on a 150,000 m² manufacturing base in Nantong, China.',
    zh: '面向建筑、交通与建筑工业的铝制件与五金解决方案，产自中国南通 150,000 m² 制造基地。'
  },
  navLabel: { en: 'Navigate', zh: '站点导航' },
  contactLabel: { en: 'Get in touch', zh: '联系方式' },
  note: {
    en: 'Sales figures and capacities are approximate and rounded.',
    zh: '销售数据与产能为近似值。'
  },
  rights: { en: 'All rights reserved.', zh: '版权所有。' }
}


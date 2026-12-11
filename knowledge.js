window.KNOWLEDGE_CARDS = [
  {
    "id": "systems",
    "title": "人因与系统视角",
    "subtitle": "让设计适合人的能力与局限",
    "points": [
      {
        "term": "系统视角",
        "definition": "人的表现由人、任务、技术、环境与组织共同塑造。分析差错时同时检查这些因素。"
      },
      {
        "term": "设计适配",
        "definition": "相似控制器、位置和操作方式可能诱发误操作。可用形状、位置和操作方式增强可辨识性。"
      },
      {
        "term": "映射",
        "definition": "控制与结果之间的对应关系。自然映射能减少用户猜测。"
      },
      {
        "term": "反馈",
        "definition": "让用户知道操作是否被接收、是否正在执行及结果如何。反馈应匹配任务。"
      }
    ],
    "example": "应用示例：先调查两个相邻按钮为何容易按错，再评估位置、形状与操作方式；不能只要求员工更认真。",
    "tags": [
      "人因",
      "误操作",
      "按钮",
      "系统",
      "差错",
      "设计"
    ],
    "references": [
      "R01",
      "R02"
    ]
  },
  {
    "id": "evaluation",
    "title": "任务分析与人因评估",
    "subtitle": "把“好用”变成可检验的问题",
    "points": [
      {
        "term": "研究方法",
        "definition": "现场观察、实验与用户研究用于不同目的；先明确研究问题，再选方法。"
      },
      {
        "term": "多指标评估",
        "definition": "速度、准确性和负荷互相补充；不能只看用户喜好。"
      },
      {
        "term": "速度准确性权衡",
        "definition": "只追求完成时间可能增加错误，指标必须反映具体任务的代价。"
      },
      {
        "term": "效度与顺序效应",
        "definition": "比较方案要考虑练习、疲劳和顺序；可用平衡顺序及相同任务降低混淆。"
      }
    ],
    "example": "应用示例：比较新旧工单页面，同时记录完成时间、漏填、任务成功率和负荷；交替安排两种使用顺序。",
    "tags": [
      "评估",
      "实验",
      "测试",
      "指标",
      "用户",
      "验证",
      "完成率"
    ],
    "references": [
      "R01"
    ]
  },
  {
    "id": "detection",
    "title": "信号检测基础",
    "subtitle": "区分看得出与愿不愿报告",
    "points": [
      {
        "term": "四种结果",
        "definition": "有信号报有为击中，有信号报无为漏报；无信号报有为虚报，无信号报无为正确拒斥。"
      },
      {
        "term": "敏感性 d′",
        "definition": "在等方差正态模型下，d′=z(H)−z(FA)，反映信号与噪声的可区分程度。"
      },
      {
        "term": "判断标准 c",
        "definition": "c=−[z(H)+z(FA)]/2；c>0 表示偏保守，c<0 偏宽松。标准变化不等于敏感性变化。"
      },
      {
        "term": "代价与先验",
        "definition": "判定标准受信号先验概率及漏报、虚报的后果影响；没有脱离情境的最佳阈值。"
      }
    ],
    "example": "应用示例：降低质检报警阈值可能同时增加击中和虚报，不能只凭击中率提高就断言辨别能力提高。",
    "tags": [
      "信号",
      "检测",
      "阈值",
      "漏报",
      "虚报",
      "d′",
      "标准"
    ],
    "references": [
      "R03"
    ]
  },
  {
    "id": "alarms",
    "title": "报警与判断策略",
    "subtitle": "关注可行动性及漏报的后果",
    "points": [
      {
        "term": "狼来了效应",
        "definition": "频繁的不可信报警会影响使用者的响应与判断策略。"
      },
      {
        "term": "报警权衡",
        "definition": "改变检测判据会影响击中与虚报的权衡；方向取决于具体规则，不能把生理参数的数值阈值机械等同于检测判据。需联合考察虚报和漏报的代价。"
      },
      {
        "term": "混淆矩阵",
        "definition": "精确率 TP/(TP+FP) 与召回率 TP/(TP+FN) 的分母不同，应按问题选用。"
      },
      {
        "term": "警戒与情境",
        "definition": "长时监控可能出现警戒衰退，不能把漏检全归结为态度；需结合任务结构和环境评估。"
      },
      {
        "term": "检测、呈现与响应",
        "definition": "检测决定是否触发/记录；呈现决定声音和视觉等提示；人员响应还受注意与判断影响。仅静音不必改变检测阈值或系统虚报数，可能增加未被注意或未响应的风险。"
      }
    ],
    "example": "应用示例：评估报警时同时记录可行动报警比例、关键漏报和响应时间；真实设备阈值调整需专业评审。",
    "tags": [
      "报警",
      "警戒",
      "精确率",
      "召回率",
      "误报",
      "提醒"
    ],
    "references": [
      "R03",
      "R17"
    ]
  },
  {
    "id": "attention",
    "title": "选择性注意",
    "subtitle": "让重要信息进入注意",
    "points": [
      {
        "term": "SEEV",
        "definition": "显著性、努力、期望、价值共同影响注意分配；查找成本通常会抑制关注。SEEV 是解释注意分配的模型，不应在缺少标定时输出精确注视概率。"
      },
      {
        "term": "显著性与价值",
        "definition": "醒目不代表重要。应把有限的高显著性提示留给高价值信息。"
      },
      {
        "term": "变化盲",
        "definition": "场景变化可能未被察觉；尤其在瞬变线索被遮蔽时。"
      },
      {
        "term": "非注意盲",
        "definition": "注意投入其他任务时，视野中的意外物体也可能没有进入意识。注视不保证理解。"
      }
    ],
    "example": "应用示例：监控页面把真正关键的异常突出显示，减少无关动画；验证人员是否注意到并正确理解。",
    "tags": [
      "注意",
      "显著",
      "看不到",
      "看不见",
      "变化盲",
      "信息",
      "闪烁"
    ],
    "references": [
      "R01",
      "R04"
    ]
  },
  {
    "id": "search",
    "title": "视觉搜索与整合",
    "subtitle": "找得到，也要按任务组织",
    "points": [
      {
        "term": "特征与联合搜索",
        "definition": "目标在单一维度上突出时可能更容易被发现；需要绑定多个特征时通常更依赖注意。不能承诺所有颜色高亮都有效。"
      },
      {
        "term": "序列自我终止搜索",
        "definition": "简化模型中，目标存在平均搜索约一半，无目标需搜索全部；约 2:1 斜率关系依赖模型假设。"
      },
      {
        "term": "低流行率",
        "definition": "罕见目标容易漏检，判断标准可能更保守。降低漏检不能只依赖提醒更认真。"
      },
      {
        "term": "接近相容性原则",
        "definition": "需要整合的信息应便于关联，要求独立关注的信息需避免过度融合；按任务决定布局。"
      }
    ],
    "example": "应用示例：把同一设备的状态与操作结果靠近，跨设备比对时保持一致布局；保留文字或形状线索，不只依赖颜色。",
    "tags": [
      "搜索",
      "查找",
      "颜色",
      "布局",
      "分组",
      "整合",
      "目标"
    ],
    "references": [
      "R05",
      "R06"
    ]
  },
  {
    "id": "displays",
    "title": "显示与交互设计",
    "subtitle": "把数据变成容易理解的状态",
    "points": [
      {
        "term": "图形编码",
        "definition": "位置与长度通常比角度和面积更适合精确数量比较；编码选择仍取决于任务。"
      },
      {
        "term": "绘图与信息表达",
        "definition": "减少无关装饰，保留读数所需的尺度、上下文和标记。"
      },
      {
        "term": "现实性原则与运动部分原则",
        "definition": "显示应符合用户的空间心理模型；运动方向应与被表示的变化一致，冲突时需做任务取舍。"
      },
      {
        "term": "生态界面设计",
        "definition": "先分析工作域约束，再将关键关系和边界映射为可感知的结构。"
      }
    ],
    "example": "应用示例：需要精确比较产线数值时优先试用共用尺度的位置或长度编码，保留单位与合理范围，再测试识读错误。",
    "tags": [
      "显示",
      "图表",
      "仪表",
      "界面",
      "可视化",
      "3D",
      "三维"
    ],
    "references": [
      "R01",
      "R07",
      "R16"
    ]
  },
  {
    "id": "awareness",
    "title": "空间与态势感知",
    "subtitle": "知道发生什么，也知道接下来",
    "points": [
      {
        "term": "参照系转换",
        "definition": "地图与现实朝向不一致时需要转换，可能增加时间和错误；不要把示意曲线当作通用性能预测。"
      },
      {
        "term": "地图朝向",
        "definition": "北向上与航向上分别适合不同的空间理解和导航任务，应按任务选择。"
      },
      {
        "term": "态势感知三层",
        "definition": "L1 知觉关键元素，L2 理解其意义，L3 预测后续发展；看到不等于理解。"
      },
      {
        "term": "态势感知的基础",
        "definition": "注意、搜索与显示设计会影响关键元素被知觉和理解；不要把某研究中的错误比例泛化到所有行业。"
      }
    ],
    "example": "应用示例：设备页同时呈现当前状态、变化趋势及其任务含义；用情境问题检查操作员能否理解与预测。",
    "tags": [
      "态势",
      "空间",
      "地图",
      "导航",
      "预测",
      "趋势",
      "状态"
    ],
    "references": [
      "R01",
      "R08"
    ]
  },
  {
    "id": "memory",
    "title": "工作记忆与外部化",
    "subtitle": "减少需要靠脑内保持的信息",
    "points": [
      {
        "term": "工作记忆",
        "definition": "短时保持并操作任务相关信息；多成分模型含中央执行、语音环路、视空间模板及情景缓冲器。"
      },
      {
        "term": "容量与组块",
        "definition": "7 与 3–5 来自不同测量条件；允许复述和组块会改变表现，不能转成固定菜单项数。"
      },
      {
        "term": "干扰与遗忘",
        "definition": "相似表征可能互相干扰；容量机制仍有争论，不把一种解释当成定论。"
      },
      {
        "term": "识别与外部化",
        "definition": "把选项、清单和当前状态放在界面上，减少回忆负担；专家靠有意义的组块。"
      }
    ],
    "example": "应用示例：多步工单保留“已完成／下一步”与输入摘要，减少切页后重记信息；菜单按任务组织而非机械限制到七项。",
    "tags": [
      "记忆",
      "清单",
      "步骤",
      "七",
      "组块",
      "忘记",
      "回忆"
    ],
    "references": [
      "R02",
      "R09",
      "R10"
    ]
  },
  {
    "id": "workload",
    "title": "工作负荷与多资源",
    "subtitle": "深挖：复杂作业分析与设计改进",
    "points": [
      {
        "term": "负荷是匹配关系",
        "definition": "负荷来自任务需求、人员能力与情境之间的关系；任务难度、主观吃力和资源占用不能互相替代。"
      },
      {
        "term": "四维资源结构",
        "definition": "加工阶段（知觉/认知与反应）、编码（空间/言语）、感知通道（视觉/听觉）、视觉通道（焦点/环境）。动作和言语输出另作反应方式分析，不与感知通道混列。共享资源且需求较高时可能干扰，不能用重叠数直接量化风险。"
      },
      {
        "term": "三类测量",
        "definition": "主观量表、主/次任务绩效、生理指标互相补充。主任务没下降不代表仍有足够余量。"
      },
      {
        "term": "NASA-TLX",
        "definition": "六项为脑力、体力、时间压力、绩效、努力、挫败感。原版需两两比较定权重，Raw-TLX是六项均值；均值仍可比较任务条件，不体现配对权重。绩效按量表锚点统一为较差表现对应较高负荷方向。"
      },
      {
        "term": "打断与恢复",
        "definition": "打断涉及切换、重建和恢复；保留外部状态、选择合适时机，不能假定准备充分就没有切换代价。"
      },
      {
        "term": "报警治理",
        "definition": "分别检查检测、声音/视觉呈现和人员响应。静音不等于改变检测阈值，也不意味着系统不再产生虚报；联合看可行动性、漏报、漏响应、时间和负荷。"
      }
    ],
    "example": "应用示例：分析“读工单＋语音问答”是否共同占用言语加工；先尝试错开时序、保留恢复线索，再比较错误、恢复时间与 TLX。",
    "tags": [
      "负荷",
      "多任务",
      "资源",
      "打断",
      "语音",
      "并行",
      "TLX",
      "疲劳"
    ],
    "references": [
      "R11",
      "R12",
      "R13",
      "R14",
      "R15",
      "R18"
    ]
  }
];
window.REFERENCES = {
  "R01": {
    "label": "Wickens 等，2021",
    "citation": "Wickens, C. D.; Helton, W. S.; Hollands, J. G.; Banbury, S. (2021). Engineering Psychology and Human Performance. Routledge.",
    "url": "https://doi.org/10.4324/9781003177616",
    "access": "已核对出版社的图书介绍、作者与目录，以及 DOI 书目信息；未核对全书。"
  },
  "R02": {
    "label": "Norman，2013",
    "citation": "Norman, D. A. (2013). The Design of Everyday Things: Revised and Expanded Edition. Basic Books.",
    "url": "https://jnd.org/books/the-design-of-everyday-things-revised-and-expanded-edition/",
    "access": "已核对作者官网的图书介绍与出版信息；未核对全书。"
  },
  "R03": {
    "label": "Macmillan & Creelman，2004",
    "citation": "Macmillan, N. A.; Creelman, C. D. (2004). Detection Theory. Psychology Press.",
    "url": "https://doi.org/10.4324/9781410611147",
    "access": "已核对 DOI 注册书目信息；未核对全文。"
  },
  "R04": {
    "label": "Rensink 等，1997",
    "citation": "Rensink, R. A.; O'Regan, J. K.; Clark, J. J. (1997). To See or not to See: The Need for Attention to Perceive Changes in Scenes. Psychological Science, 8(5), 368-373.",
    "url": "https://doi.org/10.1111/j.1467-9280.1997.tb00427.x",
    "access": "已核对 DOI 注册书目信息与摘要；未核对全文。"
  },
  "R05": {
    "label": "Treisman & Gelade，1980",
    "citation": "Treisman, A. M.; Gelade, G. (1980). A feature-integration theory of attention. Cognitive Psychology, 12(1), 97-136.",
    "url": "https://doi.org/10.1016/0010-0285(80)90005-5",
    "access": "已核对 DOI 注册书目信息；未核对全文。"
  },
  "R06": {
    "label": "Wickens & Carswell，1995",
    "citation": "Wickens, C. D.; Carswell, C. M. (1995). The Proximity Compatibility Principle: Its Psychological Foundation and Relevance to Display Design. Human Factors: The Journal of the Human Factors and Ergonomics Society, 37(3), 473-494.",
    "url": "https://doi.org/10.1518/001872095779049408",
    "access": "已核对 DOI 注册书目信息与摘要；未核对全文。"
  },
  "R07": {
    "label": "Cleveland & McGill，1984",
    "citation": "Cleveland, W. S.; McGill, R. (1984). Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods. Journal of the American Statistical Association, 79(387), 531-554.",
    "url": "https://doi.org/10.1080/01621459.1984.10478080",
    "access": "已核对 DOI 注册书目信息；未核对全文。"
  },
  "R08": {
    "label": "Endsley，1995",
    "citation": "Endsley, M. R. (1995). Toward a Theory of Situation Awareness in Dynamic Systems. Human Factors: The Journal of the Human Factors and Ergonomics Society, 37(1), 32-64.",
    "url": "https://doi.org/10.1518/001872095779049543",
    "access": "已核对 DOI 注册书目信息与摘要；未核对全文。"
  },
  "R09": {
    "label": "Cowan，2001",
    "citation": "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87-114.",
    "url": "https://doi.org/10.1017/s0140525x01003922",
    "access": "已核对 DOI 注册书目信息与摘要；未核对全文。"
  },
  "R10": {
    "label": "Baddeley，2000",
    "citation": "Baddeley, A. (2000). The episodic buffer: a new component of working memory?. Trends in Cognitive Sciences, 4(11), 417-423.",
    "url": "https://doi.org/10.1016/s1364-6613(00)01538-2",
    "access": "已核对 DOI 注册书目信息；未核对全文。"
  },
  "R11": {
    "label": "Wickens，2008",
    "citation": "Wickens, C. D. (2008). Multiple Resources and Mental Workload. Human Factors: The Journal of the Human Factors and Ergonomics Society, 50(3), 449-455.",
    "url": "https://doi.org/10.1518/001872008x288394",
    "access": "已核对 DOI 注册书目信息与摘要；未核对全文。"
  },
  "R12": {
    "label": "Wickens，2002",
    "citation": "Wickens, C. D. (2002). Multiple resources and performance prediction. Theoretical Issues in Ergonomics Science, 3(2), 159-177.",
    "url": "https://doi.org/10.1080/14639220210123806",
    "access": "已核对 DOI 注册书目信息；未核对全文。"
  },
  "R13": {
    "label": "Altmann & Trafton，2002",
    "citation": "Altmann, E. M.; Trafton, J. G. (2002). Memory for goals: an activation‐based model. Cognitive Science, 26(1), 39-83.",
    "url": "https://doi.org/10.1207/s15516709cog2601_2",
    "access": "已核对 DOI 注册书目信息与摘要；未核对全文。"
  },
  "R14": {
    "label": "Hart & Staveland，1988",
    "citation": "Hart, S. G.; Staveland, L. E. (1988). Development of NASA-TLX (Task Load Index): Results of Empirical and Theoretical Research. Advances in Psychology, , 139-183.",
    "url": "https://doi.org/10.1016/s0166-4115(08)62386-9",
    "access": "已核对 DOI 注册书目信息；未核对全文。"
  },
  "R15": {
    "label": "Hart，2006",
    "citation": "Hart, S. G. (2006). Nasa-Task Load Index (NASA-TLX); 20 Years Later. Proceedings of the Human Factors and Ergonomics Society Annual Meeting, 50(9), 904-908.",
    "url": "https://doi.org/10.1177/154193120605000909",
    "access": "已核对 DOI 注册书目信息与摘要；未核对全文。"
  },
  "R16": {
    "label": "Vicente & Rasmussen，1992",
    "citation": "Vicente, K.; Rasmussen, J. (1992). Ecological interface design: theoretical foundations. IEEE Transactions on Systems, Man, and Cybernetics, 22(4), 589-606.",
    "url": "https://doi.org/10.1109/21.156574",
    "access": "已核对 DOI 注册书目信息；未核对全文。"
  },
  "R17": {
    "label": "Cvach，2012",
    "citation": "Cvach, M. (2012). Monitor Alarm Fatigue                     : An Integrative Review. Biomedical Instrumentation &amp; Technology, 46(4), 268-277.",
    "url": "https://doi.org/10.2345/0899-8205-46.4.268",
    "access": "已核对 DOI 注册书目信息；未核对全文。"
  },
  "R18": {
    "label": "NASA Ames，量表操作手册",
    "citation": "NASA Ames Research Center, Human Performance Research Group. (n.d.). NASA Task Load Index (TLX), v.1.0: Paper and Pencil Package.",
    "url": "https://ntrs.nasa.gov/api/citations/20000021488/downloads/20000021488.pdf",
    "access": "已读取 NASA 官方操作手册，核对六个维度、15 次两两比较、加权与量尺方向的说明。"
  }
};

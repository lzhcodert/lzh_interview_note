/* 个人面试专栏 · 题库数据 */
window.INTERVIEW_POSTS = [
  {
    id: 'xx-bank-crm-xinchuang-data-migration',
    title: 'xx银行crm系统信创-数据迁移篇-全量和增量迁移',
    category: '项目总结',
    date: '2026-12-03',
    time: '20:46',
    read: 8,
    hot: false,
    tags: ['信创', '数据迁移', 'GoldenDB', 'SQLServer', '双轨跑批', '全量', '增量'],
    summary: '增量不是数据库实时同步，而是按交易日导出文件、经 OBS 与数据湖摆渡后由 GoldenDB 加载；全量是按数据范围划分的策略，bcp 导出 + loader 加载属于其中的一次性铺底。两者是配合关系，不是替代关系。',
    sections: [
      {
        h: '先说结论：增量走文件，不走实时同步',
        html: '<p><strong>这套项目里，增量不是从 SQLServer 数据库直接"流"到 GoldenDB 的，而是以文件为载体、每天一批搬运过去的。</strong>很多人卡住，是因为默认假设了两库之间做实时同步（CDC / 主从复制）——不是的。</p>' +
          '<p>把"双轨"拆开看就清楚了：双轨是两套系统同时跑批、各算各的，最后比对结果。但 GoldenDB 自己跑批需要输入数据，这些增量数据从哪来？<strong>就是从 SQLServer 导出的文件来。</strong></p>' +
          '<p>所以"增量同步"在这套架构里的真实含义是：老系统每天把增量导成文件，文件搬过去，新系统加载文件。中间那层双供双收，就是搬文件的通道——它本来是为了让下游能同时订阅新老两边产出的文件，顺带承担了把老系统增量送给新系统的职责。</p>'
      },
      {
        h: '增量的完整路径：一次跑批走一遍',
        html: '<p>假设 3 月 15 日这天，客户表新增了 100 条、修改了 50 条，数据是这样过去的：</p>' +
          '<ol>' +
          '<li><strong>凌晨，SQLServer 跑批</strong>：把这天的变更按 <code>trxDate=20260315</code> 导出成一个增量文件，比如 <code>crm_delta_20260315.dat</code>。</li>' +
          '<li><strong>双供（老系统侧）</strong>：文件上传到 OBS，再同步到数据湖注册成数据资产，对外发布"文件已就绪"。</li>' +
          '<li><strong>双收（新系统侧）</strong>：GoldenDB 侧通过新数交订阅到这个文件，下载到本地介质，写一条"状态 3 待入数"任务。</li>' +
          '<li><strong>GoldenDB 加载</strong>：批量作业把文件内容加载进 GoldenDB 的目标表。</li>' +
          '<li><strong>两边各自跑批</strong>：SQLServer 用自己的存储过程算出结果，GoldenDB 用翻写后的 Java 批量算出结果。</li>' +
          '<li><strong>比对</strong>：两边结果一致，说明新系统翻写正确。</li>' +
          '</ol>' +
          '<p>整条链路记成一句话：<strong>按交易日导出增量文件 → OBS / 数据湖摆渡 → GoldenDB 加载文件 → 两边跑批结果比对。</strong> storytelling 时把这条链说出来，就说明真懂了双轨机制。</p>'
      },
      {
        h: '两个容易混的点',
        html: '<ul>' +
          '<li><strong>不是 CDC、不是实时</strong>：SQLServer 每笔交易发生时不往 GoldenDB 写，是跑批时按交易日批量导出。所以问"延迟多少"，答案是"一个跑批周期（T+1）"。</li>' +
          '<li><strong>日志表是例外</strong>：它不走文件，走 Kafka——GoldenDB 侧由生产者发消息到 topic，消费者写 ES。这条单独记，别和主链路混在一起讲。</li>' +
          '</ul>' +
          '<p>另外补一句：双轨不等于两套系统完全隔离，文件互通正是双供双收的作用。</p>'
      },
      {
        h: '全量：按数据范围看，bcp + loader 就是全量',
        html: '<p><strong>用 bcp 把老库表整表导出成文件，再用 GoldenDB 的 loader 工具读文件写入库——按数据范围看，这就是全量。</strong>更精确地说，它属于"一次性铺底"：整表全部行导出，在迁移窗口执行一轮，目的是把存量数据一次性搬到 GoldenDB。</p>' +
          '<p>判断依据很简单：导出的是<strong>整表全部行</strong>，而不是按 <code>trxDate</code> 过滤的当日变更行。所以 bcp 整表导出 + loader 整表加载是全量；如果哪天改成按交易日过滤导出一部分，那就变成增量了。</p>'
      },
      {
        h: '三种迁移策略：范围与频率是两个维度',
        html: '<p>资料里把迁移拆成三种策略，"全量"说的是<strong>范围</strong>，"一次性 / 每日"说的是<strong>频率</strong>，别混着说：</p>' +
          '<ul>' +
          '<li><strong>一次性铺底</strong>：范围整表全部行，频率是迁移窗口一次，工具 bcp → loader，作用是存量打底。</li>' +
          '<li><strong>每日全量</strong>：范围整表全部行，频率每天一轮，同样是文件搬运，作用是兜底纠偏。</li>' +
          '<li><strong>每日增量</strong>：范围当日变更行，频率每天一轮，按 <code>trxDate</code> 导出，作用是日常追平。</li>' +
          '</ul>' +
          '<p>我们用的 bcp → loader 属于第一类，只在迁移窗口执行。</p>'
      },
      {
        h: '三个要注意的点',
        html: '<ol>' +
          '<li><strong>"全量"和"一次性"是两个维度</strong>：同样用 bcp + loader，如果每天跑一轮整表，那叫"每日全量"，作用是兜底纠偏；只在迁移窗口跑一轮，才叫"一次性铺底"。三种策略都提到过，别混着说。</li>' +
          '<li><strong>铺底必须和增量衔接上</strong>：铺底是某个时间点的快照，从快照之后到切换前，老系统还在产生新数据，这部分要靠每日增量追平，不然新系统的数据会停在铺底那一刻。所以被追问"铺底和增量之间怎么保证不丢数据"，要能答出"靠交易日切分 + 增量追平"。</li>' +
          '<li><strong>大表不能一把梭</strong>：19T、130 张单表超 5000 万行，实际是按分批、分段、分表做的；分片表还要建 g1–g10 临时表避免跨分片。bcp + loader 是工具层面的动作，分批分段是策略层面的设计，要把两层都说出来。</li>' +
          '</ol>'
      },
      {
        h: '一句话收尾',
        html: '<p><strong>bcp 导出 + loader 加载是"怎么搬"，一次性铺底是"搬什么、搬几次"</strong>——前者是工具，后者是策略，别混为一谈。存量迁移走一次性铺底，日常变更按交易日导出增量文件、走双供双收摆渡后加载，两者配合完成整套信创迁移。</p>'
      }
    ],
    sourceHints: [
      {
        title: 'WorkBuddy 会话分享：总结本地图片资料内容',
        url: 'https://workbuddy.link/p/S1rPOIYNt6vjnSnqTtrl7o?shareId=2d418781-db0f-4ad0-b935-00cb570abdda&ext2=copy_link',
        note: '本篇内容整理自该会话中 WorkBuddy 的两段回答（增量同步链路 + 全量铺底策略）。'
      }
    ]
  }
];

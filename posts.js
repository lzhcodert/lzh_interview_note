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
          '<div class="post-figure"><svg width="100%" viewBox="0 0 680 344" role="img" xmlns="http://www.w3.org/2000/svg"><title>双轨跑批增量同步路径</title><desc>SQLServer 按交易日跑批导出增量文件，经 OBS 与数据湖摆渡，GoldenDB 侧订阅下载并加载入库，同期 GoldenDB 自己也跑批做结果比对。传输载体是文件，不是数据库实时同步。</desc><defs><marker id="arrow-mig" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><text x="40" y="32" font-size="15" font-weight="500" fill="var(--text)">双轨跑批：SQLServer 增量 → GoldenDB 的完整路径</text><text x="40" y="54" font-size="12" fill="var(--muted)">关键点：传的是「文件」，不是数据库实时同步</text><g><rect x="40" y="72" width="185" height="40" rx="8" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/><text x="132" y="92" font-size="13" font-weight="500" fill="#0C447C" text-anchor="middle" dominant-baseline="central">SQLServer（老系统）</text></g><g><rect x="247" y="72" width="185" height="40" rx="8" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/><text x="339" y="92" font-size="13" font-weight="500" fill="#0C447C" text-anchor="middle" dominant-baseline="central">OBS / 数据湖</text></g><g><rect x="454" y="72" width="186" height="40" rx="8" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/><text x="547" y="92" font-size="13" font-weight="500" fill="#0C447C" text-anchor="middle" dominant-baseline="central">GoldenDB（新系统）</text></g><g><rect x="40" y="140" width="185" height="64" rx="8" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/><text x="132" y="162" font-size="13" font-weight="500" fill="#085041" text-anchor="middle" dominant-baseline="central">① 老系统跑批</text><text x="132" y="184" font-size="12" fill="#0F6E56" text-anchor="middle" dominant-baseline="central">按 trxDate 导出增量文件</text></g><g><rect x="247" y="140" width="185" height="64" rx="8" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/><text x="339" y="162" font-size="13" font-weight="500" fill="#085041" text-anchor="middle" dominant-baseline="central">② 文件摆渡</text><text x="339" y="184" font-size="12" fill="#0F6E56" text-anchor="middle" dominant-baseline="central">上传 OBS → 数据湖注册</text></g><g><rect x="454" y="140" width="186" height="64" rx="8" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/><text x="547" y="162" font-size="13" font-weight="500" fill="#085041" text-anchor="middle" dominant-baseline="central">③ 新系统加载</text><text x="547" y="184" font-size="12" fill="#0F6E56" text-anchor="middle" dominant-baseline="central">订阅下载 → 入目标表</text></g><path d="M225 172 L245 172" fill="none" stroke="#0F6E56" stroke-width="1.5" marker-end="url(#arrow-mig)"/><path d="M432 172 L452 172" fill="none" stroke="#0F6E56" stroke-width="1.5" marker-end="url(#arrow-mig)"/><g><rect x="40" y="238" width="600" height="56" rx="12" fill="#FAEEDA" stroke="#BA7517" stroke-width="0.5"/><text x="60" y="266" font-size="13" fill="#633806" dominant-baseline="central">④ 同期 GoldenDB 自己也跑批 → 两边结果比对，验证新系统正确性</text></g><text x="40" y="322" font-size="12" fill="var(--muted)">双轨 ≠ 两套系统完全隔离；文件互通正是双供双收的作用</text></svg></div>' +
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
          '<div class="post-figure"><svg width="100%" viewBox="0 0 680 272" role="img" xmlns="http://www.w3.org/2000/svg"><title>全量与增量的三种迁移策略</title><desc>按数据范围和触发频率区分一次性铺底、每日全量、每日增量三种迁移策略，bcp 导出加 GoldenDB loader 加载属于一次性铺底。</desc><text x="40" y="34" font-size="15" font-weight="500" fill="var(--text)">全量与增量的三种迁移策略</text><text x="40" y="56" font-size="12" fill="var(--muted)">「全量」说的是范围，「一次性 / 每日」说的是频率</text><g><rect x="40" y="80" width="186" height="146" rx="12" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/><text x="56" y="106" font-size="13" font-weight="500" fill="#0C447C">一次性铺底（你的场景）</text><text x="56" y="134" font-size="12" fill="#185FA5">范围：整表全部行</text><text x="56" y="158" font-size="12" fill="#185FA5">频率：迁移窗口一次</text><text x="56" y="182" font-size="12" fill="#185FA5">工具：bcp → loader</text><text x="56" y="206" font-size="12" fill="#185FA5">作用：存量打底</text></g><g><rect x="247" y="80" width="186" height="146" rx="12" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/><text x="263" y="106" font-size="13" font-weight="500" fill="#085041">每日全量</text><text x="263" y="134" font-size="12" fill="#0F6E56">范围：整表全部行</text><text x="263" y="158" font-size="12" fill="#0F6E56">频率：每天一轮</text><text x="263" y="182" font-size="12" fill="#0F6E56">工具：同样是文件搬运</text><text x="263" y="206" font-size="12" fill="#0F6E56">作用：兜底纠偏</text></g><g><rect x="454" y="80" width="186" height="146" rx="12" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/><text x="470" y="106" font-size="13" font-weight="500" fill="#085041">每日增量</text><text x="470" y="134" font-size="12" fill="#0F6E56">范围：当日变更行</text><text x="470" y="158" font-size="12" fill="#0F6E56">频率：每天一轮</text><text x="470" y="182" font-size="12" fill="#0F6E56">工具：按 trxDate 导出</text><text x="470" y="206" font-size="12" fill="#0F6E56">作用：日常追平</text></g><text x="40" y="256" font-size="12" fill="var(--muted)">你用的 bcp → loader 属于第一类：一次性铺底，只在迁移窗口执行</text></svg></div>' +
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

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
  },
  {
    id: 'xx-bank-crm-xinchuang-data-exchange-single-supply-double-receive',
    title: 'xx银行crm系统信创-数据交换链路篇-单供双收',
    category: '项目总结',
    date: '2026-12-03',
    time: '22:46',
    read: 8,
    hot: false,
    tags: ['信创', '数据交换', '双供双收', '单供双收', '新数交', 'OBS', '数据湖', 'NAS'],
    summary: '双供双收是双轨期间的文件交换枢纽：双供把新老两套批量产出的资产文件都上传供下游订阅，双收把上游资产文件同时下载到新老两套系统供跑批使用。单供双收则是新系统供数两阶段解耦、验证期只开第一阶段、文件止步 NAS 的精确表述。',
    sections: [
      {
        h: '先说结论：双供双收 = 双轨期间的文件交换枢纽',
        html: '<p><strong>双供双收你只要抓住一句话：它是双轨期间的"文件交换枢纽"——让新老系统产出的文件都能被下游订阅，也让上游的文件能被统一收进来。</strong></p>' +
          '<p>理解它，先别急着记步骤，先把"双"字拆开——这是最容易卡住的地方。双轨期间，同一份业务数据会有<strong>两套产出</strong>：老 SQLServer 跑批产出一套文件，新 GoldenDB 跑批也产出一套文件。问题来了——下游该订阅谁的？</p>' +
          '<ul>' +
          '<li><strong>双供</strong>：把新老两套批量产出的资产文件<strong>都</strong>上传到新数交，让下游自己按需订阅。</li>' +
          '<li><strong>双收</strong>：上游给的资产文件，<strong>同时</strong>下载到新、老两套系统的目标介质，两边跑批都能用。</li>' +
          '</ul>' +
          '<p>"供"和"收"的主语都是零售 CRM 这个系统：把文件给出去叫供，把文件拿进来叫收。中间的新数交 + OBS + 数据湖是共用的交换枢纽。</p>'
      },
      {
        h: '一个枢纽，两个方向',
        html: '<div class="post-figure"><svg width="100%" viewBox="0 0 680 340" role="img" xmlns="http://www.w3.org/2000/svg"><title>双供双收双向链路总览</title><desc>以零售 CRM 为视角，供是出站链路：扫信号、上传 OBS、调发布通知、数据湖注册供下游订阅；收是入站链路：扫信号、下载文件、写状态3待入数、生成信号供下游取数。两条链路共用 OBS、数据湖、新数交构成的交换枢纽。</desc><defs><marker id="arrow-ds" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><text x="40" y="34" font-size="15" font-weight="500" fill="var(--text)">双供双收：一个枢纽，两个方向</text><text x="40" y="54" font-size="12" fill="var(--muted)">都以零售 CRM 为主语：把文件给出去叫「供」，把文件拿进来叫「收」</text><text x="40" y="80" font-size="13" font-weight="500" fill="#185FA5">供 · 出站：把自己的资产文件供给下游</text><g><rect x="40" y="92" width="132" height="56" rx="8" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/><text x="106" y="113" font-size="13" font-weight="500" fill="#0C447C" text-anchor="middle" dominant-baseline="central">① 扫信号文件</text><text x="106" y="132" font-size="12" fill="#185FA5" text-anchor="middle" dominant-baseline="central">源介质资产就绪</text></g><path d="M172 120 L193 120" fill="none" stroke="#185FA5" stroke-width="1.5" marker-end="url(#arrow-ds)"/><g><rect x="196" y="92" width="132" height="56" rx="8" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/><text x="262" y="113" font-size="13" font-weight="500" fill="#0C447C" text-anchor="middle" dominant-baseline="central">② 上传 OBS</text><text x="262" y="132" font-size="12" fill="#185FA5" text-anchor="middle" dominant-baseline="central">资产文件落地</text></g><path d="M328 120 L349 120" fill="none" stroke="#185FA5" stroke-width="1.5" marker-end="url(#arrow-ds)"/><g><rect x="352" y="92" width="132" height="56" rx="8" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/><text x="418" y="113" font-size="13" font-weight="500" fill="#0C447C" text-anchor="middle" dominant-baseline="central">③ 调发布通知</text><text x="418" y="132" font-size="12" fill="#185FA5" text-anchor="middle" dominant-baseline="central">新数交同步</text></g><path d="M484 120 L505 120" fill="none" stroke="#185FA5" stroke-width="1.5" marker-end="url(#arrow-ds)"/><g><rect x="508" y="92" width="132" height="56" rx="8" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/><text x="574" y="113" font-size="13" font-weight="500" fill="#0C447C" text-anchor="middle" dominant-baseline="central">④ 数据湖注册</text><text x="574" y="132" font-size="12" fill="#185FA5" text-anchor="middle" dominant-baseline="central">下游查元数据</text></g><path d="M339 148 L339 164" fill="none" stroke="#888780" stroke-width="0.5" stroke-dasharray="3 3"/><g><rect x="40" y="166" width="600" height="40" rx="8" fill="var(--color-background-secondary)" stroke="var(--color-border-secondary)" stroke-width="0.5"/><text x="340" y="186" font-size="13" font-weight="500" fill="var(--text)" text-anchor="middle" dominant-baseline="central">交换枢纽：OBS 对象存储 + 数据湖 + 新数交</text></g><path d="M339 206 L339 238" fill="none" stroke="#888780" stroke-width="0.5" stroke-dasharray="3 3"/><text x="40" y="228" font-size="13" font-weight="500" fill="#0F6E56">收 · 入站：把上游的资产文件收到本地</text><g><rect x="40" y="240" width="132" height="56" rx="8" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/><text x="106" y="261" font-size="13" font-weight="500" fill="#085041" text-anchor="middle" dominant-baseline="central">① 扫信号文件</text><text x="106" y="280" font-size="12" fill="#0F6E56" text-anchor="middle" dominant-baseline="central">obs 源介质就绪</text></g><path d="M172 268 L193 268" fill="none" stroke="#0F6E56" stroke-width="1.5" marker-end="url(#arrow-ds)"/><g><rect x="196" y="240" width="132" height="56" rx="8" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/><text x="262" y="261" font-size="13" font-weight="500" fill="#085041" text-anchor="middle" dominant-baseline="central">② 下载文件</text><text x="262" y="280" font-size="12" fill="#0F6E56" text-anchor="middle" dominant-baseline="central">到 win/linux 介质</text></g><path d="M328 268 L349 268" fill="none" stroke="#0F6E56" stroke-width="1.5" marker-end="url(#arrow-ds)"/><g><rect x="352" y="240" width="132" height="56" rx="8" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/><text x="418" y="261" font-size="13" font-weight="500" fill="#085041" text-anchor="middle" dominant-baseline="central">③ 查配置表</text><text x="418" y="280" font-size="12" fill="#0F6E56" text-anchor="middle" dominant-baseline="central">写状态3待入数</text></g><path d="M484 268 L505 268" fill="none" stroke="#0F6E56" stroke-width="1.5" marker-end="url(#arrow-ds)"/><g><rect x="508" y="240" width="132" height="56" rx="8" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/><text x="574" y="261" font-size="13" font-weight="500" fill="#085041" text-anchor="middle" dominant-baseline="central">④ 生成信号</text><text x="574" y="280" font-size="12" fill="#0F6E56" text-anchor="middle" dominant-baseline="central">下游批量取数</text></g><text x="40" y="322" font-size="12" fill="var(--muted)">信号文件 = 「文件已完整就绪」的通知，下游看到信号才取数</text></svg></div>'
      },
      {
        h: '为什么非要这么绕',
        html: '<p>没有这套机制时，上下游是点对点直连的：老系统直接把文件丢给下游。双轨后变成"两个提供方 × 多个下游"，各走各的必然乱套。所以统一走枢纽：所有文件先上传 OBS、在数据湖注册成<strong>数据资产</strong>，下游查元数据按需订阅——不管文件是老系统产的还是新系统产的，都从同一个入口拿。</p>' +
          '<p>这也回答了前一轮的疑问：<strong>老系统的增量文件正是通过"供"上传、新系统通过"收"下载，才到了 GoldenDB</strong>。双供双收本来是为下游订阅设计的，顺带承担了双轨期间新老之间的文件摆渡。</p>'
      },
      {
        h: '供和收各做什么：两个关键机制',
        html: '<p>四条步骤里最关键的是两个：</p>' +
          '<ul>' +
          '<li><strong>信号文件</strong>：一个"文件已完整就绪"的通知。下游看到信号才敢取数，避免读到写了一半的文件。</li>' +
          '<li><strong>状态 3 待入数</strong>：收完文件后往状态表写一条任务，标记"这个文件要入数"，工作流跑批时按这个状态取数处理。如果文件不在数据同步配置表里，说明不是给跑批用的，就跳过。</li>' +
          '</ul>'
      },
      {
        h: '面试口述版',
        html: '<blockquote>双供双收是双轨期间的文件交换机制。因为新老系统同时跑批、都会产出资产文件，下游不知道该订阅谁的，所以我们把两边的文件都上传到新数交，在数据湖注册成数据资产，下游按元数据统一订阅，这就是双供。反过来，上游的资产文件要同时下载到新老两套系统的目标介质，供两边跑批使用，这就是双收。整个过程靠信号文件保证文件完整性，收文件后写一条"状态 3 待入数"任务给工作流跑批取数。我负责的是这套链路的作业开发，以及配套的状态表和日志表排查机制。</blockquote>' +
          '<p>一点提醒：面试官可能追问"<strong>供和收会不会交叉</strong>"——资料里明确写了两者<strong>没有交叉</strong>，供是供、收是收，各自独立。这个细节答出来，说明你是真做过而不是背概念。</p>'
      },
      {
        h: '澄清：新系统供数其实是"单供"、两阶段解耦',
        html: '<p>经过澄清，"新系统这边供数"的准确口径是两阶段解耦，验证期<strong>生产只开第一阶段</strong>，文件止步 NAS：</p>' +
          '<ul>' +
          '<li><strong>阶段一（出数异步批量）</strong>：读 GoldenDB 资产表 → 用 loader 导出成文件 → 写到 Linux 挂载的 NAS 盘 → 生成信号文件。这个阶段在验证期<strong>是开的</strong>，因为它产出的文件正是比对的素材。</li>' +
          '<li><strong>阶段二（上传作业）</strong>：扫 NAS 下的信号文件 → 检测到信号就上传 OBS → 发布通知 → 数据湖注册 → 下游订阅。这个阶段在验证期<strong>生产没开</strong>，所以那些准确性未经验证的文件不会被推到数据湖。</li>' +
          '</ul>' +
          '<p>关键点是<strong>开关卡在上传作业这一层，文件根本出不了 NAS</strong>。整条逻辑闭环：NAS 上的文件是比对的输入，对账通过后打开上传作业，这批已经生成好的文件才会经 OBS → 数据湖 → 下游订阅。</p>'
      },
      {
        h: '两阶段与生产开关状态',
        html: '<div class="post-figure"><svg width="100%" viewBox="0 0 680 356" role="img" xmlns="http://www.w3.org/2000/svg"><title>新系统供数两阶段与生产开关状态</title><desc>新系统供数分两阶段：阶段一出数异步批量读 GoldenDB、经 loader 导出文件写入 Linux 挂载的 NAS 盘并生成信号，验证期开启；阶段二上传作业扫描 NAS 信号、上传 OBS、发布通知、数据湖注册，验证期关闭。文件止步于 NAS，老系统两阶段都跑，正常对外供数。</desc><defs><marker id="arrow-stage" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><text x="40" y="34" font-size="15" font-weight="500" fill="var(--text)">新系统供数：两个阶段，生产只开第一阶段</text><text x="40" y="54" font-size="12" fill="var(--muted)">我上一轮说错了：文件连 OBS 都没到，止步在 NAS</text><text x="40" y="82" font-size="13" font-weight="500" fill="#0F6E56">阶段 1 · 出数异步批量（验证期开启）</text><g><rect x="40" y="94" width="132" height="56" rx="8" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/><text x="106" y="115" font-size="13" font-weight="500" fill="#085041" text-anchor="middle" dominant-baseline="central">读 GoldenDB</text><text x="106" y="134" font-size="12" fill="#0F6E56" text-anchor="middle" dominant-baseline="central">资产表数据</text></g><path d="M172 122 L193 122" fill="none" stroke="#0F6E56" stroke-width="1.5" marker-end="url(#arrow-stage)"/><g><rect x="196" y="94" width="132" height="56" rx="8" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/><text x="262" y="115" font-size="13" font-weight="500" fill="#085041" text-anchor="middle" dominant-baseline="central">loader 导出</text><text x="262" y="134" font-size="12" fill="#0F6E56" text-anchor="middle" dominant-baseline="central">出成文件</text></g><path d="M328 122 L349 122" fill="none" stroke="#0F6E56" stroke-width="1.5" marker-end="url(#arrow-stage)"/><g><rect x="352" y="94" width="132" height="56" rx="8" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/><text x="418" y="115" font-size="13" font-weight="500" fill="#085041" text-anchor="middle" dominant-baseline="central">写入 Linux NAS</text><text x="418" y="134" font-size="12" fill="#0F6E56" text-anchor="middle" dominant-baseline="central">挂载盘落地</text></g><path d="M484 122 L505 122" fill="none" stroke="#0F6E56" stroke-width="1.5" marker-end="url(#arrow-stage)"/><g><rect x="508" y="94" width="132" height="56" rx="8" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/><text x="574" y="115" font-size="13" font-weight="500" fill="#085041" text-anchor="middle" dominant-baseline="central">生成信号文件</text><text x="574" y="134" font-size="12" fill="#0F6E56" text-anchor="middle" dominant-baseline="central">待上传作业扫</text></g><text x="40" y="182" font-size="13" font-weight="500" fill="var(--color-text-tertiary)">阶段 2 · 上传作业（验证期生产未开启）</text><g><rect x="40" y="194" width="132" height="56" rx="8" fill="var(--color-background-secondary)" stroke="var(--color-border-secondary)" stroke-width="0.5" stroke-dasharray="4 3"/><text x="106" y="215" font-size="13" font-weight="500" fill="var(--color-text-tertiary)" text-anchor="middle" dominant-baseline="central">扫 NAS 信号</text><text x="106" y="234" font-size="12" fill="var(--color-text-tertiary)" text-anchor="middle" dominant-baseline="central">检测到信号</text></g><path d="M172 222 L193 222" fill="none" stroke="#888780" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#arrow-stage)"/><g><rect x="196" y="194" width="132" height="56" rx="8" fill="var(--color-background-secondary)" stroke="var(--color-border-secondary)" stroke-width="0.5" stroke-dasharray="4 3"/><text x="262" y="215" font-size="13" font-weight="500" fill="var(--color-text-tertiary)" text-anchor="middle" dominant-baseline="central">上传 OBS</text><text x="262" y="234" font-size="12" fill="var(--color-text-tertiary)" text-anchor="middle" dominant-baseline="central">文件落地</text></g><path d="M328 222 L349 222" fill="none" stroke="#888780" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#arrow-stage)"/><g><rect x="352" y="194" width="132" height="56" rx="8" fill="var(--color-background-secondary)" stroke="var(--color-border-secondary)" stroke-width="0.5" stroke-dasharray="4 3"/><text x="418" y="215" font-size="13" font-weight="500" fill="var(--color-text-tertiary)" text-anchor="middle" dominant-baseline="central">发布通知</text><text x="418" y="234" font-size="12" fill="var(--color-text-tertiary)" text-anchor="middle" dominant-baseline="central">新数交同步</text></g><path d="M484 222 L505 222" fill="none" stroke="#888780" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#arrow-stage)"/><g><rect x="508" y="194" width="132" height="56" rx="8" fill="var(--color-background-secondary)" stroke="var(--color-border-secondary)" stroke-width="0.5" stroke-dasharray="4 3"/><text x="574" y="215" font-size="13" font-weight="500" fill="var(--color-text-tertiary)" text-anchor="middle" dominant-baseline="central">数据湖注册</text><text x="574" y="234" font-size="12" fill="var(--color-text-tertiary)" text-anchor="middle" dominant-baseline="central">下游订阅</text></g><g><rect x="40" y="272" width="600" height="68" rx="12" fill="#FAEEDA" stroke="#BA7517" stroke-width="0.5"/><text x="60" y="297" font-size="12" fill="#633806" dominant-baseline="central">新系统：文件止步 NAS，用于比对；上传作业不开，下游订阅不到</text><text x="60" y="321" font-size="12" fill="#633806" dominant-baseline="central">老系统：两个阶段都在跑，正常对外供数</text></g></svg></div>'
      },
      {
        h: '更新后的最终面试表述',
        html: '<blockquote>新系统的供数拆成两个阶段：出数异步批量和上传作业。验证期只开第一阶段——出数作业读 GoldenDB 的资产表，用 loader 导出文件写到 Linux 挂载的 NAS 盘并生成信号；第二阶段上传作业在生产是关闭的，它扫到 NAS 信号才会上传 OBS、注册数据湖。所以新系统的文件止步于 NAS，用来和老系统做比对，下游订阅不到。等对账完全一致后，才打开上传作业，让这些文件进入数据湖供下游订阅。</blockquote>' +
          '<p>这个版本把"两阶段解耦 + 开关卡在哪 + 比对素材从哪来"都讲清楚了，比只说"文件已上传 OBS"更精准，建议作为最终口径记下来。</p>'
      }
    ],
    sourceHints: [
      {
        title: 'WorkBuddy 会话分享：总结本地图片资料内容',
        url: 'https://workbuddy.link/p/cXLImmocETH1g40dT9TtCY?shareId=13ac0671-cbb3-43ef-9e31-e0b1f824177c&ext2=copy_link',
        note: '本篇内容整理自该会话中 WorkBuddy 的两段回答（双供双收机制 + 新系统供数两阶段澄清）。'
      }
    ]
  }
];

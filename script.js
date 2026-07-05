const projects = [
  {
    name: "Smart-Networked-Clock-System",
    title: "Smart Networked Clock System / 智能联网时钟系统",
    url: "https://github.com/Cyh29hao/Smart-Networked-Clock-System",
    category: "embedded",
    categoryName: "嵌入式 / 软硬件系统",
    core: true,
    image: "https://raw.githubusercontent.com/Cyh29hao/Smart-Networked-Clock-System/main/docs/screenshots/home-1280x720.png",
    tags: ["C", "TM4C1294", "S800", "UART", "PyQt5"],
    summary: "从一门 ARM 大作业出发，我把它整理成了一个更完整的智能联网时钟系统：板端负责时间、按键、显示和串口事件，上位机负责配置、数字孪生、网络对时、天气和日程提醒。",
    story: "这个项目的价值不在于功能名字多，而在于它把 MCU 固件、PC 上位机、串口协议、测试记录和提交包放在同一条工程链上。README 里保留了 Keil 构建、真机烧录、教师协议回归和最终 v2.2 的验证记录，所以陌生人能看到它不是一个只停在界面截图上的作业。",
    value: "能说明：嵌入式状态机、串口协议、上位机协同、交付整理和验证意识。",
  },
  {
    name: "D2NN-ViT-KD-Ver11r-Reproducible",
    title: "D2NN Ver11r Reproducible Archive",
    url: "https://github.com/Cyh29hao/D2NN-ViT-KD-Ver11r-Reproducible",
    category: "ai-hardware",
    categoryName: "硬件 AI / AI 与芯片相关",
    core: true,
    tags: ["PyTorch", "Jupyter", "D2NN", "ViT", "KD"],
    summary: "我从 diffraction backbone 的多版实验材料里，整理出一个更适合公开的 D2NN / ViT / knowledge distillation Ver11r 版本。",
    story: "这个仓库重点不是把科研练习包装成成果，而是把“哪一版最好、怎么运行、哪些资产不能开源、验证到什么程度”讲清楚。它保留 notebook、脚本、版本说明和 smoke test 思路，也明确排除了数据集、ViT 权重和 checkpoint。",
    value: "能说明：硬件 AI 方向的学习积累、复现意识、版本边界和开源发布判断。",
  },
  {
    name: "shuixian-skill",
    title: "Shuixian Skill / 水仙 Skill",
    url: "https://github.com/Cyh29hao/shuixian-skill",
    category: "software",
    categoryName: "软件工具 / AI-assisted",
    core: true,
    image: "https://raw.githubusercontent.com/Cyh29hao/shuixian-skill/main/assets/hero-preview-v12.png",
    tags: ["Python", "Codex Skill", "Importers", "Prompt Workflow"],
    summary: "这是一个围绕 Codex skill 的工具化项目，用来把结构化文本、聊天记录或素材整理成可配置的 self-mirror companion skill。",
    story: "它不是一句“会用 AI”就结束的尝试，而是把导入器、画像分析、prompt 生成、隐私边界、starter pack 和版本回滚都做成了可检查的文件结构。这个项目也反映了我怎样使用 AGENTS.md、上下文继承和长任务管理来让 Codex 做更稳定的工程协作。",
    value: "能说明：AI-assisted development、上下文管理、工具设计和对隐私/边界的敏感度。",
  },
  {
    name: "Static-Online-Minesweeper-Game",
    title: "Static Online Minesweeper Game / 在线扫雷",
    url: "https://github.com/Cyh29hao/Static-Online-Minesweeper-Game",
    liveUrl: "https://cyh29hao.github.io/Static-Online-Minesweeper-Game/",
    category: "software",
    categoryName: "软件工具 / Web",
    core: true,
    tags: ["HTML", "JavaScript", "GitHub Pages", "Supabase"],
    summary: "这是一个可以直接打开玩的静态在线扫雷逻辑题项目：前端负责交互，题面从一开始给出完整数字线索，玩家需要标出雷和安全格。",
    story: "它的完整性体现在小地方：45 个整理过的 puzzle、浏览器本地玩法、可选 Supabase 排行榜、localStorage fallback，以及用于检查题面性质的 puzzle_audit.py。相比单纯写一个小游戏，它更像一个可以长期放在 GitHub Pages 上的轻量作品。",
    value: "能说明：前端交互、静态部署、小游戏规则整理和可玩性打磨。",
  },
  {
    name: "The-SJTU-Intelligent-Optoelectronic-Computing-Lab",
    title: "SJTU Intelligent Optoelectronic Computing Lab Website",
    url: "https://github.com/Cyh29hao/The-SJTU-Intelligent-Optoelectronic-Computing-Lab",
    liveUrl: "https://opticompt-lab.sjtu.edu.cn",
    category: "ai-hardware",
    categoryName: "硬件 AI / Web 交付",
    core: true,
    tags: ["Website", "Deployment", "Maintenance"],
    summary: "这是上海交通大学光电智能计算实验室网站的公开仓库和线上站点，连接了我对硬件 AI 方向的兴趣和真实 Web 交付。",
    story: "这个项目不是个人练习页，而是一个真实团队需要被外界访问和理解的窗口。它要求页面结构、内容呈现、部署和后续维护都尽量稳妥，也让我把“技术项目展示”从个人仓库扩展到组织级页面。",
    value: "能说明：Web 交付、信息组织、部署维护和实验室方向相关背景。",
  },
  {
    name: "Engineering-Modeling-and-Simulation-MATLAB-Cases",
    title: "Engineering Modeling and Simulation MATLAB Cases",
    url: "https://github.com/Cyh29hao/Engineering-Modeling-and-Simulation-MATLAB-Cases",
    category: "modeling",
    categoryName: "MATLAB / 建模仿真",
    core: true,
    image: "https://raw.githubusercontent.com/Cyh29hao/Engineering-Modeling-and-Simulation-MATLAB-Cases/main/case2/figures/case2_submit_reliability.png",
    tags: ["MATLAB", "Spline", "Genetic Search", "Monte Carlo"],
    summary: "我从工程问题建模与仿真课程文件夹里实际核对并整理出两个适合公开的 MATLAB case：测量点优化和系统可靠性仿真。",
    story: "Case 1 用三次样条插值、代价函数和遗传搜索寻找测量点方案；Case 2 用 Monte Carlo 估计可靠度和 MTTF，并记录失效后 revival 现象。公开仓库只保留代码、数据、结果图表和运行说明，不机械上传课程题面、报告和历史备份。",
    value: "能说明：MATLAB 建模、仿真、优化、结果可视化，以及公开材料筛选能力。",
  },
  {
    name: "smart-electronic-scale-based-on-Energia",
    title: "Smart Electronic Scale Based on Energia",
    url: "https://github.com/Cyh29hao/smart-electronic-scale-based-on-Energia",
    category: "embedded",
    categoryName: "嵌入式 / 软硬件系统",
    tags: ["Energia", "HX711", "TimerA", "Calibration"],
    summary: "一个 Energia + HX711 的智能电子秤原型，围绕称重读数、校准、去皮、单位切换、滤波和串口输出展开。",
    story: "项目把传感器读数和用户交互放到同一条状态流程里：读数需要稳定，按钮需要可用，校准参数需要可解释，最终输出也要便于调试。它是一个小型但比较完整的嵌入式课程样本。",
    value: "能说明：传感器接口、数据滤波、标定和嵌入式交互状态设计。",
  },
  {
    name: "Simple-water-dispenser-based-on-Energia",
    title: "Simple Water Dispenser Based on Energia",
    url: "https://github.com/Cyh29hao/Simple-water-dispenser-based-on-Energia",
    category: "embedded",
    categoryName: "嵌入式 / 状态机",
    tags: ["Energia", "FSM", "TimerA", "LED"],
    summary: "一个简易饮水机状态机项目，用按键和 LED 模拟童锁、解锁和放水流程。",
    story: "这个项目很小，但边界清楚：它关注的是有限状态机如何把真实设备流程拆成可验证的状态和转移。公开仓库保留代码、状态图/流程图和双语说明，不把课程报告机械放进来。",
    value: "能说明：状态机建模、嵌入式入门交互和课程项目公开整理。",
  },
  {
    name: "ARM-based-temperature-sensing-and-transmission-project",
    title: "ARM Temperature Sensing and Transmission",
    url: "https://github.com/Cyh29hao/ARM-based-temperature-sensing-and-transmission-project",
    category: "embedded",
    categoryName: "嵌入式 / 硬件实验",
    tags: ["C", "ARM", "LM75BD", "ADC", "TM1638"],
    summary: "ARM 温度采集与传输综合实验，包含双板 Keil 工程、LM75BD、ADC、显示、编码传输和报告。",
    story: "相比单点功能，这个实验链条更长：温度与电压数据需要被采集、显示、编码、传输和复核。它也补足了我偏硬件背景中的实验与调试痕迹。",
    value: "能说明：硬件实验链路、C/Keil 工程组织和基础调试经验。",
  },
  {
    name: "Signals-and-Systems-Course-Project",
    title: "Signals and Systems Course Project",
    url: "https://github.com/Cyh29hao/Signals-and-Systems-Course-Project",
    category: "modeling",
    categoryName: "建模 / 信号处理",
    tags: ["Python", "FFT", "Audio", "Tkinter"],
    summary: "信号与系统课程项目公开版，围绕音频傅里叶变换、频谱可视化、低通滤波和简易人声消除整理。",
    story: "我把原始课程提交材料收成一个更干净的公开版本：保留源代码、Tkinter GUI、合成 demo 音频和运行说明，排除课程 PDF、原始歌曲样例、exe 和含学号报告。它的重点是让课程理论能被重新运行和检查。",
    value: "能说明：信号处理基础、Python 实验整理和公开边界判断。",
  },
  {
    name: "AMS-Assistant-for-Maritime-Service",
    title: "AMS Assistant for Maritime Service",
    url: "https://github.com/Cyh29hao/AMS-Assistant-for-Maritime-Service",
    category: "software",
    categoryName: "自动化 / 桌面工具",
    tags: ["Python", "Desktop", "Excel", "Word"],
    summary: "面向航运服务流程的本地桌面自动化工作台，覆盖合同、通关、船期、表格同步和业务包机制。",
    story: "这个项目来自真实业务流程中的重复劳动：文档要生成，表格要同步，信息入口要统一，私密业务包也要和公开代码分开。它不是单一脚本，而是一个工作台式原型。",
    value: "能说明：需求拆解、办公自动化、桌面工具和数据边界意识。",
  },
  {
    name: "Mail-Sorting-Assistant-for-Maritime-Service",
    title: "Mail Sorting Assistant for Maritime Service",
    url: "https://github.com/Cyh29hao/Mail-Sorting-Assistant-for-Maritime-Service",
    category: "software",
    categoryName: "自动化 / 服务端",
    tags: ["Python", "FastAPI", "SQLite", "IMAP"],
    summary: "航运邮件同步、抽取和查询 MVP，包含 FastAPI、SQLite、IMAP 增量同步和网页界面。",
    story: "它把散落在邮件里的业务信息变成可查询、可抽取、可追踪的本地服务。项目规模不大，但从 IMAP 同步到数据库、规则抽取和 Web UI 都有一条完整路径。",
    value: "能说明：轻量后端、数据入库、业务信息抽取和原型交付。",
  },
  {
    name: "Automatic-Sync-Assistant-for-Excel-Files",
    title: "Automatic Sync Assistant for Excel Files",
    url: "https://github.com/Cyh29hao/Automatic-Sync-Assistant-for-Excel-Files",
    category: "software",
    categoryName: "自动化 / 办公工具",
    tags: ["Python", "Excel", "GUI", "PyInstaller"],
    summary: "Excel Sync Manager V1，用于源表监听、列同步、锁文件重试和打包交付。",
    story: "这个小工具面对的是很日常但容易出错的办公流程：多个表格之间要同步，Excel/WPS 可能锁文件，用户需要一个可操作界面而不是命令行。项目记录了从脚本到 GUI 再到打包的过程。",
    value: "能说明：办公自动化、异常处理、GUI 包装和交付意识。",
  },
  {
    name: "clash-royale-card-balance-statistics",
    title: "Clash Royale Card Balance Statistics",
    url: "https://github.com/Cyh29hao/clash-royale-card-balance-statistics",
    category: "modeling",
    categoryName: "数据分析 / 报告",
    tags: ["Python", "Selenium", "Statistics", "LaTeX"],
    summary: "基于 RoyaleAPI 的概率统计课程项目，报告 168 张卡牌和 39,429,252 加权 matchup 样本。",
    story: "这个项目把网页数据采集、清洗、加权统计、可视化和 LaTeX/PDF 报告串成了一条完整流水线。它更像一次数据分析课程项目的公开复盘，而不是单纯爬虫练习。",
    value: "能说明：数据采集、统计分析、报告生成和结果表达。",
  },
  {
    name: "D2NN-ViT-KD-final",
    title: "D2NN-ViT-KD Final Archive",
    url: "https://github.com/Cyh29hao/D2NN-ViT-KD-final",
    category: "ai-hardware",
    categoryName: "硬件 AI / 阶段归档",
    tags: ["Jupyter", "PyTorch", "D2NN", "ViT"],
    summary: "较早的 D2NN / ViT / KD 复现打包版本，适合作为 Ver11r 严格公开版之前的阶段性痕迹。",
    story: "它保留了复现工作从草稿到归档的中间形态：notebook、requirements、路径说明、缓存和报告都在里面。现在它不再作为首推项目，而是作为核心 Ver11r 的背景材料。",
    value: "能说明：科研练习迭代过程和早期整理方式。",
  },
  {
    name: "My-own-D2NN-Research-Practices",
    title: "My Own D2NN Research Practices",
    url: "https://github.com/Cyh29hao/My-own-D2NN-Research-Practices",
    category: "ai-hardware",
    categoryName: "硬件 AI / 学习轨迹",
    tags: ["Jupyter", "D2NN", "CIFAR-10", "ViT"],
    summary: "个人 D2NN 研究练习空间，包含 D2NN/CIFAR-10、ViT、KD notebook 和设计笔记。",
    story: "它更像一个开放学习轨迹：有探索、对比、试错和整理。放在主页中不是为了证明成熟成果，而是让人看到我如何从零碎实验逐步靠近更严格的复现版本。",
    value: "能说明：学习轨迹、实验记录和研究方向兴趣。",
  },
  {
    name: "SJTUCTF-2026-Experience",
    title: "SJTUCTF 2026 Experience",
    url: "https://github.com/Cyh29hao/SJTUCTF-2026-Experience",
    category: "other",
    categoryName: "其他 / CTF",
    tags: ["CTF", "Web", "Crypto", "Reverse", "Codex"],
    summary: "SJTUCTF 2026 线上赛、线下赛经历归档；两场均二等奖，线上使用 Codex 辅助，线下断网自主思考。",
    story: "这个仓库把 write-up 当成经历主线，但也明确说明 AI 辅助边界。它想呈现的是我能快速进入陌生领域、用 Agent 辅助学习和复盘，同时在线下断网环境下完成自己会做的题。",
    value: "能说明：安全方向素养、快速入门能力和对 Agent 能力边界的认识。",
  },
  {
    name: "Public-Writing-and-AI-Notes",
    title: "Public Writing and AI Notes",
    url: "https://github.com/Cyh29hao/Public-Writing-and-AI-Notes",
    category: "other",
    categoryName: "其他 / 写作",
    tags: ["Writing", "AI Reflection", "D2NN Explainer"],
    summary: "公开写作和 AI 使用反思索引，包括对 AI 把事情干错的思考和 D2NN 科普计划。",
    story: "写作在主页里是次要证据，但它能补充说明我如何解释技术、复盘工具失误、把 D2NN 这类内容讲给非专业读者。它不替代代码项目，也不会被包装成工程成果。",
    value: "能说明：表达能力、技术解释和反思习惯。",
  },
  {
    name: "Interesting-algorithms-in-my-OI-journey",
    title: "Interesting Algorithms in My OI Journey",
    url: "https://github.com/Cyh29hao/Interesting-algorithms-in-my-OI-journey",
    category: "other",
    categoryName: "其他 / OI",
    tags: ["C++", "Algorithms", "OI"],
    summary: "高中 OI 时期 C++ 算法旧档，写于 AI coding 之前。",
    story: "它不是当前主页的主线，但能说明我早期做过算法训练，也留下了一些纯手写 C++ 练习痕迹。放在次要区域，比把它包装成核心项目更诚实。",
    value: "能说明：早期算法训练和调试习惯。",
  },
];

const coreGrid = document.querySelector("#coreProjects");
const projectList = document.querySelector("#projectList");
const projectCount = document.querySelector("#projectCount");
const searchInput = document.querySelector("#projectSearch");
const filterButtons = [...document.querySelectorAll(".filter-button")];
let activeFilter = "all";

function tagsMarkup(tags) {
  return tags.map((tag) => `<span>${tag}</span>`).join("");
}

function renderCoreProjects() {
  coreGrid.innerHTML = projects
    .filter((project) => project.core)
    .map((project, index) => {
      const image = project.image
        ? `<div class="core-media"><img src="${project.image}" alt="${project.title} 预览图" loading="lazy" /></div>`
        : `<aside class="core-note"><span>${project.categoryName}</span><strong>${project.tags.slice(0, 3).join(" / ")}</strong><small>${project.value}</small></aside>`;
      const liveLink = project.liveUrl
        ? `<a class="project-link" href="${project.liveUrl}" target="_blank" rel="noreferrer">打开在线版本</a>`
        : "";
      return `
        <article class="core-card ${project.image ? "" : "no-image"}">
          <div class="core-content">
            <div class="core-kicker">
              <span class="core-label">★ 核心作品</span>
              <span class="core-number">${String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3>${project.title}</h3>
            <p class="core-summary">${project.summary}</p>
            <p class="core-story">${project.story}</p>
            <p class="project-value">${project.value}</p>
            <div class="meta-list">${tagsMarkup(project.tags)}</div>
            <div class="core-actions">
              <a class="project-link primary-link" href="${project.url}" target="_blank" rel="noreferrer">打开仓库</a>
              ${liveLink}
            </div>
          </div>
          ${image}
        </article>
      `;
    })
    .join("");
}

function projectMatches(project, query) {
  if (activeFilter !== "all" && project.category !== activeFilter) return false;
  if (!query) return true;
  const haystack = [
    project.name,
    project.title,
    project.categoryName,
    project.summary,
    project.story,
    project.value,
    project.tags.join(" "),
  ].join(" ").toLowerCase();
  return haystack.includes(query.toLowerCase());
}

function renderProjectList() {
  const query = searchInput.value.trim();
  const shown = projects.filter((project) => projectMatches(project, query));

  projectList.innerHTML = shown
    .map((project) => `
      <article class="project-card ${project.core ? "is-core" : ""}">
        <span class="project-category">${project.core ? "★ 核心 · " : ""}${project.categoryName}</span>
        <div>
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          <p class="project-storyline">${project.value}</p>
          <div class="project-tags">${project.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        </div>
        <a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">打开</a>
      </article>
    `)
    .join("");

  projectCount.textContent = `当前显示 ${shown.length} / ${projects.length} 个公开项目；核心作品已置顶，fork 和牵强项未收录。`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderProjectList();
  });
});

searchInput.addEventListener("input", renderProjectList);

renderCoreProjects();
renderProjectList();

const projects = [
  {
    name: "Smart-Networked-Clock-System",
    title: "Smart Networked Clock System / 智能联网时钟系统",
    url: "https://github.com/Cyh29hao/Smart-Networked-Clock-System",
    category: "embedded",
    categoryName: "嵌入式 / 软硬件系统",
    core: true,
    image: "https://raw.githubusercontent.com/Cyh29hao/Smart-Networked-Clock-System/main/docs/screenshots/home-1280x720.png",
    tags: ["C", "TM4C1294", "S800", "UART", "PyQt5", "NTP"],
    overview: "TM4C1294/S800 智能联网时钟。板端 C 固件处理按键、显示、时间状态和串口事件；PyQt5 上位机提供配置界面、数字孪生、网络对时、天气和日程信息。",
    technical: [
      "板端固件围绕时间状态、按键事件、显示刷新和串口收发组织，保留 Keil 构建与真机烧录说明。",
      "PC 端通过串口协议与板端协同，包含连接、配置、状态回显、天气/日程等上位机视图。",
      "README 记录教师协议回归和 v2.2 验证结果，便于复查系统边界和交付状态。",
    ],
    evidence: "代码、截图、构建说明、运行说明和验证记录已整理在公开仓库。",
  },
  {
    name: "D2NN-ViT-KD-Ver11r-Reproducible",
    title: "D2NN Ver11r Reproducible Archive",
    url: "https://github.com/Cyh29hao/D2NN-ViT-KD-Ver11r-Reproducible",
    category: "ai-hardware",
    categoryName: "硬件 AI / Machine Learning",
    core: true,
    image: "./assets/previews/d2nn-ver11r.png",
    tags: ["Machine Learning", "PyTorch", "Jupyter", "D2NN", "ViT", "Knowledge Distillation"],
    overview: "从 diffraction backbone 多版实验材料中整理出的 Ver11r 公开复现版本，聚焦 D2NN、ViT teacher/student distillation、运行环境和开源边界。",
    technical: [
      "保留 Jupyter notebooks、Python smoke test、CPU diagnostic 记录、requirements 和 JupyterLab 运行指南。",
      "D2NN 与 ViT/KD 相关文件按可公开范围重新归档，数据集、ViT 权重和 checkpoint 通过 OPEN_SOURCE_BOUNDARY 明确排除。",
      "VERSION 与 REPORT 文件说明版本来源、验证范围和仍需本地准备的资源，避免把实验目录包装成不可复查的成品。",
    ],
    evidence: "仓库包含 data/results/weights 占位结构、run_smoke_test.py、CPU_DIAGNOSTIC_RESULT.md、VERSION.md 和开源边界说明。",
  },
  {
    name: "shuixian-skill",
    title: "Shuixian Skill / 水仙 Skill",
    url: "https://github.com/Cyh29hao/shuixian-skill",
    category: "software",
    categoryName: "AI-assisted 工具",
    core: true,
    image: "https://raw.githubusercontent.com/Cyh29hao/shuixian-skill/main/assets/hero-preview-v12.png",
    tags: ["Python", "Codex Skill", "Prompt Engineering", "Importers", "Context Management"],
    overview: "围绕 Codex skill 的工具化项目，把结构化文本、聊天记录或素材整理成可配置的 self-mirror companion skill。",
    technical: [
      "导入器、画像分析、prompt 生成、starter pack、隐私边界和版本回滚都落在可检查的文件结构里。",
      "项目使用 AGENTS.md、上下文继承和 Markdown 资料组织，让较长的 Codex 协作任务保持连续性。",
      "关注可配置、可回滚和隐私边界，适合展示 AI-assisted development 的工程化处理方式。",
    ],
    evidence: "公开仓库包含 skill 结构、脚本、模板、资产图和版本说明。",
  },
  {
    name: "Static-Online-Minesweeper-Game",
    title: "Static Online Minesweeper Game / 在线扫雷",
    url: "https://github.com/Cyh29hao/Static-Online-Minesweeper-Game",
    liveUrl: "https://cyh29hao.github.io/Static-Online-Minesweeper-Game/",
    category: "software",
    categoryName: "Web / 静态交互",
    core: true,
    image: "./assets/previews/minesweeper.png",
    tags: ["HTML", "JavaScript", "Game Logic", "GitHub Pages", "Supabase"],
    overview: "静态在线扫雷逻辑题。题面直接给出数字线索，玩家在浏览器里标记雷和安全格，页面可部署到 GitHub Pages。",
    technical: [
      "前端负责棋盘渲染、标记交互、计时、难度切换和题面选择，核心玩法无需后端即可运行。",
      "整理 45 个 puzzle，并保留 puzzle_audit.py 检查题面性质；Supabase 排行榜可选，localStorage 提供本地兜底。",
      "在线版本可直接体验，适合作为静态 Web 交互和小游戏规则实现样本。",
    ],
    evidence: "仓库包含页面代码、题库、审计脚本、在线部署和排行榜降级方案。",
  },
  {
    name: "The-SJTU-Intelligent-Optoelectronic-Computing-Lab",
    title: "SJTU Intelligent Optoelectronic Computing Lab Website",
    url: "https://github.com/Cyh29hao/The-SJTU-Intelligent-Optoelectronic-Computing-Lab",
    liveUrl: "https://opticompt-lab.sjtu.edu.cn",
    category: "ai-hardware",
    categoryName: "光电智能计算 / Web 交付",
    core: true,
    image: "./assets/previews/lab-site.png",
    tags: ["Website", "Deployment", "Responsive UI", "Content Structure"],
    overview: "上海交通大学光电智能计算实验室网站，公开仓库与线上站点同步展示实验室方向、论文、新闻和成员信息。",
    technical: [
      "首页围绕 optoelectronic AI chips、photonic AI acceleration、photonic chip design 等研究方向组织信息。",
      "页面包含导航、语言入口、论文卡片、成员/新闻等展示模块，承担真实实验室对外展示用途。",
      "项目把硬件 AI 方向背景和 Web 交付连接起来，重点在稳定访问、信息结构和后续维护。",
    ],
    evidence: "线上站点可访问，截图来自实际页面；仓库保留页面源码和部署材料。",
  },
  {
    name: "Engineering-Modeling-and-Simulation-MATLAB-Cases",
    title: "Engineering Modeling and Simulation MATLAB Cases",
    url: "https://github.com/Cyh29hao/Engineering-Modeling-and-Simulation-MATLAB-Cases",
    category: "modeling",
    categoryName: "MATLAB / 建模仿真",
    core: true,
    image: "https://raw.githubusercontent.com/Cyh29hao/Engineering-Modeling-and-Simulation-MATLAB-Cases/main/case2/figures/case2_submit_reliability.png",
    tags: ["MATLAB", "Spline", "Optimization", "Genetic Search", "Monte Carlo", "MTTF"],
    overview: "工程问题建模与仿真课程的两个公开 case：测量点优化和系统可靠性仿真，保留可运行代码、数据和结果图。",
    technical: [
      "Case 1 使用三次样条插值、代价函数、遗传搜索和局部优化寻找测量点方案。",
      "Case 2 使用 Monte Carlo 估计可靠度和 MTTF，并记录 failure/revival 过程中的统计现象。",
      "公开版筛掉课程题面、报告和历史备份，只保留代码、数据、图表和运行说明。",
    ],
    evidence: "仓库包含 MATLAB 脚本、case 数据、figures、运行说明和边界说明。",
  },
  {
    name: "smart-electronic-scale-based-on-Energia",
    title: "Smart Electronic Scale Based on Energia",
    url: "https://github.com/Cyh29hao/smart-electronic-scale-based-on-Energia",
    category: "embedded",
    categoryName: "嵌入式 / 传感器",
    tags: ["Energia", "HX711", "TimerA", "Calibration", "Filtering"],
    overview: "Energia + HX711 智能电子秤原型，覆盖称重读数、校准、去皮、单位切换、滤波和串口输出。",
    technical: [
      "HX711 读数与标定参数结合，处理称重稳定性、去皮和单位转换。",
      "按钮交互、计时器和串口日志用于调试状态与输出结果。",
    ],
    evidence: "仓库包含 Energia 代码、注释和 README 说明。",
  },
  {
    name: "Simple-water-dispenser-based-on-Energia",
    title: "Simple Water Dispenser Based on Energia",
    url: "https://github.com/Cyh29hao/Simple-water-dispenser-based-on-Energia",
    category: "embedded",
    categoryName: "嵌入式 / 状态机",
    tags: ["Energia", "Finite State Machine", "TimerA", "Button", "LED"],
    overview: "简易饮水机状态机项目，用按键和 LED 模拟童锁、解锁和放水流程。",
    technical: [
      "有限状态机拆分设备流程，状态转移和按键事件通过代码与图示同步说明。",
      "TimerA 与 LED 显示用于表现流程阶段，README 提供中英双语公开说明。",
    ],
    evidence: "仓库包含代码、状态图/流程图和项目说明。",
  },
  {
    name: "ARM-based-temperature-sensing-and-transmission-project",
    title: "ARM Temperature Sensing and Transmission",
    url: "https://github.com/Cyh29hao/ARM-based-temperature-sensing-and-transmission-project",
    category: "embedded",
    categoryName: "嵌入式 / 硬件实验",
    tags: ["C", "ARM", "Keil", "LM75BD", "ADC", "TM1638"],
    overview: "ARM 温度采集与传输综合实验，包含双板 Keil 工程、LM75BD、ADC、显示、编码传输和报告。",
    technical: [
      "温度和电压数据经过采集、显示、编码、传输和复核，链路比单一外设实验更长。",
      "项目保留硬件实验和调试过程相关材料，可补充硬件课程背景。",
    ],
    evidence: "仓库包含 Keil 工程、代码和实验报告材料。",
  },
  {
    name: "Signals-and-Systems-Course-Project",
    title: "Signals and Systems Course Project",
    url: "https://github.com/Cyh29hao/Signals-and-Systems-Course-Project",
    category: "modeling",
    categoryName: "信号处理 / Python",
    tags: ["Python", "FFT", "Audio", "Tkinter", "Filtering"],
    overview: "信号与系统课程项目公开版，围绕音频傅里叶变换、频谱可视化、低通滤波和简易人声消除整理。",
    technical: [
      "Python/Tkinter 提供交互界面，FFT 与滤波逻辑用于可视化和音频处理实验。",
      "公开版保留源代码、GUI 和合成 demo 音频，排除课程 PDF、原始歌曲样例、exe 和含学号报告。",
    ],
    evidence: "仓库包含可运行代码、demo 音频和公开边界说明。",
  },
  {
    name: "AMS-Assistant-for-Maritime-Service",
    title: "AMS Assistant for Maritime Service",
    url: "https://github.com/Cyh29hao/AMS-Assistant-for-Maritime-Service",
    category: "software",
    categoryName: "Python / 桌面自动化",
    tags: ["Python", "Desktop Tool", "Excel", "Word", "Workflow"],
    overview: "面向航运服务流程的本地桌面自动化工作台，覆盖合同、通关、船期、表格同步和业务包机制。",
    technical: [
      "把文档生成、表格同步和统一入口放进桌面工具，减少重复办公操作。",
      "公开代码与私密业务包分离，便于展示工具结构同时保留数据边界。",
    ],
    evidence: "仓库包含桌面工具源码、说明和公开版边界。",
  },
  {
    name: "Mail-Sorting-Assistant-for-Maritime-Service",
    title: "Mail Sorting Assistant for Maritime Service",
    url: "https://github.com/Cyh29hao/Mail-Sorting-Assistant-for-Maritime-Service",
    category: "software",
    categoryName: "FastAPI / 本地服务",
    tags: ["Python", "FastAPI", "SQLite", "IMAP", "Web UI"],
    overview: "航运邮件同步、抽取和查询 MVP，使用 FastAPI、SQLite、IMAP 增量同步和网页界面。",
    technical: [
      "IMAP 同步把邮件数据写入本地数据库，规则抽取把业务信息变成可查询字段。",
      "Web UI 用于搜索和查看记录，适合作为轻量后端和业务信息抽取原型。",
    ],
    evidence: "仓库包含服务端、数据库和界面代码。",
  },
  {
    name: "Automatic-Sync-Assistant-for-Excel-Files",
    title: "Automatic Sync Assistant for Excel Files",
    url: "https://github.com/Cyh29hao/Automatic-Sync-Assistant-for-Excel-Files",
    category: "software",
    categoryName: "Excel / 办公自动化",
    tags: ["Python", "Excel", "GUI", "PyInstaller", "File Lock Retry"],
    overview: "Excel Sync Manager V1，用于源表监听、列同步、锁文件重试和打包交付。",
    technical: [
      "处理 Excel/WPS 锁文件、重试和列映射等实际办公细节。",
      "从脚本推进到 GUI 和 PyInstaller 打包，适合非命令行用户使用。",
    ],
    evidence: "仓库包含 GUI 代码、打包说明和版本记录。",
  },
  {
    name: "clash-royale-card-balance-statistics",
    title: "Clash Royale Card Balance Statistics",
    url: "https://github.com/Cyh29hao/clash-royale-card-balance-statistics",
    category: "modeling",
    categoryName: "数据分析 / 统计报告",
    tags: ["Python", "Selenium", "Statistics", "LaTeX", "Visualization"],
    overview: "基于 RoyaleAPI 的概率统计课程项目，报告 168 张卡牌和 39,429,252 加权 matchup 样本。",
    technical: [
      "数据采集、清洗、加权统计、可视化和 LaTeX/PDF 报告形成完整流水线。",
      "项目重点在数据处理和统计表达，展示从网页数据到课程报告的组织方式。",
    ],
    evidence: "仓库包含脚本、统计结果和报告生成材料。",
  },
  {
    name: "D2NN-ViT-KD-final",
    title: "D2NN-ViT-KD Final Archive",
    url: "https://github.com/Cyh29hao/D2NN-ViT-KD-final",
    category: "ai-hardware",
    categoryName: "D2NN / 阶段归档",
    tags: ["Machine Learning", "PyTorch", "Jupyter", "D2NN", "ViT"],
    overview: "较早的 D2NN / ViT / KD 复现打包版本，用作 Ver11r 公开版本之前的阶段归档。",
    technical: [
      "包含 notebooks、requirements、路径说明、缓存和报告，记录复现工作中间形态。",
      "当前展示定位低于 Ver11r，主要作为研究练习迭代痕迹。",
    ],
    evidence: "仓库保留早期归档结构和说明。",
  },
  {
    name: "My-own-D2NN-Research-Practices",
    title: "My Own D2NN Research Practices",
    url: "https://github.com/Cyh29hao/My-own-D2NN-Research-Practices",
    category: "ai-hardware",
    categoryName: "D2NN / 学习记录",
    tags: ["Machine Learning", "Jupyter", "D2NN", "CIFAR-10", "ViT"],
    overview: "个人 D2NN 研究练习空间，包含 D2NN/CIFAR-10、ViT、KD notebook 和设计笔记。",
    technical: [
      "记录探索、对比、试错和整理过程，呈现从零散实验到更严格复现版本的路径。",
      "适合作为硬件 AI / 光学神经网络方向兴趣和学习轨迹的补充材料。",
    ],
    evidence: "仓库包含 notebook 和练习材料。",
  },
  {
    name: "SJTUCTF-2026-Experience",
    title: "SJTUCTF 2026 Experience",
    url: "https://github.com/Cyh29hao/SJTUCTF-2026-Experience",
    category: "other",
    categoryName: "安全 / CTF 经历",
    tags: ["CTF", "Web", "Crypto", "Reverse", "Codex"],
    overview: "SJTUCTF 2026 线上赛、线下赛经历归档；两场均获二等奖，线上使用 Codex 辅助，线下断网自主思考。",
    technical: [
      "write-up 作为经历主线，同时标注 AI 辅助边界。",
      "线下赛材料用于补充安全方向入门、Crypto/RSA 基础和独立解题经历。",
    ],
    evidence: "仓库整理比赛经历、write-up 和成绩说明。",
  },
  {
    name: "Public-Writing-and-AI-Notes",
    title: "Public Writing and AI Notes",
    url: "https://github.com/Cyh29hao/Public-Writing-and-AI-Notes",
    category: "other",
    categoryName: "写作 / AI 反思",
    tags: ["Writing", "AI Reflection", "D2NN Explainer"],
    overview: "公开写作和 AI 使用反思索引，包括对 AI 工具误差的复盘和 D2NN 科普计划。",
    technical: [
      "作为技术表达和复盘习惯的补充，不放在工程项目同等位置。",
      "内容侧重如何解释技术、记录工具使用边界和反思协作流程。",
    ],
    evidence: "仓库索引公开文章和计划中的内容主题。",
  },
  {
    name: "Interesting-algorithms-in-my-OI-journey",
    title: "Interesting Algorithms in My OI Journey",
    url: "https://github.com/Cyh29hao/Interesting-algorithms-in-my-OI-journey",
    category: "other",
    categoryName: "算法 / OI 旧档",
    tags: ["C++", "Algorithms", "OI"],
    overview: "高中 OI 时期 C++ 算法旧档，写于 AI coding 之前。",
    technical: [
      "保留早期算法训练和调试习惯的痕迹。",
      "作为补充经历展示，权重低于当前工程项目。",
    ],
    evidence: "仓库包含 C++ 算法练习旧档。",
  },
];

const categoryLabels = {
  all: "全部",
  "ai-hardware": "硬件 AI",
  embedded: "嵌入式",
  software: "软件/Web",
  modeling: "建模/数据",
  other: "其他",
};

const coreGrid = document.querySelector("#coreProjects");
const projectList = document.querySelector("#projectList");
const projectCount = document.querySelector("#projectCount");
const searchInput = document.querySelector("#projectSearch");
const filterButtons = [...document.querySelectorAll(".filter-button")];
let activeFilter = "all";
let activeCoreIndex = 0;
let expandedProject = "";

function tagsMarkup(tags, className = "meta-list") {
  return `<div class="${className}">${tags.map((tag) => `<span>${tag}</span>`).join("")}</div>`;
}

function technicalList(project) {
  return `<ul>${project.technical.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function projectLinks(project, primaryText = "打开仓库") {
  const liveLink = project.liveUrl
    ? `<a class="project-link live-link" href="${project.liveUrl}" target="_blank" rel="noreferrer">打开在线版本</a>`
    : "";
  return `
    <div class="project-actions">
      <a class="project-link primary-link" href="${project.url}" target="_blank" rel="noreferrer">${primaryText}</a>
      ${liveLink}
    </div>
  `;
}

function renderCoreProjects() {
  const coreProjects = projects.filter((project) => project.core);
  const activeProject = coreProjects[activeCoreIndex] || coreProjects[0];

  coreGrid.innerHTML = `
    <div class="core-spotlight">
      <div class="spotlight-tabs" role="tablist" aria-label="精选项目">
        ${coreProjects
          .map(
            (project, index) => `
              <button
                class="spotlight-tab ${index === activeCoreIndex ? "active" : ""}"
                type="button"
                role="tab"
                aria-selected="${index === activeCoreIndex}"
                data-core-index="${index}"
              >
                <span>${String(index + 1).padStart(2, "0")}</span>
                <strong>${project.title}</strong>
                <small>${project.categoryName}</small>
              </button>
            `,
          )
          .join("")}
      </div>

      <article class="spotlight-panel" aria-live="polite">
        <div class="spotlight-copy">
          <div class="spotlight-kicker">
            <span>精选项目</span>
            <span>${activeProject.categoryName}</span>
          </div>
          <h3>${activeProject.title}</h3>
          <p class="spotlight-summary">${activeProject.overview}</p>
          <section class="detail-block">
            <h4>技术内容</h4>
            ${technicalList(activeProject)}
          </section>
          <section class="detail-block evidence-block">
            <h4>公开材料</h4>
            <p>${activeProject.evidence}</p>
          </section>
          ${tagsMarkup(activeProject.tags)}
          ${projectLinks(activeProject)}
        </div>
        <figure class="spotlight-media">
          <img src="${activeProject.image}" alt="${activeProject.title} 项目预览" loading="eager" decoding="async" />
        </figure>
      </article>
    </div>
  `;
}

function projectMatches(project, query) {
  if (activeFilter !== "all" && project.category !== activeFilter) return false;
  if (!query) return true;
  const haystack = [
    project.name,
    project.title,
    project.categoryName,
    project.overview,
    project.evidence,
    project.technical.join(" "),
    project.tags.join(" "),
  ].join(" ").toLowerCase();
  return haystack.includes(query.toLowerCase());
}

function renderProjectList() {
  const query = searchInput.value.trim();
  const shown = projects.filter((project) => projectMatches(project, query));

  projectList.innerHTML = shown
    .map((project) => {
      const isExpanded = expandedProject === project.name;
      return `
        <article class="project-card ${project.core ? "is-core" : ""}">
          <div class="project-card-main">
            <div class="project-card-topline">
              <span class="project-category">${project.core ? "精选 / " : ""}${project.categoryName}</span>
              <span class="project-kind">${categoryLabels[project.category]}</span>
            </div>
            <h3>${project.title}</h3>
            <p>${project.overview}</p>
            ${tagsMarkup(project.tags, "project-tags")}
            <div class="project-card-actions">
              <button class="project-card-toggle" type="button" data-project="${project.name}" aria-expanded="${isExpanded}">
                ${isExpanded ? "收起技术要点" : "展开技术要点"}
              </button>
              <a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">仓库</a>
              ${project.liveUrl ? `<a class="project-link live-link" href="${project.liveUrl}" target="_blank" rel="noreferrer">在线</a>` : ""}
            </div>
            ${
              isExpanded
                ? `<div class="project-expanded">
                    <h4>技术要点</h4>
                    ${technicalList(project)}
                    <p>${project.evidence}</p>
                  </div>`
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");

  projectCount.textContent = `显示 ${shown.length} / ${projects.length} 个项目；精选项目默认排在前面，fork 和低相关仓库未进入主列表。`;
}

coreGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-core-index]");
  if (!button) return;
  activeCoreIndex = Number(button.dataset.coreIndex);
  renderCoreProjects();
});

projectList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-project]");
  if (!button) return;
  expandedProject = expandedProject === button.dataset.project ? "" : button.dataset.project;
  renderProjectList();
});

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

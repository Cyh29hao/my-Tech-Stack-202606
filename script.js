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
    summary: "ARM/S800 智能联网时钟系统，包含 TM4C1294 板端 C 程序、PyQt5 PC 上位机、串口协议、数字孪生、网络对时/天气和日程提醒。",
    value: "这个项目最能体现我把嵌入式课程任务推进成较完整软硬件系统的能力。README 已同步为更适合公开展示的名称和说明。"
  },
  {
    name: "D2NN-ViT-KD-Ver11r-Reproducible",
    title: "D2NN Ver11r Reproducible Archive",
    url: "https://github.com/Cyh29hao/D2NN-ViT-KD-Ver11r-Reproducible",
    category: "ai-hardware",
    categoryName: "硬件 AI / AI 与芯片相关",
    core: true,
    tags: ["PyTorch", "Jupyter", "D2NN", "ViT", "KD"],
    summary: "从 diffraction backbone 中整理出的 D2NN / ViT / knowledge distillation Ver11r 公开复现版本，强调版本说明、运行说明和开源边界。",
    value: "它展示的是科研练习的工程化整理：哪些能公开、怎样复现、怎样说明版本，而不是夸大成论文成果。"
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
    summary: "一个 Codex skill/tooling 项目，用于把结构化文本样本、聊天记录或素材整理成可配置的 self-mirror companion skill。",
    value: "这个项目能体现我对 Codex skill、上下文管理、隐私边界、版本回滚和工具化 prompt workflow 的实际探索。"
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
    summary: "浏览器端静态扫雷逻辑题项目，包含可玩的页面、45 个题面、排行榜方案、localStorage fallback 和 puzzle audit 脚本。",
    value: "它是一个轻量但完整的交互作品：能直接打开、能玩、能验证题面，也有线上部署。"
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
    summary: "上海交通大学光电智能计算实验室网站仓库，配套线上站点，体现真实组织展示页的开发、上线和维护。",
    value: "它说明我不只做本地练习，也能把真实团队/实验室的展示需求推进到可访问站点。"
  },
  {
    name: "Engineering-Modeling-and-Simulation-MATLAB-Cases",
    title: "Engineering Modeling and Simulation MATLAB Cases",
    url: "https://github.com/Cyh29hao/Engineering-Modeling-and-Simulation-MATLAB-Cases",
    category: "modeling",
    categoryName: "MATLAB / 建模仿真",
    core: true,
    tags: ["MATLAB", "Spline", "Genetic Search", "Monte Carlo"],
    summary: "工程问题建模与仿真课程两个公开 case：测量点优化与系统可靠性/MTTF Monte Carlo 仿真。",
    value: "它用可运行代码、结果图和公开边界说明展示 MATLAB 建模、仿真和工程问题求解能力。"
  },
  {
    name: "smart-electronic-scale-based-on-Energia",
    title: "Smart Electronic Scale Based on Energia",
    url: "https://github.com/Cyh29hao/smart-electronic-scale-based-on-Energia",
    category: "embedded",
    categoryName: "嵌入式 / 软硬件系统",
    tags: ["Energia", "HX711", "TimerA", "Calibration"],
    summary: "Energia + HX711 智能电子秤原型，包含校准、去皮、单位切换、滤波和串口输出。",
    value: "适合作为传感器读数、交互状态和数据稳定性的嵌入式小项目样本。"
  },
  {
    name: "Simple-water-dispenser-based-on-Energia",
    title: "Simple Water Dispenser Based on Energia",
    url: "https://github.com/Cyh29hao/Simple-water-dispenser-based-on-Energia",
    category: "embedded",
    categoryName: "嵌入式 / 状态机",
    tags: ["Energia", "FSM", "TimerA", "LED"],
    summary: "简易饮水机状态机项目，用按键和 LED 模拟童锁、解锁和放水流程。",
    value: "小而清楚，适合展示状态机设计、课程项目整理和中英双语 README。"
  },
  {
    name: "ARM-based-temperature-sensing-and-transmission-project",
    title: "ARM Temperature Sensing and Transmission",
    url: "https://github.com/Cyh29hao/ARM-based-temperature-sensing-and-transmission-project",
    category: "embedded",
    categoryName: "嵌入式 / 硬件实验",
    tags: ["C", "ARM", "LM75BD", "ADC", "TM1638"],
    summary: "ARM 温度采集与传输综合实验，包含双板 Keil 工程、LM75BD、ADC、显示、编码传输和报告。",
    value: "能体现较长硬件实验链条中的模块组织和调试经历。"
  },
  {
    name: "Signals-and-Systems-Course-Project",
    title: "Signals and Systems Course Project",
    url: "https://github.com/Cyh29hao/Signals-and-Systems-Course-Project",
    category: "modeling",
    categoryName: "建模 / 信号处理",
    tags: ["Python", "FFT", "Audio", "Tkinter"],
    summary: "信号与系统课程项目公开版：音频傅里叶变换、频谱可视化、低通滤波和简易人声消除。",
    value: "公开版本排除了课程 PDF、原始歌曲样例、提交包、exe 和含学号报告，只保留可复现实验。"
  },
  {
    name: "AMS-Assistant-for-Maritime-Service",
    title: "AMS Assistant for Maritime Service",
    url: "https://github.com/Cyh29hao/AMS-Assistant-for-Maritime-Service",
    category: "software",
    categoryName: "自动化 / 桌面工具",
    tags: ["Python", "Desktop", "Excel", "Word"],
    summary: "面向航运服务流程的本地桌面自动化工作台，覆盖合同、通关、船期、表格同步和业务包机制。",
    value: "它更像真实工作流工具原型，而不是单一脚本练习。"
  },
  {
    name: "Mail-Sorting-Assistant-for-Maritime-Service",
    title: "Mail Sorting Assistant for Maritime Service",
    url: "https://github.com/Cyh29hao/Mail-Sorting-Assistant-for-Maritime-Service",
    category: "software",
    categoryName: "自动化 / 服务端",
    tags: ["Python", "FastAPI", "SQLite", "IMAP"],
    summary: "航运邮件同步、抽取和查询 MVP，包含 FastAPI、SQLite、IMAP 增量同步和网页界面。",
    value: "把邮件流中的信息抽取需求做成可运行服务。"
  },
  {
    name: "Automatic-Sync-Assistant-for-Excel-Files",
    title: "Automatic Sync Assistant for Excel Files",
    url: "https://github.com/Cyh29hao/Automatic-Sync-Assistant-for-Excel-Files",
    category: "software",
    categoryName: "自动化 / 办公工具",
    tags: ["Python", "Excel", "GUI", "PyInstaller"],
    summary: "Excel Sync Manager V1，用于源表监听、列同步、锁文件重试和打包交付。",
    value: "面向日常办公重复流程的小工具。"
  },
  {
    name: "clash-royale-card-balance-statistics",
    title: "Clash Royale Card Balance Statistics",
    url: "https://github.com/Cyh29hao/clash-royale-card-balance-statistics",
    category: "modeling",
    categoryName: "数据分析 / 报告",
    tags: ["Python", "Selenium", "Statistics", "LaTeX"],
    summary: "基于 RoyaleAPI 的概率统计课程项目，报告 168 张卡牌和 39,429,252 加权 matchup 样本。",
    value: "展示从网页数据采集、清洗、统计到 LaTeX/PDF 报告的闭环。"
  },
  {
    name: "D2NN-ViT-KD-final",
    title: "D2NN-ViT-KD Final Archive",
    url: "https://github.com/Cyh29hao/D2NN-ViT-KD-final",
    category: "ai-hardware",
    categoryName: "硬件 AI / 阶段归档",
    tags: ["Jupyter", "PyTorch", "D2NN", "ViT"],
    summary: "较早的 D2NN / ViT / KD 复现打包版本，适合作为 Ver11r 严格公开版之前的阶段性痕迹。",
    value: "放在核心 Ver11r 后面，说明研究练习从草稿到归档的过程。"
  },
  {
    name: "My-own-D2NN-Research-Practices",
    title: "My Own D2NN Research Practices",
    url: "https://github.com/Cyh29hao/My-own-D2NN-Research-Practices",
    category: "ai-hardware",
    categoryName: "硬件 AI / 学习轨迹",
    tags: ["Jupyter", "D2NN", "CIFAR-10", "ViT"],
    summary: "个人 D2NN 研究练习空间，包含 D2NN/CIFAR-10、ViT、KD notebook 和设计笔记。",
    value: "保留探索期材料，适合看学习轨迹。"
  },
  {
    name: "SJTUCTF-2026-Experience",
    title: "SJTUCTF 2026 Experience",
    url: "https://github.com/Cyh29hao/SJTUCTF-2026-Experience",
    category: "other",
    categoryName: "其他 / CTF",
    tags: ["CTF", "Web", "Crypto", "Reverse", "Codex"],
    summary: "SJTUCTF 2026 线上赛、线下赛经历归档；两场均二等奖，线上使用 Codex 辅助，线下断网自主思考。",
    value: "作为网络安全方向素养、快速入门和驾驭 Agent 的补充证据，不放在主页主线。"
  },
  {
    name: "Public-Writing-and-AI-Notes",
    title: "Public Writing and AI Notes",
    url: "https://github.com/Cyh29hao/Public-Writing-and-AI-Notes",
    category: "other",
    categoryName: "其他 / 写作",
    tags: ["Writing", "AI Reflection", "D2NN Explainer"],
    summary: "公开写作和 AI 使用反思索引，包括对 AI 把事情干错的思考和 D2NN 科普计划。",
    value: "用于补充表达、复盘和技术解释能力，不作为核心工程项目。"
  },
  {
    name: "Interesting-algorithms-in-my-OI-journey",
    title: "Interesting Algorithms in My OI Journey",
    url: "https://github.com/Cyh29hao/Interesting-algorithms-in-my-OI-journey",
    category: "other",
    categoryName: "其他 / OI",
    tags: ["C++", "Algorithms", "OI"],
    summary: "高中 OI 时期 C++ 算法旧档，写于 AI coding 之前。",
    value: "说明早期算法训练和调试习惯；在主页中只作为次要经历。"
  }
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
    .map((project) => {
      const image = project.image
        ? `<div class="core-media"><img src="${project.image}" alt="${project.title} 预览图" loading="lazy" /></div>`
        : "";
      return `
        <article class="core-card ${project.image ? "" : "no-image"}">
          <div>
            <span class="core-label">★ 核心作品</span>
            <h3>${project.title}</h3>
            <p>${project.summary}</p>
            <p class="project-value">${project.value}</p>
            <div class="meta-list">${tagsMarkup(project.tags)}</div>
            <div class="core-actions">
              <a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">打开仓库</a>
              ${project.liveUrl ? `<a class="project-link" href="${project.liveUrl}" target="_blank" rel="noreferrer">打开在线版本</a>` : ""}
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
    project.value,
    project.tags.join(" ")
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

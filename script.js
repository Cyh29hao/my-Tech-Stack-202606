const projects = [
  {
    name: "D2NN-ViT-KD-Ver11r-Reproducible",
    url: "https://github.com/Cyh29hao/D2NN-ViT-KD-Ver11r-Reproducible",
    lane: "research",
    featured: true,
    tags: ["PyTorch", "D2NN", "ViT", "KD", "Reproducibility"],
    zh: {
      lane: "科研",
      summary: "D2NN Version 11r 的严格开源复现版，保留 notebook、烟测脚本、版本说明和资产准备流程。",
      detail: "从 diffraction backbone 的 best67 Ver11r 线整理而来。仓库明确排除数据集、ViT 权重和 checkpoint，把重点放在可运行说明、版本边界和复现入口上。",
      value: "科研练习如何从能跑变成可交接、可复查的版本。"
    },
    en: {
      lane: "Research",
      summary: "Strict open-source reproducible archive for D2NN Version 11r, with notebook, smoke scripts, version notes, and asset preparation.",
      detail: "Curated from the best67 Ver11r line under the diffraction-backbone work. Datasets, ViT weights, and checkpoints are excluded; the focus is reproducible instructions and version boundaries.",
      value: "Shows how research practice moves from runnable code to a reviewable archive."
    }
  },
  {
    name: "The-SJTU-Intelligent-Optoelectronic-Computing-Lab",
    url: "https://github.com/Cyh29hao/The-SJTU-Intelligent-Optoelectronic-Computing-Lab",
    liveUrl: "https://opticompt-lab.sjtu.edu.cn",
    lane: "web",
    featured: true,
    tags: ["Website", "Deployment", "Maintenance"],
    zh: {
      lane: "Web",
      summary: "上海交大光电智能计算实验室网站仓库，线上主站可直接访问。",
      detail: "公开仓库和线上站点记录了从页面开发、结构维护到部署上线的工程交付过程，是比单纯页面练习更完整的真实交付经历。",
      value: "能把真实组织的展示需求推进到可访问、可维护的网站。"
    },
    en: {
      lane: "Web",
      summary: "Repository for the SJTU Intelligent Optoelectronic Computing Lab website, with a live public site.",
      detail: "The repository and live site document page development, structure maintenance, and deployment work in a real lab context.",
      value: "Shows delivery of a maintainable website for a real organization."
    }
  },
  {
    name: "SJTUCTF-2026-Experience",
    url: "https://github.com/Cyh29hao/SJTUCTF-2026-Experience",
    lane: "security",
    featured: true,
    tags: ["CTF", "Web", "Crypto", "Reverse", "Codex"],
    zh: {
      lane: "安全",
      summary: "SJTUCTF 2026 线上/线下赛经历归档：两场二等奖，累计近 700 元奖金。",
      detail: "线上赛记录 Codex 辅助快速入门和解题，线下赛记录断网自主思考；write-up 从 private Gist 整理而来，并明确标注 AI 辅助和能力边界。",
      value: "展示安全方向入门、赛场复盘和驾驭 Agent 的能力，而不是夸大全栈安全能力。"
    },
    en: {
      lane: "Security",
      summary: "SJTUCTF 2026 online/offline competition archive: second prize in both rounds, nearly 700 CNY in total prizes.",
      detail: "The online round records Codex-assisted solving; the offline final records no-network independent thinking. Imported write-ups are marked as AI-assisted and bounded evidence.",
      value: "Shows security learning, competition reflection, and agent orchestration without overstating mastery."
    }
  },
  {
    name: "smart-electronic-scale-based-on-Energia",
    url: "https://github.com/Cyh29hao/smart-electronic-scale-based-on-Energia",
    lane: "embedded",
    featured: true,
    tags: ["Energia", "HX711", "TimerA", "Calibration"],
    zh: {
      lane: "嵌入式",
      summary: "Energia + HX711 智能电子秤原型，支持校准、去皮、单位切换、滤波和串口输出。",
      detail: "公开内容包括 HX711 读数驱动、两点/多点线性拟合、20 样本滑动窗口、PUSH1/PUSH2 交互和重建后的状态机文档。",
      value: "把传感器读数、交互状态和数据稳定性做成可解释的课程原型。"
    },
    en: {
      lane: "Embedded",
      summary: "Energia + HX711 smart-scale prototype with calibration, tare, unit switching, smoothing, and serial output.",
      detail: "Includes HX711 read helper, two-/multi-point fitting, 20-sample smoothing, PUSH1/PUSH2 interaction, and state-machine documentation.",
      value: "Turns sensor reads, interaction states, and data stability into a documented prototype."
    }
  },
  {
    name: "AMS-Assistant-for-Maritime-Service",
    url: "https://github.com/Cyh29hao/AMS-Assistant-for-Maritime-Service",
    lane: "automation",
    featured: true,
    tags: ["Python", "Desktop", "Excel", "Word", "Automation"],
    zh: {
      lane: "自动化",
      summary: "面向航运服务流程的本地桌面自动化工作台。",
      detail: "模块覆盖合同生成、通关查询回填、船期/港区入口、表格同步和私密业务包机制；定位是把真实业务流程拆成可运行原型。",
      value: "从非程序员真实需求出发，做出能减少重复劳动的工具骨架。"
    },
    en: {
      lane: "Automation",
      summary: "Local desktop automation workbench for maritime-service workflows.",
      detail: "Modules cover contract generation, customs-clearance query/backfill, schedule/port entry points, spreadsheet sync, and private business packs.",
      value: "Starts from real non-programmer needs and turns repetitive work into tool workflows."
    }
  },
  {
    name: "clash-royale-card-balance-statistics",
    url: "https://github.com/Cyh29hao/clash-royale-card-balance-statistics",
    lane: "data",
    featured: true,
    tags: ["Python", "Selenium", "Statistics", "LaTeX"],
    zh: {
      lane: "数据/文档",
      summary: "基于 RoyaleAPI 的概率统计课程项目，公开报告记录 168 张卡牌和 39,429,252 加权 matchup 样本。",
      detail: "项目串起 Selenium 抓取、数据清洗、加权统计、可视化和 LaTeX/PDF 报告，是一次完整的数据分析流程练习。",
      value: "展示从网页数据到统计结论和正式报告的闭环。"
    },
    en: {
      lane: "Data/docs",
      summary: "Probability/statistics course project based on RoyaleAPI data, reporting 168 cards and 39,429,252 weighted matchup samples.",
      detail: "Combines Selenium scraping, cleaning, weighted statistics, visualization, and LaTeX/PDF reporting.",
      value: "Shows the full loop from web data to statistical report."
    }
  },
  {
    name: "Signals-and-Systems-Course-Project",
    url: "https://github.com/Cyh29hao/Signals-and-Systems-Course-Project",
    lane: "data",
    tags: ["Python", "Signal Processing", "FFT", "Audio", "GUI"],
    zh: {
      lane: "数据/文档",
      summary: "信号与系统课程大作业公开版：音频傅里叶变换、频谱可视化、低通滤波和简易人声消除。",
      detail: "公开仓库只保留源码、Tkinter GUI、严格运行说明和可生成的合成 demo 音频；课程 PDF、原始歌曲样例、提交包、exe 和含学号报告均排除。",
      value: "展示把课程理论落到可复现 Python 实验、结果图和公开边界整理上的能力。"
    },
    en: {
      lane: "Data/docs",
      summary: "Public Signals and Systems coursework archive: Fourier audio transforms, spectra, low-pass filtering, and a simple voice eliminator.",
      detail: "Keeps source code, Tkinter GUIs, strict run instructions, and generated demo audio; excludes course PDFs, original song samples, submission packages, executables, and private report metadata.",
      value: "Shows course theory turned into reproducible Python experiments, figures, and public-release boundaries."
    }
  },
  {
    name: "qianrushidazuoye",
    url: "https://github.com/Cyh29hao/qianrushidazuoye",
    lane: "embedded",
    tags: ["C", "TM4C1294", "Keil", "UART", "PyQt5"],
    zh: {
      lane: "嵌入式",
      summary: "ARM 智能联网时钟系统，包含 S800/TM4C1294 板端 C 程序和 Python/PyQt5 PC 上位机。",
      detail: "README 记录数码管显示、按键防抖、闹钟/编辑状态机、串口协议、事件上报、数字孪生、天气/网络对时和提交材料整理。",
      value: "较完整的 ARM 课程大作业归档。"
    },
    en: {
      lane: "Embedded",
      summary: "ARM intelligent networked clock system with S800/TM4C1294 firmware and a Python/PyQt5 PC host.",
      detail: "Documents display scanning, key debounce, alarm/edit state machines, serial protocol, event reporting, digital twin, weather/network time, and submission materials.",
      value: "A relatively complete ARM coursework archive."
    }
  },
  {
    name: "ARM-based-temperature-sensing-and-transmission-project",
    url: "https://github.com/Cyh29hao/ARM-based-temperature-sensing-and-transmission-project",
    lane: "embedded",
    tags: ["C", "ARM Cortex-M4", "LM75BD", "ADC", "TM1638"],
    zh: {
      lane: "嵌入式",
      summary: "ARM 温度采集与传输综合实验，保留双板 Keil 工程、共享编码模块和最终报告。",
      detail: "覆盖 LM75BD 温度采集、ADC/电压数据、LCD/TM1638 显示、双板编码传输、频率测量、红外输入和 PWM 蜂鸣器联动。",
      value: "嵌入式实验链条较长，能展示模块组织和硬件交互。"
    },
    en: {
      lane: "Embedded",
      summary: "ARM temperature sensing and transmission course archive with dual-board Keil projects and shared codec modules.",
      detail: "Covers LM75BD sensing, ADC/voltage data, LCD/TM1638 display, two-board encoded transmission, frequency measurement, infrared input, and PWM buzzer linkage.",
      value: "A longer embedded lab chain with module organization and hardware interaction."
    }
  },
  {
    name: "Simple-water-dispenser-based-on-Energia",
    url: "https://github.com/Cyh29hao/Simple-water-dispenser-based-on-Energia",
    lane: "embedded",
    tags: ["Energia", "FSM", "TimerA", "LED"],
    zh: {
      lane: "嵌入式",
      summary: "Energia 简易饮水机状态机项目，用按键和 LED 模拟童锁、解锁和放水流程。",
      detail: "公开仓库包含三态 FSM sketch、TimerA 20 ms 轮询工具、状态图/流程图和中英双语 README；课程报告和任务书未公开。",
      value: "小而清晰的状态机练习。"
    },
    en: {
      lane: "Embedded",
      summary: "Energia water-dispenser finite-state-machine prototype using buttons and LEDs for child-lock and dispensing flow.",
      detail: "Includes the three-state FSM sketch, TimerA 20 ms polling helper, state/flow diagrams, and bilingual README; course reports and task sheets are excluded.",
      value: "A small, clear finite-state-machine exercise."
    }
  },
  {
    name: "Mail-Sorting-Assistant-for-Maritime-Service",
    url: "https://github.com/Cyh29hao/Mail-Sorting-Assistant-for-Maritime-Service",
    lane: "automation",
    tags: ["Python", "FastAPI", "SQLite", "IMAP", "Web UI"],
    zh: {
      lane: "自动化",
      summary: "航运邮件同步、抽取和查询 MVP。",
      detail: "实现 FastAPI 后端、SQLite 入库、IMAP 增量同步、规则抽取、查询 API 和网页聊天/列表界面。",
      value: "把邮件流里的信息抽取需求做成可运行服务。"
    },
    en: {
      lane: "Automation",
      summary: "Mail sync, extraction, and query MVP for maritime-service messages.",
      detail: "Implements FastAPI, SQLite storage, IMAP incremental sync, rule-based extraction, query APIs, and a small chat/list web UI.",
      value: "Turns mail-flow extraction needs into a runnable service."
    }
  },
  {
    name: "Automatic-Sync-Assistant-for-Excel-Files",
    url: "https://github.com/Cyh29hao/Automatic-Sync-Assistant-for-Excel-Files",
    lane: "automation",
    tags: ["Python", "Excel", "GUI", "PyInstaller"],
    zh: {
      lane: "自动化",
      summary: "Excel Sync Manager V1，用于源表监听、列同步、锁文件重试和打包交付。",
      detail: "README 记录任务创建/编辑、后台监听、公式显示值导出、WPS/Excel 锁文件重试和 release 构建流程。",
      value: "面向日常办公重复流程的小工具。"
    },
    en: {
      lane: "Automation",
      summary: "Excel Sync Manager V1 for watched files, selected-column sync, lock retry, and packaged delivery.",
      detail: "Documents task editing, background watching, formula display-value export, WPS/Excel lock retries, and release build flow.",
      value: "A small utility for repetitive office workflows."
    }
  },
  {
    name: "D2NN-ViT-KD-final",
    url: "https://github.com/Cyh29hao/D2NN-ViT-KD-final",
    lane: "research",
    tags: ["Jupyter", "PyTorch", "ViT", "D2NN", "KD"],
    zh: {
      lane: "科研",
      summary: "D2NN / ViT / KD 易复现包，包含 notebook、requirements、数据路径、权重 cache、烟测和报告。",
      detail: "这是较早的复现打包版本，适合作为 Ver11r 严格开源版之前的阶段性工作痕迹。",
      value: "展示科研复现从草稿到归档的过程。"
    },
    en: {
      lane: "Research",
      summary: "Reproducible D2NN / ViT / KD package with notebooks, requirements, data paths, cache, smoke tests, and reports.",
      detail: "An earlier packaged version before the stricter Ver11r archive.",
      value: "Shows the path from research draft to archive."
    }
  },
  {
    name: "My-own-D2NN-Research-Practices",
    url: "https://github.com/Cyh29hao/My-own-D2NN-Research-Practices",
    lane: "research",
    tags: ["Jupyter", "D2NN", "ViT", "CIFAR-10"],
    zh: {
      lane: "科研",
      summary: "个人 D2NN 研究练习空间。",
      detail: "包含 D2NN single-layer/CIFAR-10、ViT with/without weights、comparison 文件夹、KD notebook 和设计笔记。",
      value: "保留探索期材料，适合看学习轨迹。"
    },
    en: {
      lane: "Research",
      summary: "Personal D2NN research-practice workspace.",
      detail: "Contains D2NN single-layer/CIFAR-10 work, ViT with/without weights, comparison folders, KD notebooks, and design notes.",
      value: "Keeps exploratory material and learning traces."
    }
  },
  {
    name: "D2NN-Forked-",
    url: "https://github.com/Cyh29hao/D2NN-Forked-",
    lane: "research",
    tags: ["Jupyter", "PyTorch", "D2NN", "Diffraction"],
    zh: {
      lane: "科研",
      summary: "D2NN fork/practice 仓库，记录早期光衍射神经网络探索。",
      detail: "README 和文件结构指向 D2NN、beam diffraction、MNIST/CIFAR-10、ViT vs D2NN 对比等练习内容。",
      value: "早期学习痕迹，不是最终复现包。"
    },
    en: {
      lane: "Research",
      summary: "D2NN fork/practice repository for early diffractive-neural-network exploration.",
      detail: "Points to D2NN, beam diffraction, MNIST/CIFAR-10, and ViT-vs-D2NN practice.",
      value: "Early learning traces, not the final reproducibility package."
    }
  },
  {
    name: "Static-Online-Minesweeper-Game",
    url: "https://github.com/Cyh29hao/Static-Online-Minesweeper-Game",
    liveUrl: "https://cyh29hao.github.io/Static-Online-Minesweeper-Game/",
    lane: "web",
    tags: ["HTML", "JavaScript", "GitHub Pages"],
    zh: {
      lane: "Web",
      summary: "静态在线扫雷游戏，可直接在线游玩。",
      detail: "仓库包含 GitHub Pages 页面、index.html、app.js、puzzle audit 脚本、验证页面和 Supabase schema。",
      value: "一个轻量但完整的静态交互项目。"
    },
    en: {
      lane: "Web",
      summary: "Static online Minesweeper game, directly playable on GitHub Pages.",
      detail: "Contains a GitHub Pages entry, index.html, app.js, puzzle audit script, verification page, and Supabase schema.",
      value: "A lightweight but complete static interactive project."
    }
  },
  {
    name: "Aesthetics-Course-Essay-Preparation",
    url: "https://github.com/Cyh29hao/Aesthetics-Course-Essay-Preparation",
    lane: "data",
    tags: ["Markdown", "PDF", "Course Notes", "Writing"],
    zh: {
      lane: "数据/文档",
      summary: "美学课程论文素材索引和写作准备仓库。",
      detail: "基于课堂字幕和课程材料整理主题索引、写作手册和论文准备材料，体现把非代码材料结构化成可复用文档的能力。",
      value: "文档组织和课程材料处理。"
    },
    en: {
      lane: "Data/docs",
      summary: "Aesthetics course essay material index and writing-preparation repository.",
      detail: "Organizes lecture subtitles and course materials into topic indexes, writing notes, and essay-preparation materials.",
      value: "Document organization and course-material processing."
    }
  },
  {
    name: "Public-Writing-and-AI-Notes",
    url: "https://github.com/Cyh29hao/Public-Writing-and-AI-Notes",
    lane: "writing",
    tags: ["WeChat", "AI Reflection", "D2NN Explainer", "Writing"],
    zh: {
      lane: "写作",
      summary: "公开写作与 AI 使用反思索引，收录公众号文章摘要、D2NN 科普计划和 Agent 辅助写作边界。",
      detail: "这是次级作品证据，不替代代码项目；重点是展示如何解释技术、反思 AI 出错和给生成内容设定边界。",
      value: "表达能力、技术解释能力和 Agent 使用边界。"
    },
    en: {
      lane: "Writing",
      summary: "Public writing and AI-note index with WeChat article summaries, a D2NN explainer plan, and agent-assisted writing boundaries.",
      detail: "Secondary evidence rather than code proof; it shows technical explanation, reflection on AI failure, and bounded generated content.",
      value: "Communication, technical explanation, and agent-use boundaries."
    }
  },
  {
    name: "shuixian-skill",
    url: "https://github.com/Cyh29hao/shuixian-skill",
    lane: "tooling",
    tags: ["Python", "Codex Skill", "Transcript"],
    zh: {
      lane: "工具链",
      summary: "Codex self-mirror companion skill。",
      detail: "README 记录 Codex builder skill、微信/iMessage/transcript 导入、关系画像、价值观线索报告和示例材料。",
      value: "对 Codex skill 和个人数据工作流的探索。"
    },
    en: {
      lane: "Tooling",
      summary: "Codex self-mirror companion skill.",
      detail: "Documents the builder skill, WeChat/iMessage/transcript imports, relationship reports, value-cue reports, and examples.",
      value: "Explores Codex skills and personal-data workflows."
    }
  },
  {
    name: "claude-code",
    url: "https://github.com/Cyh29hao/claude-code",
    lane: "tooling",
    tags: ["Python", "Tests", "CLI", "Porting"],
    zh: {
      lane: "工具链",
      summary: "教育性 Python porting workspace。",
      detail: "README 将其定位为 Python-first 的学习与移植练习，适合作为阅读大型工具链、整理 CLI metadata 和测试结构的学习仓库。",
      value: "大型工具链阅读与移植练习。"
    },
    en: {
      lane: "Tooling",
      summary: "Educational Python porting workspace.",
      detail: "A Python-first learning and porting exercise for reading a larger toolchain and studying CLI metadata and tests.",
      value: "Large-toolchain reading and porting practice."
    }
  },
  {
    name: "Interesting-algorithms-in-my-OI-journey",
    url: "https://github.com/Cyh29hao/Interesting-algorithms-in-my-OI-journey",
    lane: "tooling",
    tags: ["C++", "Algorithms", "OI"],
    zh: {
      lane: "工具链",
      summary: "OI 时代 C++ 算法旧档。",
      detail: "README 说明这些代码写于 AI coding 之前；文件名可见网络流、树链剖分、莫队等练习内容。",
      value: "早期算法训练和调试习惯。"
    },
    en: {
      lane: "Tooling",
      summary: "Older C++ algorithm archive from OI practice.",
      detail: "Written before AI coding; file names show network flow, tree-chain decomposition, and Mo's algorithm practice.",
      value: "Early algorithm training and debugging habits."
    }
  },
  {
    name: "my-Tech-Stack-202606",
    url: "https://github.com/Cyh29hao/my-Tech-Stack-202606",
    liveUrl: "https://cyh29hao.github.io/my-Tech-Stack-202606/",
    lane: "tooling",
    tags: ["Portfolio", "GitHub Pages", "Resume"],
    zh: {
      lane: "工具链",
      summary: "当前这个技术流个人主页与公开作品索引。",
      detail: "把公开 GitHub 项目整理成可筛选、可点击、接近简历阅读路径的页面，强调证据来源、项目边界和可浏览性。",
      value: "作品导向简历本身也是一个交付物。"
    },
    en: {
      lane: "Tooling",
      summary: "This technical portfolio and public project index.",
      detail: "Organizes public GitHub projects into a filterable, resume-like page with evidence sources, project boundaries, and browsability.",
      value: "The portfolio itself is also a delivery artifact."
    }
  }
];

const body = document.body;
const grid = document.querySelector("#projectGrid");
const featuredGrid = document.querySelector("#featuredGrid");
const count = document.querySelector("#resultCount");
const search = document.querySelector("#projectSearch");
const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
const languageButtons = Array.from(document.querySelectorAll(".lang-button"));
let currentFilter = "all";

function getLanguage() {
  return body.dataset.lang === "en" ? "en" : "zh";
}

function projectMatches(project, query) {
  if (currentFilter !== "all" && project.lane !== currentFilter) return false;
  if (!query) return true;
  const lang = getLanguage();
  const copy = project[lang];
  const haystack = [
    project.name,
    project.lane,
    project.tags.join(" "),
    copy.lane,
    copy.summary,
    copy.detail,
    copy.value
  ].join(" ").toLowerCase();
  return haystack.includes(query.toLowerCase());
}

function renderFeatured() {
  const lang = getLanguage();
  featuredGrid.innerHTML = projects
    .filter((project) => project.featured)
    .map((project) => {
      const copy = project[lang];
      const tags = project.tags.slice(0, 4).map((tag) => `<span>${tag}</span>`).join("");
      const liveLink = project.liveUrl
        ? `<a href="${project.liveUrl}" target="_blank" rel="noreferrer">${lang === "zh" ? "打开站点" : "Live site"}</a>`
        : "";
      return `
        <article class="featured-card">
          <div>
            <span class="project-lane ${project.lane}">${copy.lane}</span>
            <h3>${project.name}</h3>
            <p>${copy.summary}</p>
            <p class="project-detail">${copy.value}</p>
            <div class="meta">${tags}</div>
          </div>
          <footer>
            ${liveLink}
            <a href="${project.url}" target="_blank" rel="noreferrer">${lang === "zh" ? "打开仓库" : "Open repo"}</a>
          </footer>
        </article>
      `;
    })
    .join("");
}

function renderProjects() {
  const lang = getLanguage();
  const query = search.value.trim();
  const shown = projects.filter((project) => projectMatches(project, query));
  grid.innerHTML = shown
    .map((project, index) => {
      const copy = project[lang];
      const tags = project.tags.map((tag) => `<span>${tag}</span>`).join("");
      const detailId = `project-detail-${index}`;
      return `
        <article class="project-card" data-project="${project.name}">
          <header>
            <span class="project-lane ${project.lane}">${copy.lane}</span>
            <h3>${project.name}</h3>
            <p>${copy.summary}</p>
          </header>
          <div class="project-body">
            <div class="tag-list">${tags}</div>
            <p class="project-detail" id="${detailId}">${copy.detail}<br /><strong>${copy.value}</strong></p>
          </div>
          <div class="project-footer">
            <a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">
              ${lang === "zh" ? "打开仓库" : "Open repo"}
            </a>
            <button class="project-toggle" type="button" aria-expanded="false" aria-controls="${detailId}">
              ${lang === "zh" ? "展开" : "Details"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
  count.textContent =
    lang === "zh"
      ? `当前显示 ${shown.length} / ${projects.length} 个仓库`
      : `Showing ${shown.length} / ${projects.length} repositories`;
}

function setLanguage(lang) {
  body.dataset.lang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  languageButtons.forEach((button) => button.classList.toggle("active", button.dataset.setLang === lang));
  renderFeatured();
  renderProjects();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderProjects();
  });
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.setLang));
});

search.addEventListener("input", renderProjects);

grid.addEventListener("click", (event) => {
  const button = event.target.closest(".project-toggle");
  if (!button) return;
  const card = button.closest(".project-card");
  const isOpen = card.classList.toggle("is-open");
  button.setAttribute("aria-expanded", String(isOpen));
  button.textContent = getLanguage() === "zh" ? (isOpen ? "收起" : "展开") : (isOpen ? "Close" : "Details");
});

setLanguage(getLanguage());

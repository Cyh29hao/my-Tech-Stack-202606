# Chen Yunhai / Cyh29hao Technical Portfolio

This repository powers my public technical portfolio:

[https://cyh29hao.github.io/my-Tech-Stack-202606/](https://cyh29hao.github.io/my-Tech-Stack-202606/)

It is designed as an open-source-work-oriented resume rather than a generic tech-stack list. The page gives interviewers and collaborators a quick path to understand who I am, what I have built, and which public repositories support each capability claim.

## Profile

Chen Yunhai / Cyh29hao
Undergraduate in Electronic Science and Technology, School of Integrated Circuits, Shanghai Jiao Tong University

Main directions:

- AI optical-computing research practice: D2NN, ViT, knowledge distillation, reproducible notebooks.
- Embedded systems: Energia, ARM/TM4C, state machines, sensors, display, serial workflows.
- Automation and delivery: Python desktop tools, FastAPI, SQLite, Excel/Word workflows, web deployment.
- Cybersecurity learning: SJTUCTF 2026 online/offline competition archive and write-ups.
- Data and documentation: signal-processing coursework, Selenium data collection, statistics reports, course-material organization.
- Technical writing: public WeChat/article notes, D2NN explainer planning, agent-assisted writing boundaries.

## What Changed in This Version

- Reframed the site from a “project map” into a technical personal homepage.
- Replaced decorative hero animation with a resume-style first screen.
- Added a clearer capability-evidence section before the full repository index.
- Added a featured-work section so readers know which repositories to open first.
- Added public writing as a secondary signal instead of presenting it as equal to engineering projects.
- Kept search and filtering, but made cards more compact and easier to scan.

## Featured Repositories

| Repository | Direction | Why open it first |
| --- | --- | --- |
| [D2NN-ViT-KD-Ver11r-Reproducible](https://github.com/Cyh29hao/D2NN-ViT-KD-Ver11r-Reproducible) | AI research practice | Strict reproducible archive for the best open-source D2NN Version 11r line |
| [The-SJTU-Intelligent-Optoelectronic-Computing-Lab](https://github.com/Cyh29hao/The-SJTU-Intelligent-Optoelectronic-Computing-Lab) | Web delivery | Real lab website, with a public live site |
| [SJTUCTF-2026-Experience](https://github.com/Cyh29hao/SJTUCTF-2026-Experience) | Cybersecurity / CTF | Honest archive of SJTUCTF online/offline second-prize experience |
| [smart-electronic-scale-based-on-Energia](https://github.com/Cyh29hao/smart-electronic-scale-based-on-Energia) | Embedded systems | Energia + HX711 smart-scale prototype with calibration and filtering |
| [AMS-Assistant-for-Maritime-Service](https://github.com/Cyh29hao/AMS-Assistant-for-Maritime-Service) | Automation | Local automation workbench for real maritime-service workflows |
| [clash-royale-card-balance-statistics](https://github.com/Cyh29hao/clash-royale-card-balance-statistics) | Data analysis | Selenium + statistics + LaTeX/PDF reporting workflow |

## Full Indexed Repository Set

The website currently indexes 22 public repositories across 7 directions:

- Research: D2NN / ViT / KD repositories.
- Embedded: ARM and Energia course projects.
- Automation: desktop and service workflow tools.
- Security: SJTUCTF 2026 archive.
- Web: lab website and static interactive projects.
- Data/docs: signal-processing coursework, statistical analysis, and course-document organization.
- Writing/tooling: public writing notes, Codex skills, and portfolio/toolchain repositories.

## Public Boundary

This portfolio intentionally excludes private contact details, private business data, credentials, original course task sheets, competition attachments that should not be redistributed, private WeChat backend links, and unpublished personal drafts.

Agent-assisted content is marked by context where relevant. The goal is not to hide AI assistance, but to keep the boundary honest: what I did, what tools helped with, what the public repository can prove, and what remains only a learning note.

## Local Development

This is a static GitHub Pages site. Opening `index.html` directly works, and a local server is optional.

```powershell
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/
```

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and resume-style content |
| `styles.css` | Visual system and responsive layout |
| `script.js` | Project data, language switching, filtering, search, and card expansion |

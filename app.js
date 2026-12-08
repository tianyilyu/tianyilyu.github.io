"use strict";

const copy = {
  en: {
    title: "Tianyi Lyu · Data, training & systems",
    description: "Tianyi Lyu — HKU Master of Data Science student working on LLM pretraining data, training dynamics, inference infrastructure, and agent tooling.",
    skip: "Skip to content", home: "Tianyi Lyu — home", preferences: "Preferences",
    languageToggle: "Switch to Chinese", switchToDark: "Switch to dark theme", switchToLight: "Switch to light theme",
    light: "Light", dark: "Dark", openTerminal: "Open terminal", closeTerminal: "Close terminal",
    location: "Hong Kong · HKU MDASC", name: "Tianyi Lyu", alternateName: "Alex · 吕天一",
    intro: "I go by Alex. I'm a Data Science master's student at HKU who wandered from FinTech into LLM pretraining and systems. I like building pipelines that stay honest at scale—and small tools that take the friction out of how I work.",
    mascotLabel: "Say hello to Alex's cat; cycle its status",
    mascotStatuses: ["reading Megatron gradients", "shipping MCP apps", "wandering around HKU"],
    socialLinks: "Find me online", email: "Email", cvLabel: "CV", paperHeading: "Technical report", contributor: "Contributor",
    tokens: "13.36T tokens", paperDescription: "Worked on the pretraining data curation and training diagnostics behind InfiX-V1, a 209B/A14B MoE trained on 13.36T tokens (listed alphabetically as Tianyi Lyu).",
    modelWeights: "Model weights: InfiX-ai/InfiX-V1-base", projectsHeading: "Open source", selectedWork: "Selected work",
    agentTooling: "Agent tooling", verifiedAutomation: "Verified automation", architecture: "Architecture",
    deckDescription: "Built because I wanted Gemini to plan and review while Codex handles heavy multi-file execution in an observable side pane—without hitting Antigravity's 180s MCP timeout. Ships as a zero-Node MCP App with effort locks and multi-relay support.",
    attestDescription: "Built because filling out the same ATS portals by hand is tedious, and letting an LLM freewheel on your résumé is worse. Grounds every field in SHA-256-pinned facts, inspects forms via Playwright, and requires explicit human gates before saving or submitting.",
    asyncExecution: "Async execution", noNode: "No Node runtime", humanGates: "Human approval gates",
    experienceHeading: "Experience", xhs: "Xiaohongshu", tencent: "Tencent", infixDates: "May 2026 — Nov 2026", xhsDates: "Feb 2026 — May 2026", tencentDates: "Aug 2025 — Feb 2026",
    infixRole: "LLM Pretraining Data & Algorithm Intern", xhsRole: "LLM Algorithm Engineering Intern", tencentRole: "Backend Development Intern",
    infixDescription: "Worked across the pretraining data stack—multimodal OCR and dedup, math corpus governance, execution-verified code synthesis—and wrote per-document offline gradient diagnostics in Megatron-LM.",
    xhsDescription: "Adapted SGLang pipeline parallelism and dual-path FP8 quantization for a 343B MoE, verified inference determinism across eval suites, and wired pretraining mixture lineage into eval dashboards.",
    tencentDescription: "Built stdio MCP ops services and contributed to a tRPC-Go ReAct diagnostic agent for cloud troubleshooting.",
    educationHeading: "Education", hku: "The University of Hong Kong", hkuDegree: "Master of Data Science", szu: "Shenzhen University", szuDegree: "B.Econ. in Financial Technology",
    press: "Press", forTerminal: "for terminal", terminalIntro: "A compact index of what I build and where I've worked. Type help to explore.",
    commandOutput: "Command output", commandInput: "Terminal command", commandPlaceholder: "Type a command…", runCommand: "Run command",
    autocomplete: "autocomplete", history: "history", closeHint: "close", enterPage: "Enter page →", terminalWhisper: ">_ Terminal",
    intro_whoami: "Alex (Tianyi Lyu) · HKU MDASC",
    intro_focus: "LLM pretraining data · training dynamics · agent tooling",
    intro_hint: "Type 'help' below, or close to browse the page.",
    help_help: "Show available commands", help_whoami: "About me", help_paper: "InfiX-V1 technical report", help_projects: "Open-source projects",
    help_experience: "Internship experience", help_links: "Find me online", help_lang: "Switch language · lang [en|zh]", help_theme: "Switch theme · theme [light|dark]",
    help_cv: "Open résumé PDF", help_clear: "Clear the output", help_close: "Close the terminal",
    terminalWhoami: "Tianyi (Alex) Lyu · HKU MDASC (2026–2028)\nFinTech undergrad → LLM pretraining data, training dynamics, and agent tooling.",
    terminalDeck: "Observable async Codex execution inside Antigravity, zero-Node MCP App, 3-mode effort locks.",
    terminalAttest: "SHA-256 résumé grounding, Playwright DOM inspection, explicit save/submit gates & readback.",
    languageSet: "Language: English.", themeSet: "Theme:",
    unknownCommand: "Unknown command:", tryHelp: "Type help for available commands.", usage: "Usage:",
  },
  zh: {
    title: "吕天一 · 数据、训练与系统",
    description: "吕天一，香港大学数据科学硕士在读，关注大模型预训练数据、训练动力学、推理基础设施与智能体工具。",
    skip: "跳转至正文", home: "吕天一 — 首页", preferences: "偏好设置",
    languageToggle: "Switch to English", switchToDark: "切换至深色主题", switchToLight: "切换至浅色主题",
    light: "浅色", dark: "深色", openTerminal: "打开终端", closeTerminal: "关闭终端",
    location: "香港 · 港大数据科学硕士", name: "吕天一", alternateName: "Alex · Tianyi Lyu",
    intro: "英文名 Alex，港大数据科学硕士在读。本科读的是金融科技，后来一路写进了大模型预训练数据和系统里。比起堆指标，我更在意大规模训练里什么真正经得起验证，平时也顺手造些能省掉重复劳动的小工具。",
    mascotLabel: "和 Alex 的猫打招呼，切换状态",
    mascotStatuses: ["在看梯度曲线", "搓开源小工具中", "港大散步中"],
    socialLinks: "联系与主页", email: "邮箱", cvLabel: "简历", paperHeading: "技术报告", contributor: "贡献者",
    tokens: "13.36T tokens", paperDescription: "参与开源模型 InfiX-V1 的预训练语料治理与训练诊断，技术报告按姓名字母序署名 Tianyi Lyu。",
    modelWeights: "模型权重：InfiX-ai/InfiX-V1-base", projectsHeading: "开源项目", selectedWork: "项目选集",
    agentTooling: "智能体工具", verifiedAutomation: "可验证自动化", architecture: "架构要点",
    deckDescription: "起因很简单：想让 Gemini 专注架构规划与最终验收，让 Codex 在侧边栏修改多文件、跑测试，同时绕开 180 秒 MCP 超时限制。做成了无需额外 Node 环境的单文件 MCP App，支持三档推理预算控制与多路中继切换。",
    attestDescription: "手工填各家网申表单实在枯燥，而放任大模型自由发挥改简历又太危险。这个 CLI 把每一栏填写严格锚定在带 SHA-256 校验的本地事实源上，配合 Playwright 解析表单、人工确认和回读存证，让每次投递都有据可查。",
    asyncExecution: "异步执行", noNode: "零 Node 运行时", humanGates: "人工确认闸门",
    experienceHeading: "实习经历", xhs: "小红书", tencent: "腾讯", infixDates: "2026.05 — 2026.11", xhsDates: "2026.02 — 2026.05", tencentDates: "2025.08 — 2026.02",
    infixRole: "大模型预训练数据与算法实习生", xhsRole: "大模型算法工程实习生", tencentRole: "后台开发实习生",
    infixDescription: "参与预训练全链路数据建设与训练诊断：覆盖多模态 OCR 与去重、数学语料治理、基于执行验证的代码合成，以及 Megatron-LM 逐文档离线梯度扫描。",
    xhsDescription: "面向 343B MoE 适配 SGLang 流水线并行与双路径 FP8 量化，在百余个评测集上排查确定性推理差异，并打通预训练数据配比与评测血缘追踪。",
    tencentDescription: "编写面向云上运维的 stdio MCP 服务，并参与基于 tRPC-Go 的 ReAct 故障诊断智能体开发。",
    educationHeading: "教育背景", hku: "香港大学", hkuDegree: "数据科学硕士（MDASC）", szu: "深圳大学", szuDegree: "金融科技 · 经济学学士",
    press: "按", forTerminal: "打开终端", terminalIntro: "这里是我折腾过的东西的极简索引。输入 help 查看可用命令。",
    commandOutput: "命令输出", commandInput: "终端命令", commandPlaceholder: "输入命令…", runCommand: "执行命令",
    autocomplete: "自动补全", history: "历史命令", closeHint: "关闭", enterPage: "浏览主页 →", terminalWhisper: ">_ 终端",
    intro_whoami: "吕天一（Alex）· 香港大学数据科学硕士",
    intro_focus: "大模型预训练数据 · 训练动力学 · 智能体工具",
    intro_hint: "输入 help 查看命令，或关闭窗口浏览完整主页。",
    help_help: "查看可用命令", help_whoami: "关于我", help_paper: "InfiX-V1 技术报告", help_projects: "开源项目",
    help_experience: "实习经历", help_links: "联系与主页", help_lang: "切换语言 · lang [en|zh]", help_theme: "切换主题 · theme [light|dark]",
    help_cv: "查看简历 PDF", help_clear: "清空输出", help_close: "关闭终端",
    terminalWhoami: "吕天一（Alex）· 香港大学数据科学硕士（2026–2028）\n金融科技本科出身，目前聚焦大模型预训练数据、训练动力学与智能体工具。",
    terminalDeck: "Antigravity 异步 Codex 调度、零 Node 依赖 MCP App、三档推理预算锁。",
    terminalAttest: "SHA-256 事实源锚定、Playwright 表单解析、显式保存/提交人工闸门与回读存证。",
    languageSet: "语言：简体中文。", themeSet: "主题：",
    unknownCommand: "未知命令：", tryHelp: "输入 help 查看可用命令。", usage: "用法：",
  },
};

const root = document.documentElement;
const languageToggle = document.querySelector("#language-toggle");
const themeToggle = document.querySelector("#theme-toggle");
const terminal = document.querySelector("#terminal");
const terminalToggle = document.querySelector("#terminal-toggle");
const terminalInput = document.querySelector("#terminal-input");
const terminalOutput = document.querySelector("#terminal-output");
const terminalBody = document.querySelector("#terminal-body");
const terminalWhisper = document.querySelector("#terminal-whisper");
const mascot = document.querySelector("#mascot");
const mascotStatus = document.querySelector("#mascot-status");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const cvPaths = { en: "assets/Tianyi-Lyu-CV.pdf", zh: "assets/Tianyi-Lyu-CV-ZH.pdf" };
const commandNames = ["help", "whoami", "paper", "projects", "experience", "links", "cv", "lang", "theme", "clear", "close"];
const commandHistory = [];
const entries = [];
let language = localStorage.getItem("language") === "zh" ? "zh" : "en";
let historyIndex = 0;
let draft = "";
let returnFocus;
let mascotStatusIndex = 0;
let introActive = false;
let introTyping = false;
let introTimer;
let beaconTimer;

function renderTheme() {
  const dark = root.dataset.theme === "dark";
  const text = copy[language];
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? text.switchToLight : text.switchToDark);
  document.querySelector("#theme-label").textContent = dark ? text.dark : text.light;
  document.querySelector('meta[name="theme-color"]').content = dark ? "#0D0F12" : "#FAF9F6";
}

function renderLanguage() {
  const text = copy[language];
  root.lang = language === "zh" ? "zh-CN" : "en";
  root.dataset.language = language;
  document.title = text.title;
  document.querySelector('meta[name="description"]').content = text.description;
  document.querySelector('meta[property="og:title"]').content = text.title;
  document.querySelector('meta[property="og:description"]').content = text.description;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = text[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-label]").forEach(element => {
    element.setAttribute("aria-label", text[element.dataset.i18nLabel]);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = text[element.dataset.i18nPlaceholder];
  });
  document.querySelector(".alternate-name").lang = language === "zh" ? "en" : "zh-CN";
  document.querySelector("#cv-link").href = cvPaths[language];
  mascotStatus.textContent = text.mascotStatuses[mascotStatusIndex];
  languageToggle.setAttribute("aria-label", text.languageToggle);
  renderTheme();
  renderTerminal();
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  localStorage.setItem("language", language);
  renderLanguage();
}

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  renderTheme();
}

function outputFor(entry) {
  const text = copy[language];
  if (entry.kind === "intro") return entry.complete ? [text[`intro_${entry.name}`]] : [];
  if (entry.kind === "completions") return [entry.matches.join("  ")];
  if (entry.kind === "unknown") return [`${text.unknownCommand} ${entry.command}\n${text.tryHelp}`];
  if (entry.kind === "usage") return [`${text.usage} ${entry.usage}`];
  switch (entry.name) {
    case "help": return [commandNames.map(name => `${name.padEnd(13)}${text[`help_${name}`]}`).join("\n")];
    case "whoami": return [text.terminalWhoami];
    case "cv": return [
      { label: "Tianyi-Lyu-CV.pdf ↗", href: cvPaths.en },
      { label: "Tianyi-Lyu-CV-ZH.pdf ↗", href: cvPaths.zh },
    ];
    case "paper": return [
      "InfiX-V1: New Progressive Training Paradigm towards Cost-Efficient Frontier Intelligence",
      `209B/A14B MoE · ${text.tokens}\n${text.contributor}: Tianyi Lyu`,
      { label: "arXiv:2611.41324 ↗", href: "https://arxiv.org/abs/2611.41324" },
      { label: "InfiX-ai/InfiX-V1-base ↗", href: "https://huggingface.co/InfiX-ai/InfiX-V1-base" },
    ];
    case "projects": return [
      { label: "antigravity-codex-deck ↗", href: "https://github.com/tianyilyu/antigravity-codex-deck" },
      text.terminalDeck,
      { label: "cv-attest ↗", href: "https://github.com/tianyilyu/cv-attest" },
      text.terminalAttest,
    ];
    case "experience": return [
      `InfiX.ai · ${text.infixDates}\n${text.infixRole}\n\n${text.xhs} · hi-lab · ${text.xhsDates}\n${text.xhsRole}\n\n${text.tencent} · TEG · ${text.tencentDates}\n${text.tencentRole}`,
    ];
    case "links": return [
      { label: "GitHub ↗", href: "https://github.com/tianyilyu" },
      { label: "arXiv ↗", href: "https://arxiv.org/abs/2611.41324" },
      { label: "LinkedIn ↗", href: "https://www.linkedin.com/in/tianyi-lyu-32abb82a0" },
      { label: "Alextianyi2004@outlook.com ↗", href: "mailto:Alextianyi2004@outlook.com" },
    ];
    case "lang": return [text.languageSet];
    case "theme": return [`${text.themeSet} ${text[entry.theme]}`];
    default: return [];
  }
}

function renderTerminal() {
  terminalOutput.replaceChildren();
  for (const entry of entries) {
    if (entry.kind === "intro" && !entry.typed) continue;
    const group = document.createElement("div");
    group.className = "terminal-entry";
    const prompt = document.createElement("p");
    prompt.className = "terminal-command";
    prompt.textContent = entry.kind === "intro" ? entry.command.slice(0, entry.typed) : entry.command;
    if (entry.kind === "intro" && !entry.complete) prompt.classList.add("is-typing");
    group.append(prompt);
    const result = document.createElement("div");
    result.className = "terminal-result";
    for (const line of outputFor(entry)) {
      const row = document.createElement("div");
      if (typeof line === "string") {
        row.textContent = line;
      } else {
        const link = document.createElement("a");
        link.href = line.href;
        link.textContent = line.label;
        if (entry.name === "cv") {
          link.target = "_blank";
          link.rel = "noopener";
        }
        row.append(link);
      }
      result.append(row);
    }
    group.append(result);
    terminalOutput.append(group);
  }
  terminalBody.scrollTop = terminalBody.scrollHeight;
}

function openTerminal({ intro = false } = {}) {
  if (terminal.open) return;
  returnFocus = intro ? terminalToggle : document.activeElement;
  clearTimeout(beaconTimer);
  terminalToggle.classList.remove("is-beacon");
  terminalWhisper.classList.remove("is-visible");
  terminal.showModal();
  document.body.classList.add("has-terminal");
  terminalToggle.setAttribute("aria-expanded", "true");
  if (!intro || (!matchMedia("(pointer: coarse)").matches && window.innerWidth > 600)) {
    terminalInput.focus({ preventScroll: true });
  }
  terminalBody.scrollTop = terminalBody.scrollHeight;
}

function completeIntro() {
  if (!introTyping) return;
  clearTimeout(introTimer);
  introTyping = false;
  for (const entry of entries) {
    if (entry.kind !== "intro") continue;
    entry.typed = entry.command.length;
    entry.complete = true;
  }
  terminalOutput.setAttribute("aria-live", "polite");
  renderTerminal();
}

function startIntro() {
  introActive = true;
  introTyping = true;
  terminalOutput.setAttribute("aria-live", "off");
  const sequence = ["whoami", "focus", "hint"].map(name => ({ kind: "intro", command: name, name, typed: 0, complete: false }));
  entries.push(...sequence);
  openTerminal({ intro: true });
  let step = 0;
  function typeNext() {
    const entry = sequence[step];
    if (entry.typed < entry.command.length) {
      entry.typed++;
      renderTerminal();
      introTimer = setTimeout(typeNext, 70);
    } else {
      entry.complete = true;
      renderTerminal();
      step++;
      if (step < sequence.length) {
        introTimer = setTimeout(typeNext, 300);
      } else {
        introTyping = false;
        terminalOutput.setAttribute("aria-live", "polite");
      }
    }
  }
  typeNext();
}

function closeTerminal() {
  completeIntro();
  terminal.close();
}

function runCommand(rawCommand) {
  completeIntro();
  const command = rawCommand.trim();
  if (!command) return;
  const [name, ...args] = command.toLowerCase().split(/\s+/);
  commandHistory.push(command);
  historyIndex = commandHistory.length;
  draft = "";
  terminalInput.value = "";
  if (name === "clear") {
    entries.length = 0;
    renderTerminal();
    return;
  }
  if (name === "close") {
    closeTerminal();
    return;
  }
  const entry = { command, name };
  if (!commandNames.includes(name)) {
    entry.kind = "unknown";
  } else if (name === "lang") {
    if (args.length > 1 || (args[0] && !["en", "zh"].includes(args[0]))) {
      entry.kind = "usage";
      entry.usage = "lang [en|zh]";
    } else {
      setLanguage(args[0] || (language === "en" ? "zh" : "en"));
    }
  } else if (name === "theme") {
    if (args.length > 1 || (args[0] && !["light", "dark"].includes(args[0]))) {
      entry.kind = "usage";
      entry.usage = "theme [light|dark]";
    } else {
      entry.theme = args[0] || (root.dataset.theme === "light" ? "dark" : "light");
      setTheme(entry.theme);
    }
  }
  entries.push(entry);
  renderTerminal();
}

languageToggle.addEventListener("click", () => setLanguage(language === "en" ? "zh" : "en"));
themeToggle.addEventListener("click", () => setTheme(root.dataset.theme === "light" ? "dark" : "light"));
mascot.addEventListener("click", () => {
  mascotStatusIndex = (mascotStatusIndex + 1) % copy[language].mascotStatuses.length;
  mascotStatus.textContent = copy[language].mascotStatuses[mascotStatusIndex];
  if (!reducedMotion.matches) mascot.classList.add("is-happy");
});
mascot.addEventListener("animationend", event => {
  if (event.animationName === "cat-tilt") mascot.classList.remove("is-happy");
});
reducedMotion.addEventListener("change", event => {
  if (event.matches) completeIntro();
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", event => {
  if (!localStorage.getItem("theme")) {
    root.dataset.theme = event.matches ? "dark" : "light";
    renderTheme();
  }
});
terminalToggle.addEventListener("click", openTerminal);
document.querySelector("#footer-terminal-toggle").addEventListener("click", openTerminal);
document.querySelector("#terminal-close").addEventListener("click", closeTerminal);
document.querySelector("#terminal-enter").addEventListener("click", closeTerminal);
terminal.addEventListener("cancel", event => {
  event.preventDefault();
  closeTerminal();
});
terminal.addEventListener("close", () => {
  completeIntro();
  if (introActive) {
    introActive = false;
    sessionStorage.setItem("introSeen", "1");
    terminalToggle.classList.add("is-beacon");
    terminalWhisper.classList.add("is-visible");
    beaconTimer = setTimeout(() => terminalWhisper.classList.remove("is-visible"), 2200);
  }
  document.body.classList.remove("has-terminal");
  terminalToggle.setAttribute("aria-expanded", "false");
  returnFocus?.focus({ preventScroll: true });
});
terminal.addEventListener("click", event => {
  if (event.target !== terminal) return;
  const bounds = terminal.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeTerminal();
});
document.addEventListener("keydown", event => {
  if (event.key === "/" && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.altKey && !terminal.open && !event.target.closest("input, textarea, select, [contenteditable]")) {
    event.preventDefault();
    openTerminal();
  }
});
document.querySelector("#terminal-form").addEventListener("submit", event => {
  event.preventDefault();
  runCommand(terminalInput.value);
  if (terminal.open) terminalInput.focus();
});
terminalInput.addEventListener("input", completeIntro);
terminalInput.addEventListener("keydown", event => {
  completeIntro();
  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    event.preventDefault();
    if (historyIndex === commandHistory.length) draft = terminalInput.value;
    historyIndex = Math.max(0, Math.min(commandHistory.length, historyIndex + (event.key === "ArrowUp" ? -1 : 1)));
    terminalInput.value = historyIndex === commandHistory.length ? draft : commandHistory[historyIndex];
    terminalInput.setSelectionRange(terminalInput.value.length, terminalInput.value.length);
  } else if (event.key === "Tab" && !event.shiftKey && terminalInput.value.trim() && !/\s/.test(terminalInput.value)) {
    const matches = commandNames.filter(name => name.startsWith(terminalInput.value.toLowerCase()));
    if (!matches.length) return;
    event.preventDefault();
    if (matches.length === 1) {
      terminalInput.value = matches[0];
    } else {
      entries.push({ kind: "completions", command: terminalInput.value, matches });
      renderTerminal();
    }
  }
});

renderLanguage();
if ((!sessionStorage.getItem("introSeen") || new URLSearchParams(window.location.search).get("intro") === "1") && !reducedMotion.matches) {
  startIntro();
}

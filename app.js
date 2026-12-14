"use strict";

const copy = {
  en: {
    home: "Tianyi Lyu — home", preferences: "Preferences",
    languageToggle: "Switch to Chinese", switchToDark: "Switch to dark theme", switchToLight: "Switch to light theme",
    light: "Light", dark: "Dark", openTerminal: "Open terminal", closeTerminal: "Close terminal",
    mascotLabel: "Say hello to Alex's cat; cycle its status",
    mascotStatuses: ["reading Megatron gradients", "eyeing the first dot in Tianyi", "shipping MCP apps", "wandering around HKU"],
    socialLinks: "Find me online",
    modelWeights: "Model weights: InfiX-ai/InfiX-V1-base",
    architecture: "Architecture",
    commandOutput: "Command output", commandPlaceholder: "Type a command…", runCommand: "Run command",
    intro_whoami: "Alex (Tianyi Lyu) · HKU MDASC",
    intro_focus: "LLM pretraining data · training dynamics",
    intro_hint: "Try trace, projects or cv. Type help for the full list.",
    help_help: "Show available commands", help_whoami: "About me", help_paper: "InfiX-V1 technical report", help_projects: "Open-source projects",
    help_experience: "Internship experience", help_links: "Find me online", help_lang: "Switch language · lang [en|zh]", help_theme: "Switch theme · theme [light|dark]",
    help_focus: "Research interests", help_hint: "Suggested commands", help_cat: "Say hello to the cat", help_trace: "Try a synthetic gradient example",
    openTrace: "Adjust the gradient", traceMean: "Mean",
    help_cv: "Open résumé PDF", help_clear: "Clear the output", help_close: "Close the terminal",
    terminalWhoami: "Tianyi (Alex) Lyu · HKU Master of Data Science (2026–2028)\nFinancial technology → LLM pretraining",
    languageSet: "Language: English.", themeSet: "Theme:",
    unknownCommand: "Unknown command:", tryHelp: "Type help for available commands.", usage: "Usage:",
  },
  zh: {
    title: "吕天一 · 大模型预训练数据与训练动力学",
    description: "我是吕天一（Alex），香港大学数据科学硕士在读。我关注大模型预训练数据与训练动力学。每当训练损失突然升高，我就想看看模型刚才读了什么。",
    skip: "跳转至正文", home: "吕天一 — 首页", preferences: "偏好设置",
    languageToggle: "Switch to English", switchToDark: "切换至深色主题", switchToLight: "切换至浅色主题",
    light: "浅色", dark: "深色", openTerminal: "打开终端", closeTerminal: "关闭终端",
    location: "香港 · 港大数据科学硕士", name: "吕天一", alternateName: "Alex · Tianyi Lyu",
    intro: "我本科读的是金融科技，后来做起了大模型预训练。每当训练损失突然升高，我就想往回翻一翻，看看模型刚才读了什么。",
    mascotLabel: "和 Alex 的猫打招呼，切换状态",
    mascotStatuses: ["在看梯度曲线", "盯上了 Tianyi 的第一个 i", "搓开源小工具中", "港大散步中"],
    socialLinks: "联系与主页", email: "邮箱", cvLabel: "简历", paperHeading: "技术报告", contributor: "贡献者 · 附录 A",
    tokens: "13.36T tokens", paperDescription: "我参与整理了 InfiX-V1 用到的书籍、数学题和代码，还基于 Megatron-LM 写了个离线工具，逐篇检查文档的梯度。",
    modelWeights: "模型权重：InfiX-ai/InfiX-V1-base", projectsHeading: "开源项目", selectedWork: "项目选集",
    agentTooling: "智能体工具", verifiedAutomation: "可验证自动化", architecture: "架构要点",
    deckDescription: "如果 Codex 改错了文件，我想早点发现。于是我给 Antigravity 做了个侧边栏，可以实时看代码改动，也能给正在执行的任务补充指令。",
    attestDescription: "刚上传完简历，网申系统又让我把同一段实习填一遍。我写了个本地命令行工具，先校验简历，再填写支持的表单，保存后重新打开页面逐项核对。",
    asyncExecution: "异步执行", noNode: "无需 Node 环境", readback: "保存后回读",
    experienceHeading: "实习经历", xhs: "小红书", tencent: "腾讯", infixDates: "2026.05 — 2026.11", xhsDates: "2026.02 — 2026.05", tencentDates: "2025.08 — 2026.02",
    infixRole: "大模型预训练数据与算法实习生", xhsRole: "大模型算法工程实习生", tencentRole: "后台开发实习生",
    infixDescription: "复核高梯度样本时，我发现有些选择题缺了选项，有些题却只是难。梯度帮我决定先看什么，读过原文才能决定留什么。",
    infixDetailLabel: "OCR、去重与代码验证",
    infixExtra: "我搭建了 OCR 和去重管线，清洗数学语料，还把合成代码放进沙盒运行，核对执行结果。",
    xhsDescription: "我把同一个 16B 模型测了两遍，答案一字不差，有些题的得分却变了。逐条核对原始输出后，我把差异追到了评测的后处理环节。",
    xhsDetailLabel: "343B MoE 推理 · SGLang 与 FP8",
    xhsExtra: "我还为 343B MoE 适配了 SGLang 流水线并行，实现了在线和离线两种 FP8 量化方案。在评测看板上，我把评测结果和各阶段的预训练数据配比关联起来。",
    tencentDescription: "一次监控查询就可能占满故障诊断智能体的上下文。我让 MCP 工具分页返回长列表，把监控曲线精简到每张图最多 100 个点，给后续排查留出空间。",
    tencentDetailLabel: "MCP 服务与 tRPC-Go 智能体",
    tencentExtra: "我开发了 8 个云运维 MCP 服务，也参与了基于 tRPC-Go 的 ReAct 故障诊断智能体开发。",
    educationHeading: "教育背景", hku: "香港大学", hkuDegree: "数据科学硕士（MDASC）", szu: "深圳大学", szuDegree: "金融科技 · 经济学学士",
    press: "按", forTerminal: "打开终端", terminalIntro: "输入 trace 试试梯度实验，输入 cat 和猫打招呼，或用 help 查看全部命令。",
    commandOutput: "命令输出", commandInput: "终端命令", commandPlaceholder: "输入命令…", runCommand: "执行命令",
    autocomplete: "自动补全", history: "历史命令", closeHint: "关闭", enterPage: "返回主页 →", terminalWhisper: ">_ 终端",
    intro_whoami: "吕天一（Alex）· 香港大学数据科学硕士",
    intro_focus: "大模型预训练数据 · 训练动力学",
    intro_hint: "试试 trace、projects 或 cv。输入 help 查看全部命令。",
    help_help: "查看可用命令", help_whoami: "关于我", help_paper: "InfiX-V1 技术报告", help_projects: "开源项目",
    help_experience: "实习经历", help_links: "联系与主页", help_lang: "切换语言 · lang [en|zh]", help_theme: "切换主题 · theme [light|dark]",
    help_focus: "研究兴趣", help_hint: "推荐命令", help_cat: "和猫打招呼", help_trace: "试试合成梯度示例",
    openTrace: "调整梯度", traceMean: "平均值", weights: "模型权重",
    traceTitle: "平均值为零，为什么还要逐篇看？", traceLabel: "技术札记 · 合成示例",
    traceSetup: "假设三篇文档权重相同，只看梯度的一个分量。A 贡献 +1，B 贡献 +7。C 的贡献会怎样影响平均值？",
    traceControl: "文档 C",
    traceNote: "当 C 取 −8 时，A 和 B 的贡献恰好被抵消。只看平均值，就看不出 B 和 C 各自的贡献有多大。",
    help_cv: "查看简历 PDF", help_clear: "清空输出", help_close: "关闭终端",
    terminalWhoami: "吕天一（Alex）· 香港大学数据科学硕士（2026–2028）\n金融科技 → 大模型预训练",
    languageSet: "语言：简体中文。", themeSet: "主题：",
    unknownCommand: "未知命令：", tryHelp: "输入 help 查看可用命令。", usage: "用法：",
  },
};

// The English HTML is also the no-script version. Capture it before switching languages.
copy.en.title = document.title;
copy.en.description = document.querySelector('meta[name="description"]').content;
const translatedElements = document.querySelectorAll("[data-i18n]");
for (const element of translatedElements) copy.en[element.dataset.i18n] = element.textContent;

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
const trace = document.querySelector("#trace");
const traceValue = document.querySelector("#trace-value");
const traceResult = document.querySelector("#trace-result");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const cvPaths = { en: "assets/Tianyi-Lyu-CV.pdf", zh: "assets/Tianyi-Lyu-CV-ZH.pdf" };
const commandNames = ["help", "whoami", "focus", "paper", "trace", "projects", "experience", "links", "cv", "cat", "hint", "lang", "theme", "clear", "close"];
const commandHistory = [];
const entries = [];
const params = new URLSearchParams(location.search);
const requested = params.get("lang");
let language = ["zh", "en"].includes(requested) ? requested : (readPreference("language") === "zh" ? "zh" : "en");
let manualTheme = ["dark", "light"].includes(savedTheme);
let historyIndex = 0;
let draft = "";
let returnFocus;
let mascotStatusIndex = 0;
let introActive = false;
let introTyping = false;
let introTimer;
let beaconTimer;
let mascotTimer;

function remember(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Keep the choice in memory. */ }
}

function traceEquation(value) {
  const sum = 1 + 7 + value;
  const mean = sum % 3 === 0 ? `= ${sum / 3}` : `≈ ${(sum / 3).toFixed(2)}`;
  return `(1 + 7 ${value < 0 ? "−" : "+"} ${Math.abs(value)}) / 3 ${mean}`;
}

function renderTrace() {
  traceResult.value = `${copy[language].traceMean}  ${traceEquation(traceValue.valueAsNumber)}`;
}

function revealTrace() {
  if (location.hash === "#trace") trace.open = true;
}

traceValue.parentElement.hidden = false;
traceValue.addEventListener("input", renderTrace);
window.addEventListener("hashchange", revealTrace);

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
  translatedElements.forEach(element => {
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
  renderTrace();
  renderTheme();
  renderTerminal();
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  remember("language", language);
  const url = new URL(location.href);
  url.searchParams.set("lang", language);
  if (url.protocol !== "file:") history.replaceState(history.state, "", url);
  renderLanguage();
}

function setTheme(theme) {
  root.dataset.theme = theme;
  manualTheme = true;
  remember("theme", theme);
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
    case "focus": return [text.intro_focus];
    case "hint": return [text.intro_hint];
    case "cat": return [`=^..^=  ${text.mascotStatuses[entry.status]}`];
    case "trace": return [text.traceLabel, text.traceSetup, traceEquation(-8), text.traceNote,
      { label: `${text.openTrace} →`, href: "#trace" }];
    case "cv": return [
      { label: "Tianyi-Lyu-CV.pdf ↗", href: cvPaths.en },
      { label: "Tianyi-Lyu-CV-ZH.pdf ↗", href: cvPaths.zh },
    ];
    case "paper": return [
      "InfiX-V1: New Progressive Training Paradigm towards Cost-Efficient Frontier Intelligence",
      `209B/A14B MoE · ${text.tokens}`,
      { label: `Tianyi Lyu · ${text.contributor} ↗`, href: document.querySelector(".contributor-label").href },
      { label: "arXiv:2611.41324 ↗", href: "https://arxiv.org/abs/2611.41324" },
      { label: "InfiX-ai/InfiX-V1-base ↗", href: "https://huggingface.co/InfiX-ai/InfiX-V1-base" },
    ];
    case "projects": return [
      { label: "antigravity-codex-deck ↗", href: "https://github.com/tianyilyu/antigravity-codex-deck" },
      text.deckDescription,
      { label: "cv-attest ↗", href: "https://github.com/tianyilyu/cv-attest" },
      text.attestDescription,
    ];
    case "experience": return [
      `InfiX.ai · ${text.infixDates}\n${text.infixRole}\n\n${text.xhs} · hi-lab · ${text.xhsDates}\n${text.xhsRole}\n\n${text.tencent} · TEG · ${text.tencentDates}\n${text.tencentRole}`,
    ];
    case "links": return [
      { label: "GitHub ↗", href: "https://github.com/tianyilyu" },
      { label: "InfiX-V1 ↗", href: "https://arxiv.org/abs/2611.41324" },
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
        if (line.href === "#trace") {
          link.addEventListener("click", () => {
            trace.open = true;
            returnFocus = traceValue;
            closeTerminal();
            trace.scrollIntoView();
          });
        }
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
  } else if (name === "cat") {
    cycleMascot();
    entry.status = mascotStatusIndex;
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
function cycleMascot() {
  mascotStatusIndex = (mascotStatusIndex + 1) % copy[language].mascotStatuses.length;
  mascotStatus.textContent = copy[language].mascotStatuses[mascotStatusIndex];
  clearTimeout(mascotTimer);
  mascotStatus.classList.add("is-visible");
  mascotTimer = setTimeout(() => mascotStatus.classList.remove("is-visible"), 2600);
  if (!reducedMotion.matches) mascot.classList.add("is-happy");
}
mascot.addEventListener("click", cycleMascot);
mascot.addEventListener("animationend", event => {
  if (event.animationName === "cat-tilt") mascot.classList.remove("is-happy");
});
reducedMotion.addEventListener("change", event => {
  if (event.matches) completeIntro();
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", event => {
  if (!manualTheme) {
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
  if (event.isComposing) return;
  completeIntro();
  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    event.preventDefault();
    if (historyIndex === commandHistory.length) draft = terminalInput.value;
    historyIndex = Math.max(0, Math.min(commandHistory.length, historyIndex + (event.key === "ArrowUp" ? -1 : 1)));
    terminalInput.value = historyIndex === commandHistory.length ? draft : commandHistory[historyIndex];
    terminalInput.setSelectionRange(terminalInput.value.length, terminalInput.value.length);
  } else if (event.key === "Tab" && !event.shiftKey && terminalInput.value.trim() && !/\s/.test(terminalInput.value)) {
    const matches = commandNames.filter(name => name.startsWith(terminalInput.value.toLowerCase()));
    if (!matches.length || matches.includes(terminalInput.value.toLowerCase())) return;
    if (matches.length > 1 && entries.at(-1)?.kind === "completions" && entries.at(-1).command === terminalInput.value) return;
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
revealTrace();
if (params.get("intro") === "1" && !location.hash && !reducedMotion.matches) {
  startIntro();
}

(() => {
  "use strict";
  const data = window.SITE_DATA || {};
  const translations = {
    zh: {
      skip: "跳至正文", navResearch: "研究", navWork: "成果与代码", navContact: "交流",
      heroStatement: "计算连接\n化学与材料。", explore: "了解研究方向", figureCaption: "结构示意 · 非计算结果",
      researchEyebrow: "RESEARCH INTERESTS", researchTitle: "研究方向", researchIntro: "围绕化学、反应与材料，探索计算模拟中的问题与联系。",
      topicChemistry: "计算化学", topicChemistryBody: "以计算为工具，研究化学体系与性质。",
      topicPhysical: "物理化学", topicPhysicalBody: "关注化学现象背后的物理规律。",
      topicCatalysis: "催化剂", topicCatalysisBody: "探索催化材料与化学反应之间的联系。",
      topicSemiconductors: "半导体模拟", topicSemiconductorsBody: "通过模拟研究半导体材料。",
      workEyebrow: "RESEARCH & OPEN WORK", workTitle: "成果与代码", workIntro: "把研究成果、代码与相关记录连接起来。",
      publicationsTitle: "研究成果", publicationsSubtitle: "Publications & research", publicationsEmpty: "研究成果整理后将在这里更新。",
      projectsTitle: "代码与资源", projectsSubtitle: "Code & resources", projectsEmpty: "项目与代码资源将陆续整理。你也可以访问我的 GitHub 主页。",
      notesTitle: "研究笔记", notesSubtitle: "Notes & learning", visitGithub: "访问 GitHub",
      contactEyebrow: "LET'S CONNECT", contactTitle: "让交流延续研究。", contactIntro: "欢迎围绕计算化学、催化与半导体模拟交流想法、方法和代码。",
      findGithub: "在 GitHub 找到我", footer: "化学 · 材料 · 计算", backTop: "回到顶部", paper: "阅读论文", code: "查看代码", cv: "个人简历",
      title: "计算化学与材料研究", navLabel: "主导航", svgTitle: "原子结构示意", svgDescription: "由青绿色与蓝色节点连接而成的抽象晶格，仅作为化学与材料研究的视觉示意。"
    },
    en: {
      skip: "Skip to content", navResearch: "Research", navWork: "Research & code", navContact: "Connect",
      heroStatement: "Exploring chemistry and materials through computation.", explore: "Explore research", figureCaption: "Structural illustration · Not simulation data",
      researchEyebrow: "RESEARCH INTERESTS", researchTitle: "Research interests", researchIntro: "Exploring questions and connections across chemistry, reactions, and materials through computation.",
      topicChemistry: "Computational chemistry", topicChemistryBody: "Studying chemical systems and their properties through computation.",
      topicPhysical: "Physical chemistry", topicPhysicalBody: "Understanding the physical principles behind chemical phenomena.",
      topicCatalysis: "Catalysts", topicCatalysisBody: "Exploring the relationship between catalytic materials and chemical reactions.",
      topicSemiconductors: "Semiconductor simulations", topicSemiconductorsBody: "Investigating semiconductor materials through simulation.",
      workEyebrow: "RESEARCH & OPEN WORK", workTitle: "Research & code", workIntro: "Connecting research outputs with code and supporting notes.",
      publicationsTitle: "Research outputs", publicationsSubtitle: "Publications & research", publicationsEmpty: "Research outputs will be added here as they are prepared for sharing.",
      projectsTitle: "Code & resources", projectsSubtitle: "Projects & tools", projectsEmpty: "Projects and code resources will be added over time. You can also visit my GitHub profile.",
      notesTitle: "Research notes", notesSubtitle: "Notes & learning", visitGithub: "Visit GitHub",
      contactEyebrow: "LET'S CONNECT", contactTitle: "Keep the conversation going.", contactIntro: "I welcome conversations about ideas, methods, and code in computational chemistry, catalysis, and semiconductor simulations.",
      findGithub: "Find me on GitHub", footer: "Chemistry · Materials · Computation", backTop: "Back to top", paper: "Read paper", code: "View code", cv: "Curriculum vitae",
      title: "Computational chemistry & materials", navLabel: "Main navigation", svgTitle: "Illustration of an atomic structure", svgDescription: "An abstract lattice of teal and blue nodes, used only as a visual illustration of chemistry and materials research."
    }
  };
  let language = "zh";
  try { if (localStorage.getItem("academic-site-language") === "en") language = "en"; } catch (_) { /* Storage is optional. */ }
  const localize = (value) => typeof value === "string" || typeof value === "number" ? String(value) : value && typeof value === "object" ? String(value[language] || value.zh || value.en || "") : "";
  const items = (value) => Array.isArray(value) ? value.filter(item => item && typeof item === "object") : [];
  const textElement = (tag, text, className) => {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const safeUrl = (value, allowRelative = false) => {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      const url = new URL(value, document.baseURI);
      if (["https:", "http:"].includes(url.protocol)) return url.href;
      if (allowRelative && url.protocol === "file:" && !/^[a-z][a-z0-9+.-]*:/i.test(value)) return value;
    } catch (_) { /* Invalid links are omitted. */ }
    return "";
  };
  const createLink = (text, url, className) => {
    const node = textElement("a", text, className);
    node.href = url;
    node.target = "_blank";
    node.rel = "noopener noreferrer";
    return node;
  };
  const renderEntries = (targetId, entries, type, emptyKey) => {
    const target = document.getElementById(targetId);
    target.replaceChildren();
    if (!entries.length) {
      if (emptyKey) target.append(textElement("p", translations[language][emptyKey], "empty-note"));
      return;
    }
    entries.forEach(entry => {
      const article = document.createElement("article");
      article.className = "entry";
      const title = textElement("h4", "");
      const url = safeUrl(entry.url, true);
      const titleText = localize(entry.title);
      if (url) title.append(createLink(titleText, url)); else title.textContent = titleText;
      article.append(title);
      if (type === "publication") {
        const authors = localize(entry.authors);
        if (authors) article.append(textElement("p", authors));
        const meta = [localize(entry.venue), localize(entry.year)].filter(Boolean).join(" · ");
        if (meta) article.append(textElement("p", meta, "entry-meta"));
        const codeUrl = safeUrl(entry.codeUrl);
        if (codeUrl) {
          const links = textElement("div", "", "entry-links");
          links.append(createLink(translations[language].code, codeUrl));
          article.append(links);
        }
      } else {
        const description = localize(entry.description);
        if (description) article.append(textElement("p", description));
        if (Array.isArray(entry.tags) && entry.tags.length) {
          const tags = textElement("div", "", "entry-tags");
          entry.tags.forEach(tag => tags.append(textElement("span", localize(tag))));
          article.append(tags);
        }
      }
      target.append(article);
    });
  };
  const renderProfileLinks = () => {
    const container = document.getElementById("profile-links");
    container.replaceChildren();
    [["ORCID", data.orcidUrl], ["Google Scholar", data.scholarUrl], [translations[language].cv, data.cvUrl]].forEach(([label, value]) => {
      const url = safeUrl(value, true);
      if (url) container.append(createLink(label, url));
    });
    container.hidden = !container.children.length;
  };
  const render = () => {
    const t = translations[language];
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.title = `${data.name || "Shanshan Jiang"} · ${t.title}`;
    document.querySelectorAll("[data-i18n]").forEach(node => {
      const value = t[node.dataset.i18n];
      if (typeof value === "string") {
        node.replaceChildren();
        value.split("\n").forEach((line, index) => {
          if (index) node.append(document.createElement("br"));
          node.append(document.createTextNode(line));
        });
      }
    });
    document.querySelectorAll("[data-name]").forEach(node => { node.textContent = data.name || "Shanshan Jiang"; });
    document.querySelector("[data-role]").textContent = localize(data.role);
    document.querySelector("[data-intro]").textContent = localize(data.intro);
    document.querySelector("meta[name='description']").content = localize(data.intro);
    const affiliation = document.querySelector("[data-affiliation]");
    affiliation.textContent = localize(data.affiliation);
    affiliation.hidden = !affiliation.textContent;
    document.querySelector(".brand").setAttribute("aria-label", `${data.name || "Shanshan Jiang"} ${language === "zh" ? "主页" : "home"}`);
    document.querySelector("[data-nav-label]").setAttribute("aria-label", t.navLabel);
    document.getElementById("lattice-title").textContent = t.svgTitle;
    document.getElementById("lattice-description").textContent = t.svgDescription;
    const githubUrl = safeUrl(data.githubUrl);
    document.querySelectorAll("[data-github]").forEach(node => { node.hidden = !githubUrl; if (githubUrl) node.href = githubUrl; });
    document.querySelectorAll("[data-username]").forEach(node => { node.textContent = data.githubUsername ? `@${data.githubUsername}` : ""; });
    const email = typeof data.email === "string" ? data.email.trim() : "";
    const emailLink = document.getElementById("email-link");
    emailLink.hidden = !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email);
    if (!emailLink.hidden) { emailLink.textContent = email; emailLink.href = `mailto:${encodeURIComponent(email).replace(/%40/g, "@")}`; }
    renderProfileLinks();
    renderEntries("publications-list", items(data.publications), "publication", "publicationsEmpty");
    renderEntries("projects-list", items(data.projects), "project", "projectsEmpty");
    const notes = items(data.notes);
    document.getElementById("notes-block").hidden = !notes.length;
    renderEntries("notes-list", notes, "note");
    const toggle = document.getElementById("language-toggle");
    const toggleLabel = language === "zh" ? "Switch to English" : "切换为中文";
    toggle.setAttribute("aria-label", toggleLabel);
    toggle.title = toggleLabel;
    toggle.firstElementChild.textContent = language === "zh" ? "中 / EN" : "EN / 中";
    document.getElementById("current-year").textContent = new Date().getFullYear();
  };
  document.getElementById("language-toggle").addEventListener("click", () => {
    language = language === "zh" ? "en" : "zh";
    try { localStorage.setItem("academic-site-language", language); } catch (_) { /* The current page still switches. */ }
    render();
  });
  render();
})();

/**
 * AI PM 个人站 — 主脚本
 */
(function () {
  "use strict";

  var STORAGE_KEY = "ai_pm_site_v1";

  var WORK_CATEGORIES = [
    { key: "ai-news", title: "AI 资讯", description: "跟踪大模型、Agent、竞品与行业动态，保持前沿认知和市场敏感度。" },
    { key: "ai-tech-stack", title: "AI 技术栈", description: "掌握大模型、RAG、向量库等核心技术，理解能力边界与落地可行性。" },
    { key: "product-methodology", title: "产品方法论", description: "建立需求分析、产品设计、效果评估与迭代的完整 AI 产品思维，提高个人产品思维能力。" },
    { key: "industry-business", title: "行业与商业能力", description: "深耕行业业务规则与痛点，提升方案呈现、商务沟通与价值转化能力。" },
    { key: "project-results", title: "项目成果", description: "沉淀行业方案、AI 赋能实践、SOP 与技能总结，形成可复用、可展示的实战产出。" }
  ];
  var LEARN_MODULES = [
    { key: "spoken-expression", title: "口语表达" },
    { key: "finance-expert", title: "理财达人" },
    { key: "account-operations", title: "账号经营（线上）" },
    { key: "creative-exploration", title: "文创探索" }
  ];

  var LIFE_LANES = [
    { key: "energy-station", title: "能量站", description: "e人能量场，碎片化持续为工作与成长充电续航。" },
    { key: "reading", title: "阅读", description: "记录书单、读书笔记与思考沉淀，在阅读中拓展认知边界，丰富精神世界。" },
    { key: "wellness", title: "养生局", description: "存储饮食、护眼与身心调理小知识，保持长期健康的内部状态。" },
    { key: "fitness", title: "健身局", description: "存储力量训练、体态改善与运动计划的相关文章或视频，坚持自律提升外部状态。" },
    { key: "badminton", title: "羽毛球球局", description: "记录打球心得、技巧复盘与运动快乐，保持活力与热爱。" }
  ];

  var DEFAULT_DATA = {
    work: [
      { id: "work-demo-1", category: "project-results", title: "占位项目标题：企业知识库 POC 方案", date: "2026-04-01", tags: ["POC", "RAG"], summary: "占位摘要：项目目标、范围、关键假设。", detail: "占位详情正文。" },
      { id: "work-demo-2", category: "product-methodology", title: "占位思考标题：从问题到 PRD 的结构化路径", date: "2026-03-18", tags: ["方法论", "需求"], summary: "占位摘要：方法论沉淀。", detail: "占位详情正文。" },
      { id: "work-demo-3", category: "ai-news", title: "占位追踪：大模型与 Agent 行业周报", date: "2026-04-12", tags: ["资讯", "竞品"], summary: "占位摘要：行业动态与机会。", detail: "占位详情正文。" }
    ],
    learn: [
      { id: "learn-demo-1", lane: "spoken-expression", date: "2026-04-10", category: "口语表达", tags: ["表达"], source: "占位来源", title: "占位标题：表达训练记录", blocks: [{ type: "text", content: "占位内容块。" }] },
      { id: "learn-demo-2", lane: "finance-expert", date: "2026-03-22", category: "理财达人", tags: ["理财"], source: "占位来源", title: "占位标题：资产配置速记", blocks: [{ type: "text", content: "占位内容块。" }] }
    ],
    life: [
      { id: "life-demo-1", lane: "reading", category: "阅读", title: "占位书单笔记", date: "2026-04-05", excerpt: "占位摘录。" },
      { id: "life-demo-2", lane: "fitness", category: "健身局", title: "占位训练记录", date: "2026-04-02", excerpt: "占位训练心得。" },
      { id: "life-demo-3", lane: "wellness", category: "养生局", title: "占位养生心得", date: "2026-03-30", excerpt: "占位调理笔记。" },
      { id: "life-demo-4", lane: "energy-station", category: "能量站", title: "占位能量时刻", date: "2026-04-12", excerpt: "占位能量记录。" },
      { id: "life-demo-5", lane: "badminton", category: "羽毛球球局", title: "占位球局复盘", date: "2026-04-01", excerpt: "占位技巧复盘。" }
    ]
  };

  function escapeHtml(str) { return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function parseTags(input) { return (input || "").split(/[,，、]/).map(function (s) { return s.trim(); }).filter(Boolean); }
  function uid(prefix) { return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7); }
  function loadStoredData() { try { var raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
  function saveStoredData(data) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {} }
  function mergeById(baseList, extraList) { var m = {}; (baseList || []).forEach(function (i) { m[i.id] = i; }); (extraList || []).forEach(function (i) { m[i.id] = i; }); return Object.keys(m).map(function (k) { return m[k]; }); }
  function getAppData() { var s = loadStoredData() || {}; return { work: mergeById(DEFAULT_DATA.work, s.work), learn: mergeById(DEFAULT_DATA.learn, s.learn), life: mergeById(DEFAULT_DATA.life, s.life) }; }
  function appendToStored(moduleKey, item) { var s = loadStoredData() || {}; if (!s[moduleKey]) s[moduleKey] = []; s[moduleKey].push(item); saveStoredData(s); }

  var navToggle = document.getElementById("navToggle");
  var siteHeader = document.querySelector(".site-header");
  var navButtons = document.querySelectorAll(".main-nav__link[data-module]");
  var panels = { work: document.getElementById("module-work"), learn: document.getElementById("module-learn"), life: document.getElementById("module-life") };

  var workPages = Array.prototype.slice.call(document.querySelectorAll("[data-work-page]"));
  var workCategoryNav = document.getElementById("workCategoryNav");
  var workListsByCategory = {
    "ai-news": document.getElementById("workList-ai-news"),
    "ai-tech-stack": document.getElementById("workList-ai-tech-stack"),
    "product-methodology": document.getElementById("workList-product-methodology"),
    "industry-business": document.getElementById("workList-industry-business"),
    "project-results": document.getElementById("workList-project-results")
  };

  var learnCategoryNav = document.getElementById("learnCategoryNav");
  var learnPages = Array.prototype.slice.call(document.querySelectorAll("[data-learn-page]"));
  var learnListsByLane = {
    "spoken-expression": document.getElementById("learnList-spoken-expression"),
    "finance-expert": document.getElementById("learnList-finance-expert"),
    "account-operations": document.getElementById("learnList-account-operations"),
    "creative-exploration": document.getElementById("learnList-creative-exploration")
  };

  var lifePages = Array.prototype.slice.call(document.querySelectorAll("[data-life-page]"));
  var lifeCategoryNav = document.getElementById("lifeCategoryNav");
  var lifeListsByLane = {
    "energy-station": document.getElementById("lifeList-energy-station"),
    "reading": document.getElementById("lifeList-reading"),
    "wellness": document.getElementById("lifeList-wellness"),
    "fitness": document.getElementById("lifeList-fitness"),
    "badminton": document.getElementById("lifeList-badminton")
  };

  var detailModal = document.getElementById("detailModal");
  var detailEyebrow = document.getElementById("detailModalEyebrow");
  var detailTitle = document.getElementById("detailModalTitle");
  var detailBody = document.getElementById("detailModalBody");

  var addModal = document.getElementById("addModal");
  var addForm = document.getElementById("addForm");
  var addFormFields = document.getElementById("addFormFields");
  var addTargetModule = document.getElementById("addTargetModule");

  var currentWorkCategory = WORK_CATEGORIES[0].key;
  var currentLearnLane = LEARN_MODULES[0].key;
  var currentLifeLane = LIFE_LANES[0].key;
  function getLearnMeta(k) { return LEARN_MODULES.find(function (i) { return i.key === k; }) || LEARN_MODULES[0]; }

  function getWorkMeta(k) { return WORK_CATEGORIES.find(function (i) { return i.key === k; }) || WORK_CATEGORIES[0]; }
  function getLifeMeta(k) { return LIFE_LANES.find(function (i) { return i.key === k; }) || LIFE_LANES[0]; }

  function renderWorkCategoryNav() {
    if (!workCategoryNav) return;
    workCategoryNav.innerHTML = "";
    WORK_CATEGORIES.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "work-category-btn" + (item.key === currentWorkCategory ? " is-active" : "");
      btn.setAttribute("data-work-category", item.key);
      btn.innerHTML = '<span class="work-category-btn__title">' + escapeHtml(item.title) + "</span>";
      workCategoryNav.appendChild(btn);
    });
  }

  function setWorkPage(key) {
    currentWorkCategory = key;
    renderWorkCategoryNav();
    workPages.forEach(function (p) { p.classList.toggle("is-hidden", p.getAttribute("data-work-page") !== key); });
  }

  function renderWorkToList(listEl, items, key) {
    if (!listEl) return;
    var meta = getWorkMeta(key);
    listEl.innerHTML = "";
    items.forEach(function (item) {
      var tags = (item.tags || []).map(function (t) { return '<span class="tag">' + escapeHtml(t) + "</span>"; }).join("");
      var li = document.createElement("li");
      li.className = "card card--work";
      li.innerHTML = '<p class="card__meta">' + escapeHtml(item.date || "") + '</p><span class="card__category">' + escapeHtml(meta.title) + '</span>' + (tags ? '<div class="card__tags">' + tags + '</div>' : '') + '<h3 class="card__title">' + escapeHtml(item.title || "") + '</h3><p class="card__summary">' + escapeHtml(item.summary || "") + '</p><button type="button" class="card__link js-detail-work" data-id="' + escapeHtml(item.id) + '">详情入口 · 占位</button>';
      listEl.appendChild(li);
    });
    if (!items.length) {
      var empty = document.createElement("li");
      empty.className = "card card--work";
      empty.innerHTML = '<p class="card__meta">暂无内容</p><h3 class="card__title">' + escapeHtml(meta.title + ' 模块待补充') + '</h3><p class="card__summary">这里预留为可扩展内容区。</p>';
      listEl.appendChild(empty);
    }
  }

  function renderWorkAll(items) {
    var g = { "ai-news": [], "ai-tech-stack": [], "product-methodology": [], "industry-business": [], "project-results": [] };
    (items || []).forEach(function (i) { var k = i.category || WORK_CATEGORIES[0].key; if (!g[k]) g[k] = []; g[k].push(i); });
    Object.keys(workListsByCategory).forEach(function (k) { renderWorkToList(workListsByCategory[k], g[k] || [], k); });
  }

  function renderLearnCategoryNav() {
    if (!learnCategoryNav) return;
    learnCategoryNav.innerHTML = "";
    LEARN_MODULES.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "work-category-btn" + (item.key === currentLearnLane ? " is-active" : "");
      btn.setAttribute("data-learn-lane", item.key);
      btn.innerHTML = '<span class="work-category-btn__title">' + escapeHtml(item.title) + "</span>";
      learnCategoryNav.appendChild(btn);
    });
  }

  function setLearnPage(key) {
    currentLearnLane = key;
    renderLearnCategoryNav();
    learnPages.forEach(function (p) { p.classList.toggle("is-hidden", p.getAttribute("data-learn-page") !== key); });
  }

  function renderLearnToList(listEl, items, key) {
    if (!listEl) return;
    var meta = getLearnMeta(key);
    listEl.innerHTML = "";
    items.forEach(function (item) {
      var tags = (item.tags || []).map(function (t) { return '<span class="tag">' + escapeHtml(t) + "</span>"; }).join("");
      var preview = (item.blocks || []).map(function (b) { return b.content || ""; }).join(" ").slice(0, 120);
      var li = document.createElement("li");
      li.className = "card card--work";
      li.innerHTML = '<p class="card__meta">' + escapeHtml(item.date || "") + (item.source ? " · " + escapeHtml(item.source) : "") + '</p><span class="card__category">' + escapeHtml(item.category || meta.title) + '</span>' + (tags ? '<div class="card__tags">' + tags + '</div>' : '') + '<h3 class="card__title">' + escapeHtml(item.title || "") + '</h3><p class="card__summary">' + escapeHtml(preview || "占位内容摘要。") + '</p><button type="button" class="card__link js-detail-learn" data-id="' + escapeHtml(item.id) + '">详情入口 · 占位</button>';
      listEl.appendChild(li);
    });
    if (!items.length) {
      var empty = document.createElement("li");
      empty.className = "card card--work";
      empty.innerHTML = '<p class="card__meta">暂无内容</p><h3 class="card__title">' + escapeHtml(meta.title + " 模块待补充") + '</h3><p class="card__summary">这里预留为可扩展内容区。</p>';
      listEl.appendChild(empty);
    }
  }

  function renderLearnAll(items) {
    var g = { "spoken-expression": [], "finance-expert": [], "account-operations": [], "creative-exploration": [] };
    (items || []).forEach(function (i) { var k = i.lane || LEARN_MODULES[0].key; if (!g[k]) g[k] = []; g[k].push(i); });
    Object.keys(learnListsByLane).forEach(function (k) { renderLearnToList(learnListsByLane[k], g[k] || [], k); });
  }

  function renderLifeCategoryNav() {
    if (!lifeCategoryNav) return;
    lifeCategoryNav.innerHTML = "";
    LIFE_LANES.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "work-category-btn" + (item.key === currentLifeLane ? " is-active" : "");
      btn.setAttribute("data-life-lane", item.key);
      btn.innerHTML = '<span class="work-category-btn__title">' + escapeHtml(item.title) + "</span>";
      lifeCategoryNav.appendChild(btn);
    });
  }

  function setLifePage(key) {
    currentLifeLane = key;
    renderLifeCategoryNav();
    lifePages.forEach(function (p) { p.classList.toggle("is-hidden", p.getAttribute("data-life-page") !== key); });
  }

  function renderLifeToList(listEl, items, key) {
    if (!listEl) return;
    var meta = getLifeMeta(key);
    listEl.innerHTML = "";
    items.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "card card--life";
      li.innerHTML = '<span class="life-category">' + escapeHtml(item.category || meta.title) + '</span><p class="card__meta">' + escapeHtml(item.date || "") + '</p><h3 class="card__title">' + escapeHtml(item.title || "") + '</h3><p class="card__summary">' + escapeHtml(item.excerpt || "") + '</p>';
      listEl.appendChild(li);
    });
    if (!items.length) {
      var empty = document.createElement("li");
      empty.className = "card card--life";
      empty.innerHTML = '<p class="card__meta">暂无内容</p><h3 class="card__title">' + escapeHtml(meta.title + ' 栏目待补充') + '</h3><p class="card__summary">这里预留为可扩展内容区。</p>';
      listEl.appendChild(empty);
    }
  }

  function renderLifeAll(items) {
    var g = { "energy-station": [], "reading": [], "wellness": [], "fitness": [], "badminton": [] };
    (items || []).forEach(function (i) { var k = i.lane || "energy-station"; if (!g[k]) g[k] = []; g[k].push(i); });
    Object.keys(lifeListsByLane).forEach(function (k) { renderLifeToList(lifeListsByLane[k], g[k] || [], k); });
  }

  function refreshAll() {
    var data = getAppData();
    renderWorkAll(data.work);
    renderLearnAll(data.learn);
    renderLifeAll(data.life);
  }

  function setModule(name) {
    Object.keys(panels).forEach(function (k) { panels[k].classList.toggle("is-hidden", k !== name); });
    navButtons.forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-module") === name); });
    if (siteHeader && siteHeader.classList.contains("is-nav-open")) { siteHeader.classList.remove("is-nav-open"); if (navToggle) navToggle.setAttribute("aria-expanded", "false"); }
    if (panels[name]) panels[name].scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function openDetailModal(title, eyebrow, htmlBody) {
    detailTitle.textContent = title;
    detailEyebrow.textContent = eyebrow || "";
    detailBody.innerHTML = htmlBody;
    detailModal.classList.add("is-open");
    detailModal.setAttribute("aria-hidden", "false");
  }
  function closeDetailModal() { detailModal.classList.remove("is-open"); detailModal.setAttribute("aria-hidden", "true"); detailBody.innerHTML = ""; }

  function openWorkDetail(id) {
    var item = getAppData().work.find(function (w) { return w.id === id; });
    if (!item) return;
    var eyebrow = (item.date || "") + ((item.tags || []).length ? " · " + item.tags.join(" · ") : "");
    openDetailModal(item.title, eyebrow, "<p>" + escapeHtml(item.summary || "") + "</p><p>" + escapeHtml(item.detail || "占位：暂无详情正文。") + "</p>");
  }

  function openLearnDetail(id) {
    var item = getAppData().learn.find(function (l) { return l.id === id; });
    if (!item) return;
    var eyebrow = [item.date, item.category, item.source].filter(Boolean).join(" · ");
    var blocks = (item.blocks || []).map(function (b) { return "<p>" + escapeHtml(b.content || "") + "</p>"; }).join("");
    openDetailModal(item.title, eyebrow, blocks || "<p>占位：暂无内容块。</p>");
  }

  function buildAddFormFields(moduleName) {
    addFormFields.innerHTML = "";
    if (moduleName === "work") {
      var workOptions = WORK_CATEGORIES.map(function (i) { var s = i.key === currentWorkCategory ? ' selected="selected"' : ""; return '<option value="' + escapeHtml(i.key) + '"' + s + '>' + escapeHtml(i.title) + '</option>'; }).join("");
      addFormFields.innerHTML = '<div class="form-row"><label for="f_w_category">所属模块</label><select id="f_w_category" name="category">' + workOptions + '</select></div><div class="form-row"><label for="f_w_title">标题</label><input id="f_w_title" name="title" required /></div><div class="form-row"><label for="f_w_date">日期</label><input id="f_w_date" name="date" type="date" required /></div><div class="form-row"><label for="f_w_tags">标签（逗号分隔）</label><input id="f_w_tags" name="tags" /></div><div class="form-row"><label for="f_w_summary">摘要</label><textarea id="f_w_summary" name="summary"></textarea></div><div class="form-row"><label for="f_w_detail">详情正文</label><textarea id="f_w_detail" name="detail"></textarea></div>';
    } else if (moduleName === "learn") {
      var learnOptions = LEARN_MODULES.map(function (i) { var s = i.key === currentLearnLane ? ' selected="selected"' : ""; return '<option value="' + escapeHtml(i.key) + '"' + s + '>' + escapeHtml(i.title) + '</option>'; }).join("");
      addFormFields.innerHTML = '<div class="form-row"><label for="f_l_lane">所属模块</label><select id="f_l_lane" name="lane">' + learnOptions + '</select></div><div class="form-row"><label for="f_l_date">日期</label><input id="f_l_date" name="date" type="date" required /></div><div class="form-row"><label for="f_l_source">来源</label><input id="f_l_source" name="source" /></div><div class="form-row"><label for="f_l_title">标题</label><input id="f_l_title" name="title" required /></div><div class="form-row"><label for="f_l_tags">标签（逗号分隔）</label><input id="f_l_tags" name="tags" /></div><div class="form-row"><label for="f_l_block1">内容块 1</label><textarea id="f_l_block1" name="block1"></textarea></div><div class="form-row"><label for="f_l_block2">内容块 2（可选）</label><textarea id="f_l_block2" name="block2"></textarea></div>';
    } else {
      var lifeOptions = LIFE_LANES.map(function (i) { var s = i.key === currentLifeLane ? ' selected="selected"' : ""; return '<option value="' + escapeHtml(i.key) + '"' + s + '>' + escapeHtml(i.title) + '</option>'; }).join("");
      addFormFields.innerHTML = '<div class="form-row"><label for="f_li_lane">所属栏目</label><select id="f_li_lane" name="lane">' + lifeOptions + '</select></div><div class="form-row"><label for="f_li_title">标题</label><input id="f_li_title" name="title" required /></div><div class="form-row"><label for="f_li_date">日期</label><input id="f_li_date" name="date" type="date" required /></div><div class="form-row"><label for="f_li_excerpt">摘录 / 心得</label><textarea id="f_li_excerpt" name="excerpt"></textarea></div>';
    }
  }

  function openAddModal(moduleName) { addTargetModule.value = moduleName; buildAddFormFields(moduleName); addModal.classList.add("is-open"); addModal.setAttribute("aria-hidden", "false"); document.getElementById("addModalTitle").textContent = moduleName === "work" ? "添加 Work 条目" : moduleName === "learn" ? "添加 Learn 条目" : "添加 Life 条目"; }
  function closeAddModal() { addModal.classList.remove("is-open"); addModal.setAttribute("aria-hidden", "true"); addForm.reset(); }

  function handleAddSubmit(ev) {
    ev.preventDefault();
    var mod = addTargetModule.value;
    var fd = new FormData(addForm);
    if (mod === "work") {
      var wItem = { id: uid("work"), category: String(fd.get("category") || currentWorkCategory).trim(), title: String(fd.get("title") || "").trim(), date: String(fd.get("date") || "").trim(), tags: parseTags(String(fd.get("tags") || "")), summary: String(fd.get("summary") || "").trim(), detail: String(fd.get("detail") || "").trim() };
      if (!wItem.title) return;
      appendToStored("work", wItem);
      currentWorkCategory = wItem.category;
    } else if (mod === "learn") {
      var b1 = String(fd.get("block1") || "").trim();
      var b2 = String(fd.get("block2") || "").trim();
      var blocks = []; if (b1) blocks.push({ type: "text", content: b1 }); if (b2) blocks.push({ type: "text", content: b2 });
      var lane = String(fd.get("lane") || currentLearnLane).trim();
      var metaLearn = getLearnMeta(lane);
      var lItem = { id: uid("learn"), lane: lane, date: String(fd.get("date") || "").trim(), category: metaLearn.title, source: String(fd.get("source") || "").trim(), title: String(fd.get("title") || "").trim(), tags: parseTags(String(fd.get("tags") || "")), blocks: blocks.length ? blocks : [{ type: "text", content: "占位：请补充内容块。" }] };
      if (!lItem.title) return;
      appendToStored("learn", lItem);
      currentLearnLane = lane;
    } else {
      var lane = String(fd.get("lane") || currentLifeLane).trim();
      var meta = getLifeMeta(lane);
      var liItem = { id: uid("life"), lane: lane, category: meta.title, title: String(fd.get("title") || "").trim(), date: String(fd.get("date") || "").trim(), excerpt: String(fd.get("excerpt") || "").trim() };
      if (!liItem.title) return;
      appendToStored("life", liItem);
      currentLifeLane = lane;
    }
    closeAddModal();
    refreshAll();
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    var workTarget = t && t.closest ? t.closest("[data-work-category]") : null;
    var learnTarget = t && t.closest ? t.closest("[data-learn-lane]") : null;
    var lifeTarget = t && t.closest ? t.closest("[data-life-lane]") : null;

    if (t.classList && t.classList.contains("js-detail-work")) openWorkDetail(t.getAttribute("data-id"));
    if (t.classList && t.classList.contains("js-detail-learn")) openLearnDetail(t.getAttribute("data-id"));
    if (t.classList && t.classList.contains("js-close-modal")) closeDetailModal();
    if (t.classList && t.classList.contains("js-close-add")) closeAddModal();
    if (t.classList && t.classList.contains("js-open-add")) { var target = t.getAttribute("data-add-target"); if (target) openAddModal(target); }
    if (workTarget) { var wk = workTarget.getAttribute("data-work-category"); if (wk) setWorkPage(wk); }
    if (learnTarget) { var ln = learnTarget.getAttribute("data-learn-lane"); if (ln) setLearnPage(ln); }
    if (lifeTarget) { var lk = lifeTarget.getAttribute("data-life-lane"); if (lk) setLifePage(lk); }
  });

  navButtons.forEach(function (btn) { btn.addEventListener("click", function () { var name = btn.getAttribute("data-module"); if (name) setModule(name); }); });
  if (navToggle && siteHeader) navToggle.addEventListener("click", function () { var open = !siteHeader.classList.contains("is-nav-open"); siteHeader.classList.toggle("is-nav-open", open); navToggle.setAttribute("aria-expanded", open ? "true" : "false"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeDetailModal(); closeAddModal(); } });
  if (addForm) addForm.addEventListener("submit", handleAddSubmit);

  renderWorkCategoryNav();
  renderLearnCategoryNav();
  renderLifeCategoryNav();
  refreshAll();
  setWorkPage(WORK_CATEGORIES[0].key);
  setLearnPage(LEARN_MODULES[0].key);
  setLifePage(LIFE_LANES[0].key);
  setModule("work");
})();

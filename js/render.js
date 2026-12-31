/* This file use "Auto-Minify" in "Visual Studio Code" to create it's compressed version on save */

WF.render = (function () {
  const savedUiState = WF.uiState.load();
  const all  = "all";
  const todo = "todo";

  const ITEM_BADGES = Object.freeze([
    Object.freeze({ key: "vaulted",     text: "V", excludedBy: "F", tooltip: (item) => `Vaulted since ${item.vaulted.toLocaleString()}`, }),
    Object.freeze({ key: "masteryXp",   text: "X",                  tooltip: (item) => `${formatNumber(item.masteryXp)} Mastery XP` }),
    Object.freeze({ key: "hidden",      text: "H", excludedBy: "F", tooltip: ()     => "Hidden until owned or discovered" }),
    Object.freeze({ key: "brokenCodex", text: "B",                  tooltip: ()     => "This item is not obtainable through normal gameplay", }),
    Object.freeze({ key: "founder",     text: "F",                  tooltip: ()     => "Founder exclusive item" }),
    Object.freeze({ key: "conclave",    text: "C",                  tooltip: ()     => "Conclave item (PVP)" }),
    Object.freeze({ key: "trial",       text: "T",                  tooltip: ()     => "Trial item (retired gamemode)" }),
    Object.freeze({ key: "skull",       text: "S",                  tooltip: ()     => "Skull item (old event)" }),
    Object.freeze({ key: "oldArcane",   text: "A",                  tooltip: ()     => "Arcane helmet item (old arcane system)" }),
  ]);

  const COLLATOR = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
  const NUMBER_FORMAT = new Intl.NumberFormat();
  const formatNumber = (value) => NUMBER_FORMAT.format(Number(value) || 0);

  const SEARCH_DEBOUNCE_MS = 200;
  const SIDEBAR_SEARCH_MAX_LENGTH = 64;
  const SIDEBAR_SEARCH_MAX_RESULTS = 15;
  const SIDEBAR_SEARCH_MIN_LENGTH = 3;
  const SIDEBAR_SEARCH_DROPDOWN_MIN_WIDTH = 320;

  const UNDO_TOOLTIP_MAX_NAMES = 3;
  const isTouchOnly = () => window.matchMedia("(hover: none)").matches;

  let activeCategory = savedUiState.activeCategory || null;
  let activeType = savedUiState.activeType || all;
  let activeFilter = savedUiState.activeFilter || {};
  let hideChecked = false;
  let searchQuery = "";
  let lastRenderedPool = [];
  let searchDebounceTimer = null;
  let sidebarSearchQuery = "";
  let sidebarSearchDebounceTimer = null;
  let sidebarSearchResultsEl = null;
  let sidebarSearchMountEl = null;

  const lowerCache = new Map();
  function lower(str) {
    if (str == null) return "";
    let cached = lowerCache.get(str);
    if (cached === undefined) {
      cached = str.toLowerCase();
      lowerCache.set(str, cached);
    }
    return cached;
  }

  function categoryLabel(category) {
    return (WF.CATEGORY[category] && WF.CATEGORY[category].label) || category;
  }

  let dataIndex = null;

  function getDataIndex(filterOptions = getDataFilterOptions()) {
    if (dataIndex && isSameFilter(dataIndex.filterOptions, filterOptions)) return dataIndex;

    const excludedFlags = getExcludedFlags(filterOptions);
    const dataset = Array.isArray(WF?.data) ? WF.data : [];

    const byCategory = new Map();
    for (let i = 0; i < dataset.length; i++) {
      const item = dataset[i];
      if (!item || typeof item !== "object") continue;
      // Skip items carrying any disabled rule flag before bucketing by category.
      if (excludedFlags.some((flag) => Boolean(item[flag]))) continue;

      const key = lower(item.category);
      let bucket = byCategory.get(key);
      if (bucket === undefined) {
        bucket = [];
        byCategory.set(key, bucket);
      }
      bucket.push(item);
    }

    dataIndex = { filterOptions: Object.freeze({ ...filterOptions }), byCategory };
    return dataIndex;
  }

  function itemsOfCategory(category, filterOptions = getDataFilterOptions()) {
    return getDataIndex(filterOptions).byCategory.get(lower(category)) || [];
  }

  function availableCategories(filterOptions = getDataFilterOptions()) {
    const { byCategory } = getDataIndex(filterOptions);
    const categories = WF?.CATEGORY && typeof WF.CATEGORY === "object" ? Object.keys(WF.CATEGORY) : [];
    return categories.filter((category) => byCategory.has(lower(category)));
  }

  function getDataFilterRulesMap() {
    const rules = WF?.DATA_FILTER_RULES;
    if (!rules || typeof rules !== "object") return [];
    return Array.isArray(rules) ? rules : Object.entries(rules).map(([name, rule]) => ({ ...rule, name }));
  }

  function getDataFilterOptions() {
    const options = WF?.options?.load?.() || {};
    const filterOptions = {};

    for (const rule of getDataFilterRulesMap()) {
      const key = rule?.name ?? rule?.optionKey;
      if (typeof key !== "string" || key.length === 0) continue;
      filterOptions[key] = Boolean(options[key]);
    }
    return Object.freeze(filterOptions);
  }

  // Returns the item flags that must be excluded for the given filter options
  function getExcludedFlags(filterOptions = getDataFilterOptions()) {
    const excluded = [];
    for (const rule of getDataFilterRulesMap()) {
      const key = rule?.name ?? rule?.optionKey;
      const flag = rule?.itemFlag;
      if (typeof key !== "string" || typeof flag !== "string" || flag.length === 0) continue;
      if (!filterOptions[key]) excluded.push(flag);
    }
    return excluded;
  }

  function isSameFilter(a, b) {
    if (!a || typeof a !== "object" || !b || typeof b !== "object") return false;

    const rules = getDataFilterRulesMap();
    return rules.every((rule) => {
      const key = rule?.name ?? rule?.optionKey;
      if (typeof key !== "string" || key.length === 0) return true;
      return Boolean(a[key]) === Boolean(b[key]);
    });
  }

  function matchesFilterValue(itemValue, targetValue) {
    targetValue = lower(targetValue);

    if (targetValue === todo) {
      if (Array.isArray(itemValue)) return itemValue.length === 0 || itemValue.every((value) => value == null);
      return itemValue == null || lower(itemValue) === "null";
    }

    if (Array.isArray(itemValue)) return itemValue.some((value) => lower(value) === targetValue);
    if (itemValue === null || itemValue === undefined) return false;

    return lower(itemValue) === targetValue;
  }

  function computePercent(items, progress) {
    const total = items.length;
    if (total === 0) return 0;
    let owned = 0;
    for (let i = 0; i < total; i++) {
      if (progress[items[i].item_name]) owned++;
    }
    if (owned === total) return 100;
    return Math.floor((owned / total) * 100);
  }

  let cache = { category: null, filterOptions: null, typeBase: [], filters: [] };

  function getTypeBaseAndFilters(filterOptions = getDataFilterOptions()) {
    if (cache.category === activeCategory && isSameFilter(cache.filterOptions, filterOptions)) return cache;

    cache = {
      category: activeCategory,
      filterOptions: Object.freeze({ ...filterOptions }),
      typeBase: itemsOfCategory(activeCategory, filterOptions),
      filters: WF?.FILTERS?.[activeCategory] || [],
    };
    return cache;
  }

  function buildSidebarItem(container, category, progress, filterOptions) {
    const typeItems = itemsOfCategory(category, filterOptions);
    const percent = computePercent(typeItems, progress);

    const btn = document.createElement("button");
    btn.className = "nav-item" + (category === activeCategory ? " active" : "");
    btn.dataset.category = category;
    btn.textContent = `${categoryLabel(category)} (${percent}%)`;
    btn.addEventListener("click", () => {
      activeCategory = category;
      activeType = all;
      activeFilter = {};
      searchQuery = "";
      renderAll();
      closeSidebarOnMobile();
    });
    container.appendChild(btn);
  }

  function closeSidebarOnMobile() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    if (!sidebar || !overlay) return;
    if (window.matchMedia("(max-width: 900px)").matches) {
      sidebar.classList.remove("open");
      overlay.classList.remove("visible");
    }
  }

  function getSidebarSearchResultsEl() {
    if (!sidebarSearchResultsEl) {
      sidebarSearchResultsEl = document.createElement("div");
      sidebarSearchResultsEl.className = "sidebar-search-results";
      document.body.appendChild(sidebarSearchResultsEl);
    }
    return sidebarSearchResultsEl;
  }

  function positionSidebarSearchResults(wrapEl) {
    const resultsEl = getSidebarSearchResultsEl();
    const rect = wrapEl.getBoundingClientRect();
    const width = Math.max(rect.width, SIDEBAR_SEARCH_DROPDOWN_MIN_WIDTH);

    resultsEl.style.top = `${rect.bottom + 4}px`;
    resultsEl.style.width = `${width}px`;
  }

  function hideSidebarSearchResults() {
    if (sidebarSearchResultsEl) sidebarSearchResultsEl.classList.remove("visible");
  }

  function showSidebarSearchResults(wrapEl, filterOptions) {
    const resultsEl = getSidebarSearchResultsEl();
    renderSidebarSearchResults(resultsEl, filterOptions);

    if (sidebarSearchQuery.length < SIDEBAR_SEARCH_MIN_LENGTH) {
      resultsEl.classList.remove("visible");
      return;
    }

    positionSidebarSearchResults(wrapEl);
    resultsEl.classList.add("visible");
  }

  function renderSidebarSearchResults(resultsEl, filterOptions) {
    resultsEl.textContent = "";
    const progress = WF.storage.load();

    const query = sidebarSearchQuery.toLowerCase();
    if (query.length < SIDEBAR_SEARCH_MIN_LENGTH) return;

    const excludedFlags = getExcludedFlags(filterOptions);
    const allMatches = WF.data.filter((item) =>
      !excludedFlags.some((flag) => item[flag]) &&
      item.display_name.en.toLowerCase().includes(query));
    const matches = allMatches.slice(0, SIDEBAR_SEARCH_MAX_RESULTS);

    if (matches.length === 0) {
      const empty = document.createElement("div");
      empty.className = "sidebar-search-empty";
      empty.appendChild(document.createTextNode("No results ("));
      const issueLink = document.createElement("a");
      issueLink.href = `${WF.PROJECT_REDDIT}`;
      issueLink.textContent = "item missing ?";
      issueLink.target = "_blank";
      issueLink.rel = "noopener noreferrer";
      issueLink.addEventListener("mousedown", (event) => event.preventDefault());
      empty.append(issueLink, document.createTextNode(")"));
      resultsEl.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    matches.forEach((item) => {
      const owned = !!progress[item.item_name];

      const resultBtn = document.createElement("button");
      resultBtn.type = "button";
      resultBtn.className = "sidebar-search-result" + (owned ? " owned" : "");

      const categoryEl = document.createElement("span");
      categoryEl.className = "sidebar-search-result-category";
      categoryEl.textContent = categoryLabel(item.category);

      const nameEl = document.createElement("span");
      nameEl.className = "sidebar-search-result-name";
      nameEl.textContent = item.display_name.en;

      resultBtn.append(categoryEl, nameEl);

      resultBtn.addEventListener("mousedown", (event) => event.preventDefault());

      resultBtn.addEventListener("click", () => {
        activeCategory = item.category;
        activeType = all;
        activeFilter = {};
        searchQuery = item.display_name.en;
        sidebarSearchQuery = "";

        hideSidebarSearchResults();
        renderAll();
        closeSidebarOnMobile();
      });

      fragment.appendChild(resultBtn);
    });

    resultsEl.appendChild(fragment);

    const remaining = allMatches.length - matches.length;
    if (remaining > 0) {
      const moreEl = document.createElement("div");
      moreEl.className = "sidebar-search-more";
      moreEl.textContent = `+${remaining} more result${remaining > 1 ? "s" : ""} (refine your search)`;
      resultsEl.appendChild(moreEl);
    }
  }

  function buildSidebarSearch(container, filterOptions) {
    const wrap = document.createElement("div");
    wrap.classList.add("search-wrap");
    wrap.classList.add("search-wrap-padding");

    const input = document.createElement("input");
    input.type = "text";
    input.id = "sidebar-search-input";
    input.className = "search-input";
    input.placeholder = "Search all items...";
    input.maxLength = SIDEBAR_SEARCH_MAX_LENGTH;
    input.value = sidebarSearchQuery;

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "search-clear-btn";
    clearBtn.setAttribute("aria-label", "Clear search");
    clearBtn.textContent = "\u00d7";
    clearBtn.style.display = sidebarSearchQuery ? "flex" : "none";
    clearBtn.addEventListener("mousedown", (event) => event.preventDefault());

    clearBtn.addEventListener("click", () => {
      sidebarSearchQuery = "";
      input.value = "";
      clearBtn.style.display = "none";
      input.focus();
      showSidebarSearchResults(wrap, filterOptions);
    });

    input.addEventListener("focus", () => {
      showSidebarSearchResults(wrap, filterOptions);
    });

    input.addEventListener("blur", () => {
      hideSidebarSearchResults();
    });

    input.addEventListener("input", (event) => {
      sidebarSearchQuery = event.target.value;
      clearBtn.style.display = sidebarSearchQuery ? "flex" : "none";

      clearTimeout(sidebarSearchDebounceTimer);
      sidebarSearchDebounceTimer = setTimeout(() => {
        showSidebarSearchResults(wrap, filterOptions);
      }, SEARCH_DEBOUNCE_MS);
    });

    wrap.append(input, clearBtn);
    container.appendChild(wrap);
  }

  function getSidebarSearchMountEl() {
    if (!sidebarSearchMountEl) {
      const sidebar = document.getElementById("sidebar");
      if (!sidebar) return null;
      sidebarSearchMountEl = document.createElement("div");
      sidebarSearchMountEl.id = "sidebar-search-mount";
      sidebar.insertBefore(sidebarSearchMountEl, sidebar.firstChild);
    }
    return sidebarSearchMountEl;
  }

  function buildSidebar(types, progress, filterOptions) {
    const container = document.getElementById("sidebar-groups");
    if (!container) return;
    container.textContent = "";

    const searchMount = getSidebarSearchMountEl();
    if (searchMount) {
      searchMount.textContent = "";
      buildSidebarSearch(searchMount, filterOptions);
    }

    const availableSet = new Set(types);
    const categorizedTypes = new Set();
    const fragment = document.createDocumentFragment();
    const getTypeKey = (t) => t.name || t;

    WF.NAV_GROUPS.forEach((group) => {
      const groupTypes = group.types.map(getTypeKey).filter((t) => availableSet.has(t));
      const hasSubgroupTypes = (group.subgroups || []).some((sg) =>
        sg.types.map(getTypeKey).some((t) => availableSet.has(t))
      );
      if (groupTypes.length === 0 && !hasSubgroupTypes) return;

      const groupEl = document.createElement("div");
      groupEl.className = "nav-group";

      const label = document.createElement("div");
      label.className = "nav-group-label";
      label.textContent = group.label;
      groupEl.appendChild(label);

      groupTypes.forEach((category) => {
        categorizedTypes.add(category);
        buildSidebarItem(groupEl, category, progress, filterOptions);
      });

      (group.subgroups || []).forEach((subgroup) => {
        const subTypes = subgroup.types.map(getTypeKey).filter((t) => availableSet.has(t));
        if (subTypes.length === 0) return;

        const subEl = document.createElement("div");
        subEl.className = "nav-subgroup";

        const subLabel = document.createElement("div");
        subLabel.className = "nav-subgroup-label";
        subLabel.textContent = subgroup.label;
        subEl.appendChild(subLabel);

        subTypes.forEach((category) => {
          categorizedTypes.add(category);
          buildSidebarItem(subEl, category, progress, filterOptions);
        });

        groupEl.appendChild(subEl);
      });

      fragment.appendChild(groupEl);
    });

    const uncategorized = types.filter((t) => !categorizedTypes.has(t));
    if (uncategorized.length > 0) {
      const groupEl = document.createElement("div");
      groupEl.className = "nav-group";

      const label = document.createElement("div");
      label.className = "nav-group-label";
      label.textContent = "Other";
      groupEl.appendChild(label);

      uncategorized.forEach((category) => buildSidebarItem(groupEl, category, progress, filterOptions));
      fragment.appendChild(groupEl);
    }

    container.appendChild(fragment);
    scrollActiveNavItemIntoView(container);
  }

  function scrollActiveNavItemIntoView(container) {
    const activeBtn = container.querySelector(".nav-item.active");
    if (!activeBtn) return;

    const scrollParent = container.closest("#sidebar") || container;
    const parentRect = scrollParent.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();

    const isFullyVisible = btnRect.top >= parentRect.top && btnRect.bottom <= parentRect.bottom;
    if (isFullyVisible) return;

    activeBtn.scrollIntoView({ block: "start", inline: "nearest" });
  }

  function preserveFilterScroll(rebuildFn) {
    const zone = document.getElementById("wf-filters-zone");
    const scrollByField = {};
    zone.querySelectorAll(".filter-row").forEach((row) => { scrollByField[row.dataset.field] = row.scrollLeft; });
    const zoneScrollLeft = zone.scrollLeft;

    rebuildFn();

    zone.scrollLeft = zoneScrollLeft;
    zone.querySelectorAll(".filter-row").forEach((row) => {
      if (scrollByField[row.dataset.field] !== undefined) row.scrollLeft = scrollByField[row.dataset.field];
    });
  }

  function buildFilterRow(container, Options, currentValue, onSelect, progress, fieldName, existencePool) {
    if (!Options || !(container instanceof Element)) return;

    const options = Object.values(Options);
    if (options.length === 0) return;

    const row = document.createElement("div");
    row.className = "filter-row";
    row.dataset.field = fieldName;

    const values = [all, ...options, todo];
    values.forEach((value) => {
      const subset = value === all
        ? existencePool
        : existencePool.filter((item) => matchesFilterValue(item[fieldName], value));
      if (!Array.isArray(subset) || subset.length === 0) return;

      const percent = computePercent(subset, progress);

      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "filter-pill" + (value === currentValue ? " active" : "");
      pill.dataset.field = fieldName;
      pill.dataset.value = String(value);
      pill.textContent = `${value === all ? all : value} (${percent}%)`;

      pill.addEventListener("click", () => {
        try {
          onSelect(value);
        } catch (error) {
          console.error(`Failed to apply filter selection for "${fieldName}":`, error);
          return;
        }

        if (fieldName === "type") {
          preserveFilterScroll(renderAll);
          return;
        }

        // Rebuild static filter rows for dependent filters (e.g., showIf) before updating the item list.
        if (typeof renderStatic === "function") {
          const filterOptions = typeof getDataFilterOptions === "function" ? getDataFilterOptions() : undefined;
          const { typeBase, filters } = getTypeBaseAndFilters(filterOptions);
          preserveFilterScroll(() => renderStatic(progress, typeBase, filters));
        } else {
          row.querySelectorAll(".filter-pill").forEach((p) => p.classList.toggle("active", p.dataset.value === String(value)));
        }

        renderUpdate();
      });

      row.appendChild(pill);
    });

    if (row.children.length === 0) return;

    container.appendChild(row);
  }

  function buildProgressBar(container, items, progress) {
    const total = items.length;
    let owned = 0;
    for (let i = 0; i < total; i++) {
      if (progress[items[i].item_name]) owned++;
    }
    const percent = computePercent(items, progress);

    const wrap = document.createElement("div");
    wrap.className = "progress-wrap";

    const label = document.createElement("div");
    label.className = "progress-label";
    label.textContent = `${formatNumber(owned)} / ${formatNumber(total)} (${percent}%)`;

    const track = document.createElement("div");
    track.className = "progress-track";
    const fill = document.createElement("div");
    fill.className = "progress-fill";
    fill.style.width = `${percent}%`;
    track.appendChild(fill);

    wrap.append(label, track);
    container.appendChild(wrap);
  }

  function updateUIFast(currentPoolItems) {
    const progress = WF.storage.load();

    const total = currentPoolItems.length;
    let owned = 0;
    for (let i = 0; i < total; i++) {
      if (progress[currentPoolItems[i].item_name]) owned++;
    }
    const percent = computePercent(currentPoolItems, progress);

    const label = document.querySelector(".progress-label");
    const fill = document.querySelector(".progress-fill");
    if (label) label.textContent = `${formatNumber(owned)} / ${formatNumber(total)} (${percent}%)`;
    if (fill) fill.style.width = `${percent}%`;

    const { typeBase } = getTypeBaseAndFilters();

    const activeNav = document.querySelector(`.nav-item[data-category="${activeCategory}"]`);
    if (activeNav) {
      const typePercent = computePercent(typeBase, progress);
      activeNav.textContent = `${categoryLabel(activeCategory)} (${typePercent}%)`;
    }

    function getAncestorPoolFast(fieldName) {
      if (fieldName === "type") return typeBase;
      if (activeType === all) return typeBase;
      return typeBase.filter((item) => matchesFilterValue(item.type, activeType));
    }

    const pills = document.querySelectorAll(".filter-pill[data-field][data-value]");
    pills.forEach((pill) => {
      const fieldName = pill.dataset.field;
      const value = pill.dataset.value;
      const ancestorPool = getAncestorPoolFast(fieldName);
      const subset = value === all ? ancestorPool : ancestorPool.filter((item) => matchesFilterValue(item[fieldName], value));
      const p = computePercent(subset, progress);
      pill.textContent = `${value === all ? "All" : value} (${p}%)`;
    });
  }

  function buildBulkActions(container, visibleItems, progress) {
    const allOwned = visibleItems.length > 0 && visibleItems.every((item) => progress[item.item_name]);

    const btn = document.createElement("button");
    btn.className = "bulk-toggle-btn";
    btn.textContent = allOwned ? "Uncheck all visible" : "Check all visible";
    btn.disabled = visibleItems.length === 0;
    btn.addEventListener("click", () => {
      const targetState = !allOwned;
      const uniqueNames = visibleItems.map((item) => item.item_name);

      WF.undo.record(uniqueNames, targetState);
      WF.storage.setOwnedBulk(uniqueNames, targetState);
      WF.logs.AddLog(`Bulk checked status for ${visibleItems.length} items in ${WF.CATEGORY[activeCategory].label} is now ${targetState}`);
      renderAll();
    });
    container.appendChild(btn);
  }

  function buildHideCheckedToggle(container) {
    const btn = document.createElement("button");
    btn.className = "bulk-toggle-btn" + (hideChecked ? " active" : "");
    btn.textContent = "Hide checked";
    btn.addEventListener("click", () => {
      hideChecked = !hideChecked;
      renderUpdate();
    });
    container.appendChild(btn);
  }

  function describeUndoEntry(entry) {
    const names = entry.uniqueNames
      .slice(0, UNDO_TOOLTIP_MAX_NAMES)
      .map((uniqueName) => WF.data.find((item) => item.item_name === uniqueName)?.display_name?.en)
      .filter(Boolean);

    const remaining = entry.count - names.length;
    const details = names.length > 0 ? ` (${names.join(", ")}${remaining > 0 ? `, +${remaining} more` : ""})` : "";

    return `${entry.count} item(s) set to ${entry.restoreTo ? "checked" : "unchecked"}${details}`;
  }

  function applyHistoryState(btn, label, count, entry) {
    if (!btn) return;

    btn.classList.toggle("hidden", count === 0);
    btn.textContent = `${label} (${count})`;

    if (count > 0 && entry && !isTouchOnly()) btn.dataset.tooltip = `${label}: ${describeUndoEntry(entry)}`;
    else delete btn.dataset.tooltip;
  }

  function applyUndoState(btn) {
    applyHistoryState(btn, "Undo", WF.undo.size(), WF.undo.peek());
  }

  function applyRedoState(btn) {
    applyHistoryState(btn, "Redo", WF.undo.redoSize(), WF.undo.peekRedo());
  }

  function refreshUndoButton() {
    applyUndoState(document.getElementById("btn-undo"));
    applyRedoState(document.getElementById("btn-redo"));
  }

  function runHistoryAction({ label, pastTense, peek, apply }) {
    try {
      const entry = peek();

      document.getElementById("global-tooltip")?.classList.remove("visible");

      const restored = apply();
      if (entry && restored > 0) WF.logs.AddLog(`${pastTense}: ${describeUndoEntry(entry)}.`);
      renderAll();
    } catch (err) {
      WF.logs.AddLog(`${label} failed`, "error", err);
      WF.toast.show(`${label} failed`, { type: "error" });
    }
  }

  function handleUndo() {
    runHistoryAction({ label: "Undo", pastTense: "Undone", peek: () => WF.undo.peek(), apply: () => WF.undo.undoLast() });
  }

  function handleRedo() {
    runHistoryAction({ label: "Redo", pastTense: "Redone", peek: () => WF.undo.peekRedo(), apply: () => WF.undo.redoLast() });
  }

  function buildHistoryButton(container, { id, onClick, applyState }) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = id;
    btn.className = "bulk-toggle-btn hidden";
    btn.addEventListener("click", onClick);
    container.appendChild(btn);
    applyState(btn);
  }

  function buildUndoButton(container) {
    buildHistoryButton(container, { id: "btn-undo", onClick: handleUndo, applyState: applyUndoState });
  }

  function buildRedoButton(container) {
    buildHistoryButton(container, { id: "btn-redo", onClick: handleRedo, applyState: applyRedoState });
  }

  window.addEventListener("wf:undo-changed", refreshUndoButton);

  function buildHelpButton(container) {
    if (!(container instanceof Element)) return;

    const categoryInfo = WF?.CATEGORY?.[activeCategory];
    const description = categoryInfo?.description;
    if (!description) return;

    const wrap = document.createElement("div");
    wrap.className = "category-help";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "category-help-btn";
    btn.textContent = `${categoryInfo.label} ?`;
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", `${btn.textContent} - about this category`);

    const tooltip = document.createElement("div");
    tooltip.className = "category-help-tooltip";
    tooltip.setAttribute("role", "tooltip");
    tooltip.textContent = description;

    const setOpen = (isOpen) => {
      const next = Boolean(isOpen);
      wrap.classList.toggle("open", next);
      btn.setAttribute("aria-expanded", String(next));
    };

    // Stop propagation on pointerdown/click so outside dismissals do not race with toggle or hit elements underneath.
    const stopBubble = (event) => {
      event.stopPropagation();
    };

    btn.addEventListener("pointerdown", stopBubble);
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      setOpen(!wrap.classList.contains("open"));
    });

    tooltip.addEventListener("pointerdown", stopBubble);
    tooltip.addEventListener("click", stopBubble);

    // Close on outside click/tap and Escape key while keeping a single document-level listener.
    if (!document.documentElement.dataset.categoryHelpDismissBound) {
      document.documentElement.dataset.categoryHelpDismissBound = "1";

      const closeAllHelpTooltips = (event) => {
        const target = event?.target instanceof Element ? event.target : null;
        document.querySelectorAll(".category-help.open").forEach((openWrap) => {
          if (target && openWrap.contains(target)) return;
          openWrap.classList.remove("open");
          const openBtn = openWrap.querySelector(".category-help-btn");
          if (openBtn) openBtn.setAttribute("aria-expanded", "false");
        });
      };

      document.addEventListener("pointerdown", closeAllHelpTooltips, true);
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          document.querySelectorAll(".category-help.open").forEach((openWrap) => {
            openWrap.classList.remove("open");
            const openBtn = openWrap.querySelector(".category-help-btn");
            if (openBtn) openBtn.setAttribute("aria-expanded", "false");
          });
        }
      });
    }

    wrap.append(btn, tooltip);
    container.appendChild(wrap);
  }

  function naturalCompare(a, b) {
    return COLLATOR.compare(a, b);
  }

  function buildSearchCluster(container) {
    const cluster = document.createElement("div");
    cluster.className = "search-cluster";
    buildHelpButton(cluster);
    buildSearchInput(cluster);
    container.appendChild(cluster);
  }

  function buildSearchInput(container) {
    const wrap = document.createElement("div");
    wrap.className = "search-wrap";

    const input = document.createElement("input");
    input.type = "text";
    input.id = "search-input";
    input.className = "search-input";
    input.placeholder = "Search visible items...";
    input.value = searchQuery;
    input.addEventListener("input", (event) => {
      const cursorPos = event.target.selectionStart;
      searchQuery = event.target.value;

      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        renderUpdate();
        const newInput = document.getElementById(input.id);
        if (newInput) {
          newInput.focus();
          newInput.setSelectionRange(cursorPos, cursorPos);
        }
      }, SEARCH_DEBOUNCE_MS);
    });
    wrap.appendChild(input);

    if (searchQuery) {
      const clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "search-clear-btn";
      clearBtn.setAttribute("aria-label", "Clear search");
      clearBtn.textContent = "\u00d7";
      clearBtn.addEventListener("click", () => {
        searchQuery = "";
        renderUpdate();
      });
      wrap.appendChild(clearBtn);
    }

    container.appendChild(wrap);
  }

  function createInfoBadge(text, tooltip) {
    const div = document.createElement("span");
    div.className = "item-info";
    div.setAttribute("data-tooltip", tooltip);
    const textEl = document.createElement("span");
    textEl.className = "item-info-text";
    textEl.textContent = text;
    div.append(textEl);
    return div;
  }

  function appendBadges(row, item) {
    if (!row || !item) return;

    const parsedMasteryXp = Number(item.mastery_xp);
    const normalizedItem = {
      ...item,
      masteryXp: Number.isFinite(parsedMasteryXp) && parsedMasteryXp > 0 ? parsedMasteryXp : null,
    };

    const matchedBadges = ITEM_BADGES.filter((badge) => Boolean(normalizedItem[badge.key]));
    if (matchedBadges.length === 0) return;

    const activeBadgeTexts = new Set(matchedBadges.map((badge) => badge.text));
    const visibleBadges = matchedBadges.filter(
      (badge) => !(badge.excludedBy && activeBadgeTexts.has(badge.excludedBy))
    );
    if (visibleBadges.length === 0) return;

    const spanInfos = document.createElement("span");
    spanInfos.className = "item-infos";

    visibleBadges.forEach((badge) => {
      try {
        const tooltipText = typeof badge.tooltip === "function" ? badge.tooltip(normalizedItem) : "";
        spanInfos.append(createInfoBadge(badge.text, tooltipText));
      } catch (error) {
        console.error(`Failed to render badge "${badge.text}":`, error);
      }
    });

    row.appendChild(spanInfos);
  }

  function createItemRowElement(item, { owned = false, interactive = true } = {}) {
    const row = document.createElement(interactive ? "label" : "div");
    row.className = "item-row" + (owned ? " owned" : "") + (interactive ? "" : " item-row--static");

    if (interactive) {
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "item-checkbox-hidden";
      checkbox.checked = owned;
      checkbox.dataset.itemName = item.item_name || item.name;
      row.appendChild(checkbox);
    }

    const name = document.createElement("span");
    name.className = "item-name";
    const nameInner = document.createElement("span");
    nameInner.className = "item-name-inner";
    nameInner.textContent = item.display_name?.en || item.displayName || item.name || "";
    name.appendChild(nameInner);
    row.appendChild(name);

    if (typeof appendBadges === "function") {
      appendBadges(row, item);
    }

    return row;
  }

  function createItemRow(item, progress, options = {}) {
    const owned = !!(progress && item?.item_name && progress[item.item_name]);
    return createItemRowElement(item, { ...options, owned });
  }

  function sortByDisplayName(items) {
    return items
      .map((item) => ({ item, sortKey: item.display_name.en }))
      .sort((a, b) => COLLATOR.compare(a.sortKey, b.sortKey))
      .map((entry) => entry.item);
  }

  function buildItemList(container, items, progress) {
    const list = document.createElement("div");
    list.className = "item-list";

    const fragment = document.createDocumentFragment();
    sortByDisplayName([...items]).forEach((item) => fragment.appendChild(createItemRow(item, progress)));

    list.appendChild(fragment);
    container.appendChild(list);
  }

  function initDelegatedEvents(root) {
    if (root.dataset.wfDelegated === "1") return;
    root.dataset.wfDelegated = "1";

    root.addEventListener("click", (event) => {
      const row = event.target.closest(".item-row");
      if (!row) return;

      const itemNameEl = event.target.closest(".item-name");
      
      if (itemNameEl) {
        const checkbox = row.querySelector(".item-checkbox-hidden");
        if (checkbox) {
          checkbox.checked = !checkbox.checked;
          checkbox.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }

      event.preventDefault();
    });

    root.addEventListener("change", (event) => {
      const checkbox = event.target.closest(".item-checkbox-hidden");
      if (!checkbox) return;

      const uniqueName = checkbox.dataset.itemName;
      const isChecked = checkbox.checked;
      const row = checkbox.closest(".item-row");

      WF.undo.record([uniqueName], isChecked);
      WF.storage.setOwned(uniqueName, isChecked);

      if (row) {
        if (hideChecked && isChecked) {
          row.remove();
          lastRenderedPool = lastRenderedPool.filter((entry) => typeof entry?.item_name === "string" && entry.item_name !== uniqueName);
        }
        else row.classList.toggle("owned", isChecked);
      }

      const item = WF.data.find((item) => item.item_name.includes(uniqueName));
      WF.logs.AddLog(`"${item.display_name.en}" checked status is now ${isChecked}`)

      updateUIFast(lastRenderedPool);
    });

    root.addEventListener("mouseover", (event) => {
      const row = event.target.closest(".item-row");
      if (!row) return;

      const nameEl = row.querySelector(".item-name");
      if (!nameEl || nameEl.classList.contains("is-scrolling")) return;

      const overflow = nameEl.scrollWidth - nameEl.clientWidth;
      if (overflow <= 1) return;

      nameEl.style.setProperty("--scroll-distance", `-${overflow}px`);
      nameEl.classList.add("is-scrolling");
    });

    root.addEventListener("mouseout", (event) => {
      const row = event.target.closest(".item-row");
      if (!row) return;
      if (event.relatedTarget && row.contains(event.relatedTarget)) return;

      const nameEl = row.querySelector(".item-name");
      if (nameEl) nameEl.classList.remove("is-scrolling");
    });
  }

  function ensureLayout(root) {
    if (root.dataset.wfReady === "1") return;
    root.textContent = "";
    const filtersZone = document.createElement("div");
    filtersZone.id = "wf-filters-zone";
    const dynamicZone = document.createElement("div");
    dynamicZone.id = "wf-dynamic-zone";
    root.append(filtersZone, dynamicZone);
    root.dataset.wfReady = "1";
    bindFilterWheelScroll();
  }

  function bindFilterWheelScroll() {
    const zone = document.getElementById("wf-filters-zone");
    zone.addEventListener("wheel", (e) => {
      const row = e.target.closest(".filter-row");
      if (!row || row.scrollWidth <= row.clientWidth) return; 
      if (e.shiftKey) return;

      row.scrollLeft += e.deltaY;
      e.preventDefault();
    }, { passive: false });
  }

  function getFilteredPool(typeBase, filters, excludeField) {
    let pool = typeBase;

    if (excludeField !== "type" && activeType !== all) {
      pool = pool.filter((item) => matchesFilterValue(item.type, activeType));
    }

    filters.forEach((filter) => {
      if (filter.field === excludeField) return;
      const value = activeFilter[filter.field];
      if (value && value !== all) pool = pool.filter((item) => matchesFilterValue(item[filter.field], value));
    });

    return pool;
  }

  function renderStatic(progress, typeBase, filters) {
    const zone = document.getElementById("wf-filters-zone");
    if (!(zone instanceof Element)) return;
    zone.textContent = "";

    function getAncestorPool(fieldName) {
      if (fieldName === "type") return typeBase;
      if (activeType === all) return typeBase;
      return typeBase.filter((item) => matchesFilterValue(item.type, activeType));
    }

    buildFilterRow(zone, Object.values(WF.TYPES[activeCategory] || {}), activeType, (value) => { activeType = value; activeFilter = {}; }, progress, "type", getAncestorPool("type") );

    filters.forEach((filter) => {
      const options = filter.optionsBySubtype ? filter.optionsBySubtype[activeType] ?? null : filter.options;
      if (!options) {
        delete activeFilter[filter.field];
        return;
      }

      if (filter.showIf) {
        const dependValue = activeFilter[filter.showIf.field];
        if (dependValue !== filter.showIf.value) {
          delete activeFilter[filter.field];
          return;
        }
      }

      const currentValue = activeFilter[filter.field] || all;
      buildFilterRow( zone, options, currentValue, (value) => { activeFilter[filter.field] = value; }, progress, filter.field, getAncestorPool(filter.field) );
    });
  }

  function renderDynamic(progress, typeBase, filters) {
    const zone = document.getElementById("wf-dynamic-zone");
    zone.textContent = "";

    const items = getFilteredPool(typeBase, filters, null);
    const visibleItems = hideChecked ? items.filter((item) => !progress[item.item_name]) : items;

    const query = searchQuery.toLowerCase();
    const searchedItems = query ? visibleItems.filter((item) => item.display_name.en.toLowerCase().includes(query)) : visibleItems;

    buildProgressBar(zone, searchedItems, progress);

    const actionsRow = document.createElement("div");
    actionsRow.className = "bulk-actions-row";
    buildBulkActions(actionsRow, searchedItems, progress);
    buildHideCheckedToggle(actionsRow);
    buildUndoButton(actionsRow);
    buildRedoButton(actionsRow);
    buildSearchCluster(actionsRow);
    zone.appendChild(actionsRow);

    buildItemList(zone, searchedItems, progress);

    lastRenderedPool = searchedItems;
  }

  function renderUpdate() {
    const filterOptions = getDataFilterOptions();

    try {
      const progress = WF.storage.load();
      const { typeBase, filters } = getTypeBaseAndFilters(filterOptions);
      renderDynamic(progress, typeBase, filters);
      WF.uiState.save({ activeCategory, activeType, activeFilter });
    } catch (error) {
      console.error("Failed to update render state:", error);
    }
  }

  function renderAll() {
    const root = document.getElementById("app");
    if (!(root instanceof Element)) return;

    initDelegatedEvents(root);

    const filterOptions = getDataFilterOptions();
    const types = availableCategories(filterOptions);

    if (types.length === 0) {
      root.textContent = "";
      const emptyState = document.createElement("p");
      emptyState.className = "empty-state";
      emptyState.textContent = "No data loaded.";
      root.appendChild(emptyState);
      root.dataset.wfReady = "";
      return;
    }

    ensureLayout(root);

    const progress = WF.storage.load();

    if (activeCategory === null || !types.includes(activeCategory)) activeCategory = WF.DEFAUT_ACTIVE_TAB;

    const { typeBase, filters } = getTypeBaseAndFilters(filterOptions);

    const validTypes = new Set([all, ...Object.values(WF.TYPES[activeCategory] || {}), todo]);
    if (!validTypes.has(activeType)) {
      activeType = all;
      activeFilter = {};
    }

    const sanitizedFilter = {};
    filters.forEach((filter) => {
      const value = activeFilter[filter.field];
      if (!value || value === all) return;

      const options = filter.optionsBySubtype ? filter.optionsBySubtype[activeType] || null : filter.options;
      const validValues = options && new Set([all, ...Object.values(options), todo]);

      if (validValues && validValues.has(value)) sanitizedFilter[filter.field] = value;
    });
    activeFilter = sanitizedFilter;

    buildSidebar(types, progress, filterOptions);
    renderStatic(progress, typeBase, filters);
    renderDynamic(progress, typeBase, filters);

    WF.uiState.save({ activeCategory, activeType, activeFilter });
  }

  function getCategoryStats(category) {
    const progress = WF.storage.load();

    const items = itemsOfCategory(category);
    let owned = 0;
    for (let i = 0; i < items.length; i++) {
      if (progress[items[i].item_name]) owned++;
    }
    return { owned, total: items.length, percent: computePercent(items, progress) };
  }
  
  function renderFlagList(container, matching) {
    container.textContent = "";
    const progress = WF.storage.load();

    const byCategory = new Map();
    matching.forEach((item) => {
      if (!byCategory.has(item.category)) byCategory.set(item.category, []);
      byCategory.get(item.category).push(item);
    });

    const categories = [...byCategory.keys()].sort((a, b) => naturalCompare(categoryLabel(a), categoryLabel(b)));

    const fragment = document.createDocumentFragment();
    categories.forEach((category) => {
      const items = sortByDisplayName(byCategory.get(category));
      
      if (categories.length > 1)
      {
        const header = document.createElement("div");
        header.className = "nav-group-label";
        header.textContent = `${categoryLabel(category)} (${items.length})`;;
        fragment.appendChild(header);
      }

      const list = document.createElement("div");
      list.className = "item-list";

      items.forEach((item) => list.appendChild(createItemRow(item, progress, { interactive: false })));

      fragment.appendChild(list);
    });

    container.appendChild(fragment);
  }
  
  renderTableByName = function(container, itemsData) {
    container.textContent = "";

    if (!container || !itemsData) return;

    const fragment = document.createDocumentFragment();
    const categories = ["new", "removed"];

    categories.forEach((category) => {
      const rawItems = itemsData[category] || [];
      if (rawItems.length === 0) return;

      // Normalize incoming string/object array
      const normalizedItems = rawItems.map((item) => {
        if (typeof item === "string") {
          return {
            name: item,
            category,
            display_name: { en: item }
          };
        }
        return {
          ...item,
          category,
          display_name: item.display_name || { en: item.name || "" }
        };
      });

      // Sort items
      let sortedItems = normalizedItems;
      if (typeof sortByDisplayName === "function") {
        try {
          sortedItems = sortByDisplayName(normalizedItems);
        } catch (err) {
          sortedItems = normalizedItems.sort((a, b) =>
            (a.display_name?.en || "").localeCompare(b.display_name?.en || "")
          );
        }
      }

      const header = document.createElement("div");
      header.className = "nav-group-label";
      header.textContent = `${typeof categoryLabel === "function" ? categoryLabel(category) : category} (${sortedItems.length})`;
      fragment.appendChild(header);

      const list = document.createElement("div");
      list.className = "item-list";

      sortedItems.forEach((item) => {
        list.appendChild(createItemRowElement(item, { interactive: false }));
      });

      fragment.appendChild(list);
    });

    container.appendChild(fragment);
  };

  return { renderAll, getCategoryStats, renderFlagList, renderTableByName };
})();
(() => {
  const initAlgoliaSearch = () => {
  const APP_ID = "S5AMTMS65D";
  const SEARCH_KEY = "4fe780cbbfc52017f1f4b45ba2c0c828";
  const INDEX_NAME = "netactuate_pages_pages";

  const F_TITLE = "title";
  const F_URL = "url";
  const F_CATEGORY = "category";

  const HITS_PER_PAGE = 15;
  const GROUP_PREVIEW_LIMIT = 3;      // 3 results per group
  const TOP_SUGGESTIONS_LIMIT = 5;    // 5 top results in "All" view

  const CATEGORIES = ["All","Products","Solutions","Regions","Resources","Company","FAQ","Pages","Documentation"];

  // SVG markup per category (inner HTML for .search__result-ic). Replace with your own icons; default used for unknown/missing category.
  const CATEGORY_ICONS = {
    Products: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none"> <path d="M5 10h10a2.5 2.5 0 0 0 2.5-2.5V5.833a2.5 2.5 0 0 0-2.5-2.5H5a2.5 2.5 0 0 0-2.5 2.5V7.5A2.5 2.5 0 0 0 5 10zm0 0a2.5 2.5 0 0 0-2.5 2.5v1.667a2.5 2.5 0 0 0 2.5 2.5h5M5 10h8.75M15 16.667c-.442 0-.866-.176-1.178-.488s-.488-.736-.488-1.178.176-.866.488-1.178.736-.488 1.178-.488m0 3.333c.442 0 .866-.176 1.178-.488s.488-.736.488-1.178-.176-.866-.488-1.178-.736-.488-1.178-.488m0 3.333v1.25m0-4.583v-1.25m2.527 1.458l-1.083.625m-2.886 1.667l-1.083.625m0-2.917l1.083.625m2.886 1.667l1.083.625M5.833 6.667v.008m0 6.658v.008" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    Solutions: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.568 17.437a1.39 1.39 0 0 1-.964-1.034c-.053-.22-.158-.424-.305-.596s-.333-.307-.542-.393a1.44 1.44 0 0 0-.661-.105c-.226.018-.444.088-.637.206-1.286.783-2.758-.688-1.975-1.975.118-.193.188-.411.205-.636s-.019-.452-.105-.66-.221-.394-.393-.541-.376-.252-.595-.305c-1.463-.355-1.463-2.437 0-2.792.22-.053.424-.158.596-.305s.307-.333.393-.542.123-.435.105-.661-.088-.444-.206-.637c-.783-1.286.688-2.758 1.975-1.975.833.507 1.913.058 2.143-.888.355-1.463 2.437-1.463 2.792 0 .053.22.158.424.305.596s.333.307.542.393.435.123.661.105.444-.088.637-.206c1.286-.783 2.758.688 1.975 1.975-.118.193-.188.411-.205.636s.018.452.105.661.221.394.393.541.376.252.595.305c1.093.265 1.37 1.495.829 2.248"/> <path d="M16.667 17.5l1.667-1.667-1.667-1.667m-2.5 0L12.5 15.833l1.667 1.667M7.5 10a2.5 2.5 0 0 0 2.5 2.5 2.5 2.5 0 0 0 2.5-2.5A2.5 2.5 0 0 0 10 7.5 2.5 2.5 0 0 0 7.5 10z"/> </svg>',
    Regions: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none"> <path d="M16.875 10a6.87 6.87 0 0 0-.263-1.875H3.388A6.87 6.87 0 0 0 3.125 10c0 .636.089 1.266.262 1.875h13.226c.173-.609.262-1.239.262-1.875zM3.879 13.125c.327.64.75 1.227 1.26 1.737.638.638 1.397 1.144 2.231 1.49s1.728.523 2.631.523 1.797-.178 2.631-.523 1.592-.852 2.231-1.49c.51-.51.933-1.097 1.26-1.737H3.879zm6.121-10c-1.823 0-3.572.724-4.862 2.013a6.87 6.87 0 0 0-1.26 1.737h12.243a6.87 6.87 0 0 0-1.26-1.737C13.572 3.849 11.823 3.125 10 3.125zM18.125 10c0 1.067-.21 2.124-.619 3.11s-1.007 1.881-1.761 2.636-1.65 1.353-2.636 1.761-2.043.619-3.11.619-2.124-.21-3.11-.619-1.881-1.007-2.636-1.761-1.353-1.65-1.761-2.636-.618-2.043-.618-3.11c0-2.155.856-4.222 2.38-5.745S7.845 1.875 10 1.875s4.222.856 5.745 2.38 2.38 3.591 2.38 5.745z" fill="currentColor"/> <path d="M11.94 10a13.54 13.54 0 0 0-1.94-6.98 13.54 13.54 0 0 0 0 13.959A13.54 13.54 0 0 0 11.94 10zm1.25 0c0 2.769-.777 5.482-2.243 7.831-.183.293-.568.382-.861.199a.64.64 0 0 1-.086-.066.63.63 0 0 1-.085.066c-.293.182-.678.093-.861-.199C7.587 15.482 6.81 12.769 6.81 10s.777-5.482 2.243-7.831c.183-.293.568-.382.861-.199a.63.63 0 0 1 .085.066c.027-.024.055-.046.086-.066.293-.183.678-.093.861.199C12.412 4.518 13.19 7.231 13.19 10z" fill="currentColor"/> </svg>',
    Resources: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none"> <path d="M15.833 2.708c.345 0 .625.28.625.625v13.333c0 .345-.28.625-.625.625h-10A2.29 2.29 0 0 1 3.542 15V5a2.29 2.29 0 0 1 2.292-2.292h10zM4.792 15a1.04 1.04 0 0 0 1.042 1.042h9.375V3.958H5.833A1.04 1.04 0 0 0 4.792 5v10z" fill="currentColor"/> <path d="M3.542 15a2.29 2.29 0 0 1 2.292-2.292h10c.345 0 .625.28.625.625s-.28.625-.625.625h-10A1.04 1.04 0 0 0 4.792 15c0 .345-.28.625-.625.625s-.625-.28-.625-.625zM12.5 6.042c.345 0 .625.28.625.625s-.28.625-.625.625h-5c-.345 0-.625-.28-.625-.625s.28-.625.625-.625h5z" fill="currentColor"/> </svg>',
    Company: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none"> <path d="M15.208 4.167a1.04 1.04 0 0 0-1.042-1.042H5.833a1.04 1.04 0 0 0-1.042 1.042v12.708h10.417V4.167zm-6.875 8.542c.345 0 .625.28.625.625s-.28.625-.625.625H7.5c-.345 0-.625-.28-.625-.625s.28-.625.625-.625h.833zm4.167 0c.345 0 .625.28.625.625s-.28.625-.625.625h-.833c-.345 0-.625-.28-.625-.625s.28-.625.625-.625h.833zM8.333 9.375c.345 0 .625.28.625.625s-.28.625-.625.625H7.5c-.345 0-.625-.28-.625-.625s.28-.625.625-.625h.833zm4.167 0c.345 0 .625.28.625.625s-.28.625-.625.625h-.833c-.345 0-.625-.28-.625-.625s.28-.625.625-.625h.833zM8.333 6.042c.345 0 .625.28.625.625s-.28.625-.625.625H7.5c-.345 0-.625-.28-.625-.625s.28-.625.625-.625h.833zm4.167 0c.345 0 .625.28.625.625s-.28.625-.625.625h-.833c-.345 0-.625-.28-.625-.625s.28-.625.625-.625h.833zm3.958 10.833H17.5c.345 0 .625.28.625.625s-.28.625-.625.625h-15c-.345 0-.625-.28-.625-.625s.28-.625.625-.625h1.042V4.167a2.29 2.29 0 0 1 2.292-2.292h8.333a2.29 2.29 0 0 1 2.292 2.292v12.708z" fill="currentColor"/> </svg>',
    FAQ: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none"> <path d="M9.375 15.841v-.008c0-.345.28-.625.625-.625s.625.28.625.625v.008c0 .345-.28.625-.625.625s-.625-.28-.625-.625zM6.042 6.667c0-.863.401-1.666 1.073-2.242s1.558-.883 2.469-.883h.833c.911 0 1.8.31 2.469.883.663.568 1.061 1.358 1.072 2.207l.004.253c-.014.589-.195 1.164-.524 1.657-.366.549-.898.967-1.516 1.195-.357.171-.699.509-.947 1.004s-.377 1.108-.351 1.732c.015.345-.253.636-.597.651s-.636-.253-.651-.597c-.035-.819.13-1.641.481-2.344s.883-1.272 1.545-1.582l.058-.024c.383-.135.713-.39.938-.728s.335-.741.312-1.147l-.001-.035c0-.463-.214-.931-.636-1.293s-1.019-.582-1.655-.582h-.833c-.636 0-1.23.218-1.655.582s-.636.83-.636 1.293c0 .345-.28.625-.625.625s-.625-.28-.625-.625z" fill="currentColor"/> </svg>',
    Pages: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none"> <path d="M16.042 7.292H3.958v8.542c0 .055.022.108.061.147s.092.061.147.061h11.667c.055 0 .108-.022.147-.061s.061-.092.061-.147V7.292zm0-3.125c0-.055-.022-.108-.061-.147s-.092-.061-.147-.061H7.292v2.083h8.75V4.167zM3.958 6.042h2.083V3.958H4.167c-.055 0-.108.022-.147.061s-.061.092-.061.147v1.875zm13.333 9.792a1.46 1.46 0 0 1-1.458 1.458H4.167a1.46 1.46 0 0 1-1.458-1.458V4.167a1.46 1.46 0 0 1 1.458-1.458h11.667a1.46 1.46 0 0 1 1.458 1.458v11.667zm-6.066-5.443c.244-.244.64-.244.884 0s.244.64 0 .884l-2.5 2.5c-.244.244-.64.244-.884 0l-1.25-1.25c-.244-.244-.244-.64 0-.884s.64-.244.884 0l.808.808 2.058-2.058z" fill="currentColor"/> </svg>',
    Documentation: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none"> <path d="M11.042 5.833V2.5c0-.345.28-.625.625-.625s.625.28.625.625v3.333c0 .055.022.108.061.147s.092.061.147.061h3.333c.345 0 .625.28.625.625s-.28.625-.625.625H12.5a1.46 1.46 0 0 1-1.458-1.458z" fill="currentColor"/> <path d="M3.542 15.833V4.167a2.29 2.29 0 0 1 2.292-2.292h5.833c.166 0 .325.066.442.183l4.167 4.167c.117.117.183.276.183.442v9.167a2.29 2.29 0 0 1-2.292 2.292H5.833a2.29 2.29 0 0 1-2.292-2.292zm8.958-2.292c.345 0 .625.28.625.625s-.28.625-.625.625h-5c-.345 0-.625-.28-.625-.625s.28-.625.625-.625h5zm0-3.333c.345 0 .625.28.625.625s-.28.625-.625.625h-5c-.345 0-.625-.28-.625-.625s.28-.625.625-.625h5zM8.333 6.875c.345 0 .625.28.625.625s-.28.625-.625.625H7.5c-.345 0-.625-.28-.625-.625s.28-.625.625-.625h.833zm-3.542 8.958a1.04 1.04 0 0 0 1.042 1.042h8.333a1.04 1.04 0 0 0 1.042-1.042V6.925l-3.8-3.8H5.833a1.04 1.04 0 0 0-1.042 1.042v11.667z" fill="currentColor"/> </svg>'
  };
  const getCategoryIcon = (cat) => CATEGORY_ICONS[cat] || '';

  const SEARCH_PARAMS = {
    highlightPreTag: "<strong>",
    highlightPostTag: "</strong>",
    attributesToSnippet: ["*:28"],
    snippetEllipsisText: "…"
  };

  const wrap = document.querySelector(".search__wrap");
  if (!wrap) return;

  const input = wrap.querySelector("#algolia-search-input");
  const form = wrap.querySelector("form");
  const tabsWrap = wrap.querySelector("#algolia-tabs");
  const bodyWrap = wrap.querySelector(".search__body");
  const tabEls = Array.from(wrap.querySelectorAll(".search__tab"));

  const blockPopular = wrap.querySelector('[data-block="popular"]');
  const blockEmpty = wrap.querySelector('[data-block="empty"]');
  const blockSuggestions = wrap.querySelector('[data-block="suggestions"]');
  const blockGroups = wrap.querySelector('#algolia-groups[data-block="groups"]');

  const popularItemsWrap = wrap.querySelector('[data-items="popular"]');
  const suggestionsItemsWrap = wrap.querySelector('[data-items="suggestions"]');

  const paginationWrap = wrap.querySelector(".search__pagination");

  const closeBtn = wrap.querySelector(".search__block-close-ic") || wrap.querySelector(".search__close");

  const client = window.algoliasearch ? algoliasearch(APP_ID, SEARCH_KEY) : null;
  const index = client ? client.initIndex(INDEX_NAME) : null;

  const itemTemplate = (suggestionsItemsWrap?.querySelector(".search__result-item-wrap[data-template=\"item\"]") || suggestionsItemsWrap?.querySelector(".search__result-item-wrap")) ?? popularItemsWrap?.querySelector(".search__result-item-wrap");

  const state = {
    q: "",
    category: "All",
    page: 0,
    selectedIndex: -1,
    hoverLocked: false, // when true, hover won't change selection
  };

  const setVisible = (el, on) => {
    if (!el) return;
    el.classList.toggle("is-hidden", !on);
    el.hidden = !on;
    el.style.display = on ? "" : "none";
  };

  const setView = (v) => {
    const blocks = { tabsWrap, blockPopular, blockEmpty, blockSuggestions, blockGroups };
    Object.keys(v).forEach(k => k === "pagination" ? (paginationWrap && (paginationWrap.classList.toggle("is-hidden", !v.pagination))) : (blocks[k] && setVisible(blocks[k], v[k])));
    clearSelection();
  };

  const setActiveTab = (cat) => {
    state.category = cat;
    tabEls.forEach(t => t.classList.toggle("is-active", t.getAttribute("data-category") === cat));
  };

  const updateTabVisibility = (facetCounts) => {
    tabEls.forEach(tab => {
      const cat = tab.getAttribute("data-category");
      if (cat === "All") { setVisible(tab, true); return; }
      setVisible(tab, (facetCounts?.[cat] || 0) > 0);
    });
  };

  const showAllTabs = () => tabEls.forEach(tab => setVisible(tab, true));

  const clearSelection = () => {
    state.selectedIndex = -1;
    getNavItems().forEach(el => el.classList.remove("is-selected"));
  };

  const getNavItems = () => {
    const blocks = [blockSuggestions, blockGroups, blockPopular];
    return blocks.flatMap(b => (!b || b.classList.contains("is-hidden")) ? [] : Array.from(b.querySelectorAll(".search__result-item-wrap")))
      .filter(el => !el.classList.contains("is-hidden"));
  };

  const selectIndex = (idx) => {
    const items = getNavItems();
    if (!items.length) return;
    idx = Math.max(0, Math.min(idx, items.length - 1));
    items.forEach(el => el.classList.remove("is-selected"));
    const el = items[idx];
    el.classList.add("is-selected");
    state.selectedIndex = idx;

    // Ensure overflowing items are brought into view INSIDE the search body, never by scrolling the whole page
    const container = bodyWrap || el.closest(".search__result-items") || el.closest(".search__result") || wrap;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    // Only scroll when the selected item is outside the viewport (no forced align-to-top to avoid teleport)
    if (eRect.top < cRect.top) {
      container.scrollTop += eRect.top - cRect.top;
    } else if (eRect.bottom > cRect.bottom) {
      container.scrollTop += eRect.bottom - cRect.bottom;
    }
  };

  const stripNetActuateSuffix = (s) =>
    String(s || "").replace(/\s*\|\s*NetActuate\s*$/i, "");

  const normalizeHighlight = (html) => !html ? "" : String(html).replace(/<\/?(mark|em)>/gi, (m) => m.startsWith("</") ? "</strong>" : "<strong>");
  const escapeRegex = (s) => String(s || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const highlightTitle = (hit) => {
    const raw = hit._highlightResult?.[F_TITLE]?.value;
    if (raw) return stripNetActuateSuffix(normalizeHighlight(raw));
    return stripNetActuateSuffix(hit[F_TITLE] ?? "");
  };

  const BODY_ATTRS = ["content", "description", "meta_description", "body", "text", "snippet"];
  const SUBTEXT_MAX_LEN = 55; // short line: matching context only

  const truncateSubtext = (html) => {
    if (!html || html.length <= SUBTEXT_MAX_LEN) return html;
    let visible = 0, lastSpace = -1, i = 0;
    let inTag = false;
    for (; i < html.length; i++) {
      const c = html[i];
      if (c === "<") inTag = true;
      else if (c === ">") inTag = false;
      else if (!inTag) {
        visible++;
        if (c === " " || c === "\u00A0") lastSpace = i;
        if (visible >= SUBTEXT_MAX_LEN) break;
      }
    }
    const cut = lastSpace >= 0 ? lastSpace : i;
    return html.slice(0, cut) + " …";
  };

  const snippetContainsQuery = (html, q) => {
    if (!q) return true;
    const plain = String(html || "").replace(/<[^>]+>/g, "");
    return plain.toLowerCase().indexOf(q.toLowerCase()) >= 0;
  };

  const ensureQueryHighlighted = (html, q) => {
    if (!html || !q) return html;
    const str = String(html);
    if (/<strong>|<\/strong>|<em>|<\/em>|<mark>|<\/mark>/i.test(str)) return str;
    return str.replace(new RegExp("(" + escapeRegex(q) + ")", "gi"), "<strong>$1</strong>");
  };

  /** Extract a short snippet centered on the query so the match is always visible. Returns null if query not in text. */
  const extractSnippetAroundQuery = (html, q, maxLen) => {
    if (!html || !q) return null;
    const plain = String(html).replace(/<[^>]+>/g, "");
    const qLower = q.toLowerCase();
    const idx = plain.toLowerCase().indexOf(qLower);
    if (idx < 0) return null;
    const radius = Math.max(15, Math.floor((maxLen - q.length) / 2));
    const start = Math.max(0, idx - radius);
    const end = Math.min(plain.length, idx + q.length + radius);
    let snippet = plain.slice(start, end).trim();
    if (!snippet) return null;
    snippet = (start > 0 ? "… " : "") + snippet + (end < plain.length ? " …" : "");
    return ensureQueryHighlighted(snippet, q);
  };

  const getSubtextHtml = (hit, query) => {
    const hr = hit._highlightResult || {};
    const sr = hit._snippetResult || {};
    const q = (query || "").trim();

    const hasMatch = (field) => {
      if (!field) return false;
      if (Array.isArray(field)) {
        return field.some(p => p && (p.matchLevel && p.matchLevel !== "none" || p.matchedWords && p.matchedWords.length));
      }
      return !!(field.matchLevel && field.matchLevel !== "none") || !!(field.matchedWords && field.matchedWords.length);
    };

    const titleHasMatch = hasMatch(hr[F_TITLE]) || hasMatch(sr[F_TITLE]);
    if (titleHasMatch) return "";

    const pickFromResult = (resultObj, requireQueryInSnippet) => {
      const keys = Object.keys(resultObj || {});
      for (const key of keys) {
        if (key === F_TITLE || key === F_CATEGORY || key === F_URL) continue;
        const field = resultObj[key];
        if (!hasMatch(field)) continue;

        let raw = null;
        if (Array.isArray(field)) {
          const part = field.find(p => p && (p.matchLevel && p.matchLevel !== "none" || p.matchedWords && p.matchedWords.length));
          raw = part?.value || null;
        } else {
          raw = field.value || null;
        }

        if (!raw) continue;

        let html = stripNetActuateSuffix(normalizeHighlight(raw));
        if (!html) continue;
        if (requireQueryInSnippet && !snippetContainsQuery(html, q)) continue;
        html = ensureQueryHighlighted(html, q);
        const around = q ? extractSnippetAroundQuery(html, q, SUBTEXT_MAX_LEN) : null;
        return around ? truncateSubtext(around) : truncateSubtext("… " + html + " …");
      }
      return "";
    };

    let out = pickFromResult(hr, true) || pickFromResult(sr, true) || pickFromResult(hr, false) || pickFromResult(sr, false);

    if (!out && q && hit[F_TITLE]) {
      const titleStr = String(hit[F_TITLE] || "").toLowerCase();
      if (titleStr.indexOf(q.toLowerCase()) >= 0) return "";

      const radius = 18;
      for (const attr of BODY_ATTRS) {
        const text = hit[attr];
        if (!text || typeof text !== "string") continue;
        const idx = text.toLowerCase().indexOf(q.toLowerCase());
        if (idx < 0) continue;

        const start = Math.max(0, idx - radius);
        const end = Math.min(text.length, idx + q.length + radius);
        let snippet = (start > 0 ? "… " : "") + text.slice(start, end) + (end < text.length ? " …" : "");
        snippet = stripNetActuateSuffix(snippet);
        snippet = snippet.replace(new RegExp("(" + escapeRegex(q) + ")", "gi"), "<strong>$1</strong>");
        return truncateSubtext(snippet);
      }
    }

    if (!out) {
      for (const attr of BODY_ATTRS) {
        const text = hit[attr];
        if (!text || typeof text !== "string") continue;
        let cleaned = stripNetActuateSuffix(String(text).trim()).replace(/<[^>]+>/g, " ");
        if (cleaned.length < 10) continue;
        const around = q ? extractSnippetAroundQuery(cleaned, q, SUBTEXT_MAX_LEN) : null;
        if (around) return truncateSubtext(around);
        cleaned = ensureQueryHighlighted(cleaned, q);
        return truncateSubtext("… " + cleaned + " …");
      }
    }

    return out || "";
  };

  const getHref = (hit) => hit[F_URL] || hit.url || "#";

  const facetFiltersFor = (cat) => (cat && cat !== "All" ? [[`${F_CATEGORY}:${cat}`]] : undefined);

  const renderItems = (wrapEl, hits, withCategory = true) => {
    if (!wrapEl) return;
    wrapEl.innerHTML = "";

    if (!itemTemplate) return;

    hits.forEach(hit => {
      const el = itemTemplate.cloneNode(true);
      el.classList.remove("is-selected");

      el.href = getHref(hit);

      const iconEl = el.querySelector(".search__result-ic");
      if (iconEl) iconEl.innerHTML = getCategoryIcon(hit[F_CATEGORY] || "All");

      const titleEl = el.querySelector('[data-field="title"]');
      if (titleEl) {
        const stripSuffix = (s) => s ? s.replace(/\s*\|\s*NetActuate Documentation$/, "").replace(/\s*\|\s*NetActuate Documentation(?=<)/, "") : s;
        const titleHtml = stripSuffix(highlightTitle(hit));
        const titleFallback = stripSuffix((hit[F_TITLE] || hit.title || "").trim());
        titleEl.innerHTML = (titleHtml && titleHtml.trim()) ? titleHtml : (titleFallback || "");
      }

      const catWrap = el.querySelector(".search__item-cat") || el.querySelector('[data-field="category"]');
      const catEl = el.querySelector('[data-field="category"]');
      const catTarget = catWrap || catEl?.parentElement;
      if (catEl) catEl.textContent = withCategory ? (hit[F_CATEGORY] || "") : "";
      if (catTarget) {
        catTarget.classList.toggle("is-hidden", !withCategory);
        catTarget.setAttribute("aria-hidden", withCategory ? "false" : "true");
        catTarget.style.display = withCategory ? "" : "none";
      }

      let subEl = el.querySelector('[data-field="subtext"]');
      let subWrap = subEl ? subEl.closest(".search__result-item-sub") : null;
      if (!subEl) {
        const textBlock = el.querySelector(".search__result-item-text");
        const left = el.querySelector(".search__result-item-left");
        const container = textBlock || left;
        if (container) {
          subWrap = document.createElement("div");
          subWrap.className = "search__result-item-sub is-hidden";
          subWrap.setAttribute("aria-hidden", "true");
          subWrap.style.display = "none";
          subEl = document.createElement("div");
          subEl.setAttribute("data-field", "subtext");
          subWrap.appendChild(subEl);
          if (titleEl) titleEl.after(subWrap);
          else container.appendChild(subWrap);
        }
      } else if (!subWrap) {
        subWrap = subEl;
      }
      if (subEl) {
        const subHtml = getSubtextHtml(hit, state.q);
        subEl.innerHTML = subHtml || "";
        if (subWrap) {
          subWrap.classList.toggle("is-hidden", !subHtml);
          subWrap.setAttribute("aria-hidden", subHtml ? "false" : "true");
          subWrap.style.display = subHtml ? "" : "none";
        }
      }

      el.classList.remove("is-hidden");

      wrapEl.appendChild(el);
    });
  };

  const pageModel = (current, total) => {
    const c = current + 1, t = total;
    if (t <= 1) return [1];
    const out = [1], left = Math.max(2, c - 1), right = Math.min(t - 1, c + 1);
    if (left > 2) out.push("...");
    for (let i = left; i <= right; i++) out.push(i);
    if (right < t - 1) out.push("...");
    if (t > 1) out.push(t);
    return out.filter((v, i, arr) => i === 0 || v !== arr[i - 1]);
  };

  const renderPagination = (currentPage, totalPages, cat) => {
    if (!paginationWrap) return;
    if (totalPages <= 1) { paginationWrap.classList.add("is-hidden"); paginationWrap.innerHTML = ""; return; }
    paginationWrap.classList.remove("is-hidden");
    paginationWrap.innerHTML = "";
    pageModel(currentPage, totalPages).forEach(token => {
      if (token === "...") {
        const d = document.createElement("div"); d.className = "search__pagination-dots"; d.textContent = "...";
        paginationWrap.appendChild(d);
      } else {
        const btn = document.createElement("div");
        btn.className = "search__pagination-num";
        btn.setAttribute("data-category", cat);
        btn.classList.toggle("is-active", token === currentPage + 1);
        const inner = document.createElement("div"); inner.textContent = String(token); btn.appendChild(inner);
        btn.addEventListener("click", () => { state.page = token - 1; runSearch(); });
        paginationWrap.appendChild(btn);
      }
    });
  };

  const renderGroups = (hitsByCategory, facetCounts, totalsByCategory) => {
    if (!blockGroups) return;
    blockGroups.innerHTML = "";
    const viewAllSvg = '<path d="M6.667 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"></path>';
    CATEGORIES.filter(c => c !== "All").forEach(cat => {
      const list = hitsByCategory?.get?.(cat) || hitsByCategory?.[cat] || [];
      const totalForCat = totalsByCategory?.get?.(cat) ?? facetCounts?.[cat] ?? list.length;
      if (!totalForCat) return;

      const head = document.createElement("div");
      head.className = "search__result-text-wrap";
      const title = document.createElement("div"); title.className = "base-medium"; title.setAttribute("data-field", "group-title"); title.textContent = cat;
      head.appendChild(title);

      if (totalForCat >= 4) {
        const viewAll = document.createElement("a");
        viewAll.href = "#"; viewAll.className = "search__result-link w-inline-block"; viewAll.setAttribute("data-action", "view-all");
        viewAll.innerHTML = `<div>View All <span data-field="group-count" class="search__result-link-num">${totalForCat}</span></div><div class="search__result-link-ic w-embed"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none">${viewAllSvg}</svg></div>`;
        viewAll.addEventListener("click", (e) => { e.preventDefault(); state.page = 0; setActiveTab(cat); runSearch(); });
        head.appendChild(viewAll);
      }

      const mt = document.createElement("div"); mt.className = "mt-16";
      const itemsWrap = document.createElement("div"); itemsWrap.className = "search__result-items"; itemsWrap.setAttribute("data-items", "group");
      renderItems(itemsWrap, list.slice(0, GROUP_PREVIEW_LIMIT), false);
      mt.appendChild(itemsWrap);

      const group = document.createElement("div"); group.className = "search__result";
      group.appendChild(head); group.appendChild(mt);
      blockGroups.appendChild(group);
    });
  };

  const showPopular = () => { showAllTabs(); setView({ tabsWrap: false, blockPopular: true, blockEmpty: false, blockSuggestions: false, blockGroups: false, pagination: false }); };
  const showEmpty = () => setView({ tabsWrap: true, blockPopular: false, blockEmpty: true, blockSuggestions: false, blockGroups: false, pagination: false });
  const showAllView = () => setView({ tabsWrap: true, blockPopular: false, blockEmpty: false, blockSuggestions: true, blockGroups: true, pagination: false });
  const showListView = () => setView({ tabsWrap: true, blockPopular: false, blockEmpty: false, blockSuggestions: true, blockGroups: false, pagination: false });

  let t = null;
  const debounce = (fn, ms=150) => (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };

  const runSearch = async () => {
    if (!index) return;
    const q = state.q.trim();
    if (!q) return showPopular();

    if (state.category === "All") {
      const baseRes = await index.search(q, { hitsPerPage: TOP_SUGGESTIONS_LIMIT, page: 0, facets: [F_CATEGORY], ...SEARCH_PARAMS });

      if (!baseRes.nbHits) return showEmpty();

      const facetCounts = baseRes.facets?.[F_CATEGORY] || {};
      const catsToQuery = CATEGORIES.filter(c => c !== "All" && (facetCounts?.[c] || 0) > 0);

      const hitsByCategory = new Map();
      const totalsByCategory = new Map();

      if (catsToQuery.length) {
        const queries = catsToQuery.map(cat => ({
          indexName: INDEX_NAME,
          query: q,
          params: { hitsPerPage: GROUP_PREVIEW_LIMIT, page: 0, facets: [F_CATEGORY], facetFilters: facetFiltersFor(cat), ...SEARCH_PARAMS }
        }));

        let results = null;
        if (typeof client.search === "function") {
          const multi = await client.search(queries);
          results = multi?.results || multi;
        } else if (typeof client.multipleQueries === "function") {
          const multi = await client.multipleQueries(queries);
          results = multi?.results;
        }

        if (Array.isArray(results)) {
          results.forEach((r, i) => {
            const cat = catsToQuery[i];
            hitsByCategory.set(cat, r?.hits || []);
            const nb = typeof r?.nbHits === "number" ? r.nbHits : undefined;
            if (nb != null) {
              totalsByCategory.set(cat, nb);
            }
          });
        }
      }

      updateTabVisibility(facetCounts);
      showAllView();
      renderItems(suggestionsItemsWrap, baseRes.hits || [], true);
      renderGroups(hitsByCategory, facetCounts, totalsByCategory);
      return;
    }

    const res = await index.search(q, { hitsPerPage: HITS_PER_PAGE, page: state.page, facets: [F_CATEGORY], facetFilters: facetFiltersFor(state.category), ...SEARCH_PARAMS });

    if (!res.nbHits) return showEmpty();

    showListView();
    renderItems(suggestionsItemsWrap, res.hits, false);
    renderPagination(res.page, res.nbPages, state.category);
    if (bodyWrap) bodyWrap.scrollTop = 0;
  };

  form?.addEventListener("submit", (e) => e.preventDefault());

  input?.addEventListener("input", debounce(() => {
    state.q = input.value || "";
    state.page = 0;
    if (!state.q.trim()) {
      setActiveTab("All");
      showPopular();
      return;
    }
    runSearch();
  }, 150));

  tabEls.forEach(tab => {
    tab.addEventListener("click", () => {
      const cat = tab.getAttribute("data-category") || "All";
      state.page = 0;
      setActiveTab(cat);
      if (!state.q.trim()) return; // keep popular if empty input
      runSearch();
    });
  });

  const SCROLL_STEP = 80;
  const getScrollContainer = () => bodyWrap || wrap;

  const onKeyNav = (e) => {
    if (!wrap || !["ArrowDown", "ArrowUp", "Enter", "Escape"].includes(e.key)) return;

    const cs = getComputedStyle(wrap);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return;

    const items = getNavItems();

    if (state.selectedIndex === -1) {
      const cur = wrap.querySelector(".search__result-item-wrap.is-selected");
      if (cur) state.selectedIndex = items.indexOf(cur);
    }

    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!items.length) return;
      const atFirst = state.selectedIndex <= 0 && state.selectedIndex !== -1;
      const atLast = state.selectedIndex >= items.length - 1 && state.selectedIndex !== -1;
      const scrollAtBoundary = (e.key === "ArrowUp" && atFirst) || (e.key === "ArrowDown" && atLast);
      if (scrollAtBoundary) {
        e.preventDefault();
        const container = getScrollContainer();
        if (container?.scrollBy) container.scrollBy({ top: e.key === "ArrowUp" ? -SCROLL_STEP : SCROLL_STEP, behavior: "smooth" });
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      state.hoverLocked = true;
      selectIndex(state.selectedIndex < 0 ? 0 : state.selectedIndex + (e.key === "ArrowDown" ? 1 : -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      const cur = items[state.selectedIndex];
      if (cur?.href) { window.location.href = cur.href; }
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      if ((input?.value || "").trim()) { input.value = ""; state.q = ""; state.page = 0; setActiveTab("All"); showPopular(); input?.focus(); }
      else closeBtn?.click();
    }
  };

  document.addEventListener("keydown", onKeyNav, { capture: true });

  wrap.addEventListener("mousemove", () => {
    if (state.hoverLocked) state.hoverLocked = false;
  }, { passive: true });

  wrap.addEventListener("mouseover", (e) => {
    if (state.hoverLocked) return;
    const el = e.target.closest(".search__result-item-wrap");
    if (!el || el.classList.contains("is-selected")) return;
    const prev = wrap.querySelector(".search__result-item-wrap.is-selected");
    if (prev) prev.classList.remove("is-selected");
    el.classList.add("is-selected");
    state.selectedIndex = -1;
  }, true);

  const btnNavigate = wrap.querySelector('[btn-function="navigate"]');
  const btnSelect = wrap.querySelector('[btn-function="select"]');
  const btnClear = wrap.querySelector('[btn-function="clear"]');

  btnNavigate?.addEventListener("click", (e) => {
    e.preventDefault();
    const items = getNavItems();
    if (!items.length) return;
    if (state.selectedIndex === -1) {
      const cur = wrap.querySelector(".search__result-item-wrap.is-selected");
      if (cur) state.selectedIndex = items.indexOf(cur);
    }
    state.hoverLocked = true;
    selectIndex((state.selectedIndex + 1) % items.length);
  });

  btnSelect?.addEventListener("click", (e) => {
    e.preventDefault();
    const items = getNavItems();
    if (state.selectedIndex >= 0 && state.selectedIndex < items.length) {
      const cur = items[state.selectedIndex];
      if (cur?.href) window.location.href = cur.href;
    }
  });

  btnClear?.addEventListener("click", (e) => {
    e.preventDefault();
    if ((input?.value || "").trim()) {
      input.value = "";
      state.q = "";
      state.page = 0;
      setActiveTab("All");
      showPopular();
      input?.focus();
    } else {
      closeBtn?.click();
    }
  });

  setActiveTab("All");
  showPopular();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAlgoliaSearch);
  } else {
    initAlgoliaSearch();
  }
})();


(() => {
  const wrap = document.querySelector('.search__wrap');
  if (!wrap) return;

  const input = wrap.querySelector('#algolia-search-input');

  // Prevent mobile zoom on input focus (iOS zooms when font-size < 16px)
  if (input) input.style.fontSize = '16px';

  const lock = (on) => {
    if (on) {
      document.body.dataset.scrollPosition = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.top = `-${document.body.dataset.scrollPosition}px`;
      if (input) input.focus({ preventScroll: true });
    } else {
      const scrollY = document.body.dataset.scrollPosition || '0';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
      window.scrollTo(0, parseInt(scrollY, 10));
    }
  };

  const isOpen = () => {
    const cs = getComputedStyle(wrap);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0';
  };

  let wasOpen = isOpen();
  lock(wasOpen);

  let mutationQueued = false;
  const handleMutation = () => {
    const nowOpen = isOpen();
    if (nowOpen !== wasOpen) {
      lock(nowOpen);
      wasOpen = nowOpen;
    }
    mutationQueued = false;
  };
  const mo = new MutationObserver(() => {
    if (mutationQueued) return;
    mutationQueued = true;
    requestAnimationFrame(handleMutation);
  });
  mo.observe(wrap, { attributes: true, attributeFilter: ['style', 'class'] });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') lock(false);
  });
})();

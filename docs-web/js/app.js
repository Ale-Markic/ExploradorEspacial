/* ============================================================================
 * Explorador Espacial — Lógica de interfaz, búsqueda, filtros y KaTeX offline
 * Sin fetch(), sin módulos ES (100 % compatible con file:// y http://)
 * ========================================================================== */

(function () {
  "use strict";

  var DATA = window.EXPLORADOR_DOCS;
  if (!DATA || !Array.isArray(DATA.entries)) {
    return;
  }

  var state = {
    query: "",
    category: "all",
    status: "all",
    chapter: "all"
  };

  var els = {
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    themeBtn: document.getElementById("theme-toggle"),
    themeLabel: document.getElementById("theme-label"),
    menuBtn: document.getElementById("menu-toggle"),
    sidebar: document.getElementById("sidebar"),
    backdrop: document.getElementById("sidebar-backdrop"),
    catList: document.getElementById("category-list"),
    statusPills: document.getElementById("status-pills"),
    chapterPills: document.getElementById("chapter-pills"),
    indexList: document.getElementById("entry-index"),
    entriesContainer: document.getElementById("entries-container"),
    resultsCount: document.getElementById("results-count"),
    resetBtn: document.getElementById("reset-filters"),
    kpiTotal: document.getElementById("kpi-total"),
    kpiVerified: document.getElementById("kpi-verified"),
    kpiPending: document.getElementById("kpi-pending"),
    kpiPngs: document.getElementById("kpi-pngs")
  };

  var categoryMap = {};
  DATA.categories.forEach(function (c) {
    categoryMap[c.id] = c;
  });

  var entryMap = {};
  DATA.entries.forEach(function (e) {
    entryMap[e.id] = e;
  });

  /* ---------- Utilities ---------- */
  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function buildSearchHaystack(entry) {
    var parts = [
      entry.id,
      entry.title,
      entry.symbolLatex,
      entry.definition,
      entry.grounded,
      (entry.tags || []).join(" "),
      (entry.sources || []).join(" "),
      categoryMap[entry.category] ? categoryMap[entry.category].name : ""
    ];
    (entry.formulas || []).forEach(function (f) {
      parts.push(f.label || "", f.latex || "");
    });
    (entry.variables || []).forEach(function (v) {
      parts.push(v.symbol || "", v.meaning || "", v.unit || "");
    });
    (entry.tables || []).forEach(function (t) {
      parts.push(t.title || "", (t.headers || []).join(" "));
      (t.rows || []).forEach(function (r) {
        parts.push(r.join(" "));
      });
    });
    (entry.pending || []).forEach(function (p) {
      parts.push(p.scope || "", p.text || "");
    });
    return normalizeText(parts.join(" "));
  }

  var searchIndex = {};
  DATA.entries.forEach(function (entry) {
    searchIndex[entry.id] = buildSearchHaystack(entry);
  });

  function hasPending(entry) {
    return entry.status === "pendiente" || (entry.pending && entry.pending.length > 0);
  }

  function matchesChapter(entry, chap) {
    if (chap === "all") return true;
    if (chap === "cap1") return entry.chapter === "cap1" || entry.chapter === "cap1-2";
    if (chap === "cap2") return entry.chapter === "cap2" || entry.chapter === "cap1-2";
    return true;
  }

  function chapterLabel(ch) {
    if (ch === "cap1") return "Cap. 1 · Producto 1.0";
    if (ch === "cap2") return "Cap. 2 · Base Lunar";
    return "Cap. 1 y 2";
  }

  function copyText(text, btn, defaultLabel) {
    function markCopied() {
      btn.classList.add("copied");
      var orig = defaultLabel || btn.textContent;
      btn.textContent = "Copiado";
      window.setTimeout(function () {
        btn.classList.remove("copied");
        btn.textContent = orig;
      }, 1500);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(markCopied).catch(function () {
        fallbackCopy(text, markCopied);
      });
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, onDone) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch (_err) {
      /* Silencioso si el navegador bloquea copy en contexto restringido */
    }
    document.body.removeChild(ta);
  }

  function renderLatexInto(el, latex, displayMode) {
    if (typeof window.katex !== "undefined" && latex) {
      try {
        window.katex.render(latex, el, {
          displayMode: Boolean(displayMode),
          throwOnError: false,
          strict: "ignore"
        });
        return;
      } catch (_err) {
        /* Fallback a texto plano si algo fallara */
      }
    }
    el.textContent = latex || "";
  }

  function renderInlineMath(container) {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: "ignore"
      });
    }
  }

  /* ---------- Theme ---------- */
  function getStoredTheme() {
    try {
      return window.localStorage.getItem("explorador-docs-theme");
    } catch (_e) {
      return null;
    }
  }

  function setTheme(theme) {
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      els.themeLabel.textContent = "Modo oscuro";
      els.themeBtn.setAttribute("aria-pressed", "true");
    } else {
      document.documentElement.removeAttribute("data-theme");
      els.themeLabel.textContent = "Modo claro";
      els.themeBtn.setAttribute("aria-pressed", "false");
    }
    try {
      window.localStorage.setItem("explorador-docs-theme", theme);
    } catch (_e) {
      /* file:// puede restringir localStorage en algunos perfiles */
    }
  }

  /* ---------- KPIs ---------- */
  function renderKpis() {
    var total = DATA.entries.length;
    var pendingCount = DATA.entries.filter(hasPending).length;
    var verifiedCount = total - pendingCount;

    els.kpiTotal.textContent = String(total);
    els.kpiVerified.textContent = String(verifiedCount);
    els.kpiPending.textContent = String(pendingCount);
    els.kpiPngs.textContent = String(DATA.meta.verifiedFormulaPngsCount || 74);
  }

  /* ---------- Filtering ---------- */
  function getFilteredEntries() {
    var q = normalizeText(state.query).trim();
    var terms = q ? q.split(/\s+/) : [];

    return DATA.entries.filter(function (entry) {
      if (state.category !== "all" && entry.category !== state.category) {
        return false;
      }
      if (state.status === "verified" && hasPending(entry)) {
        return false;
      }
      if (state.status === "pending" && !hasPending(entry)) {
        return false;
      }
      if (!matchesChapter(entry, state.chapter)) {
        return false;
      }
      if (terms.length > 0) {
        var hay = searchIndex[entry.id];
        for (var i = 0; i < terms.length; i++) {
          if (hay.indexOf(terms[i]) === -1) {
            return false;
          }
        }
      }
      return true;
    });
  }

  /* ---------- Sidebar Renderers ---------- */
  function renderCategories() {
    els.catList.innerHTML = "";

    var allBtn = document.createElement("button");
    allBtn.type = "button";
    var isAllActive = state.category === "all";
    allBtn.className = "cat-btn" + (isAllActive ? " active" : "");
    allBtn.setAttribute("aria-pressed", isAllActive ? "true" : "false");
    allBtn.innerHTML =
      '<span>Todas las categorías</span><span class="cat-count">' +
      DATA.entries.length +
      "</span>";
    allBtn.addEventListener("click", function () {
      state.category = "all";
      closeMobileSidebar();
      renderAll();
    });
    els.catList.appendChild(allBtn);

    DATA.categories.forEach(function (cat) {
      var count = DATA.entries.filter(function (e) {
        return e.category === cat.id;
      }).length;

      var btn = document.createElement("button");
      btn.type = "button";
      var isCatActive = state.category === cat.id;
      btn.className = "cat-btn" + (isCatActive ? " active" : "");
      btn.setAttribute("aria-pressed", isCatActive ? "true" : "false");

      var labelSpan = document.createElement("span");
      labelSpan.textContent = cat.shortName;

      var countSpan = document.createElement("span");
      countSpan.className = "cat-count";
      countSpan.textContent = String(count);

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);

      btn.addEventListener("click", function () {
        state.category = cat.id;
        closeMobileSidebar();
        renderAll();
      });
      els.catList.appendChild(btn);
    });
  }

  function renderIndex(filtered) {
    els.indexList.innerHTML = "";
    if (filtered.length === 0) {
      var empty = document.createElement("div");
      empty.style.fontSize = "0.78rem";
      empty.style.color = "var(--text-muted)";
      empty.style.padding = "4px 8px";
      empty.textContent = "Sin coincidencias en el índice.";
      els.indexList.appendChild(empty);
      return;
    }

    filtered.forEach(function (entry) {
      var a = document.createElement("a");
      a.className = "index-link";
      a.href = "#" + entry.id;

      var dot = document.createElement("span");
      dot.className = "index-dot " + (hasPending(entry) ? "pending" : "verified");

      var txt = document.createElement("span");
      txt.textContent = entry.title;

      a.appendChild(dot);
      a.appendChild(txt);
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        closeMobileSidebar();
        jumpToEntry(entry.id);
      });
      els.indexList.appendChild(a);
    });
  }

  /* ---------- Entry Card Builder ---------- */
  function buildEntryCard(entry) {
    var isPending = hasPending(entry);
    var cat = categoryMap[entry.category];

    var article = document.createElement("article");
    article.className = "entry-card";
    article.id = entry.id;

    /* Header */
    var header = document.createElement("div");
    header.className = "entry-header";

    var headerMain = document.createElement("div");
    headerMain.style.minWidth = "0";
    headerMain.style.flex = "1";

    var badges = document.createElement("div");
    badges.className = "entry-badges";

    var catBadge = document.createElement("span");
    catBadge.className = "badge badge-cat";
    catBadge.textContent = cat ? cat.shortName : entry.category;
    badges.appendChild(catBadge);

    var chapBadge = document.createElement("span");
    chapBadge.className = "badge badge-chap";
    chapBadge.textContent = chapterLabel(entry.chapter);
    badges.appendChild(chapBadge);

    var statusBadge = document.createElement("span");
    statusBadge.className = "badge " + (isPending ? "badge-pending" : "badge-verified");
    statusBadge.textContent = isPending ? "Con pendiente" : "Verificado";
    badges.appendChild(statusBadge);

    var h2 = document.createElement("h2");
    h2.className = "entry-title";
    h2.textContent = entry.title;

    headerMain.appendChild(badges);
    headerMain.appendChild(h2);

    /* Action buttons */
    var actions = document.createElement("div");
    actions.className = "entry-actions";

    if (entry.formulas && entry.formulas.length > 0) {
      var allLatex = entry.formulas
        .map(function (f) {
          return f.latex;
        })
        .join("\n");
      var copyLatexBtn = document.createElement("button");
      copyLatexBtn.type = "button";
      copyLatexBtn.className = "action-btn";
      copyLatexBtn.textContent = "Copiar LaTeX";
      copyLatexBtn.title = "Copiar código LaTeX de esta entrada";
      copyLatexBtn.addEventListener("click", function () {
        copyText(allLatex, copyLatexBtn, "Copiar LaTeX");
      });
      actions.appendChild(copyLatexBtn);
    }

    var copyLinkBtn = document.createElement("button");
    copyLinkBtn.type = "button";
    copyLinkBtn.className = "action-btn";
    copyLinkBtn.textContent = "# Enlace";
    copyLinkBtn.title = "Copiar enlace directo #" + entry.id;
    copyLinkBtn.addEventListener("click", function () {
      var url = window.location.href.split("#")[0] + "#" + entry.id;
      try {
        window.history.replaceState(null, "", "#" + entry.id);
      } catch (_err) {
        window.location.hash = entry.id;
      }
      copyText(url, copyLinkBtn, "# Enlace");
    });
    actions.appendChild(copyLinkBtn);

    header.appendChild(headerMain);
    header.appendChild(actions);
    article.appendChild(header);

    /* Symbol chip */
    if (entry.symbolLatex) {
      var symChip = document.createElement("div");
      symChip.className = "symbol-chip";
      renderLatexInto(symChip, entry.symbolLatex, false);
      article.appendChild(symChip);
    }

    /* Technical definition */
    var defLabel = document.createElement("div");
    defLabel.className = "section-label";
    defLabel.textContent = "Definición técnica";
    article.appendChild(defLabel);

    var defP = document.createElement("p");
    defP.className = "entry-definition";
    defP.textContent = entry.definition;
    article.appendChild(defP);

    /* Formulas */
    if (entry.formulas && entry.formulas.length > 0) {
      var fLabel = document.createElement("div");
      fLabel.className = "section-label";
      fLabel.textContent =
        entry.formulas.length > 1 ? "Fórmulas verificadas" : "Fórmula verificada";
      article.appendChild(fLabel);

      var fStack = document.createElement("div");
      fStack.className = "formulas-stack";

      entry.formulas.forEach(function (f) {
        var box = document.createElement("div");
        box.className = "formula-box";

        var top = document.createElement("div");
        top.className = "formula-top";

        var cap = document.createElement("span");
        cap.className = "formula-caption";
        cap.textContent = f.label || "Ecuación";

        var miniCopy = document.createElement("button");
        miniCopy.type = "button";
        miniCopy.className = "formula-copy-mini";
        miniCopy.textContent = "LaTeX";
        miniCopy.title = "Copiar LaTeX de esta ecuación";
        miniCopy.addEventListener("click", function () {
          copyText(f.latex, miniCopy, "LaTeX");
        });

        top.appendChild(cap);
        top.appendChild(miniCopy);

        var mathDiv = document.createElement("div");
        mathDiv.className = "formula-math";
        renderLatexInto(mathDiv, f.latex, true);

        box.appendChild(top);
        box.appendChild(mathDiv);
        fStack.appendChild(box);
      });

      article.appendChild(fStack);
    }

    /* Variables table */
    if (entry.variables && entry.variables.length > 0) {
      var vWrap = document.createElement("div");
      vWrap.className = "table-wrap";

      var vTitle = document.createElement("div");
      vTitle.className = "table-title";
      vTitle.textContent = "Variables y constantes verificadas";
      vWrap.appendChild(vTitle);

      var vTable = document.createElement("table");
      vTable.className = "data-table";
      vTable.innerHTML =
        "<thead><tr><th>Símbolo</th><th>Significado</th><th>Valor / Unidades</th></tr></thead>";

      var vTbody = document.createElement("tbody");
      entry.variables.forEach(function (v) {
        var tr = document.createElement("tr");

        var tdSym = document.createElement("td");
        tdSym.className = "var-sym";
        renderLatexInto(tdSym, v.symbol, false);

        var tdMean = document.createElement("td");
        tdMean.textContent = v.meaning;

        var tdUnit = document.createElement("td");
        tdUnit.className = "var-unit";
        tdUnit.textContent = v.unit;

        tr.appendChild(tdSym);
        tr.appendChild(tdMean);
        tr.appendChild(tdUnit);
        vTbody.appendChild(tr);
      });

      vTable.appendChild(vTbody);
      vWrap.appendChild(vTable);
      article.appendChild(vWrap);
    }

    /* Verified reference tables */
    if (entry.tables && entry.tables.length > 0) {
      entry.tables.forEach(function (tbl) {
        var tWrap = document.createElement("div");
        tWrap.className = "table-wrap";

        if (tbl.title) {
          var tTitle = document.createElement("div");
          tTitle.className = "table-title";
          tTitle.textContent = tbl.title;
          tWrap.appendChild(tTitle);
        }

        var table = document.createElement("table");
        table.className = "data-table";

        var thead = document.createElement("thead");
        var headRow = document.createElement("tr");
        (tbl.headers || []).forEach(function (h) {
          var th = document.createElement("th");
          th.textContent = h;
          headRow.appendChild(th);
        });
        thead.appendChild(headRow);
        table.appendChild(thead);

        var tbody = document.createElement("tbody");
        (tbl.rows || []).forEach(function (row) {
          var tr = document.createElement("tr");
          row.forEach(function (cell) {
            var td = document.createElement("td");
            td.textContent = cell;
            tr.appendChild(td);
          });
          tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        tWrap.appendChild(table);
        article.appendChild(tWrap);
      });
    }

    /* Pending callouts (ZERO INVENTIONS) */
    if (entry.pending && entry.pending.length > 0) {
      entry.pending.forEach(function (p) {
        var pBox = document.createElement("div");
        pBox.className = "pending-box";

        var pHead = document.createElement("div");
        pHead.className = "pending-header";
        pHead.innerHTML =
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>' +
          "<span>Dato / Fórmula pendiente de verificación manual</span>";
        pBox.appendChild(pHead);

        if (p.scope) {
          var pScope = document.createElement("p");
          pScope.className = "pending-scope";
          pScope.textContent = "Alcance faltante en los documentos base: " + p.scope + ".";
          pBox.appendChild(pScope);
        }

        var pMsg = document.createElement("p");
        pMsg.className = "pending-verbatim";
        pMsg.textContent = p.text || DATA.meta.pendingMessage;
        pBox.appendChild(pMsg);

        article.appendChild(pBox);
      });
    }

    /* Grounded explanation */
    var gBox = document.createElement("div");
    gBox.className = "grounded-box";

    var gTitle = document.createElement("div");
    gTitle.className = "grounded-title";
    gTitle.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>' +
      "<span>Bajada a tierra — Impacto en Explorador Espacial</span>";

    var gText = document.createElement("p");
    gText.textContent = entry.grounded;

    gBox.appendChild(gTitle);
    gBox.appendChild(gText);
    article.appendChild(gBox);

    /* Footer: verified sources + related */
    var footer = document.createElement("div");
    footer.className = "entry-footer";

    var srcList = document.createElement("div");
    srcList.className = "sources-list";
    (entry.sources || []).forEach(function (src) {
      var item = document.createElement("div");
      item.className = "source-item";

      var tag = document.createElement("span");
      tag.className = "source-tag";
      tag.textContent = "FUENTE";

      var span = document.createElement("span");
      span.textContent = src;

      item.appendChild(tag);
      item.appendChild(span);
      srcList.appendChild(item);
    });
    footer.appendChild(srcList);

    if (entry.related && entry.related.length > 0) {
      var relRow = document.createElement("div");
      relRow.className = "related-row";

      var relLabel = document.createElement("span");
      relLabel.textContent = "Relacionados:";
      relRow.appendChild(relLabel);

      entry.related.forEach(function (relId) {
        var target = entryMap[relId];
        if (!target) return;
        var a = document.createElement("a");
        a.className = "related-chip";
        a.href = "#" + relId;
        a.textContent = target.title;
        a.addEventListener("click", function (ev) {
          ev.preventDefault();
          jumpToEntry(relId);
        });
        relRow.appendChild(a);
      });
      footer.appendChild(relRow);
    }

    article.appendChild(footer);

    /* Render inline $...$ inside definition and grounded explanation */
    renderInlineMath(defP);
    renderInlineMath(gText);

    return article;
  }

  /* ---------- Render Main List ---------- */
  function renderEntries(filtered) {
    els.entriesContainer.innerHTML = "";

    var total = DATA.entries.length;
    els.resultsCount.innerHTML =
      "Mostrando <strong>" + filtered.length + "</strong> de <strong>" + total + "</strong> entradas";

    var hasActiveFilters =
      state.query.trim() !== "" ||
      state.category !== "all" ||
      state.status !== "all" ||
      state.chapter !== "all";
    els.resetBtn.style.display = hasActiveFilters ? "inline-flex" : "none";

    if (filtered.length === 0) {
      var empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML =
        "<h3>No se encontraron entradas con esos filtros</h3>" +
        "<p>Probá con otro término de búsqueda (ej. Tsiolkovski, Sutton-Graves, Jolt, SOI, Al-Li) o limpiá los filtros activos.</p>";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "reset-btn";
      btn.textContent = "Restablecer filtros";
      btn.addEventListener("click", resetFilters);
      empty.appendChild(btn);

      els.entriesContainer.appendChild(empty);
      return;
    }

    var frag = document.createDocumentFragment();
    filtered.forEach(function (entry) {
      frag.appendChild(buildEntryCard(entry));
    });
    els.entriesContainer.appendChild(frag);
  }

  function syncPillStates() {
    var statusButtons = els.statusPills.querySelectorAll("[data-status]");
    statusButtons.forEach(function (b) {
      var isActive = b.getAttribute("data-status") === state.status;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    var chapButtons = els.chapterPills.querySelectorAll("[data-chapter]");
    chapButtons.forEach(function (b) {
      var isActive = b.getAttribute("data-chapter") === state.chapter;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    els.searchClear.classList.toggle("visible", state.query.length > 0);
  }

  function renderAll() {
    var filtered = getFilteredEntries();
    syncPillStates();
    renderCategories();
    renderIndex(filtered);
    renderEntries(filtered);
  }

  function resetFilters() {
    state.query = "";
    state.category = "all";
    state.status = "all";
    state.chapter = "all";
    els.searchInput.value = "";
    renderAll();
  }

  function highlightCard(id) {
    var prev = document.querySelectorAll(".entry-card.is-highlighted");
    prev.forEach(function (el) {
      el.classList.remove("is-highlighted");
    });
    var card = document.getElementById(id);
    if (card) {
      card.classList.add("is-highlighted");
      window.setTimeout(function () {
        card.classList.remove("is-highlighted");
      }, 2200);
    }
  }

  var isInternalHashUpdate = false;

  function jumpToEntry(id, opts) {
    if (!entryMap[id]) return;
    var updateHash = !opts || opts.updateHash !== false;
    if (!document.getElementById(id)) {
      resetFilters();
    }
    var card = document.getElementById(id);
    if (card) {
      if (updateHash && window.location.hash !== "#" + id) {
        try {
          window.history.replaceState(null, "", "#" + id);
        } catch (_err) {
          isInternalHashUpdate = true;
          window.location.hash = id;
          window.setTimeout(function () {
            isInternalHashUpdate = false;
          }, 0);
        }
      }
      card.scrollIntoView({ behavior: "smooth", block: "start" });
      highlightCard(id);
    }
  }

  function handleHashNavigation() {
    if (isInternalHashUpdate) return;
    if (!window.location.hash || window.location.hash.length <= 1) return;
    var raw = window.location.hash.slice(1);
    var targetId = raw;
    try {
      targetId = decodeURIComponent(raw);
    } catch (_err) {
      targetId = raw;
    }
    if (entryMap[targetId]) {
      jumpToEntry(targetId, { updateHash: false });
    }
  }

  /* ---------- Mobile Drawer ---------- */
  function openMobileSidebar() {
    els.sidebar.classList.add("open");
    els.backdrop.classList.add("open");
    els.menuBtn.setAttribute("aria-expanded", "true");
  }

  function closeMobileSidebar() {
    els.sidebar.classList.remove("open");
    els.backdrop.classList.remove("open");
    els.menuBtn.setAttribute("aria-expanded", "false");
  }

  /* ---------- Event Wiring ---------- */
  function init() {
    var savedTheme = getStoredTheme();
    setTheme(savedTheme === "light" ? "light" : "dark");

    renderKpis();
    renderAll();

    els.searchInput.addEventListener("input", function () {
      state.query = els.searchInput.value;
      renderAll();
    });

    els.searchClear.addEventListener("click", function () {
      state.query = "";
      els.searchInput.value = "";
      els.searchInput.focus();
      renderAll();
    });

    els.statusPills.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-status]");
      if (!btn) return;
      state.status = btn.getAttribute("data-status");
      closeMobileSidebar();
      renderAll();
    });

    els.chapterPills.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-chapter]");
      if (!btn) return;
      state.chapter = btn.getAttribute("data-chapter");
      closeMobileSidebar();
      renderAll();
    });

    els.resetBtn.addEventListener("click", resetFilters);

    els.themeBtn.addEventListener("click", function () {
      var isLight = document.documentElement.getAttribute("data-theme") === "light";
      setTheme(isLight ? "dark" : "light");
    });

    els.menuBtn.addEventListener("click", function () {
      if (els.sidebar.classList.contains("open")) {
        closeMobileSidebar();
      } else {
        openMobileSidebar();
      }
    });

    els.backdrop.addEventListener("click", closeMobileSidebar);

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "/" && document.activeElement !== els.searchInput) {
        ev.preventDefault();
        els.searchInput.focus();
      } else if (ev.key === "Escape") {
        if (els.sidebar.classList.contains("open")) {
          closeMobileSidebar();
        } else if (document.activeElement === els.searchInput && state.query) {
          state.query = "";
          els.searchInput.value = "";
          renderAll();
        }
      }
    });

    /* Deep link support on initial load and hashchange */
    window.addEventListener("hashchange", handleHashNavigation);
    if (window.location.hash && window.location.hash.length > 1) {
      window.setTimeout(handleHashNavigation, 80);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

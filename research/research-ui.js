/* ==========================================================================
   Independent Research Hub — Decoupled Self-Study Module
   Strictly separated from DMA A1 Course data, mastery stats, and exam scores.
   Views:
     - "research-visual"   : DK German-English Bilingual Visual Dictionary
     - "research-spektrum" : Spektrum Deutsch A1+ (Kapitel 1–12)
     - "research-grammar"  : Independent Grammar Research Library & Quiz
   ========================================================================== */
(function () {
  const rState = {
    // Visual Dictionary
    vdManifest: null,
    vdLoading: false,
    vdError: null,
    vdPriority: "all", // "all" | "core"
    vdThemeSlug: null,
    vdThemeCache: {},
    vdTopicSlug: null,
    vdMode: "page", // "page" | "cards"
    vdMask: false,

    // Spektrum A1+
    spChapterId: null,
    spTab: "nouns", // "nouns" | "verbs" | "expressions" | "grammar"
    spMastered: new Set(JSON.parse(localStorage.getItem("spektrum_a1_mastery_v1") || "[]")),

    // Grammar Research
    grMode: "guides", // "guides" | "quiz"
    grFilter: "all", // "all" | "gaps" | "A1" | "A1+"
    grCategory: "all",
    grQuizFilter: "all", // "all" | "gaps"
    grQuizDeck: [],
    grQuizIdx: 0,
    grQuizChoice: null,
    grQuizStats: JSON.parse(
      localStorage.getItem("grammar_research_progress_v1") || '{"correct":0,"total":0,"answered":{}}'
    )
  };

  function api() {
    return (
      window.StudyHubAPI || {
        speakDE: (txt) => {
          if (!("speechSynthesis" in window)) return;
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(txt);
          u.lang = "de-DE";
          window.speechSynthesis.speak(u);
        },
        showToast: () => {},
        copyGerman: () => {},
        esc: (s) =>
          String(s ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
      }
    );
  }

  function esc(s) {
    return api().esc(s);
  }

  function artClass(art) {
    if (art === "der") return "art-der";
    if (art === "das") return "art-das";
    if (art === "die") return "art-die";
    return "g-p";
  }

  function getSpektrumChapters() {
    return (window.SPEKTRUM_A1_CHAPTERS || []).slice().sort((a, b) => (a.num || 0) - (b.num || 0));
  }

  function getGrammarTopics() {
    return window.GRAMMAR_RESEARCH_TOPICS || [];
  }

  function getGrammarBank() {
    return window.GRAMMAR_RESEARCH_EXAM_BANK || [];
  }

  function saveSpMastered() {
    localStorage.setItem("spektrum_a1_mastery_v1", JSON.stringify([...rState.spMastered]));
  }

  function saveGrProgress() {
    localStorage.setItem("grammar_research_progress_v1", JSON.stringify(rState.grQuizStats));
  }

  function spItemKey(chId, type, label) {
    return `${chId}:${type}:${label}`;
  }

  function getSpStats(ch) {
    let total = 0;
    let learned = 0;
    for (const n of ch.nouns || []) {
      total++;
      if (rState.spMastered.has(spItemKey(ch.id, "noun", n.sg))) learned++;
    }
    for (const v of ch.verbs || []) {
      total++;
      if (rState.spMastered.has(spItemKey(ch.id, "verb", v.inf))) learned++;
    }
    return { learned, total, pct: total ? Math.round((learned / total) * 100) : 0 };
  }

  // =========================================================================
  // SIDEBAR NAV
  // =========================================================================
  function renderNav(activeView) {
    const el = document.getElementById("nav-research");
    if (!el) return;
    const spCount = getSpektrumChapters().length;
    const grCount = getGrammarTopics().length;

    el.innerHTML = `
      <button class="nav-btn ${activeView === "research-visual" ? "active" : ""}" data-view="research-visual">
        <span class="nav-icon">🖼️</span>
        <span class="nav-text">Visual Dictionary<span class="nav-sub">DK Bilingual · Click to Hear</span></span>
      </button>
      <button class="nav-btn ${activeView === "research-spektrum" ? "active" : ""}" data-view="research-spektrum">
        <span class="nav-icon">📘</span>
        <span class="nav-text">Spektrum A1+<span class="nav-sub">${spCount ? `${spCount} Chapters · Self-Study` : "12 Chapters · Self-Study"}</span></span>
      </button>
      <button class="nav-btn ${activeView === "research-grammar" ? "active" : ""}" data-view="research-grammar">
        <span class="nav-icon">📐</span>
        <span class="nav-text">Grammar Research<span class="nav-sub">${grCount ? `${grCount} Guides &amp; Quiz` : "Reference &amp; A1 Gaps"}</span></span>
      </button>
    `;
  }

  // =========================================================================
  // MAIN ROUTER
  // =========================================================================
  function renderView(root, view, searchQuery = "") {
    const q = (searchQuery || "").trim().toLowerCase();
    if (view === "research-visual") {
      renderVisualDict(root, q);
    } else if (view === "research-spektrum") {
      renderSpektrum(root, q);
    } else if (view === "research-grammar") {
      renderGrammarResearch(root, q);
    }
  }

  // =========================================================================
  // 1. DK BILINGUAL VISUAL DICTIONARY
  // =========================================================================
  async function loadVdManifest(root, q) {
    if (rState.vdManifest || rState.vdLoading) return;
    rState.vdLoading = true;
    rState.vdError = null;
    try {
      const resp = await fetch("research/visual-dict/manifest.json");
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      rState.vdManifest = Array.isArray(data) ? { themes: data } : data;
    } catch (err) {
      rState.vdError = err.message || "Could not load Visual Dictionary manifest.";
    } finally {
      rState.vdLoading = false;
      renderVisualDict(root, q);
    }
  }

  async function loadVdTheme(slug, root, q) {
    if (rState.vdThemeCache[slug]) return;
    rState.vdLoading = true;
    rState.vdError = null;
    try {
      const resp = await fetch(`research/visual-dict/data/${encodeURIComponent(slug)}.json`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      rState.vdThemeCache[slug] = await resp.json();
    } catch (err) {
      rState.vdError = err.message || `Could not load theme "${slug}".`;
    } finally {
      rState.vdLoading = false;
      renderVisualDict(root, q);
    }
  }

  function renderVisualDict(root, q) {
    if (!rState.vdManifest) {
      if (!rState.vdLoading && !rState.vdError) {
        loadVdManifest(root, q);
      }
      root.innerHTML = `
        <div class="res-hero">
          <span class="res-kicker">🔬 Independent Research · Separate from DMA A1</span>
          <h2>DK Bilingual Visual Dictionary</h2>
          <p>${
            rState.vdError
              ? `⚠️ ${esc(rState.vdError)} (Make sure you are viewing via local HTTP server, not file://.)`
              : "Loading illustrated themes and vocabulary index…"
          }</p>
        </div>
      `;
      return;
    }

    const themes = rState.vdManifest.themes || [];

    // Theme Detail View
    if (rState.vdThemeSlug) {
      const themeData = rState.vdThemeCache[rState.vdThemeSlug];
      if (!themeData) {
        if (!rState.vdLoading && !rState.vdError) {
          loadVdTheme(rState.vdThemeSlug, root, q);
        }
        root.innerHTML = `
          <div class="res-hero">
            <button class="res-btn-back" id="vdBackThemes">← All Themes</button>
            <h2 style="margin-top:12px;">Loading theme…</h2>
          </div>
        `;
        const b = document.getElementById("vdBackThemes");
        if (b) b.addEventListener("click", () => { rState.vdThemeSlug = null; rState.vdTopicSlug = null; renderVisualDict(root, q); });
        return;
      }

      const topics = themeData.topics || [];
      if (!rState.vdTopicSlug || !topics.some((t) => t.slug === rState.vdTopicSlug)) {
        rState.vdTopicSlug = topics[0] ? topics[0].slug : null;
      }
      const activeTopic = topics.find((t) => t.slug === rState.vdTopicSlug) || topics[0];
      const allItems = activeTopic ? activeTopic.items || [] : [];
      const filteredItems = q
        ? allItems.filter(
            (it) =>
              (it.de || "").toLowerCase().includes(q) ||
              (it.en || "").toLowerCase().includes(q) ||
              (it.subtopic || "").toLowerCase().includes(q)
          )
        : allItems;

      root.innerHTML = `
        <div class="res-hero">
          <div class="res-hero-top">
            <div>
              <button class="res-btn-back" id="vdBackThemes">← All 15 Themes</button>
              <div style="margin-top:12px;">
                <span class="res-kicker">🖼️ Visual Dictionary · Click any word to hear German</span>
                <h2>${esc(themeData.deTitle || themeData.enTitle)} — ${esc(themeData.enTitle || "")}</h2>
                <p>Click any label directly on the illustrated page or switch to Word Cards to hear the German pronunciation using your selected audio speed.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="vd-topic-strip">
          ${topics
            .map(
              (t) => `
            <button class="vd-topic-chip ${t.slug === rState.vdTopicSlug ? "active" : ""}" data-vd-topic="${esc(t.slug)}">
              ${esc(t.deTitle || t.enTitle)} <small>${esc(t.enTitle || "")}</small>
            </button>
          `
            )
            .join("")}
        </div>

        <div class="res-toolbar">
          <div class="res-pills">
            <button class="res-pill ${rState.vdMode === "page" ? "active" : ""}" data-vd-mode="page">🖼️ Interactive Illustrated Page</button>
            <button class="res-pill ${rState.vdMode === "cards" ? "active" : ""}" data-vd-mode="cards">🃏 Bilingual Word Cards (${filteredItems.length})</button>
          </div>
          ${
            rState.vdMode === "page"
              ? `<div class="res-pills">
                   <button class="res-pill ${rState.vdMask ? "active" : ""}" id="vdMaskToggle">
                     ${rState.vdMask ? "🙈 Recall Mask: ON (hover/click to reveal)" : "👁️ Recall Mask: OFF"}
                   </button>
                 </div>`
              : ""
          }
        </div>

        ${
          !activeTopic
            ? `<div class="res-empty">No topics available in this theme.</div>`
            : rState.vdMode === "page"
            ? renderVdPagesHTML(activeTopic, filteredItems)
            : renderVdCardsHTML(filteredItems)
        }
      `;

      document.getElementById("vdBackThemes").addEventListener("click", () => {
        rState.vdThemeSlug = null;
        rState.vdTopicSlug = null;
        renderVisualDict(root, q);
      });

      root.querySelectorAll("[data-vd-topic]").forEach((btn) => {
        btn.addEventListener("click", () => {
          rState.vdTopicSlug = btn.dataset.vdTopic;
          renderVisualDict(root, q);
        });
      });

      root.querySelectorAll("[data-vd-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          rState.vdMode = btn.dataset.vdMode;
          renderVisualDict(root, q);
        });
      });

      const maskBtn = document.getElementById("vdMaskToggle");
      if (maskBtn) {
        maskBtn.addEventListener("click", () => {
          rState.vdMask = !rState.vdMask;
          renderVisualDict(root, q);
        });
      }

      bindSpeakButtons(root);
      return;
    }

    // Theme Grid Overview
    const totalTopics = themes.reduce((acc, t) => acc + (t.topicCount || (t.topics || []).length || 0), 0);
    const totalItems = themes.reduce((acc, t) => acc + (t.itemCount || 0), 0);

    const visibleThemes = themes.filter((t) => {
      if (rState.vdPriority === "core" && t.a1Priority !== "core") return false;
      if (!q) return true;
      const hay = [
        t.deTitle,
        t.enTitle,
        ...(t.topics || []).map((tp) => `${tp.deTitle || ""} ${tp.enTitle || ""}`)
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    root.innerHTML = `
      <div class="res-hero">
        <span class="res-kicker">🔬 Independent Research · Separate from DMA A1</span>
        <h2>DK German–English Bilingual Visual Dictionary</h2>
        <p>Illustrated everyday vocabulary across ${themes.length} themes. Open any topic to click words directly on the illustrated pages or browse word cards — every click plays German pronunciation.</p>
        <div class="res-stats-row">
          <span class="res-stat-pill">🗂️ <strong>${themes.length}</strong> Themes</span>
          <span class="res-stat-pill">📄 <strong>${totalTopics}</strong> Visual Topics</span>
          ${totalItems ? `<span class="res-stat-pill">🔊 <strong>${totalItems.toLocaleString()}</strong> Click-to-Hear Words</span>` : ""}
        </div>
      </div>

      <div class="res-toolbar">
        <div class="res-pills">
          <button class="res-pill ${rState.vdPriority === "all" ? "active" : ""}" data-vd-prio="all">All Themes (${themes.length})</button>
          <button class="res-pill ${rState.vdPriority === "core" ? "active" : ""}" data-vd-prio="core">A1 Core Themes (${themes.filter((t) => t.a1Priority === "core").length})</button>
        </div>
      </div>

      ${
        visibleThemes.length === 0
          ? `<div class="res-empty">No Visual Dictionary themes match "${esc(q)}".</div>`
          : `<div class="vd-theme-grid">
              ${visibleThemes
                .map(
                  (t) => `
                <button class="vd-theme-card" data-vd-theme="${esc(t.slug)}">
                  <div class="vd-theme-head">
                    <span class="vd-theme-icon">${esc(t.icon || "🖼️")}</span>
                    <span class="vd-priority-badge ${t.a1Priority === "core" ? "core" : "useful"}">${
                    t.a1Priority === "core" ? "A1 Core" : "Extended"
                  }</span>
                  </div>
                  <div class="vd-theme-de">${esc(t.deTitle || t.enTitle)}</div>
                  <div class="vd-theme-en">${esc(t.enTitle || "")}</div>
                  <div class="vd-theme-meta">${t.topicCount || (t.topics || []).length} topics${
                    t.itemCount ? ` · ${t.itemCount} words` : ""
                  }</div>
                </button>
              `
                )
                .join("")}
            </div>`
      }
    `;

    root.querySelectorAll("[data-vd-prio]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rState.vdPriority = btn.dataset.vdPrio;
        renderVisualDict(root, q);
      });
    });

    root.querySelectorAll("[data-vd-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rState.vdThemeSlug = btn.dataset.vdTheme;
        rState.vdTopicSlug = null;
        renderVisualDict(root, q);
      });
    });
  }

  function renderVdPagesHTML(topic, items) {
    const pages = topic.pages || [];
    if (!pages.length) {
      return renderVdCardsHTML(items);
    }

    return `
      <div class="vd-pages-stack">
        ${pages
          .map((pg) => {
            const pageItems = items.filter((it) => it.page === pg.pdfPage && it.bboxPct);
            return `
              <div class="vd-page-card">
                <div class="vd-page-meta">
                  <span><strong>${esc(topic.deTitle || topic.enTitle)}</strong> — Book p. ${esc(pg.bookPage ?? pg.pdfPage)}</span>
                  <span>🔊 ${pageItems.length} clickable German hotspots on this page</span>
                </div>
                <div class="vd-page-stage">
                  <img class="vd-page-img" src="${esc(pg.image)}" alt="${esc(topic.enTitle || topic.deTitle)}" loading="lazy" />
                  ${pageItems
                    .map((it) => {
                      const b = it.bboxPct;
                      const style = `left:${b.x}%;top:${b.y}%;width:${Math.max(b.w, 2.5)}%;height:${Math.max(b.h, 1.8)}%;`;
                      return `
                        <button
                          class="vd-hotspot ${rState.vdMask ? "mask-de" : ""}"
                          style="${style}"
                          data-res-speak="${esc(it.de)}"
                          title="${esc(it.de)} — ${esc(it.en)}"
                          aria-label="Pronounce ${esc(it.de)} (${esc(it.en)})"
                        >
                          <span class="vd-hotspot-tip">🔊 ${esc(it.de)} · ${esc(it.en)}</span>
                        </button>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderVdCardsHTML(items) {
    if (!items.length) {
      return `<div class="res-empty">No matching words in this topic.</div>`;
    }
    return `
      <div class="vd-word-grid">
        ${items
          .map(
            (it) => `
          <button class="vd-word-card" data-res-speak="${esc(it.de)}" title="Click to hear German pronunciation">
            <div class="vd-word-top">
              ${it.art ? `<span class="${artClass(it.art)}" style="font-size:11px;padding:1px 6px;border-radius:6px;">${esc(it.art)}</span>` : `<span style="font-size:11px;color:var(--text-soft);">${esc(it.pos || "word")}</span>`}
              <span style="font-size:13px;">🔊</span>
            </div>
            <div class="vd-word-de">${esc(it.de)}</div>
            <div class="vd-word-en">${esc(it.en)}</div>
            ${it.subtopic ? `<div class="vd-word-sub">${esc(it.subtopic)}</div>` : ""}
          </button>
        `
          )
          .join("")}
      </div>
    `;
  }

  // =========================================================================
  // 2. SPEKTRUM DEUTSCH A1+
  // =========================================================================
  function renderSpektrum(root, q) {
    const chapters = getSpektrumChapters();
    if (!chapters.length) {
      root.innerHTML = `
        <div class="res-hero">
          <span class="res-kicker">🔬 Independent Research · Separate from DMA A1</span>
          <h2>Spektrum Deutsch A1+</h2>
          <p>Spektrum chapter data files are still being extracted or not yet loaded.</p>
        </div>
      `;
      return;
    }

    // Chapter Detail View
    if (rState.spChapterId) {
      const ch = chapters.find((c) => c.id === rState.spChapterId);
      if (!ch) {
        rState.spChapterId = null;
        renderSpektrum(root, q);
        return;
      }

      const st = getSpStats(ch);
      const nouns = (ch.nouns || []).filter(
        (n) =>
          !q ||
          (n.sg || "").toLowerCase().includes(q) ||
          (n.en || "").toLowerCase().includes(q) ||
          (n.cat || "").toLowerCase().includes(q)
      );
      const verbs = (ch.verbs || []).filter(
        (v) =>
          !q ||
          (v.inf || "").toLowerCase().includes(q) ||
          (v.en || "").toLowerCase().includes(q) ||
          (v.type || "").toLowerCase().includes(q)
      );
      const expressions = (ch.expressions || []).filter(
        (e) =>
          !q ||
          (e.de || "").toLowerCase().includes(q) ||
          (e.en || "").toLowerCase().includes(q)
      );
      const grammar = (ch.grammar || []).filter(
        (g) =>
          !q ||
          (g.title || "").toLowerCase().includes(q) ||
          (g.explanation || "").toLowerCase().includes(q)
      );

      root.innerHTML = `
        <div class="res-hero">
          <button class="res-btn-back" id="spBackAll">← All 12 Spektrum Chapters</button>
          <div style="margin-top:12px;">
            <span class="res-kicker" style="color:${esc(ch.color || "var(--accent)")};">📘 Spektrum A1+ · ${esc(ch.code)} ${ch.bookPages ? `· Book pp. ${esc(ch.bookPages)}` : ""}</span>
            <h2>${esc(ch.icon || "📘")} ${esc(ch.title)}</h2>
            <p>${esc(ch.summary || ch.subtitle || "")}</p>
          </div>
          <div class="res-stats-row">
            <span class="res-stat-pill">🏷️ <strong>${(ch.nouns || []).length}</strong> Nouns</span>
            <span class="res-stat-pill">⚡ <strong>${(ch.verbs || []).length}</strong> Verbs</span>
            <span class="res-stat-pill">💬 <strong>${(ch.expressions || []).length}</strong> Expressions</span>
            <span class="res-stat-pill">📐 <strong>${(ch.grammar || []).length}</strong> Grammar Guides</span>
            <span class="res-stat-pill">✓ <strong>${st.pct}%</strong> Self-Study Learned (${st.learned}/${st.total})</span>
          </div>
        </div>

        <div class="res-toolbar">
          <div class="res-pills">
            <button class="res-pill ${rState.spTab === "nouns" ? "active" : ""}" data-sp-tab="nouns">Nouns (${nouns.length})</button>
            <button class="res-pill ${rState.spTab === "verbs" ? "active" : ""}" data-sp-tab="verbs">Verbs (${verbs.length})</button>
            <button class="res-pill ${rState.spTab === "expressions" ? "active" : ""}" data-sp-tab="expressions">Expressions (${expressions.length})</button>
            <button class="res-pill ${rState.spTab === "grammar" ? "active" : ""}" data-sp-tab="grammar">Grammar (${grammar.length})</button>
          </div>
        </div>

        ${renderSpTabHTML(ch, rState.spTab, { nouns, verbs, expressions, grammar })}
      `;

      document.getElementById("spBackAll").addEventListener("click", () => {
        rState.spChapterId = null;
        renderSpektrum(root, q);
      });

      root.querySelectorAll("[data-sp-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          rState.spTab = btn.dataset.spTab;
          renderSpektrum(root, q);
        });
      });

      root.querySelectorAll("[data-sp-master]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.spMaster;
          if (rState.spMastered.has(key)) rState.spMastered.delete(key);
          else rState.spMastered.add(key);
          saveSpMastered();
          renderSpektrum(root, q);
        });
      });

      bindSpeakButtons(root);
      return;
    }

    // Overview Grid of all 12 Spektrum chapters
    const totalNouns = chapters.reduce((s, c) => s + (c.nouns || []).length, 0);
    const totalVerbs = chapters.reduce((s, c) => s + (c.verbs || []).length, 0);
    const totalGrammar = chapters.reduce((s, c) => s + (c.grammar || []).length, 0);

    const visibleChapters = chapters.filter((ch) => {
      if (!q) return true;
      return (
        `${ch.code} ${ch.title} ${ch.subtitle || ""} ${ch.summary || ""}`.toLowerCase().includes(q) ||
        (ch.nouns || []).some((n) => `${n.sg} ${n.en}`.toLowerCase().includes(q)) ||
        (ch.verbs || []).some((v) => `${v.inf} ${v.en}`.toLowerCase().includes(q))
      );
    });

    root.innerHTML = `
      <div class="res-hero">
        <span class="res-kicker">🔬 Independent Research · Separate from DMA A1</span>
        <h2>Spektrum Deutsch A1+ (Kapitel 1–12)</h2>
        <p>Complete self-study curriculum from <em>Spektrum Deutsch A1+</em> (Schubert-Verlag), with its own isolated mastery tracking so your teacher's DMA A1 progress stays completely separate.</p>
        <div class="res-stats-row">
          <span class="res-stat-pill">📘 <strong>${chapters.length}</strong> Chapters</span>
          <span class="res-stat-pill">🏷️ <strong>${totalNouns}</strong> Nouns</span>
          <span class="res-stat-pill">⚡ <strong>${totalVerbs}</strong> Verbs</span>
          <span class="res-stat-pill">📐 <strong>${totalGrammar}</strong> Grammar Guides</span>
        </div>
      </div>

      ${
        visibleChapters.length === 0
          ? `<div class="res-empty">No Spektrum chapters match "${esc(q)}".</div>`
          : `<div class="sp-chapter-grid">
              ${visibleChapters
                .map((ch) => {
                  const st = getSpStats(ch);
                  return `
                    <button class="sp-chapter-card" data-sp-ch="${esc(ch.id)}">
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span class="sp-ch-code" style="color:${esc(ch.color || "var(--accent)")};">${esc(ch.code)}</span>
                        <span style="font-size:20px;">${esc(ch.icon || "📘")}</span>
                      </div>
                      <div class="sp-ch-title">${esc(ch.title)}</div>
                      <div class="sp-ch-sub">${esc(ch.subtitle || "")}</div>
                      <div class="sp-ch-counts">
                        <span>${(ch.nouns || []).length} nouns · ${(ch.verbs || []).length} verbs</span>
                        <strong style="color:${st.pct === 100 ? "var(--mastered)" : "var(--text)"};">${st.pct}%</strong>
                      </div>
                    </button>
                  `;
                })
                .join("")}
            </div>`
      }
    `;

    root.querySelectorAll("[data-sp-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rState.spChapterId = btn.dataset.spCh;
        rState.spTab = "nouns";
        renderSpektrum(root, q);
      });
    });
  }

  function renderSpTabHTML(ch, tab, data) {
    if (tab === "nouns") {
      if (!data.nouns.length) return `<div class="res-empty">No matching nouns.</div>`;
      return `
        <div class="res-noun-grid">
          ${data.nouns
            .map((n) => {
              const key = spItemKey(ch.id, "noun", n.sg);
              const done = rState.spMastered.has(key);
              const fullWord = n.art ? `${n.art} ${n.sg}` : n.sg;
              return `
                <div class="res-noun-card ${done ? "is-mastered" : ""}">
                  <div class="res-noun-head">
                    <div>
                      <span class="${artClass(n.art)}" style="font-size:11px;padding:1px 6px;border-radius:6px;margin-right:4px;">${esc(n.art || "")}</span>
                      <span class="res-noun-word">${esc(n.sg)}</span>
                    </div>
                    <div style="display:flex;gap:5px;">
                      <button class="res-mini-btn" data-res-speak="${esc(fullWord)}" title="Hear pronunciation">🔊</button>
                      <button class="res-mini-btn ${done ? "active" : ""}" data-sp-master="${esc(key)}" title="Mark learned">✓</button>
                    </div>
                  </div>
                  <div class="res-noun-en">${esc(n.en)}</div>
                  <div class="res-noun-cases">Pl: ${esc(n.pl || "—")} · Akk: ${esc(n.akk || "—")} · Dat: ${esc(n.dat || "—")}</div>
                  ${
                    n.ex
                      ? `<div class="res-noun-ex">
                           <span>${esc(n.ex)}</span>
                           <button class="res-mini-btn" data-res-speak="${esc(n.ex)}" title="Hear example">🔊</button>
                         </div>`
                      : ""
                  }
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    }

    if (tab === "verbs") {
      if (!data.verbs.length) return `<div class="res-empty">No matching verbs.</div>`;
      return `
        <div class="res-table-wrap">
          <table class="res-table">
            <thead>
              <tr>
                <th>Verb</th>
                <th>English</th>
                <th>ich / du / er</th>
                <th>wir / ihr / sie</th>
                <th>Prät. / Imp.</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${data.verbs
                .map((v) => {
                  const key = spItemKey(ch.id, "verb", v.inf);
                  const done = rState.spMastered.has(key);
                  return `
                    <tr>
                      <td>
                        <strong>${esc(v.inf)}</strong>
                        <div style="font-size:11px;color:var(--text-soft);">${esc(v.type || "")} ${v.caseGov && v.caseGov !== "—" ? `· ${esc(v.caseGov)}` : ""}</div>
                      </td>
                      <td>
                        ${esc(v.en)}
                        ${v.ex ? `<div style="font-size:11.5px;color:var(--text-soft);font-style:italic;margin-top:2px;">${esc(v.ex)}</div>` : ""}
                      </td>
                      <td style="font-family:var(--font-mono);font-size:12px;">${esc(v.ich)} / ${esc(v.du)} / ${esc(v.er)}</td>
                      <td style="font-family:var(--font-mono);font-size:12px;">${esc(v.wir)} / ${esc(v.ihr)} / ${esc(v.sie)}</td>
                      <td style="font-size:12px;">${esc(v.prt || "—")}<br><span style="color:var(--text-soft);">${esc(v.imp || "—")}</span></td>
                      <td>
                        <div style="display:flex;gap:5px;">
                          <button class="res-mini-btn" data-res-speak="${esc(v.ex || v.inf)}" title="Hear pronunciation">🔊</button>
                          <button class="res-mini-btn ${done ? "active" : ""}" data-sp-master="${esc(key)}" title="Mark learned">✓</button>
                        </div>
                      </td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    if (tab === "expressions") {
      if (!data.expressions.length) return `<div class="res-empty">No matching expressions.</div>`;
      return `
        <div class="gr-examples">
          ${data.expressions
            .map(
              (e) => `
            <div class="gr-ex-row">
              <div>
                <div class="gr-ex-de">${esc(e.de)}</div>
                <div class="gr-ex-en">${esc(e.en)} ${e.note ? `· <em>${esc(e.note)}</em>` : ""}</div>
              </div>
              <button class="res-mini-btn" data-res-speak="${esc(e.de)}" title="Hear German">🔊</button>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    // Grammar tab
    if (!data.grammar.length) return `<div class="res-empty">No matching grammar guides.</div>`;
    return `
      <div class="gr-topic-list">
        ${data.grammar
          .map(
            (g) => `
          <div class="gr-card">
            <div class="gr-card-head">
              <h3 class="gr-card-title">${esc(g.title)}</h3>
              ${g.badge ? `<span class="gr-badge cefr">${esc(g.badge)}</span>` : ""}
            </div>
            <p class="gr-summary">${g.explanation || ""}</p>
            ${
              g.table && g.table.headers
                ? `<div class="res-table-wrap">
                     <table class="res-table">
                       <thead><tr>${g.table.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
                       <tbody>${(g.table.rows || []).map((row) => `<tr>${row.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
                     </table>
                   </div>`
                : ""
            }
            ${g.tip ? `<div class="gr-tip">💡 ${g.tip}</div>` : ""}
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  // =========================================================================
  // 3. GRAMMAR RESEARCH LIBRARY & QUIZ
  // =========================================================================
  function initGrQuizDeck() {
    const bank = getGrammarBank();
    const filtered = bank.filter((item) => (rState.grQuizFilter === "gaps" ? item.dmaA1Gap : true));
    rState.grQuizDeck = filtered.slice().sort(() => Math.random() - 0.5);
    rState.grQuizIdx = 0;
    rState.grQuizChoice = null;
  }

  function renderGrammarResearch(root, q) {
    const topics = getGrammarTopics();
    const bank = getGrammarBank();

    if (!topics.length) {
      root.innerHTML = `
        <div class="res-hero">
          <span class="res-kicker">🔬 Independent Research · Separate from DMA A1</span>
          <h2>Grammar Research Library</h2>
          <p>Grammar Research dataset is still being built or not yet loaded.</p>
        </div>
      `;
      return;
    }

    const gapCount = topics.filter((t) => t.dmaA1Gap).length;
    const categories = ["all", ...new Set(topics.map((t) => t.category).filter(Boolean))];
    const acc = rState.grQuizStats.total
      ? Math.round((rState.grQuizStats.correct / rState.grQuizStats.total) * 100)
      : 0;

    root.innerHTML = `
      <div class="res-hero">
        <span class="res-kicker">🔬 Independent Research · Separate from DMA A1</span>
        <h2>German Grammar Research Library</h2>
        <p>Curated A1 &amp; A1+ grammar reference synthesized from <em>A Grammatik</em>, <em>Deutsche Grammatik Einfach Kompakt</em>, <em>Deutsch Grammatik</em>, and the <em>Grammatik aktiv</em> A1 checklist — highlighting gaps not covered in DMA A1.</p>
        <div class="res-stats-row">
          <span class="res-stat-pill">📐 <strong>${topics.length}</strong> Grammar Guides</span>
          <span class="res-stat-pill">✨ <strong>${gapCount}</strong> New vs. DMA A1</span>
          <span class="res-stat-pill">🎯 <strong>${bank.length}</strong> Practice Questions</span>
          ${rState.grQuizStats.total ? `<span class="res-stat-pill">📊 Quiz Accuracy: <strong>${acc}%</strong> (${rState.grQuizStats.correct}/${rState.grQuizStats.total})</span>` : ""}
        </div>
      </div>

      <div class="res-toolbar">
        <div class="res-pills">
          <button class="res-pill ${rState.grMode === "guides" ? "active" : ""}" data-gr-mode="guides">📖 Reference Guides</button>
          <button class="res-pill ${rState.grMode === "quiz" ? "active" : ""}" data-gr-mode="quiz">🎯 Grammar Quiz (${bank.length})</button>
        </div>
        ${
          rState.grMode === "guides"
            ? `<div class="res-pills">
                 <button class="res-pill ${rState.grFilter === "all" ? "active" : ""}" data-gr-filter="all">All (${topics.length})</button>
                 <button class="res-pill ${rState.grFilter === "gaps" ? "active" : ""}" data-gr-filter="gaps">✨ New vs. DMA A1 (${gapCount})</button>
                 <button class="res-pill ${rState.grFilter === "A1" ? "active" : ""}" data-gr-filter="A1">A1 Core</button>
                 <button class="res-pill ${rState.grFilter === "A1+" ? "active" : ""}" data-gr-filter="A1+">A1+ / A2 Bridge</button>
               </div>`
            : `<div class="res-pills">
                 <button class="res-pill ${rState.grQuizFilter === "all" ? "active" : ""}" data-gr-qfilter="all">All Questions</button>
                 <button class="res-pill ${rState.grQuizFilter === "gaps" ? "active" : ""}" data-gr-qfilter="gaps">✨ DMA A1 Gaps Only</button>
               </div>`
        }
      </div>

      ${
        rState.grMode === "guides"
          ? renderGrGuidesHTML(topics, categories, q)
          : renderGrQuizHTML()
      }
    `;

    root.querySelectorAll("[data-gr-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rState.grMode = btn.dataset.grMode;
        if (rState.grMode === "quiz" && !rState.grQuizDeck.length) initGrQuizDeck();
        renderGrammarResearch(root, q);
      });
    });

    root.querySelectorAll("[data-gr-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rState.grFilter = btn.dataset.grFilter;
        renderGrammarResearch(root, q);
      });
    });

    root.querySelectorAll("[data-gr-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rState.grCategory = btn.dataset.grCat;
        renderGrammarResearch(root, q);
      });
    });

    root.querySelectorAll("[data-gr-qfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rState.grQuizFilter = btn.dataset.grQfilter;
        initGrQuizDeck();
        renderGrammarResearch(root, q);
      });
    });

    root.querySelectorAll("[data-gr-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (rState.grQuizChoice !== null) return;
        const idx = Number(btn.dataset.grOpt);
        const item = rState.grQuizDeck[rState.grQuizIdx];
        rState.grQuizChoice = idx;
        rState.grQuizStats.total++;
        if (idx === item.answer) rState.grQuizStats.correct++;
        rState.grQuizStats.answered[item.id] = idx === item.answer;
        saveGrProgress();
        renderGrammarResearch(root, q);
      });
    });

    const nextBtn = document.getElementById("grQuizNext");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        rState.grQuizIdx = (rState.grQuizIdx + 1) % rState.grQuizDeck.length;
        rState.grQuizChoice = null;
        renderGrammarResearch(root, q);
      });
    }

    const reshuffleBtn = document.getElementById("grQuizShuffle");
    if (reshuffleBtn) {
      reshuffleBtn.addEventListener("click", () => {
        initGrQuizDeck();
        renderGrammarResearch(root, q);
      });
    }

    bindSpeakButtons(root);
  }

  function renderGrGuidesHTML(topics, categories, q) {
    const visible = topics.filter((t) => {
      if (rState.grFilter === "gaps" && !t.dmaA1Gap) return false;
      if (rState.grFilter === "A1" && t.cefr !== "A1") return false;
      if (rState.grFilter === "A1+" && t.cefr === "A1") return false;
      if (rState.grCategory !== "all" && t.category !== rState.grCategory) return false;
      if (q) {
        const hay = `${t.title} ${t.label || ""} ${t.summary || ""} ${t.category || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return `
      <div class="res-pills" style="margin-bottom:16px;">
        ${categories
          .map(
            (cat) => `
          <button class="res-pill ${rState.grCategory === cat ? "active" : ""}" data-gr-cat="${esc(cat)}">
            ${cat === "all" ? "All Categories" : esc(cat)}
          </button>
        `
          )
          .join("")}
      </div>

      ${
        visible.length === 0
          ? `<div class="res-empty">No grammar guides match your filter.</div>`
          : `<div class="gr-topic-list">
              ${visible
                .map(
                  (t) => `
                <article class="gr-card">
                  <div class="gr-card-head">
                    <h3 class="gr-card-title"><span>${esc(t.icon || "📐")}</span> ${esc(t.title)}</h3>
                    <div class="gr-badges">
                      ${t.dmaA1Gap ? `<span class="gr-badge gap">✨ New vs. DMA A1</span>` : ""}
                      <span class="gr-badge cefr">${esc(t.cefr || "A1")}</span>
                      ${t.category ? `<span class="gr-badge">${esc(t.category)}</span>` : ""}
                    </div>
                  </div>
                  <p class="gr-summary">${t.summary || ""}</p>
                  ${(t.tables || [])
                    .map(
                      (tb) => `
                    ${tb.caption ? `<div class="gr-table-caption">${esc(tb.caption)}</div>` : ""}
                    <div class="res-table-wrap">
                      <table class="res-table">
                        <thead><tr>${(tb.headers || []).map((h) => `<th>${h}</th>`).join("")}</tr></thead>
                        <tbody>${(tb.rows || []).map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
                      </table>
                    </div>
                  `
                    )
                    .join("")}
                  ${
                    (t.examples || []).length
                      ? `<div class="gr-examples">
                           ${t.examples
                             .map(
                               (ex) => `
                             <div class="gr-ex-row">
                               <div>
                                 <div class="gr-ex-de">${esc(ex.de)}</div>
                                 <div class="gr-ex-en">${esc(ex.en)}</div>
                               </div>
                               <button class="res-mini-btn" data-res-speak="${esc(ex.de)}" title="Hear German">🔊</button>
                             </div>
                           `
                             )
                             .join("")}
                         </div>`
                      : ""
                  }
                  ${t.tip ? `<div class="gr-tip">💡 ${t.tip}</div>` : ""}
                  ${
                    (t.sources || []).length
                      ? `<div class="gr-sources">Sources: ${t.sources.map((s) => `${esc(s.book)} (${esc(s.pages)})`).join(" · ")}</div>`
                      : ""
                  }
                </article>
              `
                )
                .join("")}
            </div>`
      }
    `;
  }

  function renderGrQuizHTML() {
    if (!rState.grQuizDeck.length) initGrQuizDeck();
    const item = rState.grQuizDeck[rState.grQuizIdx];
    if (!item) return `<div class="res-empty">No quiz questions available for this filter.</div>`;

    const answered = rState.grQuizChoice !== null;
    const completedSentence = item.q.replace("___", item.options[item.answer] || "");

    return `
      <div class="gr-quiz-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div class="gr-badges">
            <span class="gr-badge cefr">Question ${rState.grQuizIdx + 1} / ${rState.grQuizDeck.length}</span>
            ${item.dmaA1Gap ? `<span class="gr-badge gap">✨ DMA A1 Gap</span>` : ""}
            <span class="gr-badge">${esc(item.category || "Grammar")}</span>
          </div>
          <button class="res-mini-btn" id="grQuizShuffle">🔀 Shuffle</button>
        </div>

        <div class="gr-quiz-q">${esc(item.q)}</div>
        <div class="gr-quiz-en">${esc(item.en || "")}</div>

        <div class="gr-quiz-opts">
          ${(item.options || [])
            .map((opt, idx) => {
              let cls = "";
              if (answered) {
                if (idx === item.answer) cls = "correct";
                else if (idx === rState.grQuizChoice) cls = "wrong";
              }
              return `
                <button class="gr-quiz-opt ${cls}" data-gr-opt="${idx}" ${answered ? "disabled" : ""}>
                  ${esc(opt)}
                </button>
              `;
            })
            .join("")}
        </div>

        ${
          answered
            ? `<div class="gr-quiz-explain">
                 <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                   <strong>${rState.grQuizChoice === item.answer ? "✅ Correct!" : `❌ Answer: ${esc(item.options[item.answer])}`}</strong>
                   <button class="res-mini-btn" data-res-speak="${esc(completedSentence)}">🔊 Hear Sentence</button>
                 </div>
                 <div>${esc(item.explain || "")}</div>
                 <div style="margin-top:12px;">
                   <button class="res-pill active" id="grQuizNext">Next Question →</button>
                 </div>
               </div>`
            : ""
        }
      </div>
    `;
  }

  function bindSpeakButtons(root) {
    root.querySelectorAll("[data-res-speak]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (btn.classList.contains("mask-de")) {
          btn.classList.add("revealed");
        }
        api().speakDE(btn.dataset.resSpeak, btn);
      });
    });
  }

  window.ResearchHub = {
    renderNav,
    renderView
  };
})();

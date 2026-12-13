(function () {
  const data = window.F1_REG_DATA;
  if (!data) return;

  // 1. Render Headline Themes
  const themesGrid = document.getElementById("themes-grid");
  themesGrid.innerHTML = data.themes.map(t => `
    <article class="theme-card">
      <div class="theme-tag">${t.tag}</div>
      <h3>${t.title}</h3>
      <p>${t.summary}</p>
      <div class="theme-delta">${t.delta}</div>
    </article>
  `).join("");

  // 2. Initialize Interactive 3D CAD Viewer
  const canvas = document.getElementById("cad-canvas");
  const inspector = document.getElementById("cad-inspector");
  const viewer = new window.F1CADViewer(canvas, inspector);

  document.getElementById("cad-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".cad-tab");
    if (!btn) return;
    document.querySelectorAll(".cad-tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    viewer.setScene(btn.dataset.scene);
  });

  document.getElementById("cad-year-toggle").addEventListener("click", (e) => {
    const btn = e.target.closest(".mode-btn");
    if (!btn) return;
    document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    viewer.setMode(btn.dataset.mode);
  });

  document.getElementById("cad-reset-btn").addEventListener("click", () => {
    viewer.resetView();
  });

  const animBtn = document.getElementById("cad-animate-btn");
  animBtn.addEventListener("click", () => {
    const running = viewer.toggleAnimate();
    animBtn.textContent = running ? "⏯ Animate" : "▶ Paused";
  });

  // 3. Article-by-Article Explorer
  let activeCategory = "all";
  let activeImpact = "all";
  let searchQuery = "";
  const openCards = new Set(["c3-5-floor-shift", "c5-2-energy"]);

  const catTabsEl = document.getElementById("category-tabs");
  const listEl = document.getElementById("changes-list");
  const countEl = document.getElementById("results-count");

  function renderCategoryTabs() {
    catTabsEl.innerHTML = data.categories.map(c => {
      const count = c.id === "all"
        ? data.changes.length
        : data.changes.filter(ch => ch.category === c.id).length;
      return `<button class="cat-btn ${c.id === activeCategory ? "active" : ""}" data-cat="${c.id}">${c.label} (${count})</button>`;
    }).join("");
  }

  function getFilteredChanges() {
    const q = searchQuery.trim().toLowerCase();
    return data.changes.filter(ch => {
      if (activeCategory !== "all" && ch.category !== activeCategory) return false;
      if (activeImpact !== "all" && ch.impact !== activeImpact) return false;
      if (q) {
        const hay = [
          ch.article, ch.title, ch.summary, ch.how, ch.pages,
          ...ch.before, ...ch.after,
          (ch.crossRef && ch.crossRef.text) || "",
          (ch.paddockContext && (ch.paddockContext.text + " " + ch.paddockContext.teams.join(" "))) || ""
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderChanges() {
    const items = getFilteredChanges();
    countEl.textContent = `Showing ${items.length} of ${data.changes.length} grouped technical change blocks`;
    if (items.length === 0) {
      listEl.innerHTML = `<div class="change-card" style="padding:1.5rem;color:var(--text-muted)">No regulation changes match your current filter. Try clearing the search or switching domain.</div>`;
      return;
    }

    const catMap = Object.fromEntries(data.categories.map(c => [c.id, c.label]));
    listEl.innerHTML = items.map(ch => {
      const isOpen = openCards.has(ch.id);
      const impactLabel = ch.impact === "major" ? "Major" : ch.impact === "moderate" ? "Moderate" : "Refinement";
      return `
        <article class="change-card ${isOpen ? "open" : ""}" data-id="${ch.id}">
          <button class="change-head" type="button" aria-expanded="${isOpen}">
            <div class="change-head-left">
              <div class="change-meta">
                <span class="art-chip">${ch.article}</span>
                <span class="impact-chip impact-${ch.impact}">${impactLabel}</span>
                <span class="cat-chip">${catMap[ch.category] || ch.category}</span>
                <span class="page-chip">${ch.pages}</span>
              </div>
              <h3 class="change-title">${ch.title}</h3>
              <p class="change-summary">${ch.summary}</p>
            </div>
            <span class="chevron">▼</span>
          </button>
          <div class="change-body">
            <div class="diff-grid">
              <div class="diff-box diff-2026">
                <h4>2026 Spec (Issue 21)</h4>
                <ul>${ch.before.map(b => `<li>${b}</li>`).join("")}</ul>
              </div>
              <div class="diff-box diff-2027">
                <h4>2027 Spec (10 Dec 2026 Issues)</h4>
                <ul>${ch.after.map(a => `<li>${a}</li>`).join("")}</ul>
              </div>
            </div>
            <div class="how-box">
              <strong>How &amp; Why This Changes the Car / Operation</strong>
              ${ch.how}
            </div>
            ${ch.crossRef ? `
              <div class="crossref-box crossref-${ch.crossRef.type}">
                <strong>${ch.crossRef.type === "resolved" ? "Cross-Section Context (Audited)" : ch.crossRef.type === "lag" ? "Cross-Section Sync Gap (Sec B Iss 02)" : "Pending"}:</strong>
                ${ch.crossRef.text}
              </div>
            ` : ""}
            ${ch.paddockContext ? `
              <div class="paddock-box">
                <div class="paddock-head">
                  <strong>2026 Trackside Context · Teams &amp; Innovations Affected</strong>
                  <div class="paddock-teams">${ch.paddockContext.teams.map(t => `<span class="team-pill">${t}</span>`).join("")}</div>
                </div>
                <div class="paddock-body ${ch.paddockContext.img ? "has-img" : ""}">
                  <p>${ch.paddockContext.text}</p>
                  ${ch.paddockContext.img ? `
                    <figure class="paddock-fig">
                      <img src="${ch.paddockContext.img}" alt="${ch.paddockContext.imgCaption}" data-caption="${ch.paddockContext.imgCaption}" loading="lazy" onerror="this.closest('figure').style.display='none'">
                      <figcaption>${ch.paddockContext.imgCaption}</figcaption>
                    </figure>
                  ` : ""}
                </div>
              </div>
            ` : ""}
          </div>
        </article>
      `;
    }).join("");
  }

  catTabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-btn");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderCategoryTabs();
    renderChanges();
  });

  document.getElementById("impact-filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    document.querySelectorAll("#impact-filters .pill").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    activeImpact = btn.dataset.impact;
    renderChanges();
  });

  document.getElementById("search-input").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderChanges();
  });

  listEl.addEventListener("click", (e) => {
    const img = e.target.closest(".paddock-fig img");
    if (img) {
      openLightbox(img.src, img.dataset.caption || img.alt || "");
      return;
    }
    const head = e.target.closest(".change-head");
    if (!head) return;
    const card = head.closest(".change-card");
    const id = card.dataset.id;
    if (openCards.has(id)) {
      openCards.delete(id);
      card.classList.remove("open");
      head.setAttribute("aria-expanded", "false");
    } else {
      openCards.add(id);
      card.classList.add("open");
      head.setAttribute("aria-expanded", "true");
    }
  });

  document.getElementById("expand-all-btn").addEventListener("click", () => {
    getFilteredChanges().forEach(ch => openCards.add(ch.id));
    renderChanges();
  });

  document.getElementById("collapse-all-btn").addEventListener("click", () => {
    openCards.clear();
    renderChanges();
  });

  renderCategoryTabs();
  renderChanges();

  // 4. Render 2028 Roadmap Table & 2028 ADR / CFD Deep-Dive
  const roadmapBody = document.getElementById("roadmap-tbody");
  roadmapBody.innerHTML = data.roadmap2028.map(r => `
    <tr>
      <td><code>${r.article}</code></td>
      <td><strong>${r.param}</strong></td>
      <td class="v26">${r.y2026}</td>
      <td class="v27">${r.y2027}</td>
      <td class="v28">${r.y2028}</td>
      <td>${r.impact}</td>
    </tr>
  `).join("");

  const adrEl = document.getElementById("adr-deepdive");
  if (adrEl && data.adr2028DeepDive) {
    const adr = data.adr2028DeepDive;
    adrEl.innerHTML = `
      <div class="adr-header">
        <h3>${adr.title}</h3>
        <span class="adr-badge">${adr.badge}</span>
      </div>
      <p class="adr-intro">${adr.intro}</p>
      <div class="adr-cols">
        ${adr.columns.map(col => `
          <div class="adr-col">
            <h4>${col.heading}</h4>
            <ul>${col.items.map(i => `<li>${i}</li>`).join("")}</ul>
          </div>
        `).join("")}
      </div>
      <div class="adr-formula">${adr.formula}</div>
    `;
  }

  // 4b. Render 2027 Issue-to-Issue Revision Diff View (19 Oct -> 10 Dec 2026) & Sub-Tab Switcher
  const revContainer = document.getElementById("rev-dec10-content");
  if (revContainer && data.revisionDec10) {
    revContainer.innerHTML = data.revisionDec10.map(group => `
      <section class="rev-section-group">
        <h2 class="rev-section-title">
          ${group.section}
          <span class="rev-pill">${group.badge}</span>
        </h2>
        <div class="rev-grid">
          ${group.items.map(it => `
            <article class="rev-card">
              <div class="change-meta"><span class="art-chip">${it.art}</span></div>
              <h3>${it.title}</h3>
              <p>${it.desc}</p>
              <div class="rev-delta">${it.delta}</div>
            </article>
          `).join("")}
        </div>
      </section>
    `).join("");
  }

  const subRailTabs = document.getElementById("sub-rail-tabs");
  const viewLatest = document.getElementById("view-latest");
  const viewRevDec10 = document.getElementById("view-rev-dec10");
  if (subRailTabs && viewLatest && viewRevDec10) {
    subRailTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".sub-tab");
      if (!btn) return;
      subRailTabs.querySelectorAll(".sub-tab").forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const target = btn.dataset.view;
      viewLatest.hidden = target !== "latest";
      viewRevDec10.hidden = target !== "rev-dec10";
      if (target === "latest") {
        window.dispatchEvent(new Event("resize"));
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 5. Render Cross-Section Audit Checklist (Section B, F & D)
  const checklistGrid = document.getElementById("checklist-grid");
  checklistGrid.innerHTML = data.sportingFollowUps.map((item, idx) => {
    const st = item.status || "pending";
    const stText = st === "resolved" ? "✓ Audited · Resolved" : st === "lag" ? "⚠ Sec B Iss 02 Lag" : "Pending";
    const stCls = st === "resolved" ? "is-resolved" : st === "lag" ? "is-lag" : "";
    return `
    <article class="check-card status-${st}">
      <div class="check-top">
        <span class="check-ref">#${idx + 1} · ${item.ref}</span>
        <span class="check-status ${stCls}">${stText}</span>
      </div>
      <h3>${item.title}</h3>
      <div class="check-tech">Linked Technical Articles: ${item.techRef}</div>
      <p>${item.detail}</p>
    </article>
  `;
  }).join("");
  // 6. Image Lightbox Modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, caption) {
    if (!lightbox) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCap.textContent = caption;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  if (lightbox) {
    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
    });
  }
})();

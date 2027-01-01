(() => {
  const config = window.SITE_CONFIG || {};
  const jobs = Array.isArray(window.ORNEK_ILANLAR) ? window.ORNEK_ILANLAR : [];
  const STORAGE_KEY = "ankara_is_kaydedilenler_v1";

  const state = {
    query: "",
    district: "",
    type: "",
    category: "Tümü",
    savedIds: loadSaved(),
  };

  const ICONS = {
    whatsapp: `<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.94 11.94 0 0 0 5.85 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.52-8.41ZM12.06 21.84h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.69.97.98-3.6-.23-.37a9.86 9.86 0 0 1-1.51-5.28c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.87-9.95 9.87Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
    telegram: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    clock: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    bookmark: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`,
    bookmarkFilled: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>`,
  };

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveIds() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedIds));
    } catch {
      // Depolama devre dışıysa sessiz geç
    }
    updateSavedCounter();
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeTr(str) {
    return String(str ?? "")
      .toLocaleLowerCase("tr-TR")
      .trim();
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  function updateSavedCounter() {
    const el = document.getElementById("savedCount");
    if (el) el.textContent = String(state.savedIds.length);
  }

  function populateSelectsAndChips() {
    const districts = [...new Set(jobs.map((j) => j.ilce))].sort((a, b) =>
      a.localeCompare(b, "tr")
    );
    const select = document.getElementById("districtSelect");
    districts.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d;
      opt.textContent = d;
      select.appendChild(opt);
    });

    const categories = ["Tümü", ...new Set(jobs.map((j) => j.kategori))];
    const chipBar = document.getElementById("categoryChips");
    chipBar.innerHTML = categories
      .map(
        (cat) => `
          <button
            type="button"
            role="tab"
            class="chip ${cat === state.category ? "active" : ""}"
            aria-selected="${cat === state.category}"
            data-category="${escapeHtml(cat)}"
          >${escapeHtml(cat)}</button>
        `
      )
      .join("");

    chipBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.category = btn.dataset.category;
      chipBar.querySelectorAll(".chip").forEach((c) => {
        const active = c.dataset.category === state.category;
        c.classList.toggle("active", active);
        c.setAttribute("aria-selected", String(active));
      });
      renderJobs();
    });
  }

  function renderDistrictGrid() {
    const grid = document.getElementById("districtGrid");
    const counts = new Map();
    jobs.forEach((j) => {
      counts.set(j.ilce, (counts.get(j.ilce) || 0) + 1);
    });

    const extraDistricts = ["Mamak", "Altındağ", "Gölbaşı", "Pursaklar"];
    extraDistricts.forEach((d) => {
      if (!counts.has(d)) counts.set(d, 0);
    });

    const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    grid.innerHTML = entries
      .map(
        ([name, count]) => `
          <button type="button" class="district-card" data-pick-district="${escapeHtml(name)}">
            <div>
              <div class="district-name">${escapeHtml(name)}</div>
              <div class="district-count">${count > 0 ? `${count} örnek ilan` : "Kanallarımızda takip et"}</div>
            </div>
            ${ICONS.arrowRight}
          </button>
        `
      )
      .join("");

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pick-district]");
      if (!btn) return;
      const dist = btn.dataset.pickDistrict;
      const select = document.getElementById("districtSelect");
      if ([...select.options].some((o) => o.value === dist)) {
        state.district = dist;
        select.value = dist;
      } else {
        state.district = "";
        select.value = "";
        state.query = dist;
        document.getElementById("searchInput").value = dist;
      }
      renderJobs();
      document.getElementById("ilanlar").scrollIntoView({ behavior: "smooth" });
    });
  }

  function renderChannels() {
    const grid = document.getElementById("channelsGrid");
    const channels = (config.kanallar || []).filter((c) => c.aktif !== false);

    grid.innerHTML = channels
      .map((ch) => {
        const hasUrl = Boolean(ch.url && ch.url.trim());
        const icon = ICONS[ch.id] || ICONS.whatsapp;
        const actionHtml = hasUrl
          ? `<a href="${escapeHtml(ch.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-channel-${escapeHtml(ch.id)}">${escapeHtml(ch.butonMetni || "Git")}</a>`
          : `<button type="button" class="btn btn-channel-pending" data-pending-channel="${escapeHtml(ch.ad)}">Bağlantı Eklenecek</button>`;

        return `
          <article class="channel-card">
            <div class="channel-head">
              <span class="channel-icon ${escapeHtml(ch.id)}">${icon}</span>
              <span class="channel-tag ${hasUrl ? "" : "pending"}">${escapeHtml(hasUrl ? ch.etiket : "Yakında")}</span>
            </div>
            <div>
              <h3 class="channel-title">${escapeHtml(ch.ad)}</h3>
              <p class="channel-desc">${escapeHtml(ch.altBaslik)}</p>
            </div>
            ${actionHtml}
          </article>
        `;
      })
      .join("");

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pending-channel]");
      if (!btn) return;
      showToast(`${btn.dataset.pendingChannel} bağlantısı config.js dosyasından kolayca eklenebilir.`);
    });
  }

  function getFilteredJobs() {
    const q = normalizeTr(state.query);
    return jobs
      .filter((job) => {
        if (state.category !== "Tümü" && job.kategori !== state.category) return false;
        if (state.district && job.ilce !== state.district) return false;
        if (state.type && job.calismaSekli !== state.type) return false;
        if (q) {
          const hay = normalizeTr(
            `${job.baslik} ${job.firma} ${job.ilce} ${job.semt} ${job.kategori} ${job.ozet}`
          );
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => a.sira - b.sira);
  }

  function renderJobs() {
    const grid = document.getElementById("jobsGrid");
    const empty = document.getElementById("emptyState");
    const countEl = document.getElementById("resultsCount");
    const resetBtn = document.getElementById("resetFiltersBtn");

    const filtered = getFilteredJobs();
    const hasFilter =
      Boolean(state.query) ||
      Boolean(state.district) ||
      Boolean(state.type) ||
      state.category !== "Tümü";

    countEl.textContent = `${filtered.length} ilan gösteriliyor`;
    resetBtn.hidden = !hasFilter;

    if (filtered.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = filtered
      .map((job) => {
        const isSaved = state.savedIds.includes(job.id);
        return `
          <article class="job-card" data-job-id="${escapeHtml(job.id)}" tabindex="0" role="button" aria-label="${escapeHtml(job.baslik)} detaylarını aç">
            <div class="job-card-top">
              <div>
                <span class="job-category">${escapeHtml(job.kategori)}</span>
                <h3 class="job-title">${escapeHtml(job.baslik)}</h3>
                <p class="job-company">${escapeHtml(job.firma)}</p>
              </div>
              <button
                type="button"
                class="bookmark-btn ${isSaved ? "saved" : ""}"
                data-save-id="${escapeHtml(job.id)}"
                aria-label="${isSaved ? "Kaydedilenlerden çıkar" : "İlanı kaydet"}"
                aria-pressed="${isSaved}"
              >
                ${isSaved ? ICONS.bookmarkFilled : ICONS.bookmark}
              </button>
            </div>

            <div class="job-meta">
              <span>${ICONS.pin} ${escapeHtml(job.ilce)} · ${escapeHtml(job.semt)}</span>
              <span>${ICONS.clock} ${escapeHtml(job.calismaSekli)}</span>
            </div>

            <p class="job-summary">${escapeHtml(job.ozet)}</p>

            <div class="job-card-bottom">
              <span class="job-salary">${escapeHtml(job.maas)}</span>
              <span class="job-date">${escapeHtml(job.tarih)} · ${escapeHtml(job.saat)}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function resetFilters() {
    state.query = "";
    state.district = "";
    state.type = "";
    state.category = "Tümü";
    document.getElementById("searchInput").value = "";
    document.getElementById("districtSelect").value = "";
    document.getElementById("typeSelect").value = "";
    document.querySelectorAll("#categoryChips .chip").forEach((c) => {
      const active = c.dataset.category === "Tümü";
      c.classList.toggle("active", active);
      c.setAttribute("aria-selected", String(active));
    });
    renderJobs();
  }

  function toggleSave(jobId) {
    const idx = state.savedIds.indexOf(jobId);
    if (idx >= 0) {
      state.savedIds.splice(idx, 1);
      showToast("İlan kaydedilenlerden çıkarıldı.");
    } else {
      state.savedIds.push(jobId);
      showToast("İlan kaydedildi.");
    }
    saveIds();
    renderJobs();
    if (!document.getElementById("savedDrawer").hidden) {
      renderSavedDrawer();
    }
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    el.setAttribute("aria-hidden", "true");
    if (
      document.getElementById("jobModal").hidden &&
      document.getElementById("savedDrawer").hidden &&
      document.getElementById("postModal").hidden
    ) {
      document.body.style.overflow = "";
    }
  }

  function openJobDetail(jobId) {
    const job = jobs.find((j) => j.id === jobId);
    if (!job) return;
    const isSaved = state.savedIds.includes(job.id);
    const waChannel = (config.kanallar || []).find((c) => c.id === "whatsapp");
    const waUrl = waChannel?.url || "https://whatsapp.com/channel/0029VbCCa3SFSAsunUFUyH0v";

    const shareText = `${job.baslik} — ${job.firma} (${job.ilce} / ${job.semt}) | ${job.calismaSekli} | ${job.maas} — Ankara İş İlanları`;

    const body = document.getElementById("jobModalBody");
    body.innerHTML = `
      <span class="job-category">${escapeHtml(job.kategori)}</span>
      <h2 id="jobModalTitle" class="modal-title">${escapeHtml(job.baslik)}</h2>
      <p class="job-company" style="margin-top:6px; font-size:15px;">${escapeHtml(job.firma)}</p>

      <div class="job-meta" style="margin-top:14px;">
        <span>${ICONS.pin} ${escapeHtml(job.ilce)} · ${escapeHtml(job.semt)}</span>
        <span>${ICONS.clock} ${escapeHtml(job.calismaSekli)}</span>
      </div>

      <div class="detail-note" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <strong style="color:var(--ink);">Ücret / Yan Hak: ${escapeHtml(job.maas)}</strong>
        <span>${escapeHtml(job.tarih)} · ${escapeHtml(job.saat)}</span>
      </div>

      <p style="margin:18px 0 0; color:var(--ink-secondary);">${escapeHtml(job.ozet)}</p>

      <h3 style="margin:18px 0 0; font-family:var(--font-heading); font-size:15.5px;">Öne Çıkan Detaylar</h3>
      <ul class="detail-list">
        ${(job.detaylar || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>

      <div class="detail-note">${escapeHtml(job.basvuruNotu)}</div>

      <div class="detail-actions">
        <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
          ${ICONS.whatsapp}
          <span>WhatsApp Kanalına Git</span>
        </a>
        <button type="button" class="btn btn-outline" id="modalSaveBtn" data-modal-save="${escapeHtml(job.id)}">
          ${isSaved ? ICONS.bookmarkFilled : ICONS.bookmark}
          <span>${isSaved ? "Kaydedildi" : "Kaydet"}</span>
        </button>
        <button type="button" class="btn btn-ghost" id="modalShareBtn" data-share-text="${escapeHtml(shareText)}">
          Özeti Kopyala
        </button>
      </div>
    `;

    body.querySelector("#modalSaveBtn").addEventListener("click", () => {
      toggleSave(job.id);
      const nowSaved = state.savedIds.includes(job.id);
      const btn = body.querySelector("#modalSaveBtn");
      btn.innerHTML = `${nowSaved ? ICONS.bookmarkFilled : ICONS.bookmark}<span>${nowSaved ? "Kaydedildi" : "Kaydet"}</span>`;
    });

    body.querySelector("#modalShareBtn").addEventListener("click", (e) => {
      copyText(e.currentTarget.dataset.shareText, "İlan özeti panoya kopyalandı.");
    });

    openModal("jobModal");
  }

  function renderSavedDrawer() {
    const body = document.getElementById("savedDrawerBody");
    const savedJobs = jobs.filter((j) => state.savedIds.includes(j.id));

    if (savedJobs.length === 0) {
      body.innerHTML = `
        <div class="empty-state" style="padding:32px 18px;">
          <h3>Henüz kayıtlı ilan yok</h3>
          <p>Beğendiğiniz ilanların sağ üstündeki simgeye basarak burada saklayabilirsiniz.</p>
        </div>
      `;
      return;
    }

    body.innerHTML = savedJobs
      .map(
        (job) => `
          <div class="saved-item">
            <div style="cursor:pointer; flex:1;" data-open-saved="${escapeHtml(job.id)}">
              <h3>${escapeHtml(job.baslik)}</h3>
              <p>${escapeHtml(job.firma)} · ${escapeHtml(job.ilce)}</p>
              <p style="font-weight:600; color:var(--ink); margin-top:4px;">${escapeHtml(job.maas)}</p>
            </div>
            <button type="button" class="bookmark-btn saved" data-remove-saved="${escapeHtml(job.id)}" aria-label="Listeden kaldır">
              ${ICONS.bookmarkFilled}
            </button>
          </div>
        `
      )
      .join("");
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg);
    }
  }

  function setupEvents() {
    // Kaydırma gölgesi
    window.addEventListener("scroll", () => {
      document.getElementById("siteHeader").classList.toggle("scrolled", window.scrollY > 12);
    });

    // Arama & Filtreler
    const searchInput = document.getElementById("searchInput");
    const districtSelect = document.getElementById("districtSelect");
    const typeSelect = document.getElementById("typeSelect");

    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      renderJobs();
    });
    districtSelect.addEventListener("change", () => {
      state.district = districtSelect.value;
      renderJobs();
    });
    typeSelect.addEventListener("change", () => {
      state.type = typeSelect.value;
      renderJobs();
    });
    document.getElementById("searchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.query = searchInput.value;
      renderJobs();
      document.getElementById("ilanlar").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("resetFiltersBtn").addEventListener("click", resetFilters);
    document.getElementById("emptyResetBtn").addEventListener("click", resetFilters);

    // İlan kartları tıklama / kaydetme
    const jobsGrid = document.getElementById("jobsGrid");
    jobsGrid.addEventListener("click", (e) => {
      const saveBtn = e.target.closest("[data-save-id]");
      if (saveBtn) {
        e.stopPropagation();
        toggleSave(saveBtn.dataset.saveId);
        return;
      }
      const card = e.target.closest("[data-job-id]");
      if (card) openJobDetail(card.dataset.jobId);
    });
    jobsGrid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest("[data-job-id]");
      if (card && !e.target.closest("[data-save-id]")) {
        e.preventDefault();
        openJobDetail(card.dataset.jobId);
      }
    });

    // Kaydedilenler çekmecesi
    document.getElementById("openSavedBtn").addEventListener("click", () => {
      renderSavedDrawer();
      openModal("savedDrawer");
    });
    document.getElementById("savedDrawerBody").addEventListener("click", (e) => {
      const removeBtn = e.target.closest("[data-remove-saved]");
      if (removeBtn) {
        toggleSave(removeBtn.dataset.removeSaved);
        return;
      }
      const openBtn = e.target.closest("[data-open-saved]");
      if (openBtn) {
        closeModal("savedDrawer");
        openJobDetail(openBtn.dataset.openSaved);
      }
    });

    // İlan Ver modalı
    const openPost = () => openModal("postModal");
    document.getElementById("openPostModalBtn").addEventListener("click", openPost);
    document.getElementById("bannerPostBtn").addEventListener("click", openPost);

    document.getElementById("postJobForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("pfTitle").value.trim();
      const company = document.getElementById("pfCompany").value.trim();
      const district = document.getElementById("pfDistrict").value.trim();
      const type = document.getElementById("pfType").value;
      const salary = document.getElementById("pfSalary").value.trim() || "Görüşmede belirtilecektir";
      const contact = document.getElementById("pfContact").value.trim();
      const notes = document.getElementById("pfNotes").value.trim();

      const lines = [
        `ANKARA İŞ İLANI — ${title.toLocaleUpperCase("tr-TR")}`,
        `Firma: ${company}`,
        `Konum: ${district}`,
        `Çalışma Şekli: ${type}`,
        `Ücret / Haklar: ${salary}`,
      ];
      if (notes) lines.push(`Detaylar: ${notes}`);
      lines.push(`Başvuru / İletişim: ${contact}`);
      lines.push(`Paylaşım: @06is.ilanlari`);

      document.getElementById("generatedPostText").textContent = lines.join("\n");
      document.getElementById("generatedPreviewWrap").hidden = false;
      showToast("İlan metniniz hazırlandı!");
    });

    document.getElementById("copyPostBtn").addEventListener("click", () => {
      const text = document.getElementById("generatedPostText").textContent;
      copyText(text, "İlan metni panoya kopyalandı.");
    });

    // Modal kapatma
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ["jobModal", "savedDrawer", "postModal"].forEach(closeModal);
      }
    });
  }

  // Başlat
  document.getElementById("currentYear").textContent = String(new Date().getFullYear());
  updateSavedCounter();
  populateSelectsAndChips();
  renderDistrictGrid();
  renderChannels();
  renderJobs();
  setupEvents();
})();

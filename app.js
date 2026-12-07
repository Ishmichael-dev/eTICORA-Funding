/**
 * eTICORA Ltd — Interactive Behavior & Dynamic Rendering
 */

(function () {
  "use strict";

  const cfg = window.ETICORA_CONFIG;
  if (!cfg) return;

  // Format helpers
  const formatRwf = (amount) =>
    `RWF ${Number(amount).toLocaleString("en-US")}`;

  const formatEur = (amountRwf, rate) => {
    const eur = Math.round(amountRwf / rate);
    return `~€${eur.toLocaleString("en-US")}`;
  };

  // Safe HTML escaping for dynamic text
  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const formatRate = (rate) =>
    Number(rate).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // -------------------------------------------------------------------------
  // 1. Populate Funding Target & Rate Notes
  // -------------------------------------------------------------------------
  function renderFundingSummary() {
    const { totalRwf, period, periodShort, eurToRwfRate, rateNote } = cfg.funding;
    const totalEur = formatEur(totalRwf, eurToRwfRate);
    const totalRwfText = formatRwf(totalRwf);
    const rateText = formatRate(eurToRwfRate);

    const elMap = {
      "hero-target-eur": totalEur,
      "hero-target-rwf": totalRwfText,
      "hero-period": periodShort,
      "hero-grant-desc": cfg.company.grantSummary,
      "funding-lead-eur": totalEur,
      "summary-total-eur": totalEur,
      "summary-total-rwf": totalRwfText,
      "summary-period": period,
      "summary-rate-sub": `Buy rate: 1 EUR = ${rateText} RWF`,
      "budget-total-rwf": totalRwfText,
      "budget-total-eur": totalEur,
      "budget-rate-note": rateNote,
    };

    Object.entries(elMap).forEach(([id, value]) => {
      const node = document.getElementById(id);
      if (node && value) node.textContent = value;
    });

    const heroRateNote = document.getElementById("hero-rate-note");
    if (heroRateNote) {
      heroRateNote.textContent = `Indicative EUR calculated at the buy rate of 1 EUR = ${rateText} RWF. Financial assistance is a project grant, not an equity investment, with no promise of financial returns.`;
    }
  }

  // -------------------------------------------------------------------------
  // 2. Render Budget Allocation Bar, Legend & Table
  // -------------------------------------------------------------------------
  function renderBudget() {
    const { totalRwf, eurToRwfRate, budgetItems } = cfg.funding;
    const barEl = document.getElementById("allocation-bar");
    const legendEl = document.getElementById("allocation-legend");
    const tbodyEl = document.getElementById("budget-table-body");

    if (!barEl || !legendEl || !tbodyEl) return;

    barEl.innerHTML = "";
    legendEl.innerHTML = "";
    tbodyEl.innerHTML = "";

    budgetItems.forEach((item) => {
      const pct = ((item.amountRwf / totalRwf) * 100).toFixed(1);

      // Visual stacked bar segment
      const seg = document.createElement("div");
      seg.className = "allocation-segment";
      seg.style.width = `${pct}%`;
      seg.style.backgroundColor = item.color;
      seg.title = `${item.category}: ${formatRwf(item.amountRwf)} (${pct}%)`;
      barEl.appendChild(seg);

      // Legend item
      const leg = document.createElement("div");
      leg.className = "legend-item";
      leg.innerHTML = `
        <span class="legend-swatch" style="background-color:${escapeHtml(item.color)}"></span>
        <span>${escapeHtml(item.category)} (${pct}%)</span>
      `;
      legendEl.appendChild(leg);

      // Table row
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>
          <div class="budget-cat-cell">
            <span class="legend-swatch" style="background-color:${escapeHtml(item.color)}"></span>
            <span>${escapeHtml(item.category)}</span>
          </div>
        </td>
        <td class="budget-desc-cell">${escapeHtml(item.description)}</td>
        <td class="text-right tabular-nums">${pct}%</td>
        <td class="text-right budget-amount-rwf tabular-nums">${formatRwf(item.amountRwf)}</td>
        <td class="text-right budget-amount-eur col-eur tabular-nums">${formatEur(
          item.amountRwf,
          eurToRwfRate
        )}</td>
      `;
      tbodyEl.appendChild(tr);
    });

    // Currency toggle buttons
    const panel = document.querySelector(".budget-panel");
    const toggleButtons = document.querySelectorAll(".currency-toggle .toggle-btn");
    toggleButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (panel) {
          panel.classList.toggle("hide-eur", btn.dataset.currency === "rwf");
        }
      });
    });
  }

  // -------------------------------------------------------------------------
  // 3. Render Video Gallery (Supports YouTube, Vimeo, MP4, or Placeholder)
  // -------------------------------------------------------------------------
  function parseVideoEmbed(url) {
    if (!url || !url.trim()) return null;
    const clean = url.trim();

    // YouTube watch / share / embed links
    const ytMatch = clean.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    if (ytMatch && ytMatch[1]) {
      return {
        kind: "iframe",
        src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0`,
      };
    }

    // Vimeo links
    const vimeoMatch = clean.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch && vimeoMatch[1]) {
      return {
        kind: "iframe",
        src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
      };
    }

    // Direct video file (.mp4 / .webm)
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(clean)) {
      return { kind: "video", src: clean };
    }

    // Fallback iframe if an embed URL was provided directly
    return { kind: "iframe", src: clean };
  }

  function renderVideos() {
    const gallery = document.getElementById("video-gallery");
    if (!gallery) return;

    gallery.innerHTML = "";
    cfg.videos.forEach((vid) => {
      const parsed = parseVideoEmbed(vid.embedUrl);
      let mediaHtml = "";

      if (parsed && parsed.kind === "iframe") {
        mediaHtml = `
          <iframe
            src="${escapeHtml(parsed.src)}"
            title="${escapeHtml(vid.title)}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        `;
      } else if (parsed && parsed.kind === "video") {
        mediaHtml = `
          <video controls playsinline preload="metadata">
            <source src="${escapeHtml(parsed.src)}" />
            Your browser does not support embedded video playback.
          </video>
        `;
      } else {
        mediaHtml = `
          <div class="video-placeholder">
            <div class="video-play-ring" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <span class="video-placeholder-label">Presentation Video Slot Ready</span>
            <span class="video-placeholder-hint">
              Add video URL in <code>config.js</code> (${escapeHtml(vid.id)})
            </span>
          </div>
        `;
      }

      const card = document.createElement("article");
      card.className = "video-card";
      card.innerHTML = `
        <div class="video-frame-wrap">${mediaHtml}</div>
        <div class="video-body">
          <div class="video-meta-row">
            <span class="video-badge">${escapeHtml(vid.badge)}</span>
            <span class="video-duration">${escapeHtml(
              parsed ? vid.duration || "Video" : "Placeholder"
            )}</span>
          </div>
          <h3>${escapeHtml(vid.title)}</h3>
          <p>${escapeHtml(vid.description)}</p>
        </div>
      `;
      gallery.appendChild(card);
    });
  }

  // -------------------------------------------------------------------------
  // 4. Render Official Funding Channels with Copy Buttons
  // -------------------------------------------------------------------------
  function renderChannels() {
    const grid = document.getElementById("channels-grid");
    if (!grid) return;

    grid.innerHTML = "";
    cfg.channels.forEach((channel) => {
      const card = document.createElement("article");
      card.className = "channel-card";

      const fieldsHtml = channel.fields
        .map((f) => {
          const rowClass = f.highlight
            ? "channel-field-row is-highlighted"
            : "channel-field-row";
          const valClass = f.mono ? "field-value is-mono" : "field-value";
          const copyBtnHtml = f.copyable
            ? `<button type="button" class="copy-btn" data-copy="${escapeHtml(
                f.value
              )}" aria-label="Copy ${escapeHtml(f.label)}">Copy</button>`
            : "";

          return `
            <div class="${rowClass}">
              <div class="field-meta">
                <span class="field-label">${escapeHtml(f.label)}</span>
                <span class="${valClass}">${escapeHtml(f.value)}</span>
              </div>
              ${copyBtnHtml}
            </div>
          `;
        })
        .join("");

      card.innerHTML = `
        <div class="channel-card-top">
          <div>
            <span class="channel-type">${escapeHtml(channel.type)}</span>
            <h3>${escapeHtml(channel.title)}</h3>
          </div>
          <span class="channel-badge">${escapeHtml(channel.badge)}</span>
        </div>
        <div class="channel-fields">${fieldsHtml}</div>
        <p class="channel-note">${escapeHtml(channel.note)}</p>
      `;

      grid.appendChild(card);
    });
  }

  // -------------------------------------------------------------------------
  // 5. Render Social Placeholders & Personal WhatsApp Links
  // -------------------------------------------------------------------------
  function renderContactAndSocials() {
    const rawWa = (cfg.company.whatsappNumber || "").trim();
    const displayWa = (cfg.company.whatsappDisplay || rawWa).trim();
    const hasWhatsApp = Boolean(rawWa);

    const supportWaBtn = document.getElementById("support-whatsapp-btn");
    const contactWaBtn = document.getElementById("contact-whatsapp-btn");
    const contactWaRow = document.getElementById("contact-whatsapp-row");
    const footerWaItem = document.getElementById("footer-whatsapp-item");

    if (hasWhatsApp) {
      const waUrl = `https://wa.me/${encodeURIComponent(rawWa)}?text=${encodeURIComponent(
        cfg.company.whatsappPrefill
      )}`;

      if (supportWaBtn) {
        supportWaBtn.href = waUrl;
        supportWaBtn.target = "_blank";
        supportWaBtn.rel = "noopener noreferrer";
      }

      if (contactWaBtn) {
        contactWaBtn.href = waUrl;
        contactWaBtn.target = "_blank";
        contactWaBtn.rel = "noopener noreferrer";
        const labelSpan = document.getElementById("contact-whatsapp-btn-label");
        if (labelSpan) {
          labelSpan.textContent = `Message on WhatsApp (${displayWa})`;
        }
      }

      if (contactWaRow) {
        contactWaRow.innerHTML = `
          <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
            displayWa
          )} <span class="muted-code">(Grant confirmation)</span></a>
          <button
            type="button"
            class="copy-btn copy-btn-inline"
            data-copy="${escapeHtml(displayWa)}"
            aria-label="Copy WhatsApp number"
          >
            Copy
          </button>
        `;
      }

      if (footerWaItem) {
        footerWaItem.innerHTML = `WhatsApp (Grant Confirmation): <a href="${escapeHtml(
          waUrl
        )}" target="_blank" rel="noopener noreferrer">${escapeHtml(displayWa)}</a>`;
      }
    } else {
      if (supportWaBtn) {
        supportWaBtn.href = "#accountability";
        supportWaBtn.classList.remove("btn-whatsapp");
        supportWaBtn.classList.add("btn-whatsapp-placeholder");
        supportWaBtn.textContent = "WhatsApp (Pending Number)";
      }

      if (contactWaBtn) {
        contactWaBtn.href = `mailto:${encodeURIComponent(
          cfg.company.email
        )}?subject=${encodeURIComponent("eTICORA Project Grant Confirmation")}`;
        contactWaBtn.classList.remove("btn-whatsapp");
        contactWaBtn.classList.add("btn-whatsapp-placeholder");
        const labelSpan = document.getElementById("contact-whatsapp-btn-label");
        if (labelSpan) {
          labelSpan.textContent = "Personal WhatsApp Pending — Add in config.js";
        }
      }
    }

    const socialGrid = document.getElementById("social-grid");
    if (!socialGrid) return;

    socialGrid.innerHTML = "";
    cfg.socialLinks.forEach((item) => {
      const hasUrl = Boolean(item.url && item.url.trim());
      if (hasUrl) {
        const a = document.createElement("a");
        a.className = "social-pill";
        a.href = item.url.trim();
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = `
          <span>${escapeHtml(item.name)}</span>
          <span class="social-status">Official</span>
        `;
        socialGrid.appendChild(a);
      } else {
        const div = document.createElement("div");
        div.className = "social-pill is-placeholder";
        div.title = item.handle || "Placeholder link in config.js";
        div.innerHTML = `
          <span>${escapeHtml(item.name)}</span>
          <span class="social-status">Placeholder</span>
        `;
        socialGrid.appendChild(div);
      }
    });
  }

  // -------------------------------------------------------------------------
  // 6. Clipboard Copy Handler
  // -------------------------------------------------------------------------
  let toastTimeout;

  function showToast(message) {
    const toast = document.getElementById("copy-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  function setupCopyListeners() {
    document.addEventListener("click", async (event) => {
      const btn = event.target.closest("[data-copy]");
      if (!btn) return;
      const value = btn.getAttribute("data-copy");
      if (!value) return;

      try {
        await copyText(value);
        const originalText = btn.textContent;
        btn.textContent = "Copied!";
        btn.classList.add("is-copied");
        showToast(`Copied: ${value}`);
        setTimeout(() => {
          btn.textContent = originalText;
          btn.classList.remove("is-copied");
        }, 1800);
      } catch (_err) {
        showToast("Please copy the text manually.");
      }
    });
  }

  // -------------------------------------------------------------------------
  // 7. Mobile Navigation & Footer Year
  // -------------------------------------------------------------------------
  function setupNavigation() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (!toggleBtn || !mobileNav) return;

    toggleBtn.addEventListener("click", () => {
      const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!isOpen));
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggleBtn.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  function setFooterYear() {
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  // Initialize
  renderFundingSummary();
  renderBudget();
  renderVideos();
  renderChannels();
  renderContactAndSocials();
  setupCopyListeners();
  setupNavigation();
  setFooterYear();
})();

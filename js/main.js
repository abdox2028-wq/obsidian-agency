/**
 * منطق العرض والتفاعل ونظام اللغتين (AR / EN) لموقع Obsidian
 * يعتمد على DataService لجلب جميع البيانات دون تكرارها في HTML.
 */

let currentLang = "ar";
const portfolioActiveIndices = {};

function buildWhatsappUrl(phoneNumber, message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encoded}`;
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el && typeof text === "string") {
    el.textContent = text;
  }
}

function buildPictureMarkup(item, imgClass = "", loadingAttr = "") {
  const cls = imgClass ? ` class="${imgClass}"` : "";
  const loading = loadingAttr ? ` loading="${loadingAttr}"` : "";
  const alt = (item.alt || "").replace(/"/g, "&quot;");
  if (item.webp) {
    return `<picture><source srcset="${item.webp}" type="image/webp"><img${cls} src="${item.src}" alt="${alt}"${loading}></picture>`;
  }
  return `<img${cls} src="${item.src}" alt="${alt}"${loading}>`;
}

function setupMobileMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("nav-mobile");
  if (!toggleBtn || !mobileNav) return;

  const closeMenu = () => {
    toggleBtn.setAttribute("aria-expanded", "false");
    mobileNav.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
    mobileNav.classList.toggle("is-open", !isExpanded);
    document.body.style.overflow = !isExpanded ? "hidden" : "";
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

function applyDocumentLanguage(data) {
  const page = document.body.dataset.page || "home";
  document.documentElement.lang = data.lang;
  document.documentElement.dir = data.dir;
  let pageTitle = data.meta.title;
  let pageDesc = data.meta.description;
  if (page === "services") {
    pageTitle = data.meta.servicesTitle;
    pageDesc = data.meta.servicesDescription;
  } else if (page === "pricing") {
    pageTitle = data.meta.pricingTitle;
    pageDesc = data.meta.pricingDescription;
  }
  document.title = pageTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute("content", pageDesc);
  }

  const switchBtn = document.getElementById("lang-switcher");
  if (switchBtn) {
    switchBtn.textContent = data.nav.langSwitchText;
    switchBtn.setAttribute("aria-label", data.nav.langSwitchLabel);
  }

  const menuToggle = document.getElementById("menu-toggle");
  if (menuToggle) {
    menuToggle.setAttribute("aria-label", data.nav.menuLabel);
  }

  if (data.nav.skipLink) {
    setText("skip-link", data.nav.skipLink);
  }
}

function renderNavigationAndHeadings(data) {
  document.querySelectorAll("[data-nav]").forEach((el) => {
    const key = el.dataset.nav;
    if (data.nav[key]) el.textContent = data.nav[key];
  });

  setText("header-cta-desktop", data.nav.startProject);
  setText("mobile-cta-btn", data.nav.startProjectMobile);

  setText("services-eyebrow", data.sections.servicesEyebrow);
  setText("services-title", data.sections.servicesTitle);
  setText("services-subtitle", data.sections.servicesSubtitle);

  setText("portfolio-eyebrow", data.sections.portfolioEyebrow);
  setText("portfolio-title", data.sections.portfolioTitle);
  setText("portfolio-subtitle", data.sections.portfolioSubtitle);

  setText("pricing-eyebrow", data.sections.pricingEyebrow);
  setText("pricing-title", data.sections.pricingTitle);
  setText("pricing-subtitle", data.sections.pricingSubtitle);

  setText("workflow-eyebrow", data.sections.workflowEyebrow);
  setText("workflow-title", data.sections.workflowTitle);

  setText("faq-eyebrow", data.sections.faqEyebrow);
  setText("faq-title", data.sections.faqTitle);

  setText("cta-title", data.sections.ctaTitle);
  setText("cta-subtitle", data.sections.ctaSubtitle);
  setText("cta-whatsapp", data.sections.ctaWhatsapp);

  setText("footer-quick-links-title", data.sections.footerQuickLinks);
  setText("footer-contact-title", data.sections.footerContact);
  setText("footer-rights", data.brand.rights);
  setText("footer-temp-note", data.brand.tempNote);
}

function renderHero(data) {
  setText("hero-badge", data.hero.badge);
  const titleEl = document.getElementById("hero-title");
  if (titleEl) {
    titleEl.innerHTML = `${data.hero.title} <span class="highlight">${data.hero.titleHighlight}</span>`;
  }
  setText("hero-description", data.hero.description);

  const primaryBtn = document.getElementById("hero-primary-cta");
  const secondaryBtn = document.getElementById("hero-secondary-cta");
  if (primaryBtn) {
    primaryBtn.textContent = data.hero.primaryCta;
    primaryBtn.href = buildWhatsappUrl(data.contact.whatsapp, data.whatsappDefaultMessage);
  }
  if (secondaryBtn) {
    secondaryBtn.textContent = data.hero.secondaryCta;
  }

  setText("hero-location-scope", data.brand.locationScope);
  setText("hero-meta-mobile", data.hero.metaMobileFirst);
  setText("hero-meta-pricing", data.hero.metaTransparentPricing);
}

function renderServices(data) {
  const container = document.getElementById("services-grid");
  if (!container) return;

  container.innerHTML = data.services
    .map((service) => {
      const statusClass = service.status === "available" ? "status-available" : "status-custom";
      const waMsg = `${data.labels.serviceWaPrefix} ${service.title}`;
      const waUrl = buildWhatsappUrl(data.contact.whatsapp, waMsg);

      return `
        <article class="service-card">
          <div class="service-top">
            <span class="service-number">${service.number}</span>
            <span class="status-badge ${statusClass}">${service.statusLabel}</span>
          </div>
          <div>
            <h3 class="service-title font-en">${service.title}</h3>
            <span class="service-title-en">${service.subtitle}</span>
          </div>
          <p class="service-desc">${service.description}</p>
          <ul class="service-features">
            ${service.features.map((feat) => `<li>${feat}</li>`).join("")}
          </ul>
          <div class="service-footer">
            <span class="service-ideal"><strong>${data.labels.idealFor}</strong> ${service.idealFor}</span>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-full">${data.labels.requestService}</a>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderPortfolio(data) {
  const container = document.getElementById("portfolio-container");
  if (!container) return;

  const isEn = currentLang === "en";
  const isRtl = document.documentElement.dir === "rtl";
  const prevLabel = isEn ? "Previous image" : "الصورة السابقة";
  const nextLabel = isEn ? "Next image" : "الصورة التالية";
  const expandLabel = isEn ? "Tap to expand" : "اضغط للتكبير";
  const prevArrow = isRtl ? "›" : "‹";
  const nextArrow = isRtl ? "‹" : "›";

  container.innerHTML = data.portfolio
    .map((project, pIndex) => {
      const totalImgs = project.images.length;
      const savedIdx = portfolioActiveIndices[pIndex] || 0;
      const startIdx = ((savedIdx % totalImgs) + totalImgs) % totalImgs;
      portfolioActiveIndices[pIndex] = startIdx;

      const currentImg = project.images[startIdx];
      const waMsg = data.labels.portfolioWaTemplate.replace("{title}", project.title);
      const waUrl = buildWhatsappUrl(data.contact.whatsapp, waMsg);

      return `
        <article class="portfolio-card" data-project-card="${pIndex}">
          <div class="portfolio-gallery">
            <div class="portfolio-main-frame" data-lightbox-trigger="${pIndex}" role="button" tabindex="0" aria-label="${expandLabel}">
              ${
                totalImgs > 1
                  ? `<span id="portfolio-counter-${pIndex}" class="inline-gallery-counter">${startIdx + 1} / ${totalImgs}</span>
                     <button type="button" class="inline-gallery-nav inline-gallery-prev" data-project="${pIndex}" data-dir="prev" aria-label="${prevLabel}">${prevArrow}</button>`
                  : ""
              }
              <div id="portfolio-viewport-${pIndex}" class="carousel-viewport" data-active-index="${startIdx}">
                <div class="carousel-slide is-current">
                  ${buildPictureMarkup(currentImg, "", "lazy")}
                </div>
              </div>
              ${
                totalImgs > 1
                  ? `<button type="button" class="inline-gallery-nav inline-gallery-next" data-project="${pIndex}" data-dir="next" aria-label="${nextLabel}">${nextArrow}</button>`
                  : ""
              }
              <button type="button" class="lightbox-zoom-hint" data-expand-btn="${pIndex}">${expandLabel}</button>
            </div>

            <div class="carousel-meta-bar">
              <p id="portfolio-caption-${pIndex}" class="portfolio-caption">${currentImg.caption || currentImg.alt}</p>
              ${
                totalImgs > 1
                  ? `<div id="portfolio-dots-${pIndex}" class="carousel-dots" role="tablist" aria-label="${project.title}">
                      ${project.images
                        .map(
                          (img, i) => `
                        <button type="button" class="carousel-dot ${i === startIdx ? "is-active" : ""}" data-project="${pIndex}" data-index="${i}" aria-label="${img.caption || img.alt}" aria-selected="${i === startIdx ? "true" : "false"}"></button>
                      `
                        )
                        .join("")}
                    </div>`
                  : ""
              }
            </div>

            <div class="portfolio-thumbs" aria-label="${project.title}">
              ${project.images
                .map(
                  (img, i) => `
                <button type="button" class="thumb-btn ${i === startIdx ? "is-active" : ""}" data-project="${pIndex}" data-index="${i}" aria-label="${img.caption || img.alt}">
                  ${buildPictureMarkup(img, "", "lazy")}
                </button>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="portfolio-details">
            <div class="portfolio-meta-top">
              <span class="status-badge status-available">${project.statusLabel}</span>
              <span class="portfolio-category">${project.category}</span>
            </div>
            <h3 class="portfolio-title">${project.title}</h3>
            <div class="portfolio-block">
              <h4>${data.labels.goal}</h4>
              <p>${project.goal}</p>
            </div>
            <div class="portfolio-block">
              <h4>${data.labels.solution}</h4>
              <p>${project.solution}</p>
            </div>
            <div class="portfolio-block">
              <h4>${data.labels.features}</h4>
              <ul class="service-features">
                ${project.features.map((f) => `<li>${f}</li>`).join("")}
              </ul>
            </div>
            <div class="tech-tags">
              ${project.technologies.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
            </div>
            <div class="portfolio-actions">
              <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${data.labels.livePreview}</a>
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light">${data.labels.requestSimilar}</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Per-project isolated state & slide lock (preserving saved index across language switches)
  const carouselStates = data.portfolio.map((project, pIndex) => ({
    currentIndex: portfolioActiveIndices[pIndex] || 0,
    isAnimating: false
  }));

  const updateProjectIndicators = (pIndex, safeIdx) => {
    const project = data.portfolio[pIndex];
    if (!project) return;
    const total = project.images.length;
    const item = project.images[safeIdx];
    const viewport = document.getElementById(`portfolio-viewport-${pIndex}`);
    const captionEl = document.getElementById(`portfolio-caption-${pIndex}`);
    const counterEl = document.getElementById(`portfolio-counter-${pIndex}`);

    portfolioActiveIndices[pIndex] = safeIdx;
    if (viewport) viewport.dataset.activeIndex = String(safeIdx);
    if (captionEl) captionEl.textContent = item.caption || item.alt;
    if (counterEl) counterEl.textContent = `${safeIdx + 1} / ${total}`;

    container.querySelectorAll(`.thumb-btn[data-project="${pIndex}"]`).forEach((b) => {
      b.classList.toggle("is-active", Number(b.dataset.index) === safeIdx);
    });

    container.querySelectorAll(`.carousel-dot[data-project="${pIndex}"]`).forEach((dot) => {
      const active = Number(dot.dataset.index) === safeIdx;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
  };

  // Instant sync helper (used when closing Lightbox after viewing another slide)
  const syncProjectSlideInstant = (pIndex, targetIndex) => {
    const project = data.portfolio[pIndex];
    const state = carouselStates[pIndex];
    if (!project || !state || !project.images || !project.images.length) return;
    const total = project.images.length;
    const safeIdx = ((targetIndex % total) + total) % total;
    if (safeIdx === state.currentIndex) return;

    state.currentIndex = safeIdx;
    state.isAnimating = false;
    updateProjectIndicators(pIndex, safeIdx);

    const viewport = document.getElementById(`portfolio-viewport-${pIndex}`);
    const item = project.images[safeIdx];
    if (viewport && item) {
      viewport.innerHTML = `<div class="carousel-slide is-current">${buildPictureMarkup(item)}</div>`;
    }
  };

  const goToProjectSlide = (pIndex, targetIndex, explicitStep = null) => {
    const project = data.portfolio[pIndex];
    const state = carouselStates[pIndex];
    if (!project || !state || !project.images || !project.images.length) return;

    const total = project.images.length;
    const safeIdx = ((targetIndex % total) + total) % total;
    if (safeIdx === state.currentIndex || state.isAnimating) return;

    const step = explicitStep !== null ? explicitStep : safeIdx > state.currentIndex ? 1 : -1;
    const viewport = document.getElementById(`portfolio-viewport-${pIndex}`);
    const item = project.images[safeIdx];

    state.isAnimating = true;
    state.currentIndex = safeIdx;
    updateProjectIndicators(pIndex, safeIdx);

    SlideAnimator.transition({
      viewport,
      slideClass: "carousel-slide",
      imgSrc: item.src,
      imgWebp: item.webp,
      imgAlt: item.alt,
      step,
      duration: 380,
      onComplete: () => {
        state.isAnimating = false;
      }
    });
  };

  // Thumbnail clicks -> smooth slide
  container.querySelectorAll(".thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      goToProjectSlide(Number(btn.dataset.project), Number(btn.dataset.index));
    });
  });

  // Dot clicks -> smooth slide
  container.querySelectorAll(".carousel-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToProjectSlide(Number(dot.dataset.project), Number(dot.dataset.index));
    });
  });

  // Prev / Next arrow clicks -> smooth directional slide
  container.querySelectorAll(".inline-gallery-nav").forEach((navBtn) => {
    navBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const pIndex = Number(navBtn.dataset.project);
      const state = carouselStates[pIndex];
      if (!state) return;
      const step = navBtn.dataset.dir === "next" ? 1 : -1;
      goToProjectSlide(pIndex, state.currentIndex + step, step);
    });
  });

  // Touch swipe on viewport + click to expand into Lightbox
  container.querySelectorAll(".portfolio-main-frame").forEach((frame) => {
    const pIndex = Number(frame.dataset.lightboxTrigger);
    let touchStartX = 0;
    let touchStartY = 0;
    let didSwipe = false;

    const openCurrentLightbox = () => {
      const state = carouselStates[pIndex];
      const activeIdx = state ? state.currentIndex : 0;
      const project = data.portfolio[pIndex];
      if (project && project.images && project.images.length) {
        Lightbox.open(project.images, activeIdx, {
          onClose: (finalIndex) => {
            syncProjectSlideInstant(pIndex, finalIndex);
          }
        });
      }
    };

    frame.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        didSwipe = false;
      },
      { passive: true }
    );

    frame.addEventListener(
      "touchend",
      (e) => {
        if (e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) {
          didSwipe = true;
          const state = carouselStates[pIndex];
          if (!state) return;
          const rtl = document.documentElement.dir === "rtl";
          const step = dx < 0 ? (rtl ? -1 : 1) : (rtl ? 1 : -1);
          goToProjectSlide(pIndex, state.currentIndex + step, step);
        }
      },
      { passive: true }
    );

    frame.addEventListener("click", (e) => {
      if (didSwipe) {
        didSwipe = false;
        return;
      }
      if (e.target.closest(".inline-gallery-nav")) return;
      openCurrentLightbox();
    });

    frame.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCurrentLightbox();
      }
    });
  });
}

function renderPricing(data) {
  setText("pricing-disclaimer", data.pricing.disclaimer);
  const gridEl = document.getElementById("pricing-grid");
  const maintEl = document.getElementById("maintenance-box");

  if (gridEl) {
    gridEl.innerHTML = data.pricing.plans
      .map((plan) => {
        const waMsg = data.labels.planWaTemplate
          .replace("{name}", plan.name)
          .replace("{nameAr}", plan.nameAr);
        const waUrl = buildWhatsappUrl(data.contact.whatsapp, waMsg);
        const btnClass = plan.featured ? "btn-primary" : "btn-dark";

        return `
          <article class="pricing-card ${plan.featured ? "is-featured" : ""}">
            ${plan.badge ? `<span class="plan-badge">${plan.badge}</span>` : ""}
            <div>
              <h3 class="plan-name-en">${plan.name}</h3>
              <span class="plan-name-ar">${plan.nameAr}</span>
            </div>
            <div class="plan-price-wrap">
              <span class="plan-price">${plan.price}</span>
              <span class="plan-currency">${plan.currency}</span>
              <span class="plan-note">${plan.priceNote}</span>
            </div>
            <p class="service-desc">${plan.description}</p>
            <div>
              <p class="plan-list-title">${data.labels.included}</p>
              <ul class="plan-list included">
                ${plan.included.map((item) => `<li>${item}</li>`).join("")}
              </ul>
            </div>
            <div>
              <p class="plan-list-title">${data.labels.excluded}</p>
              <ul class="plan-list excluded">
                ${plan.excluded.map((item) => `<li>${item}</li>`).join("")}
              </ul>
            </div>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn ${btnClass} btn-full">${data.labels.requestPlan}</a>
          </article>
        `;
      })
      .join("");
  }

  if (maintEl && data.pricing.maintenance) {
    const m = data.pricing.maintenance;
    const maintMsg = (data.pricingPage && data.pricingPage.maintenanceWaMessage) || data.whatsappDefaultMessage;
    const maintCta = (data.pricingPage && data.pricingPage.maintenanceCta) || data.labels.requestPlan;
    const maintWaUrl = buildWhatsappUrl(data.contact.whatsapp, maintMsg);
    maintEl.innerHTML = `
      <div class="maintenance-header">
        <h3 class="font-en">${m.title}</h3>
        <span class="maintenance-price">${m.price}</span>
      </div>
      <p class="service-desc">${m.description}</p>
      <div class="maintenance-actions">
        <a href="${maintWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light">${maintCta}</a>
      </div>
    `;
  }
}

function renderWorkflow(data) {
  const container = document.getElementById("workflow-grid");
  if (!container) return;

  container.innerHTML = data.workflow
    .map(
      (item) => `
      <article class="workflow-card">
        <div class="workflow-step">${item.step}</div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </article>
    `
    )
    .join("");
}

function renderFaq(data) {
  const container = document.getElementById("faq-list");
  if (!container) return;

  container.innerHTML = data.faqs
    .map(
      (faq, idx) => `
      <div class="faq-item ${idx === 0 ? "is-open" : ""}">
        <button type="button" class="faq-question" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${faq.question}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer">
          <p>${faq.answer}</p>
        </div>
      </div>
    `
    )
    .join("");

  container.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains("is-open");
      item.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  });
}

function renderContactAndFooter(data) {
  const waUrl = buildWhatsappUrl(data.contact.whatsapp, data.whatsappDefaultMessage);
  const telUrl = `tel:${data.contact.phone}`;

  document.querySelectorAll(".js-start-project").forEach((el) => {
    el.href = waUrl;
  });

  const floatBtn = document.getElementById("whatsapp-float");
  if (floatBtn) floatBtn.href = waUrl;

  const ctaWa = document.getElementById("cta-whatsapp");
  const ctaCall = document.getElementById("cta-call");
  if (ctaWa) ctaWa.href = waUrl;
  if (ctaCall) {
    ctaCall.href = telUrl;
    ctaCall.textContent = `${data.sections.ctaCallPrefix} ${data.contact.phone}`;
  }

  setText("footer-tagline", data.brand.tagline);
  setText("footer-scope", data.brand.locationScope);
  setText("footer-year", String(new Date().getFullYear()));

  const footerContact = document.getElementById("footer-contact-list");
  if (footerContact) {
    footerContact.innerHTML = `
      <div class="contact-row">
        <span>${data.sections.contactPhoneLabel}</span>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="contact-pill">WhatsApp: <span class="font-en">${data.contact.phone}</span></a>
        <a href="${telUrl}" class="contact-pill">${data.sections.callBtn}</a>
      </div>
    `;
  }
}

function renderServicesPage(data) {
  const grid = document.getElementById("services-detailed-grid");
  if (!grid || !data.servicesPage) return;

  setText("page-hero-badge", data.servicesPage.badge);
  const titleEl = document.getElementById("page-hero-title");
  if (titleEl) {
    titleEl.innerHTML = `${data.servicesPage.title} <span class="highlight">${data.servicesPage.titleHighlight}</span>`;
  }
  setText("page-hero-description", data.servicesPage.description);
  setText("cta-title", data.servicesPage.ctaTitle);
  setText("cta-subtitle", data.servicesPage.ctaSubtitle);

  grid.innerHTML = data.services
    .map((service) => {
      const statusClass = service.status === "available" ? "status-available" : "status-custom";
      const waMsg = `${data.labels.serviceWaPrefix} ${service.title}`;
      const waUrl = buildWhatsappUrl(data.contact.whatsapp, waMsg);

      return `
        <article class="service-detail-card">
          <div class="service-top">
            <span class="service-number">${service.number}</span>
            <span class="status-badge ${statusClass}">${service.statusLabel}</span>
          </div>
          <div>
            <h2 class="service-title font-en">${service.title}</h2>
            <span class="service-title-en">${service.subtitle}</span>
          </div>
          <p class="service-desc">${service.description}</p>
          <div class="service-problem-box">
            <strong>${data.labels.problemLabel}</strong>
            <span>${service.problem}</span>
          </div>
          <div>
            <p class="service-features-label">${data.labels.featuresLabel}</p>
            <ul class="service-features">
              ${service.features.map((feat) => `<li>${feat}</li>`).join("")}
            </ul>
          </div>
          <div class="service-footer">
            <span class="service-ideal"><strong>${data.labels.idealFor}</strong> ${service.idealFor}</span>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-full">${data.labels.requestService}</a>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderPricingPage(data) {
  const table = document.getElementById("pricing-comparison-table");
  if (!table || !data.pricingPage) return;

  const p = data.pricingPage;
  setText("page-hero-badge", p.badge);
  const titleEl = document.getElementById("page-hero-title");
  if (titleEl) {
    titleEl.innerHTML = `${p.title} <span class="highlight">${p.titleHighlight}</span>`;
  }
  setText("page-hero-description", p.description);

  setText("comparison-eyebrow", p.comparisonEyebrow);
  setText("comparison-title", p.comparisonTitle);
  setText("comparison-subtitle", p.comparisonSubtitle);

  setText("cta-title", p.ctaTitle);
  setText("cta-subtitle", p.ctaSubtitle);

  const h = p.comparisonHeaders;
  const formatCell = (val) => {
    if (val === "✓") return '<span class="check-icon" aria-label="Included">✓</span>';
    if (val === "—") return '<span class="dash-icon" aria-label="Not included">—</span>';
    return val;
  };

  table.innerHTML = `
    <thead>
      <tr>
        <th>${h.feature}</th>
        <th class="font-en">${h.starter}</th>
        <th class="font-en is-featured-col">${h.business}</th>
        <th class="font-en">${h.booking}</th>
      </tr>
    </thead>
    <tbody>
      ${p.comparisonRows
        .map(
          (row) => `
        <tr>
          <td><strong>${row.feature}</strong></td>
          <td>${formatCell(row.starter)}</td>
          <td class="is-featured-col">${formatCell(row.business)}</td>
          <td>${formatCell(row.booking)}</td>
        </tr>
      `
        )
        .join("")}
    </tbody>
  `;
}

async function renderPage(lang) {
  try {
    currentLang = lang === "en" ? "en" : "ar";
    const data = await DataService.getSiteData(currentLang);
    applyDocumentLanguage(data);
    Lightbox.updateLabels(currentLang);
    renderNavigationAndHeadings(data);
    renderHero(data);
    renderServices(data);
    renderServicesPage(data);
    renderPortfolio(data);
    renderPricing(data);
    renderPricingPage(data);
    renderWorkflow(data);
    renderFaq(data);
    renderContactAndFooter(data);
  } catch (err) {
    console.error("Failed to render site data:", err);
  }
}

function setupLanguageSwitcher() {
  const switchBtn = document.getElementById("lang-switcher");
  if (!switchBtn) return;

  switchBtn.addEventListener("click", () => {
    const nextLang = currentLang === "ar" ? "en" : "ar";
    DataService.saveLanguage(nextLang);
    renderPage(nextLang);
  });
}

/* ================= Slide Transition Engine & Animated Lightbox ================= */
const SlideAnimator = {
  prefersReducedMotion() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  },

  transition({ viewport, slideClass, imgClass = "", imgSrc, imgWebp = "", imgAlt = "", step = 1, duration = 380, onComplete }) {
    if (!viewport) {
      if (onComplete) onComplete();
      return;
    }

    const createSlide = () => {
      const slide = document.createElement("div");
      slide.className = `${slideClass} is-current`;
      slide.innerHTML = buildPictureMarkup({ src: imgSrc, webp: imgWebp, alt: imgAlt }, imgClass);
      return slide;
    };

    const currentSlide = viewport.querySelector(`.${slideClass}.is-current`);
    if (!currentSlide || this.prefersReducedMotion()) {
      viewport.innerHTML = "";
      viewport.appendChild(createSlide());
      if (onComplete) onComplete();
      return;
    }

    const isRtl = document.documentElement.dir === "rtl";
    const enterFrom = isRtl ? (step > 0 ? "-100%" : "100%") : (step > 0 ? "100%" : "-100%");
    const exitTo = isRtl ? (step > 0 ? "100%" : "-100%") : (step > 0 ? "-100%" : "100%");
    const easing = "cubic-bezier(0.22, 1, 0.36, 1)";

    const incomingSlide = createSlide();
    incomingSlide.style.transition = "none";
    incomingSlide.style.transform = `translate3d(${enterFrom}, 0, 0)`;
    viewport.appendChild(incomingSlide);

    void incomingSlide.offsetWidth;

    currentSlide.classList.remove("is-current");
    currentSlide.style.transition = `transform ${duration}ms ${easing}`;
    incomingSlide.style.transition = `transform ${duration}ms ${easing}`;

    currentSlide.style.transform = `translate3d(${exitTo}, 0, 0)`;
    incomingSlide.style.transform = "translate3d(0, 0, 0)";

    let finished = false;
    const cleanup = () => {
      if (finished) return;
      finished = true;
      if (currentSlide.parentNode === viewport) {
        viewport.removeChild(currentSlide);
      }
      incomingSlide.style.transition = "";
      incomingSlide.style.transform = "";
      if (onComplete) onComplete();
    };

    incomingSlide.addEventListener("transitionend", cleanup, { once: true });
    setTimeout(cleanup, duration + 70);
  }
};

const Lightbox = {
  overlay: null,
  viewportEl: null,
  captionEl: null,
  counterEl: null,
  dotsEl: null,
  prevBtn: null,
  nextBtn: null,
  closeBtn: null,
  images: [],
  currentIndex: 0,
  isOpen: false,
  isAnimating: false,
  touchStartX: 0,
  touchStartY: 0,
  lastFocusedEl: null,
  onCloseCallback: null,

  init() {
    if (this.overlay) return;

    const overlay = document.createElement("div");
    overlay.id = "obsidian-lightbox";
    overlay.className = "lightbox-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-hidden", "true");
    overlay.setAttribute("aria-labelledby", "lightbox-caption");

    overlay.innerHTML = `
      <div class="lightbox-topbar">
        <span id="lightbox-counter" class="lightbox-counter">1 / 1</span>
        <button type="button" id="lightbox-close" class="lightbox-close" aria-label="إغلاق العرض">×</button>
      </div>
      <div class="lightbox-stage">
        <button type="button" id="lightbox-prev" class="lightbox-nav lightbox-prev" aria-label="الصورة السابقة">‹</button>
        <div id="lightbox-viewport" class="lightbox-viewport"></div>
        <button type="button" id="lightbox-next" class="lightbox-nav lightbox-next" aria-label="الصورة التالية">›</button>
      </div>
      <div class="lightbox-footer">
        <p id="lightbox-caption" class="lightbox-caption"></p>
        <div id="lightbox-dots" class="carousel-dots"></div>
      </div>
    `;

    document.body.appendChild(overlay);

    this.overlay = overlay;
    this.viewportEl = overlay.querySelector("#lightbox-viewport");
    this.captionEl = overlay.querySelector("#lightbox-caption");
    this.counterEl = overlay.querySelector("#lightbox-counter");
    this.dotsEl = overlay.querySelector("#lightbox-dots");
    this.prevBtn = overlay.querySelector("#lightbox-prev");
    this.nextBtn = overlay.querySelector("#lightbox-next");
    this.closeBtn = overlay.querySelector("#lightbox-close");

    this.closeBtn.addEventListener("click", () => this.close());

    this.prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.prev();
    });
    this.nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.next();
    });

    // Close when clicking backdrop / empty stage area, but NEVER when clicking image or controls
    this.overlay.addEventListener("click", (e) => {
      if (
        e.target.closest("img.lightbox-img") ||
        e.target.closest(".lightbox-nav") ||
        e.target.closest(".lightbox-close") ||
        e.target.closest(".carousel-dot")
      ) {
        return;
      }
      this.close();
    });

    // Keyboard navigation & Focus Trap inside Lightbox
    document.addEventListener("keydown", (e) => {
      if (!this.isOpen) return;
      const isRtl = document.documentElement.dir === "rtl";

      if (e.key === "Escape") {
        e.preventDefault();
        this.close();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        isRtl ? this.prev() : this.next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        isRtl ? this.next() : this.prev();
      } else if (e.key === "Tab") {
        const focusables = Array.from(
          this.overlay.querySelectorAll("button:not([disabled])")
        ).filter((btn) => btn.offsetParent !== null);

        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !this.overlay.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !this.overlay.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    });

    // Touch swipe inside Lightbox
    this.overlay.addEventListener(
      "touchstart",
      (e) => {
        if (!this.isOpen || e.touches.length !== 1) return;
        this.touchStartX = e.touches[0].clientX;
        this.touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    this.overlay.addEventListener(
      "touchend",
      (e) => {
        if (!this.isOpen || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - this.touchStartX;
        const dy = e.changedTouches[0].clientY - this.touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          const isRtl = document.documentElement.dir === "rtl";
          if (dx < 0) {
            isRtl ? this.prev() : this.next();
          } else {
            isRtl ? this.next() : this.prev();
          }
        }
      },
      { passive: true }
    );

    // Delegated support for any other gallery using data-gallery="groupName"
    document.addEventListener("click", (e) => {
      const targetImg = e.target.closest("img[data-gallery]");
      if (!targetImg) return;
      const groupName = targetImg.dataset.gallery;
      const groupImgs = Array.from(document.querySelectorAll(`img[data-gallery="${groupName}"]`));
      const items = groupImgs.map((el) => ({
        src: el.dataset.fullSrc || el.src,
        webp: el.dataset.fullWebp || "",
        alt: el.alt || "",
        caption: el.dataset.caption || el.alt || ""
      }));
      const idx = groupImgs.indexOf(targetImg);
      this.open(items, Math.max(0, idx));
    });
  },

  updateLabels(lang) {
    if (!this.overlay) return;
    const isEn = lang === "en";
    const isRtl = document.documentElement.dir === "rtl";
    this.closeBtn.setAttribute("aria-label", isEn ? "Close gallery" : "إغلاق العرض");
    this.prevBtn.setAttribute("aria-label", isEn ? "Previous image" : "الصورة السابقة");
    this.nextBtn.setAttribute("aria-label", isEn ? "Next image" : "الصورة التالية");
    this.prevBtn.textContent = isRtl ? "›" : "‹";
    this.nextBtn.textContent = isRtl ? "‹" : "›";
  },

  open(images, startIndex = 0, options = {}) {
    if (!images || !images.length) return;
    this.init();
    this.updateLabels(currentLang);
    this.lastFocusedEl = document.activeElement;
    this.onCloseCallback = typeof options.onClose === "function" ? options.onClose : null;
    this.images = images;
    this.currentIndex = ((startIndex % images.length) + images.length) % images.length;
    this.isAnimating = false;
    this.isOpen = true;

    const item = this.images[this.currentIndex];
    this.viewportEl.innerHTML = `
      <div class="lightbox-slide is-current">
        ${buildPictureMarkup(item, "lightbox-img")}
      </div>
    `;
    this.renderMetaAndDots();

    this.overlay.classList.add("is-open");
    this.overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");

    requestAnimationFrame(() => {
      if (this.closeBtn) this.closeBtn.focus();
    });
  },

  close() {
    if (!this.overlay) return;
    const finalIndex = this.currentIndex;
    const callback = this.onCloseCallback;
    const triggerEl = this.lastFocusedEl;

    this.isOpen = false;
    this.isAnimating = false;
    this.onCloseCallback = null;
    this.overlay.classList.remove("is-open");
    this.overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");

    if (callback) {
      callback(finalIndex);
    }
    if (triggerEl && typeof triggerEl.focus === "function") {
      triggerEl.focus();
    }
  },

  goTo(targetIndex, explicitStep = null) {
    if (!this.images.length || this.isAnimating) return;
    const total = this.images.length;
    const safeIdx = ((targetIndex % total) + total) % total;
    if (safeIdx === this.currentIndex) return;

    const step = explicitStep !== null ? explicitStep : safeIdx > this.currentIndex ? 1 : -1;
    this.isAnimating = true;
    this.currentIndex = safeIdx;
    this.renderMetaAndDots();

    const item = this.images[safeIdx];
    SlideAnimator.transition({
      viewport: this.viewportEl,
      slideClass: "lightbox-slide",
      imgClass: "lightbox-img",
      imgSrc: item.src,
      imgWebp: item.webp || "",
      imgAlt: item.alt || "",
      step,
      duration: 380,
      onComplete: () => {
        this.isAnimating = false;
      }
    });
  },

  next() {
    this.goTo(this.currentIndex + 1, 1);
  },

  prev() {
    this.goTo(this.currentIndex - 1, -1);
  },

  renderMetaAndDots() {
    const total = this.images.length;
    const item = this.images[this.currentIndex];
    if (!item) return;

    this.captionEl.textContent = item.caption || item.alt || "";
    this.counterEl.textContent = `${this.currentIndex + 1} / ${total}`;

    const showNav = total > 1;
    this.prevBtn.style.display = showNav ? "inline-flex" : "none";
    this.nextBtn.style.display = showNav ? "inline-flex" : "none";

    if (this.dotsEl) {
      this.dotsEl.innerHTML = showNav
        ? this.images
            .map(
              (img, i) => `
              <button type="button" class="carousel-dot ${i === this.currentIndex ? "is-active" : ""}" data-lb-dot="${i}" aria-label="${img.caption || img.alt || ""}"></button>
            `
            )
            .join("")
        : "";

      this.dotsEl.querySelectorAll("[data-lb-dot]").forEach((dot) => {
        dot.addEventListener("click", (e) => {
          e.stopPropagation();
          this.goTo(Number(dot.dataset.lbDot));
        });
      });
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  Lightbox.init();
  setupLanguageSwitcher();
  const initialLang = DataService.getSavedLanguage();
  renderPage(initialLang);
});

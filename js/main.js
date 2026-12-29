/**
 * Meher Henna Artistry — Interactive Frontend Logic
 * Modular vanilla JS: config hydration, gallery filters, lightbox,
 * services/packages pre-fill, testimonial slider, FAQ accordion,
 * mobile navigation drawer, and validated booking form + WhatsApp link.
 */

(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const data = window.SITE_DATA || {};

  // Minimalist inline SVG icon map for Why Choose Us
  const FEATURE_ICONS = {
    sketch: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,
    detail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.6 5.6L21 11l-4.6 4.2 1.2 6.2L12 18.2 6.4 21.4l1.2-6.2L3 11l6.4-2.4L12 3z"/></svg>`,
    artist: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/><path d="M17.5 14.5l1.2 1.2 2.3-2.3"/></svg>`,
    consult: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>`,
    location: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M9 15l2 2 4-4"/></svg>`
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildWhatsAppUrl(message) {
    const number = String(config.whatsappNumber || "").replace(/\D/g, "");
    const text = encodeURIComponent(message || config.whatsappGreeting || "Hello!");
    return `https://wa.me/${number}?text=${text}`;
  }

  /* -----------------------------------------------------------------------
     1. Hydrate Editable Site Config & Structured Data
     ----------------------------------------------------------------------- */
  function hydrateConfig() {
    document.querySelectorAll("[data-config]").forEach((el) => {
      const key = el.dataset.config;
      if (key === "cityRoleLabel") {
        el.textContent = `Bridal & Wedding Mehendi Artist in ${config.city || "Your City"}`;
        return;
      }
      if (config[key]) {
        el.textContent = config[key];
      }
    });

    document.querySelectorAll(".js-whatsapp-link").forEach((a) => {
      a.href = buildWhatsAppUrl(config.whatsappGreeting);
    });

    document.querySelectorAll(".js-phone-link").forEach((a) => {
      a.href = `tel:${config.phoneRaw || config.phoneDisplay || ""}`;
    });

    document.querySelectorAll(".js-email-link").forEach((a) => {
      a.href = `mailto:${config.email || ""}`;
    });

    document.querySelectorAll(".js-instagram-link").forEach((a) => {
      a.href = config.instagramUrl || "https://instagram.com";
    });

    const logoLink = document.querySelector(".brand-logo");
    if (logoLink && config.brandName) {
      logoLink.setAttribute("aria-label", `${config.brandName} — Home`);
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    // Hide preview endpoint note if user connected a live endpoint
    const endpointNote = document.getElementById("form-endpoint-note");
    if (endpointNote && config.formEndpoint && config.formEndpoint.trim() !== "") {
      endpointNote.hidden = true;
    }

    // Sync JSON-LD LocalBusiness schema
    const schemaEl = document.getElementById("local-business-schema");
    if (schemaEl) {
      try {
        const schema = JSON.parse(schemaEl.textContent);
        schema.name = config.brandName || schema.name;
        schema.url = config.siteUrl || schema.url;
        schema.telephone = config.phoneRaw || schema.telephone;
        schema.email = config.email || schema.email;
        schema.address.addressLocality = config.city || schema.address.addressLocality;
        schema.address.addressRegion = config.state || schema.address.addressRegion;
        schema.address.postalCode = config.postalCode || schema.address.postalCode;
        schema.areaServed = config.serviceAreas || schema.areaServed;
        schema.sameAs = config.instagramUrl ? [config.instagramUrl] : schema.sameAs;
        schemaEl.textContent = JSON.stringify(schema, null, 2);
      } catch (_err) {
        // Keep static JSON-LD intact if parsing fails
      }
    }
  }

  /* -----------------------------------------------------------------------
     2. Sticky Header, Scroll Spy & Mobile Navigation Drawer
     ----------------------------------------------------------------------- */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const drawerClose = document.getElementById("drawer-close");
    const backdrop = document.getElementById("drawer-backdrop");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    const onScroll = () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 40);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Active nav highlight via IntersectionObserver
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute("href");
        return id && id.startsWith("#") ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-40% 0px -52% 0px", threshold: 0 }
      );
      sections.forEach((sec) => spy.observe(sec));
    }

    function openDrawer() {
      if (!drawer || !backdrop || !menuToggle) return;
      backdrop.hidden = false;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      menuToggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      drawerClose?.focus();
    }

    function closeDrawer() {
      if (!drawer || !backdrop || !menuToggle) return;
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      menuToggle.setAttribute("aria-expanded", "false");
      backdrop.hidden = true;
      document.body.style.overflow = "";
    }

    menuToggle?.addEventListener("click", openDrawer);
    drawerClose?.addEventListener("click", closeDrawer);
    backdrop?.addEventListener("click", closeDrawer);
    drawer?.querySelectorAll(".drawer-link").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer?.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* -----------------------------------------------------------------------
     3. Lightbox Modal (Shared by Design Gallery & Instagram Previews)
     ----------------------------------------------------------------------- */
  let lightboxItems = [];
  let lightboxIndex = 0;
  let lastFocusedEl = null;

  function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    const backdrop = document.getElementById("lightbox-backdrop");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const imgEl = document.getElementById("lightbox-img");
    const catEl = document.getElementById("lightbox-category");
    const counterEl = document.getElementById("lightbox-counter");
    const titleEl = document.getElementById("lightbox-title");
    const descEl = document.getElementById("lightbox-desc");
    const reelOverlay = document.getElementById("lightbox-reel-overlay");

    if (!lightbox) return;

    function renderSlide() {
      const item = lightboxItems[lightboxIndex];
      if (!item) return;
      imgEl.src = item.image;
      imgEl.alt = item.alt || item.title || "";
      catEl.textContent = item.categoryLabel || (item.type === "reel" ? "Instagram Reel" : "Instagram");
      counterEl.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
      titleEl.textContent = item.title || "";
      descEl.textContent = item.caption || "";
      if (reelOverlay) {
        reelOverlay.hidden = item.type !== "reel";
      }
      prevBtn.hidden = lightboxItems.length <= 1;
      nextBtn.hidden = lightboxItems.length <= 1;
    }

    window.openLightbox = function (items, index) {
      if (!items || !items.length) return;
      lastFocusedEl = document.activeElement;
      lightboxItems = items;
      lightboxIndex = index;
      renderSlide();
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    };

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    function step(dir) {
      if (lightboxItems.length <= 1) return;
      lightboxIndex = (lightboxIndex + dir + lightboxItems.length) % lightboxItems.length;
      renderSlide();
    }

    closeBtn?.addEventListener("click", closeLightbox);
    backdrop?.addEventListener("click", closeLightbox);
    prevBtn?.addEventListener("click", () => step(-1));
    nextBtn?.addEventListener("click", () => step(1));

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* -----------------------------------------------------------------------
     4. Mehendi Design Gallery with Category Filters
     ----------------------------------------------------------------------- */
  function initGallery() {
    const filtersEl = document.getElementById("gallery-filters");
    const gridEl = document.getElementById("gallery-grid");
    const statusEl = document.getElementById("gallery-status");
    if (!filtersEl || !gridEl) return;

    const categories = data.galleryCategories || [];
    const items = data.galleryItems || [];
    let activeCategory = "all";

    filtersEl.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat.id === activeCategory ? "is-active" : ""}"
          role="tab"
          aria-selected="${cat.id === activeCategory ? "true" : "false"}"
          data-filter="${escapeHtml(cat.id)}"
        >${escapeHtml(cat.label)}</button>
      `
      )
      .join("");

    function renderGrid(filterId) {
      const visible =
        filterId === "all"
          ? items
          : items.filter((item) => item.category === filterId);

      gridEl.innerHTML = visible
        .map(
          (item, idx) => `
          <figure class="gallery-card ${filterId === "all" && item.span === "wide" ? "is-wide" : ""}">
            <img
              src="${escapeHtml(item.image)}"
              alt="${escapeHtml(item.alt)}"
              loading="lazy"
            />
            <button
              type="button"
              class="gallery-card-trigger"
              data-index="${idx}"
              aria-label="View larger preview: ${escapeHtml(item.title)}"
            >
              <span class="gallery-zoom-hint" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <circle cx="11" cy="11" r="7"/>
                  <path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/>
                </svg>
              </span>
              <span class="gallery-card-overlay">
                <span class="gallery-card-cat">${escapeHtml(item.categoryLabel)}</span>
                <span class="gallery-card-title">${escapeHtml(item.title)}</span>
              </span>
            </button>
          </figure>
        `
        )
        .join("");

      gridEl.querySelectorAll(".gallery-card-trigger").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.index) || 0;
          window.openLightbox(visible, idx);
        });
      });

      if (statusEl) {
        statusEl.textContent = `Showing ${visible.length} design${visible.length === 1 ? "" : "s"}.`;
      }
    }

    filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.filter || "all";
        filtersEl.querySelectorAll(".filter-btn").forEach((b) => {
          const isMatch = b === btn;
          b.classList.toggle("is-active", isMatch);
          b.setAttribute("aria-selected", isMatch ? "true" : "false");
        });
        renderGrid(activeCategory);
      });
    });

    renderGrid(activeCategory);
  }

  /* -----------------------------------------------------------------------
     5. Prefill Booking Form Helper (used by Services & Packages CTAs)
     ----------------------------------------------------------------------- */
  function prefillAndScrollToForm({ eventType, preferredStyle, note }) {
    const form = document.getElementById("booking-form");
    const eventSelect = document.getElementById("eventType");
    const styleSelect = document.getElementById("preferredStyle");
    const reqInput = document.getElementById("requirements");
    const contactSection = document.getElementById("contact");

    if (eventSelect && eventType) eventSelect.value = eventType;
    if (styleSelect && preferredStyle) styleSelect.value = preferredStyle;
    if (reqInput && note) reqInput.value = note;

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => {
        const nameInput = document.getElementById("fullName");
        nameInput?.focus({ preventScroll: true });
      }, 650);
    } else if (form) {
      form.scrollIntoView({ behavior: "smooth" });
    }
  }

  /* -----------------------------------------------------------------------
     6. Render Services, Features, Packages & 3-Step Booking Process
     ----------------------------------------------------------------------- */
  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid) return;

    grid.innerHTML = (data.services || [])
      .map(
        (srv) => `
        <article class="service-card reveal">
          <div class="service-media">
            <img
              src="${escapeHtml(srv.image)}"
              alt="${escapeHtml(srv.alt)}"
              loading="lazy"
            />
          </div>
          <div class="service-body">
            <h3 class="service-title">${escapeHtml(srv.title)}</h3>
            <p class="service-desc">${escapeHtml(srv.description)}</p>
            <button
              type="button"
              class="btn btn-outline-dark btn-sm service-cta"
              data-event="${escapeHtml(srv.eventType)}"
              data-style="${escapeHtml(srv.preferredStyle)}"
              data-title="${escapeHtml(srv.title)}"
            >Enquire Now</button>
          </div>
        </article>
      `
      )
      .join("");

    grid.querySelectorAll(".service-cta").forEach((btn) => {
      btn.addEventListener("click", () => {
        prefillAndScrollToForm({
          eventType: btn.dataset.event,
          preferredStyle: btn.dataset.style,
          note: `I would like to enquire about ${btn.dataset.title}.`
        });
      });
    });
  }

  function renderFeatures() {
    const grid = document.getElementById("features-grid");
    if (!grid) return;

    grid.innerHTML = (data.features || [])
      .map(
        (feat) => `
        <article class="feature-card reveal">
          <div class="feature-icon">${FEATURE_ICONS[feat.icon] || FEATURE_ICONS.detail}</div>
          <h3 class="feature-title">${escapeHtml(feat.title)}</h3>
          <p class="feature-desc">${escapeHtml(feat.description)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderPackages() {
    const grid = document.getElementById("packages-grid");
    if (!grid) return;

    const prices = config.packagePrices || {};

    grid.innerHTML = (data.packages || [])
      .map((pkg) => {
        const rawPrice = prices[pkg.id];
        const hasPrice = rawPrice !== null && rawPrice !== undefined && String(rawPrice).trim() !== "";
        const priceLabel = hasPrice ? String(rawPrice) : "Get a Custom Quote";
        const priceCaption = hasPrice
          ? "Editable pricing · Final quote confirmed on consultation"
          : "Tailored to coverage, intricacy & venue location";

        return `
          <article class="package-card ${pkg.featured ? "is-featured" : ""} reveal">
            ${pkg.featured ? `<span class="package-tag">Most Requested</span>` : ""}
            <h3 class="package-name">${escapeHtml(pkg.name)}</h3>
            <p class="package-subtitle">${escapeHtml(pkg.subtitle)}</p>
            <div class="package-price-box">
              <span class="package-price">${escapeHtml(priceLabel)}</span>
              <span class="package-price-caption">${escapeHtml(priceCaption)}</span>
            </div>
            <ul class="package-features">
              ${pkg.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
            <button
              type="button"
              class="btn ${pkg.featured ? "btn-primary" : "btn-outline-dark"} btn-block package-cta"
              data-event="${escapeHtml(pkg.eventType)}"
              data-style="${escapeHtml(pkg.preferredStyle)}"
              data-pkg="${escapeHtml(pkg.name)}"
            >${hasPrice ? "Book Package" : "Get a Custom Quote"}</button>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".package-cta").forEach((btn) => {
      btn.addEventListener("click", () => {
        prefillAndScrollToForm({
          eventType: btn.dataset.event,
          preferredStyle: btn.dataset.style,
          note: `Interested in the ${btn.dataset.pkg}. Please share availability and quote.`
        });
      });
    });
  }

  function renderProcess() {
    const grid = document.getElementById("process-grid");
    if (!grid) return;

    grid.innerHTML = (data.bookingSteps || [])
      .map(
        (step) => `
        <article class="process-step reveal">
          <span class="step-numeral" aria-hidden="true">${escapeHtml(step.number)}</span>
          <h3 class="step-title">Step ${Number(step.number)}: ${escapeHtml(step.title)}</h3>
          <p class="step-desc">${escapeHtml(step.description)}</p>
        </article>
      `
      )
      .join("");
  }

  /* -----------------------------------------------------------------------
     7. Testimonials Slider (Accessible + Touch Swipe + Pause on Hover)
     ----------------------------------------------------------------------- */
  function initTestimonials() {
    const slider = document.getElementById("testimonial-slider");
    const track = document.getElementById("testimonial-track");
    const dotsEl = document.getElementById("slider-dots");
    const prevBtn = document.getElementById("slider-prev");
    const nextBtn = document.getElementById("slider-next");
    const reviews = data.testimonials || [];

    if (!track || !dotsEl || !reviews.length) return;

    let current = 0;
    let timer = null;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    track.innerHTML = reviews
      .map(
        (rev, idx) => `
        <article class="testimonial-slide" role="tabpanel" aria-label="Testimonial ${idx + 1} of ${reviews.length}">
          <span class="quote-mark" aria-hidden="true">&ldquo;</span>
          ${rev.isPlaceholder ? `<span class="placeholder-flag">Placeholder Review — Replace With Genuine Feedback</span>` : ""}
          <blockquote class="testimonial-quote">${escapeHtml(rev.quote)}</blockquote>
          <p class="testimonial-author">${escapeHtml(rev.name)}</p>
          <p class="testimonial-meta">${escapeHtml(rev.event)} &middot; ${escapeHtml(rev.location)}</p>
        </article>
      `
      )
      .join("");

    dotsEl.innerHTML = reviews
      .map(
        (_, idx) => `
        <button
          type="button"
          class="slider-dot ${idx === 0 ? "is-active" : ""}"
          role="tab"
          aria-selected="${idx === 0 ? "true" : "false"}"
          aria-label="Go to testimonial ${idx + 1}"
          data-slide="${idx}"
        ></button>
      `
      )
      .join("");

    function goTo(index) {
      current = (index + reviews.length) % reviews.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dotsEl.querySelectorAll(".slider-dot").forEach((dot, idx) => {
        const active = idx === current;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    prevBtn?.addEventListener("click", () => goTo(current - 1));
    nextBtn?.addEventListener("click", () => goTo(current + 1));
    dotsEl.querySelectorAll(".slider-dot").forEach((dot) => {
      dot.addEventListener("click", () => goTo(Number(dot.dataset.slide) || 0));
    });

    // Touch swipe support
    let startX = 0;
    slider?.addEventListener(
      "touchstart",
      (e) => {
        startX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    slider?.addEventListener(
      "touchend",
      (e) => {
        const delta = e.changedTouches[0].clientX - startX;
        if (Math.abs(delta) > 50) {
          goTo(delta < 0 ? current + 1 : current - 1);
        }
      },
      { passive: true }
    );

    // Gentle auto-advance (paused on hover / focus / reduced motion)
    function startAuto() {
      if (reduceMotion || reviews.length <= 1) return;
      stopAuto();
      timer = window.setInterval(() => goTo(current + 1), 6500);
    }

    function stopAuto() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }

    slider?.addEventListener("mouseenter", stopAuto);
    slider?.addEventListener("mouseleave", startAuto);
    slider?.addEventListener("focusin", stopAuto);
    slider?.addEventListener("focusout", startAuto);
    startAuto();
  }

  /* -----------------------------------------------------------------------
     8. Instagram Gallery Mosaic
     ----------------------------------------------------------------------- */
  function renderInstagram() {
    const grid = document.getElementById("instagram-grid");
    if (!grid) return;

    const posts = data.instagramPosts || [];

    grid.innerHTML = posts
      .map(
        (post, idx) => `
        <article class="ig-tile reveal">
          <button
            type="button"
            class="ig-tile-btn"
            data-ig-index="${idx}"
            aria-label="Preview ${post.type === "reel" ? "Instagram Reel" : "Instagram photo"}: ${escapeHtml(post.title)}"
          >
            <img
              src="${escapeHtml(post.image)}"
              alt="${escapeHtml(post.alt)}"
              loading="lazy"
            />
            ${
              post.type === "reel"
                ? `<span class="ig-reel-pill" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    ${escapeHtml(post.duration || "Reel")}
                  </span>`
                : ""
            }
            <span class="ig-hover-caption">${escapeHtml(post.title)}</span>
          </button>
        </article>
      `
      )
      .join("");

    grid.querySelectorAll(".ig-tile-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.igIndex) || 0;
        window.openLightbox(posts, idx);
      });
    });
  }

  /* -----------------------------------------------------------------------
     9. Accessible FAQ Accordion
     ----------------------------------------------------------------------- */
  function initFaq() {
    const list = document.getElementById("faq-list");
    if (!list) return;

    const faqs = data.faqs || [];

    list.innerHTML = faqs
      .map(
        (faq, idx) => `
        <div class="faq-item ${idx === 0 ? "is-open" : ""}">
          <h3>
            <button
              type="button"
              class="faq-question"
              aria-expanded="${idx === 0 ? "true" : "false"}"
              aria-controls="faq-panel-${idx}"
              id="faq-btn-${idx}"
            >
              <span class="faq-q-text">${escapeHtml(faq.question)}</span>
              <span class="faq-plus" aria-hidden="true"></span>
            </button>
          </h3>
          <div
            class="faq-panel"
            id="faq-panel-${idx}"
            role="region"
            aria-labelledby="faq-btn-${idx}"
          >
            <div class="faq-panel-inner">
              <p>${escapeHtml(faq.answer)}</p>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    list.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.contains("is-open");

        // Close others for a calm, uncluttered accordion experience
        list.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("is-open");
          other.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* -----------------------------------------------------------------------
     10. Contact & Booking Form Validation + Endpoint + WhatsApp Enquiry
     ----------------------------------------------------------------------- */
  function initBookingForm() {
    const form = document.getElementById("booking-form");
    const feedbackEl = document.getElementById("form-feedback");
    const submitBtn = document.getElementById("submit-enquiry-btn");
    const waBtn = document.getElementById("form-whatsapp-btn");
    const eventDateInput = document.getElementById("eventDate");

    if (!form) return;

    // Prevent selecting past dates
    if (eventDateInput) {
      const today = new Date().toISOString().split("T")[0];
      eventDateInput.setAttribute("min", today);
    }

    const fields = {
      fullName: {
        validate: (v) => v.trim().length >= 2 || "Please enter your full name."
      },
      phone: {
        validate: (v) => {
          const digits = v.replace(/\D/g, "");
          return (
            (digits.length >= 10 && digits.length <= 15) ||
            "Please enter a valid 10–15 digit phone number."
          );
        }
      },
      eventType: {
        validate: (v) => v !== "" || "Please select your event type."
      },
      eventDate: {
        validate: (v) => {
          if (!v) return "Please choose your event date.";
          const today = new Date().toISOString().split("T")[0];
          return v >= today || "Please select today or a future date.";
        }
      },
      eventLocation: {
        validate: (v) => v.trim().length >= 2 || "Please enter your event city or venue."
      },
      peopleCount: {
        validate: (v) => {
          const num = Number(v);
          return (
            (Number.isInteger(num) && num >= 1 && num <= 200) ||
            "Please enter a valid number of people (1–200)."
          );
        }
      },
      preferredStyle: {
        validate: (v) => v !== "" || "Please choose a preferred mehendi style."
      }
    };

    function setFieldError(name, message) {
      const input = form.elements[name];
      const errEl = document.getElementById(`err-${name}`);
      const group = input?.closest(".form-group");
      if (errEl) errEl.textContent = message || "";
      if (group) group.classList.toggle("has-error", Boolean(message));
      if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
    }

    function validateAll() {
      let valid = true;
      let firstInvalid = null;
      Object.keys(fields).forEach((name) => {
        const input = form.elements[name];
        const value = input ? input.value : "";
        const result = fields[name].validate(value);
        if (result !== true) {
          setFieldError(name, result);
          valid = false;
          if (!firstInvalid) firstInvalid = input;
        } else {
          setFieldError(name, "");
        }
      });
      if (!valid && firstInvalid) {
        firstInvalid.focus();
      }
      return valid;
    }

    // Live clear on input
    Object.keys(fields).forEach((name) => {
      const input = form.elements[name];
      if (!input) return;
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          const result = fields[name].validate(input.value);
          setFieldError(name, result === true ? "" : result);
        }
      });
      input.addEventListener("change", () => {
        const result = fields[name].validate(input.value);
        setFieldError(name, result === true ? "" : result);
      });
    });

    function showFeedback(type, htmlContent) {
      if (!feedbackEl) return;
      feedbackEl.className = `form-feedback is-${type}`;
      feedbackEl.innerHTML = htmlContent;
      feedbackEl.hidden = false;
    }

    function getFormData() {
      return {
        fullName: form.elements.fullName.value.trim(),
        phone: form.elements.phone.value.trim(),
        eventType: form.elements.eventType.value,
        eventDate: form.elements.eventDate.value,
        eventLocation: form.elements.eventLocation.value.trim(),
        peopleCount: form.elements.peopleCount.value.trim(),
        preferredStyle: form.elements.preferredStyle.value,
        requirements: form.elements.requirements.value.trim()
      };
    }

    function composeWhatsAppMessage(d) {
      const lines = [
        `Hello ${config.brandName || "Meher Henna Artistry"}! I'd like to enquire about a mehendi appointment:`,
        d.fullName ? `• Name: ${d.fullName}` : "",
        d.phone ? `• Phone: ${d.phone}` : "",
        d.eventType ? `• Event Type: ${d.eventType}` : "",
        d.eventDate ? `• Event Date: ${d.eventDate}` : "",
        d.eventLocation ? `• Location: ${d.eventLocation}` : "",
        d.peopleCount ? `• People: ${d.peopleCount}` : "",
        d.preferredStyle ? `• Preferred Style: ${d.preferredStyle}` : "",
        d.requirements ? `• Notes: ${d.requirements}` : ""
      ].filter(Boolean);
      return lines.join("\n");
    }

    waBtn?.addEventListener("click", () => {
      const d = getFormData();
      const url = buildWhatsAppUrl(composeWhatsAppMessage(d));
      window.open(url, "_blank", "noopener,noreferrer");
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (feedbackEl) feedbackEl.hidden = true;

      if (!validateAll()) {
        showFeedback("error", "Please review the highlighted fields above and try again.");
        return;
      }

      const payload = getFormData();
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      const endpoint = (config.formEndpoint || "").trim();

      if (endpoint) {
        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              ...payload,
              source: config.brandName || "Mehendi Landing Page"
            })
          });

          if (!response.ok) {
            throw new Error(`Server responded with status ${response.status}`);
          }

          showFeedback(
            "success",
            `Thank you, <strong>${escapeHtml(payload.fullName)}</strong>! Your enquiry for <strong>${escapeHtml(payload.eventDate)}</strong> has been received. We will contact you shortly.`
          );
          form.reset();
          form.elements.peopleCount.value = "1";
        } catch (_err) {
          showFeedback(
            "error",
            `We could not send your enquiry right now due to a connection issue. Please try again or tap <strong>Send via WhatsApp</strong> below for an instant reply.`
          );
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      } else {
        // Preview / unconfigured mode — no fake backend transmission
        const waUrl = buildWhatsAppUrl(composeWhatsAppMessage(payload));
        window.setTimeout(() => {
          showFeedback(
            "success",
            `Thank you, <strong>${escapeHtml(payload.fullName)}</strong>! Your details for <strong>${escapeHtml(payload.eventType)}</strong> (${escapeHtml(payload.eventDate)}) passed validation. Because no live submission endpoint is configured yet, tap <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="inline-link">Send via WhatsApp</a> to deliver this enquiry directly.`
          );
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }, 350);
      }
    });
  }

  /* -----------------------------------------------------------------------
     11. Smooth Scroll Reveal Observer
     ----------------------------------------------------------------------- */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* -----------------------------------------------------------------------
     Initialize App
     ----------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfig();
    initNavigation();
    initLightbox();
    initGallery();
    renderServices();
    renderFeatures();
    renderPackages();
    renderProcess();
    initTestimonials();
    renderInstagram();
    initFaq();
    initBookingForm();
    initScrollReveal();
  });
})();

(() => {
  const projectName = window.PROJECT_NAME || "Koru Homes";
  const projectMotto = window.PROJECT_MOTTO || "Safer Homes for Autistic Children";

  document.querySelectorAll("[data-project-name]").forEach((element) => {
    element.textContent = projectName;
  });

  document.title = `${projectName} | ${projectMotto}`;

  // Optional risky-versus-safer example photos can be added to assets later. Show a placeholder until then.
  document.querySelectorAll("img[data-optional-photo]").forEach((image) => {
    const showPlaceholder = () => {
      const frame = image.closest(".risk-safe-image");
      if (frame) frame.classList.add("is-empty");
      image.remove();
    };
    image.addEventListener("error", showPlaceholder, { once: true });
    if (image.complete && image.naturalWidth === 0) showPlaceholder();
  });

  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");

  if (menuToggle && primaryNav) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      primaryNav.classList.toggle("is-open", !isOpen);
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  // Reveal content as it enters the viewport, and reverse the transition as it
  // leaves. Keeping elements observed lets the animation replay on every visit.
  // Motion is disabled for visitors who prefer reduced motion.
  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    }, {
      root: null,
      rootMargin: "0px 0px -6% 0px",
      threshold: 0
    });

    const addReveal = (selector, direction = "from-bottom", stagger = false) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((element, index) => {
        if (element.classList.contains("scroll-reveal")) return;
        element.classList.add("scroll-reveal", direction);
        if (stagger) {
          element.style.setProperty("--reveal-delay", `${Math.min(index * 105, 420)}ms`);
        }
        revealObserver.observe(element);
      });
    };

    addReveal(".brand-banner-art", "from-left");
    addReveal(".brand-banner-copy", "from-right");
    addReveal(".hero-copy", "from-left");
    addReveal(".hero-visual", "from-right");
    addReveal(".principle-layout > .overline", "from-left");
    addReveal(".principle-statement", "from-right");
    addReveal(".project-description-copy", "from-left");
    addReveal(".project-description-art", "from-right");
    addReveal(".risk-safe-heading", "from-left");
    addReveal(".risk-safe-card", "from-bottom", true);
    addReveal(".home-risks-heading", "from-left");
    addReveal(".home-risk-card", "from-bottom", true);
    addReveal(".collective-kicker", "from-left");
    addReveal(".collective-heading", "from-right");
    addReveal(".collective-image-wall", "from-left");
    addReveal(".collective-voice", "from-right", true);
    addReveal(".section-intro > div:first-child", "from-left");
    addReveal(".section-intro > .section-lead", "from-right");
    addReveal(".why-art", "from-left");
    addReveal(".text-row", "from-right", true);
    addReveal(".approach-note", "from-left");
    addReveal(".process-card", "from-bottom", true);
    addReveal(".caution-note", "from-right");
    addReveal(".request-form-frame", "from-bottom");
    addReveal(".resource-group-title", "from-left");
    addReveal(".resource-row", "from-right", true);
    addReveal(".list-footnote", "from-left");
    addReveal(".research-copy", "from-left");
    addReveal(".research-row", "from-right", true);
    addReveal(".footer-main", "from-left");
    addReveal(".footer-bottom", "from-bottom");

    document.body.classList.add("motion-ready");
  }
})();

(() => {
  const projectName = window.PROJECT_NAME || "Safer Homes for Autistic Children";

  document.querySelectorAll("[data-project-name]").forEach((element) => {
    element.textContent = projectName;
  });

  document.title = projectName;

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
})();

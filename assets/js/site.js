(function () {
  const SITE_VERSION = "v22";

  /** Format partial or full US phone input as (XXX) XXX-XXXX */
  function formatPhoneInput(raw) {
    const digits = raw.replace(/\D/g, "").slice(0, 10);
    if (digits.length === 0) return "";
    if (digits.length <= 3) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }

  document.querySelectorAll("[data-version]").forEach((el) => {
    el.textContent = SITE_VERSION;
  });
  window.SITE_VERSION = SITE_VERSION;

  const header = document.querySelector("[data-header]");
  const hero = document.querySelector(".hero");

  const syncHeaderState = () => {
    if (!header) return;
    if (!hero) {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      return;
    }
    const heroBottom = hero.getBoundingClientRect().bottom;
    header.classList.toggle("is-scrolled", heroBottom <= header.offsetHeight);
  };

  window.addEventListener("scroll", () => {
    syncHeaderState();
    syncRotation();
  }, { passive: true });
  window.addEventListener("resize", () => {
    syncHeaderState();
    syncRotation();
  }, { passive: true });
  syncHeaderState();

  const services = [
    {
      id: "sewer-mains",
      label: "Sewer & mains",
      title: "Mains & sewer lines",
      sub: "Water mains and sewer laterals run underground from the street to your property. We excavate for repairs, replacements, and new hookups.",
      image: "/assets/images/sewer-lines.jpeg",
      video: "/assets/video/hero.mp4",
    },
    {
      id: "residential",
      label: "Residential",
      title: "Residential excavating",
      sub: "Foundations, additions, drainage, and yard work — done carefully around homes, driveways, and landscaping in North Jersey.",
      image: "/assets/images/residential-excavating-01.png",
      video: "/assets/video/hero.mp4",
    },
    {
      id: "demolition",
      label: "Demolition",
      title: "Demolition & removal",
      sub: "Tear-out, structure removal, and haul-off — site cleared and ready for what comes next.",
      image: "/assets/images/demolition-01.png",
      video: "/assets/video/hero.mp4",
    },
    {
      id: "snow",
      label: "Snow plowing",
      title: "Commercial snow plowing",
      sub: "Keep your lot, storefront, or commercial property clear all winter — reliable coverage when the forecast turns.",
      image: "/assets/images/snow-removal-02.png",
      video: "/assets/video/snow-plowing.mp4",
    },
  ];

  const heroVideo = document.querySelector("[data-hero-video]");
  const heroPoster = document.querySelector("[data-hero-poster]");
  const heroTitle = document.querySelector("[data-hero-title]");
  const heroSub = document.querySelector("[data-hero-sub]");
  const tabs = document.querySelectorAll("[data-service-tab]");

  let activeId = "sewer-mains";
  const ROTATE_MS = 4000;
  const AUTO_LOOPS = 2;
  const MAX_AUTO_ROTATIONS = AUTO_LOOPS * services.length - 1;
  let rotateTimer = null;
  let autoRotations = 0;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function getNextServiceId(currentId) {
    const idx = services.findIndex((s) => s.id === currentId);
    return services[(idx + 1) % services.length].id;
  }

  function autoRotationDone() {
    return autoRotations >= MAX_AUTO_ROTATIONS;
  }

  function shouldRotate() {
    if (reduceMotion || document.hidden) return false;
    if (!hero) return true;
    const rect = hero.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < window.innerHeight;
  }

  function stopRotation() {
    window.clearTimeout(rotateTimer);
    rotateTimer = null;
  }

  function scheduleRotation() {
    stopRotation();
    if (!shouldRotate() || autoRotationDone()) return;

    rotateTimer = window.setTimeout(() => {
      rotateTimer = null;
      if (!shouldRotate()) {
        if (!autoRotationDone()) scheduleRotation();
        return;
      }
      if (autoRotationDone()) return;

      setService(getNextServiceId(activeId));
      autoRotations += 1;

      if (autoRotationDone()) {
        stopRotation();
        return;
      }

      scheduleRotation();
    }, ROTATE_MS);
  }

  function syncRotation() {
    if (autoRotationDone()) {
      stopRotation();
      return;
    }
    if (shouldRotate()) {
      if (!rotateTimer) scheduleRotation();
    } else {
      stopRotation();
    }
  }

  function setService(id) {
    const svc = services.find((s) => s.id === id);
    if (!svc) return;
    activeId = id;

    tabs.forEach((tab) => {
      const on = tab.dataset.serviceTab === id;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });

    if (heroTitle) heroTitle.textContent = svc.title;
    if (heroSub) heroSub.textContent = svc.sub;

    if (heroPoster) {
      heroPoster.style.backgroundImage = `url("${svc.image}")`;
    }

    if (heroVideo) {
      const current = heroVideo.querySelector("source")?.getAttribute("src") || "";
      if (current !== svc.video) {
        const wasPlaying = !heroVideo.paused;
        const source = heroVideo.querySelector("source");
        if (source) source.setAttribute("src", svc.video);
        heroVideo.load();
        if (wasPlaying) heroVideo.play().catch(() => {});
      }
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setService(tab.dataset.serviceTab);
      scheduleRotation();
    });
  });

  setService(activeId);
  scheduleRotation();

  document.addEventListener("visibilitychange", syncRotation);

  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  document.querySelectorAll("[data-quote-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const serviceSelect = document.querySelector('.quote-form [name="service"]');
      if (serviceSelect && activeId) serviceSelect.value = activeId;
      document.querySelector("#quote")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const phoneInput = document.querySelector('.quote-form [name="phone"]');
  phoneInput?.addEventListener("input", (event) => {
    event.target.value = formatPhoneInput(event.target.value);
  });

  const quoteForm = document.querySelector(".quote-form");
  quoteForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.href = "tel:+19732566497";
  });
})();

(function () {
  const SITE_VERSION = "v02";

  document.querySelectorAll("[data-version]").forEach((el) => {
    el.textContent = SITE_VERSION;
  });
  window.SITE_VERSION = SITE_VERSION;

  const header = document.querySelector("[data-header]");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const services = [
    {
      id: "excavation",
      label: "Excavation",
      title: "Excavation",
      sub: "Frank Tuscano Excavation — precision digging, foundations, and site work in Little Falls and North Jersey.",
      image: "/assets/images/service-excavation.jpeg",
      video: "/assets/video/hero.mp4",
    },
    {
      id: "hauling",
      label: "Dirt hauling",
      title: "Dirt hauling",
      sub: "Autocar fleet on call — load, haul, and clear so your job stays on schedule.",
      image: "/assets/images/service-hauling.jpeg",
      video: "/assets/video/hero-alt.mp4",
    },
    {
      id: "trenching",
      label: "Trenching",
      title: "Trenching & utilities",
      sub: "Deep trench work for sewer, water, and utility runs — residential and commercial.",
      image: "/assets/images/service-trenching.jpeg",
      video: "/assets/video/hero.mp4",
    },
    {
      id: "site-prep",
      label: "Site prep",
      title: "Site prep & grading",
      sub: "Clear, grade, and stage your lot before the next trade arrives.",
      image: "/assets/images/gallery-02.jpeg",
      video: "/assets/video/hero-alt.mp4",
    },
  ];

  const heroVideo = document.querySelector("[data-hero-video]");
  const heroPoster = document.querySelector("[data-hero-poster]");
  const heroTitle = document.querySelector("[data-hero-title]");
  const heroSub = document.querySelector("[data-hero-sub]");
  const tabs = document.querySelectorAll("[data-service-tab]");

  let activeId = "excavation";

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
    tab.addEventListener("click", () => setService(tab.dataset.serviceTab));
  });

  setService(activeId);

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
      document.querySelector("#quote")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const quoteForm = document.querySelector(".quote-form");
  quoteForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.href = "tel:+19732566497";
  });
})();

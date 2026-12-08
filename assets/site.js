/* Brainset Coaching Academy — shared behaviour (scroll reveal, header state). No dependencies. */
document.documentElement.classList.add("js");

(() => {
  // header glass state
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // language menu: close on outside click, Escape, or when a language is chosen
  const langMenu = document.querySelector(".lang-menu");
  if (langMenu) {
    document.addEventListener("click", (event) => {
      if (langMenu.open && !langMenu.contains(event.target)) langMenu.open = false;
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && langMenu.open) {
        langMenu.open = false;
        langMenu.querySelector("summary").focus();
      }
    });
    langMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => (langMenu.open = false)));
  }

  // staggered children
  document.querySelectorAll("[data-stagger]").forEach((container) => {
    const step = Number(container.dataset.stagger) || 0.08;
    Array.from(container.children).forEach((child, index) => {
      child.classList.add("reveal");
      child.style.setProperty("--delay", `${Math.min(index, 8) * step}s`);
    });
  });

  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
})();

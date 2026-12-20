if (
  "IntersectionObserver" in window &&
  matchMedia("(prefers-reduced-motion: no-preference)").matches
) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const section = entry.target;
      observer.unobserve(section);
      if (section.matches(":focus-within")) continue;

      section.classList.add("revealing");
      const finish = () => {
        section.classList.remove("revealing");
        section.removeEventListener("focusin", finish);
        section.removeEventListener("animationend", finish);
      };
      section.addEventListener("focusin", finish);
      section.addEventListener("animationend", finish);
    }
  });

  const sections = document.querySelectorAll(
    ".profile > section:not(.skills, .timeline), .skill-card, .timeline h2, .timeline li, .project, .outro h2, .end-art, .outro .email, .outro .credit, .study section > :is(h2, p, .chips), .challenge, .persona, .art",
  );
  for (const section of sections) observer.observe(section);

  // Observe individual rows so the lower bars on tall cards wait their turn.
  const bars = document.querySelectorAll(".skill-card li > div");
  if (bars.length) {
    const fill = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio < 0.9) continue;
          entry.target.classList.remove("awaiting-fill");
          fill.unobserve(entry.target);
        }
      },
      { threshold: 0.9, rootMargin: "0px 0px -24px" },
    );
    for (const bar of bars) {
      bar.classList.add("awaiting-fill");
      fill.observe(bar);
    }
  }
}

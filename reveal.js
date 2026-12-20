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

// Only move the decorative layers. Screens and their captions scroll normally.
{
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const scene = document.querySelector(".scene");
  const gallery = document.querySelector(".gallery");
  const cover = document.querySelector(".cover");
  const footer = document.querySelector(".outro");
  const clamp = (n) => Math.max(0, Math.min(n, 1));
  let frame = 0;
  let previousTime = 0;
  let position = window.scrollY;

  function paint(now) {
    frame = 0;
    const elapsed = previousTime ? now - previousTime : 16;
    previousTime = now;
    const target = window.scrollY;
    position += (target - position) * (1 - Math.exp(-elapsed / 100));
    if (Math.abs(target - position) < 0.2) position = target;

    const height = window.innerHeight;
    const offset = target - position;
    const footerTop = footer?.getBoundingClientRect().top;
    if (scene) {
      const bounds = scene.getBoundingClientRect();
      const top = bounds.top + offset;
      const screens = gallery.getBoundingClientRect().top + offset;
      const progress = clamp(-top / Math.max(1, bounds.height - height));
      const visibility = clamp((height - screens) / (height * 0.9));
      scene.style.setProperty("--shift", (0.5 - progress) * 76 + "svh");
      scene.style.setProperty(
        "--intensity",
        clamp((height - top) / height) * (0.12 + 0.46 * visibility),
      );
    }
    if (cover) {
      cover.style.setProperty(
        "--shift",
        Math.min(height, position) * 0.18 + "px",
      );
    }
    if (footer) {
      const distance = footerTop + offset;
      footer.style.setProperty(
        "--shift",
        (clamp(distance / height) - 0.35) * -58 + "px",
      );
    }
    if (position !== target) schedule();
    else previousTime = 0;
  }

  function schedule() {
    if (!frame && !motion.matches) frame = requestAnimationFrame(paint);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    frame = previousTime = 0;
    position = window.scrollY;
    for (const element of [cover, scene, footer]) {
      element?.style.removeProperty("--shift");
    }
    scene?.style.removeProperty("--intensity");
    schedule();
  }
  motion.addEventListener("change", syncMotion);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", syncMotion);
  syncMotion();
}

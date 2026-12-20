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

  // Only animate content entering the viewport. Deep links and the first
  // screen stay immediately readable, even on a restored scroll position.
  const sections = document.querySelectorAll(
    ".profile > section:not(.skills, .timeline), .skill-card, .timeline h2, .timeline li, .project, .outro h2, .end-art, .outro .email, .outro .credit, .study section > :is(h2, p, .chips), .challenge, .persona, .art",
  );
  for (const section of sections) {
    if (section.getBoundingClientRect().top >= innerHeight) {
      observer.observe(section);
    }
  }
}

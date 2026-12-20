const projects = [
  {
    name: "Avacoach",
    url: "/avacoach/",
    accent: "#5075ff",
    logo: "/avacoach/logo.png",
    brief: "English practice with an AI conversation partner",
  },
  {
    name: "DoExam",
    url: "/doexam/",
    accent: "#1cccba",
    logo: "/doexam/logo.png",
    brief: "Online exams, from question writing to results",
  },
  {
    name: "SCiNiTO",
    url: "/scinito/",
    accent: "#539cff",
    monochrome: true,
    logo: "/scinito/logo.png",
    brief: "Academic search and shared research projects",
  },
  {
    name: "Mira",
    url: "/mira/",
    accent: "#ff821e",
    logo: "/mira/logo.png",
    brief: "AI trip planning and saved destinations",
  },
  {
    name: "GoGreen",
    url: "/gogreen/",
    accent: "#47b75a",
    logo: "/gogreen/logo.png",
    brief: "Recycling pickup and rewards in Oman",
  },
  {
    name: "Noron",
    url: "/noron/",
    accent: "#b16aff",
    monochrome: true,
    logo: "/noron/logo.png",
    brief: "A bilingual school management app",
  },
  {
    name: "DAM",
    url: "/dam/",
    accent: "#00c9c6",
    logo: "/dam/logo.png",
    brief: "Mobile access to home healthcare services",
  },
  {
    name: "Dey Bank",
    url: "/dey-bank/",
    accent: "#00cef0",
    monochrome: true,
    logo: "/dey-bank/logo.png",
    brief: "Everyday banking on mobile",
  },
  {
    name: "Vocheh",
    url: "/vocheh/",
    accent: "#32ecda",
    monochrome: true,
    logo: "/vocheh/logo.png",
    brief: "An online store for Iranian fashion",
  },
  {
    name: "Roomi Rentals",
    url: "/roomi-rentals/",
    accent: "#ff314f",
    logo: "/roomi-rentals/logo.png",
    brief: "Rooms and flatmates in Muscat",
  },
  {
    name: "Spinit",
    url: "/spinit/",
    accent: "#ff632a",
    logo: "/spinit/logo.png",
    brief: "Music streaming with a virtual record player",
  },
  {
    name: "XO Media",
    url: "/xo-media/",
    accent: "#ff604a",
    logo: "/xo-media/logo.png",
    brief: "A digital marketing agency website",
  },
  {
    name: "Eloras",
    url: "/eloras/",
    accent: "#f74468",
    monochrome: true,
    logo: "/eloras/logo.png",
    brief: "A creative showcase for a marketing agency",
  },
  {
    name: "Siahkolah",
    url: "/siahkolah/",
    accent: "#ffce00",
    monochrome: true,
    logo: "/siahkolah/logo.png",
    brief: "Practical business courses for professionals",
  },
  {
    name: "Noex Media",
    url: "/noex-media/",
    accent: "#ff3842",
    logo: "/noex-media/logo.png",
    brief: "Digital marketing services for businesses",
  },
  {
    name: "Noex Consulting",
    url: "/noex-consulting/",
    accent: "#53a8ff",
    logo: "/noex-consulting/logo.png",
    brief: "A consulting firm’s services in Irvine",
  },
];

// The PNG alpha channel limits the hover tint to the mark itself.
function styleThumbnail(element, project) {
  if (!project.monochrome) return;
  element.classList.add("monochrome");
  element.style.setProperty("--mark", `url("${project.logo}")`);
}

// Use the same palette for the static grid and the Projects popover.
for (const card of document.querySelectorAll("#projects .project")) {
  const project = projects.find(({ url }) => url === card.pathname);
  if (!project) continue;
  card.style.setProperty("--accent", project.accent);
  styleThumbnail(card.querySelector(".logo"), project);
}

// The ordinary link goes to the homepage grid without JavaScript or popover support.
const projectsLink = document.querySelector(".projects-link");
if (projectsLink && "showPopover" in HTMLElement.prototype) {
  const panel = document.createElement("div");
  panel.id = "project-list";
  panel.popover = "auto";

  const button = document.createElement("button");
  button.type = "button";
  button.className = projectsLink.className;
  button.textContent = projectsLink.textContent;
  button.popoverTargetElement = panel;

  for (const project of projects) {
    const { name, url, logo, brief, accent } = project;
    const link = document.createElement("a");
    link.href = url;
    link.style.setProperty("--accent", accent);
    if (location.pathname === url) link.setAttribute("aria-current", "page");

    const thumbnail = document.createElement("span");
    thumbnail.className = "thumbnail";
    styleThumbnail(thumbnail, project);
    const image = document.createElement("img");
    image.src = logo;
    image.alt = `${name} logo`;
    image.setAttribute("aria-hidden", "true");
    image.loading = "lazy";

    const text = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = name;
    text.append(title, brief);
    thumbnail.append(image);
    link.append(thumbnail, text);
    panel.append(link);
  }

  projectsLink.replaceWith(button, panel);
  panel.addEventListener("toggle", () => {
    if (panel.matches(":popover-open")) panel.scrollTop = 0;
  });
  // Tab can leave a non-modal popover without dismissing it.
  document.addEventListener("focusin", (event) => {
    if (
      panel.matches(":popover-open") &&
      event.target !== button &&
      !panel.contains(event.target)
    ) {
      panel.hidePopover();
    }
  });
}

// Move the label inside a stable hit area so the link never chases the cursor.
const gentleMotion = matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
);
for (const item of document.querySelectorAll(
  ".site-header nav > :is(a, button)",
)) {
  const label = document.createElement("span");
  label.className = "nav-label";
  label.append(...item.childNodes);
  item.append(label);

  item.addEventListener("pointermove", (event) => {
    if (!gentleMotion.matches || event.pointerType !== "mouse") return;
    const rect = item.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    label.style.setProperty("--pull-x", `${x * 14}px`);
    label.style.setProperty("--pull-y", `${y * 8}px`);
  });
  item.addEventListener("pointerleave", () => {
    label.style.removeProperty("--pull-x");
    label.style.removeProperty("--pull-y");
  });
}

// On small screens the same links and project list share a single popover.
const nav = document.querySelector(".site-header nav");
const projectList = nav?.querySelector("#project-list");
if (projectList) {
  const mobile = matchMedia("(max-width: 800px)");
  const projectsButton = nav.querySelector("button.projects-link");
  const menu = document.createElement("div");
  menu.id = "mobile-menu";
  menu.popover = "auto";

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "menu-toggle";
  toggle.setAttribute("aria-label", "Menu");
  toggle.setAttribute("aria-controls", menu.id);
  toggle.popoverTargetElement = menu;
  toggle.append(document.createElement("span"));

  function expandProjects(open) {
    projectsButton.setAttribute("aria-expanded", String(open));
    projectList.hidden = !open;
  }

  function updateNavigation() {
    if (mobile.matches) {
      if (projectList.matches(":popover-open")) projectList.hidePopover();
      projectsButton.popoverTargetElement = null;
      projectsButton.setAttribute("aria-controls", projectList.id);
      projectList.removeAttribute("popover");
      expandProjects(false);
      menu.append(...nav.querySelectorAll(":scope > :not(.home-link)"));
      nav.append(toggle, menu);
    } else if (menu.isConnected) {
      if (menu.matches(":popover-open")) menu.hidePopover();
      projectsButton.removeAttribute("aria-expanded");
      projectsButton.removeAttribute("aria-controls");
      projectList.popover = "auto";
      projectList.hidden = false;
      projectsButton.popoverTargetElement = projectList;
      nav.append(...menu.children);
      menu.remove();
      toggle.remove();
    }
  }

  projectsButton.addEventListener("click", () => {
    if (mobile.matches) expandProjects(projectList.hidden);
  });
  menu.addEventListener("beforetoggle", (event) => {
    const open = event.newState === "open";
    toggle.setAttribute("aria-expanded", String(open));
    if (open) expandProjects(false);
  });
  menu.addEventListener("toggle", () => {
    if (menu.matches(":popover-open")) menu.scrollTop = 0;
  });
  document.addEventListener("focusin", (event) => {
    if (
      menu.matches(":popover-open") &&
      event.target !== toggle &&
      !menu.contains(event.target)
    ) {
      menu.hidePopover();
    }
  });
  toggle.setAttribute("aria-expanded", "false");
  mobile.addEventListener("change", updateNavigation);
  updateNavigation();
}

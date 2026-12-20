const projects = [
  {
    name: "Avacoach",
    url: "/avacoach/",
    logo: "/avacoach/logo.webp",
    brief: "English practice with an AI conversation partner",
  },
  {
    name: "DoExam",
    url: "/doexam/",
    logo: "/doexam/logo.svg",
    brief: "Online exams, from question writing to results",
  },
  {
    name: "SCiNiTO",
    url: "/scinito/",
    logo: "/scinito/logo.svg",
    brief: "Academic search and shared research projects",
  },
  {
    name: "Mira",
    url: "/mira/",
    logo: "/mira/logo.webp",
    brief: "AI trip planning and saved destinations",
  },
  {
    name: "GoGreen",
    url: "/gogreen/",
    logo: "/gogreen/logo.png",
    brief: "Recycling pickup and rewards in Oman",
  },
  {
    name: "Noron",
    url: "/noron/",
    logo: "/noron/logo.png",
    brief: "A bilingual school management app",
  },
  {
    name: "DAM",
    url: "/dam/",
    logo: "/dam/logo.svg",
    brief: "Mobile access to home healthcare services",
  },
  {
    name: "Dey Bank",
    url: "/dey-bank/",
    logo: "/dey-bank/logo.svg",
    brief: "Everyday banking on mobile",
  },
  {
    name: "Vocheh",
    url: "/vocheh/",
    logo: "/vocheh/logo.webp",
    brief: "An online store for Iranian fashion",
  },
  {
    name: "Roomi Rentals",
    url: "/roomi-rentals/",
    logo: "/roomi-rentals/logo.png",
    brief: "Rooms and flatmates in Muscat",
  },
  {
    name: "Spinit",
    url: "/spinit/",
    logo: "/spinit/logo.svg",
    brief: "Music streaming with a virtual record player",
  },
  {
    name: "XO Media",
    url: "/xo-media/",
    logo: "/xo-media/logo.webp",
    brief: "A digital marketing agency website",
  },
  {
    name: "Eloras",
    url: "/eloras/",
    logo: "/eloras/logo.webp",
    brief: "A creative showcase for a marketing agency",
  },
  {
    name: "Siahkolah",
    url: "/siahkolah/",
    logo: "/siahkolah/logo.webp",
    brief: "Practical business courses for professionals",
  },
  {
    name: "Noex Media",
    url: "/noex-media/",
    logo: "/noex-media/logo.webp",
    brief: "Digital marketing services for businesses",
  },
  {
    name: "Noex Consulting",
    url: "/noex-consulting/",
    logo: "/noex-consulting/logo.webp",
    brief: "A consulting firm’s services in Irvine",
  },
];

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

  for (const { name, url, logo, brief } of projects) {
    const link = document.createElement("a");
    link.href = url;
    if (location.pathname === url) link.setAttribute("aria-current", "page");

    const image = document.createElement("img");
    image.src = logo;
    image.alt = "";
    image.loading = "lazy";

    const text = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = name;
    text.append(title, brief);
    link.append(image, text);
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

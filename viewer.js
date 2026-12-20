// Each UI screenshot also links directly to its file for visitors without JavaScript.
const viewer = document.createElement("dialog");
viewer.setAttribute("aria-label", "Screenshot preview");
const preview = document.createElement("img");
preview.alt = "Project interface preview";
const closeButton = document.createElement("button");
closeButton.type = "button";
closeButton.setAttribute("aria-label", "Close preview");
closeButton.textContent = "×";
viewer.append(preview, closeButton);
document.body.append(viewer);

document.addEventListener("click", (event) => {
  const link = event.target.closest("a.screenshot");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    return;
  event.preventDefault();
  preview.src = link.href;
  preview.alt = link.querySelector("img").alt;
  viewer.classList.remove("zoomed");
  viewer.showModal();
  viewer.scrollTo(0, 0);
});
viewer.addEventListener("click", (event) => {
  if (event.target !== preview) {
    viewer.close();
    return;
  }
  const bounds = preview.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  viewer.classList.toggle("zoomed");
  viewer.scrollTo(
    preview.width * x - event.clientX,
    preview.height * y - event.clientY,
  );
});

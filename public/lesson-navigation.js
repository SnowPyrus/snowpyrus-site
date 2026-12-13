const outline = document.getElementById("outline-links");
const disclosure = document.querySelector('[aria-controls="outline-links"]');
const narrowScreen = window.matchMedia("(max-width: 48rem)");

function showOutline(open) {
  disclosure.setAttribute("aria-expanded", String(open));
  outline.hidden = !open;
}

function pointsToOutline() {
  return ["#course-outline", "#outline-links", "#lesson-index"].includes(location.hash);
}

function adaptOutline() {
  disclosure.hidden = !narrowScreen.matches;
  showOutline(!narrowScreen.matches || pointsToOutline());
}

disclosure.addEventListener("click", () => showOutline(outline.hidden));
narrowScreen.addEventListener("change", adaptOutline);
window.addEventListener("hashchange", () => {
  if (outline.hidden && pointsToOutline()) {
    showOutline(true);
    document.getElementById(location.hash.slice(1)).scrollIntoView();
  }
});
adaptOutline();

// A shared lesson can belong to several tracks. Unknown routes retain book order.
const track = new URLSearchParams(location.search).get("track");
const route = [...document.querySelectorAll(".pagination[data-track]")]
  .find(menu => menu.dataset.track === track);
if (route) {
  document.querySelector(".pagination:not([data-track])").hidden = true;
  route.hidden = false;
  document.querySelector(".lesson-heading").prepend(route.querySelector(".reading-order").cloneNode(true));
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-card]");
  if (!link) return;
  const dialog = document.getElementById(link.dataset.card);
  if (dialog instanceof HTMLDialogElement && !dialog.open) {
    dialog.showModal();
  }
});

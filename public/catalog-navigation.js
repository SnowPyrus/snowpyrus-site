// Open collapsed rows for bookmarks and resolve anchors from the original catalog.
function openBookmarkedSection() {
  if (!location.hash) return;
  let id;
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
  const target = document.getElementById(id);
  if (target) {
    let branch = target.closest("details");
    let opened = false;
    while (branch) {
      if (!branch.open) {
        branch.open = true;
        opened = true;
      }
      branch = branch.parentElement.closest("details");
    }
    if (opened) target.scrollIntoView();
  } else if (document.querySelector(".front-page")) {
    const script = document.createElement("script");
    script.src = "legacy-sections.js?v=2";
    document.head.append(script);
  }
}
window.addEventListener("hashchange", openBookmarkedSection);
openBookmarkedSection();


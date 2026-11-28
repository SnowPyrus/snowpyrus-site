document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-card]");
  if (!link) return;
  const dialog = document.getElementById(link.dataset.card);
  if (dialog instanceof HTMLDialogElement && !dialog.open) {
    dialog.showModal();
  }
});

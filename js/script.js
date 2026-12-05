(() => {
  const toggle = document.querySelector(".menu_toggle");
  const menu = document.getElementById("menu");
  if (!toggle || !menu) return;

  const desktop = window.matchMedia("(min-width: 768px)");

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
  }

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // close when a link is chosen
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });

  // close on Escape and give focus back to the button
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  // close when clicking outside the nav (on the dimmed overlay)
  document.addEventListener("click", (e) => {
    if (toggle.getAttribute("aria-expanded") === "true" && !e.target.closest(".nav")) {
      setOpen(false);
    }
  });

  // reset when the viewport grows to the desktop layout
  desktop.addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
})();

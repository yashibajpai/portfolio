const links = document.querySelectorAll<HTMLAnchorElement>("[data-navigation] a");

function updateCurrentLink() {
  const fragment = window.location.hash || "#hero";

  for (const link of links) {
    if (link.hash === fragment) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

updateCurrentLink();
window.addEventListener("hashchange", updateCurrentLink);

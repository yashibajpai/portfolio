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

const theme = document.querySelector<HTMLButtonElement>("#theme")!;
const menu = document.querySelector<HTMLButtonElement>("#menu")!;
const root = document.documentElement;
function showTheme() {
  const night = root.classList.contains("night");
  const label = night ? "Day Garden" : "Twilight Garden";
  theme.setAttribute("aria-label", label);
  theme.querySelector("span")!.textContent = label;
}
showTheme();
theme.onclick = () => {
  const night = root.classList.toggle("night");
  showTheme();
  try {
    localStorage.setItem("garden", night ? "night" : "day");
  } catch {}
};
function setMenu(open: boolean) {
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => setMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (event) => {
  if (event.target !== menu) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries)
    if (entry.isIntersecting) {
      entry.target.classList.add("bloom");
      observer.unobserve(entry.target);
    }
});
document.querySelectorAll("article,.arch").forEach((element) => observer.observe(element));

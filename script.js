/* ========= UTILIDADES ========= */
const whatsappUrl = "https://wa.me/34654772329";

/* ========= AÑO DINÁMICO ========= */
const yearNode = document.getElementById("year");
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

/* ========= MENÚ MÓVIL ========= */
const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.getElementById("primary-menu");

function closeMenu() {
  if (!menuToggle || !navPanel) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
  navPanel.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

if (menuToggle && navPanel) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    navPanel.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navPanel.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link) closeMenu();
  });
}

/* ========= SMOOTH SCROLL ========= */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", targetId);
  });
});

/* ========= SOMBRA DE CABECERA ========= */
const header = document.getElementById("site-header");
function updateHeaderState() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}

updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });

/* ========= COOKIES ========= */
const cookieBanner = document.getElementById("cookie-banner");
const cookieAccept = document.getElementById("cookie-accept");
const cookieStorageKey = "zentime_cookies_accepted";

if (cookieBanner && localStorage.getItem(cookieStorageKey) !== "true") {
  cookieBanner.hidden = false;
}

if (cookieAccept && cookieBanner) {
  cookieAccept.addEventListener("click", () => {
    localStorage.setItem(cookieStorageKey, "true");
    cookieBanner.hidden = true;
  });
}

// подключаем роутер и список трасс
import ParamHashRouter from "./paramHashRouter.js";
import routes from "./routes.js";

// запуск роутера, стартовая страница — welcome
window.router = new ParamHashRouter(routes, "welcome");

// подсветка активного пункта меню
function highlightActiveNav() {
    const section = window.location.hash.replace(/^#/, "").split("/")[0] || "welcome";

    // статья, правка и удаление относятся к «Články»
    const current = ["article", "artEdit", "artDelete"].includes(section) ? "articles" : section;

    document.querySelectorAll("body > nav a").forEach(link => {
        const linkSection = link.getAttribute("href").replace(/^#/, "").split("/")[0];
        if (linkSection === current) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

// при смене адреса (#...) обновляем подсветку
window.addEventListener("hashchange", highlightActiveNav);
highlightActiveNav();


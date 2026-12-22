// подключаем роутер и список трасс
import ParamHashRouter from "./paramHashRouter.js";
import routes from "./routes.js";

// запуск роутера: по прямой ссылке (#article/3) открываем её, иначе главную
window.router = new ParamHashRouter(routes, window.location.hash.slice(1) || "welcome");

// подсветка активного пункта меню
function highlightActiveNav() {
    const section = window.location.hash.replace(/^#/, "").split("/")[0] || "welcome";

    // статья, правка и удаление относятся к «Články»
    const current = ["article", "artEdit", "artDelete", "trip"].includes(section) ? "articles"
        : section === "addOpinion" ? "opinions" : section;

    document.querySelectorAll("#mainNav a").forEach(link => {
        const linkSection = link.getAttribute("href").replace(/^#/, "").split("/")[0];
        if (linkSection === current) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

// при смене адреса (#...) обновляем подсветку
window.addEventListener("hashchange", () => {
    highlightActiveNav();
    // новая страница открывается сверху (страницы комментариев прокручиваются сами)
    if (!/^#article\/[^/]+\/[^/]+\/[^/]+\/\d+/.test(window.location.hash)) window.scrollTo(0, 0);
});
highlightActiveNav();


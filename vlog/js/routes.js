// библиотеки и свои модули
import Mustache from "./mustache.js";
import processOpnFrmData from "./addOpinion.js";
import articleFormsHandler from "./articleFormsHandler.js";
import CommentsHandler from "./commentsHandler.js";

// список трасс
// hash — имя в адресе, target — куда вставлять
// getTemplate — функция, которая рисует страницу
export default [
    {

        // главная
        hash: "welcome",

        target: "router-view",

        getTemplate: showHome
    },
    {
        // страница поездки: #trip/krakov-2026
        hash: "trip",
        target: "router-view",
        getTemplate: showTrip
    },
    {
        // обо мне
        hash: "about",
        target: "router-view",
        getTemplate: targetElm =>
            document.getElementById(targetElm).innerHTML = document.getElementById("template-about").innerHTML
    },
    {

        // #articles/offset/totalCount — список статей
        hash: "articles",
        target: "router-view",
        getTemplate: fetchAndDisplayArticles
    },
    {

        // одна статья + комментарии
        // #article/id/offset/totalCount/commentOffset
        hash: "article",
        target: "router-view",
        getTemplate: fetchAndDisplayArticleDetail
    },
    {
        // правка статьи
        hash: "artEdit",
        target: "router-view",
        getTemplate: editArticle
    },
    {
        // удаление статьи
        hash: "artDelete",
        target: "router-view",
        getTemplate: deleteArticle
    },
    {
        // новая статья
        hash: "artInsert",
        target: "router-view",
        getTemplate: insertArticle
    },
    {
        // отзывы (localStorage)
        hash: "opinions",
        target: "router-view",
        getTemplate: createHtml4opinions
    },
    {
        // форма отзыва
        hash: "addOpinion",
        target: "router-view",
        getTemplate: (targetElm) => {
            document.getElementById(targetElm).innerHTML =
                document.getElementById("template-addOpinion").innerHTML;
            // вешаем обработчик на форму
            document.getElementById("opnFrm").onsubmit = processOpnFrmData;
            loadFavArticleChoices();
        }
    }
];

// адрес сервера
const urlBase = "https://wt.kpi.fei.tuke.sk/api";
// статей на странице
const articlesPerPage = 20;

// скрытый тег блога (фильтр своих статей)
const blogTag = "vlog-ns";

// ---------- язык и даты ----------
function lang() {
    try { return localStorage.lang === "en" ? "en" : "sk"; } catch (e) { return "sk"; }
}
const locale = () => lang() === "en" ? "en-GB" : "sk-SK";

// запись на текущем языке (если перевода нет, остаётся словацкая)
function localized(article) {
    return lang() === "en" && article.en ? { ...article, ...article.en } : article;
}

const categoryNames = { cesty: "Cesty", projekty: "Projekty", zapisky: "Zápisky" };

// "8. – 10. novembra 2026" / "8–10 November 2026"
function formatRange(from, to) {
    return new Intl.DateTimeFormat(locale(), { day: "numeric", month: "long", year: "numeric" })
        .formatRange(new Date(from + "T12:00"), new Date(to + "T12:00"));
}

// первые предложения текста для карточки
function excerpt(html, max = 150) {
    const doc = new DOMParser().parseFromString(html || "", "text/html");
    const p = doc.querySelector("p");
    const text = (p ? p.textContent : doc.body.textContent).trim();
    return text.length <= max ? text : text.slice(0, text.lastIndexOf(" ", max)).replace(/[,.:;–-]+$/, "") + "…";
}

// GET к API → Promise
function getJson(path) {
    return new Promise((resolve, reject) => {
        const ajax = new XMLHttpRequest();
        ajax.addEventListener("load", function () {
            if (this.status == 200) resolve(JSON.parse(this.responseText));
            else reject(new Error(`Server odpovedal ${this.status}: ${this.statusText}.`));
        });
        ajax.addEventListener("error", () => reject(new Error("Server je nedostupný.")));
        ajax.open("GET", urlBase + path, true);
        ajax.send();
    });
}

const allPosts = async () =>
    (await getJson(`/article?tag=${encodeURIComponent(blogTag)}&max=1000`)).articles;

// записи поездки по дням, в порядке событий
function tripView(trip, posts) {
    const own = posts.filter(p => p.trip === trip.id)
        .sort((a, b) => new Date(a.dateCreated) - new Date(b.dateCreated)).map(localized);
    const days = [];
    own.forEach(p => {
        const date = new Date(p.dateCreated), key = date.toDateString();
        let day = days.find(d => d.key === key);
        if (!day) {
            day = { key, number: date.getDate(),
                name: date.toLocaleDateString(locale(), { weekday: "long" }),
                month: date.toLocaleDateString(locale(), { day: "numeric", month: "long" }).replace(/^\d+\.?\s*|\s*\d+$/g, ""),
                posts: [] };
            days.push(day);
        }
        day.posts.push({ title: p.title, imageLink: p.imageLink, link: `#article/${p.id}`,
            time: date.toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" }) });
    });
    return { ...trip, ...trip[lang()], range: formatRange(trip.from, trip.to), link: `#trip/${trip.id}`, days };
}

// пока ждали ответ, посетитель мог уйти на другую страницу
const stillOn = hash => window.location.hash === hash;

// главная: обложка последней поездки, поездки по дням, остальные записи
async function showHome(targetElm) {
    const hash = window.location.hash;
    try {
        const posts = await allPosts();
        if (!stillOn(hash)) return;
        const others = posts.filter(p => !p.trip).slice(0, 3).map(localized).map(p => ({
            title: p.title, link: `#article/${p.id}`, date: formatDate(p.dateCreated),
            category: categoryNames[p.category] || categoryNames.zapisky }));
        document.getElementById(targetElm).innerHTML = Mustache.render(
            document.getElementById("template-welcome").innerHTML,
            { cover: window.TRIPS[0], trips: window.TRIPS.map(t => tripView(t, posts)), others, hasOthers: others.length > 0 },
            { days: document.getElementById("template-days").innerHTML });
    } catch (e) { renderError(targetElm, e.message); }
}

async function showTrip(targetElm, tripId) {
    const hash = window.location.hash;
    const trip = window.TRIPS.find(t => t.id === tripId);
    if (!trip) { window.location.hash = "#articles"; return; }
    try {
        const posts = await allPosts();
        if (!stillOn(hash)) return;
        document.getElementById(targetElm).innerHTML = Mustache.render(
            document.getElementById("template-trip").innerHTML, tripView(trip, posts),
            { days: document.getElementById("template-days").innerHTML });
    } catch (e) { renderError(targetElm, e.message); }
}

// отзывы: из localStorage → шаблон Mustache
function createHtml4opinions(targetElm) {
    let opinions = [];

    if (localStorage.blogOpinions) {
        opinions = JSON.parse(localStorage.blogOpinions);
        opinions.forEach(opinion => {
            opinion.createdDate = new Date(opinion.created).toLocaleDateString(locale());
        });
    }

    // рендер шаблона template-opinions
    document.getElementById(targetElm).innerHTML = Mustache.render(
        document.getElementById("template-opinions").innerHTML,
        opinions
    );
}

// показ ошибки
function renderError(targetElm, errMessage) {
    document.getElementById(targetElm).innerHTML =
        Mustache.render(
            document.getElementById("template-articles-error").innerHTML,
            { errMessage: errMessage }
        );
}

// текущая роль без вывода «нет доступа»
function currentRole() {
    return window.getUserRole ? window.getUserRole() : "guest";
}

// админ переключает список
// mine — только наши, all — все статьи сервера
let articlesScope = "mine";

function showAllArticles() {
    return currentRole() === "admin" && articlesScope === "all";
}

// только админ: artInsert / artEdit / artDelete
// иначе «Prístup zamietnutý»
function isAdmin(targetElm) {
    if (window.getUserRole && window.getUserRole() === "admin") {
        return true;
    }
    document.getElementById(targetElm).innerHTML =
        document.getElementById("template-noAccess").innerHTML;
    return false;
}

// убирает скрытый тег из списка тегов
function withoutBlogTag(tags) {
    return (tags || []).filter(tag => tag !== blogTag);
}

// надпись «Načítavam…» пока ждём сервер
function showLoading(targetElm) {
    document.getElementById(targetElm).innerHTML =
        document.getElementById("template-loading").innerHTML;
}

// дата в формате 10. decembra 2026
function formatDate(date) {
    return new Date(date).toLocaleDateString(locale(), { day: "numeric", month: "long", year: "numeric" });
}

// чистка HTML статьи: убираем скрипты и onclick
function sanitizeHtml(html) {
    const doc = new DOMParser().parseFromString(html || "", "text/html");

    doc.body.querySelectorAll("script, style, iframe, object, embed, form").forEach(elm => elm.remove());

    doc.body.querySelectorAll("*").forEach(elm => {
        [...elm.attributes].forEach(attr => {
            const name = attr.name.toLowerCase();
            const value = attr.value.trim().toLowerCase();
            if (name.startsWith("on") || value.startsWith("javascript:")) {
                elm.removeAttribute(attr.name);
            }
        });
    });

    return doc.body.innerHTML;
}

// трасса articles: список статей (по 20)
// #articles/0/9/cesty — четвёртый параметр: рубрика
async function fetchAndDisplayArticles(targetElm, offsetFromHash, totalCountFromHash, category) {
    if (categoryNames[category] && !showAllArticles()) {
        const hash = window.location.hash;
        showLoading(targetElm);
        try {
            const articles = (await allPosts()).filter(a => (a.category || "zapisky") === category);
            if (!stillOn(hash)) return;
            const view = { articles, meta: { offset: 0, totalCount: articles.length } };
            addArtDetailLink2ResponseJson(view);
            addContents2ResponseJson(view, () => { if (stillOn(hash)) renderArticleList(targetElm, view, category); });
        } catch (e) { renderError(targetElm, e.message); }
        return;
    }

    const offset = Number(offsetFromHash) || 0;

    showLoading(targetElm);

    // обычно только наши статьи (тег)
    // админ может смотреть все; offset и max
    const tagQuery = showAllArticles() ? "" : `tag=${encodeURIComponent(blogTag)}&`;
    const url = `${urlBase}/article?${tagQuery}offset=${offset}&max=${articlesPerPage}`;

    // ответ сервера пришёл
    function reqListener() {
        if (this.status == 200) {
            const responseJSON = JSON.parse(this.responseText);
            const totalCount = responseJSON.meta.totalCount;

            // такой страницы уже нет → на последнюю
            if (offset > 0 && offset >= totalCount) {
                const lastOffset = Math.floor((totalCount - 1) / articlesPerPage) * articlesPerPage;
                window.location.hash = `#articles/${lastOffset}/${totalCount}`;
                return;
            }

            // ссылки на статьи и Previous/Next
            addArtDetailLink2ResponseJson(responseJSON);
            addPaginationLinks2ResponseJson(responseJSON);
            responseJSON.scopeAll = showAllArticles();

            // дочитываем тексты статей, потом рендер
            addContents2ResponseJson(responseJSON, () => renderArticleList(targetElm, responseJSON, ""));
        } else {
            renderError(targetElm, `Server odpovedal ${this.status}: ${this.statusText}.`);
        }
    }

    // XMLHttpRequest: load — пришёл ответ, error — нет связи
    const ajax = new XMLHttpRequest();
    ajax.addEventListener("load", reqListener);
    ajax.addEventListener("error", () => renderError(targetElm, "Server je nedostupný."));
    ajax.open("GET", url, true);
    ajax.send();
}

// список + рубрики сверху
async function renderArticleList(targetElm, view, category) {
    // рубрики без записей не показываем
    const hash = window.location.hash;
    const used = new Set((await allPosts()).map(a => a.category || "zapisky"));
    if (!stillOn(hash)) return;
    view.filters = [["", "Všetko"], ...Object.entries(categoryNames).filter(([id]) => used.has(id))].map(([id, name]) => ({
        name, link: id ? `#articles/0/0/${id}` : "#articles", current: id === category }));
    view.hasPages = view.pageCount > 1;
    document.getElementById(targetElm).innerHTML =
        Mustache.render(document.getElementById("template-articles").innerHTML, view);
    assignScopeButtons();
}

// у каждой статьи: дата + ссылка detailLink
function addArtDetailLink2ResponseJson(responseJSON) {
    responseJSON.articles = responseJSON.articles.map(
        article => (
            {
                ...localized(article),
                category: categoryNames[article.category] || categoryNames.zapisky,
                dateCreated: formatDate(article.dateCreated),
                detailLink: `#article/${article.id}/${responseJSON.meta.offset}/${responseJSON.meta.totalCount}`
            }
        )
    );
}

// ссылки Previous / Next
// строками, т.к. 0 в Mustache = «ложь»
function addPaginationLinks2ResponseJson(responseJSON) {
    const offset = Number(responseJSON.meta.offset);
    const totalCount = responseJSON.meta.totalCount;

    responseJSON.currPage = Math.floor(offset / articlesPerPage) + 1;
    responseJSON.pageCount = Math.max(1, Math.ceil(totalCount / articlesPerPage));

    if (offset > 0) {
        const prevOffset = Math.max(0, offset - articlesPerPage);
        responseJSON.prevLink = `#articles/${prevOffset}/${totalCount}`;
    }
    if (offset + articlesPerPage < totalCount) {
        responseJSON.nextLink = `#articles/${offset + articlesPerPage}/${totalCount}`;
    }
}

// задание 4: текст каждой статьи
// отдельным запросом
function addContents2ResponseJson(responseJSON, done) {
    const articles = responseJSON.articles;

    let remaining = articles.length * 2;

    if (remaining === 0) {
        done();
        return;
    }

    // когда пришли все ответы — done()
    function oneFinished() {
        remaining--;
        if (remaining === 0) {
            done();
        }
    }

    articles.forEach(article => {
        const ajax = new XMLHttpRequest();
        ajax.addEventListener("load", function () {
            if (this.status == 200) {
                article.excerpt = excerpt(localized(JSON.parse(this.responseText)).content);
            }
            oneFinished();
        });
        ajax.addEventListener("error", oneFinished);
        ajax.open("GET", `${urlBase}/article/${article.id}`, true);
        ajax.send();

        // число комментариев
        // просим 1, общее число в meta.totalCount
        const ajaxComments = new XMLHttpRequest();
        ajaxComments.addEventListener("load", function () {
            article.commentCount = this.status == 200 ? JSON.parse(this.responseText).meta.totalCount : 0;
            oneFinished();
        });
        ajaxComments.addEventListener("error", oneFinished);
        ajaxComments.open("GET", `${urlBase}/article/${article.id}/comment?max=1`, true);
        ajaxComments.send();
    });
}

// кнопки админа
// «Moje články» / «Všetky články zo servera»
function assignScopeButtons() {
    document.querySelectorAll("[data-scope]").forEach(button => {
        button.addEventListener("click", () => {
            articlesScope = button.dataset.scope;

            if (window.location.hash === "#articles") {
                window.router.doRouting();
            } else {
                window.location.hash = "#articles";
            }
        });
    });
}

// форма отзыва:
// статьи блога для выбора любимой
function loadFavArticleChoices() {
    const choicesElm = document.getElementById("favArticleChoices");
    const showButton = document.getElementById("btShowFavArticles");

    // кнопка показывает / прячет список (CSS-анимация)
    showButton.addEventListener("click", () => {
        const opening = choicesElm.classList.contains("hiddenElm");
        choicesElm.classList.toggle("hiddenElm", !opening);
        showButton.setAttribute("aria-expanded", opening ? "true" : "false");
    });

    const ajax = new XMLHttpRequest();
    ajax.addEventListener("load", function () {
        if (this.status == 200) {
            const articles = JSON.parse(this.responseText).articles
                .map((article, index) => ({ id: article.id, title: localized(article).title, index: index }));
            choicesElm.innerHTML = Mustache.render(
                document.getElementById("template-favArticles").innerHTML,
                { articles: articles }
            );
        } else {
            choicesElm.textContent = "Príbehy sa nepodarilo načítať.";
        }
    });
    ajax.addEventListener("error", () => { choicesElm.textContent = "Server je nedostupný."; });
    ajax.open("GET", `${urlBase}/article?tag=${encodeURIComponent(blogTag)}&max=100`, true);
    ajax.send();
}

// трасса article
function fetchAndDisplayArticleDetail(targetElm, artIdFromHash, offsetFromHash, totalCountFromHash, commentOffsetFromHash) {
    const commentOffset = Number(commentOffsetFromHash) || 0;
    // короткая ссылка #article/3: остальные параметры по умолчанию
    offsetFromHash = offsetFromHash || 0;
    totalCountFromHash = totalCountFromHash || 0;

    // та же статья, другая страница комментариев
    // → грузим только комментарии
    const shown = window.shownArticle;
    if (shown && shown.id == artIdFromHash && shown.offset == offsetFromHash
        && shown.totalCount == totalCountFromHash && document.getElementById("commentsContainer")) {
        window.commentsHndlr.init(artIdFromHash, "commentsContainer", commentOffset,
            `#article/${artIdFromHash}/${offsetFromHash}/${totalCountFromHash}`, true);
        return;
    }

    fetchAndProcessArticle(targetElm, artIdFromHash, offsetFromHash, totalCountFromHash, false, commentOffset);
}

// трасса artEdit
function editArticle(targetElm, artIdFromHash, offsetFromHash, totalCountFromHash) {
    if (!isAdmin(targetElm)) {
        return;
    }
    fetchAndProcessArticle(targetElm, artIdFromHash, offsetFromHash, totalCountFromHash, true);
}

// загрузка статьи: показ или форма правки (forEdit)
function fetchAndProcessArticle(targetElm, artIdFromHash, offsetFromHash, totalCountFromHash, forEdit, commentOffset) {
    const url = `${urlBase}/article/${artIdFromHash}`;

    window.shownArticle = null;
    showLoading(targetElm);

    function reqListener() {
        if (this.status == 200) {
            let responseJSON = JSON.parse(this.responseText);

            // наша статья = есть скрытый тег
            // чужие нельзя править и удалять
            responseJSON.isOwn = (responseJSON.tags || []).includes(blogTag);

            if (forEdit && !responseJSON.isOwn) {
                document.getElementById(targetElm).innerHTML =
                    document.getElementById("template-noAccess").innerHTML;
                return;
            }

            // форма правки
            if (forEdit) {
                responseJSON.formTitle = "Úprava príbehu";
                responseJSON.submitBtTitle = "Uložiť príbeh";
                responseJSON.backLink = `#article/${artIdFromHash}/${offsetFromHash}/${totalCountFromHash}`;

                // теги без скрытого тега
                responseJSON.tagsText = withoutBlogTag(responseJSON.tags).join(", ");

                responseJSON[`is_${responseJSON.category || "zapisky"}`] = true;

                document.getElementById(targetElm).innerHTML =
                    Mustache.render(
                        document.getElementById("template-article-form").innerHTML,
                        responseJSON
                    );
                // один объект обработчика формы на всё приложение
                if (!window.artFrmHandler) {
                    window.artFrmHandler = new articleFormsHandler(urlBase, articlesPerPage, blogTag);
                }
                window.artFrmHandler.assignFormAndArticle("articleForm", "hiddenElm", artIdFromHash, offsetFromHash, totalCountFromHash);
            } else {
                // показ статьи
                const original = responseJSON;
                responseJSON = { ...localized(responseJSON) };
                const trip = window.TRIPS.find(t => t.id === responseJSON.trip);
                responseJSON.tripTitle = trip ? trip[lang()].title : "";
                responseJSON.tripLink = trip ? `#trip/${trip.id}` : "";
                responseJSON.category = categoryNames[responseJSON.category] || categoryNames.zapisky;
                responseJSON.dateCreated = formatDate(responseJSON.dateCreated);
                responseJSON.contentHtml = sanitizeHtml(responseJSON.content);
                responseJSON.tags = withoutBlogTag(responseJSON.tags);
                // ссылки Back / Edit / Delete
                responseJSON.backLink = trip ? responseJSON.tripLink : "#articles";
                responseJSON.editLink =
                    `#artEdit/${responseJSON.id}/${offsetFromHash}/${totalCountFromHash}`;
                responseJSON.deleteLink =
                    `#artDelete/${responseJSON.id}/${offsetFromHash}/${totalCountFromHash}`;

                document.getElementById(targetElm).innerHTML =
                    Mustache.render(
                        document.getElementById("template-article").innerHTML,
                        responseJSON
                    );

                assignCopyCode(original);
                if (trip) addNeighbours(original);

                // запоминаем, какая статья показана
                window.shownArticle = { id: artIdFromHash, offset: offsetFromHash, totalCount: totalCountFromHash };

                // задание 5: комментарии под статьёй
                if (!window.commentsHndlr) {
                    window.commentsHndlr = new CommentsHandler(urlBase);
                }
                window.commentsHndlr.init(responseJSON.id, "commentsContainer", commentOffset,
                    `#article/${artIdFromHash}/${offsetFromHash}/${totalCountFromHash}`, commentOffset > 0);
            }
        } else {
            renderError(targetElm, `Server odpovedal ${this.status}: ${this.statusText}.`);
        }
    }

    const ajax = new XMLHttpRequest();
    ajax.addEventListener("load", reqListener);
    ajax.addEventListener("error", () => renderError(targetElm, "Server je nedostupný."));
    ajax.open("GET", url, true);
    ajax.send();
}

// «предыдущая / следующая» внутри поездки
async function addNeighbours(article) {
    const posts = (await allPosts()).filter(p => p.trip === article.trip)
        .sort((a, b) => new Date(a.dateCreated) - new Date(b.dateCreated)).map(localized);
    const i = posts.findIndex(p => p.id === article.id);
    const elm = document.getElementById("neighbours");
    if (!elm || !window.shownArticle || window.shownArticle.id != article.id) return;
    const view = p => p && { title: p.title, link: `#article/${p.id}` };
    elm.innerHTML = Mustache.render(document.getElementById("template-neighbours").innerHTML,
        { prev: view(posts[i - 1]), next: view(posts[i + 1]) });
}

// автор: скопировать запись в виде кода для posts.js
function assignCopyCode(article) {
    const button = document.getElementById("btCopyCode");
    if (!button) return;
    button.addEventListener("click", async () => {
        const { lastUpdated, ...post } = article;
        if (post.id >= 1000) post.id = Math.max(...window.SEED_ARTICLES.map(a => a.id)) + 1;
        // загруженное фото лежит в браузере: в posts.js нужен файл из fig/
        if ((post.imageLink || "").startsWith("data:")) post.imageLink = "fig/NAZOV-FOTKY.jpg";
        const code = JSON.stringify(post, null, 4) + ",";
        try {
            await navigator.clipboard.writeText(code);
            button.textContent = "Skopírované";
        } catch (e) { window.prompt("Skopírujte kód:", code); }
    });
}

// трасса artDelete: подтверждение → DELETE
function deleteArticle(targetElm, artIdFromHash, offsetFromHash, totalCountFromHash) {
    if (!isAdmin(targetElm)) {
        return;
    }

    const articleLink = `#article/${artIdFromHash}/${offsetFromHash}/${totalCountFromHash}`;

    // перед удалением проверяем, что статья наша
    const check = new XMLHttpRequest();
    check.addEventListener("load", function () {
        const isOwn = this.status == 200 && (JSON.parse(this.responseText).tags || []).includes(blogTag);
        if (!isOwn) {
            document.getElementById(targetElm).innerHTML =
                document.getElementById("template-noAccess").innerHTML;
            return;
        }

        if (!window.confirm("Naozaj chcete tento príbeh vymazať?")) {

            window.location.hash = articleLink;
            return;
        }

        const ajax = new XMLHttpRequest();
        ajax.addEventListener("load", function () {
            if (this.status >= 200 && this.status < 300) {
                window.location.hash = "#articles";
            } else {
                renderError(targetElm, `Článok sa nepodarilo vymazať. Server odpovedal ${this.status}: ${this.statusText}.`);
            }
        });
        ajax.addEventListener("error", () => renderError(targetElm, "Server je nedostupný."));
        // запрос на удаление
        ajax.open("DELETE", `${urlBase}/article/${artIdFromHash}`, true);
        ajax.send();
    });
    check.addEventListener("error", () => renderError(targetElm, "Server je nedostupný."));
    check.open("GET", `${urlBase}/article/${artIdFromHash}`, true);
    check.send();
}

// трасса artInsert: узнаём число статей → пустая форма
function insertArticle(targetElm) {
    if (!isAdmin(targetElm)) {
        return;
    }

    const ajax = new XMLHttpRequest();
    ajax.addEventListener("load", function () {
        const totalCount = this.status == 200 ? JSON.parse(this.responseText).meta.totalCount : 0;

        document.getElementById(targetElm).innerHTML =
            Mustache.render(
                document.getElementById("template-article-form").innerHTML,
                {
                    formTitle: "Nový príbeh",
                    submitBtTitle: "Pridať príbeh",
                    is_zapisky: true,
                    backLink: `#articles/0/${totalCount}`
                }
            );

        if (!window.artFrmHandler) {
            window.artFrmHandler = new articleFormsHandler(urlBase, articlesPerPage, blogTag);
        }
        // -1 = новая статья
        window.artFrmHandler.assignFormAndArticle("articleForm", "hiddenElm", -1, 0, totalCount);
    });
    ajax.addEventListener("error", () => renderError(targetElm, "Server je nedostupný."));
    ajax.open("GET", `${urlBase}/article?tag=${encodeURIComponent(blogTag)}&max=1`, true);
    ajax.send();
}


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

        getTemplate: (targetElm) =>
            document.getElementById(targetElm).innerHTML =
                document.getElementById("template-welcome").innerHTML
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
const blogTag = "krakowVlog-ns";

// отзывы: из localStorage → шаблон Mustache
function createHtml4opinions(targetElm) {
    // код статьи → название
    const articleTitles = {
        places: "Najlepšie miesta na návštevu",
        cheap: "Ako cestovať lacno",
        food: "Tradičná slovenská kuchyňa"
    };

    let opinions = [];

    if (localStorage.blogOpinions) {
        opinions = JSON.parse(localStorage.blogOpinions);
        opinions.forEach(opinion => {
            opinion.createdDate = new Date(opinion.created).toLocaleDateString("sk-SK");

            opinion.favArticleTitle = opinion.favArticleTitle || articleTitles[opinion.favArticle] || "";
            opinion.visitedTatryMessage = opinion.visitedTatry
                ? "Už som bol(a) v Krakove."
                : "Krakov ma ešte len čaká.";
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

// дата в формате 10. 12. 2026
function formatDate(date) {
    return new Date(date).toLocaleDateString("sk-SK");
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
function fetchAndDisplayArticles(targetElm, offsetFromHash, totalCountFromHash) {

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
            responseJSON.listTitle = responseJSON.scopeAll ? "Všetky články zo servera" : "Články";

            // дочитываем тексты статей, потом рендер
            addContents2ResponseJson(responseJSON, () => {
                document.getElementById(targetElm).innerHTML =
                    Mustache.render(
                        document.getElementById("template-articles").innerHTML,
                        responseJSON
                    );
                assignScopeButtons();
            });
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

// у каждой статьи: дата + ссылка detailLink
function addArtDetailLink2ResponseJson(responseJSON) {
    responseJSON.articles = responseJSON.articles.map(
        article => (
            {
                ...article,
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
                article.contentHtml = sanitizeHtml(JSON.parse(this.responseText).content);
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
                .map((article, index) => ({ id: article.id, title: article.title, index: index }));
            choicesElm.innerHTML = Mustache.render(
                document.getElementById("template-favArticles").innerHTML,
                { articles: articles }
            );
        } else {
            choicesElm.textContent = "Články sa nepodarilo načítať.";
        }
    });
    ajax.addEventListener("error", () => { choicesElm.textContent = "Server je nedostupný."; });
    ajax.open("GET", `${urlBase}/article?tag=${encodeURIComponent(blogTag)}&max=100`, true);
    ajax.send();
}

// трасса article
function fetchAndDisplayArticleDetail(targetElm, artIdFromHash, offsetFromHash, totalCountFromHash, commentOffsetFromHash) {
    const commentOffset = Number(commentOffsetFromHash) || 0;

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
            const responseJSON = JSON.parse(this.responseText);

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
                responseJSON.formTitle = "Úprava článku";
                responseJSON.submitBtTitle = "Uložiť článok";
                responseJSON.backLink = `#article/${artIdFromHash}/${offsetFromHash}/${totalCountFromHash}`;

                // теги без скрытого тега
                responseJSON.tagsText = withoutBlogTag(responseJSON.tags).join(", ");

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
                responseJSON.dateCreated = formatDate(responseJSON.dateCreated);
                responseJSON.contentHtml = sanitizeHtml(responseJSON.content);
                responseJSON.tags = withoutBlogTag(responseJSON.tags);
                // ссылки Back / Edit / Delete
                responseJSON.backLink = `#articles/${offsetFromHash}/${totalCountFromHash}`;
                responseJSON.editLink =
                    `#artEdit/${responseJSON.id}/${offsetFromHash}/${totalCountFromHash}`;
                responseJSON.deleteLink =
                    `#artDelete/${responseJSON.id}/${offsetFromHash}/${totalCountFromHash}`;

                document.getElementById(targetElm).innerHTML =
                    Mustache.render(
                        document.getElementById("template-article").innerHTML,
                        responseJSON
                    );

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

        if (!window.confirm("Naozaj chcete tento článok vymazať?")) {

            window.location.hash = articleLink;
            return;
        }

        const ajax = new XMLHttpRequest();
        ajax.addEventListener("load", function () {
            if (this.status >= 200 && this.status < 300) {
                const totalCount = Math.max(0, Number(totalCountFromHash) - 1);
                window.location.hash = `#articles/${offsetFromHash}/${totalCount}`;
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
                    formTitle: "Nový článok",
                    submitBtTitle: "Pridať článok",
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


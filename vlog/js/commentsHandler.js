// Mustache для шаблона комментариев
import Mustache from "./mustache.js";

// класс комментариев: вывод по 10 + форма Add Comment
export default class CommentsHandler {

    constructor(urlBase, commentsPerPage = 10) {
        this.urlBase = urlBase;
        this.commentsPerPage = commentsPerPage;
    }

    // общий запрос XMLHttpRequest (GET / POST)
    sendRequest(method, url, data, onSuccess, onError) {
        const ajax = new XMLHttpRequest();
        ajax.addEventListener("load", function () {
            if (this.status >= 200 && this.status < 300) {
                onSuccess(this.responseText ? JSON.parse(this.responseText) : null);
            } else {
                onError(`Server odpovedal ${this.status}: ${this.statusText}.`);
            }
        });
        ajax.addEventListener("error", () => onError("Server je nedostupný."));
        ajax.open(method, url, true);
        if (data) {
            ajax.setRequestHeader("Content-Type", "application/json;charset=utf-8");
            ajax.send(JSON.stringify(data));
        } else {
            ajax.send();
        }
    }

    // комментарии статьи начиная с offset
    // offset — параметр трассы
    init(articleId, containerId, commentOffset, articleLink, scrollToComments) {
        this.articleId = articleId;
        this.containerElm = document.getElementById(containerId);
        this.commentOffset = commentOffset || 0;
        this.articleLink = articleLink;
        this.loadComments(scrollToComments);
    }

    // запрос GET .../comment?offset=..&max=10
    loadComments(scrollToComments) {
        const url = `${this.urlBase}/article/${this.articleId}/comment?offset=${this.commentOffset}&max=${this.commentsPerPage}`;

        this.sendRequest("GET", url, null,
            data => {
                const totalCount = data.meta.totalCount;

                data.comments.forEach(comment => {
                    comment.dateCreated = new Date(comment.dateCreated).toLocaleDateString(document.documentElement.lang === "en" ? "en-GB" : "sk-SK");
                });

                // данные для шаблона + номер страницы
                const data4rendering = {
                    comments: data.comments,
                    totalCount: totalCount,
                    currPage: Math.floor(this.commentOffset / this.commentsPerPage) + 1,
                    pageCount: Math.max(1, Math.ceil(totalCount / this.commentsPerPage))
                };

                data4rendering.hasPages = data4rendering.pageCount > 1;

                // ссылки на прошлые / следующие 10 через роутер
                if (this.commentOffset > 0) {
                    const prevOffset = Math.max(0, this.commentOffset - this.commentsPerPage);
                    data4rendering.prevLink = `${this.articleLink}/${prevOffset}`;
                }
                if (this.commentOffset + this.commentsPerPage < totalCount) {
                    data4rendering.nextLink = `${this.articleLink}/${this.commentOffset + this.commentsPerPage}`;
                }

                // рендер шаблона template-comments
                this.containerElm.innerHTML = Mustache.render(
                    document.getElementById("template-comments").innerHTML,
                    data4rendering
                );

                this.totalCount = totalCount;
                this.assignForm();

                if (scrollToComments) {
                    this.containerElm.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            },
            message => {
                this.containerElm.textContent = "Komentáre sa nepodarilo načítať. " + message;
            });
    }

    // после добавления — на последнюю страницу
    // там новый комментарий
    showLastPage() {
        const totalCount = this.totalCount + 1;
        const lastOffset = Math.floor((totalCount - 1) / this.commentsPerPage) * this.commentsPerPage;
        const newHash = `${this.articleLink}/${lastOffset}`;

        if (window.location.hash === newHash) {
            this.loadComments(true);
        } else {
            window.location.hash = newHash;
        }
    }

    // кнопки и форма комментария
    assignForm() {
        const showBtn = this.containerElm.querySelector("#btShowCommentForm");
        const formElm = this.containerElm.querySelector("#commentForm");
        const cancelBtn = this.containerElm.querySelector("#btCancelComment");

        // Add Comment: показать форму, статья остаётся видна
        showBtn.addEventListener("click", () => {
            formElm.hidden = false;
            showBtn.hidden = true;

            const authorElm = formElm.elements["commentAuthor"];
            (authorElm.value ? formElm.elements["commentText"] : authorElm).focus();
        });

        cancelBtn.addEventListener("click", () => {
            formElm.reset();
            formElm.hidden = true;
            showBtn.hidden = false;
        });

        // отправка комментария: POST
        formElm.addEventListener("submit", event => {
            event.preventDefault();

            const commentData = {
                author: formElm.elements["commentAuthor"].value.trim() || "Anonym",
                text: formElm.elements["commentText"].value.trim()
            };

            if (!commentData.text) {
                return;
            }

            // гость комментировать не может
            if (window.getUserRole && window.getUserRole() === "guest") {
                formElm.querySelector(".formStatus").textContent = "Na pridanie komentára sa musíte prihlásiť.";
                return;
            }

            formElm.querySelector("button[type=submit]").disabled = true;

            this.sendRequest("POST", `${this.urlBase}/article/${this.articleId}/comment`, commentData,
                () => this.showLastPage(),
                message => {
                    formElm.querySelector("button[type=submit]").disabled = false;
                    formElm.querySelector(".formStatus").textContent = message;
                });
        });
    }
}


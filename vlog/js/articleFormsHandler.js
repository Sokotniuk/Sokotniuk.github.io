// класс формы статьи (образец преподавателя)
// правка — PUT, новая — POST
export default class articleFormsHandler {

    // адрес сервера, статей на странице, скрытый тег
    constructor(articlesServerUrl, articlesPerPage = 20, blogTag = "") {
        this.serverUrl = articlesServerUrl;
        this.articlesPerPage = articlesPerPage;
        this.blogTag = blogTag;
    }

    // привязка формы к статье; articleId -1 = новая статья
    assignFormAndArticle(formElementId, cssClass2hideElement, articleId, offset, totalCount) {
        this.cssCl2hideElm = cssClass2hideElement;
        const artForm = document.getElementById(formElementId);
        this.formElements = artForm.elements;

        // кнопки загрузки картинки
        this.formElements.namedItem("btShowFileUpload").onclick = () => this.showFileUpload();
        this.formElements.namedItem("btFileUpload").onclick = () => this.uploadImg();
        this.formElements.namedItem("btCancelFileUpload").onclick = () => this.cancelFileUpload();

        this.offset = offset;
        this.totalCount = totalCount;

        // правка или новая статья → разные обработчики
        if (articleId >= 0) {
            this.articleId = articleId;
            artForm.onsubmit = (event) => this.processArtEditFrmData(event);
        } else {
            this.articleId = -1;
            artForm.onsubmit = (event) => this.processArtInsertFrmData(event);
        }
    }

    // показать блок загрузки
    showFileUpload() {
        this.formElements.namedItem("fsetFileUpload").classList.remove(this.cssCl2hideElm);
        this.formElements.namedItem("btShowFileUpload").classList.add(this.cssCl2hideElm);
    }

    // скрыть блок загрузки
    cancelFileUpload() {
        this.formElements.namedItem("fsetFileUpload").classList.add(this.cssCl2hideElm);
        this.formElements.namedItem("btShowFileUpload").classList.remove(this.cssCl2hideElm);
    }

    // загрузка картинки на сервер
    // FormData, POST /fileUpload
    uploadImg() {
        const files = this.formElements.namedItem("flElm").files;

        if (files.length > 0) {
            const imgLinkElement = this.formElements.namedItem("imageLink");

            const imgData = new FormData();
            imgData.append("file", files[0]);

            const ajax = new XMLHttpRequest();
            ajax.addEventListener("load", () => {
                if (ajax.status >= 200 && ajax.status < 300) {
                    // сервер вернул адрес → в поле imageLink
                    imgLinkElement.value = JSON.parse(ajax.responseText).fullFileUrl;
                    this.cancelFileUpload();
                } else {
                    window.alert(`Nahranie obrázka zlyhalo. Server odpovedal ${ajax.status}: ${ajax.statusText}.`);
                }
            });
            ajax.addEventListener("error", () => window.alert("Nahranie obrázka zlyhalo, server je nedostupný."));
            ajax.open("POST", `${this.serverUrl}/fileUpload`, true);

            ajax.send(imgData);
        } else {
            window.alert("Vyberte súbor s obrázkom.");
        }
    }

    // читаем и проверяем поля формы
    readArticleData() {
        const articleData = {
            title: this.formElements.namedItem("title").value.trim(),
            content: this.formElements.namedItem("content").value.trim(),
            author: this.formElements.namedItem("author").value.trim(),
            imageLink: this.formElements.namedItem("imageLink").value.trim(),
            category: this.formElements.namedItem("category").value,
            tags: this.formElements.namedItem("tags").value.trim()
        };

        if (!(articleData.title && articleData.content)) {
            window.alert("Zadajte názov aj obsah článku.");
            return null;
        }

        if (!articleData.author) {
            articleData.author = "Anonym";
        }

        if (!articleData.imageLink) {
            delete articleData.imageLink;
        }

        // теги: строка через запятую → массив
        articleData.tags = articleData.tags.split(",")
            .map(tag => tag.trim())
            .filter(tag => tag);

        // всегда добавляем скрытый тег блога
        if (this.blogTag && !articleData.tags.includes(this.blogTag)) {
            articleData.tags.push(this.blogTag);
        }

        if (articleData.tags.length == 0) {
            delete articleData.tags;
        }

        return articleData;
    }

    // отправка статьи как JSON через XMLHttpRequest
    sendArticle(method, url, articleData, onSuccess, onError) {
        const ajax = new XMLHttpRequest();
        ajax.addEventListener("load", () => {
            if (ajax.status >= 200 && ajax.status < 300) {
                onSuccess(JSON.parse(ajax.responseText));
            } else {
                onError(`Server odpovedal ${ajax.status}: ${ajax.statusText}.`);
            }
        });
        ajax.addEventListener("error", () => onError("Server je nedostupný."));
        ajax.open(method, url, true);
        ajax.setRequestHeader("Content-Type", "application/json;charset=utf-8");
        ajax.send(JSON.stringify(articleData));
    }

    // сохранение правки (PUT) → назад к статье
    processArtEditFrmData(event) {
        event.preventDefault();

        const articleData = this.readArticleData();
        if (!articleData) {
            return;
        }

        this.sendArticle("PUT", `${this.serverUrl}/article/${this.articleId}`, articleData,
            () => {
                window.alert("Uložené v tomto prehliadači. Pre zverejnenie skopírujte kód do posts.js.");
                window.location.hash = `#article/${this.articleId}/${this.offset}/${this.totalCount}`;
            },
            error => window.alert(`Článok sa nepodarilo uložiť. ${error}`));
    }

    // новая статья (POST)
    // → открываем её на последней странице
    processArtInsertFrmData(event) {
        event.preventDefault();

        const articleData = this.readArticleData();
        if (!articleData) {
            return;
        }

        this.sendArticle("POST", `${this.serverUrl}/article`, articleData,
            newArticle => {
                window.alert("Uložené v tomto prehliadači. Pre zverejnenie skopírujte kód do posts.js.");
                const totalCount = Number(this.totalCount) + 1;
                const lastOffset = Math.floor((totalCount - 1) / this.articlesPerPage) * this.articlesPerPage;
                window.location.hash = `#article/${newArticle.id}/${lastOffset}/${totalCount}`;
            },
            error => window.alert(`Článok sa nepodarilo pridať. ${error}`));
    }
}


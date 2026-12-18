// ДЕМО-СЕРВЕР В БРАУЗЕРЕ
// Изначально блог работал с REST API факультета (wt.kpi.fei.tuke.sk/api),
// а он доступен только из сети TUKE. Этот файл подменяет XMLHttpRequest:
// запросы на тот адрес обрабатываются здесь, данные лежат в localStorage.
// Остальной код (роутер, формы, комментарии) не менялся: он "думает",
// что общается с настоящим сервером.
(function () {
    const API = "https://wt.kpi.fei.tuke.sk/api";
    const DB_KEY = "krakowVlogDb-v1";

    // ---------- "база данных" ----------
    function loadDb() {
        try {
            const db = JSON.parse(localStorage.getItem(DB_KEY));
            if (db && db.articles) return db;
        } catch (e) { /* испорченные данные → начинаем заново */ }
        const fresh = {
            nextArticleId: Math.max(...window.SEED_ARTICLES.map(a => a.id)) + 1,
            nextCommentId: 1,
            articles: JSON.parse(JSON.stringify(window.SEED_ARTICLES)),
            comments: {}
        };
        saveDb(fresh);
        return fresh;
    }
    function saveDb(db) {
        try {
            localStorage.setItem(DB_KEY, JSON.stringify(db));
        } catch (e) {
            // localStorage переполнен (например, большие картинки)
            throw { status: 507, statusText: "Insufficient Storage" };
        }
    }
    window.resetDemoDb = function () {
        localStorage.removeItem(DB_KEY);
        localStorage.removeItem("blogOpinions");
    };

    // ---------- обработка запросов, как на сервере ----------
    function listItem(a) {
        // список статей возвращает статьи без текста (как настоящий API)
        const { content, ...rest } = a;
        return rest;
    }

    function handle(method, path, query, body) {
        const db = loadDb();
        let m;

        if (path === "/article" && method === "GET") {
            let list = db.articles;
            if (query.get("tag")) list = list.filter(a => (a.tags || []).includes(query.get("tag")));
            const offset = Number(query.get("offset")) || 0;
            const max = Number(query.get("max")) || 20;
            return [200, {
                articles: list.slice(offset, offset + max).map(listItem),
                meta: { offset: offset, max: max, totalCount: list.length }
            }];
        }

        if (path === "/article" && method === "POST") {
            const article = { ...body, id: db.nextArticleId++, dateCreated: new Date().toISOString(), lastUpdated: new Date().toISOString() };
            db.articles.push(article);
            saveDb(db);
            return [201, article];
        }

        if ((m = path.match(/^\/article\/(\d+)$/))) {
            const id = Number(m[1]);
            const index = db.articles.findIndex(a => a.id === id);
            if (index < 0) return [404, { error: "Article not found" }];

            if (method === "GET") return [200, db.articles[index]];
            if (method === "PUT") {
                db.articles[index] = { ...db.articles[index], ...body, id: id, lastUpdated: new Date().toISOString() };
                saveDb(db);
                return [200, db.articles[index]];
            }
            if (method === "DELETE") {
                db.articles.splice(index, 1);
                delete db.comments[id];
                saveDb(db);
                return [204, null];
            }
        }

        if ((m = path.match(/^\/article\/(\d+)\/comment$/))) {
            const id = Number(m[1]);
            if (!db.articles.some(a => a.id === id)) return [404, { error: "Article not found" }];
            const list = db.comments[id] || [];

            if (method === "GET") {
                const offset = Number(query.get("offset")) || 0;
                const max = Number(query.get("max")) || 10;
                return [200, { comments: list.slice(offset, offset + max), meta: { offset: offset, max: max, totalCount: list.length } }];
            }
            if (method === "POST") {
                const comment = { id: db.nextCommentId++, articleId: id, author: body.author, text: body.text, dateCreated: new Date().toISOString() };
                db.comments[id] = [...list, comment];
                saveDb(db);
                return [201, comment];
            }
        }

        return [404, { error: "Not found" }];
    }

    // картинку уменьшаем и превращаем в data-URL, чтобы влезла в localStorage
    function fileToDataUrl(file) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
                const canvas = document.createElement("canvas");
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
                URL.revokeObjectURL(img.src);
                resolve(canvas.toDataURL("image/jpeg", 0.8));
            };
            img.onerror = reject;
            img.src = URL.createObjectURL(file);
        });
    }

    // ---------- подмена XMLHttpRequest ----------
    const RealXHR = window.XMLHttpRequest;

    class DemoXHR {
        constructor() {
            this.listeners = {};
            this.readyState = 0;
            this.status = 0;
            this.statusText = "";
            this.responseText = "";
            this.real = null;
        }
        addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
        removeEventListener(type, fn) { this.listeners[type] = (this.listeners[type] || []).filter(f => f !== fn); }
        setRequestHeader(name, value) { if (this.real) this.real.setRequestHeader(name, value); }
        fire(type) {
            (this.listeners[type] || []).forEach(fn => fn.call(this, { type: type, target: this }));
            if (typeof this["on" + type] === "function") this["on" + type]({ type: type, target: this });
        }
        open(method, url) {
            this.method = method.toUpperCase();
            this.url = url;
            this.readyState = 1;
            // чужой адрес → настоящий XMLHttpRequest
            if (!url.startsWith(API)) {
                this.real = new RealXHR();
                this.real.open(method, url, true);
                this.real.addEventListener("loadend", () => {
                    this.status = this.real.status;
                    this.statusText = this.real.statusText;
                    this.responseText = this.real.responseText;
                    this.readyState = 4;
                });
                ["load", "error"].forEach(t => this.real.addEventListener(t, () => this.fire(t)));
            }
        }
        send(data) {
            if (this.real) { this.real.send(data); return; }

            // небольшая задержка, как у настоящей сети
            setTimeout(async () => {
                try {
                    const u = new URL(this.url);
                    const path = u.pathname.replace(/^\/api/, "");
                    let result;
                    if (path === "/fileUpload" && this.method === "POST") {
                        result = [200, { fullFileUrl: await fileToDataUrl(data.get("file")) }];
                    } else {
                        const body = typeof data === "string" && data ? JSON.parse(data) : null;
                        result = handle(this.method, path, u.searchParams, body);
                    }
                    this.status = result[0];
                    this.statusText = { 200: "OK", 201: "Created", 204: "No Content", 404: "Not Found" }[result[0]] || "";
                    this.responseText = result[1] == null ? "" : JSON.stringify(result[1]);
                } catch (e) {
                    this.status = e.status || 500;
                    this.statusText = e.statusText || "Internal Server Error";
                    this.responseText = JSON.stringify({ error: this.statusText });
                }
                this.readyState = 4;
                this.fire("load");
                this.fire("loadend");
            }, 150 + Math.random() * 200);
        }
    }

    window.XMLHttpRequest = DemoXHR;
})();

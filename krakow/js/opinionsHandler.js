export default class OpinionsHandler {

    constructor(opinionsFormElmId, opinionsListElmId) {
        this.opinions = [];
        this.storageKey = "blogOpinions";

        this.opinionsElm = document.getElementById(opinionsListElmId);
        this.opinionsFrmElm = document.getElementById(opinionsFormElmId);
    }

    init() {

        if (localStorage[this.storageKey]) {
            this.opinions = JSON.parse(localStorage[this.storageKey]);
        }

        this.opinionsElm.innerHTML = this.opinionArray2html(this.opinions);

        this.opinionsFrmElm.addEventListener("submit", event => this.processOpnFrmData(event));
    }

    processOpnFrmData(event) {
        event.preventDefault();

        const nopName = document.getElementById("nameElm").value.trim();
        const nopEmail = document.getElementById("emailElm").value.trim();
        const nopImg = document.getElementById("imgElm").value.trim();
        const nopKeywords = document.getElementById("keywordsElm").value.trim();
        const nopOpn = document.getElementById("opnElm").value.trim();
        const nopTatry = document.getElementById("navstivaTatryElm").checked;
        const nopFavArticle = document.querySelector('input[name="favArticle"]:checked').value;

        const newOpinion = {
            name: nopName,
            email: nopEmail,
            img: nopImg,
            keywords: nopKeywords,
            comment: nopOpn,
            visitedTatry: nopTatry,
            favArticle: nopFavArticle,
            created: new Date()
        };

        this.opinions.push(newOpinion);
        localStorage[this.storageKey] = JSON.stringify(this.opinions);

        this.opinionsElm.innerHTML += this.opinion2html(newOpinion);

        this.opinionsFrmElm.reset();
    }

    createdDate(opinion) {
        return new Date(opinion.created).toLocaleDateString("sk-SK");
    }

    favArticleTitle(opinion) {
        const titles = {
            places: "Najlepšie miesta na návštevu",
            cheap: "Ako cestovať lacno",
            food: "Tradičná slovenská kuchyňa"
        };
        return titles[opinion.favArticle];
    }

    visitedTatryMessage(opinion) {
        return opinion.visitedTatry ? "Už som bol(a) v Krakove." : "Krakov ma ešte len čaká.";
    }

    escapeHtml(text) {
        return String(text)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#39;");
    }

    opinion2html(opinion) {
        const esc = text => this.escapeHtml(text);

        const opinionTemplate =
            `
            <article class="opinion">
                <h3>${esc(opinion.name)} <i>(${this.createdDate(opinion)})</i></h3>
                <p class="opnEmail"><a href="mailto:${esc(opinion.email)}">${esc(opinion.email)}</a></p>
                ${opinion.img ? `<img src="${esc(opinion.img)}" alt="Obrázok od návštevníka ${esc(opinion.name)}">` : ""}
                <p>${esc(opinion.comment)}</p>
                <ul class="opnDetails">
                    <li>Najobľúbenejší článok: ${this.favArticleTitle(opinion)}</li>
                    <li>${this.visitedTatryMessage(opinion)}</li>
                    ${opinion.keywords ? `<li>Kľúčové slová: ${esc(opinion.keywords)}</li>` : ""}
                </ul>
            </article>`;
        return opinionTemplate;
    }

    opinionArray2html(sourceData) {
        return sourceData.reduce((htmlWithOpinions, opn) => htmlWithOpinions + this.opinion2html(opn), "");
    }
}

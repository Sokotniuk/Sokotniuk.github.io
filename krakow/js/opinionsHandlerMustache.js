import OpinionsHandler from "./opinionsHandler.js";
import Mustache from "./mustache.js";

export default class OpinionsHandlerMustache extends OpinionsHandler {

    constructor(opinionsFormElmId, opinionsListElmId, templateElmId) {

        super(opinionsFormElmId, opinionsListElmId);

        this.mustacheTemplate = document.getElementById(templateElmId).innerHTML;
    }

    opinion2html(opinion) {
        const opinionView = {
            name: opinion.name,
            email: opinion.email,
            img: opinion.img,
            keywords: opinion.keywords,
            comment: opinion.comment,
            createdDate: this.createdDate(opinion),
            favArticleTitle: this.favArticleTitle(opinion),
            visitedTatryMessage: this.visitedTatryMessage(opinion)
        };


        return Mustache.render(this.mustacheTemplate, opinionView);
    }
}

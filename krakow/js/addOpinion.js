// обработка формы отзыва (задание 3)
export default function processOpnFrmData(event) {
    // отменяем перезагрузку страницы
    event.preventDefault();

    // выбранная любимая статья (radio)
    // выбирать не обязательно
    const favElm = document.querySelector('input[name="favArticle"]:checked');
    const favLabel = favElm ? document.querySelector(`label[for="${favElm.id}"]`) : null;

    // собираем данные формы в объект
    const newOpinion = {
        name: document.getElementById("nameElm").value.trim(),
        email: document.getElementById("emailElm").value.trim(),
        img: document.getElementById("imgElm").value.trim(),
        keywords: document.getElementById("keywordsElm").value.trim(),
        comment: document.getElementById("opnElm").value.trim(),
        visitedTatry: document.getElementById("navstivaTatryElm").checked,
        favArticle: favElm ? favElm.value : null,
        favArticleTitle: favLabel ? favLabel.textContent.trim() : "",
        created: new Date()
    };

    // читаем старые отзывы из localStorage
    let opinions = [];
    if (localStorage.blogOpinions) {
        opinions = JSON.parse(localStorage.blogOpinions);
    }
    // добавляем новый и сохраняем как строку JSON
    opinions.push(newOpinion);
    localStorage.blogOpinions = JSON.stringify(opinions);

    // переходим на страницу отзывов
    window.location.hash = "#opinions";
}

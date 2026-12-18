// словарь: словацкая фраза → английская
const translations = {
    "Vlog: Krakov 8.–10. novembra": "Vlog: Kraków, 8–10 November",
    "Vitajte": "Welcome",
    "Články": "Articles",
    "Pridať článok": "Add article",
    "Názory návštevníkov": "Visitor opinions",
    "Pridať názor": "Add opinion",
    "Autor:": "Author:",
    "| Vlog z Krakova": "| Kraków vlog",
    "Demo:": "Demo:",
    "Prihlásiť sa ako autor": "Sign in as the author",
    "ako čitateľ": "as a reader",
    "Obnoviť demo": "Reset demo",
    "Zadanie z predmetu AWT (40/40). Pôvodne pracovalo s REST API fakulty; toto demo beží na simulovanom API v prehliadači.": "Assignment for the AWT course (40/40). It originally used the faculty REST API; this demo runs on a simulated API in the browser.",
    "Prihláste sa (demo), aby ste mohli pridať komentár.": "Sign in (demo) to add a comment.",
    "Ste prihlásený ako": "You are signed in as",
    "administrátor": "administrator",
    "používateľ": "user",
    "Prístup zamietnutý": "Access denied",
    "Táto časť je iba pre administrátora. Prihláste sa účtom administrátora.":
        "This section is for the administrator only. Sign in with the administrator account.",
    "Späť na články": "Back to articles",
    "Moje články": "My articles",
    "Všetky články zo servera": "All articles from the server",
    "Komentáre:": "Comments:",
    "Článok iného autora – iba na čítanie": "Another author's article – read only",
    "Načítavam články…": "Loading articles…",
    "Články sa nepodarilo načítať.": "Articles could not be loaded.",
    "Na pridanie komentára sa musíte prihlásiť.": "You must sign in to add a comment.",
    "Odhlásiť sa": "Sign out",

    "Vitajte v mojom vlogu z Krakova! Na narodeniny sme sa s kamarátmi vybrali na tri dni do Krakova: nočné námestie, hmla nad Mariánskym kostolom, motokáry, sushi, klub a oslava. Toto sú naše spomienky.":
        "Welcome to my Kraków vlog! For our birthdays my friends and I spent three days in Kraków: the square at night, fog over St Mary's Basilica, go-karts, sushi, a club and a party. These are our memories.",
    "Rynek, hmla, motokáry, sushi a nočný Krakov.": "The Main Square, fog, go-karts, sushi and Kraków at night.",
    "Pridajte vlastnú spomienku na Krakov.": "Add your own memory of Kraków.",
    "Čo hovoria čitatelia o blogu.": "What readers say about the blog.",

    "Načítavam údaje zo servera…": "Loading data from the server…",
    "Dátum:": "Date:",
    "Čítať celý článok a komentáre": "Read the full article and comments",
    "Na blogu zatiaľ nie sú žiadne články.": "There are no articles on the blog yet.",
    "Pridajte prvý článok.": "Add the first article.",
    "Strana": "Page",
    "z": "of",
    "Kľúčové slová:": "Keywords:",
    "Články sa nepodarilo načítať": "Articles could not be loaded",
    "Server je nedostupný.": "The server is unavailable.",

    "Načítavam komentáre…": "Loading comments…",
    "Komentáre": "Comments",
    "Komentáre – strana": "Comments – page",
    "K tomuto článku zatiaľ nie sú žiadne komentáre.": "There are no comments on this article yet.",
    "« Predchádzajúce": "« Previous comments",
    "Ďalšie »": "Next comments »",
    "Vaše meno:": "Your name:",
    "Komentár:": "Comment:",
    "Odoslať komentár": "Send comment",
    "Zrušiť": "Cancel",
    "napr. Jana": "e.g. Jana",

    "Úprava článku": "Edit article",
    "Nový článok": "New article",
    "Uložiť článok": "Save article",
    "Názov:": "Title:",
    "URL obrázka:": "Image URL:",
    "Nahrať obrázok": "Upload image",
    "Nahranie obrázka": "Image upload",
    "Odoslať obrázok na server": "Send image to server",
    "Zrušiť nahrávanie": "Cancel upload",
    "Obsah článku (text alebo HTML):": "Article content (text or HTML):",
    "Kľúčové slová (oddelené čiarkou):": "Keywords (comma separated):",
    "Vymazať formulár": "Reset form",
    "napr. Nikita Sokotniuk": "e.g. Nikita Sokotniuk",
    "napr. Rynek, noc": "e.g. Main Square, night",

    "Najobľúbenejší článok:": "Favourite article:",
    "Už som bol(a) v Krakove.": "I have been to Kraków.",
    "Krakov ma ešte len čaká.": "Kraków is still waiting for me.",
    "Zatiaľ tu nie sú žiadne názory.": "There are no opinions yet.",
    "Buďte prvý!": "Be the first!",
    "Najlepšie miesta na návštevu": "Best places to visit",
    "Ako cestovať lacno": "How to travel cheaply",
    "Tradičná slovenská kuchyňa": "Traditional Slovak cuisine",
    "Napíšte nám váš názor": "Tell us your opinion",
    "Váš e-mail:": "Your e-mail:",
    "URL obrázka (nepovinné):": "Image URL (optional):",
    "Ktorý článok sa vám páčil najviac?": "Which article did you like the most?",
    "Bol(a) som v Krakove": "I have been to Kraków",
    "Váš názor na blog:": "Your opinion of the blog:",
    "Odoslať": "Send",
    "Vymazať": "Reset"
};

// обратный словарь EN → SK (делается сам)
const reverseTranslations = Object.fromEntries(
    Object.entries(translations).map(([sk, en]) => [en, sk])
);

// текущий язык, запоминается в localStorage
let currentLang = "sk";
try {
    currentLang = localStorage.lang || "sk";
} catch (e) {

}

// меняет все тексты на странице по словарю
function translatePage() {
    const dictionary = currentLang === "en" ? translations : reverseTranslations;

    // обходим все тексты страницы
    // шаблоны внутри <script> пропускаем
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.parentNode.nodeName === "SCRIPT") {
            continue;
        }
        const text = node.nodeValue.trim();
        if (dictionary[text]) {
            node.nodeValue = node.nodeValue.replace(text, dictionary[text]);
        }
    }

    // подсказки в полях тоже переводим
    document.querySelectorAll("[placeholder]").forEach(elm => {
        if (dictionary[elm.placeholder]) {
            elm.placeholder = dictionary[elm.placeholder];
        }
    });

    if (dictionary[document.title]) {
        document.title = dictionary[document.title];
    }
    // язык страницы в <html lang>
    document.documentElement.lang = currentLang;

    const langButton = document.getElementById("btLang");
    const label = currentLang === "en" ? "SK" : "EN";
    if (langButton.textContent !== label) {
        langButton.textContent = label;
    }
}

// клик по кнопке: меняем язык и переводим
document.getElementById("btLang").addEventListener("click", () => {
    currentLang = currentLang === "en" ? "sk" : "en";
    try {
        localStorage.lang = currentLang;
    } catch (e) {
    }
    translatePage();
});

// роутер вставляет новые страницы → переводим и их
new MutationObserver(translatePage).observe(document.body, { childList: true, subtree: true });

translatePage();


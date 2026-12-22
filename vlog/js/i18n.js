// словарь: словацкая фраза → английская (тексты записей переводятся в posts.js)
const translations = {
    "Nikitov vlog": "Nikita's vlog",
    "Domov": "Home",
    "Príbehy": "Stories",
    "O mne": "About me",
    "Návštevná kniha": "Guest book",
    "Pridať príbeh": "Add story",
    "Nikita Sokotniuk – portfólio": "Nikita Sokotniuk – portfolio",

    "Ahoj, som Nikita.": "Hi, I'm Nikita.",
    "Študujem v Košiciach, staviam AI projekty a rád cestujem. Sem si ukladám dni, na ktoré nechcem zabudnúť.":
        "I study in Košice, build AI projects and love to travel. This is where I keep the days I don't want to forget.",
    "Mimo ciest": "Between trips",
    "Predtým": "Before",
    "Potom": "Next",

    "Volám sa Nikita Sokotniuk. Pochádzam z Kryvého Rihu na Ukrajine a žijem v Košiciach, kde na TUKE študujem Inteligentné systémy.":
        "My name is Nikita Sokotniuk. I come from Kryvyi Rih in Ukraine and live in Košice, where I study Intelligent Systems at TUKE.",
    "Najradšej staviam AI agentov, trénujem modely a robím pekné rozhrania. Mimo kódu mám rád šport a cestovanie.":
        "I love building AI agents, training models and making beautiful interfaces. Away from code I like sport and travelling.",
    "Tento vlog je o tom druhom: o cestách, ľuďoch a dňoch, ktoré stoja za zapamätanie. O práci a projektoch píšem v portfóliu.":
        "This vlog is about the second part: trips, people and days worth remembering. My work and projects are in my portfolio.",
    "Portfólio": "Portfolio",

    "Všetko": "All",
    "Cesty": "Trips",
    "Projekty": "Projects",
    "Zápisky": "Notes",
    "V tejto rubrike zatiaľ nič nie je.": "Nothing in this section yet.",
    "« Novšie": "« Newer",
    "Staršie »": "Older »",
    "Strana": "Page",
    "z": "of",
    "Načítavam…": "Loading…",
    "Príbehy sa nepodarilo načítať": "The stories could not be loaded",
    "Príbehy sa nepodarilo načítať.": "The stories could not be loaded.",
    "Server je nedostupný.": "The server is unavailable.",

    "Demo režim": "Demo mode",
    "Stránka vznikla ako zadanie z predmetu AWT (40/40). Môžete si vyskúšať písanie príbehov a komentárov. Zmeny uvidíte len vy, ukladajú sa vo vašom prehliadači.":
        "This site started as an assignment for the AWT course (40/40). You can try writing stories and comments. Only you will see the changes, they are saved in your browser.",
    "Prihlásiť sa ako autor": "Sign in as the author",
    "Prihlásiť sa ako čitateľ": "Sign in as a reader",
    "Ste prihlásený ako": "You are signed in as",
    "autor": "author",
    "čitateľ": "reader",
    "Odhlásiť sa": "Sign out",
    "Obnoviť demo": "Reset demo",
    "Prístup zamietnutý": "Access denied",
    "Táto časť je iba pre autora. Prihláste sa ako autor v demo režime v pätičke.":
        "This part is for the author only. Sign in as the author in demo mode, in the footer.",
    "Späť na príbehy": "Back to stories",

    "Upraviť": "Edit",
    "Vymazať príbeh": "Delete story",
    "Kopírovať kód pre posts.js": "Copy code for posts.js",
    "Skopírované": "Copied",

    "Načítavam komentáre…": "Loading comments…",
    "Komentáre": "Comments",
    "Komentáre – strana": "Comments – page",
    "K tomuto článku zatiaľ nie sú žiadne komentáre.": "No comments yet.",
    "« Predchádzajúce": "« Previous comments",
    "Ďalšie »": "Next comments »",
    "Pridať komentár": "Add comment",
    "Komentovať sa dá v demo režime, nájdete ho v pätičke stránky.": "You can comment in demo mode, which you will find in the page footer.",
    "Na pridanie komentára sa musíte prihlásiť.": "You must sign in to add a comment.",
    "Vaše meno:": "Your name:",
    "Komentár:": "Comment:",
    "Odoslať komentár": "Send comment",
    "Zrušiť": "Cancel",
    "napr. Jana": "e.g. Jana",

    "Úprava príbehu": "Edit story",
    "Nový príbeh": "New story",
    "Uložiť príbeh": "Save story",
    "Názov:": "Title:",
    "Autor:": "Author:",
    "Rubrika:": "Section:",
    "URL obrázka:": "Photo:",
    "Nahrať obrázok": "Upload image",
    "Nahranie obrázka": "Image upload",
    "Odoslať obrázok na server": "Use this image",
    "Zrušiť nahrávanie": "Cancel upload",
    "Obsah článku (text alebo HTML):": "Text (plain or HTML):",
    "Kľúčové slová (oddelené čiarkou):": "Keywords (comma separated):",
    "Vymazať formulár": "Reset form",
    "napr. Nikita Sokotniuk": "e.g. Nikita Sokotniuk",
    "napr. hory, zima": "e.g. mountains, winter",

    "Odkazy z tejto knihy zostávajú len vo vašom prehliadači. Ak chcete, aby som si správu prečítal, napíšte mi na":
        "Messages in this book stay in your browser only. If you want me to read yours, write to me on",
    "Zapísať sa": "Sign the book",
    "Zapísať sa do knihy": "Sign the guest book",
    "Zapísať": "Sign",
    "Zatiaľ tu nie je žiadny zápis.": "No messages here yet.",
    "Najobľúbenejší príbeh:": "Favourite story:",
    "Odkaz:": "Message:",
    "URL obrázka (nepovinné):": "Image URL (optional):",
    "Vybrať najobľúbenejší príbeh": "Choose a favourite story",
    "Ktorý príbeh sa vám páčil najviac?": "Which story did you like the most?",
    "Načítavam príbehy…": "Loading stories…"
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
    // записи и даты берутся на другом языке заново; недописанные формы не трогаем
    if (!document.querySelector("#router-view form.articleForm:not(#commentForm)")) {
        window.shownArticle = null;
        window.router.doRouting();
    }
});

// роутер вставляет новые страницы → переводим и их
new MutationObserver(translatePage).observe(document.body, { childList: true, subtree: true });

translatePage();


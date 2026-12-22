// ВСЕ ЗАПИСИ ВЛОГА. Чтобы опубликовать новую историю:
//   1. положи фото в папку fig/ (лучше до 1300 px по длинной стороне);
//   2. скопируй любую запись ниже, поставь новый id (следующее число, меньше 1000) и свои тексты;
//      или напиши её на сайте в режиме автора и нажми «Kopírovať kód pre posts.js»;
//   3. сделай commit и push. Посетители увидят новую запись сразу.
// sk — основной текст (title, content), en — перевод. Если en нет, показывается словацкий.
// category: "cesty" | "projekty" | "zapisky".  trip: id поездки из TRIPS (необязательно).

const BLOG_TAG = "vlog-ns";

// Поездки: каждая получает блок на главной и свою страницу #trip/<id>. Новые ставь сверху.
window.TRIPS = [
    {
        id: "krakov-2026",
        from: "2026-11-08", to: "2026-11-10",
        cover: "fig/sukiennice.jpg",
        sk: {
            title: "Krakov",
            intro: "Piati kamaráti, dvoje narodeniny a tri dni v Krakove: nočné námestie, hmla nad Mariánskym kostolom, motokáry, sushi, klub a oslava."
        },
        en: {
            title: "Kraków",
            intro: "Five friends, two birthdays and three days in Kraków: the square at night, fog over St Mary's Basilica, go-karts, sushi, a club and a party."
        }
    }
];

window.SEED_ARTICLES = [
    {
        id: 1, category: "cesty", trip: "krakov-2026",
        title: "Prvý večer na Rynku",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-08T19:00:00",
        imageLink: "fig/rynek-vecer.jpg",
        tags: ["Rynek Główny", "večer", "kamaráti", BLOG_TAG],
        content:
            "<p>V nedeľu 8. novembra sme prišli do Krakova piati. Dôvod bol jednoduchý: 5. novembra som mal narodeniny, narodeniny mal aj môj kamarát, a tak sme ich išli osláviť spolu na výlet.</p>" +
            "<p>Prvá cesta viedla na Hlavné námestie, Rynek Główny. Večer je tu krásne: radničná veža svieti do tmy a osvetlené Súkennice v strede námestia vyzerajú ako z rozprávky.</p>" +
            "<img src=\"fig/sukiennice.jpg\" alt=\"Osvetlené Súkennice na Hlavnom námestí v noci\">" +
            "<p>Spoločná fotka pri radničnej veži bola povinná.</p>" +
            "<img src=\"fig/rynek-vecer-2.jpg\" alt=\"Päť kamarátov pri radničnej veži v noci\">",
        en: {
            title: "First evening on the Rynek",
            content:
                "<p>On Sunday 8 November the five of us arrived in Kraków. The reason was simple: my birthday was on 5 November, my friend had his birthday too, so we went on a trip to celebrate together.</p>" +
                "<p>We headed straight for the Main Square, Rynek Główny. It is beautiful in the evening: the Town Hall Tower glows in the dark, and the lit-up Cloth Hall in the middle looks like something from a fairy tale.</p>" +
                "<img src=\"fig/sukiennice.jpg\" alt=\"The Cloth Hall lit up at night\">" +
                "<p>A group photo by the Town Hall Tower was a must.</p>" +
                "<img src=\"fig/rynek-vecer-2.jpg\" alt=\"Five friends by the Town Hall Tower at night\">"
        }
    },
    {
        id: 2, category: "cesty", trip: "krakov-2026",
        title: "Námestie deň po útoku",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-08T20:00:00",
        tags: ["Rynek Główny", "pamiatka", BLOG_TAG],
        content:
            "<p>Deň pred naším príchodom, 7. novembra 2026, sa na Hlavnom námestí v Krakove stal teroristický útok. Zahynulo šesť ľudí a pätnásť bolo zranených.</p>" +
            "<p>Námestie znovu otvorili 8. novembra, v deň, keď sme prišli. Ľudia tam prinášali sviečky na pamiatku obetí. Bolo zvláštne a ťažké prechádzať miestom, kde sa deň predtým stalo niečo také.</p>" +
            "<p>Myslíme na obete a ich blízkych.</p>",
        en: {
            title: "The square, a day after the attack",
            content:
                "<p>The day before we arrived, on 7 November 2026, there was a terrorist attack on Kraków's Main Square. Six people were killed and fifteen were injured.</p>" +
                "<p>The square reopened on 8 November, the day we came. People were bringing candles in memory of the victims. It was strange and hard to walk through a place where something like that had happened a day earlier.</p>" +
                "<p>Our thoughts are with the victims and their loved ones.</p>"
        }
    },
    {
        id: 3, category: "cesty", trip: "krakov-2026",
        title: "Mariánsky kostol v hmle",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-08T22:00:00",
        imageLink: "fig/marianska-hmla.jpg",
        tags: ["Bazilika Panny Márie", "hmla", "noc", BLOG_TAG],
        content:
            "<p>Neskôr večer zahalila centrum hustá hmla. Veže Baziliky Panny Márie z nej vystupovali len napoly a celé námestie vyzeralo ako kulisa z filmu.</p>" +
            "<p>Z vyššej veže kostola každú hodinu zaznie trúbka, hejnał mariacki. Melódia sa uprostred preruší, na pamiatku strážnika z legendy.</p>" +
            "<img src=\"fig/hmla.jpg\" alt=\"Veže Mariánskeho kostola v nočnej hmle\">" +
            "<p>Cez deň vyzerá ten istý kostol úplne inak:</p>" +
            "<img src=\"fig/marianska-den.jpg\" alt=\"Bazilika Panny Márie cez deň\">",
        en: {
            title: "St Mary's Basilica in the fog",
            content:
                "<p>Later that evening a thick fog covered the centre. The towers of St Mary's Basilica were only half visible, and the whole square looked like a film set.</p>" +
                "<p>Every hour a trumpet plays from the taller tower, the hejnał mariacki. The melody breaks off in the middle, in memory of the watchman from the legend.</p>" +
                "<img src=\"fig/hmla.jpg\" alt=\"The towers of St Mary's Basilica in the night fog\">" +
                "<p>By day the same church looks completely different:</p>" +
                "<img src=\"fig/marianska-den.jpg\" alt=\"St Mary's Basilica by day\">"
        }
    },
    {
        id: 4, category: "cesty", trip: "krakov-2026",
        title: "Motokáry: kto je najrýchlejší",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-09T14:00:00",
        imageLink: "fig/motokary.jpg",
        tags: ["motokáry", "zábava", BLOG_TAG],
        content:
            "<p>Na druhý deň sme si išli zajazdiť na motokáry do krytej haly. Prilby, štart, prvé zákruty a potom už len súboj o každé miesto.</p>" +
            "<p>Kto vyhral, tu prezrádzať nebudem. Hlavné je, že sme sa všetci vrátili celí a s úsmevom.</p>",
        en: {
            title: "Go-karts: who is the fastest",
            content:
                "<p>The next day we went go-karting at an indoor track. Helmets on, the start, the first corners, and then a fight for every position.</p>" +
                "<p>I won't say who won. What matters is that we all came back in one piece and smiling.</p>"
        }
    },
    {
        id: 5, category: "cesty", trip: "krakov-2026",
        title: "Sushi na drevenom mostíku",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-09T19:00:00",
        imageLink: "fig/sushi.jpg",
        tags: ["jedlo", "sushi", BLOG_TAG],
        content:
            "<p>Večer sme zašli do sushi reštaurácie v centre. Sushi prišlo na drevenom mostíku a zmizlo rýchlejšie, než sme ho stihli poriadne odfotiť.</p>" +
            "<img src=\"fig/sushi-stol.jpg\" alt=\"Stôl so sushi a nápojmi\">",
        en: {
            title: "Sushi on a wooden bridge",
            content:
                "<p>In the evening we went to a sushi restaurant in the centre. The sushi came on a little wooden bridge and was gone before we could take a proper photo of it.</p>" +
                "<img src=\"fig/sushi-stol.jpg\" alt=\"A table with sushi and drinks\">"
        }
    },
    {
        id: 6, category: "cesty", trip: "krakov-2026",
        title: "Narodeninová oslava",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-09T21:00:00",
        imageLink: "fig/oslava.jpg",
        tags: ["narodeniny", "oslava", BLOG_TAG],
        content:
            "<p>Hlavný dôvod celej cesty: narodeniny. Oslávili sme ich v apartmáne, pri jednom stole, s hudbou a príbehmi do neskorej noci.</p>",
        en: {
            title: "The birthday party",
            content:
                "<p>The main reason for the whole trip: the birthdays. We celebrated in our apartment, around one table, with music and stories late into the night.</p>"
        }
    },
    {
        id: 7, category: "cesty", trip: "krakov-2026",
        title: "Nočný Krakov: klub a kebab",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-09T23:30:00",
        imageLink: "fig/shoty.jpg",
        tags: ["klub", "noc", "kebab", BLOG_TAG],
        content:
            "<p>Potom sme sa vybrali do klubu. Hudba, svetlá a farebné poháriky na podnose, ktoré barman pripravil rýchlejšie, než sme stihli zapnúť kameru.</p>" +
            "<video src=\"fig/shoty.mp4\" poster=\"fig/shoty.jpg\" controls muted playsinline preload=\"none\"></video>" +
            "<p>A ako sa na správnu noc patrí, skončila kebabom cestou späť.</p>",
        en: {
            title: "Kraków at night: a club and a kebab",
            content:
                "<p>Then we went to a club. Music, lights and colourful shots on a tray, which the barman made faster than we could turn the camera on.</p>" +
                "<video src=\"fig/shoty.mp4\" poster=\"fig/shoty.jpg\" controls muted playsinline preload=\"none\"></video>" +
                "<p>And like any proper night out, it ended with a kebab on the way back.</p>"
        }
    },
    {
        id: 8, category: "cesty", trip: "krakov-2026",
        title: "Posledná prechádzka: Divadlo Juliusza Słowackiego",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-10T18:00:00",
        imageLink: "fig/divadlo.jpg",
        tags: ["divadlo", "architektúra", "noc", BLOG_TAG],
        content:
            "<p>Na poslednú večernú prechádzku sme išli k Divadlu Juliusza Słowackiego. Budova z roku 1893 je v noci osvetlená a pripomína operu v Paríži.</p>" +
            "<p>10. novembra sme sa vrátili domov. Krakov si zapamätáme ako mesto plné svetiel, hmly a dobrých ľudí. A tieto narodeniny budeme spomínať ešte dlho.</p>",
        en: {
            title: "The last walk: Juliusz Słowacki Theatre",
            content:
                "<p>For our last evening walk we went to the Juliusz Słowacki Theatre. The 1893 building is lit up at night and looks a bit like the Paris opera.</p>" +
                "<p>On 10 November we went home. We will remember Kraków as a city full of lights, fog and good people. And we will be talking about these birthdays for a long time.</p>"
        }
    },
    {
        id: 9, category: "projekty",
        title: "Ako zo školského zadania vznikol tento vlog",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-12-22T12:00:00",
        tags: ["web", "JavaScript", "TUKE", BLOG_TAG],
        content:
            "<p>Táto stránka je môj úplne prvý web. Vznikla ako zadanie na predmet AWT na TUKE: blog v čistom JavaScripte, bez frameworku, s vlastným routerom, článkami a komentármi. Dostal som zaň 40 bodov zo 40.</p>" +
            "<p>Pôvodne fungovala len v sieti školy, lebo články boli na fakultnom serveri. Aby sa dala otvoriť odkiaľkoľvek, server teraz napodobňuje malý skript priamo v prehliadači.</p>" +
            "<p>Najprv som sem dal výlet do Krakova. Teraz je to môj osobný vlog a Krakov je v ňom prvá cesta. A práve z tohto projektu vznikol aj nápad na moje <a href=\"https://sokotniuk.github.io\">portfólio</a>.</p>",
        en: {
            title: "How a school assignment became this vlog",
            content:
                "<p>This is the very first website I ever made. It started as an assignment for the AWT course at TUKE: a blog in plain JavaScript, with no framework, my own router, articles and comments. I got 40 points out of 40 for it.</p>" +
                "<p>At first it only worked inside the university network, because the articles lived on the faculty server. To make it open from anywhere, a small script in the browser now imitates that server.</p>" +
                "<p>The first thing I put here was the trip to Kraków. Now it is my personal vlog, and Kraków is its first trip. This project also gave me the idea for my <a href=\"https://sokotniuk.github.io\">portfolio</a>.</p>"
        }
    }
];

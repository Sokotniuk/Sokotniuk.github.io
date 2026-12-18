// стартовые статьи влога: загружаются в демо-сервер при первом открытии
const KRAKOW_TAG = "krakowVlog-ns";

window.SEED_ARTICLES = [
    {
        id: 1,
        title: "Prvý večer na Rynku",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-08T19:00:00",
        imageLink: "fig/rynek-vecer.jpg",
        tags: ["Rynek Główny", "večer", "kamaráti", KRAKOW_TAG],
        content:
            "<p>V sobotu 8. novembra sme prišli do Krakova piati. Dôvod bol jednoduchý: 5. novembra som mal narodeniny, narodeniny mal aj môj kamarát, a tak sme ich išli osláviť spolu na výlet.</p>" +
            "<p>Prvá cesta viedla na Hlavné námestie, Rynek Główny. Večer je tu krásne: radničná veža svieti do tmy a osvetlené Súkennice v strede námestia vyzerajú ako z rozprávky.</p>" +
            "<img src=\"fig/sukiennice.jpg\" alt=\"Osvetlené Súkennice na Hlavnom námestí v noci\">" +
            "<p>Spoločná fotka pri radničnej veži bola povinná.</p>" +
            "<img src=\"fig/rynek-vecer-2.jpg\" alt=\"Päť kamarátov pri radničnej veži v noci\">"
    },
    {
        id: 2,
        title: "Námestie deň po útoku",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-08T20:00:00",
        tags: ["Rynek Główny", "pamiatka", KRAKOW_TAG],
        content:
            "<p>Deň pred naším príchodom, 7. novembra 2026, sa na Hlavnom námestí v Krakove stal teroristický útok. Zahynulo šesť ľudí a pätnásť bolo zranených.</p>" +
            "<p>Námestie znovu otvorili 8. novembra, v deň, keď sme prišli. Ľudia tam prinášali sviečky na pamiatku obetí. Bolo zvláštne a ťažké prechádzať miestom, kde sa deň predtým stalo niečo také.</p>" +
            "<p>Myslíme na obete a ich blízkych.</p>"
    },
    {
        id: 3,
        title: "Mariánsky kostol v hmle",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-08T22:00:00",
        imageLink: "fig/marianska-hmla.jpg",
        tags: ["Bazilika Panny Márie", "hmla", "noc", KRAKOW_TAG],
        content:
            "<p>Neskôr večer zahalila centrum hustá hmla. Veže Baziliky Panny Márie z nej vystupovali len napoly a celé námestie vyzeralo ako kulisa z filmu.</p>" +
            "<p>Z vyššej veže kostola každú hodinu zaznie trúbka, hejnał mariacki. Melódia sa uprostred preruší, na pamiatku strážnika z legendy.</p>" +
            "<img src=\"fig/hmla.jpg\" alt=\"Veže Mariánskeho kostola v nočnej hmle\">" +
            "<p>Cez deň vyzerá ten istý kostol úplne inak:</p>" +
            "<img src=\"fig/marianska-den.jpg\" alt=\"Bazilika Panny Márie cez deň\">"
    },
    {
        id: 4,
        title: "Motokáry: kto je najrýchlejší",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-09T14:00:00",
        imageLink: "fig/motokary.jpg",
        tags: ["motokáry", "zábava", KRAKOW_TAG],
        content:
            "<p>Na druhý deň sme si išli zajazdiť na motokáry do krytej haly. Prilby, štart, prvé zákruty a potom už len súboj o každé miesto.</p>" +
            "<p>Kto vyhral, tu prezrádzať nebudem. Hlavné je, že sme sa všetci vrátili celí a s úsmevom.</p>"
    },
    {
        id: 5,
        title: "Sushi na drevenom mostíku",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-09T19:00:00",
        imageLink: "fig/sushi.jpg",
        tags: ["jedlo", "sushi", KRAKOW_TAG],
        content:
            "<p>Večer sme zašli do sushi reštaurácie v centre. Sushi prišlo na drevenom mostíku a zmizlo rýchlejšie, než sme ho stihli poriadne odfotiť.</p>" +
            "<img src=\"fig/sushi-stol.jpg\" alt=\"Stôl so sushi a nápojmi\">"
    },
    {
        id: 6,
        title: "Narodeninová oslava",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-09T21:00:00",
        imageLink: "fig/oslava.jpg",
        tags: ["narodeniny", "oslava", KRAKOW_TAG],
        content:
            "<p>Hlavný dôvod celej cesty: narodeniny. Oslávili sme ich v apartmáne, pri jednom stole, s hudbou a príbehmi do neskorej noci.</p>"
    },
    {
        id: 7,
        title: "Nočný Krakov: klub a kebab",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-09T23:30:00",
        imageLink: "fig/shoty.jpg",
        tags: ["klub", "noc", "kebab", KRAKOW_TAG],
        content:
            "<p>Potom sme sa vybrali do klubu. Hudba, svetlá a farebné poháriky na podnose, ktoré barman pripravil rýchlejšie, než sme stihli zapnúť kameru.</p>" +
            "<video src=\"fig/shoty.mp4\" poster=\"fig/shoty.jpg\" controls muted playsinline preload=\"none\"></video>" +
            "<p>A ako sa na správnu noc patrí, skončila kebabom cestou späť.</p>"
    },
    {
        id: 8,
        title: "Posledná prechádzka: Divadlo Juliusza Słowackiego",
        author: "Nikita Sokotniuk",
        dateCreated: "2026-11-10T18:00:00",
        imageLink: "fig/divadlo.jpg",
        tags: ["divadlo", "architektúra", "noc", KRAKOW_TAG],
        content:
            "<p>Na poslednú večernú prechádzku sme išli k Divadlu Juliusza Słowackiego. Budova z roku 1893 je v noci osvetlená a pripomína operu v Paríži.</p>" +
            "<p>10. novembra sme sa vrátili domov. Krakov si zapamätáme ako mesto plné svetiel, hmly a dobrých ľudí. A tieto narodeniny budeme spomínať ešte dlho.</p>"
    }
];

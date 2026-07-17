/* ===========================================================
   MUGGESTUTZ FAMILIEN-APP — app.js
   Einzige JS-Datei: Datenstrukturen + komplette App-Logik
   =========================================================== */

/* -----------------------------------------------------------
   1. DATENSTRUKTUR AUSFLUGSZIELE (erweiterbar)
   ----------------------------------------------------------- */
const DESTINATIONS = {
  hasliberg: {
    id: "hasliberg",
    name: "Hasliberg – Muggestutz Zwergenwege",
    ort: "Hasliberg, Berner Oberland",
    start: { name: "Ametsbergstrasse, Gossau ZH", lat: 47.3466, lon: 8.7995 },
    anfahrt: {
      distanzKm: 125,
      dauerMin: 105,
      route: "A4 → Luzern → Brünigpass",
      hinweis: "Schnellste Route gemäss Google Maps. Alternativen: 116 km über A4/A8 (~1h54) oder 129 km über A8 (mautpflichtig).",
      retourKm: 250
    },
    ziele: {
      weg1: {
        id: "weg1",
        titel: "Mägisalp – Bidmi (Original)",
        talstationAdresse: "Halgenfluh 958A, 6083 Hasliberg Hohfluh",
        talstationKoord: { lat: 46.732887, lon: 8.2092 },
        start: { name: "Bergstation Mägisalp", lat: 46.749285, lon: 8.236756, hoehe: 1710 },
        ziel: { name: "Mittelstation Bidmi", lat: 46.744267, lon: 8.219512, hoehe: 1423 },
        laengeKm: 5,
        dauerMin: 120,
        aufstiegHm: 110,
        abstiegHm: 400,
        alter: "ca. 3–10 Jahre",
        kinderwagen: false,
        hinweis: "Unebener Waldboden, Trage für Kleinkinder empfohlen.",
        saison: "23. Mai – 25. Oktober 2026 (Sommersaison)",
        link: "https://meiringen-hasliberg.ch/2/zwergenweg-magisalp-bidmi",
        talstation: "Hasliberg Reuti",
        tickets: [
          { ab: "Hasliberg Reuti", erw: 34, halbtax: 24, kind: 17 },
          { ab: "Meiringen", erw: 44, halbtax: 29, kind: 22 }
        ],
        stationen: [
          { name: "Tannzapfentröchni", emoji: "🌲" },
          { name: "Adlerschaukel", emoji: "🦅" },
          { name: "Zwergenhöhle", emoji: "🕳️" },
          { name: "Hängebrücke", emoji: "🌉" },
          { name: "Zwergenhäuser", emoji: "🏠" },
          { name: "Wasserrad", emoji: "💧" },
          { name: "Bauernhof-Pause (Glace)", emoji: "🍦" },
          { name: "Zwergenspielplatz Bidmi", emoji: "🛝" }
        ]
      },
      weg2: {
        id: "weg2",
        titel: "Käserstatt – Lischen (\"Bannwald\")",
        talstationAdresse: "Twing 365L, 6084 Hasliberg Wasserwendi",
        talstationKoord: { lat: 46.745188, lon: 8.195054 },
        start: { name: "Bergstation Käserstatt", lat: 46.757684, lon: 8.218934, hoehe: 1840 },
        ziel: { name: "Mittelstation Lischen", lat: 46.751120, lon: 8.206371, hoehe: 1480 },
        laengeKm: 3,
        dauerMin: 90,
        aufstiegHm: 0,
        abstiegHm: 360,
        alter: "ca. 5–12 Jahre",
        kinderwagen: false,
        hinweis: "Führt durch Hochmoore, mehrere Feuerstellen zum Bräteln.",
        saison: "23. Mai – 25. Oktober 2026 (Sommersaison)",
        link: "https://meiringen-hasliberg.ch/4/zwergenweg-kaserstatt-lischen",
        talstation: "Hasliberg Twing (Wasserwendi)",
        tickets: [
          { ab: "Hasliberg Twing (2-Zonen-Wandertageskarte)", erw: 30, halbtax: 20, kind: 15 }
        ],
        stationen: [
          { name: "Moorchnorzenhäuschen", emoji: "🌿" },
          { name: "Zwergenhäuschen", emoji: "🏡" },
          { name: "Seilbahn", emoji: "🚡" },
          { name: "Hängebrücke", emoji: "🌉" },
          { name: "Wildbach-Station", emoji: "🏞️" },
          { name: "Balisalp-Rast (Alprestaurant Balis)", emoji: "🍽️" },
          { name: "Feuerstelle Bannwald", emoji: "🔥" }
        ]
      }
    },
    spielplatz: {
      name: "Zwergenspielplatz Bidmi",
      beschreibung: "Klettergarten, Rutschbahn, Federwippen, Seilbähnli, Baumpfad mit Baumhäusern, Kugelweg. Kinderwagentauglich, Picknickplätze, Brätelstelle, rollstuhlgängige Toilette. Aussicht auf Wetterhorngruppe und Bidmiseeli.",
      erreichbar: "Zu Fuss über Weg 1 oder direkt per Gondelbahn ab Meiringen/Hasliberg Reuti.",
      link: "https://meiringen-hasliberg.ch/3/zwergenspielplatz-bidmi"
    },
    betrieb: {
      saison: "Sommersaison 2026: ca. 23. Mai – 25. Oktober 2026, Gondelbahnen täglich in Betrieb.",
      telefon: "+41 33 550 50 50",
      link: "https://meiringen-hasliberg.ch/Infos/heute-offen"
    },
    rundstreckeKm: 250,
    route: {
      einfachKm: 125,
      einfachMin: 105,
      zieladresse: "Halgenfluh 958A, 6083 Hasliberg Hohfluh",
      varianten: [
        { via: "A4", km: 125, min: 105, hinweis: "Meist schnellste Route", maut: false },
        { via: "A4 und A8", km: 116, min: 114, hinweis: "Kürzeste Strecke", maut: false },
        { via: "A8", km: 129, min: 118, hinweis: "Mautgebühren", maut: true }
      ],
      wegpunkte: "Zürich → Zug → Luzern → Brünigpass → Meiringen → Hasliberg"
    },
    zeitplanVorlage: [
      { zeit: "07:45", titel: "Abfahrt Gossau ZH", emoji: "🚗", beschreibung: "125 km, ca. 1 Std. 45 Min. über die A4 — Zürich, Zug, Luzern, Brünigpass." },
      { zeit: "08:45", titel: "Kaffeehalt Luzern / Sarnen", emoji: "☕", beschreibung: "Kurze Pause, Beine vertreten, Kinder ablenken. Muss nicht sein — nur wenn's mag." },
      { zeit: "09:30", titel: "Brünigpass", emoji: "⛰️", beschreibung: "Ab hier wird's kurvig — Kinder schauen aus dem Fenster, die Berge rücken näher." },
      { zeit: "09:45", titel: "Ankunft Talstation", emoji: "🅿️", beschreibung: "Parkplatz, Tickets lösen, Gondelbahn besteigen." },
      { zeit: "10:15", titel: "Start Zwergenweg", emoji: "🧝", beschreibung: "Los geht die Wanderung mit Mugi dem Zwerg." },
      { zeit: "12:15", titel: "Picknick-Pause", emoji: "🔥", beschreibung: "Rastplatz mit Feuerstelle für ein gemütliches Picknick." },
      { zeit: "13:30", titel: "Zwergenspielplatz Bidmi", emoji: "🛝", beschreibung: "Klettern, Rutschen, Spielen bis die Kräfte reichen." },
      { zeit: "15:30", titel: "Talfahrt", emoji: "🚡", beschreibung: "Gondelbahn zurück ins Tal." },
      { zeit: "16:00", titel: "Heimfahrt", emoji: "🏡", beschreibung: "Zurück nach Gossau ZH — Ankunft ca. 17:45. Müde, aber glücklich." }
    ]
  }
  // Weitere Ziele einfach hier ergänzen, z.B.:
  // zoo_zuerich: { id: "zoo_zuerich", name: "Zoo Zürich", ort: "Zürich", ... }
};

/* -----------------------------------------------------------
   1b. MUGI-GESCHICHTE (erweiterbar pro Weg)
   ----------------------------------------------------------- */
const STORY = {
  intro: {
    titel: "Grüezi mitenand!",
    absaetze: [
      "Gerade als ihr eure Rucksäcke schultert, bewegt sich etwas hinter einem grossen Baumstamm. Ein kleines Männchen mit roter Zipfelmütze schaut vorsichtig hervor. Sein langer Bart reicht fast bis auf den Waldboden.",
      "«Ich bin Mugi, ein kleiner Zwerg aus dem Haslital. Heute brauche ich eure Hilfe. Einige meiner Zwergenfreunde haben sich im Wald versteckt. Wer aufmerksam durch den Wald geht, entdeckt viel mehr, als Erwachsene oft glauben.»",
      "Er schaut sich kurz um und flüstert: «Aber psst… die Tiere im Wald beobachten uns. Wenn wir leise sind, sehen wir vielleicht ein Eichhörnchen oder einen Buntspecht. Seid ihr bereit?»"
    ]
  },
  // Story-Häppchen pro Station, Index passt zur stationen-Liste des jeweiligen Wegs
  stationen: {
    weg1: [
      "«Hier trockne ich meine Tannzapfen», sagt Mugi stolz. «Die brauche ich im Winter zum Feuermachen. Riecht mal daran — so duftet der ganze Wald.»",
      "«Von hier oben schaut der Adler übers ganze Haslital. Schwingt euch hoch und schaut, wie weit ihr sehen könnt!»",
      "«In dieser Höhle habe ich mich als junger Zwerg versteckt, wenn ein Gewitter kam. Drinnen ist es immer angenehm kühl.»",
      "«Vorsichtig jetzt! Diese Brücke wackelt gern ein bisschen. Ich halte mich immer mit beiden Händen fest — auch nach all den Jahren.»",
      "«Da wohnen meine Zwergenfreunde. Klopft leise an — vielleicht ist gerade jemand daheim. Sie schlafen aber meistens am Tag.»",
      "«Das Wasserrad dreht sich Tag und Nacht. Ich könnte stundenlang zuschauen. Hört ihr, wie es plätschert?»",
      "«Jetzt aber Pause! Die Bäuerin macht das beste Glace im ganzen Tal. Ein Zwerg wandert nie ohne Zwischenverpflegung.»",
      "«Da sind wir! Hier dürft ihr klettern, rutschen und toben, so viel ihr mögt. Ich setze mich derweil in den Schatten.»"
    ],
    weg2: [
      "«Im Moor muss man gut aufpassen, wo man hintritt. Die Moorchnorzen sind scheu — aber ihre Häuschen könnt ihr sehen.»",
      "«Auch hier oben haben meine Freunde gebaut. Jedes Häuschen ist anders. Findet ihr heraus, welches meines ist?»",
      "«Mit der Seilbahn geht's schneller als zu Fuss. Ich fahre am liebsten hin und zurück und nochmals hin.»",
      "«Haltet euch fest und schaut nach unten — aber nur, wenn ihr euch traut. Unter uns rauscht der Wildbach.»",
      "«Das Wasser kommt direkt vom Berg und ist eiskalt. Haltet mal kurz die Finger rein, dann wisst ihr, was ich meine.»",
      "«Auf der Balisalp gibt es etwas Warmes für den Magen. Und die Aussicht auf den Brienzersee gibt's gratis dazu.»",
      "«Hier endet unsere Reise. Bratet euch eine Wurst und erzählt euch, was ihr heute alles entdeckt habt.»"
    ]
  },
  finale: {
    titel: "Alle Zwerge gefunden!",
    bild: "img/finale.webp",
    bildAlt: "Familie winkt Mugi zum Abschied beim Wegweiser",
    absaetze: [
      "Mugi schaut euch der Reihe nach an und nickt zufrieden. «Ihr habt sie tatsächlich alle gefunden. Nicht schlecht für Leute ohne Zipfelmütze.»",
      "«Wisst ihr, was das Schönste am Wald ist? Nicht die grossen Sachen. Es sind die kleinen: ein besonders geformter Stein, eine Schnecke auf einem Blatt, eine Ameisenstrasse. Wer mit offenen Augen unterwegs ist, findet immer etwas.»",
      "Dann verschwindet er zwischen den Tannen. Doch ihr wisst genau: Beim nächsten Besuch versteckt er sich wieder irgendwo — und wartet auf neue kleine Entdecker."
    ]
  },
  // Kapitel für den Story-Tab (aufklappbare Karten)
  kapitel: [
    {
      id: "anreise",
      emoji: "🚡",
      titel: "Die Anreise ist schon Abenteuer",
      bild: "img/gondel.webp",
      bildAlt: "Familie in der roten Gondelbahn über dem Tal",
      chips: [
        { i: "🚗", t: "125 km ab Gossau" },
        { i: "⛰️", t: "über den Brünig" },
        { i: "🚡", t: "Gondel ab Reuti" }
      ],
      absaetze: [
        "Während die Strasse ins Haslital führt, wechseln sich saftige Wiesen, kleine Dörfer und mächtige Felswände ab. Mit jeder Kurve rücken die Berge näher, und die Hektik des Alltags bleibt weiter zurück.",
        "An der Talstation beginnt der nächste Höhepunkt: die Fahrt mit der Gondelbahn. Langsam schwebt die Kabine über Wiesen und Wälder Richtung Mägisalp. Kinder drücken die Nasen an die Scheibe, entdecken Kühe auf den Weiden oder versuchen, Murmeltiere und Greifvögel zu erspähen.",
        "Für viele Familien ist schon diese Gondelfahrt ein erstes kleines Abenteuer. Oben angekommen: frische Luft, Panorama, Ruhe — und der Start des Erlebniswegs."
      ]
    },
    {
      id: "besonders",
      emoji: "✨",
      titel: "Was den Weg besonders macht",
      bild: "img/spielstationen.webp",
      bildAlt: "Kinder balancieren auf einem Holzgeländer im Wald, ein Eichhörnchen schaut zu",
      chips: [
        { i: "🎠", t: "Spielstationen" },
        { i: "🏠", t: "Zwergenhäuser" },
        { i: "🧸", t: "3–10 Jahre" },
        { i: "🚫", t: "kein Kinderwagen" }
      ],
      absaetze: [
        "Der Muggestutz-Erlebnisweg ist mehr als eine Wanderung. Statt Kilometer zu zählen, lädt er zum Stehenbleiben, Beobachten und Spielen ein. Überall warten Spielstationen, Zwergenhäuser, Holzfiguren, Kletterelemente und liebevolle Details.",
        "Kinder entfalten ihre Fantasie, Eltern geniessen die Berglandschaft. Jede Wegbiegung eröffnet neue Ausblicke aufs Haslital und die umliegenden Alpen.",
        "Besonders geeignet für Vorschul- und Primarschulalter — auch Grosseltern kommen gut mit, da die Strecke technisch einfach ist und genug Rastmöglichkeiten bietet. Nicht kinderwagentauglich: für die Kleine unbedingt die Trage einpacken."
      ]
    },
    {
      id: "zwergenhaeuser",
      emoji: "🏡",
      titel: "Wo die Zwerge wohnen",
      bild: "img/zwergenhaus.webp",
      bildAlt: "Kinder entdecken ein Zwergenhaus am Fuss eines grossen Baumes",
      chips: [
        { i: "🔍", t: "Suchen & finden" },
        { i: "🚪", t: "Leise anklopfen" },
        { i: "😴", t: "Zwerge schlafen tagsüber" }
      ],
      absaetze: [
        "Zwischen den Baumwurzeln stehen die Häuschen der Haslizwerge — aus Holz, Stein und Moos, mit winzigen Türen und Fenstern. Jedes ist anders gebaut.",
        "Kinder gehen hier automatisch langsamer und schauen genauer hin. Manche klopfen leise an, andere legen einen Tannenzapfen als Geschenk vor die Tür.",
        "Mugi sagt: «Sie lieben Versteckspiele. Manchmal hinterlassen sie Spuren, manchmal Rätsel und manchmal kleine Überraschungen.»"
      ]
    },
    {
      id: "natur",
      emoji: "🦋",
      titel: "Natur mit allen Sinnen",
      bild: "img/natur.webp",
      bildAlt: "Kind betrachtet eine Schnecke auf einem Farnblatt",
      chips: [
        { i: "🐿️", t: "Eichhörnchen" },
        { i: "🐌", t: "Schnecken" },
        { i: "🌸", t: "Alpenblumen" },
        { i: "🔔", t: "Kuhglocken" }
      ],
      absaetze: [
        "Nehmt euch unterwegs Zeit zum Hinhören: Kuhglocken, Wind in den Tannen, Vogelstimmen. Wer leise ist, sieht vielleicht ein Eichhörnchen oder einen Buntspecht.",
        "Im Frühling blühen die Alpenblumen, im Sommer summen Bienen und Schmetterlinge, im Herbst leuchten die Wälder gelb, orange und rot. Jede Jahreszeit hat ihren eigenen Charme.",
        "Kinder entdecken oft Dinge, die Erwachsenen entgehen — ein besonders geformter Stein, eine Schnecke auf einem Blatt, eine Ameisenstrasse. Genau diese Momente bleiben in Erinnerung."
      ]
    },
    {
      id: "picknick",
      emoji: "🔥",
      titel: "Picknick und Feuerstellen",
      bild: "img/picknick.webp",
      bildAlt: "Familie beim Picknick auf einer Decke an der Feuerstelle im Wald",
      chips: [
        { i: "🌭", t: "Würste bräteln" },
        { i: "🍫", t: "Marshmallows" },
        { i: "🧺", t: "Picknickdecke" },
        { i: "💧", t: "Genug trinken" }
      ],
      absaetze: [
        "Ein Familienausflug ist kein Wettlauf. Entlang des Wegs gibt es mehrere Rastplätze und Grillstellen — Würste, Brot, Gemüse oder Marshmallows mitnehmen lohnt sich.",
        "Während die Erwachsenen den Ausblick geniessen oder Kaffee aus der Thermosflasche trinken, sammeln die Kinder Tannenzapfen oder entdecken neue Spielmöglichkeiten.",
        "Genügend Getränke einpacken: an warmen Tagen brauchen Kinder regelmässig Trinkpausen."
      ]
    },
    {
      id: "spielen",
      emoji: "🪵",
      titel: "Die besten Momente sind ungeplant",
      bild: "img/pausen.webp",
      bildAlt: "Kinder bauen ein kleines Zwergenhaus aus Ästen",
      chips: [
        { i: "🪵", t: "Häuschen bauen" },
        { i: "🌲", t: "Tannenzapfen" },
        { i: "⏳", t: "Zeit lassen" }
      ],
      absaetze: [
        "Manchmal packen die Kinder mitten auf dem Weg aus Ästen und Steinen ihr eigenes Zwergenhaus zusammen — und plötzlich ist eine halbe Stunde weg.",
        "Genau diese ungeplanten Momente bleiben oft am längsten in Erinnerung. Lasst euch nicht von der Uhr stressen: Kinder entdecken die Welt in ihrem eigenen Tempo.",
        "Ein guter Trick: gar nicht erst ein Zeitziel setzen. Die letzte Gondel fährt spät genug."
      ]
    },
    {
      id: "aussicht",
      emoji: "🏔️",
      titel: "Aussicht für die Grossen",
      bild: "img/aussicht.webp",
      bildAlt: "Familie auf einer Aussichtsplattform mit Blick auf die Berge",
      chips: [
        { i: "📷", t: "Fotostopp" },
        { i: "🏔️", t: "Wetterhorngruppe" },
        { i: "🌄", t: "Haslital" }
      ],
      absaetze: [
        "Während die Kinder von Station zu Station rennen, gibt's für die Erwachsenen die Belohnung nebenbei: Panorama aufs Haslital, die Wetterhorngruppe und die grünen Weiden.",
        "Mehrere Aussichtspunkte laden zum Anhalten ein. Die schönsten Familienfotos entstehen hier oder vor den Zwergenhäusern.",
        "Kamera oder Handy also nicht vergessen — und trotzdem zwischendurch mal einfach nur schauen."
      ]
    },
    {
      id: "sicherheit",
      emoji: "🥾",
      titel: "Sicherheit unterwegs",
      chips: [
        { i: "🥾", t: "Feste Schuhe" },
        { i: "👀", t: "Kinder in Sichtweite" },
        { i: "🧥", t: "Regenjacke" },
        { i: "⛈️", t: "Bei Gewitter absagen" }
      ],
      absaetze: [
        "Auch wenn der Weg als leicht gilt — ihr seid im alpinen Gelände. Kinder in Sichtweite behalten, gute Wanderschuhe mit rutschfester Sohle anziehen. Bei Regen werden einzelne Abschnitte rutschig.",
        "Vorher die Wetterprognose checken: in den Bergen kann das Wetter schnell drehen. Eine leichte Regenjacke gehört immer in den Rucksack.",
        "Bei Gewitter oder starkem Regen den Ausflug lieber verschieben — der Berg läuft nicht davon."
      ]
    },
    {
      id: "bidmi",
      emoji: "🛝",
      titel: "Der Höhepunkt in Bidmi",
      bild: "img/spielplatz.webp",
      bildAlt: "Zwergenspielplatz mit Baumhaus, Rutschbahn und Hängebrücke",
      chips: [
        { i: "🧗", t: "Klettergarten" },
        { i: "🛝", t: "Rutschbahn" },
        { i: "🌉", t: "Hängebrücke" },
        { i: "🍦", t: "Restaurant" }
      ],
      absaetze: [
        "Am Ende des Wegs wartet der grosse Zwergenspielplatz. Klettern, Schaukeln, Rutschen, Baumhäuser, Seilbähnli und ein integrierter Kugelweg — hier lassen die kleinen Entdecker nochmals richtig Energie raus.",
        "Sitzgelegenheiten, ein Familienrestaurant und eine Brätelstelle sind direkt daneben. Der Spielplatz selbst ist kinderwagentauglich, es gibt eine rollstuhlgängige Toilette.",
        "Viele Familien bleiben hier nochmals eine Stunde oder länger, bevor sie mit der Gondel ins Tal zurückfahren."
      ]
    },
    {
      id: "tipps",
      emoji: "💡",
      titel: "Tipps für den Ausflugstag",
      chips: [
        { i: "🌅", t: "Früh starten" },
        { i: "🥪", t: "Mehr Proviant" },
        { i: "🎂", t: "Geburtstagskind gratis" },
        { i: "🎒", t: "Trage mitnehmen" }
      ],
      absaetze: [
        "Früh am Morgen starten: angenehmere Temperaturen, weniger Betrieb auf dem Weg und in der Gondel.",
        "Lieber etwas mehr Proviant einpacken; Früchte, Nüsse oder Riegel geben unterwegs neue Energie. Eine Picknickdecke ist praktisch.",
        "Kinder unter 6 fahren gratis, das Geburtstagskind jeden Alters ebenfalls (Ausweis mitnehmen). Und für die Kleine: die Trage gehört in den Kofferraum, der Weg ist definitiv nicht kinderwagentauglich."
      ]
    }
  ]
};

/* -----------------------------------------------------------
   2. STANDARD-PACKLISTE
   ----------------------------------------------------------- */
const DEFAULT_PACKLISTE = [
  { id: "sonnencreme", label: "Sonnencreme", emoji: "🧴" },
  { id: "huete", label: "Hüte / Caps", emoji: "🧢" },
  { id: "getraenke", label: "Getränke", emoji: "🥤" },
  { id: "picknick", label: "Picknick / Snacks", emoji: "🥪" },
  { id: "ersatzkleider", label: "Ersatzkleider", emoji: "👕" },
  { id: "windeln", label: "Windeln", emoji: "🧷" },
  { id: "feuchttuecher", label: "Feuchttücher", emoji: "🧻" },
  { id: "apotheke", label: "Mini-Apotheke", emoji: "🩹" },
  { id: "kamera", label: "Kamera / Handy", emoji: "📷" },
  { id: "wanderschuhe", label: "Wanderschuhe", emoji: "🥾" },
  { id: "regenjacke", label: "Regenjacke", emoji: "🧥" },
  { id: "trage", label: "Kindertrage", emoji: "🎒" }
];

/* -----------------------------------------------------------
   3. STATE & STORAGE HELPERS
   ----------------------------------------------------------- */
const STORAGE_KEYS = {
  scores: "muggestutz_scores_v1",
  kalender: "muggestutz_kalender_v1",
  tagebuch: "muggestutz_tagebuch_v1",
  packliste: "muggestutz_packliste_v1",
  activeDest: "muggestutz_active_dest_v1",
  activeWeg: "muggestutz_active_weg_v1"
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    console.warn("Storage read error", key, e);
    return fallback;
  }
}
function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn("Storage write error", key, e);
  }
}

const state = {
  tab: "dashboard",
  activeDestId: loadJSON(STORAGE_KEYS.activeDest, "hasliberg"),
  activeWegId: loadJSON(STORAGE_KEYS.activeWeg, "weg1"),
  scores: loadJSON(STORAGE_KEYS.scores, {}), // { wegId: { foundStations: [ids] } }
  kalender: loadJSON(STORAGE_KEYS.kalender, []),
  tagebuch: loadJSON(STORAGE_KEYS.tagebuch, []),
  packliste: loadJSON(STORAGE_KEYS.packliste, DEFAULT_PACKLISTE.map(i => ({ ...i, checked: false }))),
  weather: null,
  weatherError: false
};

function activeDest() { return DESTINATIONS[state.activeDestId]; }
function activeWeg() { return activeDest().ziele[state.activeWegId]; }

/* -----------------------------------------------------------
   4. UTILITIES
   ----------------------------------------------------------- */
function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
function fmtDate(d) {
  return new Date(d).toLocaleDateString("de-CH", { day: "2-digit", month: "2-digit", year: "numeric" });
}
function isPast(dateStr) {
  const d = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d < today;
}
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => t.classList.remove("show"), 2200);
}
function isIOS() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
}

/* -----------------------------------------------------------
   5. NAVIGATION / MAPS
   ----------------------------------------------------------- */
function openNavigation() {
  const dest = activeDest();
  const weg = activeWeg();
  // Ziel ist immer die Talstation (dort steht das Auto), nicht die Bergstation
  const adresse = (weg && weg.talstationAdresse) || (dest.route && dest.route.zieladresse) || dest.name;
  const q = encodeURIComponent(adresse);
  const url = isIOS()
    ? `https://maps.apple.com/?daddr=${q}&dirflg=d`
    : `https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=driving`;
  window.open(url, "_blank");
}

/* -----------------------------------------------------------
   6. WETTER (Open-Meteo, kein API-Key)
   ----------------------------------------------------------- */
async function fetchWeather() {
  const weg = activeWeg();
  const lat = weg ? weg.ziel.lat : activeDest().start.lat;
  const lon = weg ? weg.ziel.lon : activeDest().start.lon;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,precipitation,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FZurich`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Wetter-API Fehler");
    const data = await res.json();
    state.weather = data;
    state.weatherError = false;
  } catch (e) {
    console.warn("Wetter offline/fehlgeschlagen", e);
    state.weatherError = true;
  }
  if (state.tab === "dashboard") renderApp();
}

function weatherIcon(code) {
  if (code === 0) return "☀️";
  if ([1, 2].includes(code)) return "🌤️";
  if (code === 3) return "☁️";
  if ([45, 48].includes(code)) return "🌫️";
  if ([51, 53, 55, 56, 57].includes(code)) return "🌦️";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "🌧️";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "❄️";
  if ([95, 96, 99].includes(code)) return "⛈️";
  return "🌡️";
}
function weatherTips(current) {
  const tips = [];
  if (!current) return tips;
  if (current.precipitation > 0 || [51,53,55,61,63,65,80,81,82,95,96,99].includes(current.weather_code)) {
    tips.push({ emoji: "🧥", label: "Regenjacke mitnehmen" });
  }
  if (current.temperature_2m >= 20 && current.weather_code <= 3) {
    tips.push({ emoji: "🧴", label: "Sonnencreme auftragen" });
  }
  if (current.wind_speed_10m >= 25) {
    tips.push({ emoji: "🌬️", label: "Windjacke einpacken" });
  }
  if (current.temperature_2m <= 10) {
    tips.push({ emoji: "🧣", label: "Warme Schicht dazu" });
  }
  if (tips.length === 0) {
    tips.push({ emoji: "👍", label: "Ideales Ausflugswetter" });
  }
  return tips;
}


/* -----------------------------------------------------------
   8. TAB RENDERING
   ----------------------------------------------------------- */
function renderApp() {
  const main = document.getElementById("main-content");
  main.innerHTML = "";
  const renderers = {
    dashboard: renderDashboard,
    tagesplan: renderTagesplan,
    zwergenweg: renderZwergenweg,
    story: renderStory,
    kids: renderKidsMode,
    kalender: renderKalender,
    tagebuch: renderTagebuch,
    packliste: renderPackliste
  };
  (renderers[state.tab] || renderDashboard)(main);
  updateTabbar();
  document.getElementById("main-content").scrollTop = 0;
}

function updateTabbar() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === state.tab);
  });
}

/* ---------- 8.1 DASHBOARD ---------- */
function renderDashboard(main) {
  const dest = activeDest();

  // Mugi-Begrüssung
  const mugiCard = el(`
    <div class="card mugi-card" id="mugi-card">
      <div class="mugi-row">
        <div class="mugi-figure">🧝</div>
        <div class="mugi-bubble">
          <b>${STORY.intro.titel}</b>
          <div class="mugi-teaser">Mugi hat euch etwas zu sagen — antippen 👆</div>
        </div>
      </div>
      <div class="mugi-full" id="mugi-full">
        <img class="story-img" src="img/mugi-intro.webp" alt="Mugi schaut hinter einem Baumstrunk hervor" loading="lazy">
        ${STORY.intro.absaetze.map(p => `<p>${p}</p>`).join("")}
      </div>
    </div>
  `);
  main.appendChild(mugiCard);
  mugiCard.addEventListener("click", () => {
    const open = mugiCard.classList.toggle("open");
    const teaser = mugiCard.querySelector(".mugi-teaser");
    if (teaser) teaser.textContent = open ? "Zuklappen 👆" : "Mugi hat euch etwas zu sagen — antippen 👆";
  });

  main.appendChild(el(`
    <div class="card card-forest">
      <div class="flex-between">
        <h2>📍 ${dest.name}</h2>
      </div>
      <p class="muted">Ab ${dest.start.name}</p>
      <button class="btn btn-primary btn-block" id="nav-btn">🧭 Navigation starten</button>
    </div>
  `));

  // Wetter Card
  const weatherCard = el(`<div class="card card-sky" id="weather-card"><h2>🌦️ Live-Wetter</h2></div>`);
  main.appendChild(weatherCard);
  renderWeatherInto(weatherCard);

  // Anfahrt
  const r = dest.route;
  if (r) {
    main.appendChild(el(`
      <div class="card">
        <h2>🚗 Anfahrt</h2>
        <div class="info-grid">
          <div class="info-item"><div class="lbl">Distanz</div><div class="val">${r.einfachKm} km einfach</div></div>
          <div class="info-item"><div class="lbl">Fahrzeit</div><div class="val">ca. ${Math.floor(r.einfachMin/60)} Std. ${r.einfachMin%60} Min.</div></div>
        </div>
        <p class="muted mt-8">${r.wegpunkte}</p>
        <div class="route-variants">
          ${r.varianten.map(v => `
            <div class="route-variant ${v.km === r.einfachKm ? "best" : ""}">
              <span class="rv-via">über ${v.via}${v.maut ? " ⚠️" : ""}</span>
              <span class="rv-num">${v.km} km · ${Math.floor(v.min/60)}h${String(v.min%60).padStart(2,"0")}</span>
              <span class="rv-hint">${v.hinweis}</span>
            </div>
          `).join("")}
        </div>
        <p class="muted mt-8">🎯 ${r.zieladresse}</p>
      </div>
    `));
  }

  // Karte
  main.appendChild(el(`
    <div class="card">
      <h2>🗺️ Route</h2>
      <div id="leaflet-map"></div>
    </div>
  `));

  document.getElementById("nav-btn").addEventListener("click", openNavigation);

  initLeafletMap();
}

function renderWeatherInto(card) {
  if (state.weatherError && !state.weather) {
    card.appendChild(el(`<p class="muted">⚠️ Wetterdaten offline nicht verfügbar. Sobald du wieder online bist, aktualisiert sich das automatisch.</p>`));
    return;
  }
  if (!state.weather) {
    card.appendChild(el(`<p class="muted">Lade Wetterdaten…</p>`));
    return;
  }
  const c = state.weather.current;
  const daily = state.weather.daily;
  const tips = weatherTips(c);
  const wrap = el(`
    <div>
      <div class="weather-row">
        <div class="weather-icon">${weatherIcon(c.weather_code)}</div>
        <div>
          <div class="weather-temp">${Math.round(c.temperature_2m)}°C</div>
          <div class="muted">Wind ${Math.round(c.wind_speed_10m)} km/h · Niederschlag ${c.precipitation} mm</div>
        </div>
      </div>
      <p class="muted mt-8">Heute: ${Math.round(daily.temperature_2m_min[0])}° – ${Math.round(daily.temperature_2m_max[0])}° · Regenwahrscheinlichkeit ${daily.precipitation_probability_max[0]}%</p>
      <div class="weather-tips">
        ${tips.map(t => `<span class="tip-chip">${t.emoji} ${t.label}</span>`).join("")}
      </div>
    </div>
  `);
  card.appendChild(wrap);
}

let leafletMapInstance = null;
function initLeafletMap() {
  const mapEl = document.getElementById("leaflet-map");
  if (!mapEl || typeof L === "undefined") return;
  const dest = activeDest();
  const weg = activeWeg();
  const startPt = [dest.start.lat, dest.start.lon];
  const endPt = weg ? [weg.start.lat, weg.start.lon] : [dest.start.lat, dest.start.lon];

  if (leafletMapInstance) { leafletMapInstance.remove(); leafletMapInstance = null; }
  leafletMapInstance = L.map(mapEl, { zoomControl: false, attributionControl: false }).fitBounds([startPt, endPt], { padding: [30, 30] });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap"
  }).addTo(leafletMapInstance);

  L.marker(startPt).addTo(leafletMapInstance).bindPopup("Start: " + dest.start.name);
  L.marker(endPt).addTo(leafletMapInstance).bindPopup("Ziel: " + (weg ? weg.start.name : dest.name));
  L.polyline([startPt, endPt], { color: "#e8546b", weight: 3, dashArray: "6 6" }).addTo(leafletMapInstance);
}

/* ---------- 8.2 TAGESPLAN ---------- */
function renderTagesplan(main) {
  const dest = activeDest();
  main.appendChild(el(`<h2 class="section-title">🗓️ Tagesplan — ${dest.name}</h2>`));
  const card = el(`<div class="card"><div class="timeline" id="timeline"></div></div>`);
  main.appendChild(card);
  const timeline = card.querySelector("#timeline");
  dest.zeitplanVorlage.forEach(item => {
    timeline.appendChild(el(`
      <div class="timeline-item">
        <div class="timeline-time">${item.zeit}</div>
        <div class="timeline-title">${item.emoji ? item.emoji + " " : ""}${item.titel}</div>
        <div class="timeline-desc">${item.beschreibung}</div>
      </div>
    `));
  });
}

/* ---------- 8.3 ZWERGENWEG INFOS ---------- */
function renderZwergenweg(main) {
  const dest = activeDest();
  const wege = dest.ziele;

  // Umschalter
  const toggle = el(`
    <div class="toggle-group">
      ${Object.values(wege).map(w => `
        <button class="toggle-option ${w.id === state.activeWegId ? "active" : ""}" data-weg="${w.id}">${w.titel.split(" (")[0]}</button>
      `).join("")}
    </div>
  `);
  main.appendChild(toggle);
  toggle.querySelectorAll(".toggle-option").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeWegId = btn.dataset.weg;
      saveJSON(STORAGE_KEYS.activeWeg, state.activeWegId);
      renderApp();
      fetchWeather();
    });
  });

  const weg = activeWeg();

  main.appendChild(el(`
    <div class="card card-forest">
      <h2>🚏 ${weg.titel}</h2>
      <div class="info-grid">
        <div class="info-item"><div class="lbl">Start</div><div class="val">${weg.start.name} · ${weg.start.hoehe} m</div></div>
        <div class="info-item"><div class="lbl">Ziel</div><div class="val">${weg.ziel.name} · ${weg.ziel.hoehe} m</div></div>
        <div class="info-item"><div class="lbl">Länge</div><div class="val">${weg.laengeKm} km</div></div>
        <div class="info-item"><div class="lbl">Dauer</div><div class="val">ca. ${Math.round(weg.dauerMin/60*10)/10} Std.</div></div>
        <div class="info-item"><div class="lbl">Abstieg</div><div class="val">${weg.abstiegHm} Hm</div></div>
        <div class="info-item"><div class="lbl">Altersempfehlung</div><div class="val">${weg.alter}</div></div>
      </div>
      <p class="muted">${weg.kinderwagen ? "🛒 Kinderwagentauglich" : "🚫 Nicht kinderwagentauglich"} — ${weg.hinweis}</p>
      <p class="muted">📅 Saison: ${weg.saison}</p>
      <div class="link-row mt-8">
        <a href="${weg.link}" target="_blank" rel="noopener">Offizielle Wegseite ↗</a>
      </div>
    </div>
  `));

  // Tickets
  const ticketRows = weg.tickets.map(t => `
    <tr>
      <td>${t.ab}</td>
      <td>CHF ${t.erw}.–</td>
      <td>CHF ${t.halbtax}.–</td>
      <td>CHF ${t.kind}.–</td>
    </tr>
  `).join("");
  main.appendChild(el(`
    <div class="card card-sand">
      <h2>🎟️ Ticketpreise</h2>
      <table class="price-table">
        <thead><tr><th>Ab</th><th>Erwachsene</th><th>Halbtax/GA</th><th>Kinder 6–16</th></tr></thead>
        <tbody>${ticketRows}</tbody>
      </table>
      <p class="muted mt-8">Unter 6 Jahren gratis · Geburtstagskind jeden Alters gratis (mit Ausweis)</p>
    </div>
  `));

  // Spielplatz
  const sp = dest.spielplatz;
  main.appendChild(el(`
    <div class="card">
      <h2>🛝 ${sp.name}</h2>
      <p>${sp.beschreibung}</p>
      <p class="muted">${sp.erreichbar}</p>
      <div class="link-row mt-8"><a href="${sp.link}" target="_blank" rel="noopener">Mehr erfahren ↗</a></div>
    </div>
  `));

  // Betriebsstatus
  const b = dest.betrieb;
  main.appendChild(el(`
    <div class="card card-sky">
      <div class="flex-between">
        <h2>ℹ️ Betriebsstatus</h2>
        <span class="badge badge-live">Saison aktiv</span>
      </div>
      <p class="muted">${b.saison}</p>
      <p class="muted">📞 ${b.telefon}</p>
      <div class="link-row mt-8"><a href="${b.link}" target="_blank" rel="noopener">Heute offen? ↗</a></div>
    </div>
  `));
}

/* ---------- 8.4 KINDER-MODUS ---------- */
function renderKidsMode(main) {
  const weg = activeWeg();
  const wegScore = state.scores[weg.id] || { foundStations: [] };
  const points = wegScore.foundStations.length * 10;

  main.appendChild(el(`
    <div class="score-badge">
      <span>⭐ Zwergenpunkte — ${weg.titel.split(" (")[0]}</span>
      <span class="points">${points} P</span>
    </div>
  `));

  const grid = el(`<div id="stations-grid"></div>`);
  main.appendChild(grid);

  const snippets = STORY.stationen[weg.id] || [];

  weg.stationen.forEach((s, idx) => {
    const found = wegScore.foundStations.includes(idx);
    const wrap = el(`<div class="station-wrap"></div>`);
    const btn = el(`
      <button class="zwerg-btn ${found ? "found" : ""}" data-idx="${idx}">
        <span><span class="icon">${s.emoji}</span> ${s.name}</span>
        ${!found ? '<span class="muted">antippen</span>' : ""}
      </button>
    `);
    const story = el(`
      <div class="station-story ${found ? "revealed" : ""}" data-story="${idx}">
        <span class="story-mugi">🧝</span>
        <span>${snippets[idx] || ""}</span>
      </div>
    `);
    btn.addEventListener("click", () => toggleStation(weg.id, idx, btn, story));
    wrap.appendChild(btn);
    if (snippets[idx]) wrap.appendChild(story);
    grid.appendChild(wrap);
  });

  // Finale, wenn alle Stationen gefunden
  const allFound = wegScore.foundStations.length === weg.stationen.length;
  main.appendChild(el(`
    <div class="card finale-card ${allFound ? "unlocked" : "locked"}" id="finale-card">
      ${allFound ? `
        <h2>🎉 ${STORY.finale.titel}</h2>
        <img class="story-img" src="${STORY.finale.bild}" alt="${STORY.finale.bildAlt}" loading="lazy">
        ${STORY.finale.absaetze.map(p => `<p>${p}</p>`).join("")}
      ` : `
        <div class="empty-state">
          <span class="emoji">🔒</span>
          Noch ${weg.stationen.length - wegScore.foundStations.length} Zwerg(e) finden — dann erzählt Mugi, wie die Geschichte ausgeht.
        </div>
      `}
    </div>
  `));

  main.appendChild(el(`
    <button class="btn btn-ghost btn-block mt-14" id="reset-score">↺ Punkte für diesen Weg zurücksetzen</button>
  `));
  document.getElementById("reset-score").addEventListener("click", () => {
    if (confirm("Punkte für diesen Zwergenweg wirklich zurücksetzen?")) {
      state.scores[weg.id] = { foundStations: [] };
      saveJSON(STORAGE_KEYS.scores, state.scores);
      renderApp();
    }
  });
}

function toggleStation(wegId, idx, btnEl, storyEl) {
  if (!state.scores[wegId]) state.scores[wegId] = { foundStations: [] };
  const arr = state.scores[wegId].foundStations;
  const pos = arr.indexOf(idx);
  if (pos === -1) {
    arr.push(idx);
    btnEl.classList.add("found", "just-found");
    if (storyEl) storyEl.classList.add("revealed");
    toast("Zwerg gefunden! +10 Punkte 🎉");
    setTimeout(() => btnEl.classList.remove("just-found"), 400);
  } else {
    arr.splice(pos, 1);
    btnEl.classList.remove("found");
    if (storyEl) storyEl.classList.remove("revealed");
  }
  saveJSON(STORAGE_KEYS.scores, state.scores);

  const points = arr.length * 10;
  const badge = document.querySelector(".score-badge .points");
  if (badge) badge.textContent = points + " P";
  const label = btnEl.querySelector("span.muted");
  if (pos === -1) { if (label) label.remove(); }

  // Finale prüfen
  const weg = activeWeg();
  const wasComplete = document.querySelector(".finale-card.unlocked");
  const nowComplete = arr.length === weg.stationen.length;
  if (nowComplete && !wasComplete) {
    toast("Alle Zwerge gefunden! 🎉 Mugi erzählt das Ende…");
    renderApp();
    setTimeout(() => {
      const fc = document.getElementById("finale-card");
      if (fc) fc.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  } else if (!nowComplete && wasComplete) {
    renderApp();
  }
}

/* ---------- 8.4b MUGIS GSCHICHT ---------- */
function renderStory(main) {
  main.appendChild(el(`
    <div class="card mugi-card open">
      <div class="mugi-row">
        <div class="mugi-figure">🧝</div>
        <div class="mugi-bubble"><b>${STORY.intro.titel}</b></div>
      </div>
      <div class="mugi-full">
        <img class="story-img" src="img/mugi-intro.webp" alt="Mugi schaut hinter einem Baumstrunk hervor" loading="lazy">
        ${STORY.intro.absaetze.map(p => `<p>${p}</p>`).join("")}
      </div>
    </div>
  `));

  main.appendChild(el(`<h2 class="section-title">📚 Gut zu wissen</h2>`));

  STORY.kapitel.forEach(k => {
    const card = el(`
      <div class="card accordion" data-id="${k.id}">
        <div class="accordion-head">
          <h2>${k.emoji} ${k.titel}</h2>
          <span class="accordion-arrow">▾</span>
        </div>
        <div class="accordion-chips">
          ${(k.chips || []).map(c => `<span class="tip-chip">${c.i} ${c.t}</span>`).join("")}
        </div>
        <div class="accordion-body">
          ${k.bild ? `<img class="story-img" src="${k.bild}" alt="${k.bildAlt || ""}" loading="lazy">` : ""}
          ${(k.absaetze || []).map(p => `<p>${p}</p>`).join("")}
        </div>
      </div>
    `);
    card.querySelector(".accordion-head").addEventListener("click", () => {
      card.classList.toggle("open");
    });
    main.appendChild(card);
  });

  // Finale-Status über alle Wege
  const weg = activeWeg();
  const wegScore = state.scores[weg.id] || { foundStations: [] };
  const allFound = wegScore.foundStations.length === weg.stationen.length;
  main.appendChild(el(`<h2 class="section-title">🏁 Das Ende der Geschichte</h2>`));
  main.appendChild(el(`
    <div class="card finale-card ${allFound ? "unlocked" : "locked"}">
      ${allFound ? `
        <h2>🎉 ${STORY.finale.titel}</h2>
        <img class="story-img" src="${STORY.finale.bild}" alt="${STORY.finale.bildAlt}" loading="lazy">
        ${STORY.finale.absaetze.map(p => `<p>${p}</p>`).join("")}
      ` : `
        <div class="empty-state">
          <span class="emoji">🔒</span>
          Findet unterwegs alle ${weg.stationen.length} Zwerge im Kinder-Modus — dann erzählt Mugi hier, wie es ausgeht.
        </div>
      `}
    </div>
  `));
}

/* ---------- 8.5 FAMILIENKALENDER ---------- */
function renderKalender(main) {
  main.appendChild(el(`<h2 class="section-title">🗓️ Familienkalender</h2>`));

  const destOptions = Object.values(DESTINATIONS).map(d => `<option value="${d.name}">${d.name}</option>`).join("");
  const form = el(`
    <div class="card">
      <h2>➕ Neuer Ausflug</h2>
      <div class="field">
        <label>Ziel</label>
        <select id="kal-ziel">
          ${destOptions}
          <option value="__custom">Anderes Ziel…</option>
        </select>
      </div>
      <div class="field" id="kal-ziel-custom-wrap" style="display:none;">
        <label>Ziel (frei)</label>
        <input type="text" id="kal-ziel-custom" placeholder="z.B. Technorama Winterthur">
      </div>
      <div class="field">
        <label>Datum</label>
        <input type="date" id="kal-datum">
      </div>
      <div class="field">
        <label>Notizen</label>
        <textarea id="kal-notizen" placeholder="z.B. Picknick nicht vergessen"></textarea>
      </div>
      <button class="btn btn-primary btn-block" id="kal-add">Ausflug speichern</button>
    </div>
  `);
  main.appendChild(form);

  form.querySelector("#kal-ziel").addEventListener("change", (e) => {
    form.querySelector("#kal-ziel-custom-wrap").style.display = e.target.value === "__custom" ? "block" : "none";
  });
  form.querySelector("#kal-add").addEventListener("click", () => {
    let ziel = form.querySelector("#kal-ziel").value;
    if (ziel === "__custom") ziel = form.querySelector("#kal-ziel-custom").value.trim();
    const datum = form.querySelector("#kal-datum").value;
    const notizen = form.querySelector("#kal-notizen").value.trim();
    if (!ziel || !datum) { toast("Bitte Ziel und Datum angeben"); return; }
    state.kalender.push({ id: Date.now(), ziel, datum, notizen });
    state.kalender.sort((a, b) => new Date(a.datum) - new Date(b.datum));
    saveJSON(STORAGE_KEYS.kalender, state.kalender);
    toast("Ausflug gespeichert 🎉");
    renderApp();
  });

  main.appendChild(el(`<h2 class="section-title">📋 Geplante & vergangene Ausflüge</h2>`));
  if (state.kalender.length === 0) {
    main.appendChild(el(`<div class="empty-state"><span class="emoji">🗺️</span>Noch keine Ausflüge geplant.</div>`));
    return;
  }
  const list = el(`<div></div>`);
  main.appendChild(list);
  state.kalender.forEach(item => {
    const past = isPast(item.datum);
    const row = el(`
      <div class="list-item ${past ? "past" : ""}">
        <div>
          <div class="title">${item.ziel}</div>
          <div class="meta">${fmtDate(item.datum)}${item.notizen ? " · " + item.notizen : ""}</div>
        </div>
        <button class="delete-btn" data-id="${item.id}">🗑️</button>
      </div>
    `);
    row.querySelector(".delete-btn").addEventListener("click", () => {
      state.kalender = state.kalender.filter(x => x.id !== item.id);
      saveJSON(STORAGE_KEYS.kalender, state.kalender);
      renderApp();
    });
    list.appendChild(row);
  });
}

/* ---------- 8.6 FOTO-TAGEBUCH ---------- */
function renderTagebuch(main) {
  main.appendChild(el(`<h2 class="section-title">📖 Foto-Tagebuch</h2>`));

  let currentRating = 5;
  const form = el(`
    <div class="card">
      <h2>➕ Neuer Eintrag</h2>
      <div class="field">
        <label>Datum</label>
        <input type="date" id="tb-datum">
      </div>
      <div class="field">
        <label>Ziel</label>
        <input type="text" id="tb-ziel" placeholder="z.B. Mägisalp – Bidmi">
      </div>
      <div class="field">
        <label>Schönster Moment</label>
        <textarea id="tb-text" placeholder="Was hat euch heute am meisten gefreut?"></textarea>
      </div>
      <div class="field">
        <label>Bewertung</label>
        <div class="stars" id="tb-stars"></div>
      </div>
      <button class="btn btn-primary btn-block" id="tb-add">Eintrag speichern</button>
    </div>
  `);
  main.appendChild(form);

  const starsWrap = form.querySelector("#tb-stars");
  function drawStars() {
    starsWrap.innerHTML = "";
    for (let i = 1; i <= 5; i++) {
      const s = el(`<span class="star ${i <= currentRating ? "filled" : ""}">★</span>`);
      s.addEventListener("click", () => { currentRating = i; drawStars(); });
      starsWrap.appendChild(s);
    }
  }
  drawStars();

  form.querySelector("#tb-add").addEventListener("click", () => {
    const datum = form.querySelector("#tb-datum").value;
    const ziel = form.querySelector("#tb-ziel").value.trim();
    const text = form.querySelector("#tb-text").value.trim();
    if (!datum || !ziel) { toast("Bitte Datum und Ziel angeben"); return; }
    state.tagebuch.unshift({ id: Date.now(), datum, ziel, text, rating: currentRating });
    saveJSON(STORAGE_KEYS.tagebuch, state.tagebuch);
    toast("Erinnerung gespeichert 📖");
    renderApp();
  });

  main.appendChild(el(`<h2 class="section-title">📚 Erinnerungen</h2>`));
  if (state.tagebuch.length === 0) {
    main.appendChild(el(`<div class="empty-state"><span class="emoji">📷</span>Noch keine Erinnerungen gespeichert.</div>`));
    return;
  }
  const list = el(`<div></div>`);
  main.appendChild(list);
  state.tagebuch.forEach(entry => {
    const row = el(`
      <div class="card">
        <div class="flex-between">
          <div class="title">${entry.ziel}</div>
          <button class="delete-btn" data-id="${entry.id}">🗑️</button>
        </div>
        <div class="meta muted">${fmtDate(entry.datum)} · ${"★".repeat(entry.rating)}${"☆".repeat(5 - entry.rating)}</div>
        ${entry.text ? `<p class="mt-8">${entry.text}</p>` : ""}
      </div>
    `);
    row.querySelector(".delete-btn").addEventListener("click", () => {
      state.tagebuch = state.tagebuch.filter(x => x.id !== entry.id);
      saveJSON(STORAGE_KEYS.tagebuch, state.tagebuch);
      renderApp();
    });
    list.appendChild(row);
  });
}

/* ---------- 8.7 PACKLISTE ---------- */
function renderPackliste(main) {
  main.appendChild(el(`<h2 class="section-title">🎒 Packliste</h2>`));
  const done = state.packliste.filter(i => i.checked).length;
  const pct = Math.round((done / state.packliste.length) * 100);

  const progressCard = el(`
    <div class="card card-sand">
      <div class="flex-between">
        <b>${done} / ${state.packliste.length} gepackt</b>
        <span>${pct}%</span>
      </div>
      <div class="progress-bar"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
    </div>
  `);
  main.appendChild(progressCard);

  const list = el(`<div></div>`);
  main.appendChild(list);
  state.packliste.forEach(item => {
    const row = el(`
      <div class="check-item ${item.checked ? "checked" : ""}" data-id="${item.id}">
        <input type="checkbox" ${item.checked ? "checked" : ""}>
        <span class="check-label">${item.emoji} ${item.label}</span>
      </div>
    `);
    row.addEventListener("click", (e) => {
      item.checked = !item.checked;
      saveJSON(STORAGE_KEYS.packliste, state.packliste);
      renderApp();
    });
    list.appendChild(row);
  });

  main.appendChild(el(`<button class="btn btn-ghost btn-block mt-14" id="reset-pack">↺ Packliste zurücksetzen</button>`));
  document.getElementById("reset-pack").addEventListener("click", () => {
    state.packliste.forEach(i => i.checked = false);
    saveJSON(STORAGE_KEYS.packliste, state.packliste);
    renderApp();
  });
}

/* -----------------------------------------------------------
   9. TABBAR SETUP
   ----------------------------------------------------------- */
const TABS = [
  { id: "dashboard", label: "Start", icon: "🏠" },
  { id: "tagesplan", label: "Tagesplan", icon: "🗓️" },
  { id: "zwergenweg", label: "Weg", icon: "🚏" },
  { id: "story", label: "Gschicht", icon: "🧝" },
  { id: "kids", label: "Kinder", icon: "⭐" },
  { id: "kalender", label: "Kalender", icon: "📅" },
  { id: "tagebuch", label: "Tagebuch", icon: "📖" },
  { id: "packliste", label: "Packliste", icon: "🎒" }
];

function buildTabbar() {
  const nav = document.getElementById("tabbar");
  nav.innerHTML = "";
  TABS.forEach(t => {
    const btn = el(`
      <button class="tab-btn" data-tab="${t.id}">
        <span class="tab-icon">${t.icon}</span>
        <span>${t.label}</span>
      </button>
    `);
    btn.addEventListener("click", () => {
      state.tab = t.id;
      renderApp();
    });
    nav.appendChild(btn);
  });
}

/* -----------------------------------------------------------
   10. OFFLINE DETECTION
   ----------------------------------------------------------- */
function updateOnlineStatus() {
  const banner = document.getElementById("offline-banner");
  if (!navigator.onLine) {
    banner.textContent = "📡 Du bist offline — gespeicherte Inhalte sind weiterhin verfügbar.";
    banner.classList.add("show");
  } else {
    banner.classList.remove("show");
  }
}

/* -----------------------------------------------------------
   11. SERVICE WORKER REGISTRATION
   ----------------------------------------------------------- */
/* -----------------------------------------------------------
   10b. APP INSTALLIEREN (Android/Chrome + iOS-Hinweis)
   ----------------------------------------------------------- */
let deferredInstallPrompt = null;

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches ||
         window.navigator.standalone === true;
}

function setupInstall() {
  const banner = document.getElementById("install-banner");
  if (!banner) return;

  // Chrome/Android: echtes Install-Prompt abfangen
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (!isStandalone() && !localStorage.getItem("muggestutz_install_dismissed")) {
      banner.innerHTML = `
        <span>📲 App auf dem Handy installieren?</span>
        <span>
          <button class="btn btn-sand btn-sm" id="install-yes">Installieren</button>
          <button class="btn btn-ghost btn-sm" id="install-no">Später</button>
        </span>
      `;
      banner.classList.add("show");
      document.getElementById("install-yes").addEventListener("click", async () => {
        banner.classList.remove("show");
        deferredInstallPrompt.prompt();
        const { outcome } = await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        if (outcome === "accepted") toast("App wird installiert 🎉");
      });
      document.getElementById("install-no").addEventListener("click", () => {
        banner.classList.remove("show");
        localStorage.setItem("muggestutz_install_dismissed", "1");
      });
    }
  });

  window.addEventListener("appinstalled", () => {
    banner.classList.remove("show");
    deferredInstallPrompt = null;
    toast("Muggestutz ist jetzt installiert 🧝");
  });

  // iOS kennt kein beforeinstallprompt -> Anleitung zeigen
  if (isIOS() && !isStandalone() && !localStorage.getItem("muggestutz_install_dismissed")) {
    banner.innerHTML = `
      <span>📲 Teilen-Symbol → «Zum Home-Bildschirm»</span>
      <button class="btn btn-ghost btn-sm" id="install-no">OK</button>
    `;
    banner.classList.add("show");
    document.getElementById("install-no").addEventListener("click", () => {
      banner.classList.remove("show");
      localStorage.setItem("muggestutz_install_dismissed", "1");
    });
  }
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js").catch(err => {
        console.warn("Service Worker Registrierung fehlgeschlagen:", err);
      });
    });
  }
}

/* -----------------------------------------------------------
   12. INIT
   ----------------------------------------------------------- */
function init() {
  buildTabbar();
  renderApp();
  fetchWeather();
  updateOnlineStatus();
  setupInstall();
  window.addEventListener("online", updateOnlineStatus);
  window.addEventListener("offline", updateOnlineStatus);
  registerServiceWorker();
}

document.addEventListener("DOMContentLoaded", init);

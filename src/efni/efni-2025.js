// Efni ársskýrslu Keilis 2025 — sótt af 2025.keilir.is.
// Fyrir 2026: afritið þessa skrá sem efni-2026.js, skiptið út efni og stillið „efni“ í sniðmátinu.
// Blokkagerðir (t): inngangur, p, h2, h3, listi, tolur, tilvitnun, mynd, myndir, myndband, tafla, sulur,
// pdf, folk, nofn, nefndir, grof, undirsidur, tenglar, undirskrift. **feitletrun** virkar í p og listi.
import ithrottastarf2026 from "./ithrottastarf-2026.js";
import fjarmal2026 from "./fjarmal-2026.js";
import veitingasala2026 from "./veitingasala-2026.js";
import vidhorfskonnun2026 from "./vidhorfskonnun-2026.js";
import eldri2026 from "./eldri-2026.js";
import kvennastarf2026 from "./kvennastarf-2026.js";
import motahald2026 from "./motahald-2026.js";
import felagsstarf2026 from "./felagsstarf-2026.js";
import avarp2026 from "./avarp-2026.js";
import samfelagsmidlar2026 from "./samfelagsmidlar-2026.js";
import leikhradi2026 from "./leikhradi-2026.js";
import folkid2026 from "./folkid-2026.js";
import vallarstjori2026 from "./vallarstjori-2026.js";

const U = "https://2025.keilir.is/wp-content/uploads/";
const K = "https://www.keilir.is/wp-content/uploads/";
const S = "/skjol/"; // PDF-skjöl í public/skjol/ (stærð reiknuð sjálfkrafa við build)

export default {
  ar: "2025",
  heiti: "Ársskýrsla 2025",
  adalfundur: "Aðalfundur 9. desember 2025",
  kynningPdf: S + "Keilir-Kynning-Adalfundur-09Des2025.pdf",
  kaflar: [
    { id: "stjorn", heiti: "Skýrsla stjórnar" },
    { id: "ithrottir", heiti: "Íþróttastarf" },
    { id: "felagsstarf", heiti: "Félagsstarf" },
    { id: "fjarmal", heiti: "Ársreikningur" }
  ],

  forsida: {
    fyrirsogn: "Ár|Íslands",
    fyrirsognSkaletrun: "mótsins",
    inngangur: "Eitt metnaðarfyllsta ár í sögu klúbbsins: Íslandsmótið á Hvaleyrarvelli, sjö Íslandsmeistaratitlar og nærri 300 nýir félagar.",
    mynd: "myndir/w/2024/04/DJI_0173.jpg", myndAlt: "Loftmynd af braut í hrauninu á Hvaleyrarvelli; kylfingar á grænni brautinni varpa löngum skuggum í kvöldsól.",
    myndatexti: "Hvaleyrarvöllur úr lofti. Völlurinn var opinn í 165 daga, frá 10. maí til 21. október.",
    lykiltolur: [
      { tala: "569,3", texti: "mkr. í tekjur", breyting: "+21% milli ára" },
      { tala: "25,9", texti: "mkr. hagnaður ársins", breyting: "+149% milli ára" },
      { tala: "51.195", texti: "leiknir hringir", breyting: "á báðum völlum" },
      { tala: "2.192", texti: "félagar í árslok", breyting: "+294 á árinu" },
      { tala: "7", texti: "Íslandsmeistaratitlar", breyting: "flestir allra klúbba" }
    ],
    greinar: [
      { kicker: "Íþróttastarf", titill: "Íslandsmótið í golfi", texti: "Einn af hápunktum á síðasta ári var að sjálfsögðu Íslandsmótið í golfi, sem haldið var á Hvaleyrarvelli dagana 7–11 ágúst. Það var mikil eftirvænting í íslensku golfsamfélagi eftir mótinu en síðast var Íslandsmótið í golfi haldið 2017 á Hvaleyrarvelli.", mynd: "myndir/w/2024/04/13-hola-kvoldsol-1.jpg", alt: "Hvaleyrarvöllur í kvöldsól, séð eftir braut með glompum; hraun til vinstri og hafið í baksýn." },
      { kicker: "Íþróttastarf", titill: "Keilir með flesta Íslandsmeistaratitla", texti: "Kylfingar Golfklúbbsins Keilis unnu sjö Íslandsmeistaratitla árið 2025 en klúbburinn var með fleiri Íslandsmeistaratitla en nokkur annar klúbbur í flokkum 15 ára og eldri. Þrír af þessum titlum voru í barna og unglingastarfinu, tveir í flokkum 50+ og tveir í meistaraflokkum.", mynd: "myndir/w/2024/04/17_flotin.jpeg", alt: "Flöt á sjávarbakkanum á Hvaleyrarvelli með tveimur glompum; sjórinn glitrar í baksýn.", slug: "ithrottastarf" },
      { kicker: "Vellirnir", titill: "Annasamt ár hjá vallarstarfsmönnum", texti: "Það er óhætt að segja að golfárið 2025 verði lengi í minni haft. Árið einkenndist af samheldni starfsfólks og frábærum árangri á öllum sviðum.", mynd: "myndir/w/2024/04/2_holan_flot.jpg", alt: "Loftmynd af hringlaga flöt umkringdri mosavöxnu hrauni og göngustígum á Hvaleyrarvelli.", slug: "vallarstjori" }
    ],
    // Tímalína golfársins á forsíðu (dags, titill, texti, valkvætt: tala + taliTexti, mynd + alt, slug).
    timalina: [
      { dags: "4. maí", titill: "Hreinsunardagurinn", texti: "Félagsmenn tóku til hendinni á vellinum viku fyrir opnun.", slug: "vallarstjori" },
      { dags: "10. maí", titill: "Hvaleyrarvöllur opnar", texti: "Maí bauð upp á hitatölur sem aldrei hafa sést áður á þessum árstíma og grasið spratt hratt.", slug: "vallarstjori" },
      { dags: "14. júní", titill: "Önnur flötin opnuð á ný", texti: "Eftir sjógusu í apríl var leikið á vetrarflöt fram í júní – aukamánuðurinn skilaði flötinni í toppstandi.", slug: "vallarstjori" },
      { dags: "Júlí", titill: "Meistaramótið", texti: "Stærsta mót sumarsins og stærsta vika vallarstarfsfólks, sem mætti kl. 4 alla morgna.", tala: "365", taliTexti: "keppendur", slug: "meistaramot" },
      { dags: "7.–11. ágúst", titill: "Íslandsmótið í golfi", texti: "Hvaleyrarvöllur skartaði sínu fegursta í 14 klukkustunda beinni sjónvarpsútsendingu.", tala: "38.000+", taliTexti: "áhorfendur", mynd: "myndir/w/2024/04/13-hola-kvoldsol-1.jpg", alt: "Hvaleyrarvöllur í kvöldsól, séð eftir braut með glompum; hraun til vinstri og hafið í baksýn." },
      { dags: "15. ágúst", titill: "Sumarstarfsfólkið kveður", texti: "Flestir sumarstarfsmenn héldu aftur í skóla eftir eitt annasamasta sumar síðustu ára.", tala: "19", taliTexti: "starfsmenn á vellinum í sumar", mynd: "myndir/u/2025/12/vallarstaff-600x450.jpg", alt: "Vallarstarfsfólk Keilis 2025 saman á grasbrekku, hundur fremst og risaskjár Íslandsmótsins í baksýn.", slug: "vallarstjori" },
      { dags: "21. október", titill: "Hvaleyrarvöllur lokar", texti: "Völlurinn var opinn í 165 daga – veruleg aukning í leiknum hringjum frá fyrri árum.", tala: "35.575", taliTexti: "hringir á Hvaleyrarvelli", slug: "hringir" },
      { dags: "9. desember", titill: "Aðalfundur", texti: "Stjórnin kynnti starfsárið og ársreikninginn fyrir félagsmönnum.", slug: "avarp" }
    ],
    studningsadilar: ["Aðallagnir", "ALTIS", "ARMAR", "B og L", "Bílaleiga Akureyrar", "COWI", "ERGO", "Fasteignasalan Ás", "Fjarðarkaup", "Fura", "Góa", "Gulli Bakari", "Hafnarfjarðarbær", "Héðinn vélsmiðja", "Hlaðbær Colas", "Hópbílar", "Hótel Örk", "Hraunhamar", "HS Orka", "Icelandair", "Icewear", "ISCO", "Íslandsbanki", "Jónar Transport", "KFC", "Klettur", "Landsbankinn", "Merking", "Myndform", "Nespresso", "NIKE", "NTC", "Olís", "Peroni", "Rio Tinto Alcan á Íslandi", "RJC", "Securitas", "Sjóvá", "Sólar", "Sport Company", "Steypustöðin", "VERSUS", "Þelamörk", "Ölgerðin Egill Skallagrímsson", "66° norður"]
  },

  sidur: [
    // ───────── SKÝRSLA STJÓRNAR ─────────
    // Ávarp formanns (2026, sjá avarp-2026.js)
    avarp2026,
    // Fólkið (2026, sjá folkid-2026.js)
    folkid2026,
    {
      slug: "hringir", kafli: "stjorn", heiti: "Leiknir hringir",
      fyrirsogn: "Leiknir hringir", kicker: "Skýrsla stjórnar",
      heimild: "https://2025.keilir.is/skyrsla-stjornar-leiknir-hringir/",
      blokkir: [
        { t: "inngangur", texti: "Golfárið 2025 fer sannarlega í sögubækurnar sem eitt af þeim allra viðburðarríkustu hjá klúbbnum. Sumarið var óvenju gott, veðrið hagstætt og aðstæður á vellinum almennt til fyrirmyndar. Kylfingar nýttu frábæra tíð til fulls og það sást skýrt á fjölda leikinna hringja." },
        { t: "tolur", atridi: [{ tala: "35.575", texti: "hringir á Hvaleyrarvelli" }, { tala: "15.620", texti: "hringir á Sveinskotsvelli (12.279 árið áður)" }, { tala: "165", texti: "dagar opið, 10. maí – 21. október" }] },
        { t: "p", texti: "Hvaleyrarvöllur opnaði 10. maí og lokaði 21. október, sem gerir tímabilið alls 165 daga. Á þessu tímabili voru leiknir 35.575 hringir, sem er veruleg aukning frá fyrri árum og endurspeglar þann mikla kraft sem ríkir í golfstarfi félagsins." },
        { t: "p", texti: "Aðsóknin á Sveinskotsvöll heldur áfram að aukast. Þar voru leiknir 15.620 hringir, sem er aukning frá 12.279 hringjum árið áður. Kylfingar nýttu völlinn jafnt til æfinga sem og til skemmtilegra styttri golfhringa og skapaðist þar lífleg stemming allt sumarið." },
        { t: "h2", texti: "Hvernig er skiptingin?" },
        { t: "p", texti: "Hér fyrir neðan er hægt að sjá annars vegar hvernig leiknir hringir skiptast á milli karla og kvenna og hinsvegar félagsmanna Keilis og annarra. Einnig er hægt að sjá skiptingu á milli vallanna okkar, Sveinskotsvallar og Hvaleyrarvallar. Að lokum má sjá hvernig rástímabókanir skiptast á milli bókaðra tíma, móta og lokana." },
        { t: "grof", atridi: [
          { heiti: "Kynin", src: "myndir/u/2025/12/karlarkonur.png", alt: "Kökurit: karlar léku 65% hringja og konur 35%." }, { heiti: "Félagsmenn", src: "myndir/u/2025/12/felagsmenn.png", alt: "Kökurit: félagsmenn léku 91% hringja og gestir 9%." }, { heiti: "Vellir", src: "myndir/u/2025/12/vellir.png", alt: "Kökurit: 69% hringja voru leiknir á Hvaleyrarvelli og 31% á Sveinskotsvelli." }, { heiti: "Rástímabókanir", src: "myndir/u/2025/12/rastimabokanir.png", alt: "Kökurit yfir ráðstöfun rástíma: almennar rástímabókanir 72%, mót 12% og lokanir 16%." }, { heiti: "Meðalfjöldi hringja", src: "myndir/u/2024/12/medalfjoldihringja_aldur_kyn_24.png", alt: "Línurit yfir meðalfjölda leikinna hringja eftir aldri og kyni. Undir fertugu leika karlar mun fleiri hringi en konur; frá 45 ára aldri eru kynin svipuð, um 16–21 hringur á ári. Flestir hringir eru hjá körlum 80–84 ára, um 24." }, { heiti: "Fjöldi í mótum", src: "myndir/u/2025/12/motahald.png", alt: "Súlurit yfir fjölda keppenda í mótum sumarsins. Meistaramótið var stærst með 365 keppendur, þá Opna Nike með 204 og Opna Fótbolti.net með 168; fæstir voru í Fjarðarbikarnum, 39." }, { heiti: "Nýting yfir daginn", src: "myndir/u/2025/12/nyting.png", alt: "Súlurit yfir nýtingu rástíma yfir daginn. Nýtingin er 51% kl. 6:30, nær hámarki, 88,6%, um kl. 9 og helst yfir 80% fram undir kl. 17, en fellur síðan niður í 12% kl. 21:30." }] },
        { t: "sulur", titill: "Leiknir hringir eftir völlum", eining: "hringir", hlutfallAf: "hringjum 2025", atridi: [{ heiti: "Hvaleyrarvöllur 2025", gildi: "35.575", pct: 100 }, { heiti: "Sveinskotsvöllur 2025", gildi: "15.620", pct: 44 }, { heiti: "Sveinskotsvöllur 2024", gildi: "12.279", pct: 34.5, daufur: true }] }
      ]
    },
    // Samfélagsmiðlar (2026, sjá samfelagsmidlar-2026.js)
    samfelagsmidlar2026,
    // Veitingasala (2026, sjá veitingasala-2026.js)
    veitingasala2026,
    // Leikhraði (2026, sjá leikhradi-2026.js)
    leikhradi2026,
    // Viðhorfskönnun (2026, sjá vidhorfskonnun-2026.js)
    vidhorfskonnun2026,
    // Skýrsla vallarstjóra (2026, sjá vallarstjori-2026.js)
    vallarstjori2026,

    // ───────── ÍÞRÓTTASTARF (2026, sjá ithrottastarf-2026.js) ─────────
    ...ithrottastarf2026,

    // ───────── FÉLAGSSTARF ─────────
    // Félagsstarf Keilis (2026, sjá felagsstarf-2026.js)
    felagsstarf2026,
    // Mótahald og skemmtanir (2026, sjá motahald-2026.js)
    motahald2026,
    // 65+ starfið (2026, sjá eldri-2026.js)
    eldri2026,
    // Kvennastarfið (2026, sjá kvennastarf-2026.js)
    kvennastarf2026,

    // ───────── ÁRSREIKNINGUR (2026, sjá fjarmal-2026.js) ─────────
    ...fjarmal2026
  ]
};

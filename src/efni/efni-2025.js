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
import hringir2026 from "./hringir-2026.js";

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
    {
      slug: "folkid", kafli: "stjorn", heiti: "Fólkið",
      fyrirsogn: "Fólkið á Hvaleyri", kicker: "Skýrsla stjórnar",
      heimild: "https://2025.keilir.is/skyrsla-stjornar-folkid/",
      blokkir: [
        { t: "inngangur", texti: "Á aðalfundi Keilis sem haldinn var í Golfskála Keilis þriðjudaginn 3. desember 2024 var Guðmundur Örn Óskarsson kosinn formaður til eins árs. Kosið var til stjórnar um 3 sæti til tveggja ára og voru Bjarni Þór Gunnlaugsson, Sveinn Sigurbergsson og Guðríður Hjördís Baldursdóttir kjörin. Fyrir í stjórn voru Tinna Jóhannsdóttir, Ólafur Ingi Tómasson og Már Sveinbjörnsson." },
        { t: "folk", titill: "Stjórn Keilis á starfsárinu", atridi: [
          { nafn: "Guðmundur Örn Óskarsson", hlutverk: "Formaður" }, { nafn: "Guðríður Hjördís Baldursdóttir", hlutverk: "Varaformaður" }, { nafn: "Már Sveinbjörnsson", hlutverk: "Ritari" }, { nafn: "Bjarni Þór Gunnlaugsson", hlutverk: "Gjaldkeri" }, { nafn: "Tinna Jóhannsdóttir", hlutverk: "Meðstjórnandi" }, { nafn: "Ólafur Ingi Tómasson", hlutverk: "Meðstjórnandi" }, { nafn: "Sveinn Sigurbergsson", hlutverk: "Meðstjórnandi" }] },
        { t: "folk", titill: "Skoðunarmenn ársreiknings", atridi: [{ nafn: "Jón Hákon Hjaltalín", hlutverk: "Skoðunarmaður" }, { nafn: "Sigurður Tryggvi Sigurðsson", hlutverk: "Skoðunarmaður" }] },
        { t: "tolur", atridi: [{ tala: "12", texti: "formlegir stjórnarfundir" }, { tala: "1.898", texti: "félagar í upphafi árs" }, { tala: "2.192", texti: "félagar í lok árs" }, { tala: "774", texti: "skráðir á Sveinskotsvöll" }] },
        { t: "p", texti: "Í ár fjölgaði félögum um **294**, er sú fjölgun nánast alfarið á Sveinskotsvelli. Biðlisti er fyrir árið 2025." },
        { t: "folk", titill: "Heilsárstarfsmenn", atridi: [
          { nafn: "Ólafur Þór Ágústsson", hlutverk: "Framkvæmdastjóri" }, { nafn: "Hrefna Helgadóttir", hlutverk: "Veitingasala" }, { nafn: "Haukur Jónsson", hlutverk: "Yfirvallarstjóri" }, { nafn: "Rúnar Gunnarsson", hlutverk: "Aðstoðarvallarstjóri" }, { nafn: "Ingibergur Alex Rúnarsson", hlutverk: "Aðstoðarvallarstjóri" }, { nafn: "Chris Elrick", hlutverk: "Framkvæmdir" }, { nafn: "Davíð Kristján Hreiðarsson", hlutverk: "Innheimta / bókhald" }, { nafn: "Vikar Jónasson", hlutverk: "Þjónustustjóri" }, { nafn: "Birgir Björn Magnússon", hlutverk: "Íþróttastjóri" }, { nafn: "Axel Bóasson", hlutverk: "Afreksþjálfari" }, { nafn: "Sveinn Ingi Nilsen", hlutverk: "Verkstæði" }, { nafn: "Nökkvi Andrésson", hlutverk: "Hraunkot" }] },
        { t: "h2", texti: "Aðrir vallarstarfsmenn" },
        { t: "p", texti: "Guðbjartur Ísak hætti störfum í byrjun árs eftir að hafa helgað allan sinn starfsferil golfvellinum. Við þökkum honum kærlega fyrir frábært starf og ómetanlegt framlag í gegnum árin og óskum honum velfarnaðar í framtíðinni." },
        { t: "p", texti: "**Nýr vélvirki:** Sveinn Ingi Nilsen var ráðinn sem vélvirki. Sveinn hefur verið með smurolíu og glussa undir nöglunum í 40 ár og er afar reynslumikill á sviði vélaviðgerða." },
        { t: "p", texti: "Einnig endurheimtum við Christopher Elrick (Chris) aftur, en hann hefur síðustu ár unnið að uppbyggingu á nýju holunum í Brautarholti. Hann er virkilega fær gröfumaður sem mun nýtast okkur einstaklega vel í komandi framkvæmdum." },
        { t: "p", texti: "Auk fastamanna voru það svo þeir Bjarki Freyr Ragnarsson og Helgi Snær sem í vetur voru við uppbyggingu á nýrri starfsmannaaðstöðu. Alls voru **19 starfsmenn** á vellinum í sumar, þar af 14 með tímabundna ráðningu." },
        { t: "nofn", titill: "Starfsmenn með tímabundna ráðningu 2025", atridi: ["Arnór Egill Einarsson", "Bjarki Freyr Ragnarsson", "Hannes Ívar Ingólfsson", "Haraldur Breki Davíðsson", "Heiðar Bjarki Davíðsson", "Helgi Marinó Kristófersson", "Helgi Snær Björgvinsson", "Helgi Valur Ingólfsson", "Jón Örn Ingólfsson", "Kristján Ólafsson", "Magnús Ingi Halldórsson", "Markús Breki Steinsson", "Tristan Snær Daníelsson", "Þorsteinn Ómar Ágústsson"] },
        { t: "nofn", titill: "Eftirlitsmenn og ræsar", atridi: ["Erlingur Atli Atlason", "Birkir Óli Júlíusson", "Garðar Ingi Sindrason", "Brynjar Logi Bjarnþórsson", "Ágúst Húbertsson", "Hallgrímur Hallgrímsson", "Guðbjartur Þormóðsson"] },
        { t: "nofn", titill: "Starfsfólk í golfvöruverslun", atridi: ["Breki Víðisson", "Arna Diljá Guðmundsdóttir", "Birnir Hergilsson", "Karítas Ósk Tynes Jónsdóttir"] },
        { t: "folk", titill: "Annað", atridi: [{ nafn: "Ísak Traustason", hlutverk: "Samfélagsmiðlar" }, { nafn: "Sólar ehf.", hlutverk: "Þjónustusamningur · ræstingar" }] },
        { t: "h2", texti: "Nefndir (sbr. skilgreind svið)" },
        { t: "nefndir", atridi: [
          { heiti: "Íþróttanefnd (Forgjafarnefnd, Nýliðanefnd)", texti: "Birgir Björn Magnússon íþróttastjóri, Axel Bóasson afreksþjálfari, Ólafur Þór Ágústsson framkvæmdastjóri, Sveinn Sigurbergsson, Karolína Helga Símonardóttir og Tinna Jóhannsdóttir formaður." },
          { heiti: "Rekstrarnefnd (Kappleikjanefnd)", texti: "Guðmundur Óskarsson, Már Sveinbjörnsson, Bjarni Þór Gunnlaugsson og Ólafur Þór Ágústsson." },
          { heiti: "Mannvirkjanefnd (Vallarnefnd)", texti: "Ólafur Ingi Tómasson formaður, Sveinn Sigurbergsson, Ólafur Þór Ágústsson, Bjarni Þór Gunnlaugsson, Guðríður Hjördís Baldursdóttir, Haukur Jónsson, Ingibergur Elvarsson og Rúnar Geir Gunnarsson." },
          { heiti: "Markaðsnefnd (Skemmtinefnd)", texti: "Tinna Jóhannsdóttir formaður, Guðríður Hjördís Baldursdóttir, Vikar Jónasson og Ólafur Þór Ágústsson." },
          { heiti: "Öldunganefnd 65+", texti: "Már Sveinbjörnsson formaður, Lucinda Grímsdóttir, Björk Ingvarsdóttir, Erna Jónsdóttir, Gunnar Hjaltalín og Þórir Gíslason." },
          { heiti: "Kvennanefnd", texti: "Rósa Lyng Svavarsdóttir formaður, Kristín Geirsdóttir, Nína Edvardsdóttir, Rut Sigurvinsdóttir, Sigrún Einarsdóttir og Sigurlaug Jóhannsdóttir." },
          { heiti: "Foreldraráð", texti: "Ingibjörg Sveinsdóttir, Rannveig Aðalheiður Oddgeirsdóttir, Sandra Halldórsdóttir, Eydís Eyland, Gunnar Þór Sigurjónsson, Guðvarður Ólafsson, Karen Ósk Lárusdóttir, Karolína Helga Símonardóttir og Birgir Björn Magnússon íþróttastjóri." },
          { heiti: "Aganefnd", texti: "Hálfdan Þór Karlsson." },
          { heiti: "Orðunefnd", texti: "Ágúst Húbertsson." },
          { heiti: "Laganefnd", texti: "Karl Ó. Karlsson." }] }
      ]
    },
    // Leiknir hringir (2026, sjá hringir-2026.js)
    hringir2026,
    // Samfélagsmiðlar (2026, sjá samfelagsmidlar-2026.js)
    samfelagsmidlar2026,
    // Veitingasala (2026, sjá veitingasala-2026.js)
    veitingasala2026,
    {
      slug: "tagmarshal", kafli: "stjorn", heiti: "TagMarshal",
      fyrirsogn: "TagMarshal", kicker: "Skýrsla stjórnar · Leikhraði",
      heimild: "https://2025.keilir.is/tagmarshal/",
      blokkir: [
        { t: "inngangur", texti: "Á síðasta sumri var tekin upp tæknilausnin Tagmarshal til að fylgjast með leikhraða á golfvellinum okkar. Áætlanir okkar gerðu ráð fyrir að afhending tækjanna yrði fyrir sumarið en tafir á afhendingu gerðu það að verkum að á miðju sumri kom hluti af græjunum til landsins. Það var ekki svo fyrr en eftir lokun golfvallanna að restin var afhent." },
        { t: "p", texti: "Þetta hafði þau áhrif að það gekk illa að stilla kerfið af og láta það virka eins og best verður á kosið, einnig var þjálfun starfsfólks ábótavant. Þrátt fyrir þessa byrjunarerfiðleika verður að viðurkennast að mikil reynsla og lærdómur fékkst af þessum tíma sem mun nýtast okkur betur á næsta ári." },
        { t: "myndband", src: "/myndbond/tagmarshal.mp4", poster: "/myndbond/tagmarshal.webp", texti: "TagMarshal á Hvaleyrarvelli" },
        { t: "tolur", atridi: [{ tala: "4:30", texti: "hámarkstími á hring 2025" }, { tala: "4:15", texti: "markmið fyrir 2026" }] },
        { t: "p", texti: "Í grunnstillingunum þá var gefinn upp hámarkstími á golfhringinn hjá hverjum ráshóp, 4 klukkustundir og 30 mínútur, það er aftur á móti markmið okkar að stytta þennan tíma á næsta ári. Því með betur uppsettu kerfi þá mun það virka betur og verður auðveldara og réttara að grípa inn í þegar kerfið er ekki að gefa upp vitlausar tafir vegna vanstillinga á kerfinu. Það má því segja að þetta sumar hafi nýst í það að fínstilla kerfið til að fá rétta virkni á það." },
        { t: "p", texti: "Mikilvæg reynsla fékkst á árinu, við sjáum samt mun betur hvar og hvenær við erum að upplifa tafir á golfvellinum og vegna hvers. Í stuttu máli þá eru vandamálin bundin við komu gesta á völlinn okkar, og má bæta því við að þegar félagsmenn eru einungis að leika þá gengur golfið alla jafna mun betur og hraðar." },
        { t: "h3", texti: "Áherslan á næsta sumri" },
        { t: "listi", atridi: ["Þjálfun starfsfólks", "Stytting á hámarkstíma í 4:15", "Viðbragðsáætlun við hægum leik"] }
      ]
    },
    // Viðhorfskönnun (2026, sjá vidhorfskonnun-2026.js)
    vidhorfskonnun2026,
    {
      slug: "vallarstjori", kafli: "stjorn", heiti: "Skýrsla vallarstjóra",
      fyrirsogn: "Golfsumarið 2025", kicker: "Skýrsla vallarstjóra",
      portrett: "myndir/u/2025/12/haukur.jpg", portrettAlt: "Haukur Jónsson yfirvallarstjóri, brosandi í svartri starfsmannapeysu Keilis.", hofundur: "Haukur Jónsson, yfirvallarstjóri", lestur: "13 mín.",
      heimild: "https://2025.keilir.is/skyrsla-stjornar-golfvellirnir/",
      blokkir: [
        { t: "inngangur", texti: "Það er óhætt að segja að golfsumarið 2025 verði minnst sem eitt af stærri og annasömustu sumrum síðustu ára fyrir starfsmenn golfvallarins, þar sem Íslandsmótið var hápunktur fyrir okkur vallarstarfsmenn." },
        { t: "p", texti: "Opnun Hvaleyrarvallar var með breyttu sniði frá undanförnum árum. Hreinsunardagur var haldinn 4. maí, en opnunin sjálf fór ekki fram fyrr en 10. maí. Stóra verkefnið í ár var án efa að rífa niður kaffistofu starfsmanna í áhaldahúsinu. Það var ótrúlegt að sjá kraftinn hjá þeim sem mættu með kúbein og skrúfvélar; kaffistofan og allt rusl sem fylgdi henni hvarf á nokkrum klukkustundum. Ásamt því að vinna í áhaldahúsinu var týnt rusl á vellinum og í umhverfi hans og skáli þrifinn að innan sem utan. Það er ótrúlegt hvað mikið gerist á svona degi og við erum afar þakklát þeim sem mættu." },
        { t: "p", texti: "Vellirnir okkar komu heilt yfir nokkuð vel undan vetri, fyrir utan fyrstu þrjár brautirnar á Hvaleyrarvelli sem fengu ansi góða gusu af sjó og salti yfir sig í apríl, á tíma sem var frekar viðkvæmur fyrir grasið. Þetta varð til þess að við ákváðum að halda annarri flötinni lokaðri og spila á vetrarflöt til 14. júní. Þessi rúmlegi auka mánuður sem flötin fékk kom sér virkilega vel og við erum afar þakklát fyrir þolinmæðina sem kylfingar sýndu okkur." },
        { t: "tilvitnun", texti: "Sjaldan höfum við séð gras vaxa jafn hratt í maí á Íslandi." },
        { t: "p", texti: "Veðrið í maí var hreint ótrúlegt; við sáum hitatölur sem við höfum aldrei séð áður í maí. Þetta hjálpaði okkur mikið við að loka þeim sárum sem voru eftir veturinn. Einnig hjálpaði þessi hiti okkur við nýsáningu á 47 teignum og gönguleiðinni á 11. braut." },
        { t: "p", texti: "Eftir ótrúlegan maímánuð fór aðeins að halla undan fæti í veðrinu og hitatölur fóru að líkjast því sem við erum vön að sjá á Íslandi. Þrátt fyrir það var ágætis gróandi og flestar sáningar heppnuðust vel." },
        { t: "mynd", src: "myndir/u/2025/12/IMG-20251204-WA0014-600x450.jpg", alt: "Vallarstarfsmaður á flatarsláttuvél á Hvaleyrarvelli í morgunsól; sólin lágt á lofti yfir byggðinni.", texti: "" },
        { t: "p", texti: "Helstu verkefni júnímánaðar voru að sá og sanda flatirnar, auk þess sem við vorum dugleg að sanda brautirnar í Hrauninu. Söndun brauta í Hrauninu hefur verið verkefni síðustu þriggja ára og við höfum reynt að sanda þær tvisvar til þrisvar á ári. Það sýndi sig í sumar að þetta verkefni okkar er að skila mjög góðum árangri og verður þessu haldið áfram næstu ár." },
        { t: "p", texti: "Júlímánuður er uppáhaldstími vallarstarfsmanna ár hvert. Þetta er sá mánuður sem við erum virkilega farin að sjá árangur vinnunnar sem við leggjum inn í maí og júní. Sumarið í ár var engin undantekning. Það er kappsmál fyrir okkur að vera klárir með völlinn fyrir Meistaramót og tókst það ágætlega í ár. Þetta er vikan þar sem við mætum kl. 04:00 alla morgna, átta daga í röð, með bros á vör. Það er ótrúlegt hvað þessi vika þjappar saman starfsmennina; allir hafa sama markmið, að gera völlinn okkar sem flottastan yfir þessa viku." },
        { t: "mynd", src: "myndir/u/2025/12/WhatsApp-Image-2025-12-05-at-09.29.24_de6e31ce-600x450.jpg", alt: "Appelsínugul sláttuvél á braut Hvaleyrarvallar; fjallið Keilir og Reykjanesskagi í baksýn.", texti: "" },
        { t: "p", texti: "Eftir Meistaramótið tók við lokaundirbúningur fyrir Íslandsmótið. Það var í ansi mörg horn að líta og ég er afar þakklátur fyrir það góða starfsfólk sem vann á golfvellinum í sumar. Allir voru tilbúnir að vinna nótt sem dag til að gera þetta að flottasta Íslandsmóti fyrr og síðar." },
        { t: "p", texti: "Eitt af verkefnunum og í raun eina breytingin frá Meistaramóti var að safna karga/röffi. Eins og flestir kylfingar tóku eftir sást lítið í röffvélina okkar eftir Meistaramót og var það einfaldlega til þess að ramma völlinn okkar betur inn og koma í veg fyrir að bestu kylfingar gætu slegið út um allt. Þetta tókst vonum framar og við vorum afar ánægð með hvernig við náðum röffinu upp. Við vorum þó dálítið lengi að ná því aftur niður í eðlilega hæð, en það tókst á endanum án þess að skilja mikið gras eftir sig út um allan völl. Við stefnum að því næsta sumar að röffið okkar verði komið aftur í svipaða mynd og við erum vön að sjá hér á Keili." },
        { t: "p", texti: "Eftir Íslandsmótið tók við frekar rólegur tími hjá okkur. Flestir sumarstarfsmenn hættu í kringum 15. ágúst og fóru í skóla. Þá var ekkert annað í stöðunni hjá okkur fastráðnu starfsmönnum en að skella sér upp á sláttuvél og reyna að viðhalda vellinum út tímabilið. Það tókst með ágætum þrátt fyrir mikla umferð á vellinum." },
        { t: "myndir", atridi: [{ src: "myndir/u/2024/12/image00010-600x450.jpeg", alt: "Starfsmenn endurgera glompur: hrífa sand og leggja torf, með vinnutæki á brautinni." }, { src: "myndir/u/2025/12/WhatsApp-Image-2025-12-05-at-09.29.31_107d80ac-600x450.jpg", alt: "Tvær nýfrágengnar pottglompur á braut undir skýjuðum himni." }] },
        { t: "p", texti: "Í september og október hefur oft verið meira að gera í framkvæmdum. Þar sem árið í ár var frekar annasamt hjá okkur var alveg kærkomið að vera með framkvæmdir í lágmarki og byrja snemma að safna kröftum fyrir 2026 tímabilið. Við byrjuðum þó á nýju teigasetti á 9. braut á Sveinskotsvelli og nýrri akstursleið frá 16. braut uppá 17. teiga. Hvaleyrarvöllur lokaði formlega 21. október en Sveinskotsvöllur verður opinn eitthvað lengur út árið á meðan veður leyfir." },
        { t: "h2", texti: "Starfsmenn" },
        { t: "p", texti: "Guðbjartur Ísak Ásgeirsson hætti störfum í byrjun árs eftir að hafa helgað allan sinn starfsferil golfvellinum. Við þökkum honum kærlega fyrir frábært starf og ómetanlegt framlag í gegnum árin og óskum honum velfarnaðar í framtíðinni." },
        { t: "mynd", src: "myndir/u/2025/12/vallarstaff-600x450.jpg", alt: "Vallarstarfsfólk Keilis 2025 saman á grasbrekku, hundur fremst og risaskjár Íslandsmótsins í baksýn.", texti: "Vallarstarfsfólk Keilis 2025" },
        { t: "p", texti: "**Nýr vélvirki:** Sveinn Ingi Nilsen var ráðinn sem vélvirki. Sveinn hefur verið með smurolíu og glussa undir nöglunum í 40 ár og er afar reynslumikill á sviði vélaviðgerða." },
        { t: "p", texti: "Einnig endurheimtum við Christopher Elrick (Chris) aftur, en hann hefur síðustu ár unnið að uppbyggingu á nýju holunum í Brautarholti. Hann er virkilega fær gröfumaður sem mun nýtast okkur einstaklega vel í komandi framkvæmdum. Auk fastamanna voru það svo þeir Bjarki Freyr Ragnarsson og Helgi Snær Björgvinsson sem unnu með okkur í vetur við uppbyggingu á nýrri starfsmannaaðstöðu." },
        { t: "tolur", atridi: [{ tala: "19", texti: "starfsmenn á vellinum í sumar" }, { tala: "14", texti: "með tímabundna ráðningu" }, { tala: "5", texti: "fastráðnir" }] },
        { t: "nofn", titill: "Fastráðnir starfsmenn", atridi: ["Haukur Jónsson", "Rúnar Geir Gunnarsson", "Ingibergur Alex Elvarsson", "Sveinn Ingi Nilsen", "Christopher James Elrick"] },
        { t: "nofn", titill: "Starfsmenn með tímabundna ráðningu", atridi: ["Arnór Egill Einarsson", "Bjarki Freyr Ragnarsson", "Hannes Ívar Ingólfsson", "Haraldur Breki Davíðsson", "Heiðar Bjarki Davíðsson", "Helgi Marinó Kristófersson", "Helgi Snær Björgvinsson", "Helgi Valur Ingólfsson", "Jón Örn Ingólfsson", "Kristján Ólafsson", "Magnús Ingi Halldórsson", "Markús Breki Steinsson", "Tristan Snær Daníelsson", "Þorsteinn Ómar Ágústsson"] },
        { t: "h2", texti: "Útseld þjónusta" },
        { t: "p", texti: "Útseld þjónusta klúbbsins hefur verið svipuð síðustu ár. Helstu verkefni eru umsjón með knattspyrnuvöllum í Hafnarfirði. Einnig sjáum við um að sanda alla knattspyrnuvelli fyrir Íþrótta- og tómstundarsvið Reykjavíkur að vori og gata þá að hausti. Brýningarþjónustan okkar heldur áfram að blómstra og voru brýnd **300 sláttukefli** á síðasta ári fyrir aðra klúbba en Keili. Þetta verkefni heldur okkur vel við efnið yfir vetrartímann." },
        { t: "mynd", src: "myndir/u/2025/12/IMG-20251204-WA0011-600x450.jpg", alt: "Nýslegin, röndótt grasflöt knattspyrnuvallar í Hafnarfirði; knatthús í baksýn.", texti: "" },
        { t: "h2", texti: "Nýframkvæmdir" },
        { t: "p", texti: "Þrátt fyrir mjög annasamt ár var ekki slegið slöku við í framkvæmdum. Helstu framkvæmdir á Hvaleyrarvelli voru nýir teigar á 11. og 12. braut ásamt gönguleiðum. Við ákváðum að fara nýjar leiðir í gönguleiðunum og prófuðum að nota hybrid mottu sem grasið vex svo í gegnum. Þetta tókst vonum framar og verður þetta að öllum líkindum leiðin sem við munum fara í framtíðinni á vellinum. Þar sem veðrið hefur leikið við okkur í haust, fyrir utan smá snjó í október, fórum við í að laga akstursleiðina frá 16. braut og upp að 17. teigum. Þessi akstursleið reyndist kylfingum oft erfið í sumar þar sem mikill halli var á henni. Nú er búið að slétta hana og verður hún byggð upp eins og gönguleiðirnar á vellinum. Einnig var farið í ný teigasett á Sveinskoti eins og hefur komið fram hér að ofan." },
        { t: "myndir", atridi: [{ src: "myndir/u/2025/12/IMG-20251204-WA0050-600x450.jpg", alt: "Smágrafa við framkvæmdir á nýjum teig; vökvunarlagnir og verkfæri í opnum skurði og sjór í baksýn." }, { src: "myndir/u/2025/12/IMG-20251204-WA0054-600x450.jpg", alt: "Nærmynd af nýju grasi að spretta á nýjum teig; sjór og byggð í baksýn." }] },
        { t: "h2", texti: "Lokaorð" },
        { t: "p", texti: "Það er óhætt að segja að golfárið 2025 verði lengi í minni haft. Árið einkenndist af samheldni starfsfólks og frábærum árangri á öllum sviðum. Íslandsmótið var hápunktur sumarsins og sýndi vel þann kraft og metnað sem býr í starfsfólki vallarins. Þrátt fyrir áskoranir í veðri og mikla umferð á völlunum tókst okkur að halda þeim í toppstandi og framkvæma fjölmörg umbótaverkefni." },
        { t: "p", texti: "Ég vil sérstaklega þakka öllu starfsfólki, bæði þeim sem voru með okkur tímabundið og þeim sem eru fastir starfsmenn, fyrir ómetanlegt framlag og jákvætt viðhorf. Samvinna og dugnaður ykkar gerir okkur kleift að halda áfram að bæta völlinn og þjónustuna ár frá ári." },
        { t: "p", texti: "Við horfum björtum augum til framtíðar og stefnum að því að gera næsta ár enn betra, með áframhaldandi nýjungum og vandaðri umhirðu. Takk fyrir samstarfið á árinu sem er að líða og hlökkum til að takast á við ný verkefni saman á komandi ári." },
        { t: "undirskrift", nafn: "Haukur Jónsson", titill: "Yfirvallarstjóri Keilis, f.h. vallarstarfsmanna" }
      ]
    },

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

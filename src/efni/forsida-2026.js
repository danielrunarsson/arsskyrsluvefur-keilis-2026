// Forsíða 2026 – stiklað á stóru úr köflunum sem komnir eru (ávarp formanns, fjármál, íþróttastarf,
// leiknir hringir, félagsstarf, skýrsla vallarstjóra, viðhorfskönnun, leikhraði).
// Sér skrá svo forsíðan rekist ekki á aðrar breytingar í efnisskránni; hún er flutt inn í efni-2025.js
// (`forsida: forsida2026`). Sama líkan og áður – sjá README „Hvar efnið býr“.
// Rekstrartölur (hagnaður, tekjur) eru vísvitandi ekki á forsíðunni – þær eru í ársreikningnum.
// Tölur: iðkendur 246 og einkunn 4,3 úr avarp-2026.js; félagar 2.340 (2.192) úr
// avarp-2026.js; hringir úr hringir-2026.js (Hvaleyri 31.939 til 10. nóv., Sveinskot 17.435 til 25. nóv.).
// Stuðningsaðilar: listinn frá 2025 þar til listi fyrir 2026 berst.

const F = "myndir/fjarmal-2026/";
const I = "myndir/ithrottir-2026/";
const V = "myndir/vallarstjori-2026/";
const T = "myndir/forsida-2026/"; // myndir skornar til fyrir tímalínuna (breiðar, 2:1)

export default {
  efnisar: "2026",
  fyrirsogn: "Á réttri|",
  fyrirsognSkaletrun: "braut",
  inngangur: "Sex Íslandsmeistaratitlar, sigur á einu sterkasta unglingamóti heims og hæsta einkunn Hvaleyrarvallar frá upphafi. Og framkvæmdir við stækkun golfskálans eru hafnar.",
  mynd: F + "hvaleyrin-ur-lofti.jpg",
  myndAlt: "Hvaleyrin úr lofti: völlurinn á nesinu umkringdur sjó og byggð Hafnarfjarðar fyrir ofan.",
  myndatexti: "Hvaleyrarvöllur úr lofti. Völlurinn var opinn í 177 daga, frá 18. maí til 10. nóvember.",
  lykiltolur: [
    { tala: "6", texti: "Íslandsmeistaratitlar", breyting: "í einstaklingskeppni" },
    { tala: "31.939", texti: "hringir á Hvaleyrarvelli", breyting: "og 17.435 á Sveinskotsvelli" },
    { tala: "2.340", texti: "félagar í árslok", breyting: "+148 á árinu" },
    { tala: "246", texti: "iðkendur á æfingum", breyting: "+16 á árinu" },
    { tala: "4,3", texti: "einkunn Hvaleyrarvallar", breyting: "af 5, sú hæsta frá upphafi" },
  ],
  greinar: [
    { kicker: "Íþróttastarf", titill: "Fyrstur Íslendinga til að vinna Boys' Amateur", texti: "Óliver Elí Björnsson vann R&A Boys' Amateur Championship á Gailes Links á 37. holu, fyrstur Íslendinga í sögu mótsins sem hefur verið haldið frá 1921. Viku síðar lék hann fyrir lið meginlands Evrópu.", mynd: I + "oliver-eli-bikar.jpg", alt: "Óliver Elí Björnsson í rauðri pólóskyrtu krýpur á golfvelli við hlið stórs silfurbikars.", slug: "arangur" },
    { kicker: "Framkvæmdir", titill: "Golfskálinn stækkar", texti: "Fyrsta skóflustungan var tekin 30. september og stækkaður golfskáli á að vera tilbúinn vorið 2028. Verkið er unnið í samstarfi við Hafnarfjarðarbæ, sem ber stærstan hluta kostnaðarins.", mynd: I + "framkvaemdir-golfskali.jpg", alt: "Loftmynd af golfskála Keilis og bílastæði; grafa og jarðrask við skálann þar sem stækkunin hefst.", slug: "avarp" },
    { kicker: "Vellirnir", titill: "Hvaleyrarvöllur aldrei fengið betri einkunn", texti: "Félagsmenn gáfu Hvaleyrarvelli 4,3 af 5 og flötunum 4,7, hæstu einkunnir frá upphafi. TagMarshal veitti Keili jafnframt gullviðurkenningu fyrir leikhraða og skipulag á vellinum.", mynd: F + "hraunbrautir-ur-lofti.jpg", alt: "Loftmynd af brautum og flötum sem liðast um mosavaxið hraun meðfram ströndinni; Hafnarfjörður í baksýn.", slug: "vidhorfskannanir" }
  ],
  // Tímalína golfársins á forsíðu (dags, titill, texti, valkvætt: tala + taliTexti, mynd + alt, slug).
  timalina: [
    { dags: "14. maí", titill: "Hreinsunardagurinn", texti: "Félagsmenn reittu lúpínu, fylltu í kylfuför og fengu kynningu á nýjum golfskála.", mynd: T + "timalina-hreinsunardagur.jpg", alt: "Starfsmaður gatar braut á Hvaleyrarvelli með Toro Procore-götunarvél; appelsínugul dráttarvél stendur á brautinni og íbúðarhús sjást í fjarska." },
    { dags: "18. maí", titill: "Vellirnir opna", texti: "Vellirnir komu vel undan vetri, þótt maí hafi verið 2,4 gráðum kaldari en árið áður.", mynd: T + "timalina-vellirnir-opna.jpg", alt: "Hraunið á Hvaleyrarvelli úr lofti: flatir og brautir milli hraunhóla, göngustígar og sjórinn til hægri." },
    { dags: "19.–21. júní", titill: "Tvöfalt í holukeppni", texti: "Guðrún Brá og Birgir Björn urðu Íslandsmeistarar í holukeppni. Keilisfólk vann síðast báða flokkana árið 2008.", mynd: T + "timalina-holukeppni.jpg", alt: "Tvær myndir hlið við hlið: Guðrún Brá Björgvinsdóttir og Birgir Björn Magnússon, hvort með sinn bikar og blómvönd á golfvelli." },
    { dags: "5.–11. júlí", titill: "Meistaramótið", texti: "Stærsta mót sumarsins hjá félagsmönnum.", tala: "347", taliTexti: "keppendur", mynd: T + "timalina-meistaramot.jpg", alt: "Guðrún Birna Snæþórsdóttir og Axel Bóasson, klúbbmeistarar Keilis, brosa með bikara og verðlaunapeninga." },
    { dags: "6.–9. ágúst", titill: "Guðrún Brá Íslandsmeistari í fimmta sinn", texti: "Hún vann Íslandsmótið í golfi með fimm höggum.", mynd: I + "gudrun-bra-islandsmeistari.jpg", alt: "Guðrún Brá Björgvinsdóttir brosir og lyftir Íslandsmeistarabikarnum hátt á loft á golfvelli." },
    { dags: "18. ágúst", titill: "Fullt hús fyrir Óliver Elí", texti: "Félagar og fólk úr golfhreyfingunni tóku á móti sigurvegara Boys' Amateur í golfskálanum.", mynd: T + "timalina-oliver-eli.jpg", alt: "Maður í jakkafötum afhendir Óliver Elí blómvönd í golfskála Keilis; á skjá í bakgrunni er mynd af golfvelli." },
    { dags: "20.–22. ágúst", titill: "Íslandsmót unglinga á Hvaleyrarvelli", texti: "Elva María Jónsdóttir og Halldór Jóhannsson urðu Íslandsmeistarar 15–16 ára.", mynd: T + "timalina-islandsmot-unglinga.jpg", alt: "Fjórir ungir Íslandsmeistarar standa með bikara á Hvaleyrarvelli, þar á meðal Elva María Jónsdóttir og Halldór Jóhannsson." },
    { dags: "30. september", titill: "Fyrsta skóflustungan", texti: "Framkvæmdir við stækkun golfskálans hófust.", mynd: I + "skoflustunga-uti.jpg", alt: "Þrír menn stíga saman á skóflu á grasbala við golfskálann við fyrstu skóflustunguna; fánar Keilis og Hvaleyrarvöllur í baksýn." },
    { dags: "10. október", titill: "Bændaglíman", texti: "Síðasta mót ársins.", tala: "90", taliTexti: "keppendur", mynd: T + "timalina-baendagliman.jpg", alt: "Fjórir brosandi kylfingar í húfum skála í litlum glösum í skýli við völlinn á Bændaglímunni." },
    { dags: "10. nóvember", titill: "Hvaleyrarvöllur lokar", texti: "Tæpum þremur vikum síðar en árið áður.", tala: "177", taliTexti: "dagar opinn", mynd: V + "regnbogi.jpg", alt: "Tvöfaldur regnbogi yfir grænni braut og flaggi á Hvaleyrarvelli; hraun í forgrunni." },
    { dags: "8. desember", titill: "Aðalfundur", texti: "Stjórnin kynnir starfsárið og ársreikninginn fyrir félagsmönnum.", mynd: T + "timalina-adalfundur.jpg", alt: "Félagsmenn sitja í röðum í golfskálanum og hlusta á mann í jakka sem kynnir súlurit á stórum skjá; jólaljós í gluggum." }
  ],
  studningsadilar: ["Aðallagnir", "ALTIS", "B og L", "Bílaleiga Akureyrar", "Core heildsala", "COWI", "ERGO", "Fasteignasalan Ás", "Fjarðarkaup", "Fura", "Góa", "Gulli Bakari", "Hafnarfjarðarbær", "Héðinn vélsmiðja", "Hlaðbær Colas", "Hópbílar", "Hótel Örk", "Hraunhamar", "HS Orka", "Icelandair", "Icewear", "ISCO", "Íslandsbanki", "Jónar Transport", "KFC", "Landsbankinn", "Merking", "Myndform", "Nespresso", "NTC", "Olís", "Peroni", "Rio Tinto Alcan á Íslandi", "RJC", "Securitas", "Sjóvá", "Sólar", "Sport Company", "Steypustöðin", "VERSUS", "Williams & Halls", "Þelamörk", "Ölgerðin Egill Skallagrímsson"]
};

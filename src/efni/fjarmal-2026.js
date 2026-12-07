// Ársreikningur Keilis 2026 – efni úr skjalinu „Fjármál Keilis 2026“ (byggt á ársreikningi fyrir rekstrarárið
// 1.11.2025–31.10.2026, staðfestum 1. desember 2026, og skjalinu „Uppgjör 2026 og áætlun 2027“).
// Sér skrá svo kaflinn rekist ekki á aðrar breytingar í efnisskránni; hún er flutt inn í síðulistann í efni-2025.js.
// Slóðirnar (yfirlit, rekstur, efnahagur, sjodstreymi, aaetlun) haldast óbreyttar milli ára.
// Allar síðurnar eru heilsíður (snid: "heilsida") í böndum (`hluti`), sama útlit og skjalið. Gröf og töflur sem
// birtast á fleiri en einni síðu eru skilgreind einu sinni hér að neðan svo tölurnar haldist eins.

const M = "myndir/fjarmal-2026/";
const HEIMILD = "Heimildir: Ársreikningur Golfklúbbsins Keilis fyrir rekstrarárið 1.11.2025–31.10.2026, staðfestur af stjórn og framkvæmdastjóra 1. desember 2026, og skjalið Uppgjör 2026 og áætlun 2027. Fjárhæðir í milljónum króna (m.kr.) eru námundaðar að næsta hundrað þúsundi.";
const TENGLAR = { t: "tenglar", atridi: [{ heiti: "Yfirlit", slug: "yfirlit" }, { heiti: "Rekstrarreikningur", slug: "rekstur" }, { heiti: "Efnahagsreikningur", slug: "efnahagur" }, { heiti: "Sjóðstreymi", slug: "sjodstreymi" }, { heiti: "Rekstraráætlun 2027", slug: "aaetlun" }] };
const FOTUR = { t: "hluti", snid: "fotur", blokkir: [TENGLAR, { t: "p", texti: HEIMILD }] };

// ───────── Sameiginleg gröf og töflur ─────────
const SKOR_TEKJUR = { t: "skorkort", titill: "Tekjur, m.kr.", lidur: "Tekjuliður", deila: 1000000, atridi: [
  { heiti: "Félagsgjöld", gildi: "256.464.241", fyrra: "227.977.987" },
  { heiti: "Veitingasala", gildi: "105.754.500", fyrra: "102.829.939" },
  { heiti: "Æfingasvæði (Hraunkot)", gildi: "70.178.324", fyrra: "55.207.391" },
  { heiti: "Seld þjónusta", gildi: "47.803.028", fyrra: "42.885.501" },
  { heiti: "Flatargjöld", gildi: "41.742.635", fyrra: "31.895.382" },
  { heiti: "Styrkir og framlög", gildi: "40.861.346", fyrra: "40.630.835" },
  { heiti: "Aðrar tekjur", gildi: "31.432.868", fyrra: "29.709.633" },
  { heiti: "Mótatekjur", gildi: "23.093.829", fyrra: "23.030.300" },
  { heiti: "Verslun", gildi: "15.115.537", fyrra: "15.137.483" }],
  samtals: { gildi: "632.446.308", fyrra: "569.304.451" } };

const SKOR_GJOLD = { t: "skorkort", titill: "Rekstrargjöld, m.kr.", lidur: "Gjaldaliður", deila: 1000000, atridi: [
  { heiti: "Viðhald og rekstur valla", gildi: "113.875.717", fyrra: "110.656.893" },
  { heiti: "Rekstur veitingasölu", gildi: "105.738.642", fyrra: "101.107.994" },
  { heiti: "Stjórnunarkostnaður", gildi: "64.055.808", fyrra: "60.306.883" },
  { heiti: "Styrkir og þjálfun", gildi: "56.741.033", fyrra: "55.630.018" },
  { heiti: "Útseld þjónusta", gildi: "46.063.291", fyrra: "40.904.630" },
  { heiti: "Æfingasvæði (Hraunkot)", gildi: "41.103.465", fyrra: "34.261.442" },
  { heiti: "Viðhald og rekstur véla", gildi: "35.556.679", fyrra: "36.206.434" },
  { heiti: "Verslun og þjónustuver", gildi: "23.925.917", fyrra: "23.832.179" },
  { heiti: "Rekstur fasteigna", gildi: "22.869.615", fyrra: "24.341.945" },
  { heiti: "Félagaskattur GSÍ", gildi: "14.665.500", fyrra: "12.474.000" },
  { heiti: "Annar kostnaður", gildi: "13.618.087", fyrra: "13.533.945" },
  { heiti: "Mótagjöld", gildi: "9.483.031", fyrra: "11.786.487" }],
  samtals: { gildi: "547.696.785", fyrra: "525.042.850" } };

const STADREYNDIR_GJOLD = { t: "tolur", snid: "stadreyndir", atridi: [
  { tala: "+8,2", texti: "m.kr. meiri framlegð af Hraunkoti en 2025 (29,1 á móti 20,9)" },
  { tala: "−2,3", texti: "m.kr. lægri mótakostnaður, á sama tíma og mótatekjur héldust" }] };

const FOSS = { t: "foss", titill: "Sjóðstreymi 2026: handbært fé fór úr 1,6 í 31,3 m.kr.", atridi: [
  { heiti: "Handbært fé 1. nóv. 2025", gildi: "1,59", heild: true },
  { heiti: "Frá rekstri", gildi: "74,94" },
  { heiti: "Nýtt langtímalán", gildi: "33,0" },
  { heiti: "Framlag Hafnarfjarðar", gildi: "33,0" },
  { heiti: "Vélar seldar", gildi: "7,29" },
  { heiti: "Vélar og tæki keypt", gildi: "−51,79" },
  { heiti: "Völlur og húsnæði", gildi: "−41,60" },
  { heiti: "Afborganir lána", gildi: "−6,98" },
  { heiti: "Yfirdráttur greiddur", gildi: "−18,18" },
  { heiti: "Handbært fé 31. okt. 2026", gildi: "31,26", heild: true }] };

const SKIPTING_EIGNIR = { t: "skipting", titill: "Eignir, m.kr.", atridi: [
  { heiti: "Golfvöllur", gildi: "438,6" }, { heiti: "Fasteignir", gildi: "407,6" }, { heiti: "Vélar og tæki", gildi: "94,2" }, { heiti: "Veltufjármunir", gildi: "52,1" }] };
const SKIPTING_FJARMOGNUN = { t: "skipting", titill: "Eigið fé og skuldir, m.kr.", atridi: [
  { heiti: "Eigið fé", gildi: "872,9" }, { heiti: "Langtímaskuldir", gildi: "74,1" }, { heiti: "Skammtímaskuldir", gildi: "45,4" }] };

const LAN = { t: "tafla", snid: "texti", titill: "Langtímalán 31. október 2026", dalkar: ["Lán", "Vextir", "Lokagjalddagi", "m.kr."], radir: [
  ["Landsbankinn, verðtryggt", "5,4%", "2031/2035", "23,6"],
  ["Landsbankinn, óverðtryggt", "9,95%", "2041", "31,7"],
  ["Landsbankinn, nýtt óverðtryggt", "10,35%", "2029", "31,4"],
  ["Ergo, óverðtryggt", "10,7%", "2027", "2,0"],
  { c: ["Samtals", "", "", "88,8"], samtala: true }] };

const AAETLUN_RAUN = { t: "tafla", titill: "Áætlun og niðurstaða 2026, m.kr.", dalkar: ["m.kr.", "Áætlun", "Raun", "Frávik"], radir: [
  ["Tekjur", "608,8", "632,4", "+23,6"],
  ["Rekstrargjöld", "552,1", "547,7", "−4,4"],
  ["EBITDA", "56,8", "84,7", "+28,0"],
  ["Afskriftir og fjármagnsliðir", "19,0", "21,6", "+2,6"],
  { c: ["Hagnaður ársins", "37,8", "63,1", "+25,3"], samtala: true }] };

// Áætlun 2027 með sömu uppstillingu og rekstrarreikningurinn í krónum (heimild: stjórnarfundur 18. nóv. 2026, bls. 27, 32–33).
// Raun 2026 úr ársreikningi; mismunur eins og í áætluninni nema þar sem raun 2026 víkur frá (styrkir og þjálfun, verslun).
const AAETLUN_DALKAR = ["m.kr.", "Áætlun 2027", "Raun 2026", "Mismunur", "%"];
const AAETLUN_2027 = { t: "tafla", titill: "Samantekinn rekstur: áætlun 2027 og raun 2026, m.kr.", dalkar: AAETLUN_DALKAR, radir: [
  ["Rekstrartekjur samtals", "669,2", "632,4", "+36,7", "6%"],
  ["Rekstrargjöld samtals", "586,9", "547,7", "+39,2", "7%"],
  { c: ["Hagnaður fyrir afskriftir og fjármagnsliði", "82,3", "84,7", "−2,4", "−3%"], feitt: true },
  ["Afskriftir og fjármagnsliðir samtals", "−26,8", "−21,6", "−5,1", "−24%"],
  { c: ["Hagnaður ársins", "55,6", "63,1", "−7,6", "−12%"], samtala: true }] };

const AAETLUN_2027_TEKJUR = { t: "tafla", titill: "Rekstrartekjur: áætlun 2027 og raun 2026, m.kr.", dalkar: AAETLUN_DALKAR, radir: [
  ["Félagsgjöld", "284,2", "256,5", "+27,8", "11%"],
  ["Flatargjöld", "43,2", "41,7", "+1,5", "3%"],
  ["Mótatekjur", "15,8", "23,1", "−7,3", "−32%"],
  ["Styrkir og framlög", "42,6", "40,9", "+1,8", "4%"],
  ["Tekjur æfingasvæðis", "71,2", "70,2", "+1,0", "1%"],
  ["Tekjur verslunar / þjónustuver", "16,7", "15,1", "+1,5", "10%"],
  ["Tekjur veitingasölu", "113,2", "105,8", "+7,4", "7%"],
  ["Seld þjónusta", "49,2", "47,8", "+1,4", "3%"],
  ["Aðrar tekjur", "33,1", "31,4", "+1,7", "5%"],
  { c: ["Rekstrartekjur samtals", "669,2", "632,4", "+36,7", "6%"], samtala: true }] };

const AAETLUN_2027_GJOLD = { t: "tafla", titill: "Rekstrargjöld: áætlun 2027 og raun 2026, m.kr.", dalkar: AAETLUN_DALKAR, radir: [
  ["Félagaskattur GSÍ", "15,1", "14,7", "+0,4", "3%"],
  ["Mótagjöld", "7,1", "9,5", "−2,4", "−25%"],
  ["Styrkir og þjálfunarkostnaður", "61,5", "56,7", "+4,8", "8%"],
  ["Rekstur æfingasvæðis", "37,4", "41,1", "−3,7", "−9%"],
  ["Viðhald og rekstur valla", "131,5", "113,9", "+17,6", "15%"],
  ["Viðhald og rekstur véla", "38,3", "35,6", "+2,8", "8%"],
  ["Rekstur fasteigna", "25,5", "22,9", "+2,6", "11%"],
  ["Stjórnunarkostnaður", "69,6", "64,1", "+5,5", "9%"],
  ["Rekstur verslunar / þjónustuvers", "24,7", "23,9", "+0,8", "3%"],
  ["Rekstur veitingasölu", "109,1", "105,7", "+3,4", "3%"],
  ["Rekstur útseldrar þjónustu", "48,0", "46,1", "+1,9", "4%"],
  ["Annar kostnaður", "19,2", "13,6", "+5,5", "41%"],
  { c: ["Rekstrargjöld samtals", "586,9", "547,7", "+39,2", "7%"], samtala: true }] };

const ARASULUR = {
  vinstri: [
    { t: "h3", texti: "Tekjur, m.kr." },
    { t: "arasulur", titill: "Tekjur 2016–2026, m.kr.", skyring: false, atridi: [
      { ar: "2016", gildi: "208,1" }, { ar: "2017", gildi: "217,8" }, { ar: "2018", gildi: "242,7" }, { ar: "2019", gildi: "254,0" },
      { ar: "2020", gildi: "264,7" }, { ar: "2021", gildi: "293,2" }, { ar: "2022", gildi: "324,6" }, { ar: "2023", gildi: "408,9" },
      { ar: "2024", gildi: "474,8" }, { ar: "2025", gildi: "569,3" }, { ar: "2026", gildi: "632,4", aherslu: true }] }],
  haegri: [
    { t: "h3", texti: "Hagnaður ársins, m.kr." },
    { t: "arasulur", titill: "Hagnaður 2016–2026, m.kr.", skyring: false, atridi: [
      { ar: "2016", gildi: "4,3" }, { ar: "2017", gildi: "0,4" }, { ar: "2018", gildi: "8,0" }, { ar: "2019", gildi: "9,3" },
      { ar: "2020", gildi: "12,1" }, { ar: "2021", gildi: "8,1" }, { ar: "2022", gildi: "17,5" }, { ar: "2023", gildi: "8,9" },
      { ar: "2024", gildi: "10,4" }, { ar: "2025", gildi: "25,9" }, { ar: "2026", gildi: "63,1", aherslu: true }] }],
  eftir: [{ t: "skyring", atridi: [{ heiti: "Fyrri ár", gerd: "fyrri" }, { heiti: "2026", gerd: "sula" }] }],
};

// Sama graf með áætlun 2027, aðeins á áætlunarsíðunni
const ARASULUR_AAETLUN = {
  vinstri: [
    { t: "h3", texti: "Tekjur, m.kr." },
    { t: "arasulur", titill: "Tekjur 2016–2026 og áætlun 2027, m.kr.", skyring: false, atridi: [
      { ar: "2016", gildi: "208,1" }, { ar: "2017", gildi: "217,8" }, { ar: "2018", gildi: "242,7" }, { ar: "2019", gildi: "254,0" },
      { ar: "2020", gildi: "264,7" }, { ar: "2021", gildi: "293,2" }, { ar: "2022", gildi: "324,6" }, { ar: "2023", gildi: "408,9" },
      { ar: "2024", gildi: "474,8" }, { ar: "2025", gildi: "569,3" }, { ar: "2026", gildi: "632,4", aherslu: true }, { ar: "2027", gildi: "669,2", aaetlun: true }] }],
  haegri: [
    { t: "h3", texti: "Hagnaður ársins, m.kr." },
    { t: "arasulur", titill: "Hagnaður 2016–2026 og áætlun 2027, m.kr.", skyring: false, atridi: [
      { ar: "2016", gildi: "4,3" }, { ar: "2017", gildi: "0,4" }, { ar: "2018", gildi: "8,0" }, { ar: "2019", gildi: "9,3" },
      { ar: "2020", gildi: "12,1" }, { ar: "2021", gildi: "8,1" }, { ar: "2022", gildi: "17,5" }, { ar: "2023", gildi: "8,9" },
      { ar: "2024", gildi: "10,4" }, { ar: "2025", gildi: "25,9" }, { ar: "2026", gildi: "63,1", aherslu: true }, { ar: "2027", gildi: "55,6", aaetlun: true }] }],
  eftir: [{ t: "skyring", atridi: [{ heiti: "Fyrri ár", gerd: "fyrri" }, { heiti: "2026", gerd: "sula" }, { heiti: "Áætlun 2027", gerd: "aaetlun" }] }],
};

const GOLFSKALI = { t: "hluti", snid: "dokkt", jafnt: true, midja: true, yfirmerking: "Framundan",
  vinstri: [
    { t: "h2", texti: "Golfskálinn stækkar" },
    { t: "p", texti: "Á árinu var undirritaður samningur við Hafnarfjarðarbæ um stækkun golfskálans. Kostnaðaráætlun er 583,4 m.kr. Bærinn greiðir 80%, eða 466,8 m.kr., og hlutur Keilis er 116,6 m.kr. Til að fjármagna framkvæmdina hefur klúbburinn aðgang að allt að 400 m.kr. lánalínu hjá Landsbankanum, og fyrstu 20 m.kr. af hlut Keilis eru áætlaðar í nóvember 2026." },
    { t: "skipting", litir: "bjart", merkiFra: 50, aukastafir: 1, atridi: [{ heiti: "Hafnarfjarðarbær", gildi: "466,8" }, { heiti: "Keilir", gildi: "116,6" }] }],
  haegri: [
    { t: "mynd", src: "myndir/ithrottir-2026/framkvaemdir-golfskali.jpg", alt: "Loftmynd af golfskála Keilis og bílastæði; grafa og jarðrask við skálann þar sem stækkunin hefst.", texti: "Framkvæmdir hafnar við golfskálann" }],
  eftir: [
    { t: "skref", atridi: [
      { dags: "Ágúst 2026", tala: "25,0", texti: "Fyrsta greiðsla, komin inn", lokid: true },
      { dags: "Febrúar 2027", tala: "150,0", texti: "Önnur greiðsla" },
      { dags: "Febrúar 2028", tala: "150,0", texti: "Þriðja greiðsla" },
      { dags: "2029", tala: "141,8", texti: "Lokagreiðsla" }] }] };

const sidur = [
  // ───────── Yfirlit – sama uppbygging og skjalið „Fjármál Keilis 2026“ ─────────
  {
    slug: "yfirlit", kafli: "fjarmal", heiti: "Yfirlit", snid: "heilsida",
    fyrirsogn: "Sterk afkoma leggur grunn að ", fyrirsognSkaletrun: "umfangsmiklum framkvæmdum", kicker: "Ársskýrsla Keilis 2026 · Fjármál",
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "Rekstrarárið 1. nóvember 2025 til 31. október 2026 skilaði Golfklúbburinn Keilir **63,1 milljónar króna hagnaði**, samanborið við 25,9 milljónir árið áður. Tekjur jukust um 11%, en gjöldin um 4%." },
          { t: "p", texti: "Á sama tíma fjárfesti klúbburinn fyrir 86 milljónir í vélum, velli og húsnæði, greiddi upp yfirdráttinn og lauk árinu með 31 milljón í handbæru fé." }],
        haegri: [
          { t: "flogg", titill: "Hagnaður ársins, m.kr.", atridi: [{ ar: "2025", gildi: "25,9" }, { ar: "2026", gildi: "63,1" }] }] },
      { t: "mynd", breidd: "full", stada: "center 60%", src: M + "hvaleyri-sjovarnargardur.jpg", alt: "Hvaleyrarvöllur úr lofti: brautir og flatir á sjávarbakkanum, grjótgarður meðfram sjónum og áhorfendur á vellinum.", texti: "Hvaleyrarvöllur" },

      { t: "hluti", blokkir: [
        { t: "tolukort", atridi: [
          { heiti: "Tekjur", tala: "632,4", breyting: "+11,1%", texti: "frá 2025" },
          { heiti: "Rekstrargjöld", tala: "547,7", breyting: "+4,3%", texti: "frá 2025" },
          { heiti: "EBITDA", tala: "84,7", breyting: "+91,5%", texti: "frá 2025" },
          { heiti: "Hagnaður ársins", tala: "63,1", breyting: "+143,4%", texti: "frá 2025" },
          { heiti: "Handbært fé í árslok", tala: "31,3", texti: "var 1,6 í fyrra" }] },
        { t: "p", texti: "Allar fjárhæðir í milljónum króna (m.kr.). Breyting miðast við rekstrarárið 2025. EBITDA = hagnaður fyrir fjármagnsliði og afskriftir." }] },

      { t: "hluti", afast: true, kort: true,
        vinstri: [
          { t: "h2", texti: "Betur en áætlað" },
          { t: "p", texti: "Fjárhagsáætlun ársins gerði ráð fyrir 37,8 m.kr. hagnaði. Niðurstaðan varð 25,3 milljónum betri. Tekjurnar urðu 23,6 m.kr. hærri en áætlað var, einkum félagsgjöld, flatargjöld og Hraunkot, en gjöldin 4,4 m.kr. lægri." },
          { t: "p", texti: "EBITDA-hlutfallið, sem sýnir hve stór hluti teknanna verður eftir þegar daglegur rekstur hefur verið greiddur, fór úr 7,8% í 13,4%." }],
        haegri: [AAETLUN_RAUN] },

      { t: "hluti", afast: true,
        vinstri: [
          { t: "h2", texti: "Tekjurnar: Hraunkot og Hvaleyrarvöllur slógu í gegn" },
          { t: "p", texti: "Heildartekjur námu 632,4 m.kr. og hækkuðu um 63 milljónir. Félagsgjöld eru sem fyrr um 40% tekna og hækkuðu um 12,5%, að mestu vegna fjölgunar á Sveinskotsvelli. Í lok október voru félagar 2.367." },
          { t: "p", texti: "Mesta stökkið var á æfingasvæðinu: tekjur Hraunkots jukust um 27%, eða um 15 milljónir, og boltasalan ein stendur fyrir um 13 milljónum af aukningunni. Fleiri gestir og hærra verð skiluðu um 31% aukningu í flatargjöldum. Íslandsmótið í golfi 2025 reyndist góð auglýsing fyrir Hvaleyrarvöll og fleiri kylfingar vildu spila völlinn í sumar." },
          { t: "mynd", src: M + "islandsmot-ahorfendur.jpg", alt: "Fjöldi áhorfenda fylgist með kylfingi á flöt fyrir framan golfskálann á Íslandsmótinu 2025; sjórinn í baksýn.", texti: "Íslandsmótið í golfi 2025 dró fjölda áhorfenda á Hvaleyrarvöll" },
          { t: "p", texti: "Lestu töfluna eins og skorkort: hver tekjuliður er hola. Gyllta súlan sýnir 2026, lóðrétta strikið stöðuna 2025." }],
        haegri: [SKOR_TEKJUR] },

      { t: "hluti", afast: true,
        vinstri: [
          { t: "h2", texti: "Gjöldin: haldið fast um taumana" },
          { t: "p", texti: "Rekstrargjöld námu 547,7 m.kr. og hækkuðu um 4,3%, minna en verðlag. Stærsti liðurinn er viðhald og rekstur vallanna, 113,9 m.kr., og hækkaði hann aðeins um 3%." },
          { t: "p", texti: "Ársverk voru um 28 og heildarlaunagreiðslur um 240 milljónir, sem er um 38% af tekjum. Tekjur og gjöld veitingasölu voru á pari, eins og undanfarin ár." },
          STADREYNDIR_GJOLD],
        haegri: [SKOR_GJOLD] },

      { t: "mynd", breidd: "full", src: M + "hraunbrautir-ur-lofti.jpg", alt: "Loftmynd af brautum og flötum sem liðast um mosavaxið hraun meðfram ströndinni; Hafnarfjörður í baksýn." },

      { t: "hluti", snid: "kort", blokkir: [
        { t: "h2", texti: "Hvert fóru peningarnir?" },
        { t: "p", texti: "Reksturinn skilaði 74,9 m.kr. í handbæru fé. Klúbburinn fjárfesti nettó fyrir 86,1 m.kr.: 51,8 í vélum og tækjum (7,3 fengust fyrir seldar vélar) og 41,6 í endurbótum á velli og húsnæði. Mismuninn brúuðu nýtt 33 m.kr. lán og 33 m.kr. framlag Hafnarfjarðarbæjar vegna öryggismála í Hraunkoti og verkloka við áhaldahús, og yfirdrátturinn, 18,2 m.kr., var greiddur upp." },
        FOSS] },

      { t: "hluti", kort: true,
        vinstri: [
          { t: "h2", texti: "Efnahagurinn: nærri 90% eigið fé" },
          { t: "p", texti: "Eignir námu 992,5 m.kr. í árslok og eigið fé 872,9 m.kr. Eiginfjárhlutfallið hækkaði úr 86,9% í 88,0%. Golfvöllurinn sjálfur er bókfærður á 438,6 m.kr. og fasteignir á 407,6 m.kr." },
          { t: "p", texti: "Vaxtaberandi skuldir eru 88,8 m.kr. en að frádregnu handbæru fé lækkuðu nettóskuldir úr 79,3 í 57,5 m.kr. Eldri lánasamningar við Hafnarfjarðarbæ vegna vélageymslu og öryggismála í Hraunkoti voru greiddir upp að fullu." }],
        haegri: [
          { t: "h3", texti: "Eignir og fjármögnun 31. október 2026" },
          SKIPTING_EIGNIR, SKIPTING_FJARMOGNUN,
          { t: "h3", texti: "Langtímalán" },
          LAN] },

      { t: "myndir", snid: "threnna", atridi: [
        { src: M + "glompuhogg.jpg", alt: "Kylfingur slær úr glompu svo sandurinn þyrlast upp." },
        { src: M + "ahorfendur-vid-grjotgard.jpg", alt: "Áhorfendur fylgja kylfingum eftir braut við grjótgarðinn á Íslandsmótinu 2025, séð úr lofti." },
        { src: M + "ahorfendur-kringum-flot.jpg", alt: "Loftmynd af flöt á sjávarbakkanum; áhorfendur raða sér í hring umhverfis hana á Íslandsmótinu 2025." }] },

      { t: "hluti", snid: "kort", jafnt: true,
        blokkir: [
          { t: "h2", texti: "Tíu ár í tölum" },
          { t: "p", texti: "Frá 2016 hafa tekjur Keilis þrefaldast, úr 208 í 632 m.kr., samhliða fjölgun félaga, veitingasölunnar sem kom inn í rekstur klúbbsins 2023 og vexti Hraunkots. EBITDA ársins, 84,7 m.kr., er sú hæsta í krónum talið í yfirliti klúbbsins sem nær aftur til 2004." }],
        ...ARASULUR },

      { t: "hluti", jafnt: true,
        vinstri: [
          { t: "h2", texti: "Ársreikningurinn í heild" },
          { t: "p", texti: "Ársreikningur Golfklúbbsins Keilis fyrir rekstrarárið 1. nóvember 2025 til 31. október 2026, undirritaður rafrænt af stjórn og framkvæmdastjóra." }],
        haegri: [
          { t: "pdf", titill: "Ársreikningur 2026 (undirritaður)", src: "/skjol/arsreikningur_2026_undirritadur.pdf" }] },

      { t: "mynd", breidd: "full", stada: "center 40%", src: M + "hraun-og-sjor.jpg", alt: "Flöt með glompu handan við grýtt hraun á Hvaleyrarvelli undir heiðum himni." },
      FOTUR
    ]
  },

  // ───────── Rekstrarreikningur ─────────
  {
    slug: "rekstur", kafli: "fjarmal", heiti: "Rekstrarreikningur", snid: "heilsida",
    fyrirsogn: "Tekjur jukust um 11%, ", fyrirsognSkaletrun: "gjöldin um 4%", kicker: "Ársreikningur 2026 · Rekstrarreikningur",
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "Heildartekjur Keilis á rekstrarárinu námu **632,4 m.kr.** og rekstrargjöld **547,7 m.kr.** Hagnaður fyrir fjármagnsliði og afskriftir (EBITDA) nærri tvöfaldaðist, úr 44,3 í 84,7 m.kr." },
          { t: "p", texti: "Að frádregnum afskriftum og fjármagnsliðum, 21,6 m.kr., varð hagnaður ársins 63,1 m.kr., samanborið við 25,9 m.kr. árið áður." }],
        haegri: [
          { t: "flogg", titill: "EBITDA, m.kr.", atridi: [{ ar: "2025", gildi: "44,3" }, { ar: "2026", gildi: "84,7" }] }] },
      { t: "mynd", breidd: "full", stada: "center 45%", src: M + "flot-vid-sjovarnargard.jpg", alt: "Loftmynd af braut og flöt á nesi sem grjótgarður ver fyrir sjónum, undir dökkum skýjum.", texti: "Hvaleyrarvöllur" },

      { t: "hluti", blokkir: [
        { t: "tolukort", atridi: [
          { heiti: "Rekstrartekjur", tala: "632,4", breyting: "+11,1%", texti: "frá 2025" },
          { heiti: "Rekstrargjöld", tala: "547,7", breyting: "+4,3%", texti: "frá 2025" },
          { heiti: "EBITDA", tala: "84,7", breyting: "+91,5%", texti: "frá 2025" },
          { heiti: "Afskriftir og fjármagnsliðir", tala: "21,6", texti: "var 18,3 í fyrra" },
          { heiti: "Hagnaður ársins", tala: "63,1", breyting: "+143,4%", texti: "frá 2025" },
          { heiti: "EBITDA-hlutfall", tala: "13,4%", texti: "var 7,8%" }] },
        { t: "p", texti: "Allar fjárhæðir í milljónum króna (m.kr.). Breyting miðast við rekstrarárið 2025." }] },
      // ───────── Tíu ár: EBITDA- og hagnaðarhlutfall ─────────
      { t: "hluti", afast: true, jafnt: true,
        vinstri: [
          { t: "h2", texti: "Hæstu hlutföll í tíu ár" },
          { t: "p", texti: "EBITDA-hlutfallið sýnir hve stór hluti teknanna verður eftir þegar daglegur rekstur hefur verið greiddur. Hagnaðarhlutfallið sýnir hvað stendur eftir þegar afskriftir og fjármagnsliðir hafa líka verið greiddir." },
          { t: "p", texti: "Árið 2026 voru bæði hlutföllin þau hæstu síðustu tíu ár: **EBITDA-hlutfallið 13,4%** og **hagnaðarhlutfallið 10,0%**. Hæst höfðu þau áður farið í 11,0% og 5,4% árið 2022." },
          { t: "p", texti: "Árin 2023 og 2024 lækkuðu hlutföllin. Veitingasalan, sem kom inn í rekstur klúbbsins 2023 og stendur á pari, eykur tekjurnar en ekki afganginn, og skýrir það að hluta." }],
        haegri: [
          { t: "h3", texti: "Hlutfall af rekstrartekjum 2017–2026" },
          { t: "linurit", titill: "EBITDA-hlutfall og hagnaðarhlutfall Keilis 2017–2026, hlutfall af rekstrartekjum", eining: "%", aukastafir: 1,
            ar: ["2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
            radir: [
              { heiti: "EBITDA-hlutfall", gildi: ["8,2", "9,6", "10,4", "10,9", "8,4", "11,0", "6,4", "6,1", "7,8", "13,4"] },
              { heiti: "Hagnaðarhlutfall", gildi: ["0,2", "3,3", "3,6", "4,6", "2,8", "5,4", "2,2", "2,2", "4,6", "10,0"] }],
            athugasemd: "Heimild: ársreikningar Keilis 2017–2026. EBITDA 2022 eins og hún var endurflokkuð í ársreikningi 2023." }] },

      { t: "mynd", breidd: "full", src: M + "16-hola-kvold.jpg", stada: "center 40%", alt: "Braut og glompa á Hvaleyrarvelli í kvöldsól; sjórinn við sjóndeildarhring." },

      { t: "hluti", snid: "kort",
        blokkir: [
          { t: "h2", texti: "Rekstrarreikningur í krónum" },
          { t: "p", texti: "Rekstrarreikningurinn í heild, í krónum, með samanburði við rekstrarárið 2025, mismun í krónum og breytingu í prósentum." },
          { t: "tafla", titill: "Samantekinn rekstur í krónum", dalkar: ["", "2026", "2025", "Mismunur", "%"], radir: [
            ["Rekstrartekjur samtals", "632.446.308", "569.304.451", "+63.141.857", "11%"],
            ["Rekstrargjöld samtals", "547.696.785", "525.042.850", "+22.653.935", "4%"],
            { c: ["Hagnaður fyrir afskriftir og fjármagnsliði", "84.749.523", "44.261.601", "+40.487.922", "91%"], feitt: true },
            ["Afskriftir og fjármagnsliðir samtals", "−21.644.048", "−18.340.066", "−3.303.982", "18%"],
            { c: ["Hagnaður ársins", "63.105.475", "25.921.535", "+37.183.940", "143%"], samtala: true }] },
          { t: "h3", texti: "Rekstrartekjur" },
          { t: "tafla", titill: "Rekstrartekjur í krónum", dalkar: ["", "2026", "2025", "Mismunur", "%"], radir: [
            ["Félagsgjöld", "256.464.241", "227.977.987", "+28.486.254", "12%"],
            ["Flatargjöld", "41.742.635", "31.895.382", "+9.847.253", "31%"],
            ["Mótatekjur", "23.093.829", "23.030.300", "+63.529", "0%"],
            ["Styrkir og framlög", "40.861.346", "40.630.835", "+230.511", "1%"],
            ["Tekjur æfingasvæðis", "70.178.324", "55.207.391", "+14.970.933", "27%"],
            ["Tekjur verslunar / þjónustuver", "15.115.537", "15.137.483", "−21.946", "0%"],
            ["Tekjur veitingasölu", "105.754.500", "102.829.939", "+2.924.561", "3%"],
            ["Seld þjónusta", "47.803.028", "42.885.501", "+4.917.527", "11%"],
            ["Aðrar tekjur", "31.432.868", "29.709.633", "+1.723.235", "6%"],
            { c: ["Rekstrartekjur samtals", "632.446.308", "569.304.451", "+63.141.857", "11%"], samtala: true }] },
          { t: "h3", texti: "Rekstrargjöld" },
          { t: "tafla", titill: "Rekstrargjöld í krónum", dalkar: ["", "2026", "2025", "Mismunur", "%"], radir: [
            ["Félagaskattur GSÍ", "14.665.500", "12.474.000", "+2.191.500", "18%"],
            ["Mótagjöld", "9.483.031", "11.786.487", "−2.303.456", "−20%"],
            ["Styrkir og þjálfunarkostnaður", "56.741.033", "55.630.018", "+1.111.015", "2%"],
            ["Rekstur æfingasvæðis", "41.103.465", "34.261.442", "+6.842.023", "20%"],
            ["Viðhald og rekstur valla", "113.875.717", "110.656.893", "+3.218.824", "3%"],
            ["Viðhald og rekstur véla", "35.556.679", "36.206.434", "−649.755", "−2%"],
            ["Rekstur fasteigna", "22.869.615", "24.341.945", "−1.472.330", "−6%"],
            ["Stjórnunarkostnaður", "64.055.808", "60.306.883", "+3.748.925", "6%"],
            ["Rekstur verslunar / þjónustuvers", "23.925.917", "23.832.179", "+93.738", "0%"],
            ["Rekstur veitingasölu", "105.738.642", "101.107.994", "+4.630.648", "5%"],
            ["Rekstur útseldrar þjónustu", "46.063.291", "40.904.630", "+5.158.661", "13%"],
            ["Annar kostnaður", "13.618.087", "13.533.945", "+84.142", "1%"],
            { c: ["Rekstrargjöld samtals", "547.696.785", "525.042.850", "+22.653.935", "4%"], samtala: true }] }] },

      { t: "hluti", kort: true,
        vinstri: [
          { t: "h2", texti: "Betur en áætlað" },
          { t: "p", texti: "Fjárhagsáætlun ársins gerði ráð fyrir 37,8 m.kr. hagnaði. Niðurstaðan varð 25,3 milljónum betri. Tekjurnar urðu 23,6 m.kr. hærri en áætlað var, einkum félagsgjöld, flatargjöld og Hraunkot, en gjöldin 4,4 m.kr. lægri." }],
        haegri: [AAETLUN_RAUN] },

      FOTUR
    ]
  },

  // ───────── Efnahagsreikningur ─────────
  {
    slug: "efnahagur", kafli: "fjarmal", heiti: "Efnahagsreikningur", snid: "heilsida",
    fyrirsogn: "Sterkur efnahagur er ", fyrirsognSkaletrun: "grunnur að uppbyggingu", kicker: "Ársreikningur 2026 · Efnahagsreikningur",
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "inngangur", texti: "Eignir námu 992,5 m.kr. í árslok og eigið fé 872,9 m.kr. Eiginfjárhlutfallið hækkaði úr 86,9% í 88,0%. Golfvöllurinn sjálfur er bókfærður á 438,6 m.kr. og fasteignir á 407,6 m.kr." },
          { t: "p", texti: "Vaxtaberandi skuldir eru 88,8 m.kr., en að frádregnu handbæru fé lækkuðu nettóskuldir úr 79,3 í 57,5 m.kr." }],
        haegri: [
          { t: "flogg", titill: "Eigið fé, m.kr.", atridi: [{ ar: "2025", gildi: "776,8" }, { ar: "2026", gildi: "872,9" }] }] },
      { t: "mynd", breidd: "full", stada: "center 55%", src: M + "hvaleyrin-og-hofnin.jpg", alt: "Hvaleyrarvöllur úr lofti: brautirnar á nesinu, grjótgarður við sjóinn og Hafnarfjarðarhöfn og bærinn í baksýn.", texti: "Golfvöllurinn er stærsta eign klúbbsins, bókfærður á 438,6 m.kr." },

      { t: "hluti", blokkir: [
        { t: "tolukort", atridi: [
          { heiti: "Eignir alls", tala: "992,5", breyting: "+11,0%", texti: "frá 2025" },
          { heiti: "Eigið fé", tala: "872,9", breyting: "+12,4%", texti: "frá 2025" },
          { heiti: "Eiginfjárhlutfall", tala: "88,0%", texti: "var 86,9%" },
          { heiti: "Vaxtaberandi skuldir", tala: "88,8", texti: "í fjórum lánum" },
          { heiti: "Nettóskuldir", tala: "57,5", texti: "var 79,3 í fyrra" },
          { heiti: "Handbært fé í árslok", tala: "31,3", texti: "var 1,6 í fyrra" }] },
        { t: "p", texti: "Allar fjárhæðir í milljónum króna (m.kr.) 31. október 2026. Nettóskuldir eru vaxtaberandi skuldir að frádregnu handbæru fé." }] },

      { t: "hluti", afast: true, kort: true,
        vinstri: [
          { t: "h2", texti: "Eignir og fjármögnun" },
          { t: "p", texti: "Golfvöllurinn og fasteignirnar eru 85% af eignum klúbbsins. Vélar og tæki hækkuðu úr 66,3 í 94,2 m.kr. eftir 51,8 m.kr. fjárfestingu í vélum á árinu, og veltufjármunir rúmlega tvöfölduðust með auknu handbæru fé." },
          { t: "p", texti: "Eigið fé fjármagnar nær níu krónur af hverjum tíu. Langtímaskuldir hækkuðu með nýju 33 m.kr. láni en skammtímaskuldir lækkuðu þegar yfirdrátturinn var greiddur upp." }],
        haegri: [
          { t: "h3", texti: "31. október 2026" },
          SKIPTING_EIGNIR, SKIPTING_FJARMOGNUN] },

      { t: "hluti", snid: "kort", jafnt: true,
        blokkir: [
          { t: "h2", texti: "Efnahagsreikningur 31. október 2026" },
          { t: "p", texti: "Samanburður við stöðuna í lok rekstrarársins 2025, í milljónum króna." }],
        vinstri: [
          { t: "h3", texti: "Eignir" },
          { t: "tafla", titill: "Eignir, m.kr.", dalkar: ["m.kr.", "2026", "2025"], radir: [
            ["Golfvöllur", "438,6", "431,2"],
            ["Fasteignir", "407,6", "373,4"],
            ["Vélar og tæki", "94,2", "66,3"],
            { c: ["Fastafjármunir samtals", "940,4", "870,9"], feitt: true },
            ["Veltufjármunir", "52,1", "23,2"],
            ["þar af handbært fé", "31,3", "1,6"],
            { c: ["Eignir alls", "992,5", "894,0"], samtala: true }] }],
        haegri: [
          { t: "h3", texti: "Eigið fé og skuldir" },
          { t: "tafla", titill: "Eigið fé og skuldir, m.kr.", dalkar: ["m.kr.", "2026", "2025"], radir: [
            ["Eigið fé", "872,9", "776,8"],
            ["Langtímaskuldir", "74,1", "55,6"],
            ["Skammtímaskuldir", "45,4", "61,6"],
            { c: ["Skuldir og eigið fé alls", "992,5", "894,0"], samtala: true }] }] },

      { t: "mynd", breidd: "full", stada: "center 50%", src: M + "tjorn-i-hrauninu.jpg", alt: "Loftmynd af flöt við dökka tjörn í hrauninu; sjórinn í baksýn." },

      { t: "hluti", kort: true,
        vinstri: [
          { t: "h2", texti: "Langtímalán" },
          { t: "p", texti: "Vaxtaberandi skuldir eru 88,8 m.kr. í fjórum lánum, þar af nýtt 33 m.kr. óverðtryggt lán hjá Landsbankanum sem tekið var á árinu til þriggja ára." },
          { t: "p", texti: "Eldri lánasamningar við Hafnarfjarðarbæ vegna vélageymslu og öryggismála í Hraunkoti voru greiddir upp að fullu." }],
        haegri: [LAN] },

      FOTUR
    ]
  },

  // ───────── Sjóðstreymi ─────────
  {
    slug: "sjodstreymi", kafli: "fjarmal", heiti: "Sjóðstreymi", snid: "heilsida",
    fyrirsogn: "Hvert fóru ", fyrirsognSkaletrun: "peningarnir?", kicker: "Ársreikningur 2026 · Sjóðstreymi",
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "Reksturinn skilaði **74,9 m.kr.** í handbæru fé. Klúbburinn fjárfesti nettó fyrir 86,1 m.kr. í vélum, velli og húsnæði, greiddi upp yfirdráttinn og lauk árinu með 31,3 m.kr. í handbæru fé." },
          { t: "p", texti: "Mismuninn brúuðu nýtt 33 m.kr. lán og 33 m.kr. framlag Hafnarfjarðarbæjar vegna öryggismála í Hraunkoti og verkloka við áhaldahús." }],
        haegri: [
          { t: "flogg", titill: "Handbært fé, m.kr.", atridi: [{ ar: "1. nóv. 2025", gildi: "1,6" }, { ar: "31. okt. 2026", gildi: "31,3" }] }] },
      { t: "mynd", breidd: "full", stada: "center 45%", src: M + "3-braut-hraunid.jpg", alt: "Flöt og flagg handan við grýtta hraunklöpp á 3. braut Hvaleyrarvallar." },

      { t: "hluti", blokkir: [
        { t: "tolukort", atridi: [
          { heiti: "Frá rekstri", tala: "74,9", texti: "handbært fé frá rekstri" },
          { heiti: "Fjárfesting, nettó", tala: "86,1", texti: "vélar, völlur og húsnæði" },
          { heiti: "Ný fjármögnun", tala: "66,0", texti: "nýtt lán og framlag bæjarins" },
          { heiti: "Greitt af skuldum", tala: "25,2", texti: "afborganir og yfirdráttur" },
          { heiti: "Handbært fé í árslok", tala: "31,3", texti: "var 1,6 í upphafi árs" }] },
        { t: "p", texti: "Allar fjárhæðir í milljónum króna (m.kr.) fyrir rekstrarárið 1. nóvember 2025 til 31. október 2026." }] },

      { t: "hluti", snid: "kort", blokkir: [
        { t: "h2", texti: "Frá upphafi til loka ársins" },
        { t: "p", texti: "Fossritið sýnir hvernig handbært fé fór úr 1,6 m.kr. í upphafi árs í 31,3 m.kr. í árslok. Gylltar súlur eru peningar sem komu inn, dökkgráar súlur peningar sem fóru út." },
        FOSS] },

      { t: "hluti", kort: true,
        vinstri: [
          { t: "h2", texti: "Fjárfest í vélum, velli og húsnæði" },
          { t: "p", texti: "Klúbburinn keypti vélar og tæki fyrir 51,8 m.kr. og fékk 7,3 m.kr. fyrir seldar vélar. Í endurbætur á velli og húsnæði fóru 41,6 m.kr." },
          { t: "p", texti: "Yfirdrátturinn, 18,2 m.kr., var greiddur upp að fullu og afborganir langtímalána námu 7,0 m.kr." }],
        haegri: [
          { t: "tafla", snid: "texti", titill: "Handbært fé 2026, m.kr.", dalkar: ["", "m.kr."], radir: [
            ["Handbært fé 1. nóvember 2025", "1,6"],
            ["Frá rekstri", "+74,9"],
            ["Nýtt langtímalán", "+33,0"],
            ["Framlag Hafnarfjarðarbæjar", "+33,0"],
            ["Seldar vélar", "+7,3"],
            ["Vélar og tæki keypt", "−51,8"],
            ["Endurbætur á velli og húsnæði", "−41,6"],
            ["Afborganir lána", "−7,0"],
            ["Yfirdráttur greiddur upp", "−18,2"],
            { c: ["Handbært fé 31. október 2026", "31,3"], samtala: true }] }] },

      { t: "mynd", breidd: "full", stada: "center 40%", src: M + "17-flot.jpg", alt: "17. flötin á sjávarbakkanum; sólin glitrar á sjónum." },
      FOTUR
    ]
  },

  // ───────── Rekstraráætlun 2027 ─────────
  {
    // FALIN fram að aðalfundi: eyðið línunni „stada: "vantar"“ hér að neðan til að birta síðuna aftur.
    stada: "vantar",
    slug: "aaetlun", kafli: "fjarmal", heiti: "Rekstraráætlun 2027", snid: "heilsida",
    fyrirsogn: "Áætlun 2027: ", fyrirsognSkaletrun: "varfærnari vöxtur", kicker: "Ársreikningur 2026 · Rekstraráætlun 2027",
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "Fjárhagsáætlun næsta árs gerir ráð fyrir **669,2 m.kr. tekjum**, 5,8% aukningu, og að gjöldin hækki um 7,2% í 586,9 m.kr." },
          { t: "p", texti: "Áætlaður hagnaður er 55,6 m.kr., nokkru minni en 63,1 m.kr. hagnaður ársins 2026, meðal annars vegna hærri vaxtagjalda og aukins viðhalds á völlunum." }],
        haegri: [
          { t: "flogg", titill: "Hagnaður, m.kr.", atridi: [{ ar: "Raun 2026", gildi: "63,1" }, { ar: "Áætlun 2027", gildi: "55,6" }] }] },
      { t: "mynd", breidd: "full", stada: "center 60%", src: M + "flot-vid-strondina.jpg", alt: "Loftmynd af flöt með glompum á sjávarbakkanum; sandfjara, brautir og Hafnarfjörður í baksýn.", texti: "Hvaleyrarvöllur" },

      { t: "hluti", blokkir: [
        { t: "tolukort", atridi: [
          { heiti: "Tekjur", tala: "669,2", breyting: "+5,8%", texti: "frá 2026" },
          { heiti: "Gjöld", tala: "586,9", breyting: "+7,2%", texti: "frá 2026" },
          { heiti: "EBITDA", tala: "82,3", breyting: "−2,8%", texti: "frá 2026" },
          { heiti: "Hagnaður", tala: "55,6", breyting: "−11,9%", texti: "frá 2026" },
          { heiti: "Félagsgjöld", tala: "284,2", breyting: "+10,8%", texti: "frá 2026" },
          { heiti: "Vaxtagjöld", tala: "14,7", texti: "voru 9,5 árið 2026" }] },
        { t: "p", texti: "Allar fjárhæðir í milljónum króna (m.kr.). Breyting miðast við niðurstöðu rekstrarársins 2026." }] },

      { t: "hluti", snid: "kort",
        blokkir: [
          { t: "h2", texti: "Tekjur og gjöld 2027" },
          { t: "p", texti: "Félagsgjöld verða 284,2 m.kr. en hækkunin byggir á fjölgun greiðandi félaga á Sveinskotsvelli og fullgreiðandi flokki á Hvaleyrarvelli. Síðustu sjö ár hefur útreikningur fullgreiðandi félagsgjalds byggt á 50/50 blöndu af launavísitölu og neysluverðsvísitölu, sem í ár skilar hækkun upp á 5,8%." },
          { t: "p", texti: "Á gjaldahliðinni vegur þyngst að viðhald og rekstur vallanna hækkar um 15,5% í 131,5 m.kr. Vaxtagjöld hækka úr 9,5 í 14,7 m.kr. vegna nýrra lána." },
          AAETLUN_2027,
          { t: "h3", texti: "Rekstrartekjur" },
          AAETLUN_2027_TEKJUR,
          { t: "h3", texti: "Rekstrargjöld" },
          AAETLUN_2027_GJOLD] },

      { t: "hluti", snid: "kort", jafnt: true,
        blokkir: [
          { t: "h2", texti: "Áætlunin í samhengi" },
          { t: "p", texti: "Áætlun 2027 gerir ráð fyrir minni hagnaði en 2026 og varfærnum vexti. Stjórnin leggur mikla áherslu á að yfirstandandi framkvæmdir kollvarpi ekki rekstrinum, heldur er lögð til raunhæf áætlun sem byggir nauðsynlegan grunn fyrir uppbygginguna á komandi árum." }],
        ...ARASULUR_AAETLUN },

      GOLFSKALI,
      { t: "mynd", breidd: "full", stada: "center 40%", src: M + "flot-vid-solsetur.jpg", alt: "Flöt á Hvaleyrarvelli við sólsetur undir dramatískum skýjum." },
      FOTUR
    ]
  }
];

export default sidur.map((s) => ({ ...s, efnisar: "2026" }));

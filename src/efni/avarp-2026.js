// Ávarp formanns 2026 – efni úr skjalinu „Ávarp formanns 2026“ (Guðmundur Örn Óskarsson, 28. nóv. 2026).
// Kaflinn „Athugasemdir (eyða fyrir birtingu)“ í skjalinu er ekki birtur.
// Sér skrá svo kaflinn rekist ekki á aðrar breytingar í efnisskránni; hún er flutt inn í síðulistann í efni-2025.js
// (í stað síðunnar „avarp“ í Skýrslu stjórnar). Slóðin helst óbreytt.
// Heilsíða (snid: "heilsida") í böndum (`hluti`), sama uppbygging og aðrar 2026-síður. Gröf og myndir úr
// íþrótta- og fjármálaköflunum.

const F = "myndir/fjarmal-2026/";
const I = "myndir/ithrottir-2026/";

const sida = {
  slug: "avarp", kafli: "stjorn", heiti: "Ávarp formanns", snid: "heilsida",
  fyrirsogn: "Eitt besta ár ", fyrirsognSkaletrun: "í sögu Keilis", kicker: "Ársskýrsla Keilis 2026 · Ávarp formanns",
  heimild: "https://2025.keilir.is/skyrsla-stjornar-avarp-formanns/",
  blokkir: [
    // ───────── Haus ─────────
    { t: "hluti", snid: "hetja",
      vinstri: [
        { t: "p", texti: "Kæru Keilisfélagar, kæru vinir." },
        { t: "p", texti: "Árið 2026 fer í sögubækurnar sem eitt besta ár í sögu Golfklúbbsins Keilis, bæði á vellinum og í rekstrinum. Kylfingur úr Keili vann eitt sterkasta unglingamót heims, við unnum **sex Íslandsmeistaratitla** og reksturinn skilaði **bestu niðurstöðu** sem við höfum séð." },
        { t: "p", texti: "Í fyrra sagði ég að klúbburinn hefði stækkað um nokkur númer með Íslandsmótinu á Hvaleyrarvelli. Í ár sáum við hvað sá vöxtur getur gefið af sér. Félögum heldur áfram að fjölga á Sveinskotsvelli og Hvaleyrarvöllur er fullur enn eitt árið. Ánægja félagsmanna hefur aldrei mælst meiri, og framkvæmdir við stækkun golfskálans eru hafnar." },
        { t: "p", texti: "Ég ætla að fara yfir það helsta, en líka nefna það sem við þurfum að gera betur." }],
      haegri: [
        { t: "mynd", breidd: "mjo", stada: "center 20%", src: "myndir/u/2025/12/gummi_stjorn_24-scaled.jpg", alt: "Guðmundur Örn Óskarsson, formaður Keilis, brosandi í dökkum jakka og hvítri skyrtu.", texti: "Guðmundur Örn Óskarsson, formaður Keilis" }] },

    // ───────── Lykiltölur ─────────
    { t: "hluti", blokkir: [
      { t: "tolukort", atridi: [
        { heiti: "Hagnaður ársins", tala: "63,1", texti: "m.kr., 25,9 m.kr. árið 2025" },
        { heiti: "Íslandsmeistaratitlar", tala: "6", texti: "í einstaklingskeppni" },
        { heiti: "Félagar í lok starfsárs", tala: "2.340", texti: "2.192 árið áður" },
        { heiti: "Einkunn Hvaleyrarvallar", tala: "4,3", texti: "af 5, sú hæsta frá upphafi" }] }] },

    // ───────── Keppnisárið ─────────
    { t: "mynd", breidd: "full", stada: "center 8%", src: I + "oliver-eli-bikar.jpg", alt: "Óliver Elí Björnsson í rauðri pólóskyrtu krýpur á golfvelli við hlið stórs silfurbikars.", texti: "Óliver Elí Björnsson með bikarinn eftir sigurinn á R&A Boys' Amateur Championship á Gailes Links. Mynd: The R&A" },
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Keppnisár sem seint gleymist" },
        { t: "p", texti: "Einn af hápunktum ársins var sannarlega sigur **Ólivers Elís Björnssonar** á R&A Boys' Amateur Championship á Gailes Links. Hann varð fyrstur Íslendinga til að vinna mótið, sem hefur verið haldið frá 1921." },
        { t: "p", texti: "Viku síðar lék hann fyrir lið meginlands Evrópu í Jacques Léglise Trophy, og næsta sumar keppir hann á The Amateur Championship og í lokaúrtökumóti fyrir The Open. Það var gaman að sjá golfskálann fullan af félögum og fólki úr hreyfingunni þegar við tókum á móti honum 18. ágúst." },
        { t: "mynd", stada: "center 25%", src: I + "mottaka-oliver-eli.jpg", alt: "Maður í jakkafötum afhendir Óliver Elí blómvönd í golfskálanum; á skjá í bakgrunni er mynd af golfvelli.", texti: "Móttaka fyrir Óliver Elí í golfskála Keilis 18. ágúst. Mynd: keilir.is" }],
      haegri: [
        { t: "h3", texti: "Sex Íslandsmeistaratitlar í einstaklingskeppni" },
        { t: "listi", atridi: [
          "**Guðrún Brá Björgvinsdóttir** vann tvöfalt. Hún varð Íslandsmeistari í höggleik í fimmta sinn og er nú næstsigursælasta konan í sögu mótsins.",
          "**Birgir Björn Magnússon** vann holukeppnina í bráðabana. Hann og Guðrún Brá unnu þannig báða flokka holukeppninnar, en slíkt hefur ekki gerst hjá Keilisfólki síðan 2008.",
          "**Þórdís Geirsdóttir** varði titilinn í flokki kvenna 50+, ótrúlegt áframhald hjá þessari íþróttakonu.",
          "**Elva María Jónsdóttir** og **Halldór Jóhannsson** urðu Íslandsmeistarar 15–16 ára á heimavelli, á Hvaleyrarvelli."] },
        { t: "mynd", src: I + "gudrun-bra-islandsmeistari.jpg", alt: "Guðrún Brá Björgvinsdóttir brosir og lyftir Íslandsmeistarabikarnum hátt á loft á golfvelli.", texti: "Guðrún Brá Björgvinsdóttir með Íslandsmeistarabikarinn 2026. Mynd: mbl.is" }],
      eftir: [
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "73", texti: "verðlaunasæti á skráðum mótum, 59 í fyrra" },
          { tala: "26", texti: "sigrar" },
          { tala: "5", texti: "Keilisfélagar í landsliðshópi GSÍ, rúmlega fimmtungur hópsins" }] },
        { t: "p", texti: "Í sveitakeppnum vann karlasveit 50+ 2. deild og leikur í 1. deild næsta sumar, stúlknasveitin 18 ára og yngri tók silfur og karlasveitin brons í 1. deild." }] },

    // ───────── Aðsókn í æfingar ─────────
    { t: "hluti", snid: "kort", jafnt: true,
      vinstri: [
        { t: "h2", texti: "Aðsókn í að æfa heldur áfram að vaxa" },
        { t: "p", texti: "Iðkendum sem stunda æfingar fjölgaði úr 230 í **246** og hefur fjölgað um 55% frá 2021. 86 Keilisleikmenn kepptu á mótaröðum GSÍ, en þeir voru 70 í fyrra. Á unglingamótaröðinni vorum við með flesta eða næstflesta keppendur á öllum sex mótum sumarsins." },
        { t: "p", texti: "Við tókum líka ný skref í samstarfi við nágranna okkar. Börn úr frístundaheimilinu Holtaseli í Hvaleyrarskóla koma nú vikulega og prófa golf sér að kostnaðarlausu, með styrk úr Menntasjóði Hafnarfjarðar. Leikskólabörn úr Vesturkoti koma líka í Hraunkot einu sinni í viku." }],
      haegri: [
        { t: "h3", texti: "Iðkendur Keilis 2021–2026" },
        { t: "arasulur", titill: "Iðkendur Keilis 2021–2026", eining: "iðkendur", aukastafir: 0, skyring: false, atridi: [
          { ar: "2021", gildi: "159" }, { ar: "2022", gildi: "184" }, { ar: "2023", gildi: "199" },
          { ar: "2024", gildi: "211" }, { ar: "2025", gildi: "230" }, { ar: "2026", gildi: "246", aherslu: true }] }],
      eftir: [
        { t: "h3", texti: "Áskoranirnar" },
        { t: "p", texti: "Okkar helstu áskoranir eru að stúlkur telja aðeins **23% iðkenda** í barna- og unglingastarfi, og rúmlega **17% unglinga** 13–16 ára hættu á milli ára. Vöxturinn reynir líka á aðstöðuna í Hraunkoti og á þjálfarana. Íþróttastarfið hefur sett sér skýr markmið fyrir 2027: að fjölga stúlkum um 30% og draga úr brottfalli unglinga." },
        { t: "p", texti: "Birgir Björn íþróttastjóri, Axel, Karen og allt þjálfarateymið eiga mikinn heiður skilið fyrir starfið. Það sama á við um foreldrana og sjálfboðaliðana sem standa vaktina á mótum, í ferðum og í fjáröflun." }] },

    // ───────── Reksturinn ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Söguleg rekstrarniðurstaða, enda mikið framundan" },
        { t: "p", texti: "Rekstrarárið skilaði **63,1 milljón króna hagnaði**, en hagnaðurinn var 25,9 milljónir í fyrra. Áætlun gerði ráð fyrir 37,8 milljónum. Tekjur jukust um 11% en gjöldin aðeins um 4,3%. EBITDA var 84,7 milljónir, sem hefur aldrei verið hærri." },
        { t: "p", texti: "Íslandsmótið 2025 reyndist góð auglýsing fyrir Hvaleyrarvöll. Flatargjöld gesta árið 2026 hækkuðu um 31% og tekjur Hraunkots um 27%, sem sýnir hversu mikilvæg sú fjárfesting hefur verið." },
        { t: "p", texti: "Við fjárfestum fyrir 86 milljónir í vélum, velli og húsnæði, greiddum upp yfirdráttinn og lukum árinu með 31 milljón í handbæru fé. Eiginfjárhlutfallið er 88%. Klúbburinn stendur því traustum fótum þegar við nú ráðumst í stærstu framkvæmd síðustu ára." }],
      haegri: [
        { t: "h3", texti: "Hagnaður ársins, m.kr." },
        { t: "arasulur", titill: "Hagnaður 2020–2026, m.kr.", skyring: false, atridi: [
          { ar: "2020", gildi: "12,1" }, { ar: "2021", gildi: "8,1" }, { ar: "2022", gildi: "17,5" }, { ar: "2023", gildi: "8,9" },
          { ar: "2024", gildi: "10,4" }, { ar: "2025", gildi: "25,9" }, { ar: "2026", gildi: "63,1", aherslu: true }] },
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "84,7", texti: "m.kr. EBITDA, aldrei hærri" },
          { tala: "88%", texti: "eiginfjárhlutfall" }] }] },

    // ───────── Golfskálinn ─────────
    { t: "hluti", snid: "dokkt", jafnt: true, midja: true, yfirmerking: "Framkvæmdir",
      vinstri: [
        { t: "h2", texti: "Golfskálinn stækkar" },
        { t: "p", texti: "Fyrsta skóflustungan að stækkun golfskálans var tekin 30. september, en samningur um framkvæmdina við Hafnarfjarðarbæ var undirritaður síðastliðið vor. Á aðalfundi í fyrra veittu félagar stjórninni umboð til að halda viðræðunum áfram, og nú er verkið hafið." },
        { t: "p", texti: "Kostnaðaráætlun er 583 milljónir króna. Bærinn greiðir 80%, og hlutur Keilis er 20%, eða um 117 milljónir. Framlag bæjarins dreifist á árin fram til 2029 en í millitíðinni þarf Keilir að fjármagna verkefnið, þar sem reiknað er með að því ljúki vorið 2028." },
        { t: "skipting", litir: "bjart", merkiFra: 50, aukastafir: 1, atridi: [{ heiti: "Hafnarfjarðarbær", gildi: "466,8" }, { heiti: "Keilir", gildi: "116,6" }] }],
      haegri: [
        { t: "mynd", src: I + "framkvaemdir-golfskali.jpg", alt: "Loftmynd af golfskála Keilis og bílastæði; grafa og jarðrask við skálann þar sem stækkunin hefst.", texti: "Framkvæmdir við stækkun golfskálans hafnar, 6. október. Mynd: keilir.is" }],
      eftir: [
        { t: "skref", atridi: [
          { tala: "Samningur", texti: "við Hafnarfjarðarbæ undirritaður vorið 2026", lokid: true },
          { tala: "Skóflustunga", texti: "fyrsta skóflustungan tekin 30. september 2026", lokid: true },
          { tala: "Verklok", texti: "áætluð vorið 2028" },
          { tala: "Lokagreiðsla", texti: "framlag bæjarins að fullu greitt 2029" }] },
        { t: "p", texti: "Ég vil þakka Hafnarfjarðarbæ og ÍBH fyrir gott samstarf, en þessi framkvæmd okkar hefur verið á forgangslista framkvæmda hjá ÍBH undanfarin ár." }] },

    // ───────── Spilið á völlunum ─────────
    { t: "mynd", breidd: "full", stada: "center 50%", src: F + "hvaleyrin-ur-lofti.jpg", alt: "Hvaleyrin úr lofti: völlurinn á nesinu umkringdur sjó og byggð Hafnarfjarðar fyrir ofan.", texti: "Hvaleyrarvöllur" },
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Spilið á völlunum" },
        { t: "p", texti: "Á Hvaleyrarvelli voru leiknir **30.950 hringir** árið 2026. Keilisfélagar léku þar 26.782 þeirra og voru 1.668 talsins, hver þeirra að jafnaði sextán hringi, og miðgildið var þrettán." },
        { t: "p", texti: "Spilið dreifist þó ekki jafnt. Virkustu 10% kylfinganna taka 29% allra rástíma vallarins, og það þarf ekki nema 356 félaga, rúman fimmtung þeirra sem þar spila, til að fylla helming allra rástíma ársins." },
        { t: "p", texti: "Á Sveinskotsvelli er sagan önnur og vöxturinn hraður. Þar hafa leiknir hringir nær tvöfaldast á tveimur árum, úr tæpum 9.000 í rúmlega 17.000." }],
      haegri: [
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "30.950", texti: "hringir á Hvaleyrarvelli" },
          { tala: "1.668", texti: "Keilisfélagar léku á Hvaleyrarvelli" },
          { tala: "16", texti: "hringir á félaga að jafnaði, miðgildið 13" },
          { tala: "356", texti: "félagar fylla helming allra rástíma ársins" }] },
        { t: "h3", texti: "Hverjir taka rástímana?" },
        { t: "skipting", titill: "Virkustu 10% kylfinganna taka 29% rástíma Hvaleyrarvallar", eining: "%", aukastafir: 0, merkiFra: 20, atridi: [{ heiti: "Virkustu 10%", gildi: "29" }, { heiti: "Hin 90%", gildi: "71" }] }] },

    // ───────── Ánægja félagsmanna ─────────
    { t: "hluti", snid: "kort",
      blokkir: [
        { t: "h2", texti: "Ánægðir félagsmenn, en verk að vinna" },
        { t: "p", texti: "Félögum fjölgaði enn á árinu og í lok starfsársins voru þeir **2.340**, en 2.192 árið áður. Alls svöruðu 770 félagsmenn viðhorfskönnuninni, fleiri en árið áður." },
        { t: "p", texti: "Hvaleyrarvöllur fékk sína hæstu einkunn, 4,3, og flatirnar 4,7. Hulduheimsóknir Better Business skiluðu 88,7%, besta árangri frá því mælingar hófust 2018. Og loksins svaraði Hraunið fyrir sig: 43% telja það skemmtilegri helminginn, en 34% Hvaleyrina. Haukur Jónsson yfirvallarstjóri og vallarstarfsfólk eiga miklar þakkir fyrir sitt starf." },
        { t: "tolukort", atridi: [
          { heiti: "Hvaleyrarvöllur", tala: "4,3", texti: "af 5, hæsta einkunn frá upphafi" },
          { heiti: "Flatirnar", tala: "4,7", texti: "af 5" },
          { heiti: "Hulduheimsóknir", tala: "88,7%", texti: "besti árangur frá 2018" },
          { heiti: "Svarendur", tala: "770", texti: "félagsmenn svöruðu könnuninni" }] }],
      vinstri: [
        { t: "h3", texti: "Hvor helmingurinn er skemmtilegri?" },
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "43%", texti: "telja Hraunið skemmtilegri helminginn" },
          { tala: "34%", texti: "telja Hvaleyrina skemmtilegri" }] }],
      haegri: [
        { t: "h3", texti: "Það sem þarf að bæta" },
        { t: "listi", atridi: [
          "**Leikhraðinn** fær 3,5 og hefur lækkað frá 2022, svo þar er sannarlega verk að vinna.",
          "**Teigarnir á Sveinskotsvelli** fá 3,0, lægstu einkunn vallanna, þótt völlurinn sjálfur hafi hækkað þriðja árið í röð. Framkvæmdir eru á fullu við teigana.",
          "**Aðgengi Sveinskotsfélaga** að Hvaleyrarvelli kom oft fram í opnum svörum, og skoða þarf hvernig hægt er að gera þeim auðveldara að bóka sína þrjá rástíma á Hvaleyrarvelli."] }] },

    // ───────── Félagsstarfið ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Félagsstarfið, hjartað í Keili" },
        { t: "p", texti: "Um 130 konur tóku þátt í miðvikudagsmótaröðinni og 95 fóru í haustferðina á Hótel Hamar. Sérstaklega ánægjulegt var að sjá Sveinskotskonum fjölga." },
        { t: "p", texti: "Hjá 65+ hópnum réð veðrið ferðinni í sumar og tvö mót féllu niður, en aukamóti var bætt við í ágúst. Vinamótin við GKG voru á sínum stað. Við unnum á Hvaleyri, en GKG heldur bikarnum eftir samanlagða niðurstöðu." },
        { t: "p", texti: "Veitingasalan undir stjórn Hrefnu Helgadóttur hækkaði í öllum einkunnum könnunarinnar, og viðmót starfsfólks fékk 4,7 af 5. Sala í hópum og veislum tvöfaldaðist á milli ára. Og ef einhver vill vita: 4.140 hamborgarar seldust á árinu." }],
      haegri: [
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "130", texti: "konur í miðvikudagsmótaröðinni" },
          { tala: "95", texti: "konur í haustferðinni" },
          { tala: "4,7", texti: "af 5 fyrir viðmót starfsfólks veitingasölunnar" },
          { tala: "4.140", texti: "hamborgarar seldust á árinu" }] }] },

    // ───────── Framundan ─────────
    { t: "hluti", snid: "dokkt", yfirmerking: "Framundan",
      blokkir: [
        { t: "h2", texti: "Horft fram á veginn" },
        { t: "p", texti: "Stækkun golfskálans verður stærsta verkefni næstu ára. Samhliða heldur undirbúningur áfram að nýju vallarsvæði Keilis og Setbergs á Snókalöndum. Hafnarfjarðarbær hefur sett fjármagn í frumhönnun svæðisins, og við fögnum því að bærinn horfi til lengri tíma og haldi verkefninu gangandi." },
        { t: "p", texti: "Rekstraráætlun 2027 gerir ráð fyrir 55,6 milljóna hagnaði, varfærnari vexti en í ár. Þar vega þyngst aukin útgjöld í viðhald vallanna og hærri vaxtagjöld vegna nýrra lána. Fyrir íþróttastarfið kemur út ný handbók á árinu sem gildir fyrir tímabilið 2028–2032." }] },

    // ───────── Að lokum ─────────
    { t: "hluti", jafnt: true,
      vinstri: [
        { t: "h2", texti: "Að lokum" },
        { t: "p", texti: "Kæru Keilisfélagar," },
        { t: "p", texti: "Árið 2026 sýndi okkur að Keilir getur stækkað án þess að gefa eftir í gæðum. Við höfum aldrei verið fleiri, árangurinn hefur sjaldan verið betri og reksturinn stendur traustum fótum." },
        { t: "tilvitnun", texti: "Takk fyrir árið 2026, og áfram Keilir!" }],
      haegri: [
        { t: "p", texti: "Ég vil þakka:" },
        { t: "listi", atridi: [
          "starfsfólki, fyrir ómetanlegt starf allt árið,",
          "þjálfurum, foreldrum og sjálfboðaliðum, fyrir hjartað og kraftinn,",
          "nefndum og stjórn, fyrir ábyrgð og fagmennsku,",
          "Hafnarfjarðarbæ og samstarfsaðilum okkar, fyrir stuðninginn,",
          "og ykkur félagsmönnum, fyrir þátttöku og trú á klúbbnum."] },
        { t: "undirskrift", nafn: "Guðmundur Örn Óskarsson", titill: "Formaður Keilis" }] },
  ],
};

export default { ...sida, efnisar: "2026" };

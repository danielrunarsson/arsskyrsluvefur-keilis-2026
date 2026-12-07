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
        { t: "p", texti: "Árið 2026 fer í sögubækurnar sem eitt besta ár í sögu Golfklúbbsins Keilis, bæði á vellinum og í rekstrinum. Kylfingur úr Keili vann eitt sterkasta unglingamót heims, við unnum **sex Íslandsmeistaratitla** og reksturinn skilaði **mjög góðum afgangi** sem er mikilvægur grunnur fyrir áframhaldandi uppbyggingu félagsins." },
        { t: "p", texti: "Gríðarleg aukning var á notkun æfingasvæðisins í Hraunkoti, félögum heldur áfram að fjölga á Sveinskotsvelli og biðlistinn á Hvaleyrarvöll lengist. Ánægja félagsmanna hefur aldrei mælst meiri, og framkvæmdir við stækkun golfskálans eru hafnar." },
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
    { t: "hluti", afast: true, jafnt: true, botn: true,
      vinstri: [
        { t: "h2", texti: "Keppnisár sem seint gleymist" },
        { t: "p", texti: "Einn af hápunktum ársins var sannarlega sigur **Ólivers Elís Björnssonar** á R&A Boys' Amateur Championship á Gailes Links. Hann varð fyrstur Íslendinga til að vinna mótið, sem hefur verið haldið frá 1921." },
        { t: "p", texti: "Viku síðar lék hann fyrir lið meginlands Evrópu í Jacques Léglise Trophy, og næsta sumar keppir hann á The Amateur Championship og í lokaúrtökumóti fyrir The Open. Það var gaman að sjá golfskálann fullan af félögum og fólki úr hreyfingunni þegar við tókum á móti honum 18. ágúst." },
        { t: "mynd", stada: "center 50%", src: I + "islandsmeistarar-unglinga.jpg", alt: "Fjórir ungir Íslandsmeistarar með bikara standa saman á flöt á Hvaleyrarvelli; sjórinn í baksýn.", texti: "Íslandsmeistarar unglinga á Hvaleyrarvelli, þar á meðal Elva María Jónsdóttir og Halldór Jóhannsson (15–16 ára). Mynd: golf.is" }],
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
        { t: "p", texti: "Keilisfólk náði 73 verðlaunasætum á skráðum mótum, þar af 26 sigrum, en verðlaunasætin voru 59 í fyrra. Í sveitakeppnum vann karlasveit 50+ 2. deild og leikur í 1. deild næsta sumar, stúlknasveitin 18 ára og yngri tók silfur og karlasveitin brons í 1. deild. Fimm Keilisfélagar eru í landsliðshópi GSÍ, rúmlega fimmtungur hópsins." }] },

    // ───────── Aðsókn í æfingar ─────────
    { t: "hluti", snid: "kort", jafnt: true,
      vinstri: [
        { t: "h2", texti: "Aðsókn í að æfa heldur áfram að vaxa" },
        { t: "p", texti: "Iðkendum sem stunda æfingar allt árið fjölgaði úr 230 í **246** og hefur fjölgað um 55% frá 2021. 86 Keilisleikmenn kepptu á mótaröðum GSÍ, en þeir voru 70 í fyrra. Á unglingamótaröðinni vorum við með flesta eða næstflesta keppendur á öllum sex mótum sumarsins." },
        { t: "p", texti: "Við tókum líka ný skref í samstarfi við nágranna okkar. Börn úr frístundaheimilinu Holtaseli í Hvaleyrarskóla koma nú vikulega og prófa golf sér að kostnaðarlausu, með styrk úr Menntasjóði Hafnarfjarðar. Leikskólabörn úr Vesturkoti koma líka í Hraunkot einu sinni í viku." }],
      haegri: [
        { t: "h3", texti: "Iðkendur Keilis 2021–2026" },
        { t: "arasulur", titill: "Iðkendur Keilis 2021–2026", eining: "iðkendur", aukastafir: 0, skyring: false, atridi: [
          { ar: "2021", gildi: "159" }, { ar: "2022", gildi: "184" }, { ar: "2023", gildi: "199" },
          { ar: "2024", gildi: "211" }, { ar: "2025", gildi: "230" }, { ar: "2026", gildi: "246", aherslu: true }] }],
      eftir: [
        { t: "h3", texti: "Áskoranirnar" },
        { t: "p", texti: "Við viljum gjarnan sjá hærri hlutdeild stúlkna í barna- og unglingastarfi, en hlutur stúlkna er aðeins **23%**. Svo sjáum við að um **17% unglinga** 13–16 ára hætta á milli ára, sem er ekki góð þróun. Vöxturinn í fjölda iðkenda reynir á aðstöðuna til æfinga í Hraunkoti og álag á þjálfarana eykst. Íþróttastarfið hefur sett sér skýr og metnaðarfull markmið fyrir 2027, þar sem meðal annars er stefnt að því að fjölga stúlkum um 30% og draga úr brottfalli unglinga." },
        { t: "p", texti: "Birgir Björn íþróttastjóri, Axel afreks- og yfirþjálfari og allt þjálfarateymið eiga mikinn heiður skilið fyrir starfið. Það sama á við um foreldrana og sjálfboðaliðana, sem eiga hrós skilið fyrir óeigingjarnt framlag í þágu starfsins." }] },

    // ───────── Reksturinn ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Góður rekstur fyrir uppbygginguna framundan" },
        { t: "p", texti: "Rekstrarárið skilaði **63,1 milljón króna hagnaði**, samanborið við 25,9 milljónir í fyrra, en áætlun 2026 gerði ráð fyrir 37,8 milljónum í hagnað. Tekjur jukust um 11% en gjöldin um 4,3%. EBITDA var 84,7 milljónir, sem hefur aldrei verið hærri." },
        { t: "p", texti: "Íslandsmótið 2025 reyndist góð auglýsing fyrir Hvaleyrarvöll og hefur vafalaust haft áhrif á aukin flatargjöld gesta árið 2026, sem hækkuðu um 31%. Tekjur æfingasvæðisins í Hraunkoti jukust um 27% og Hraunkot er orðið mikilvægur tekjupóstur í rekstrinum, sem sýnir mikilvægi fjárfestingarinnar í búnaði sem var gerð árið 2023." },
        { t: "p", texti: "Á árinu 2026 fjárfestum við fyrir 86 milljónir í vélum, velli og húsnæði, greiddum upp yfirdráttinn og lukum árinu með 31 milljón í handbæru fé. Klúbburinn stendur því traustum fótum þegar við nú ráðumst í stærstu framkvæmd síðustu ára." }],
      haegri: [
        { t: "h3", texti: "Hagnaður ársins, m.kr." },
        { t: "arasulur", titill: "Hagnaður 2020–2026, m.kr.", skyring: false, atridi: [
          { ar: "2020", gildi: "12,1" }, { ar: "2021", gildi: "8,1" }, { ar: "2022", gildi: "17,5" }, { ar: "2023", gildi: "8,9" },
          { ar: "2024", gildi: "10,4" }, { ar: "2025", gildi: "25,9" }, { ar: "2026", gildi: "63,1", aherslu: true }] },
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "84,7", texti: "m.kr. EBITDA, aldrei hærri" }] }] },

    // ───────── Golfskálinn ─────────
    { t: "hluti", snid: "dokkt", jafnt: true, midja: true, yfirmerking: "Framkvæmdir",
      vinstri: [
        { t: "h2", texti: "Golfskálinn stækkar" },
        { t: "p", texti: "Fyrsta skóflustungan að stækkun golfskálans var tekin 30. september, en samningur um framkvæmdina við Hafnarfjarðarbæ var undirritaður síðastliðið vor. Á aðalfundi í fyrra veittu félagar stjórninni umboð til að halda viðræðunum áfram, og nú er verkið hafið. Jarðvegsframkvæmdum er lokið og nýlega var skrifað undir verksamning við VEH ehf. um uppsteypuna, sem verður skilað í maí á næsta ári." },
        { t: "p", texti: "Kostnaðaráætlun er 583 milljónir króna. Bærinn greiðir 80%, og hlutur Keilis er 20%, eða um 117 milljónir. Framlag bæjarins dreifist á árin fram til 2029 en í millitíðinni þarf Keilir að fjármagna verkefnið, þar sem reiknað er með að því ljúki vorið 2028." }],
      haegri: [
        { t: "myndband", src: "/myndbond/staekkun-golfskala.mp4", poster: "/myndbond/staekkun-golfskala.webp", texti: "Stækkun golfskálans: hvaðan við komum, hvert við stefnum og hvenær. Myndbandið er án hljóðs; textinn birtist á skjánum." }],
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
        { t: "p", texti: "Á Hvaleyrarvelli voru leiknir tæplega **32.000 hringir** árið 2026. Alls voru 90% rástíma í almennu spili félaga og rástímum sem úthlutað er í mót heldur áfram að fækka. Keilisfélagar léku að jafnaði sextán hringi." },
        { t: "p", texti: "Spilið dreifist þó ekki jafnt. Virkustu 10% kylfinganna taka 29% allra rástíma vallarins, og það þarf ekki nema 369 félaga, rúman fimmtung þeirra sem þar spila, til að fylla helming allra rástíma ársins, en 765 virkustu félagarnir nota 80% rástímanna. Duglegustu kylfingarnir á Hvaleyrarvelli spiluðu tæplega 80 hringi, en þeir duglegustu á Sveinskotsvelli um 110." },
        { t: "p", texti: "Á Sveinskotsvelli er sagan önnur og vöxturinn hraður. Þar hafa leiknir hringir nær tvöfaldast á tveimur árum, úr tæpum 9.000 árið 2024 í rúmlega 17.000 árið 2026." }],
      haegri: [
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "31.939", texti: "hringir á Hvaleyrarvelli" },
          { tala: "1.668", texti: "Keilisfélagar léku á Hvaleyrarvelli" },
          { tala: "16", texti: "hringir á félaga að jafnaði, miðgildið 13" },
          { tala: "369", texti: "félagar fylla helming allra rástíma ársins" }] },
        { t: "h3", texti: "Hverjir taka rástímana?" },
        { t: "skipting", titill: "Virkustu 10% kylfinganna taka 29% rástíma Hvaleyrarvallar", eining: "%", aukastafir: 0, merkiFra: 20, atridi: [{ heiti: "Virkustu 10%", gildi: "29" }, { heiti: "Hin 90%", gildi: "71" }] }] },

    // ───────── Ánægja félagsmanna ─────────
    { t: "hluti", snid: "kort",
      blokkir: [
        { t: "h2", texti: "Ánægðir félagsmenn, en verk að vinna" },
        { t: "p", texti: "Félögum fjölgaði enn á árinu og í lok október voru þeir **2.340**, en 2.192 árið áður. Alls svöruðu 770 félagsmenn viðhorfskönnuninni, fleiri en árið áður." },
        { t: "p", texti: "Hvaleyrarvöllur fékk sína hæstu einkunn, 4,3, og flatirnar 4,7. Hulduheimsóknir Better Business skiluðu 88,7%, besta árangri frá því mælingar hófust 2018. Og loksins svaraði Hraunið fyrir sig: 43% telja það skemmtilegri helminginn, en 34% Hvaleyrina. Haukur Jónsson yfirvallarstjóri og vallarstarfsfólk eiga miklar þakkir fyrir sitt starf, en þeir Benedikt Jónasson og Sveinn Sigurbergsson fá sérstakar þakkir vallarstjóra." },
        { t: "p", texti: "Jákvætt er að sjá mælingar úr Tagmarshal sem sýna að mjög hægum hringjum, meira en hálftíma yfir viðmiði, fækkaði um helming, úr 15% í 7%. Meðalhringurinn styttist líka, úr 4 klst. og 28 mín. í 4 klst. og 23 mín." },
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
          "**Leikhraðinn** fær 3,5 og hefur lækkað frá 2022, svo þar er sannarlega verk að vinna. Fylgja þarf eftir mælingum og vallareftirliti.",
          "**Teigarnir á Sveinskotsvelli** fá 3,0, lægstu einkunn vallanna, þótt völlurinn sjálfur hafi hækkað þriðja árið í röð. Framkvæmdir eru á fullu við teigana.",
          "**Aðgengi Sveinskotsfélaga** að Hvaleyrarvelli kom oft fram í opnum svörum, en skoða þarf hvernig hægt er að gera þeim auðveldara að bóka sína þrjá rástíma á Hvaleyrarvelli."] }],
      eftir: [
        { t: "p", texti: "Einnig er vert að nefna að nýlega var salernið á fyrri níu tekið í gegn og er nú upphitað með heitu vatni, og búið er að panta nýtt hús fyrir salerni sem verður sett niður við 13. teig á Hvaleyrinni." }] },

    // ───────── Félagsstarfið ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Félagsstarfið, hjartað í Keili" },
        { t: "p", texti: "Veitingasalan undir stjórn Hrefnu Helgadóttur hækkaði í öllum einkunnum könnunarinnar, og viðmót starfsfólks fékk 4,7 af 5. Sala í hópum og veislum tvöfaldaðist á milli ára. Og ef einhver vill vita, þá seldust 4.140 hamborgarar á árinu." },
        { t: "p", texti: "Um 130 konur tóku þátt í miðvikudagsmótaröðinni og 95 fóru í haustferðina á Hótel Hamar. Sérstaklega ánægjulegt var að sjá Sveinskotskonum fjölga. Við búum að frábæru kvennastarfi í klúbbnum og sjálfboðaliðarnir sem sjá um þetta starf eiga mikið hrós skilið." },
        { t: "p", texti: "Hjá 65+ hópnum réð veðrið ferðinni í sumar og tvö mót féllu niður, en aukamóti var bætt við í ágúst. Vinamótin við GKG voru á sínum stað. Við unnum á Hvaleyri, en GKG heldur bikarnum eftir samanlagða niðurstöðu. Eldri félögum fjölgar stöðugt og ánægjulegt er að sjá góða umgjörð sjálfboðaliða í þessum hópi." },
        { t: "p", texti: "Tæplega 50 félagar fóru í skemmtilega Keilisferð til Spánar í haust og uppselt var á Jónsmessuna." }],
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
        { t: "p", texti: "Rekstraráætlun 2027, sem verður kynnt á aðalfundi, gerir ráð fyrir minni hagnaði en 2026 og varfærnari vexti en í ár. Stjórnin leggur mikla áherslu á að yfirstandandi framkvæmdir kollvarpi ekki rekstrinum, heldur er lögð til raunhæf áætlun sem byggir nauðsynlegan grunn fyrir uppbygginguna á komandi árum." },
        { t: "p", texti: "Við reiknum með auknum útgjöldum í viðhald vallanna og hærri vaxtagjöldum vegna lántöku á framkvæmdatíma, ásamt því að horfa raunhæft á að eiga fyrir væntanlegum hækkunum á launum, vörum og þjónustu sem reksturinn þarf að bera." },
        { t: "p", texti: "Á nýju ári kemur út ný handbók fyrir íþróttastarfið sem gildir fyrir tímabilið 2028–2032." }] },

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

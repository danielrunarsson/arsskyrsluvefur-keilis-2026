// Íþróttastarf Keilis 2026 – efni frá Birgi Birni Magnússyni íþróttastjóra (skjalið „Íþróttastarf Keilis 2026 –
// efni í ársskýrslu“, uppfært 30. nóvember 2026). Sér skrá svo kaflinn rekist ekki á aðrar breytingar í efnisskránni;
// hún er flutt inn í síðulistann í efni-2025.js og fer óbreytt í efni-2026.js þegar skipt verður um ár.
// Allar síðurnar eru heilsíður (snid: "heilsida") í böndum (`hluti`), sama uppbygging og félagsstarfið,
// kvennastarfið og fjármálin. Hver síða fær sína mynd eða sitt graf í haus. Tafla með `snid: "texti"` = textatafla.

const M = "myndir/ithrottir-2026/";
const KICKER = "Ársskýrsla Keilis 2026 · Íþróttastarf";
const HEIMILD = "Efni: Birgir Björn Magnússon, íþróttastjóri Keilis, skjalið „Íþróttastarf Keilis 2026 – efni í ársskýrslu“.";
const fotur = (texti) => ({ t: "hluti", snid: "fotur", blokkir: [{ t: "p", texti: texti ? `${HEIMILD} ${texti}` : HEIMILD }] });

const sidur = [
  // ───────── Forsíða kaflans ─────────
  {
    slug: "ithrottastarf", kafli: "ithrottir", heiti: "Íþróttastarf Keilis", snid: "heilsida",
    fyrirsogn: "Sögulegt ", fyrirsognSkaletrun: "keppnisár", kicker: KICKER,
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "Árið 2026 var merkilegt keppnisár í sögu Keilis. **Óliver Elí Björnsson** varð fyrstur Íslendinga til að vinna Opna breska áhugamannamót pilta (R&A Boys' Amateur Championship)." },
          { t: "p", texti: "Kylfingar Keilis unnu **sex Íslandsmeistaratitla** í einstaklingskeppni, og Keilir vann báða flokka Íslandsmótsins í holukeppni í fyrsta sinn síðan 2008." },
          { t: "p", texti: "Við þökkum iðkendum, foreldrum, þjálfurum og sjálfboðaliðum fyrir frábært ár." }],
        haegri: [
          { t: "hopur", tala: "246", fyrra: "230", fyrraAr: "2025", eining: "iðkendur", dalkar: 16, texti: "iðkendur í íþróttastarfi Keilis, ein golfkúla á hvern",
            skyringFast: "230 árið 2025", skyringMunur: "16 fleiri í ár",
            lysing: "Iðkendur Keilis voru 246 árið 2026, 16 fleiri en árið 2025 (230). Hver iðkandi er sýndur sem golfkúla." }] },
      { t: "mynd", breidd: "full", stada: "center 0%", src: M + "oliver-eli-bikar.jpg", alt: "Óliver Elí Björnsson í rauðri pólóskyrtu krýpur á golfvelli við hlið stórs silfurbikars.", texti: "Óliver Elí Björnsson með bikarinn eftir sigurinn á R&A Boys' Amateur Championship á Gailes Links. Mynd: The R&A" },

      { t: "hluti", blokkir: [
        { t: "h2", texti: "Árið í tölum" },
        { t: "tolukort", atridi: [
          { heiti: "Iðkendur", tala: "246", texti: "230 árið 2025" },
          { heiti: "Í barna- og unglingastarfi", tala: "213", texti: "194 árið 2025" },
          { heiti: "Börn í Golfleikjaskóla Keilis", tala: "228", texti: "210 árið 2025" },
          { heiti: "Keppendur á mótaröðum GSÍ", tala: "86", texti: "70 árið 2025" },
          { heiti: "Verðlaunasæti á skráðum mótum", tala: "73", texti: "1.–3. sæti, 59 árið 2025" },
          { heiti: "Íslandsmeistaratitlar", tala: "6", texti: "í einstaklingskeppni, 7 árið 2025" },
          { heiti: "Í landsliðshópi GSÍ", tala: "5", texti: "5 árið 2025" },
          { heiti: "Keppendur á Meistaramóti Keilis", tala: "347", texti: "365 árið 2025" }] }] },

      { t: "hluti", snid: "kort",
        blokkir: [
          { t: "h2", texti: "Í þessum kafla" },
          { t: "p", texti: "Íþróttastjóri fer fyrst yfir árið: fjölda iðkenda, samstarf við nágranna okkar, helstu viðburði, áskoranir og markmið. Þar á eftir er sagt frá Íslandsmeisturum, árangri og þátttöku á mótum, sveitakeppnum, eldri kylfingum, landsliðsfólki og Meistaramóti Keilis. Að lokum er fjallað um þjálfarateymið, forvarnir, nefndir og ráð, tilnefningar til Íþróttafólks Hafnarfjarðar og viðurkenningar Keilis." },
          { t: "undirsidur", atridi: [
            { heiti: "Ársskýrsla íþróttastjóra", slug: "ithrottastjori", texti: "Fjöldi iðkenda, samstarf, viðburðir ársins, það sem þarf að bæta og markmiðin fyrir 2027." },
            { heiti: "Íslandsmeistarar 2026", slug: "islandsmeistarar", texti: "Sex Íslandsmeistaratitlar í einstaklingskeppni og báðir flokkar í holukeppni." },
            { heiti: "Árangur á mótum", slug: "arangur", texti: "26 sigrar og 73 verðlaunasæti á skráðum mótum, eitt spjald á hvern kylfing." },
            { heiti: "Þátttaka og meðalskor", slug: "thatttaka", texti: "86 keppendur á mótaröðum GSÍ og meðalskor þriggja bestu í hverjum flokki." },
            { heiti: "Sveitakeppnir", slug: "sveitakeppnir", texti: "Íslandsmót golfklúbba í öllum aldursflokkum, frá 12 ára og yngri upp í 75+." },
            { heiti: "Eldri kylfingar", slug: "eldri-kylfingar", texti: "25 Keilisfélagar á öldungamótaröð LEK, 20 verðlaunasæti og 8 sigrar." },
            { heiti: "Landslið og háskólagolf", slug: "landslid", texti: "Fimm Keilisfélagar í landsliðshópi GSÍ og tveir á leið í háskólagolf vestanhafs." },
            { heiti: "Meistaramót 2026", slug: "meistaramot", texti: "347 keppendur í 26 flokkum og nýir klúbbmeistarar." },
            { heiti: "Þjálfarar, nefndir og ráð", slug: "nefndir-rad", texti: "Þjálfarateymið, forvarnir, íþróttanefnd og foreldraráð." },
            { heiti: "Viðurkenningar og Íþróttafólk Hafnarfjarðar", slug: "ithrottafolk", texti: "Tilnefningar til Íþróttafólks Hafnarfjarðar og viðurkenningar Keilis 2026." }] }] },

      fotur(),
    ]
  },

  // ───────── Ársskýrsla íþróttastjóra ─────────
  {
    slug: "ithrottastjori", kafli: "ithrottir", heiti: "Ársskýrsla íþróttastjóra", snid: "heilsida",
    fyrirsogn: "Aldrei fleiri, ", fyrirsognSkaletrun: "sjaldan betri", kicker: "Ársskýrsla íþróttastjóra 2026",
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "Iðkendum fjölgaði úr 230 í **246** á milli ára, um 7%. Í barna- og unglingastarfi voru 213 iðkendur, samanborið við 194 árið 2025, og 33 iðkendur 18 ára og eldri æfðu með meistaraflokki og fyrsta flokki Keilis." },
          { t: "p", texti: "Golfleikjaskóli Keilis var sóttur af **228 börnum** á aldrinum 6–12 ára, en þau voru 210 árið 2025. Keppnishópur 50+ hélt áfram með vikulegum æfingum og voru 17 kylfingar í hópnum." }],
        haegri: [
          { t: "h3", texti: "Iðkendur Keilis 2021–2026" },
          { t: "arasulur", titill: "Iðkendur Keilis 2021–2026", eining: "iðkendur", aukastafir: 0, skyring: false, atridi: [
            { ar: "2021", gildi: "159" }, { ar: "2022", gildi: "184" }, { ar: "2023", gildi: "199" },
            { ar: "2024", gildi: "211" }, { ar: "2025", gildi: "230" }, { ar: "2026", gildi: "246", aherslu: true }] },
          { t: "p", texti: "Iðkendur með greidd æfingagjöld, án golfleikjaskóla. Heimild: Ársskýrsla 2025 (2021–2025) og Abler (2026)." }] },

      { t: "hluti", afast: true, jafnt: true,
        vinstri: [
          { t: "h2", texti: "Stúlkum fjölgar hægar en drengjum" },
          { t: "p", texti: "Stúlkur hafa verið 28–32% barna í Golfleikjaskólanum frá 2022. Í barna- og unglingastarfinu er hlutfallið lægra: 49 af 213 iðkendum voru stúlkur árið 2026 (23%), og í Abler hefur það verið á bilinu 23–28% frá 2022." },
          { t: "p", texti: "Fjölgun stúlkna hefur ekki haldið í við fjölgun drengja: í Golfleikjaskólanum fjölgaði stúlkum úr 45 í 65 frá 2022 en drengjum úr 105 í 163. Markmið næsta árs er því að hækka hlutfall stúlkna." }],
        haegri: [
          { t: "sulur", titill: "Börn í Golfleikjaskóla Keilis 2021–2026", eining: "börn", atridi: [
            { heiti: "2021 · 39% stúlkur", gildi: "175", hlutfall: "39% stúlkur", pct: 76.8 },
            { heiti: "2022 · 30% stúlkur", gildi: "150", hlutfall: "30% stúlkur", pct: 65.8 },
            { heiti: "2023 · 32% stúlkur", gildi: "170", hlutfall: "32% stúlkur", pct: 74.6 },
            { heiti: "2024 · 28% stúlkur", gildi: "212", hlutfall: "28% stúlkur", pct: 93 },
            { heiti: "2025 · 29% stúlkur", gildi: "213", hlutfall: "29% stúlkur", pct: 93.4 },
            { heiti: "2026 · 29% stúlkur", gildi: "228", hlutfall: "29% stúlkur", pct: 100, aherslu: true }] },
          { t: "p", texti: "Einstök börn eftir skráningarári samkvæmt Abler. Ársskýrsla 2025 taldi 210 börn það ár." }] },

      { t: "hluti", snid: "kort",
        blokkir: [
          { t: "h2", texti: "Í góðu sambandi við nágrannana" },
          { t: "p", texti: "Keilir er í góðu sambandi við nágranna sína. Bæði leikskólinn Vesturkot og Hvaleyrarskóli eru í næsta nágrenni við klúbbinn, og börn úr báðum skólum koma nú reglulega til okkar í golf." }],
        vinstri: [
          { t: "h3", texti: "Leikskólagolf" },
          { t: "p", texti: "Leikskólagolf Keilis fór fram einu sinni í viku í Hraunkoti árið 2026. Það var fjörugt og skemmtilegt, og börnin lærðu að leika sér á golfvellinum. Tímabilið 2025–2026 voru iðkendur 17 í tveimur hópum." },
          { t: "p", texti: "Nýr árgangur hófst í haust: 14 börn úr leikskólanum Vesturkoti koma á þriðjudagsmorgnum með tveimur kennurum og verða vikulega fram á sumar. Leikskólagolf er ekki talið með í iðkendafjöldanum hér að ofan." }],
        haegri: [
          { t: "h3", texti: "Golfklúbbur í Holtaseli" },
          { t: "p", texti: "Í haust hófst samstarfsverkefni Keilis og frístundaheimilisins Holtasels í Hvaleyrarskóla. Einu sinni í viku koma börn á aldrinum 6–10 ára úr frístundinni yfir í Keili með starfsmönnum Holtasels, og þar tekur þjálfari frá klúbbnum á móti þeim og kennir þeim golf í um klukkustund." },
          { t: "p", texti: "Markmiðið er að auka fjölbreytni í frístundastarfinu og gefa börnum tækifæri til að prófa golf án endurgjalds, bæði þeim sem æfa aðrar íþróttir og þeim sem stunda engar tómstundir. Hugmyndin kviknaði á fundi um samstarf skóla og íþróttafélaga í hverfinu á Ásvöllum í janúar." },
          { t: "p", texti: "Verkefnið hlaut **500.000 kr. styrk** úr nýjum Menntasjóði Hafnarfjarðar, til kaupa á kylfum og búnaði og til þjálfunar, og nær yfir skólaárið 2026–2027. Í desember munu þjálfararnir heimsækja krakkana í Hvaleyrarskóla og halda með þeim pizzupartý til að gera upp fyrstu önnina." }] },

      { t: "hluti", afast: true, jafnt: true,
        blokkir: [
          { t: "h2", texti: "Þátttaka og árangur" }],
        vinstri: [
          { t: "p", texti: "86 Keilisleikmenn kepptu á mótaröðum GSÍ árið 2026, samanborið við 70 árið 2025 og 63 árið 2024. Mest var fjölgunin á Golf 14, þar sem drengjum fjölgaði úr 14 árið 2025 í 29. Á unglingamótaröðinni voru 23 Keilisleikmenn (17 piltar og 6 stúlkur) og 27 á mótaröð þeirra bestu (20 karlar og 7 konur)." },
          { t: "p", texti: "Á unglingamótaröðinni var Keilir með flesta eða næstflesta keppendur á öllum sex mótum sumarsins: flesta allra klúbba á fyrsta mótinu í Þorlákshöfn og jafnmarga og GKG á öðru mótinu í Mosfellsbæ." },
          { t: "p", texti: "Innanfélagsmótaröð barna og unglinga með Golfklúbbnum Oddi hélt áfram með fimm mótum, tveimur á Sveinskotsvelli og þremur á Ljúflingsvelli. Keppt var í flokkum 10, 12, 14 og 18 ára og yngri, og 18 ára flokkurinn var nýr í ár. Á hverju móti kepptu 36–48 krakkar, og alls tók 91 krakki þátt í mótaröðinni. Keiliskrakkarnir voru 54, samanborið við 40 árið 2025, og 37 komu úr Oddi. Auk þess hélt Keilir Golf 14 Sveinskotsmótið um miðjan júlí, og þar kepptu 40 krakkar úr átta klúbbum." },
          { t: "p", texti: "Guðrún Brá Björgvinsdóttir hafði þátttökurétt á LET Evrópumótaröðinni eftir að hafa endað í 3. sæti á lokaúrtökumótinu í Marokkó í desember 2025. Hún keppti á sjö LET-mótum og einu á LET Access árið 2026, meðal annars Investec SA Women's Open, Amundi German Masters og Lalla Meryem Cup, en komst ekki í gegnum niðurskurð á þeim. Í febrúar varð hún jöfn í 3. sæti á NTT Data Ladies Pro-Am á Fancourt í Suður-Afríku." }],
        haegri: [
          { t: "p", texti: "Stærsta afrek ársins var sigur **Ólivers Elís Björnssonar** á R&A Boys' Amateur Championship á Gailes Links. Hann varð fyrstur Íslendinga til að vinna mótið og var viku síðar valinn í lið meginlands Evrópu í Jacques Léglise Trophy (nánar á síðunni um Íþróttafólk Hafnarfjarðar). Alls vann Keilisfólk 26 sigra á skráðum mótum og náði 73 verðlaunasætum; árið 2025 voru verðlaunasætin 59." },
          { t: "p", texti: "Á unglingamótaröðinni náði Keilisfólk 18 verðlaunasætum, þar af sex sigrum. Á fyrsta mótinu, í Þorlákshöfn, komust 14 Keilisleikmenn í gegnum niðurskurð, flestir allra klúbba, og Keilir fékk flest verðlaunasæti. Á öðru mótinu, í Mosfellsbæ, komust 17 Keilisleikmenn í gegnum niðurskurð, flestir allra klúbba. Á Icewear-bikarnum hjá GKG komust 14 Keilisleikmenn í gegnum niðurskurð og Keilisfólk náði þremur verðlaunasætum, þar á meðal sigri Elvu Maríu Jónsdóttur. Á Akureyri í júlí vann Kristín María Valsdóttir sinn fyrsta sigur á mótaröðinni." },
          { t: "p", texti: "Hápunkturinn var Íslandsmót unglinga í höggleik á Hvaleyrarvelli í ágúst. Þar komust allir 18 keppendur Keilis í gegnum niðurskurð, flestir allra klúbba, og Keilisfólk náði fjórum verðlaunasætum og tveimur Íslandsmeistaratitlum, fleiri titlum en nokkur annar klúbbur. Á lokamótinu, N1-mótinu hjá GR í september, náði Keilisfólk aftur fjórum verðlaunasætum, þeim næstflestu á eftir GKG." },
          { t: "mynd", stada: "center 20%", src: M + "mottaka-oliver-eli.jpg", alt: "Maður í jakkafötum afhendir Óliver Elí blómvönd í golfskálanum; á skjá í bakgrunni er mynd af golfvelli.", texti: "Móttaka fyrir Óliver Elí í golfskála Keilis 18. ágúst. Húsið var fullt. Mynd: keilir.is" }] },

      { t: "hluti", snid: "kort",
        blokkir: [
          { t: "h2", texti: "Æfingagjöld og æfingatími" },
          { t: "p", texti: "Æfingagjöld í barna- og unglingastarfi Keilis hafa hækkað um 9–48% á mánuð frá 2022, mest hjá elstu iðkendunum. Á sama tíma hafa æfingar hvers hóps lengst, og með nýju skipulagi frá 2026 nýtist aðstaðan betur." },
          { t: "p", texti: "Í æfingagjaldinu er félagsgjald í Keili og tvær golfæfingar í viku með PGA-þjálfurum. Öll verð eru listaverð úr Abler, áður en systkinaafsláttur og frístundastyrkur eru dregnir frá." }],
        vinstri: [
          { t: "h3", texti: "Þróun æfingagjalda 2022–2026/27" },
          { t: "p", texti: "Mánaðarverð fyrir U16–U18 hefur hækkað úr 6.900 kr. árið 2022 í **10.200 kr.**, eða um 48%. Hjá U12–U14 er hækkunin 28% og hjá U8–U10 9%." },
          { t: "p", texti: "Árið 2022 greiddu allir aldurshópar sama gjald, 65.000 kr. Síðan hefur verið greitt eftir aldri. Árið 2023 var mánaðarverðið lægst fyrir yngstu iðkendurna, 5.300 kr., og frá því nemur hækkunin 42%." },
          { t: "p", texti: "Heildargjald 2026/27 (2. nóvember 2026 – 24. september 2027) er 80.500 kr. fyrir U8–U10, 94.000 kr. fyrir U12–U14 og 109.700 kr. fyrir U16–U18." }],
        haegri: [
          { t: "h3", texti: "Æfingagjald á mánuð, þúsundir króna" },
          { t: "linurit", titill: "Æfingagjald á mánuð eftir aldurshópum 2022–2026/27, þúsundir króna", eining: "þús. kr.", aukastafir: 1, skref: 2,
            ar: ["2022", "2023", "2024", "2025", "2026", "2026/27"],
            radir: [
              { heiti: "U16–U18", gildi: ["6,9", "6,7", "7,9", "8,5", "9,8", "10,2"] },
              { heiti: "U12–U14", gildi: ["6,9", "6,7", "7,9", "8,5", "8,6", "8,8"] },
              { heiti: "U8–U10", gildi: ["6,9", "5,3", "6,0", "6,2", "6,9", "7,5"] }],
            athugasemd: "Heimild: Abler, sótt 7. desember 2026. Heildarverð hvers tímabils deilt með fjölda mánaða í því (8,7–11,3 mánuðir), námundað að næstu 100 kr. Árið 2026 er miðað við ódýrara verðið í hverjum aldurshópi (U12 og U16). Golfleikjaskóli, sumarnámskeið og stök haust- og sumargjöld eru ekki talin með." }] },

      { t: "hluti", afast: true, jafnt: true,
        vinstri: [
          { t: "h3", texti: "Lengri æfingar á færri klukkustundum" },
          { t: "p", texti: "Með nýju skipulagi sem sett var á laggirnar 2026 æfa margir æfingahópar nú á sama tíma. Þótt iðkendum hafi fjölgað og æfingatími hvers æfingahóps hafi lengst tekur íþróttastarfið nú færri klukkustundir undir æfingar sínar en áður. Ástæðan er betri nýting á aðstöðunni." },
          { t: "p", texti: "Í vetrarviku 2024 tóku almennar golfæfingar **15,7 klukkustundir** í vikuáætlun en **10,3 klukkustundir** veturinn 2026/27, sem er þriðjungi færri. Í sumarviku fór talan úr 17,8 klukkustundum árið 2025 í 8,3 árið 2026. Á sama tíma fær hver iðkandi lengri æfingar en áður:" },
          { t: "tafla", snid: "texti", titill: "Lengd golfæfinga og æfingatími á viku 2022–2026/27", dalkar: ["Ár", "Lengd golfæfingar", "Golfæfingar á viku"], radir: [
            ["2022", "50 mín.", "1,7–2,5 klst."],
            ["2023", "50 mín.", "1,7–2,5 klst."],
            ["2024", "50 mín.", "1,7–2,5 klst."],
            ["2025", "50–60 mín.", "1,7–2 klst."],
            ["2026", "80–90 mín.", "2,7–3 klst."],
            ["2026/27", "80–90 mín.", "2,7–3 klst."]] }],
        haegri: [
          { t: "h3", texti: "Klukkustundir æfinga í vetrarviku" },
          { t: "arasulur", titill: "Klukkustundir á viku þar sem einhver æfingahópur er á almennri golfæfingu, vetrarvika 2022–2026/27", eining: "klst.", aukastafir: 1, allarTolur: true, skyring: false, atridi: [
            { ar: "2022", gildi: "9,2" }, { ar: "2023", gildi: "11,7" }, { ar: "2024", gildi: "15,7" },
            { ar: "2025", gildi: "15,2" }, { ar: "2026", gildi: "8,3", aherslu: true }, { ar: "2026/27", gildi: "10,3", stutt: "’26/27", aherslu: true }] },
          { t: "p", texti: "Ein vetrarvika (febrúar) hvers árs úr dagatali Abler; veturinn 2026/27 er vikan 30. nóvember – 6. desember 2026. Nýtt skipulag tók gildi 2026 (gylltar súlur). Mót, fundir, fjölskyldugolf, styrktarþjálfun og afreksþjálfun eru ekki talin með." }] },

      { t: "mynd", breidd: "full", stada: "center 45%", src: M + "aefingaferd-spann.jpg", alt: "Um fjörutíu iðkendur Keilis í dökkum fötum stilla sér upp á golfvelli á Spáni, með pálmatré og hótel í baksýn.", texti: "Iðkendur Keilis í æfingaferðinni á Spáni í vor. Mynd: keilir.is" },

      { t: "hluti", afast: true, jafnt: true,
        blokkir: [
          { t: "h2", texti: "Viðburðir ársins" },
          { t: "listi", atridi: [
            "Keppnisferð á **Global Junior Golf** í Portúgal (PGA Aroeira) í lok mars, þar sem Óliver Elí varð í 2. sæti á fyrra mótinu og 4. sæti á því seinna. Tólf iðkendur Keilis tóku þátt (13 árið 2025).",
            "**Æfingaferðir til Spánar** strax í kjölfarið: 39 iðkendur fóru til Costa Ballena ásamt 27 foreldrum og 16 iðkendur til Fairplay, alls 55 iðkendur (51 árið 2025).",
            "Keilir hélt **Hvaleyrarbikarinn** (17.–19. júlí), Íslandsmót unglinga 15–18 ára í höggleik (20.–22. ágúst), fyrsta keppnisdag Íslandsmóts golfklúbba 12 ára og yngri á Sveinskoti og Golf 14 Sveinskotsmótið (14. júlí).",
            "**Móttaka** var haldin í golfskálanum fyrir Óliver Elí 18. ágúst og var húsið fullt."] }],
        vinstri: [
          { t: "h3", texti: "Álfagaldur" },
          { t: "p", texti: "Álfagaldur, uppskeruhátíð barna- og unglingastarfsins, fór fram á Sveinskotsvelli 15. september. Tæplega 70 krakkar úr U8–U14 kepptu í tíu blönduðum liðum á tíu stöðvum með golfi og þrautum, til dæmis risadræver, ljósmyndastöð og púttpartýi, og 21 foreldri stóð vaktina í sjálfboðavinnu." },
          { t: "p", texti: "Deginum lauk með grilli og verðlaunaafhendingu í Hraunkoti, þar sem verðlaun voru veitt fyrir flesta fugla, flottustu liðsmyndina og flottasta liðsnafnið. Golfklúbburinn Keilir, Arion banki og Par Golf lögðu til verðlaun." },
          { t: "mynd", src: M + "alfagaldur.jpg", alt: "Krakkar mynda mannlegan pýramída á grasi við Sveinskotsvöll; Hafnarfjörður í baksýn.", texti: "Krakkar á Álfagaldri á Sveinskotsvelli. Mynd: sjálfboðaliði" }],
        haegri: [
          { t: "h3", texti: "Riddarinn" },
          { t: "p", texti: "Riddarinn er keppni núverandi, verðandi og fyrrverandi meistaraflokkskylfinga Keilis, sem skiptast í yngra og eldra lið. Leikið er að hætti Ryder-bikarsins, með betri bolta og tvímenningi, og mótið var fyrst leikið árið 1987." },
          { t: "p", texti: "Riddarinn var leikinn laugardaginn 26. september í einstaklega góðu veðri. Þrjátíu og sex kylfingar tóku þátt, 18 í hvoru liði. Henning Darri Þórðarson var fyrirliði eldra liðsins og Hjalti Jóhannsson liðsstjóri þess yngra. Gamlar stórstjörnur létu sjá sig í eldra liðinu, sem vann þriðja árið í röð." },
          { t: "mynd", src: M + "riddarinn.jpg", alt: "Um fjörutíu kylfingar, sitjandi og standandi, í hópmynd á grasbrekku við golfvöllinn.", texti: "Keppendur og liðsstjórar í Riddaranum 2026. Mynd: sjálfboðaliði" }] },

      { t: "hluti", snid: "dokkt", yfirmerking: "Áskoranir",
        blokkir: [
          { t: "h2", texti: "Það sem við þurfum að bæta" },
          { t: "p", texti: "Árið gekk vel, en nokkur atriði þurfa að batna á næstu árum:" },
          { t: "listi", atridi: [
            "**Stúlkur í lægra hlutfalli.** Fjölgun stúlkna hefur ekki haldið í við fjölgun drengja. Stúlkur eru 49 af 213 iðkendum í barna- og unglingastarfi, eða 23%, og konum og stúlkum á mótaröðum GSÍ fækkaði úr 21 í 20 milli ára. Við þurfum sérstakt átak til að fá fleiri stúlkur í golfið og halda þeim.",
            "**Brottfall unglinga.** Alls hættu 17,2% iðkenda á aldrinum 13–16 ára milli ára. Markmið okkar er að lækka það í 10%.",
            "**Vöxturinn reynir á aðstöðu og þjálfara.** Iðkendum hefur fjölgað um 55% frá 2021 og á almennum æfingum eru allt að 12 iðkendur á hvern þjálfara. Aðstaðan í Hraunkoti og þjálfarateymið þurfa að vaxa með.",
            "**Kostnaður fjölskyldna.** Keppnis- og landsliðsferðir erlendis eru dýrar fyrir fjölskyldur, og börnin missa úr skóla á meðan.",
            "**Óljós viðmið fyrir afreksstig.** Forgjöf er orðin ótraustur mælikvarði á getu afrekskylfinga. Almennum hringjum í forgjöf afreks- og meistaraflokkskylfinga hefur fjölgað. Þeir eru leiknir við ólíkar aðstæður og segja minna um getu í keppni. Viðmiðin sem við notum til að raða kylfingum í stig og hópa eru því illa skilgreind.",
            "**Óskýr einstaklingsþjálfun.** Í afrekshópum og meistaraflokki er ekki nógu skýrt hvaða gögnum er safnað um hvern kylfing og hvaða mælingar eru gerðar. Það er heldur ekki skýrt hvernig niðurstöðurnar nýtast í þjálfun hans."] }] },

      { t: "hluti", afast: true, jafnt: true,
        blokkir: [
          { t: "h2", texti: "Aðstaða og framkvæmdir" },
          { t: "p", texti: "Fyrsta skóflustungan að stækkun golfskálans var tekin 30. september og samningur um framkvæmdir undirritaður. Keilir og Golfklúbburinn Setberg undirbúa einnig nýtt golfsvæði á Snókalöndum. Á árinu breyttum við fundarsalnum á efri hæð Hvalalaugarinnar í styrktarherbergi, svo iðkendur hafa nú aðstöðu til styrktaræfinga á staðnum." }],
        vinstri: [
          { t: "mynd", src: M + "styrktarherbergi.jpg", alt: "Styrktarherbergi með viðargólfi: lyftingarekki, lóð og handlóð á standi og sjónvarpsskjár á vegg.", texti: "Nýja styrktarherbergið á efri hæð Hvalalaugarinnar. Mynd: Birgir Björn Magnússon" }],
        haegri: [
          { t: "mynd", src: M + "skoflustunga-skalinn.jpg", alt: "Þrír menn standa í golfskálanum við fána Keilis; einn þeirra lyftir skóflu á loft.", texti: "Frá athöfninni við fyrstu skóflustunguna að stækkun golfskálans, 30. september." }] },

      { t: "hluti", afast: true, jafnt: true, kort: true,
        vinstri: [
          { t: "h2", texti: "Stefna og markmið" },
          { t: "p", texti: "Meginmarkmið íþróttastarfs Keilis er að gefa öllum jöfn tækifæri til að stunda golf, hvort sem stefnan er að hafa gaman með vinum eða að keppa á meðal þeirra bestu. Starfið byggir á þremur gildum: **vellíðan, virðingu og framsækni**." },
          { t: "p", texti: "Vellíðan þýðir að iðkendum líði vel í golfinu og vilji halda áfram. Virðing sést í framkomu innan vallar sem utan, gagnvart félögum, þjálfurum, mótherjum og vellinum. Framsækni þýðir að við setjum okkur markmið, mælum hvort við náum þeim og lærum af því sem gengur ekki." },
          { t: "p", texti: "Vorið 2027 förum við í þrjár æfingaferðir: eina fyrir 14 ára og yngri, aðra fyrir 15–18 ára og þá þriðju fyrir meistaraflokk. Ferðir yngri iðkenda verða vikuna eftir páskafrí, að öllum líkindum á Costa Ballena og Novo Sancti Petri." },
          { t: "p", texti: "Árið 2027 kemur út ný handbók fyrir íþróttastarf Keilis, sem tekur við af núverandi handbók þegar hún rennur út í lok árs 2027. Nýja handbókin er skrifuð af nýju þjálfarateymi, og í henni verða áherslubreytingar síðustu ára festar í sessi fyrir tímabilið 2028–2032." }],
        haegri: [
          { t: "h3", texti: "Markmiðin fyrir 2027" },
          { t: "p", texti: "Út frá því sem tölur síðustu ára sýna okkur:" },
          { t: "listi", atridi: [
            "**Hærra hlutfall stúlkna.** Fjölga stúlkum um 30%: í barna- og unglingastarfi úr 49 í 64 og konum og stúlkum á mótaröðum GSÍ úr 20 í 26. Þannig viljum við hækka hlutfall stúlkna, sem nú er 23% í barna- og unglingastarfi.",
            "**Minna brottfall.** Lækka brottfall 13–16 ára úr 17,2% í undir 15%, á leiðinni að 10%.",
            "**Þjálfun.** Allir í þjálfarateyminu ljúki að minnsta kosti Þjálfaranámskeiði ÍSÍ 1. stigi (tíu af tólf í ár).",
            "**Halda áfram á unglingamótaröðinni.** Unglingarnir náðu lægsta meðalskori og flestum verðlaunasætum síðustu sex ára. Markmiðið er að halda því stigi þegar stór hópur færist upp í flokk 17–18 ára.",
            "**Sanngjörn flokkun eftir getu.** Að finna sanngjarna leið til að flokka kylfinga eftir getu. Hún á að byggja á árangri við sömu leikaðstæður, t.d. skori á mótum og mótaröðum, frekar en á forgjöf einni saman.",
            "**Skilgreind gögn og einstaklingsáætlanir.** Að skilgreina nákvæmlega hvaða gögnum við söfnum og hvaða mælingar við gerum á afreks- og meistaraflokkskylfingum. Hver kylfingur fær síðan áætlun um hvernig hann bætir þær mælingar."] }] },

      { t: "hluti", snid: "dokkt", yfirmerking: "Lokaorð",
        blokkir: [
          { t: "h2", texti: "Áfram Keilir!" },
          { t: "p", texti: "Við höfum aldrei verið fleiri og árangurinn hefur sjaldan verið betri. Nú er verkefnið að tryggja að allir finni sér stað í starfinu og að við vöxum án þess að gefa eftir í gæðum." },
          { t: "undirskrift", nafn: "Birgir Björn Magnússon", titill: "Íþróttastjóri Keilis", mynd: "myndir/portrett/birgir-bjorn-magnusson.jpg", alt: "Birgir Björn Magnússon brosandi í hvítri Keilispeysu." }] },

      fotur(),
    ]
  },

  // ───────── Íslandsmeistarar ─────────
  {
    slug: "islandsmeistarar", kafli: "ithrottir", heiti: "Íslandsmeistarar 2026", snid: "heilsida",
    fyrirsogn: "Sex ", fyrirsognSkaletrun: "Íslandsmeistaratitlar", kicker: KICKER,
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "Keilir vann **sex Íslandsmeistaratitla** í einstaklingskeppni árið 2026. Guðrún Brá vann tvöfalt og varð Íslandsmeistari í höggleik í fimmta sinn. Árið 2025 voru titlarnir sjö." },
          { t: "p", texti: "Auk þess vann Óliver Elí Björnsson R&A Boys' Amateur Championship á Gailes Links á 37. holu gegn Ludwig Libera frá Svíþjóð." }],
        haegri: [
          { t: "mynd", src: M + "gudrun-bra-islandsmeistari.jpg", alt: "Guðrún Brá Björgvinsdóttir brosir og lyftir Íslandsmeistarabikarnum hátt á loft á golfvelli.", texti: "Guðrún Brá Björgvinsdóttir með Íslandsmeistarabikarinn 2026. Mynd: mbl.is" }] },

      { t: "hluti", blokkir: [
        { t: "h2", texti: "Íslandsmeistarar Keilis 2026" },
        { t: "sveitir", samantekt: false, atridi: [
          { keppni: "Íslandsmótið í holukeppni", stadur: "Urriðavöllur", dags: "19.–21. júní", sveitir: [
            { heiti: "Guðrún Brá Björgvinsdóttir", saeti: 1, merki: "Meistaraflokkur kvenna", texti: "Efst eftir höggleikshlutann og vann Heiðu Rakel Rafnsdóttur (GM) í úrslitum. Þriðji titillinn (2017, 2021, 2026)." }] },
          { keppni: "Íslandsmótið í holukeppni", stadur: "Hólmsvöllur í Leiru", dags: "19.–21. júní", sveitir: [
            { heiti: "Birgir Björn Magnússon", saeti: 1, merki: "Meistaraflokkur karla", texti: "Jafnt eftir 18 holur í úrslitaleiknum; vann Guðmund Ágúst Kristjánsson (GR) með fugli á fyrstu holu bráðabana. Fyrsti titill hans." }] },
          { keppni: "Íslandsmótið í golfi", stadur: "Korpúlfsstaðir", dags: "6.–9. ágúst", sveitir: [
            { heiti: "Guðrún Brá Björgvinsdóttir", saeti: 1, merki: "Meistaraflokkur kvenna", texti: "283 högg, 1 undir pari, og vann með 5 höggum. Fimmti titillinn í höggleik (2018, 2019, 2020, 2025, 2026); fór fram úr föður sínum, Björgvini Sigurbergssyni, og er næstsigursælasta konan í sögu mótsins." }] },
          { keppni: "Íslandsmót eldri kylfinga", stadur: "Kiðjaberg", dags: "16.–18. júlí", sveitir: [
            { heiti: "Þórdís Geirsdóttir", saeti: 1, merki: "Konur 50+", texti: "Varði titilinn á 249 höggum (81-86-82) og vann með 3 höggum. Ragnheiður Sigurðardóttir (GK) varð önnur." }] },
          { keppni: "Íslandsmót unglinga í höggleik", stadur: "Hvaleyrarvöllur", dags: "20.–22. ágúst", sveitir: [
            { heiti: "Halldór Jóhannsson", saeti: 1, merki: "Piltar 15–16 ára", texti: "Vann með einu höggi á 223 höggum. Lék 67 högg á Íslandsmótinu í golfi, aðeins 15 ára." },
            { heiti: "Elva María Jónsdóttir", saeti: 1, merki: "Stúlkur 15–16 ára", texti: "229 högg (76-75-78) og vann með 18 höggum. Einnig stigameistari ársins." }] }] }] },

      { t: "hluti", afast: true, jafnt: true,
        vinstri: [
          { t: "mynd", src: M + "gudrun-bra-holukeppni.jpg", alt: "Guðrún Brá Björgvinsdóttir í ljósblárri peysu heldur á bikar og blómvendi á golfvelli umkringdum skógi.", texti: "Guðrún Brá Björgvinsdóttir, Íslandsmeistari í holukeppni 2026. Mynd: keilir.is" },
          { t: "mynd", src: M + "islandsmot-eldri.jpg", alt: "Sjö verðlaunahafar með bikara og blómvendi standa í röð á golfvelli á Kiðjabergi.", texti: "Verðlaunahafar á Íslandsmóti eldri kylfinga á Kiðjabergi. Þórdís Geirsdóttir varði titilinn í flokki kvenna 50+. Mynd: golf.is" }],
        haegri: [
          { t: "mynd", src: M + "birgir-bjorn-holukeppni.jpg", alt: "Birgir Björn Magnússon stendur á flöt með bikar og blómvönd; fánar mótsins og hafið í baksýn.", texti: "Birgir Björn Magnússon, Íslandsmeistari í holukeppni 2026. Mynd: keilir.is" }] },

      { t: "mynd", breidd: "full", stada: "center 40%", src: M + "islandsmeistarar-unglinga.jpg", alt: "Fjórir ungir Íslandsmeistarar með bikara standa saman á Hvaleyrarvelli.", texti: "Íslandsmeistarar á Íslandsmóti unglinga í höggleik á Hvaleyrarvelli, þar á meðal Elva María Jónsdóttir og Halldór Jóhannsson (15–16 ára). Mynd: golf.is" },

      fotur(),
    ]
  },

  // ───────── Árangur á mótum ─────────
  {
    slug: "arangur", kafli: "ithrottir", heiti: "Árangur á mótum", snid: "heilsida",
    fyrirsogn: "73 ", fyrirsognSkaletrun: "verðlaunasæti", kicker: KICKER,
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "Keilisfólk náði **73 verðlaunasætum** (1.–3. sæti) á skráðum mótum 2026, þar af **26 sigrum**. Árið 2025 voru verðlaunasætin 59." },
          { t: "p", texti: "Til að bera saman við fyrri ár eru í grafinu aðeins talin höggleiksmót á mótaröð þeirra bestu og unglingamótaröðinni. Þar náði Keilisfólk 23 verðlaunasætum í ár, fleiri en nokkurt ár frá 2021, og 18 þeirra komu á unglingamótaröðinni." }],
        haegri: [
          { t: "h3", texti: "Verðlaunasæti í höggleiksmótum GSÍ" },
          { t: "arasulur", titill: "Verðlaunasæti Keilisfólks í höggleiksmótum á mótaröð þeirra bestu og unglingamótaröðinni 2021–2026", eining: "verðlaunasæti", aukastafir: 0, skyring: false, atridi: [
            { ar: "2021", gildi: "10" }, { ar: "2022", gildi: "9" }, { ar: "2023", gildi: "11" },
            { ar: "2024", gildi: "9" }, { ar: "2025", gildi: "17" }, { ar: "2026", gildi: "23", aherslu: true }] },
          { t: "p", texti: "Unglingamótaröðin 2021–2026: 5, 2, 4, 7, 14 og 18 sæti. Mótaröð þeirra bestu: 5, 7, 7, 2, 3 og 5. Heimild: GolfBox." }] },

      { t: "hluti", afast: true, jafnt: true,
        vinstri: [
          { t: "mynd", src: M + "lexus-bikarinn.jpg", alt: "Tveir verðlaunahafar með bikara, blómvendi og verðlaunaskjöl fyrir framan auglýsingaskilti Lexus-bikarsins.", texti: "Verðlaunahafar á Lexus-bikarnum hjá GKG. Daníel Ísak Steinarsson vann þar sinn fyrsta sigur á mótaröð þeirra bestu. Mynd: keilir.is" }],
        haegri: [
          { t: "mynd", stada: "center 0%", src: M + "golf14-sveinskot.jpg", alt: "Þrjú börn með verðlaunapeninga um hálsinn standa saman innandyra og ungur maður í derhúfu við hlið þeirra.", texti: "Verðlaunahafar á Golf 14 Sveinskotsmótinu 14. júlí. Mynd: keilir.is" }] },

      { t: "hluti", blokkir: [
        { t: "h2", texti: "Öll verðlaunasæti Keilisfólks 2026" },
        { t: "p", texti: "Sætin eru tekin úr GolfBox og, þar sem þau finnast ekki þar, úr fréttum. Þegar keppt er bæði í aldursflokki og sameinuðum flokki (t.d. 15–18 ára) er aðeins aldursflokkurinn talinn, og Meistaramót Keilis telst ekki með enda hefur það sinn eigin kafla." },
        { t: "sveitir", snid: "thett", samantekt: false, atridi: [
          { flokkur: "Mótaröð þeirra bestu og Íslandsmót", keppni: "Guðrún Brá Björgvinsdóttir", stadur: "3 sigrar · 4 verðlaunasæti", sveitir: [
            { heiti: "Íslandsmótið í holukeppni", saeti: 1, merki: "Meistaraflokkur kvenna", texti: "19.–21. júní · Urriðavöllur" },
            { heiti: "Hvaleyrarbikarinn (GSÍ)", saeti: 1, merki: "Kvennaflokkur", texti: "17.–19. júlí · Hvaleyrarvöllur" },
            { heiti: "Íslandsmótið í golfi", saeti: 1, merki: "Konur", texti: "6.–9. ágúst · Korpúlfsstaðavöllur" },
            { heiti: "Stigalisti GSÍ-mótaraðarinnar", saeti: 2, merki: "Konur", texti: "Lok tímabils" }] },
          { flokkur: "Mótaröð þeirra bestu og Íslandsmót", keppni: "Axel Bóasson", stadur: "1 sigur · 2 verðlaunasæti", sveitir: [
            { heiti: "Reykjanesmót GS & GSG (GSÍ)", saeti: 2, merki: "Karlar", texti: "15. maí · Golfklúbbur Suðurnesja" },
            { heiti: "Hvaleyrarbikarinn (GSÍ)", saeti: 1, merki: "Karlaflokkur", texti: "17.–19. júlí · Hvaleyrarvöllur" }] },
          { flokkur: "Mótaröð þeirra bestu og Íslandsmót", keppni: "Birgir Björn Magnússon", stadur: "1 sigur · 1 verðlaunasæti", sveitir: [
            { heiti: "Íslandsmótið í holukeppni", saeti: 1, merki: "Meistaraflokkur karla", texti: "19.–21. júní · Hólmsvöllur, Leiru" }] },
          { flokkur: "Mótaröð þeirra bestu og Íslandsmót", keppni: "Daníel Ísak Steinarsson", stadur: "1 sigur · 1 verðlaunasæti", sveitir: [
            { heiti: "Lexus bikarinn (GSÍ)", saeti: 1, merki: "Karlaflokkur", texti: "23.–25. júlí · GKG" }] },
          { flokkur: "Mótaröð þeirra bestu og Íslandsmót", keppni: "Guðrún Birna Snæþórsdóttir", stadur: "1 verðlaunasæti", sveitir: [
            { heiti: "Lexus bikarinn (GSÍ)", saeti: 3, merki: "Kvennaflokkur · jafnt", texti: "23.–25. júlí · GKG" }] },
          { flokkur: "Börn og unglingar", keppni: "Elva María Jónsdóttir", stadur: "5 sigrar · 6 verðlaunasæti", sveitir: [
            { heiti: "Unglingamótaröðin, mót 1", saeti: 2, merki: "Stúlkur 15–16", texti: "23. maí · Þorlákshöfn" },
            { heiti: "Unglingamótaröðin, mót 2", saeti: 1, merki: "Stúlkur 15–16", texti: "30. maí · Mosfellsbær" },
            { heiti: "Unglingamótaröðin, mót 3 – Icewear bikarinn", saeti: 1, merki: "Stúlkur 15–16", texti: "4. júní · GKG" },
            { heiti: "Íslandsmót unglinga í höggleik 15–18 ára", saeti: 1, merki: "Stúlkur 15–16", texti: "20.–22. ágúst · Hvaleyrarvöllur" },
            { heiti: "N1 Unglingamótið, mót 7", saeti: 1, merki: "Stúlkur 15–16", texti: "5. sept. · GR" },
            { heiti: "Stigalisti unglingamótaraðar", saeti: 1, merki: "Stúlkur 15–16 · stigameistari", texti: "Lok tímabils" }] },
          { flokkur: "Börn og unglingar", keppni: "Halldór Jóhannsson", stadur: "1 sigur · 5 verðlaunasæti", sveitir: [
            { heiti: "Unglingamótaröðin, mót 1", saeti: 2, merki: "Piltar 15–16 · jafnt", texti: "23. maí · Þorlákshöfn" },
            { heiti: "Unglingamótaröðin, mót 3 – Icewear bikarinn", saeti: 3, merki: "Piltar 15–16", texti: "4. júní · GKG" },
            { heiti: "Íslandsmót unglinga í höggleik 15–18 ára", saeti: 1, merki: "Piltar 15–16", texti: "20.–22. ágúst · Hvaleyrarvöllur" },
            { heiti: "N1 Unglingamótið, mót 7", saeti: 3, merki: "Piltar 15–16", texti: "5. sept. · GR" },
            { heiti: "Stigalisti unglingamótaraðar", saeti: 2, merki: "Piltar 15–16", texti: "Lok tímabils" }] },
          { flokkur: "Börn og unglingar", keppni: "Óliver Elí Björnsson", stadur: "1 sigur · 5 verðlaunasæti", sveitir: [
            { heiti: "Global Junior Golf, fyrra mót", saeti: 2, merki: "Piltar", texti: "Lok mars · PGA Aroeira, Portúgal" },
            { heiti: "Unglingamótaröðin, mót 1", saeti: 2, merki: "Piltar 17–18", texti: "23. maí · Þorlákshöfn" },
            { heiti: "Unglingamótaröðin, mót 3 – Icewear bikarinn", saeti: 3, merki: "Piltar 17–18", texti: "4. júní · GKG" },
            { heiti: "R&A Boys' Amateur Championship", saeti: 1, merki: "Piltar", texti: "Ágúst · Gailes Links, Skotlandi" },
            { heiti: "N1 Unglingamótið, mót 7", saeti: 3, merki: "Piltar 17–18", texti: "5. sept. · GR" }] },
          { flokkur: "Börn og unglingar", keppni: "Jón Ómar Sveinsson", stadur: "1 sigur · 3 verðlaunasæti", sveitir: [
            { heiti: "Golf 14, mót 2 – Icewear, Leirdalur", saeti: 1, merki: "Drengir 14 ára og yngri", texti: "5. júní · GKG" },
            { heiti: "Íslandsmót unglinga í höggleik 14 ára og yngri", saeti: 2, merki: "Drengir 13–14", texti: "20.–22. ágúst · Þorláksvöllur" },
            { heiti: "Golf 14 – 66°Norður mótið, lokamót", saeti: 2, merki: "Drengir 14 ára og yngri", texti: "5.–6. sept. · Urriðavöllur (GO)" }] },
          { flokkur: "Börn og unglingar", keppni: "Kristín María Valsdóttir", stadur: "1 sigur · 2 verðlaunasæti", sveitir: [
            { heiti: "Unglingamótaröðin, mót 4", saeti: 1, merki: "Stúlkur 15–16", texti: "17. júlí · Akureyri" },
            { heiti: "N1 Unglingamótið, mót 7", saeti: 3, merki: "Stúlkur 15–16", texti: "5. sept. · GR" }] },
          { flokkur: "Börn og unglingar", keppni: "Óttar Elí Friðbjörnsson", stadur: "1 sigur · 2 verðlaunasæti", sveitir: [
            { heiti: "Golf 14, mót 2 – Icewear, Mýrin", saeti: 1, merki: "Drengir 10 ára og yngri", texti: "5. júní · GKG" },
            { heiti: "Golf 14 – Sveinskotsmótið", saeti: 2, merki: "Drengir 9–10 ára", texti: "14. júlí · Sveinskotsvöllur" }] },
          { flokkur: "Börn og unglingar", keppni: "Máni Freyr Vigfússon", stadur: "3 verðlaunasæti", sveitir: [
            { heiti: "Unglingamótaröðin, mót 1", saeti: 2, merki: "Piltar 15–16 · jafnt", texti: "23. maí · Þorlákshöfn" },
            { heiti: "Unglingamótaröðin, mót 2", saeti: 3, merki: "Piltar 15–16", texti: "30. maí · Mosfellsbær" },
            { heiti: "Íslandsmót unglinga í höggleik 15–18 ára", saeti: 3, merki: "Piltar 15–16", texti: "20.–22. ágúst · Hvaleyrarvöllur" }] },
          { flokkur: "Börn og unglingar", keppni: "Elísa Lind Egilsdóttir", stadur: "1 verðlaunasæti", sveitir: [
            { heiti: "Golf 14 – Sveinskotsmótið", saeti: 3, merki: "Stúlkur 9–10 ára", texti: "14. júlí · Sveinskotsvöllur" }] },
          { flokkur: "Börn og unglingar", keppni: "Sigurást Júlía Arnarsdóttir", stadur: "1 verðlaunasæti", sveitir: [
            { heiti: "Íslandsmót unglinga í höggleik 15–18 ára", saeti: 2, merki: "Stúlkur 17–18 · jafnt", texti: "20.–22. ágúst · Hvaleyrarvöllur" }] },
          { flokkur: "Börn og unglingar", keppni: "Sólveig Arnardóttir", stadur: "1 verðlaunasæti", sveitir: [
            { heiti: "Golf 14, mót 1", saeti: 3, merki: "Stúlkur 13–14", texti: "Lok maí · Nesvöllur" }] },
          { flokkur: "Börn og unglingar", keppni: "Viktóría Mörk Theodórsdóttir", stadur: "1 verðlaunasæti", sveitir: [
            { heiti: "Golf 14, mót 2 – Icewear, Mýrin", saeti: 3, merki: "Stúlkur 14 ára og yngri", texti: "5. júní · GKG" }] },
          { flokkur: "Börn og unglingar", keppni: "Þórunn Emma McGinley", stadur: "1 verðlaunasæti", sveitir: [
            { heiti: "Golf 14 – 66°Norður mótið, lokamót", saeti: 3, merki: "Stúlkur 12 ára og yngri", texti: "5.–6. sept. · Ljúflingur (GO)" }] },
          { flokkur: "Eldri kylfingar", keppni: "Þórdís Geirsdóttir", stadur: "3 sigrar · 6 verðlaunasæti", sveitir: [
            { heiti: "LEK 1 – Opna Icewear", saeti: 2, merki: "Besta skor, konur bláir teigar", texti: "25. maí · Þorlákshöfn" },
            { heiti: "LEK 2 – Blue Lagoon Open", saeti: 1, merki: "Besta skor, konur 50+", texti: "31. maí · Húsatóftavöllur, Grindavík" },
            { heiti: "LEK 3 – Opna Kaffitár", saeti: 3, merki: "Besta skor, konur 50+ bláir teigar · jafnt", texti: "7. júní · Kirkjubólsvöllur, Sandgerði" },
            { heiti: "Íslandsmót 50 ára og eldri", saeti: 1, merki: "Konur 50+", texti: "16.–18. júlí · Kiðjaberg" },
            { heiti: "LEK 5 – Opna Ping", saeti: 1, merki: "Besta skor, konur bláir teigar", texti: "26. júlí · Hlíðavöllur, Mosfellsbæ" },
            { heiti: "LEK 6 – Opna Domino's", saeti: 2, merki: "Besta skor, konur bláir teigar", texti: "4. ágúst · Kiðjaberg" }] },
          { flokkur: "Eldri kylfingar", keppni: "Anna Snædís Sigmarsdóttir", stadur: "2 sigrar · 4 verðlaunasæti", sveitir: [
            { heiti: "LEK 4 – Opna Icewear", saeti: 1, merki: "Besta skor, rauðir teigar", texti: "14. júní · Strandarvöllur, Hellu" },
            { heiti: "LEK 4 – Opna Icewear", saeti: 1, merki: "Besta skor, konur 65+", texti: "14. júní · Strandarvöllur, Hellu" },
            { heiti: "LEK 5 – Opna Ping", saeti: 2, merki: "Besta skor, rauðir teigar", texti: "26. júlí · Hlíðavöllur, Mosfellsbæ" },
            { heiti: "LEK 5 – Opna Ping", saeti: 3, merki: "Besta skor, konur 65+", texti: "26. júlí · Hlíðavöllur, Mosfellsbæ" }] },
          { flokkur: "Eldri kylfingar", keppni: "Tryggvi Þór Tryggvason", stadur: "2 sigrar · 4 verðlaunasæti", sveitir: [
            { heiti: "LEK 3 – Opna Kaffitár", saeti: 2, merki: "Besta skor, karlar 75+ · jafnt", texti: "7. júní · Kirkjubólsvöllur, Sandgerði" },
            { heiti: "LEK 5 – Opna Ping", saeti: 1, merki: "Besta skor, karlar 75+", texti: "26. júlí · Hlíðavöllur, Mosfellsbæ" },
            { heiti: "LEK 5 – Opna Ping", saeti: 2, merki: "Punktakeppni · jafnt", texti: "26. júlí · Hlíðavöllur, Mosfellsbæ" },
            { heiti: "LEK 6 – Opna Domino's", saeti: 1, merki: "Besta skor, karlar 75+ · jafnt", texti: "4. ágúst · Kiðjaberg" }] },
          { flokkur: "Eldri kylfingar", keppni: "Halldór Ásgrímur Ingólfsson", stadur: "1 sigur · 2 verðlaunasæti", sveitir: [
            { heiti: "LEK 1 – Opna Icewear", saeti: 2, merki: "Besta skor, gulir teigar", texti: "25. maí · Þorlákshöfn" },
            { heiti: "LEK 3 – Opna Kaffitár", saeti: 1, merki: "Besta skor, karlar 55+ · jafnt", texti: "7. júní · Kirkjubólsvöllur, Sandgerði" }] },
          { flokkur: "Eldri kylfingar", keppni: "Axel Þórir Alfreðsson", stadur: "1 sigur · 1 verðlaunasæti", sveitir: [
            { heiti: "LEK 6 – Opna Domino's", saeti: 1, merki: "Besta skor, karlar bláir teigar", texti: "4. ágúst · Kiðjaberg" }] },
          { flokkur: "Eldri kylfingar", keppni: "Ragnheiður Sigurðardóttir", stadur: "3 verðlaunasæti", sveitir: [
            { heiti: "LEK 2 – Blue Lagoon Open", saeti: 2, merki: "Besta skor, konur 50+", texti: "31. maí · Húsatóftavöllur, Grindavík" },
            { heiti: "Íslandsmót 50 ára og eldri", saeti: 2, merki: "Konur 50+", texti: "16.–18. júlí · Kiðjaberg" },
            { heiti: "LEK 6 – Opna Domino's", saeti: 3, merki: "Besta skor, konur bláir teigar · jafnt", texti: "4. ágúst · Kiðjaberg" }] },
          { flokkur: "Eldri kylfingar", keppni: "Kristján V. Kristjánsson", stadur: "2 verðlaunasæti", sveitir: [
            { heiti: "LEK 2 – Blue Lagoon Open", saeti: 3, merki: "Besta skor, karlar 65+ · jafnt", texti: "31. maí · Húsatóftavöllur, Grindavík" },
            { heiti: "Íslandsmót 50 ára og eldri", saeti: 2, merki: "Karlar 65+", texti: "16.–18. júlí · Kiðjaberg" }] },
          { flokkur: "Eldri kylfingar", keppni: "Sigurður Aðalsteinsson", stadur: "1 verðlaunasæti", sveitir: [
            { heiti: "LEK 1 – Opna Icewear", saeti: 2, merki: "Besta skor, karlar bláir teigar", texti: "25. maí · Þorlákshöfn" }] },
          { flokkur: "Sveitakeppnir", keppni: "Verðlaun sveita", stadur: "1 sigur · 10 verðlaunasæti", sveitir: [
            { heiti: "Gráa liðið", saeti: 2, merki: "Íslandsmót golfklúbba 12 ára og yngri", texti: "18.–20. júní · Sveinskot o.fl." },
            { heiti: "Bláa liðið", saeti: 3, merki: "Íslandsmót golfklúbba 12 ára og yngri", texti: "18.–20. júní · Sveinskot o.fl." },
            { heiti: "Drengjasveit Keilis A", saeti: 3, merki: "Íslandsmót golfklúbba 16 ára og yngri", texti: "24.–26. júní · Akranes" },
            { heiti: "Stúlknasveit Keilis A", saeti: 2, merki: "Íslandsmót golfklúbba 18 ára og yngri", texti: "24.–26. júní · Akranes" },
            { heiti: "Kvennasveit Keilis", saeti: 2, merki: "Íslandsmót golfklúbba 65+", texti: "10.–11. ágúst · Húsatóftavöllur, Grindavík" },
            { heiti: "Karlasveit Keilis 65+", saeti: 2, merki: "Sveitakeppni LEK 65+", texti: "10.–11. ágúst · Öndverðarnesvöllur" },
            { heiti: "Karlasveit Keilis 75+", saeti: 3, merki: "Sveitakeppni LEK 75+", texti: "10.–11. ágúst · Þorláksvöllur, Þorlákshöfn" },
            { heiti: "Karlasveit Keilis", saeti: 3, merki: "Íslandsmót golfklúbba, 1. deild", texti: "13.–15. ágúst · Strandarvöllur, Hellu" },
            { heiti: "Karlasveit Keilis 50+", saeti: 1, merki: "Íslandsmót golfklúbba 50+, 2. deild", texti: "20.–22. ágúst · Kirkjubólsvöllur, Sandgerði" },
            { heiti: "Kvennasveit Keilis 50+", saeti: 3, merki: "Íslandsmót golfklúbba 50+, 1. deild", texti: "20.–22. ágúst · Hólmsvöllur, Leiru" }] }] },
        { t: "p", texti: "Golf 14-mótin á Bakkakoti og Akureyri skiluðu engu verðlaunasæti fyrir Keili. Á lokamóti Golf 14, 66°Norður-mótinu hjá Oddi, varð Jón Ómar Sveinsson annar í flokki 14 ára og yngri á Urriðavelli og Þórunn Emma McGinley þriðja í flokki 12 ára og yngri stúlkna á Ljúflingi. Alls tóku 20 Keiliskrakkar þátt í lokamótinu." }] },

      { t: "hluti", snid: "kort",
        blokkir: [
          { t: "h2", texti: "Lokastaða á stigalistum GSÍ 2026" },
          { t: "p", texti: "Elva María Jónsdóttir varð stigameistari í flokki stúlkna 15–16 ára og Guðrún Brá Björgvinsdóttir endaði í 2. sæti á stigalista kvenna á mótaröð þeirra bestu. Alls átti Keilir 18 kylfinga meðal 17 efstu á þessum sex stigalistum." },
          { t: "tafla", snid: "texti", titill: "Lokastaða Keilisfólks á stigalistum GSÍ 2026", dalkar: ["Stigalisti", "Á lista", "Keilisfólk (sæti)"], radir: [
          ["Mótaröð þeirra bestu, karlar", "152", "Axel Bóasson 4., Birgir Björn Magnússon 13., Daníel Ísak Steinarsson 16., Svanberg Addi Stefánsson 17."],
          ["Mótaröð þeirra bestu, konur", "55", "Guðrún Brá Björgvinsdóttir 2., Marianna Ulriksen 12., Guðrún Birna Snæþórsdóttir 14."],
          ["Unglingamótaröð, piltar 17–18 ára", "35", "Óliver Elí Björnsson 7., Víkingur Óli Eyjólfsson 12."],
          ["Unglingamótaröð, stúlkur 17–18 ára", "22", "Tinna Alexía Harðardóttir 7., Sigurást Júlía Arnarsdóttir 9."],
          ["Unglingamótaröð, piltar 15–16 ára", "67", "Halldór Jóhannsson 2., Máni Freyr Vigfússon 8., Flosi Freyr Ingvarsson 14."],
          ["Unglingamótaröð, stúlkur 15–16 ára", "15", "Elva María Jónsdóttir 1. (stigameistari), Kristín María Valsdóttir 4., Hrefna Líf Steinsdóttir 7., Ester Ýr Ásgeirsdóttir 8."]] },
          { t: "p", texti: "Heimild: stigalistar GSÍ í GolfBox." }] },

      fotur(),
    ]
  },

  // ───────── Þátttaka og meðalskor ─────────
  {
    slug: "thatttaka", kafli: "ithrottir", heiti: "Þátttaka og meðalskor", snid: "heilsida",
    fyrirsogn: "Þátttaka og meðalskor ", fyrirsognSkaletrun: "á GSÍ-mótaröðunum", kicker: KICKER,
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "**86 Keilisleikmenn** kepptu á mótaröðum GSÍ árið 2026, 23 fleiri en árið 2024." },
          { t: "p", texti: "Fjölgunin var nær öll hjá körlum, piltum og drengjum: á Golf 14 fjölgaði þeim úr 12 árið 2024 í 29 og á unglingamótaröðinni úr 14 í 17. Konum og stúlkum fækkaði úr 21 í 20 milli 2025 og 2026." }],
        haegri: [
          { t: "h3", texti: "Keiliskeppendur á mótaröðum GSÍ" },
          { t: "arasulur", titill: "Keiliskeppendur á mótaröðum GSÍ 2021–2026", eining: "keppendur", aukastafir: 0, skyring: false, atridi: [
            { ar: "2021", gildi: "53" }, { ar: "2022", gildi: "58" }, { ar: "2023", gildi: "51" },
            { ar: "2024", gildi: "63" }, { ar: "2025", gildi: "70" }, { ar: "2026", gildi: "86", aherslu: true }] },
          { t: "p", texti: "Mótaröð þeirra bestu, unglingamótaröð og Golf 14 (áður flokkar 14 ára og yngri). Heimild: GolfBox." }] },

      { t: "hluti", blokkir: [
        { t: "tolukort", atridi: [
          { heiti: "Þátttökur í keppnum GSÍ", tala: "178", texti: "138 árið 2025 og 124 árið 2024" },
          { heiti: "Keppendur, hver talinn einu sinni", tala: "107", texti: "80 karlar og drengir, 27 konur og stúlkur" },
          { heiti: "Þátttökur í sveitakeppnum", tala: "92", texti: "68 árið 2025 og 61 árið 2024" },
          { heiti: "Keppendur á mótaröðum", tala: "86", texti: "70 árið 2025 og 63 árið 2024" }] }] },

      { t: "hluti", afast: true, jafnt: true,
        vinstri: [
          { t: "h2", texti: "Sveitakeppnirnar bætast við" },
          { t: "p", texti: "Í Íslandsmóti golfklúbba 2026 voru Keilisþátttökurnar 92 (62 hjá körlum og drengjum og 30 hjá konum og stúlkum): 31 í U12, 12 í U14, 32 í U16/U18 og 17 í 1. deild karla og kvenna." },
          { t: "p", texti: "Þátttökum í sveitakeppnum fjölgaði úr 61 árið 2024 og 68 árið 2025 í 92, mest í U12 (úr 14 í 31) og U16/U18 (úr 12 í 32). Heildarþátttökur Keilisfólks í mótaröðum og sveitakeppnum GSÍ voru því 178, samanborið við 138 árið 2025 og 124 árið 2024." },
          { t: "p", texti: "Að baki þeim stóðu 107 keppendur, hver talinn einu sinni (80 karlar og drengir og 27 konur og stúlkur), samanborið við 78 árið 2025 og 69 árið 2024." }],
        haegri: [
          { t: "sulur", titill: "Þátttökur Keilisfólks í GSÍ-keppnum", eining: "þátttökur", hlutfallAf: "þátttökum 2026", ar: "2026", fyrraAr: "2025", atridi: [
            { heiti: "Sveitakeppnir", gildi: "92", pct: 100, fyrra: "68", aherslu: true },
            { heiti: "Golf 14", gildi: "36", pct: 39.1, fyrra: "21" },
            { heiti: "Mótaröð þeirra bestu", gildi: "27", pct: 29.3, fyrra: "31" },
            { heiti: "Unglingamótaröð", gildi: "23", pct: 25, fyrra: "18" }] },
          { t: "p", texti: "Karlar og konur saman. Mótaraðir eru reiknaðar úr GolfBox; sveitakeppnir (Íslandsmót golfklúbba U12, U14, U16/U18 og 1. deild) úr liðsskipan á golf.is og frá íþróttastjóra. Leikmaður er talinn í hverri keppni. Árið 2024 voru þátttökurnar 26 á mótaröð þeirra bestu, 16 á unglingamótaröðinni, 21 á Golf 14 og 61 í sveitakeppnum." }] },

      { t: "hluti", blokkir: [
        { t: "h2", texti: "Meðalskor þriggja bestu" },
        { t: "p", texti: "Högg yfir pari á 18 holur, vegið eftir fjölda hringja; lægra er betra. Á mótaröð þeirra bestu eru tveir höggleikshringir Íslandsmótsins í holukeppni taldir með." },
        { t: "sveitir", snid: "thett", samantekt: false, atridi: [
          { flokkur: "Mótaröð þeirra bestu", keppni: "Karlar: 0,52 yfir pari", stadur: "31 hringur 2026", texti: "Meðaltal þriggja bestu: 0,00 árið 2024, 0,72 árið 2025 og 0,52 árið 2026.", sveitir: [
            { heiti: "Axel Bóasson", saeti: 1, merki: "0,41 undir pari" },
            { heiti: "Markús Marelsson", saeti: 2, merki: "1,25 yfir pari" },
            { heiti: "Daníel Ísak Steinarsson", saeti: 3, merki: "1,80 yfir pari" }] },
          { flokkur: "Mótaröð þeirra bestu", keppni: "Konur: 5,36 yfir pari", stadur: "33 hringir 2026", texti: "Meðaltal þriggja bestu: 3,95 árið 2024, 4,36 árið 2025 og 5,36 árið 2026.", sveitir: [
            { heiti: "Guðrún Brá Björgvinsdóttir", saeti: 1, merki: "0,33 yfir pari" },
            { heiti: "Elva María Jónsdóttir", saeti: 2, merki: "6,89 yfir pari" },
            { heiti: "Guðrún Birna Snæþórsdóttir", saeti: 3, merki: "7,47 yfir pari" }] },
          { flokkur: "Unglingamótaröð", keppni: "Piltar: 0,53 yfir pari", stadur: "42 hringir 2026", texti: "Meðaltal þriggja bestu: 3,60 árið 2024, 1,20 árið 2025 og 0,53 árið 2026.", sveitir: [
            { heiti: "Óliver Elí Björnsson", saeti: 1, merki: "0,58 undir pari" },
            { heiti: "Halldór Jóhannsson", saeti: 2, merki: "0,67 yfir pari" },
            { heiti: "Máni Freyr Vigfússon", saeti: 3, merki: "1,27 yfir pari" }] },
          { flokkur: "Unglingamótaröð", keppni: "Stúlkur: 6,31 yfir pari", stadur: "51 hringur 2026", texti: "Meðaltal þriggja bestu: 17,36 árið 2024, 8,38 árið 2025 og 6,31 árið 2026.", sveitir: [
            { heiti: "Elva María Jónsdóttir", saeti: 1, merki: "5,13 yfir pari" },
            { heiti: "Tinna Alexía Harðardóttir", saeti: 2, merki: "5,61 yfir pari" },
            { heiti: "Sigurást Júlía Arnarsdóttir", saeti: 3, merki: "8,00 yfir pari" }] }] },
        { t: "p", texti: "**Unglingastarfið sýnir mestu framfarirnar.** Frá 2024 hefur meðalskor þriggja bestu pilta lækkað úr 3,60 í 0,53 högg yfir pari á hring og stúlkna úr 17,36 í 6,31. Á mótaröð þeirra bestu hækkaði það hins vegar, hjá körlum úr 0,00 í 0,52 og hjá konum úr 3,95 í 5,36." }] },

      { t: "hluti", snid: "kort",
        blokkir: [
          { t: "h2", texti: "Þróun 2021–2026" },
          { t: "p", texti: "Þegar sömu reglur eru notaðar aftur til 2021 sést að keppendum Keilis á mótaröðum GSÍ hefur fjölgað úr 53 í 86, mest síðustu tvö ár. Mest munar um yngsta hópinn: 36 léku á Golf 14 í ár, en 11–21 í flokkum 14 ára og yngri árin á undan." },
          { t: "p", texti: "Á unglingamótaröðinni hefur meðalskor þriggja bestu ekki verið lægra á þessum sex árum, hvorki hjá piltum né stúlkum. Á mótaröð þeirra bestu er þróunin önnur: þar léku þrír bestu karlarnir að meðaltali undir pari árin 2022 og 2023 en rétt yfir pari í ár." },
          { t: "tafla", snid: "texti", titill: "Meðalskor þriggja bestu á hring 2021–2026 (högg yfir pari)", dalkar: ["Mótaröð", "2021", "2022", "2023", "2024", "2025", "2026"], radir: [
            ["Þeirra bestu, karlar", "0,21", "−0,33", "−0,92", "0,00", "0,72", "0,52"],
            ["Þeirra bestu, konur", "8,56", "4,67", "3,20", "3,95", "4,36", "5,36"],
            ["Unglinga, piltar", "6,13", "2,62", "2,39", "3,60", "1,20", "0,53"],
            ["Unglinga, stúlkur", "23,58", "–", "17,25", "17,36", "8,38", "6,31"]] },
          { t: "p", texti: "Vegið eftir hringjum. Engin Keilisstúlka lék á unglingamótaröðinni 2022. Til 2023 voru 19–21 árs með. Heimild: GolfBox, stigalistar og úrslit GSÍ 2021–2023, reiknað með sömu reglum og samanburður áranna 2024–2026." }] },

      fotur(),
    ]
  },

  // ───────── Sveitakeppnir ─────────
  {
    slug: "sveitakeppnir", kafli: "ithrottir", heiti: "Sveitakeppnir", snid: "heilsida",
    fyrirsogn: "Sveitakeppnir ", fyrirsognSkaletrun: "2026", kicker: KICKER,
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "**Karlasveit 50+** vann 2. deild og leikur í 1. deild 2027. Stúlknasveit 18 ára og yngri tók silfur eftir náið tap gegn GA í úrslitum." },
          { t: "p", texti: "Kvennasveit 1. deildar, sem var Íslandsmeistari 2025, endaði í 5. sæti. Í flokkum eldri kylfinga tóku kvenna- og karlasveitir 65+ silfur og karlasveit 75+ brons." }],
        haegri: [
          { t: "mynd", src: M + "karlasveit-50.jpg", alt: "Sex karlar í grænum jökkum með verðlaunapeninga og bikar standa saman í golfskála.", texti: "Karlasveit Keilis 50+ vann 2. deild á Kirkjubólsvelli í Sandgerði og leikur í 1. deild 2027. Mynd: golf.is" }] },

      { t: "hluti", afast: true, jafnt: true,
        vinstri: [
          { t: "mynd", src: M + "karlasveit-1-deild.jpg", alt: "Karlasveit Keilis, níu kylfingar í dökkum fötum með verðlaunapeninga, á golfvelli fyrir framan fána mótsins.", texti: "Karlasveit Keilis tók bronsið í 1. deild á Strandarvelli á Hellu. Mynd: golf.is" },
          { t: "mynd", src: M + "graa-lidid.jpg", alt: "Fimm drengir með verðlaunapeninga halda á liðsfélaga láréttum og hlæja; þjálfari í blárri úlpu hjálpar til.", texti: "Gráa liðið varð í 2. sæti í sinni deild á Íslandsmóti golfklúbba 12 ára og yngri. Mynd: keilir.is" }],
        haegri: [
          { t: "mynd", src: M + "stulknasveit-18.jpg", alt: "Sex stúlkur með silfurpeninga og liðsstjóri standa fyrir framan auglýsingavegg GSÍ.", texti: "Stúlknasveit Keilis 18 ára og yngri tók silfur á Íslandsmóti golfklúbba. Mynd: keilir.is" },
          { t: "mynd", src: M + "kvennasveit-65.jpg", alt: "Sex konur í rauðum jökkum í og við golfbíl; íslenski fáninn blaktir fyrir ofan.", texti: "Kvennasveit Keilis 65+ tók silfur á Íslandsmóti golfklúbba á Húsatóftavelli í Grindavík. Mynd: keilir.is" }] },

      { t: "mynd", breidd: "full", stada: "center 45%", src: M + "drengjasveit-15-16.jpg", alt: "Fimm piltar og liðsstjóri í grænum jökkum á golfvelli; einn veifar fána og fjöll eru í baksýn.", texti: "Drengjasveit Keilis 15–16 ára tók bronsið á Íslandsmóti golfklúbba á Akranesi. Mynd: keilir.is" },

      { t: "hluti", blokkir: [
        { t: "h2", texti: "Allar sveitir Keilis 2026" },
        { t: "sveitir", atridi: [
          { flokkur: "Börn og unglingar", keppni: "12 ára og yngri", dags: "18.–20. júní", texti: "Fimm sveitir, 31 keppandi.", sveitir: [
            { heiti: "Gráa liðið", saeti: 2, texti: "Í sinni deild.", leikmenn: "Björn Ari, Helgi Björn, Helgi Randver, Hlynur Steinsson, Kári Birgir og Mikael Elmar." },
            { heiti: "Bláa liðið", saeti: 3, texti: "Í sinni deild.", leikmenn: "Alex Þór, Arnór Kári, Bjarni Freyr, Heimir Elí, Hrólfur Bragi og Kristófer Ásgeir." },
            { heiti: "Gula liðið", leikmenn: "Ása Margrét, Elísabet Lea, Kamilla Líf, Manúela Ýr, María Aðalheiður, Snæfríður Ísold og Þórunn Emma." },
            { heiti: "Hvíta liðið", leikmenn: "Birkir Már, Guðmundur Jóel, Ísleifur Rafn, Óttar Elí, Sindri Freyr og Örvar Ingi." },
            { heiti: "Rauða liðið", leikmenn: "Aron Logi, Björgvin Rúnar, Kári Kjartan, Patrekur Valgeirsson, Sigurjón Kristinn og Örn Tryggvi." }] },
          { flokkur: "Börn og unglingar", keppni: "14 ára og yngri", stadur: "Flúðir", dags: "24.–26. júní", sveitir: [
            { heiti: "Stúlknasveit", saeti: 4, leikmenn: "Margrét Lóa, Sólveig Arnardóttir, Viktoría Mörk og Þórunn Emma McGinley." },
            { heiti: "Drengjasveit A", saeti: 12, leikmenn: "Grímur Elí, Hilmir Örn, Tómas Hjaltalín og Viggó Orri." },
            { heiti: "Drengjasveit B", saeti: 16, leikmenn: "Birkir Már Andrason, Hilmar Linnet, Jón Björn og Sindri Freyr." }] },
          { flokkur: "Börn og unglingar", keppni: "Drengir 15–16 ára", stadur: "Akranes", sveitir: [
            { heiti: "A-sveit", saeti: 3, leikmenn: "Arnar Freyr Jóhannsson, Flosi Freyr Ingvarsson, Halldór Jóhannsson, Hilmir Ingvi Heimisson, Lúðvík Kemp Friðgeirsson og Máni Freyr Vigfússon." },
            { heiti: "B-sveit", saeti: 6, leikmenn: "Baldur Samir, Elmar Leví, Erik Valur Kjartansson, Gunnar Karl, Viktor Ægis og Ýmir Eðvarðs." }] },
          { flokkur: "Börn og unglingar", keppni: "Piltar 17–18 ára", sveitir: [
            { heiti: "A-sveit", saeti: 6, leikmenn: "Bjarki Hrafn Guðmundsson, Viktor Tumi Valdimarsson, Vilhjálmur Ernir Torfason og Víkingur Óli Eyjólfsson." },
            { heiti: "B-sveit", saeti: 7, leikmenn: "Benedikt Björn Benediktsson, Birkir Snær Sólnes, Frímann Pálsson, Ísleifur Krummi Björnsson og Nikulás Dagur Jónsson." }] },
          { flokkur: "Börn og unglingar", keppni: "Stúlkur 18 ára og yngri", sveitir: [
            { heiti: "A-sveit", saeti: 2, leikmenn: "Elva María Jónsdóttir, Kristín María Valsdóttir, Sigurást Júlía Arnarsdóttir, Tinna Alexía Harðardóttir og Vigdís Helga Erlendsdóttir." },
            { heiti: "B-sveit", saeti: 5, leikmenn: "Brynja Maren, Ester Ýr Ásgeirsdóttir, Fjóla Huld Daðadóttir, Guðrún Lilja Thorarensen, Hrefna Líf Steinsdóttir og Krista Sif Eyland." }] },
          { flokkur: "1. deild karla og kvenna", keppni: "1. deild karla", stadur: "Strandarvöllur á Hellu", dags: "13.–15. ágúst", sveitir: [
            { heiti: "Karlasveit", saeti: 3, texti: "Tapaði 4–1 fyrir GR í undanúrslitum og vann GM 3,5–1,5 um bronsið.", leikmenn: "Gunnar Geir Gústafsson (liðsstjóri), Axel Bóasson, Birgir Björn Magnússon, Daníel Ísak Steinarsson, Halldór Jóhannsson, Henning Darri Þórðarson, Markús Marelsson, Máni Freyr Vigfússon, Svanberg Addi Stefánsson og Tómas Hugi Ásgeirsson." }] },
          { flokkur: "1. deild karla og kvenna", keppni: "1. deild kvenna", stadur: "Hlíðavöllur í Mosfellsbæ", dags: "13.–15. ágúst", sveitir: [
            { heiti: "Kvennasveit", saeti: 5, texti: "Vann alla þrjá leikina um 5.–8. sæti.", leikmenn: "Karen Sævarsdóttir (liðsstjóri), Anna Sólveig Snorradóttir, Elva María Jónsdóttir, Guðrún Birna Snæþórsdóttir, Kristín María Valsdóttir, Marianna Ulriksen, Sigurást Júlía Arnarsdóttir, Tinna Alexía Harðardóttir og Þórdís Geirsdóttir." }] },
          { flokkur: "Eldri kylfingar", keppni: "2. deild karla 50+", stadur: "Kirkjubólsvöllur í Sandgerði", dags: "20.–22. ágúst", sveitir: [
            { heiti: "Karlasveit 50+", saeti: 1, af: 8, texti: "Vann Vestmannaeyjar 3–2 í úrslitum og fer upp í 1. deild.", leikmenn: "Ásgeir Jón Guðbjartsson, Björgvin Sigurbergsson, Davíð Arnar Jónsson, Gunnar Þór Halldórsson, Hafþór Hafliðason, Halldór Ásgrímur Ingólfsson, Magnús Birgisson og Magnús Pálsson." }] },
          { flokkur: "Eldri kylfingar", keppni: "1. deild kvenna 50+", stadur: "Hólmsvöllur í Leiru", dags: "20.–22. ágúst", sveitir: [
            { heiti: "Kvennasveit 50+", saeti: 3, texti: "Titilhafar. Unnu alla þrjá leiki í riðli (4–1 gegn GM, 3–2 gegn NK og 4,5–0,5 gegn GO), töpuðu fyrir GR í undanúrslitum og unnu GKG 4,5–0,5 um bronsið.", leikmenn: "Anna Snædís Sigmarsdóttir, Helga Gunnarsdóttir, Hulda Soffía Hermannsdóttir, Karen Sævarsdóttir, Kristín Fjóla Gunnlaugsdóttir, Kristín Sigurbergsdóttir, Lilja Guðríður Karlsdóttir, Ragnheiður Sigurðardóttir og Þórdís Geirsdóttir." }] },
          { flokkur: "Eldri kylfingar", keppni: "Konur 65+", stadur: "Húsatóftavöllur", dags: "10.–11. ágúst", sveitir: [
            { heiti: "Kvennasveit 65+", saeti: 2, texti: "Tapaði fyrir GR í úrslitum.", leikmenn: "Þorbjörg Albertsdóttir (fyrirliði), Erla Pétursdóttir, Helga Gunnarsdóttir, Kristjana Aradóttir, Margrét Berg Theodórsdóttir og Þorbjörg Jónína Harðardóttir." }] },
          { flokkur: "Eldri kylfingar", keppni: "Karlar 65+ (holukeppni LEK)", stadur: "Öndverðarnesvöllur", dags: "10.–11. ágúst", sveitir: [
            { heiti: "Karlasveit 65+", saeti: 2, leikmenn: "Tryggvi Þór Tryggvason (liðsstjóri), Jakob Már Böðvarsson, Kristinn Þórir Kristjánsson, Kristján V. Kristjánsson, Magnús Birgisson, Páll Ingólfsson, Sigurður Aðalsteinsson og Sturla Skagfjörð. Páll kom inn fyrir Guðlaug Georgsson, sem dró sig út vegna meiðsla." }] },
          { flokkur: "Eldri kylfingar", keppni: "Karlar 75+", stadur: "Þorláksvöllur", dags: "10.–11. ágúst", sveitir: [
            { heiti: "Karlasveit 75+", saeti: 3, af: 10, texti: "2. í B-riðli á eftir GR, tapaði fyrir GS í undanúrslitum og vann GF um bronsið.", leikmenn: "Guðmundur Ágúst Guðmundsson (liðsstjóri), Arnór K. Guðmundsson, Jóhannes Jón Gunnarsson, Jónas Ágústsson, Magnús Hjörleifsson og Sigurgeir Marteinsson." }] }] }] },

      fotur(),
    ]
  },

  // ───────── Eldri kylfingar ─────────
  {
    slug: "eldri-kylfingar", kafli: "ithrottir", heiti: "Eldri kylfingar", snid: "heilsida",
    fyrirsogn: "Áberandi á ", fyrirsognSkaletrun: "öldungamótaröðinni", kicker: KICKER,
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "Eldri kylfingar Keilis voru áberandi á Icewear-öldungamótaröð LEK. Alls tóku **25 Keilisfélagar** þátt í sjö mótum sumarsins, samtals **105 þátttökur**, eða 12–20 Keilisfélagar á hverju móti af 107–168 keppendum." },
          { t: "p", texti: "Árið 2025 voru þátttökurnar 97 hjá 27 kylfingum og árið 2024 voru þær 108 hjá 31 kylfingi." }],
        haegri: [
          { t: "motadagatal", titill: "Mót öldungamótaraðar LEK sumarið 2026", samantekt: [], atridi: [
            { heiti: "1. mót, GÞ", dags: "25. maí" },
            { heiti: "2. mót, GG", dags: "31. maí" },
            { heiti: "3. mót, GSG", dags: "7. júní" },
            { heiti: "4. mót, GHR", dags: "14. júní" },
            { heiti: "5. mót, GM", dags: "26. júlí" },
            { heiti: "6. mót, GKB", dags: "4. ágúst" },
            { heiti: "7. mót, GR", dags: "30. ágúst" }] }] },

      { t: "hluti", blokkir: [
        { t: "tolukort", atridi: [
          { heiti: "Keilisfélagar á mótaröðinni", tala: "25", texti: "27 árið 2025" },
          { heiti: "Þátttökur Keilisfélaga", tala: "105", texti: "97 árið 2025 og 108 árið 2024" },
          { heiti: "Verðlaunasæti", tala: "20", texti: "á sex af sjö mótum" },
          { heiti: "Sigrar", tala: "8", texti: "af 20 verðlaunasætum" }] }] },

      { t: "hluti", afast: true, jafnt: true,
        vinstri: [
          { t: "h2", texti: "Besti árangurinn á mótaröðinni" },
          { t: "p", texti: "Keilisfólk náði 20 verðlaunasætum á sex af sjö mótum mótaraðarinnar, þar af átta sigrum. **Þórdís Geirsdóttir** komst oftast á pall, fimm sinnum, og vann á Blue Lagoon Open í Grindavík og Opna Ping á Hlíðavelli." },
          { t: "p", texti: "**Tryggvi Þór Tryggvason** var í fremstu röð í flokki 75 ára og eldri: hann átti besta skor á Opna Ping, deildi sigrinum á Opna Domino's í Kiðjabergi og varð auk þess annar í Sandgerði. **Anna Snædís Sigmarsdóttir** vann bæði af rauðum teigum og í flokki kvenna 65+ á Hellu og bætti við tveimur verðlaunasætum á Hlíðavelli." },
          { t: "p", texti: "Halldór Ásgrímur Ingólfsson deildi sigrinum í flokki karla 55+ í Sandgerði og Axel Þórir Alfreðsson átti besta skor karla af bláum teigum í Kiðjabergi. Ragnheiður Sigurðardóttir, Sigurður Aðalsteinsson og Kristján V. Kristjánsson komust einnig á pall." }],
        haegri: [
          { t: "tafla", titill: "Öldungamótaröð LEK 2026: keppendur og Keilisfélagar", dalkar: ["Mót 2026", "Keppendur", "Úr Keili"], radir: [
          ["1. mót, GÞ (25. maí)", "159", "20"],
          ["2. mót, GG (31. maí)", "168", "17"],
          ["3. mót, GSG (7. júní)", "155", "16"],
          ["4. mót, GHR (14. júní)", "165", "14"],
          ["5. mót, GM (26. júlí)", "129", "12"],
          ["6. mót, GKB (4. ágúst)", "107", "13"],
          ["7. mót, GR (30. ágúst)", "133", "13"]] }] },

      fotur(),
    ]
  },

  // ───────── Landslið og háskólagolf ─────────
  {
    slug: "landslid", kafli: "ithrottir", heiti: "Landslið og háskólagolf", snid: "heilsida",
    fyrirsogn: "Fimm í ", fyrirsognSkaletrun: "landsliðshópnum", kicker: KICKER,
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "Fimm kylfingar úr Keili voru í 27 manna landsliðshópi GSÍ árið 2026: Elva María Jónsdóttir, Halldór Jóhannsson, Markús Marelsson, Máni Freyr Vigfússon og Óliver Elí Björnsson." },
          { t: "p", texti: "Í nýjum landsliðshópi fyrir 2026–2027, sem valinn var í nóvember, eru **sömu fimm kylfingar af 23**, eða rúmlega fimmtungur hópsins. Landsliðshópurinn æfði meðal annars í Hraunkoti í mars." }],
        haegri: [
          { t: "hopur", tala: "23", fyrra: "18", synaTala: "5", dalkar: 8, texti: "af 23 í nýjum landsliðshópi GSÍ eru úr Keili",
            skyringFast: "18 úr öðrum klúbbum", skyringMunur: "5 úr Keili",
            lysing: "Í landsliðshópi GSÍ 2026–2027 eru 23 kylfingar og fimm þeirra úr Keili. Hver kylfingur er sýndur sem golfkúla og Keilisfólkið gyllt." }] },

      { t: "hluti", blokkir: [
        { t: "h2", texti: "Keppnisferðir með landsliðum Íslands 2026" },
        { t: "sveitir", samantekt: false, atridi: [
          { flokkur: "Unglingalandslið", keppni: "Evrópumót pilta", stadur: "Spánn", dags: "7.–11. júlí", sveitir: [
            { heiti: "Óliver Elí Björnsson", texti: "Lið Íslands í 10. sæti, einn besti árangur íslensks piltalandsliðs frá upphafi." }] },
          { flokkur: "Unglingalandslið", keppni: "Evrópumót stúlkna", stadur: "Sviss", dags: "7.–11. júlí", sveitir: [
            { heiti: "Guðrún Brá Björgvinsdóttir", merki: "Þjálfari liðsins" }] },
          { flokkur: "Unglingalandslið", keppni: "European Young Masters", stadur: "Valencia", dags: "júlí", texti: "Þrír af fjórum keppendum Íslands komu úr Keili.", sveitir: [
            { heiti: "Elva María Jónsdóttir", saeti: 10, merki: "Jöfn í 10. sæti" },
            { heiti: "Halldór Jóhannsson", saeti: 41 },
            { heiti: "Máni Freyr Vigfússon", saeti: 54 }] },
          { flokkur: "Landslið 50 ára og eldri", keppni: "Evrópumót einstaklinga 50+", stadur: "Kýpur", dags: "11.–13. júní", sveitir: [
            { heiti: "Þórdís Geirsdóttir" },
            { heiti: "Ragnheiður Sigurðardóttir" }] },
          { flokkur: "Landslið 50 ára og eldri", keppni: "Evrópumót kvennalandsliða 50+", stadur: "Búlgaría", dags: "september", texti: "Ísland varð í 16. sæti.", sveitir: [
            { heiti: "Þórdís Geirsdóttir", texti: "Lék best í íslenska liðinu í höggleiknum." },
            { heiti: "Ragnheiður Sigurðardóttir" }] }] },
        { t: "p", texti: "Óliver Elí lék auk þess fyrir lið meginlands Evrópu í Jacques Léglise Trophy (sjá Viðurkenningar og Íþróttafólk Hafnarfjarðar)." }] },

      { t: "hluti", snid: "dokkt", yfirmerking: "Háskólagolf",
        blokkir: [
          { t: "h2", texti: "Tveir á leið vestur um haf" },
          { t: "p", texti: "Enginn kylfingur Keilis lék háskólagolf í Bandaríkjunum árið 2026, en tveir eru á leiðinni þangað. **Sigurást Júlía Arnarsdóttir** skrifaði nýverið undir við Western Carolina University og **Markús Marelsson** við Eastern Michigan University, þar sem hann byrjar að keppa fyrir liðið haustið 2027." }] },

      fotur(),
    ]
  },

  // ───────── Meistaramót ─────────
  {
    slug: "meistaramot", kafli: "ithrottir", heiti: "Meistaramót 2026", snid: "heilsida",
    fyrirsogn: "Meistaramót Keilis ", fyrirsognSkaletrun: "2026", kicker: "Meistaramót Keilis · 5.–11. júlí",
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "**Axel Bóasson** og **Guðrún Birna Snæþórsdóttir** urðu klúbbmeistarar Keilis 2026. Viktor Tumi Valdimarsson fór holu í höggi á 17. braut." },
          { t: "p", texti: "Meistaramótið fór fram 5.–11. júlí. Alls léku **347 keppendur** í 26 flokkum: 322 í 20 flokkum á Hvaleyrarvelli, 7 á Meistaramóti Keilis á Sveinskotsvelli (9.–11. júlí) og 18 á Meistaramóti barna á Sveinskotsvelli (5.–7. júlí). Árið 2025 voru keppendur 365 í 27 flokkum." },
          { t: "p", texti: "Leikinn var höggleikur án forgjafar, 72 holur í flestum flokkum og 54 holur í 4. flokki, 65–74 ára, 75 ára og eldri og 12 ára og yngri." }],
        haegri: [
          { t: "hopur", tala: "347", fyrra: "365", fyrraAr: "2025", eining: "keppendur", dalkar: 20, texti: "keppendur á Meistaramótinu, ein golfkúla á hvern",
            skyringFast: "347 keppendur í ár", skyringMunur: "18 færri en 2025",
            lysing: "Keppendur á Meistaramóti Keilis voru 347 árið 2026, 18 færri en árið 2025 (365). Hver keppandi er sýndur sem golfkúla." }] },

      { t: "hluti", afast: true, jafnt: true,
        vinstri: [
          { t: "h2", texti: "Umspil um titilinn hjá konunum" },
          { t: "p", texti: "Axel Bóasson varð klúbbmeistari karla á 287 höggum, einu höggi undir pari, fjórum höggum á undan Birgi Birni Magnússyni. Axel vann titilinn í fimmta sinn." },
          { t: "p", texti: "Hjá konum luku Guðrún Birna Snæþórsdóttir og Þórdís Geirsdóttir báðar leik á 315 höggum. Guðrún Birna hafði betur í þriggja holu umspili og vann sinn fyrsta klúbbmeistaratitil, en Þórdís var nálægt sínum átjánda." },
          { t: "mynd", stada: "center 10%", src: M + "klubbmeistarar.jpg", alt: "Guðrún Birna Snæþórsdóttir og Axel Bóasson brosa með gyllta bikara, verðlaunapeninga og blómvendi á Hvaleyrarvelli.", texti: "Klúbbmeistarar Keilis 2026, Guðrún Birna Snæþórsdóttir og Axel Bóasson. Mynd: kylfingur.is" }],
        haegri: [
          { t: "h3", texti: "Nýjungar ársins" },
          { t: "p", texti: "Hvergi var leikin punktakeppni heldur höggleikur í öllum flokkum, með hámarki á höggafjölda í fjórða flokki karla og kvenna og í öllum aldursflokkum." },
          { t: "p", texti: "Þá var forgjafarflokkunum breytt til að jafna keppnina innan flokka. Nokkrir flokkar réðust í bráðabana um verðlaunasæti, og veðrið var af öllu tagi." }] },

      { t: "hluti", blokkir: [
        { t: "h2", texti: "Hvaleyrarvöllur" },
        { t: "p", texti: "Heildarskor í höggum; þar sem skor var jafnt réðust sætin samkvæmt keppnisskilmálum, í umspili eða bráðabana." },
        { t: "sveitir", snid: "thett", samantekt: false, atridi: [
          { flokkur: "Meistaraflokkar", keppni: "Meistaraflokkur karla", stadur: "25 keppendur", sveitir: [
            { heiti: "Axel Bóasson", saeti: 1, merki: "287 högg" },
            { heiti: "Birgir Björn Magnússon", saeti: 2, merki: "291 högg" },
            { heiti: "Halldór Jóhannsson", saeti: 3, merki: "293 högg" }] },
          { flokkur: "Meistaraflokkar", keppni: "Meistaraflokkur kvenna", stadur: "9 keppendur", texti: "Guðrún Birna vann Þórdísi í þriggja holu umspili.", sveitir: [
            { heiti: "Guðrún Birna Snæþórsdóttir", saeti: 1, merki: "315 högg" },
            { heiti: "Þórdís Geirsdóttir", saeti: 2, merki: "315 högg" },
            { heiti: "Tinna Alexía Harðardóttir", saeti: 3, merki: "318 högg" }] },
          { flokkur: "Forgjafarflokkar", keppni: "1. flokkur karla", stadur: "20 keppendur", sveitir: [
            { heiti: "Arnar Sigþórsson", saeti: 1, merki: "315 högg" },
            { heiti: "Haukur Ólafsson", saeti: 2, merki: "319 högg" },
            { heiti: "Haukur Jónsson", saeti: 3, merki: "323 högg" }] },
          { flokkur: "Forgjafarflokkar", keppni: "1. flokkur kvenna", stadur: "7 keppendur", sveitir: [
            { heiti: "Anna Snædís Sigmarsdóttir", saeti: 1, merki: "329 högg" },
            { heiti: "Margrét Berg Theodórsdóttir", saeti: 2, merki: "346 högg" },
            { heiti: "Lilja Guðríður Karlsdóttir", saeti: 3, merki: "354 högg" }] },
          { flokkur: "Forgjafarflokkar", keppni: "2. flokkur karla", stadur: "39 keppendur", sveitir: [
            { heiti: "Lárus Long", saeti: 1, merki: "321 högg" },
            { heiti: "Ármann Guðjón Valsson", saeti: 2, merki: "327 högg" },
            { heiti: "Hjalti Jóhannsson", saeti: 3, merki: "334 högg" }] },
          { flokkur: "Forgjafarflokkar", keppni: "2. flokkur kvenna", stadur: "15 keppendur", sveitir: [
            { heiti: "Þorbjörg Albertsdóttir", saeti: 1, merki: "361 högg" },
            { heiti: "Eva Harpa Loftsdóttir", saeti: 2, merki: "369 högg" },
            { heiti: "Margrét Sigmundsdóttir", saeti: 3, merki: "373 högg" }] },
          { flokkur: "Forgjafarflokkar", keppni: "3. flokkur karla", stadur: "32 keppendur", sveitir: [
            { heiti: "Aron Kristján Sigurjónsson", saeti: 1, merki: "352 högg" },
            { heiti: "Sigurgeir Hlíðar Sigurjónsson", saeti: 2, merki: "353 högg" },
            { heiti: "Guðmundur Ingi Karlsson", saeti: 3, merki: "362 högg" }] },
          { flokkur: "Forgjafarflokkar", keppni: "3. flokkur kvenna", stadur: "34 keppendur", sveitir: [
            { heiti: "Berglind Guðmundsdóttir", saeti: 1, merki: "390 högg" },
            { heiti: "Elísa Vigfúsdóttir", saeti: 2, merki: "394 högg" },
            { heiti: "Sólveig Kristjánsdóttir", saeti: 3, merki: "394 högg" }] },
          { flokkur: "Forgjafarflokkar", keppni: "4. flokkur karla", stadur: "28 keppendur", sveitir: [
            { heiti: "Logi Karlsson", saeti: 1, merki: "282 högg" },
            { heiti: "Rósant Már Torfason", saeti: 2, merki: "283 högg" },
            { heiti: "Gísli Vagn Jónsson", saeti: 3, merki: "287 högg" }] },
          { flokkur: "Forgjafarflokkar", keppni: "4. flokkur kvenna", stadur: "19 keppendur", sveitir: [
            { heiti: "Emílía Borgþórsdóttir", saeti: 1, merki: "332 högg" },
            { heiti: "Helga Huld Bjarnadóttir", saeti: 2, merki: "333 högg" },
            { heiti: "Svanhildur Karlsdóttir", saeti: 3, merki: "337 högg" }] },
          { flokkur: "Eldri kylfingar", keppni: "50–64 ára karlar", stadur: "16 keppendur", sveitir: [
            { heiti: "Helgi Anton Eiríksson", saeti: 1, merki: "308 högg" },
            { heiti: "Halldór Ásgrímur Ingólfsson", saeti: 2, merki: "315 högg" },
            { heiti: "Björn Knútsson", saeti: 3, merki: "316 högg" }] },
          { flokkur: "Eldri kylfingar", keppni: "65–74 ára karlar", stadur: "30 keppendur", sveitir: [
            { heiti: "Guðlaugur Georgsson", saeti: 1, merki: "240 högg" },
            { heiti: "Kristján V. Kristjánsson", saeti: 2, merki: "244 högg" },
            { heiti: "Jakob Már Böðvarsson", saeti: 3, merki: "251 högg" }] },
          { flokkur: "Eldri kylfingar", keppni: "65–74 ára konur", stadur: "4 keppendur", sveitir: [
            { heiti: "Edda Jónasdóttir", saeti: 1, merki: "319 högg" },
            { heiti: "Edda Arnbjörnsdóttir", saeti: 2, merki: "342 högg" },
            { heiti: "Guðrún Bjarnadóttir", saeti: 3, merki: "365 högg" }] },
          { flokkur: "Eldri kylfingar", keppni: "75 ára og eldri karlar", stadur: "16 keppendur", sveitir: [
            { heiti: "Arnór K. Guðmundsson", saeti: 1, merki: "245 högg" },
            { heiti: "Jóhannes Jón Gunnarsson", saeti: 2, merki: "246 högg" },
            { heiti: "Guðmundur Ágúst Guðmundsson", saeti: 3, merki: "257 högg" }] },
          { flokkur: "Börn og unglingar", keppni: "16–18 ára strákar", stadur: "3 keppendur", sveitir: [
            { heiti: "Viktor Tumi Valdimarsson", saeti: 1, merki: "330 högg" },
            { heiti: "Hákon Kemp", saeti: 2, merki: "345 högg" }] },
          { flokkur: "Börn og unglingar", keppni: "16–18 ára stelpur", stadur: "2 keppendur", sveitir: [
            { heiti: "Kristín María Valsdóttir", saeti: 1, merki: "322 högg" },
            { heiti: "Fjóla Huld Daðadóttir", saeti: 2, merki: "346 högg" }] },
          { flokkur: "Börn og unglingar", keppni: "13–15 ára strákar", stadur: "13 keppendur", sveitir: [
            { heiti: "Jón Ómar Sveinsson", saeti: 1, merki: "314 högg" },
            { heiti: "Arnar Freyr Jóhannsson", saeti: 2, merki: "335 högg" },
            { heiti: "Jakob Daði Gunnlaugsson", saeti: 3, merki: "336 högg" }] },
          { flokkur: "Börn og unglingar", keppni: "13–15 ára stelpur", stadur: "4 keppendur", sveitir: [
            { heiti: "Ester Ýr Ásgeirsdóttir", saeti: 1, merki: "356 högg" },
            { heiti: "Sólveig Arnardóttir", saeti: 2, merki: "374 högg" },
            { heiti: "Hrefna Líf Steinsdóttir", saeti: 3, merki: "378 högg" }] },
          { flokkur: "Börn og unglingar", keppni: "12 ára og yngri strákar", stadur: "5 keppendur", sveitir: [
            { heiti: "Sindri Freyr Eyþórsson", saeti: 1, merki: "258 högg" },
            { heiti: "Örvar Ingi Theodórsson", saeti: 2, merki: "268 högg" },
            { heiti: "Birkir Már Andrason", saeti: 3, merki: "272 högg" }] }] }] },

      { t: "hluti",
        blokkir: [
          { t: "h2", texti: "Sveinskotsvöllur" },
          { t: "sveitir", snid: "thett", samantekt: false, atridi: [
          { flokkur: "Meistaramót barna, 5.–7. júlí", keppni: "Strákar 12 ára og yngri", stadur: "13 keppendur", sveitir: [
            { heiti: "Óttar Elí Friðbjörnsson", saeti: 1, merki: "110 högg" },
            { heiti: "Björn Ari Sigurðarson", saeti: 2, merki: "116 högg" },
            { heiti: "Hrólfur Bragi Sveinsson", saeti: 3, merki: "116 högg" }] },
          { flokkur: "Meistaramót barna, 5.–7. júlí", keppni: "Stelpur 12 ára og yngri", stadur: "4 keppendur", sveitir: [
            { heiti: "Þórunn Emma McGinley", saeti: 1, merki: "118 högg" },
            { heiti: "Kamilla Líf Guðjónsdóttir", saeti: 2, merki: "133 högg" },
            { heiti: "Snæfríður Ísold Baldursdóttir", saeti: 3, merki: "140 högg" }] },
          { flokkur: "Meistaramót barna, 5.–7. júlí", keppni: "Stelpur 13–15 ára", stadur: "1 keppandi", sveitir: [
            { heiti: "Viktóría Mörk Theodórsdóttir", saeti: 1, merki: "128 högg" }] },
          { flokkur: "Meistaramót Keilis á Sveinskotsvelli, 9.–11. júlí", keppni: "Karlar, forgjöf 0–25", stadur: "1 keppandi", sveitir: [
            { heiti: "Guðjón Frímann Þórunnarson", saeti: 1, merki: "125 högg" }] },
          { flokkur: "Meistaramót Keilis á Sveinskotsvelli, 9.–11. júlí", keppni: "Karlar, forgjöf 25,1–54", stadur: "3 keppendur", sveitir: [
            { heiti: "Sveinn Björnsson", saeti: 1, merki: "129 högg" },
            { heiti: "Hreiðar Gíslason", saeti: 2, merki: "137 högg" },
            { heiti: "Þorsteinn Ragnar Ingólfsson", saeti: 3, merki: "156 högg" }] },
          { flokkur: "Meistaramót Keilis á Sveinskotsvelli, 9.–11. júlí", keppni: "Konur, forgjöf 25,1–54", stadur: "3 keppendur", sveitir: [
            { heiti: "Klara Jónsdóttir", saeti: 1, merki: "144 högg" },
            { heiti: "Elísa Ösp Hjálmarsdóttir", saeti: 2, merki: "144 högg" },
            { heiti: "Vigdís Edda Jónsdóttir", saeti: 3, merki: "162 högg" }] }] },
          { t: "p", texti: "Enginn keppti í flokkum 50–64 ára kvenna og 75 ára og eldri kvenna. Eini keppandinn í flokki 12 ára og yngri stelpna á Hvaleyrarvelli hætti leik." }] },

      fotur(),
    ]
  },

  // ───────── Þjálfarar, nefndir og ráð ─────────
  {
    slug: "nefndir-rad", kafli: "ithrottir", heiti: "Þjálfarar, nefndir og ráð", snid: "heilsida",
    fyrirsogn: "Fólkið á bak við ", fyrirsognSkaletrun: "starfið", kicker: KICKER,
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "Tólf manna þjálfarateymi, íþróttanefnd og foreldraráð halda utan um íþróttastarf Keilis." },
          { t: "p", texti: "Allir iðkendur í barna- og unglingastarfi æfa tvisvar í viku á almennum æfingum í Hraunkoti, þar sem 6–12 iðkendur eru á hvern þjálfara. Iðkendur eldri en 10 ára geta bætt við sig tveimur æfingum í viku í afreksþjálfun og einni styrktaræfingu í viku." }],
        haegri: [
          { t: "hopur", tala: "12", fyrra: "2", synaTala: "10", dalkar: 6, texti: "af 12 í þjálfarateyminu eru með PGA- eða ÍSÍ-menntun",
            skyringFast: "", skyringMunur: "10 með PGA- eða ÍSÍ-menntun",
            lysing: "Tíu af tólf í þjálfarateymi Keilis eru með PGA- eða ÍSÍ-menntun (83%). Hver þjálfari er sýndur sem golfkúla og þeir menntuðu gylltir." }] },

      { t: "hluti", blokkir: [
        { t: "h2", texti: "Þjálfarateymið" },
        { t: "folk", snid: "spjold", titill: "Þjálfarateymi Keilis 2026", atridi: [
          { nafn: "Birgir Björn Magnússon", hlutverk: "Íþróttastjóri", texti: "Þjálfaranámskeið ÍSÍ 2. stig, MSc í hagfræði" },
          { nafn: "Axel Bóasson", hlutverk: "Afreks- og yfirþjálfari", texti: "PGA golfkennari" },
          { nafn: "Karen Sævarsdóttir", hlutverk: "Þjálfari", texti: "LPGA golfkennari" },
          { nafn: "Gunnar Geir Gústafsson", hlutverk: "Þjálfari", texti: "PGA golfkennari" },
          { nafn: "Ísak Jasonarson", hlutverk: "Þjálfari", texti: "PGA golfkennari" },
          { nafn: "Helga Lind Þóreyjardóttir", hlutverk: "Þjálfari", texti: "PGA leiðbeinandi" },
          { nafn: "Hjalti Jóhannsson", hlutverk: "Aðstoðarþjálfari", texti: "Þjálfaranámskeið ÍSÍ 2. stig" },
          { nafn: "Svanberg Addi Stefánsson", hlutverk: "Aðstoðarþjálfari", texti: "Þjálfaranámskeið ÍSÍ 1. stig" },
          { nafn: "Víkingur Óli Eyjólfsson", hlutverk: "Aðstoðarþjálfari", texti: "Þjálfaranámskeið ÍSÍ 1. stig" },
          { nafn: "Viktor Tumi Valdimarsson", hlutverk: "Aðstoðarþjálfari", texti: "Þjálfaranámskeið ÍSÍ 1. stig" },
          { nafn: "Sigurást Júlía Arnarsdóttir", hlutverk: "Aðstoðarþjálfari" },
          { nafn: "Kristín María Valsdóttir", hlutverk: "Aðstoðarþjálfari" }] },
        { t: "p", texti: "Tíu af tólf í þjálfarateyminu eru með PGA- eða ÍSÍ-menntun (83%). Markmiðið er að allir í teyminu ljúki að minnsta kosti Þjálfaranámskeiði ÍSÍ 1. stigi." }] },

      { t: "mynd", breidd: "full", stada: "center 60%", src: M + "aefing-a-vellinum.jpg", alt: "Börn með golfkylfur og poka á æfingu á grasi undir skýjuðum himni; þjálfari í dökkum fötum gengur á milli þeirra og Hafnarfjörður er í baksýn.", texti: "Æfing hjá börnum í Keili; Hafnarfjörður í baksýn. Mynd: Keilir" },

      { t: "hluti", snid: "dokkt", yfirmerking: "Forvarnir",
        blokkir: [
          { t: "h2", texti: "Forvarnir og öruggt umhverfi" },
          { t: "p", texti: "Keilir fylgir stefnu ÍSÍ í forvarnamálum og Viðbragðsáætlun íþrótta- og æskulýðsstarfs. Komi upp mál sem varða einelti, ofbeldi eða kynferðislega áreitni er unnið eftir þeim verkferlum og leitað til Samskiptaráðgjafa íþrótta- og æskulýðsstarfs, sem starfar samkvæmt lögum nr. 45/2019. Þjálfarar og iðkendur fylgja siðareglum og hegðunarviðmiðum ÍSÍ, sem GSÍ vísar einnig til í hegðunarreglum sínum á mótum, og starfið fylgir jafnréttisáætlun ÍSÍ." },
          { t: "p", texti: "Uppeldislegt markmið íþróttastarfsins er að iðkendur temji sér hollar lífsvenjur og að starfið dragi úr áhættuhegðun á borð við vímuefnaneyslu. Rannsóknir & greining hafa um árabil sýnt að þátttaka í skipulögðu íþrótta- og tómstundastarfi er einn sterkasti verndandi þátturinn gegn vímuefnaneyslu ungmenna. Því skiptir máli að halda sem flestum í starfinu sem lengst, sem er ein ástæða þess að minna brottfall er eitt af markmiðum næsta árs." }] },

      { t: "hluti", afast: true, jafnt: true,
        vinstri: [
          { t: "h2", texti: "Íþróttanefnd" },
          { t: "p", texti: "Íþróttanefnd Keilis fundaði fjórum sinnum á árinu, í janúar, febrúar, mars og ágúst, og undir henni starfar foreldraráð Keilis. Á fundunum var meðal annars farið yfir æfingar og skráningar ársins, forgjafarviðmið iðkenda, val í sveitir og kostnað vegna sveitakeppna, æfingaferðir, samninga við afrekskylfinga, æfingagjöld 2027 og drög að nýrri handbók íþróttastarfsins fyrir 2028–2032. Snemma árs bættist fulltrúi foreldraráðs í nefndina." },
          { t: "h3", texti: "Hlutverk íþróttanefndar" },
          { t: "p", texti: "Samkvæmt drögum að handbók íþróttastarfsins:" },
          { t: "listi", atridi: [
            "Er fagnefnd stjórnar Keilis um íþróttir og golfþjálfun.",
            "Mótar stefnu íþróttastarfsins með aðalstjórn og fylgir henni eftir með framkvæmdastjóra.",
            "Fylgist, ásamt íþróttastjóra, með þátttöku og gengi iðkenda á mótaröðum GSÍ frá ári til árs.",
            "Fær kynningu á niðurstöðum þjálfarafunda, sem haldnir eru þrisvar á ári.",
            "Hefur foreldraráð undir sér: formaður foreldraráðs situr nefndarfundi, fundargerðir ráðsins berast nefndinni og þangað fer endurgjöf frá æfingahópum.",
            "Fjallar um tillögur um aukin útgjöld í íþróttastarfinu."] }],
        haegri: [
          { t: "folk", snid: "spjold", titill: "Íþróttanefnd Keilis 2026", atridi: [
            { nafn: "Lilja G. Karlsdóttir", hlutverk: "Stjórnarmaður", merki: "Formaður" },
            { nafn: "Birgir Björn Magnússon", hlutverk: "Íþróttastjóri Keilis" },
            { nafn: "Ólafur Þór Ágústsson", hlutverk: "Framkvæmdastjóri Keilis" },
            { nafn: "Sveinn Sigurbergsson", hlutverk: "Stjórnarmaður" },
            { nafn: "Karen Ósk Lárusdóttir", hlutverk: "Fulltrúi foreldraráðs" },
            { nafn: "Svanberg Addi Stefánsson", hlutverk: "Forsvarsmaður iðkenda 19–25 ára", texti: "Tengiliður meistaraflokks, 1. flokks og þjálfara" }] }] },

      { t: "hluti", afast: true, jafnt: true,
        vinstri: [
          { t: "h2", texti: "Foreldraráð" },
          { t: "p", texti: "Foreldraráð Keilis 2026: Birgir Björn Magnússon íþróttastjóri og ritari, Karen Ósk Lárusdóttir (formaður 2026–2027), Ingibjörg Sveinsdóttir, Guðvarður Björgvin Ólafsson, Guðmundur Valgeir Gunnarsson, Gunnar Þór Sigurjónsson, Elva Rut Sigmarsdóttir og Símon Örn Birgisson. Elva Rut og Símon Örn komu ný inn í ráðið í haust." },
          { t: "p", texti: "Fyrsti fundur nýs foreldraráðs var haldinn 10. nóvember í Sælakoti. Ráðið fundar sex sinnum yfir tímabilið, í Sælakoti eða á Teams, og stærstu verkefni vetrarins eru happdrætti í janúar, æfingaferðin til Spánar, hópefli í apríl og sveitakeppnirnar. Æfingahópar fengu tengiliði úr foreldraráðinu og foreldrar skiptu með sér fjáröflunum: happdrætti, kúlutínslu, tiltekt í Hraunkoti og sölu á Norðanfiski fyrir jól." },
          { t: "p", texti: "Í mati á síðasta tímabili voru foreldrar ánægðir með mótaskrár, hópefli og fyrirkomulag keppnisferða, en óskuðu eftir skýrari viðmiðum um val í sveitakeppnir og bentu á að hópeflið hefði mátt vera fyrr á tímabilinu." }],
        haegri: [
          { t: "mynd", src: M + "thjalfari-med-bornum.jpg", alt: "Þjálfari í svartri úlpu beygir sig yfir borð og afhendir tveimur ungum börnum gjafir innanhúss á gervigrasi; fleiri krakkar bíða við vegginn og sitja á gólfinu.", texti: "Ungir iðkendur fá glaðning frá þjálfurum á viðburði í barna- og unglingastarfinu. Mynd: Keilir" }] },

      fotur(),
    ]
  },

  // ───────── Viðurkenningar og Íþróttafólk Hafnarfjarðar ─────────
  {
    slug: "ithrottafolk", kafli: "ithrottir", heiti: "Viðurkenningar og Íþróttafólk Hafnarfjarðar", snid: "heilsida",
    fyrirsogn: "Tilnefningar og ", fyrirsognSkaletrun: "viðurkenningar", kicker: KICKER,
    blokkir: [
      { t: "hluti", snid: "hetja",
        vinstri: [
          { t: "p", texti: "Keilir tilnefnir **Óliver Elí Björnsson** sem afrekskarl og **Guðrúnu Brá Björgvinsdóttur** sem afrekskonu til Íþrótta- og viðurkenningarhátíðar Hafnarfjarðar 2026." },
          { t: "p", texti: "Viðurkenningar Keilis eru veittar á aðalfundi klúbbsins fyrir árangur, framfarir, háttvísi og þrautseigju." }],
        haegri: [
          { t: "mynd", src: M + "hvaleyrarbikarinn.jpg", alt: "Axel Bóasson og Guðrún Brá Björgvinsdóttir lyfta bikurum og halda á blómvöndum á Hvaleyrarvelli.", texti: "Axel Bóasson og Guðrún Brá Björgvinsdóttir unnu Hvaleyrarbikarinn á heimavelli. Mynd: keilir.is" }] },

      { t: "hluti", afast: true, jafnt: true,
        blokkir: [
          { t: "h2", texti: "Íþróttafólk Hafnarfjarðar 2026 – tilnefningar" }],
        vinstri: [
          { t: "h3", texti: "Guðrún Brá Björgvinsdóttir" },
          { t: "listi", atridi: [
            "Íslandsmeistari í höggleik (fimmti titillinn, 283 högg, 1 undir pari, fimm högga sigur) og í holukeppni. Fór fram úr föður sínum, Björgvini Sigurbergssyni, og er næstsigursælasta konan í sögu mótsins.",
            "Vann Hvaleyrarbikarinn á heimavelli með sex höggum.",
            "Lægsta meðalskor Keiliskvenna á mótaröð þeirra bestu, 0,33 högg yfir pari á 18 holur.",
            "Jöfn í 3. sæti á NTT Data Ladies Pro-Am í Suður-Afríku í febrúar (Sunshine Ladies mótaröðin).",
            "Með þátttökurétt á LET Evrópumótaröðinni eftir 3. sæti á lokaúrtökumótinu í Marokkó í desember 2025, þar sem hún lék besta hring mótsins. Einn átta kylfinga sem afrekssjóðurinn Forskot styður 2026."] }],
        haegri: [
          { t: "h3", texti: "Óliver Elí Björnsson" },
          { t: "listi", atridi: [
            "Fyrstur Íslendinga til að vinna R&A Boys' Amateur Championship. Vann úrslitaleikinn á 37. holu á Gailes Links.",
            "Vann sex leiki í holukeppni eftir 36 holu höggleik, meðal annars gegn Evrópumeistara unglinga, og sneri úrslitaleiknum við úr þriggja holu stöðu undir. Sigurinn veitir þátttökurétt á The Amateur Championship og í lokaúrtökumóti fyrir The Open 2027 og skilaði stóru stökki upp heimslista áhugamanna.",
            "Valinn í lið meginlands Evrópu í Jacques Léglise Trophy, aðeins annar Íslendingurinn á mótinu. Vann báða leiki sína fyrsta daginn og skilaði 2,5 stigum af fjórum; Evrópa vann 14,5–10,5.",
            "Lægsta meðalskor Keilispilta á unglingamótaröðinni, 0,58 undir pari, og lægsti hringur á þriðja móti mótaraðarinnar (67).",
            "2. sæti á Global Junior Golf í Portúgal.",
            "Fór úr 1.903. sæti á heimslista áhugamanna (WAGR) í byrjun árs í 1.088. sæti í nóvember. Stærsta stökkið kom með sigrinum á Boys' Amateur, úr 1.650. í 1.243. sæti, og hann er nú sjötti efsti íslenski karlinn á listanum."] }] },

      { t: "mynd", breidd: "full", stada: "center 45%", src: M + "sigurlid-evropu.jpg", alt: "Sigurlið meginlands Evrópu, piltar og stúlkur í liðsjökkum, stilla sér upp með bikara á golfvelli í sandhólum.", texti: "Sigurlið meginlands Evrópu í Jacques Léglise Trophy (piltar) og Junior Vagliano Trophy (stúlkur) 2026. Óliver Elí var í piltaliðinu, sem vann 14,5–10,5. Mynd: The R&A" },

      { t: "hluti", blokkir: [
        { t: "h2", texti: "Aðrar ábendingar klúbbsins til hátíðarinnar" },
        { t: "nefndir", atridi: [
          { heiti: "Afrekslið", texti: "Meistaraflokkur karla, 3. sæti í 1. deild á Íslandsmóti golfklúbba (Strandarvöllur, Hellu)." },
          { heiti: "Íslandsmeistarar", texti: "Elva María Jónsdóttir og Halldór Jóhannsson (15–16 ára, höggleikur), Guðrún Brá Björgvinsdóttir (kvennaflokkur, höggleikur) og Þórdís Geirsdóttir (konur 50+)." },
          { heiti: "Bikarmeistarar", texti: "Guðrún Brá Björgvinsdóttir og Birgir Björn Magnússon (Íslandsmótið í holukeppni)." },
          { heiti: "Deildarmeistarar", texti: "Karlasveit 50+, sigurvegari 2. deildar (Kirkjubólsvöllur, Sandgerði)." },
          { heiti: "Evrópu-, Norðurlanda- eða heimsmeistaratitill", texti: "Óliver Elí Björnsson, R&A Boys' Amateur Championship." }] }] },

      { t: "hluti", snid: "kort", jafnt: true,
        blokkir: [
          { t: "h2", texti: "Viðurkenningar Keilis 2026" },
          { t: "folk", snid: "spjold", titill: "Handhafar viðurkenninga 2026", atridi: [
            { nafn: "Elva María Jónsdóttir", hlutverk: "Bjartasta vonin" },
            { nafn: "Tinna Alexía Harðardóttir", hlutverk: "Framfarabikar kvenna" },
            { nafn: "Hilmir Ingvi Heimisson", hlutverk: "Framfarabikar karla" },
            { nafn: "Bjarki Hrafn Guðmundsson", hlutverk: "Háttvísisbikarinn" }] }],
        vinstri: [
          { t: "h3", texti: "Bjartasta vonin 2026: Elva María Jónsdóttir" },
          { t: "listi", atridi: [
            "Íslandsmeistari unglinga í höggleik í flokki 15–16 ára stúlkna á Hvaleyrarvelli. Hún lék á 229 höggum og sigraði með 18 högga mun.",
            "Stigameistari 15–16 ára stúlkna á unglingamótaröðinni. Hún vann fjögur mót, þar á meðal fyrsta sigurinn sinn á mótaröðinni í Mosfellsbæ með 25 högga mun, og varð önnur á fyrsta mótinu.",
            "Lægsta meðalskor Keilisstúlkna á unglingamótaröðinni (5,1 yfir pari) og næstlægsta Keiliskvenna á mótaröð þeirra bestu, á eftir Guðrúnu Brá.",
            "Í landsliðshópi GSÍ og jafnt í 10. sæti á European Young Masters.",
            "5. sæti á Global Junior Golf í Portúgal í mars.",
            "Í stúlknasveit Keilis sem fékk silfur á Íslandsmóti golfklúbba 18 ára og yngri og í kvennasveitinni í 1. deild."] },
          { t: "h3", texti: "Framfarabikar kvenna 2026: Tinna Alexía Harðardóttir" },
          { t: "listi", atridi: [
            "Meðalskor hennar á unglingamótaröðinni lækkaði úr 11,5 í 5,6 högg yfir pari á hring, næstum sex högg á hring. Aðeins Elva María var með lægra meðalskor af Keilisstúlkum.",
            "Endaði í efstu sjö sætunum á öllum mótum ársins á unglingamótaröðinni í flokki 17–18 ára, þar á meðal í 6. sæti á Íslandsmóti unglinga.",
            "3. sæti í meistaraflokki kvenna á Meistaramóti Keilis, þremur höggum frá umspilinu um titilinn.",
            "Í stúlknasveit Keilis sem fékk silfur á Íslandsmóti golfklúbba 18 ára og yngri og í kvennasveitinni í 1. deild."] }],
        haegri: [
          { t: "h3", texti: "Framfarabikar karla 2026: Hilmir Ingvi Heimisson" },
          { t: "listi", atridi: [
            "Fór af Golf 14 upp á unglingamótaröðina og lækkaði meðalskor sitt úr 17,4 í 11,4 högg yfir pari á hring, þótt hann léki nú af lengri teigum.",
            "Komst í gegnum niðurskurð á fjórum af fimm mótum sínum á unglingamótaröðinni og náði besta árangrinum á lokamótinu, T18 af 32 í flokki 15–16 ára á Korpúlfsstaðavelli.",
            "Komst í gegnum niðurskurð á Íslandsmóti unglinga í höggleik á Hvaleyrarvelli og varð 26. af 54 í flokki 15–16 ára.",
            "Í A-sveit drengja 15–16 ára sem fékk brons á Íslandsmóti golfklúbba á Akranesi."] },
          { t: "h3", texti: "Háttvísisbikarinn 2026: Bjarki Hrafn Guðmundsson" },
          { t: "listi", atridi: [
            "Hegðun hans á vellinum er til fyrirmyndar.",
            "Frábær liðsmaður.",
            "Fylgir leiðbeiningum og tilmælum samviskusamlega."] }] },
      // Þrautseigjuverðlaunin 2026: Benedikt Jónasson, aðeins í töflunni (enginn sérkafli).

      { t: "hluti", blokkir: [
        { t: "h3", texti: "Fyrri handhafar viðurkenninga" },
        { t: "tafla", snid: "texti", titill: "Handhafar viðurkenninga Keilis 2012–2026", dalkar: ["Ár", "Bjartasta vonin", "Framfarabikar karla", "Framfarabikar kvenna", "Háttvísisbikarinn", "Þrautseigjuverðlaunin"], radir: [
          ["2026", "Elva María Jónsdóttir", "Hilmir Ingvi Heimisson", "Tinna Alexía Harðardóttir", "Bjarki Hrafn Guðmundsson", "Benedikt Jónasson"],
          ["2025", "Máni Freyr Vigfússon", "Viktor Tumi Valdimarsson", "Sigurást Júlía Arnarsdóttir", "Víkingur Óli Eyjólfsson", "Henning Á. Bjarnason"],
          ["2024", "Óliver Elí Björnsson", "Máni Freyr Vigfússon", "Elva María Jónsdóttir", "Skúli Gunnar Ágústsson", "Bjarni Jóhannsson"],
          ["2023", "Halldór Jóhannsson", "Óliver Elí Björnsson", "Guðrún Birna Snæþórsdóttir", "Jón Árni Kárason", "Þórdís Geirsdóttir"],
          ["2022", "Elva María Jónsdóttir", "Tómas Hugi Ásgeirsson", "Lára Dís Hjörleifsdóttir", "Máni Freyr Vigfússon", "Svanberg Addi Stefánsson"],
          ["2021", "Lilja Dís Hjörleifsdóttir", "Daníel Ísak Steinarsson", "Lára Dís Hjörleifsdóttir", "Hjalti Jóhannsson", "–"],
          ["2020", "Ekki veitt (Covid)", "Ekki veitt", "Ekki veitt", "Ekki veitt", "Ekki veitt"],
          ["2019", "Hjalti Jóhannsson", "Bjarki Snær Halldórsson", "Inga Lilja Hilmarsdóttir", "Elías Beck Sigurþórsson", "–"],
          ["2018", "Arnar Logi Andrason", "Birgir Björn Magnússon", "Helga Kristín Einarsdóttir", "Svanberg Addi Stefánsson", "Birgir Björn Magnússon"],
          ["2017", "Svanberg Addi Stefánsson", "Vikar Jónasson", "–", "Jóna Karen Þorbjörnsdóttir og Inga Lilja Hilmarsdóttir", "–"],
          ["2016", "Andri Páll Ásgeirsson", "Vikar Jónasson", "–", "Arnar Logi Andrason", "–"],
          ["2015", "Daníel Ísak Steinarsson", "Gísli Sveinbergsson", "–", "Ólafur Arnar Davíðsson", "–"],
          ["2014", "Sigurlaug Rún Jónsdóttir", "Henning Darri Þórðarson", "Guðrún Brá Björgvinsdóttir", "Steingrímur Daði Kristjánsson", "Hildur Rún Guðjónsdóttir"],
          ["2013", "Henning Darri Þórðarson", "Gísli Sveinbergsson", "Hekla Sóley Arnarsdóttir", "Birgir Björn Magnússon", "Sigurlaug Rún Jónsdóttir"],
          ["2012", "Atli Már Grétarsson", "Henning Darri Þórðarson", "Anna Sólveig Snorradóttir", "Guðrún Brá Björgvinsdóttir", "Kristinn Kristinsson"]] },
        { t: "p", texti: "Til 2014 hétu framfarabikararnir Framfarabikar drengja og Framfarabikar stúlkna. „–“ merkir að upplýsingar liggja ekki fyrir. Heimildir: fréttir af aðalfundum á keilir.is (2012–2014, 2018, 2022, 2025), kynningar aðalfunda 2024 og 2025, tilnefningar 2023 og áletrunarlisti bikaranna frá skrifstofu Keilis." }] },

      fotur(),
    ]
  }
];

// Allar síður kaflans eru með efni ársins 2026 (sýnt í innra veftrénu).
export default sidur.map((s) => ({ ...s, efnisar: "2026" }));

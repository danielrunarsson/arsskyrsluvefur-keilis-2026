// Mótahald og skemmtanir 2026 – efni úr skjalinu „Mótamál 2026 og mótaskrá 2027“ (26. nóv. 2026),
// tölur um skráða keppendur úr mótakerfi Keilis (13 mót 2026).
// Sér skrá svo kaflinn rekist ekki á aðrar breytingar í efnisskránni; hún er flutt inn í síðulistann í efni-2025.js
// (í stað síðunnar „motahald“ í Félagsstarfi). Slóðin helst óbreytt.
// Heilsíða (snid: "heilsida") í böndum (`hluti`), sama uppbygging og 65+ starfið og kvennastarfið.

const M = "myndir/fjarmal-2026/"; // sömu myndir og í fjármálakaflanum
const MK = "myndir/motahald-2026/merki/"; // merki styrktaraðila og Keilis í mótadagatalinu

const sida = {
  slug: "motahald", kafli: "felagsstarf", heiti: "Mótahald og skemmtanir", snid: "heilsida",
  fyrirsogn: "Færri mót, ", fyrirsognSkaletrun: "fleiri rástímar", kicker: "Ársskýrsla Keilis 2026 · Mótahald og skemmtanir",
  heimild: "https://2025.keilir.is/felagsstarf-motahald-skemmtanir/",
  blokkir: [
    // ───────── Haus ─────────
    { t: "hluti", snid: "hetja",
      vinstri: [
        { t: "p", texti: "Mótahald er stór hluti af starfi Keilis. Mótin skapa félagslíf, laða gesti á Hvaleyrarvöll og skila klúbbnum umtalsverðum tekjum. En hvert mót tekur líka rástíma frá félagsmönnum, og þeir tímar eru eftirsóknarverðir um helgar yfir hásumarið." },
        { t: "p", texti: "Árið 2026 léku **1.752 kylfingar** í þeim mótum mótaskrárinnar sem tölur liggja fyrir um, 122 fleiri en áætlað var." },
        { t: "p", texti: "Í mótaskrá ársins 2027 er stigið skref í átt að því að **forgangsraða félagsmönnum**: mótum fækkar úr 15 í 12 og nýjar reglur gilda um hvenær boðsmót fyrirtækja mega hefjast." }],
      haegri: [
        { t: "motadagatal", titill: "Helgarmótin á mótaskrá Keilis 2026", samantekt: [], atridi: [
          { dags: "13. júní", heiti: "Opna Kristals", logo: MK + "kristall.png", logoAlt: "Merki Kristals" },
          { dags: "28. júní", heiti: "Minningarmót GFS & KP", logo: MK + "keilir.png" },
          { dags: "5.–11. júlí", heiti: "Meistaramótið", logo: MK + "keilir.png" },
          { dags: "1. ágúst", heiti: "Opna Icewear", logo: MK + "icewear.png", logoAlt: "Merki Icewear" },
          { dags: "15. ágúst", heiti: "Opna kvennamótið", logo: MK + "keilir.png" },
          { dags: "5. september", heiti: "Fyrirtækja­keppnin", logo: MK + "bmw.png", logoAlt: "Merki BMW" },
          { dags: "19. september", heiti: "Opna NOCCO", logo: MK + "nocco.png", logoAlt: "Merki NOCCO" },
          { dags: "10. október", heiti: "Bændaglíman", logo: MK + "keilir.png" }] }] },
    { t: "mynd", breidd: "full", stada: "center 45%", src: M + "ahorfendur-vid-sjoinn.jpg", alt: "Áhorfendur fylgja kylfingum eftir braut á sjávarbakkanum, séð úr lofti.", texti: "Mót á Hvaleyrarvelli" },

    // ───────── Lykiltölur ─────────
    { t: "hluti", blokkir: [
      { t: "tolukort", atridi: [
        { heiti: "Keppendur í mótum", tala: "1.752", texti: "í 13 mótum, áætlun 1.630" },
        { heiti: "Mót á mótaskrá", tala: "15", texti: "þar af átta um helgar" },
        { heiti: "Meistaramótið", tala: "324", texti: "stærsta mót ársins" },
        { heiti: "Mót á mótaskrá 2027", tala: "12", texti: "þrjú helgarmót falla niður" }] }] },

    // ───────── Mótahald 2026 ─────────
    { t: "hluti", snid: "kort",
      blokkir: [
        { t: "h2", texti: "Mótahald 2026" },
        { t: "p", texti: "Á árinu voru 15 mót á mótaskrá Keilis og áætlun gerði ráð fyrir 1.850 þátttakendum. Átta mótanna voru haldin um helgar, sex á laugardegi og tvö á sunnudegi. Í þeim þrettán mótum sem fjöldi liggur fyrir um léku 1.752 kylfingar, 122 fleiri en áætlað var." },
        { t: "p", texti: "Meistaramótið er sem fyrr hornsteinn mótahaldsins. Þátttaka þar hefur verið mjög stöðug, 324 til 374 keppendur á ári frá 2020. FH-mótið, Haukamótið og Jónsmessan fóru langt fram úr áætlun." }],
      vinstri: [
        { t: "topplisti", titill: "Helgarmót, skráðir keppendur", athugasemd: "Í Fyrirtækjakeppninni eru talin lið.", atridi: [
          { heiti: "Meistaramótið", gildi: "324", birta: "324 · áætlun 340" },
          { heiti: "Opna kvennamótið", gildi: "161", birta: "161 · áætlun 150" },
          { heiti: "Opna Icewear", gildi: "153", birta: "153 · áætlun 140" },
          { heiti: "Opna NOCCO", gildi: "152", birta: "152 · áætlun 140" },
          { heiti: "Opna Kristals", gildi: "124", birta: "124 · áætlun 140" },
          { heiti: "Minningarmót GFS & KP", gildi: "101", birta: "101 · áætlun 90" },
          { heiti: "Bændaglíman", gildi: "90", birta: "90 · áætlun 90" },
          { heiti: "Fyrirtækjakeppnin (lið)", gildi: "54", birta: "54 · áætlun 50" }] }],
      haegri: [
        { t: "topplisti", titill: "Önnur mót, skráðir keppendur", athugasemd: "Vinkvennamót GK & GO og Íslandsmót unglinga 15–18 ára (20.–22. ágúst, á vegum GSÍ) eru ekki í mótakerfinu og eru ekki talin með.", atridi: [
          { heiti: "FH-mótið", gildi: "143", birta: "143 · áætlun 100" },
          { heiti: "Haukamótið", gildi: "141", birta: "141 · áætlun 100" },
          { heiti: "Jónsmessan", gildi: "123", birta: "123 · áætlun 90" },
          { heiti: "Bikarkeppni Keilis", gildi: "94", birta: "94 · áætlun 90" },
          { heiti: "Hvaleyrarbikarinn", gildi: "92", birta: "92 · áætlun 110" }] }] },

    // ───────── Þróun þátttöku ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Þátttakan hefur haldist há" },
        { t: "p", texti: "Þátttaka í mótum Keilis jókst töluvert eftir 2020 og hefur síðan haldist há." },
        { t: "p", texti: "Á sama tíma hefur mótagjald hækkað verulega. Þátttökugjald í Opna kvennamótinu fór til dæmis úr 5.500 krónum árið 2021 í 11.000 krónur árið 2026. Tekjur af hverju móti hafa því aukist þótt keppendum hafi ekki fjölgað." },
        { t: "p", texti: "Fyrirtækjakeppnin sker sig úr: liðum fækkaði úr 86 árið 2020 í 42 árið 2024, en hærra verð á lið hefur að mestu vegið upp á móti." }],
      haegri: [
        { t: "h3", texti: "Þátttakendur í mótum Keilis" },
        { t: "arasulur", titill: "Heildarfjöldi þátttakenda í mótum Keilis 2020–2024 og 2026", eining: "þátttakendur", aukastafir: 0, skyring: false, atridi: [
          { ar: "2020", gildi: "1.706" }, { ar: "2021", gildi: "1.982" }, { ar: "2022", gildi: "1.940" },
          { ar: "2023", gildi: "2.137" }, { ar: "2024", gildi: "2.115" }, { ar: "2026", gildi: "1.752", aherslu: true }] },
        { t: "p", texti: "Tala ársins 2026 nær yfir 13 mót. Tölur fyrir 2025 eru ekki í heimildinni." }] },
    { t: "mynd", breidd: "full", stada: "center 45%", src: M + "islandsmot-flot-tjorn.jpg", alt: "Kylfingar og kylfuberar á flöt handan við tjörn; fjöldi áhorfenda situr í brekkunni fyrir ofan og golfskálinn í baksýn.", texti: "Áhorfendur í brekkunni við flötina handan tjarnarinnar á Íslandsmótinu í golfi á Hvaleyrarvelli 2025" },

    // ───────── Mótaraðir félagsmanna ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Mótaraðir félagsmanna" },
        { t: "p", texti: "Kvennamótaröð Keilis og Mótaröð 65+ eru haldnar til að virkja félagsmenn og efla félagsstarfið. Sbarro-mótaröðin er hluti af barna- og unglingastarfinu og fer fram á Sveinskotsvelli." },
        { t: "p", texti: "Mótaraðirnar eru ekki mót í hefðbundnum skilningi: engir rástímar eru teknir frá fyrir þær. Þátttakendur bóka sig sjálfir eftir sömu reglum og gilda alla daga, og því taka mótaraðirnar minni tíma frá öðrum kylfingum. Þær eru ekki taldar með í mótatölum ársins." }],
      haegri: [
        { t: "tafla", titill: "Mótaraðir félagsmanna 2026", dalkar: ["Mótaröð", "Umferðir", "Skráningar"], radir: [
          ["Kvennamótaröð, Hvaleyrarvöllur", "11", "294"],
          ["Kvennamótaröð, Sveinskotsvöllur", "11", "141"],
          ["Mótaröð 65+", "5", "105"],
          ["Sbarro-mótaröðin, Sveinskotsvöllur", "2", "94"]] }] },

    // ───────── Innanfélagsmót og skemmtanir ─────────
    { t: "hluti", snid: "kort",
      blokkir: [
        { t: "h2", texti: "Innanfélagsmót og aðrar skemmtanir" },
        { t: "p", texti: "Auk mótaskrárinnar stendur Keilir fyrir viðburðum sem fyrst og fremst eru ætlaðir félagsmönnum og snúast ekki síður um félagsskapinn en golfið." },
        { t: "skref", atridi: [
          { dags: "16. júní", tala: "123", texti: "keppendur á Jónsmessunni, „Hefnd vallarstjórans“" },
          { dags: "2. júlí", tala: "18", texti: "holur í golfreglukvissi í golfskálanum" },
          { dags: "10. október", tala: "90", texti: "keppendur í Bændaglímunni, síðasta móti ársins" }] }],
      vinstri: [
        { t: "listi", atridi: [
          "**Jónsmessan** fór fram þriðjudaginn 16. júní undir yfirskriftinni „Hefnd vallarstjórans“. Eftirspurnin var gríðarleg, uppselt varð á örskömmum tíma og myndaðist biðlisti.",
          "**Bikarkeppni Keilis** er haldin í samstarfi við Hjarta Hafnarfjarðar. Fyrst er leikin 18 holu punktakeppni og 16 efstu komast áfram í holukeppni með forgjöf. Leiknar eru fjórar umferðir yfir sumarið þar til einn stendur uppi sem Bikarmeistari Keilis.",
          "**Golfreglukviss** var haldið í golfskálanum fimmtudagskvöldið 2. júlí, rétt fyrir Meistaramótið. Það var sett upp sem 18 holu hringur með raundæmum og almennum golfreglum, og strákarnir í Steve Dagskrá stýrðu því."] }],
      haegri: [
        { t: "listi", atridi: [
          "**Bændaglíman** laugardaginn 10. október var síðasta mót mótaskrárinnar. Skráning var mjög góð og félagsmenn léku tveir og tveir saman og slógu botninn í sumarið.",
          "**Keilisferð til Spánar.** Fimmtudaginn 22. október hélt tæplega 50 manna hópur Keilisfélaga til Fairplay á Spáni í samstarfi við Golfsögu. Hópnum var skipt í tvö lið sem kepptu alla ferðina, meðal annars í Texas, Irish Rumble og betri bolta. Stefnt er að nýrri ferð haustið 2027.",
          "**Skötuveisla Keilis** á Þorláksmessu er orðin fastur liður í vetrarstarfinu. Síðast mættu 183 gestir í tveimur hollum, og allur ágóði rennur til barna- og unglingastarfs Keilis."] }] },

    // ───────── Mótaskrá 2027 ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Mótaskrá 2027: fleiri félagsmenn á völlinn um helgar" },
        { t: "p", texti: "Opnu mótin árið 2026 voru fjögur: **Opna Kristalsmótið**, **Opna kvennamótið**, **Opna Icewear** og **Opna NOCCO**. Í drögum að mótaskrá 2027 fellur Minningarmót GFS & KP niður og opnum mótum styrktaraðila fækkar úr þremur í eitt. Drögin eru ekki endanleg og dagsetningar liggja ekki fyrir." },
        { t: "listi", atridi: [
          "**Félagsmenn eiga að ganga fyrir um helgar.** Opnu mótin eru haldin um helgar og taka stóran hluta rástíma dagsins. Hver helgardagur sem losnar er heill dagur sem félagsmenn geta bókað á eigin velli.",
          "**Helgartímar eru eftirsóttastir.** Eftirspurn félagsmanna er mest um helgar yfir sumarið. Átta mót voru haldin um helgar 2026 og þeim fækkar á næsta ári.",
          "**Opnu mótin þjóna fyrst og fremst gestum.** Þau eru mikilvæg tekjulind, en stór hluti keppenda kemur utan klúbbsins. Mót sem þjóna félagsmönnum, svo sem Meistaramótið, Bændaglíman og vinamót við nágrannaklúbba, haldast óbreytt.",
          "**Mótaskráin verður markvissari.** Mótin dreifast á tólf viðburði frá maí til október, með þungann í júní, júlí og september, og meira rými verður fyrir almennan leik á hásumri."] }],
      haegri: [
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "3", texti: "helgarmót falla niður 2027" },
          { tala: "4", texti: "opin mót haldin 2026" },
          { tala: "12", texti: "mót á mótaskrá 2027, frá maí til október" }] }] },

    // ───────── Mótaskrá 2026 og drög 2027 hlið við hlið ─────────
    { t: "hluti", afast: true, jafnt: true,
      blokkir: [
        { t: "h2", texti: "Mótaskráin 2026 og drög að 2027" },
        { t: "p", texti: "Drögin eru úr mótaáætlun 2027 sem kynnt var stjórn 18. nóvember 2026. Þar eru mótin aðeins sett á mánuð; dagsetningar verða ákveðnar þegar mótaskráin er gefin út í vor. Fjarðarbikarinn er bikarkeppni Keilis." }],
      vinstri: [
        { t: "h3", texti: "Mótaskrá 2026: 15 mót" },
        { t: "motadagatal", titill: "Mótaskrá Keilis 2026", samantekt: [{ stada: "haldid", texti: "haldið 2026" }, { stada: "laust", texti: "fellur niður 2027" }], atridi: [
          { dags: "25.–31. maí", heiti: "Bikarkeppni Keilis" },
          { dags: "13. júní", heiti: "Opna Kristals" },
          { dags: "16. júní", heiti: "Jónsmessan" },
          { dags: "júní", heiti: "Vinkvennamót GK & GO" },
          { dags: "28. júní", heiti: "Minningarmót GFS & KP", stada: "laust" },
          { dags: "5.–11. júlí", heiti: "Meistaramótið" },
          { dags: "17.–19. júlí", heiti: "Hvaleyrarbikarinn" },
          { dags: "1. ágúst", heiti: "Opna Icewear" },
          { dags: "15. ágúst", heiti: "Opna kvennamótið" },
          { dags: "20.–22. ágúst", heiti: "Íslandsmót unglinga" },
          { dags: "5. sept.", heiti: "Fyrirtækja­keppnin" },
          { dags: "september", heiti: "FH-mótið" },
          { dags: "19. sept.", heiti: "Opna NOCCO" },
          { dags: "25. sept.", heiti: "Haukamótið" },
          { dags: "10. október", heiti: "Bændaglíman" }] }],
      haegri: [
        { t: "h3", texti: "Drög að mótaskrá 2027: 12 mót" },
        { t: "motadagatal", titill: "Drög að mótaskrá Keilis 2027", samantekt: [], atridi: [
          { dags: "maí", heiti: "Fjarðarbikarinn" },
          { dags: "júní", heiti: "Jónsmessan" },
          { dags: "júní", heiti: "Vinkvennamót GK & GO" },
          { dags: "júní", heiti: "Opna Ölgerðin" },
          { dags: "júlí", heiti: "Meistaramótið" },
          { dags: "júlí", heiti: "Hvaleyrarbikarinn" },
          { dags: "ágúst", heiti: "Opna kvennamótið" },
          { dags: "september", heiti: "Íslandsmót unglinga" },
          { dags: "september", heiti: "Fyrirtækja­keppnin" },
          { dags: "september", heiti: "Haukamótið" },
          { dags: "september", heiti: "FH-mótið" },
          { dags: "október", heiti: "Bændaglíman" }] }] },

    // ───────── Fjárhagsleg áhrif ─────────
    { t: "hluti", snid: "kort", kort: true,
      vinstri: [
        { t: "h2", texti: "Fjárhagsleg áhrif" },
        { t: "p", texti: "Fækkun móta hefur áhrif á tekjur. Mótaáætlun 2027 er sett upp í þremur sviðsmyndum þar sem þátttaka er ýmist óbreytt frá 2026, 10% minni eða 10% meiri, með óbreyttu verði." },
        { t: "p", texti: "Í grunnspá lækka mótatekjur um tæpar 3,8 milljónir króna frá 2026, sem eru nákvæmlega tekjur mótanna þriggja. Miðað við rekstraráætlun 2026 er lækkunin um 2,1 milljón. Miðað við raunskráningar og verð 2026 námu tekjur af mótunum þremur um 4,1 milljón, svo lækkunin gæti orðið nokkru meiri." },
        { t: "p", texti: "Stjórn og starfsfólk líta á þetta sem fjárfestingu í þjónustu við félagsmenn. Árgjöldin eru undirstaða rekstrarins og aðgengi að vellinum á bestu tímum er það sem félagsmenn greiða fyrir. Verðlagning mótanna sem eftir standa og ný tekjutækifæri á virkum dögum verða skoðuð." }],
      haegri: [
        { t: "h3", texti: "Mótatekjur, m.kr." },
        { t: "arasulur", titill: "Mótatekjur í milljónum króna: tekjuspá 2026 og þrjár sviðsmyndir fyrir 2027", eining: "m.kr.", aukastafir: 1, skyring: false, allarTolur: true, atridi: [
          { ar: "Tekjuspá 2026", stutt: "2026", gildi: "19,8" },
          { ar: "Svartsýn 2027", stutt: "Svartsýn", gildi: "14,4", aaetlun: true },
          { ar: "Grunnspá 2027", stutt: "Grunnspá", gildi: "16,0", aaetlun: true, aherslu: true },
          { ar: "Bjartsýn 2027", stutt: "Bjartsýn", gildi: "17,6", aaetlun: true }] },
        { t: "p", texti: "Röndóttu súlurnar eru áætlun. Rekstraráætlun 2026 gerði ráð fyrir 18,2 m.kr. í mótagjöld." }],
      eftir: [
        { t: "tolukort", atridi: [
          { heiti: "Svartsýn spá", tala: "14,4", breyting: "−3,7", texti: "m.kr. frá rekstraráætlun 2026 · 1.332 þátttakendur (10% færri)" },
          { heiti: "Grunnspá", tala: "16,0", breyting: "−2,1", texti: "m.kr. frá rekstraráætlun 2026 · 1.480 þátttakendur, sami fjöldi og verð og 2026" },
          { heiti: "Bjartsýn spá", tala: "17,6", breyting: "−0,5", texti: "m.kr. frá rekstraráætlun 2026 · 1.628 þátttakendur (10% fleiri)" }] }] },

    // ───────── Boðsmót fyrirtækja ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Nýjar reglur um boðsmót fyrirtækja" },
        { t: "p", texti: "Auk mótanna á mótaskrá eru haldin boðsmót fyrirtækja á Hvaleyrarvelli þar sem ræst er út á öllum teigum samtímis. Slík mót loka vellinum fyrir öllum öðrum á meðan þau standa yfir." },
        { t: "p", texti: "Stjórn Keilis hefur nú breytt samþykktum sínum: **boðsmót fyrirtækja sem ræst eru út á öllum teigum mega ekki hefjast eftir klukkan 10 að morgni á virkum dögum.** Þá lýkur mótunum fyrr og völlurinn opnast fyrir félagsmenn síðdegis og undir kvöld. Fyrirtæki geta áfram haldið mót hjá Keili, en á tímum sem rekast síður á við leik félagsmanna." }],
      haegri: [
        { t: "tafla", snid: "texti", titill: "Boðsmót fyrirtækja 2026 með 60 eða fleiri þátttakendum", dalkar: ["Mót", "Dagur", "Ræsing", "Þátttakendur"], radir: [
          ["Boðsmót COWI", "fim. 25. júní", "13:00", "96"],
          ["Góðgerðargolfmót Landsbankans", "fös. 7. ágúst", "13:00", "65"],
          ["Golfmót Icelandair Cargo", "mið. 26. ágúst", "13:00", "72"],
          ["Boðsmót Rönning", "fim. 3. sept.", "13:00", "77"],
          ["Boðsmót Ölgerðarinnar", "þri. 8. sept.", "11:00", "79"]] },
        { t: "p", texti: "Öll fimm mótin voru á virkum dögum og öll hófust eftir klukkan 10." }] },

    // ───────── Lokaorð ─────────
    { t: "hluti", snid: "dokkt", yfirmerking: "Framundan",
      blokkir: [
        { t: "h2", texti: "Völlurinn þegar félagsmenn vilja spila" },
        { t: "p", texti: "Mótahald verður áfram stór og lifandi þáttur í starfi Keilis. Með færri en markvissari mótum og skýrari reglum um boðsmót fyrirtækja er jafnvæginu hnikað í átt að því sem skiptir félagsmenn mestu máli: að komast á völlinn sinn þegar þeir vilja spila." }] },

    { t: "hluti", snid: "fotur", blokkir: [
      { t: "p", texti: "Heimildir: Mótamál 2026 og mótaskrá 2027 (26. nóvember 2026) og mótakerfi Keilis. Skráðir keppendur í 13 mótum; mótaraðir félagsmanna eru ekki taldar með." }] },
  ],
};

export default { ...sida, efnisar: "2026" };

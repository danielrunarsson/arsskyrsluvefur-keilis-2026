// Leikhraði 2026 – mælingar TagMarshal á Hvaleyrarvelli 2025 og 2026, tengdar rástímabókunum úr Golfbox.
// Sér skrá svo kaflinn rekist ekki á aðrar breytingar í efnisskránni; hún er flutt inn í síðulistann í efni-2025.js
// (í stað síðunnar „tagmarshal“ í Skýrslu stjórnar). Slóðin helst óbreytt.
// Dagar eru í þremur flokkum:
// – Mótsdagar = dagar með skráðu móti eða átta eða fleiri samfelldum lokuðum rástímum milli 06:30 og 14:45
//   (mót sem eru skráð sem lokun).
// – Dagar með gestahópum = dagar með styttri lokunum (gestahópar, t.d. fyrirtækjahópar).
// – Venjulegir dagar = aðrir dagar með mælingu og að minnsta kosti 10 bókuðum ráshópum.
// Viðhaldslokanir mán/mið/fös 06:30–07:33 eru ekki taldar. Meðaltöl eru vegin með fjölda ráshópa, eins og hjá TagMarshal.
// Viðmiðstími = markmið TagMarshal fyrir hvern ráshóp, að meðaltali um 4:29.

const sida = {
  slug: "tagmarshal", kafli: "stjorn", heiti: "Leikhraði", snid: "heilsida", efnisar: "2026",
  fyrirsogn: "Leikhraðinn á ", fyrirsognSkaletrun: "Hvaleyri", kicker: "Ársskýrsla Keilis 2026 · Leikhraði",
  heimild: "https://2025.keilir.is/tagmarshal/",
  blokkir: [
    // ───────── Haus ─────────
    { t: "hluti", snid: "hetja",
      vinstri: [
        { t: "p", texti: "Annað sumarið í röð fylgdist TagMarshal-kerfið með því hve lengi hver ráshópur var að leika Hvaleyrarvöll." },
        { t: "p", texti: "Á venjulegum dögum gekk leikurinn vel. Meðalhringurinn var **4 klst. og 16 mín.** og á nærri níu af hverjum tíu dögum var hann innan viðmiðstímans. Lengst tekur hringurinn á mótsdögum." }],
      haegri: [
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "4:16", texti: "meðalhringur á venjulegum dögum" },
          { tala: "88%", texti: "venjulegra daga innan viðmiðstímans" },
          { tala: "4:40", texti: "meðalhringur á mótsdögum" }] }] },

    // ───────── Lykiltölur ─────────
    { t: "hluti", blokkir: [
      { t: "tolukort", atridi: [
        { heiti: "Meðalhringur allra mældra ráshópa", tala: "4:23", texti: "4:28 árið 2025" },
        { heiti: "Hringir meira en hálftíma yfir viðmiði", tala: "7%", texti: "helmingi færri en árið 2025, þegar þeir voru 15%" },
        { heiti: "Ráshópar mældir", tala: "2.925", texti: "2.232 árið 2025" }] },
      { t: "p", texti: "Árið 2026 var mælt frá 17. maí til 11. október, lengur en árið áður. Hringir á vorin og haustin eru styttri, svo hluti af styttingunni skýrist af lengra tímabili. Yfir sömu sumarmánuði var hraðinn svipaður bæði árin." }] },

    // ───────── Hve mikið var mælt ─────────
    // 2.925 mældir ráshópar af 8.579 bókuðum á mælingardögum (Golfbox, 18. maí – 11. okt.) = 34%.
    // 3,25 kylfingar í ráshópi að meðaltali → um 9.500 hringir. 7% yfir hálftíma ≈ 205 ráshópar ≈ 670 hringir.
    { t: "hluti", afast: true,
      vinstri: [
        { t: "h2", texti: "Þriðji hver ráshópur mældur" },
        { t: "p", texti: "TagMarshal mælir ekki alla ráshópa. Árið 2026 voru mældir **2.925 ráshópar**, um þriðjungur allra ráshópa sem áttu bókaðan rástíma á mælingardögunum. Það er stórt úrtak og gefur góða mynd af leikhraðanum." },
        { t: "p", texti: "Í hverjum ráshópi voru að jafnaði 3,25 kylfingar, svo mælingin nær til um **9.500 hringja**. Aðeins um 670 þeirra, eða um tveir af hverjum hundrað bókuðum hringjum, fóru meira en hálftíma fram yfir viðmiðstímann." }],
      haegri: [
        { t: "hopur", tala: "100", fyrra: "66", synaTala: "34", dalkar: 20, texti: "af hverjum 100 bókuðum ráshópum voru mældir",
          skyringFast: "Ekki mældir", skyringMunur: "Mældir af TagMarshal",
          lysing: "Af hverjum 100 ráshópum sem áttu bókaðan rástíma á mælingardögunum 2026 voru 34 mældir af TagMarshal. Hver ráshópur er sýndur sem golfkúla og mældu ráshóparnir gylltir." }] },
    { t: "hluti", afast: true, blokkir: [
        { t: "tolukort", atridi: [
          { heiti: "Hringir mældir", tala: "9.500", texti: "um það bil, 2.925 ráshópar" },
          { heiti: "Bókaðir ráshópar á mælingardögum", tala: "8.579", texti: "18. maí til 11. október" },
          { heiti: "Hringir meira en hálftíma yfir viðmiði", tala: "670", texti: "um 2% allra bókaðra hringja" }] }] },

    // ───────── 2025 og 2026 ─────────
    { t: "hluti", afast: true, jafnt: true,
      blokkir: [
        { t: "h2", texti: "Styttri hringir og færri mjög hægir" },
        { t: "p", texti: "Hringurinn styttist á flestum tímum dags frá árinu 2025, mest hjá þeim sem fóru út milli kl. 7 og 8. Mjög hægum hringjum, meira en hálftíma yfir viðmiði, fækkaði um helming." }],
      vinstri: [
        { t: "handlod", titill: "Meðalhringur eftir rástíma", flokkar: ["2025", "2026"], fra: "4:00", til: "4:40",
          athugasemd: "Allir mældir ráshópar bæði árin. Fáir ráshópar fara út fyrir kl. 7 og þeir eru ekki sýndir.", atridi: [
          { heiti: "kl. 7–8", gildi: ["4:31", "4:13"] },
          { heiti: "kl. 8–9", gildi: ["4:22", "4:18"] },
          { heiti: "kl. 9–10", gildi: ["4:26", "4:21"] },
          { heiti: "kl. 10–11", gildi: ["4:26", "4:28"] },
          { heiti: "kl. 11–12", gildi: ["4:34", "4:29"] },
          { heiti: "kl. 12–13", gildi: ["4:35", "4:27"] },
          { heiti: "kl. 13–14", gildi: ["4:34", "4:27"] },
          { heiti: "kl. 14–15", gildi: ["4:31", "4:20"] },
          { heiti: "kl. 15–16", gildi: ["4:26", "4:20"] },
          { heiti: "Eftir kl. 16", gildi: ["4:17", "4:17"] }] }],
      haegri: [
        { t: "h3", texti: "Hringir miðað við viðmiðstíma" },
        { t: "skipting", titill: "2025, % hringja", eining: "%", aukastafir: 0, merkiFra: 50, atridi: [
          { heiti: "Innan viðmiðs", gildi: "57" },
          { heiti: "Allt að 30 mín. yfir", gildi: "27" },
          { heiti: "Meira en 30 mín. yfir", gildi: "15" }] },
        { t: "skipting", titill: "2026, % hringja", eining: "%", aukastafir: 0, merkiFra: 50, atridi: [
          { heiti: "Innan viðmiðs", gildi: "59" },
          { heiti: "Allt að 30 mín. yfir", gildi: "34" },
          { heiti: "Meira en 30 mín. yfir", gildi: "7" }] }] },

    // ───────── Þrjár tegundir daga ─────────
    { t: "hluti", snid: "kort",
      vinstri: [
        { t: "h2", texti: "Mótin taka lengstan tíma" },
        { t: "p", texti: "Á mótsdögum var meðalhringurinn **4 klst. og 40 mín.**, 24 mínútum lengri en á venjulegum dögum. Aðeins um þriðji hver mótsdagur var innan viðmiðstímans. Mótsdagar voru 37 talsins á Hvaleyrarvelli í sumar." },
        { t: "p", texti: "Á dögum þegar gestahópar, til dæmis fyrirtækjahópar, léku völlinn var meðalhringurinn **4 klst. og 21 mín.**, aðeins fimm mínútum lengri en á venjulegum dögum. Átta af hverjum tíu slíkum dögum voru innan viðmiðstímans." }],
      haegri: [
        { t: "topplisti", snid: "hlutfall", fra: "230", titill: "Meðalhringur 2026, klst.:mín.", athugasemd: "1.728 ráshópar á 76 venjulegum dögum, 446 á 21 degi með gestahópum og 751 á 37 mótsdögum. Súlurnar byrja við 3:50. Viðmiðstíminn er að jafnaði um 4:30.", atridi: [
          { heiti: "Venjulegur dagur", gildi: "256", birta: "4:16" },
          { heiti: "Dagur með gestahópum", gildi: "261", birta: "4:21" },
          { heiti: "Mótsdagur", gildi: "280", birta: "4:40" }] }] },

    // ───────── Yfir daginn og vikuna ─────────
    { t: "hluti", afast: true, jafnt: true,
      blokkir: [
        { t: "h2", texti: "Yfir daginn og vikuna" },
        { t: "p", texti: "Á venjulegum dögum er hringurinn svipaður allan daginn, um 4:13–4:19, og alla virka daga. Sunnudagar eru hægastir, 4:25. Á dögum með gestahópum lengist hringurinn um nokkrar mínútur eftir hádegi. Á mótsdögum lengist hann fram eftir morgni og er lengstur hjá þeim sem fara út milli kl. 11 og 12, nærri fimm klukkustundir." }],
      vinstri: [
        { t: "timasulur", titill: "Meðalhringur eftir rástíma 2026", flokkar: ["Venjulegir dagar", "Með gestahópum", "Mótsdagar"], fra: "3:50",
          athugasemd: "Súlurnar byrja við 3:50. Fáir ráshópar fara út fyrir kl. 7 og þeir eru ekki sýndir. Á dögum með gestahópum fóru aðeins sjö ráshópar út milli kl. 7 og 8.", atridi: [
          { heiti: "kl. 7–8", gildi: ["4:03", null, "4:19"] },
          { heiti: "kl. 8–9", gildi: ["4:13", "4:11", "4:33"] },
          { heiti: "kl. 9–10", gildi: ["4:13", "4:20", "4:40"] },
          { heiti: "kl. 10–11", gildi: ["4:19", "4:22", "4:49"] },
          { heiti: "kl. 11–12", gildi: ["4:19", "4:21", "4:58"] },
          { heiti: "kl. 12–13", gildi: ["4:16", "4:26", "4:53"] },
          { heiti: "kl. 13–14", gildi: ["4:19", "4:32", "4:46"] },
          { heiti: "kl. 14–15", gildi: ["4:15", "4:26", "4:35"] },
          { heiti: "kl. 15–16", gildi: ["4:18", "4:25", "4:26"] },
          { heiti: "Eftir kl. 16", gildi: ["4:19", "4:06", "4:16"] }] }],
      haegri: [
        { t: "timasulur", titill: "Meðalhringur eftir vikudögum 2026", flokkar: ["Venjulegir dagar", "Með gestahópum", "Mótsdagar"], fra: "3:50",
          athugasemd: "Súlurnar byrja við 3:50. Vikudagar með færri en þremur slíkum dögum eru ekki sýndir.", atridi: [
          { heiti: "Mánudagur", gildi: ["4:15", null, null] },
          { heiti: "Þriðjudagur", gildi: ["4:13", null, "4:35"] },
          { heiti: "Miðvikudagur", gildi: ["4:17", null, "4:33"] },
          { heiti: "Fimmtudagur", gildi: ["4:12", null, "4:36"] },
          { heiti: "Föstudagur", gildi: ["4:18", "4:17", "4:49"] },
          { heiti: "Laugardagur", gildi: ["4:18", "4:22", "4:41"] },
          { heiti: "Sunnudagur", gildi: ["4:25", "4:33", "4:42"] }] }] },

    // ───────── Holurnar ─────────
    { t: "hluti", snid: "dokkt",
      blokkir: [
        { t: "h2", texti: "Hvar tefst leikurinn?" },
        { t: "p", texti: "Mælingarnar sýna hve lengi ráshópar eru á hverri holu. Mest bið myndast á **7., 8., 14. og 18. holu**, þar sem ráshópar eru um tveimur mínútum lengur en viðmiðið gerir ráð fyrir, mest á brautinni. Á **9., 10. og 12. holu** vinna ráshóparnir hins vegar upp tíma." },
        { t: "p", texti: "Mestur árangur náðist á **13. holu**, þar sem ráshópar voru nærri mínútu fljótari en árið 2025, og á **5. og 10. holu**, um 40 sekúndum fljótari." }] },

    { t: "hluti", snid: "fotur", blokkir: [
      { t: "p", texti: "Heimildir: TagMarshal (mælingar á ráshópum á Hvaleyrarvelli 2025 og 2026) og rástímabókanir í Golfbox. Mótsdagar eru dagar með móti á Hvaleyrarvelli, líka mót sem eru bókuð sem frátekin rástímaröð. Dagar með gestahópum eru dagar þar sem hópur hafði frátekna nokkra rástíma. Venjulegir dagar eru aðrir dagar með að minnsta kosti 10 bókuðum ráshópum. TagMarshal mælir ekki alla ráshópa." }] },

    // ───────── Viðurkenning (lokapunktur síðunnar) ─────────
    // Heimild: https://www.tagmarshal.com/awards/ – Keilir Golf Club í gullflokki 2026. 50 demant, 105 platína, 143 gull.
    { t: "hluti", snid: "kort",
      vinstri: [
        { t: "h2", texti: "Gullviðurkenning TagMarshal" },
        { t: "p", texti: "Árangurinn vakti athygli. TagMarshal veitti Keili **gullviðurkenningu fyrir árið 2026** fyrir góðan leikhraða og skipulag á vellinum." },
        { t: "p", texti: "TagMarshal starfar með yfir 1.000 golfvöllum um allan heim og ber leikhraðann saman við sambærilega velli, miðað við lengd og erfiðleika vallarins og fjölda mældra ráshópa. Um 300 vellir hlutu viðurkenningu í þremur flokkum: demant, platínu og gulli. Í gullflokknum með Keili eru meðal annars **Shinnecock Hills, Medinah, Lahinch og Royal Dublin**." },
        { t: "p", texti: "Þetta er viðurkenning til allra sem leika Hvaleyrina: kylfinganna sem halda góðum hraða og starfsfólksins sem fylgist með leiknum. Takk fyrir sumarið." },
        { t: "hnappur", texti: "Verðlaunahafar TagMarshal 2026", href: "https://www.tagmarshal.com/awards/" }],
      haegri: [
        { t: "vidurkenning", efst: "TagMarshal", bordi: "Gull 2026–27", nedst: "Leikhraði", stjornur: 5,
          lysing: "Skjöldur: gullviðurkenning TagMarshal 2026–27 fyrir leikhraða, með fimm stjörnum.",
          texti: "Keilir í gullflokki TagMarshal 2026" }] }
  ]
};

export default sida;

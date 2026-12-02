// Leikhraði 2026 – mælingar TagMarshal á Hvaleyrarvelli 2025 og 2026, tengdar rástímabókunum úr Golfbox.
// Sér skrá svo kaflinn rekist ekki á aðrar breytingar í efnisskránni; hún er flutt inn í síðulistann í efni-2025.js
// (í stað síðunnar „tagmarshal“ í Skýrslu stjórnar). Slóðin helst óbreytt.
// Mótsdagar = dagar með skráðu móti eða átta eða fleiri samfelldum lokuðum rástímum milli 06:30 og 14:45
// (mót sem eru skráð sem lokun). Styttri lokanir eru gestahópar. Viðhaldslokanir mán/mið/fös 06:30–07:33 eru ekki taldar.
// Venjulegir dagar = aðrir dagar með mælingu og að minnsta kosti 10 bókuðum ráshópum.
// Viðmiðstími = markmið TagMarshal fyrir hvern ráshóp, að meðaltali um 4:29.

const sida = {
  slug: "tagmarshal", kafli: "stjorn", heiti: "Leikhraði", snid: "heilsida", efnisar: "2026",
  fyrirsogn: "Leikhraðinn á ", fyrirsognSkaletrun: "Hvaleyri", kicker: "Ársskýrsla Keilis 2026 · Leikhraði",
  heimild: "https://2025.keilir.is/tagmarshal/",
  blokkir: [
    // ───────── Haus ─────────
    { t: "hluti", snid: "hetja",
      vinstri: [
        { t: "p", texti: "Annað sumarið í röð fylgdist TagMarshal-kerfið með því hve lengi hver ráshópur var að leika Hvaleyrarvöll. Kerfið gefur hverjum ráshópi viðmiðstíma, að jafnaði um **4 klukkustundir og 30 mínútur** fyrir 18 holur." },
        { t: "p", texti: "Á venjulegum dögum gekk leikurinn vel. Meðalhringurinn var **4 klst. og 11 mín.** og á nærri níu af hverjum tíu dögum var hann innan viðmiðstímans. Lengst tekur hringurinn á mótsdögum." }],
      haegri: [
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "4:11", texti: "meðalhringur á venjulegum dögum" },
          { tala: "87%", texti: "venjulegra daga innan viðmiðstímans" },
          { tala: "4:37", texti: "meðalhringur á mótsdögum" }] }] },

    // ───────── Lykiltölur ─────────
    { t: "hluti", blokkir: [
      { t: "tolukort", atridi: [
        { heiti: "Meðalhringur allra mældra ráshópa", tala: "4:23", texti: "4:28 árið 2025" },
        { heiti: "Hringir meira en hálftíma yfir viðmiði", tala: "7%", texti: "helmingi færri en árið 2025, þegar þeir voru 15%" },
        { heiti: "Ráshópar mældir", tala: "2.925", texti: "2.232 árið 2025" },
        { heiti: "Kylfingar úr öðrum klúbbum", tala: "10%", texti: "af þeim sem bókuðu rástíma á Hvaleyrarvelli" }] },
      { t: "p", texti: "Árið 2026 var mælt frá 17. maí til 11. október, lengur en árið áður. Hringir á vorin og haustin eru styttri, svo hluti af styttingunni skýrist af lengra tímabili. Yfir sömu sumarmánuði var hraðinn svipaður bæði árin." }] },

    // ───────── Mótsdagar ─────────
    { t: "hluti", snid: "kort",
      vinstri: [
        { t: "h2", texti: "Mótin taka lengstan tíma" },
        { t: "p", texti: "Á mótsdögum var meðalhringurinn **4 klst. og 37 mín.**, 26 mínútum lengri en á venjulegum dögum. Aðeins um þriðji hver mótsdagur var innan viðmiðstímans. Mótsdagar voru 37 talsins á Hvaleyrarvelli í sumar." },
        { t: "p", texti: "Á dögum þegar gestahópar, til dæmis fyrirtækjahópar, léku völlinn lengdist hringurinn um nokkrar mínútur. Átta af hverjum tíu slíkum dögum voru samt innan viðmiðstímans." },
        { t: "p", texti: "Á venjulegum dögum án hópa og móta var meðalhringurinn 4 klst. og 9 mín." }],
      haegri: [
        { t: "topplisti", snid: "hlutfall", fra: "230", titill: "Meðalhringur eftir tegund dags 2026, klst.:mín.", athugasemd: "76 venjulegir dagar, 21 dagur með gestahópi og 37 mótsdagar. Súlurnar byrja við 3:50. Viðmiðstíminn er að jafnaði um 4:30.", atridi: [
          { heiti: "Venjulegur dagur", gildi: "249", birta: "4:09" },
          { heiti: "Með gestahópi", gildi: "258", birta: "4:18" },
          { heiti: "Mótsdagur", gildi: "277", birta: "4:37" }] }] },

    // ───────── Gestir ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Gestir hægja lítið á leiknum" },
        { t: "p", texti: "Um tíundi hver kylfingur á Hvaleyrarvelli kemur úr öðrum klúbbi. Dagar með mörgum gestum eru ekki áberandi hægari en aðrir. Árið 2026 voru þeir dagar nokkrum mínútum hægari, en samt vel innan viðmiðstímans. Árið 2025 voru þeir dagar fljótastir allra." }],
      haegri: [
        { t: "h2", texti: "Hraðari á morgnana" },
        { t: "p", texti: "Hringurinn styttist mest hjá þeim sem fóru út milli kl. 7 og 8, um 18 mínútur frá árinu 2025. Hann styttist líka um 5–11 mínútur hjá þeim sem fóru út milli kl. 11 og 16." }] },

    // ───────── Holurnar ─────────
    { t: "hluti", snid: "dokkt",
      blokkir: [
        { t: "h2", texti: "Hvar tefst leikurinn?" },
        { t: "p", texti: "Mælingarnar sýna hve lengi ráshópar eru á hverri holu. Mest bið myndast á **7., 8., 14. og 18. holu**, þar sem ráshópar eru um tveimur mínútum lengur en viðmiðið gerir ráð fyrir, mest á brautinni. Á **9., 10. og 12. holu** vinna ráshóparnir hins vegar upp tíma." },
        { t: "p", texti: "Mestur árangur náðist á **13. holu**, þar sem ráshópar voru nærri mínútu fljótari en árið 2025, og á **5. og 10. holu**, um 40 sekúndum fljótari." }] },

    { t: "hluti", blokkir: [
      { t: "p", texti: "Heimildir: TagMarshal (mælingar á ráshópum á Hvaleyrarvelli 2025 og 2026) og rástímabókanir í Golfbox. Mótsdagar eru dagar með móti á Hvaleyrarvelli, líka mót sem eru bókuð sem frátekin rástímaröð. Venjulegir dagar eru aðrir dagar með að minnsta kosti 10 bókuðum ráshópum. TagMarshal mælir ekki alla ráshópa." }] }
  ]
};

export default sida;

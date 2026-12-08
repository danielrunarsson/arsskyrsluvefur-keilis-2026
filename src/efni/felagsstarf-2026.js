// Félagsstarf Keilis 2026 – forsíða kaflans. Efni úr undirsíðunum (motahald-2026.js, eldri-2026.js,
// kvennastarf-2026.js) og fréttum Keilis 2026 (hreinsunardagurinn, golfreglukvissið, kvennastarfið).
// Sér skrá svo kaflinn rekist ekki á aðrar breytingar í efnisskránni; hún er flutt inn í síðulistann í efni-2025.js
// (í stað síðunnar „felagsstarf“). Slóðin helst óbreytt.
// Heilsíða (snid: "heilsida") í böndum (`hluti`), sama uppbygging og undirsíðurnar.

const K = "myndir/kvennastarf-2026/";

const sida = {
  slug: "felagsstarf", kafli: "felagsstarf", heiti: "Félagsstarf Keilis", snid: "heilsida",
  fyrirsogn: "Samfélagið ", fyrirsognSkaletrun: "í kringum golfið", kicker: "Ársskýrsla Keilis 2026 · Félagsstarf",
  heimild: "https://2025.keilir.is/felagsstarf/",
  blokkir: [
    // ───────── Haus ─────────
    { t: "hluti", snid: "hetja",
      vinstri: [
        { t: "p", texti: "Golf er í eðli sínu einstaklingsíþrótt, en styrkur Keilis felst í **samfélaginu** sem myndast í kringum klúbbinn. Félagsstarfið er brúin milli kylfinganna og klúbbsins, og þar eiga allir að geta fundið sér stað." },
        { t: "p", texti: "Félagsárið 2026 hófst fyrir alvöru á **hreinsunardeginum** í maí. Um sumarið tóku við mótaraðir kvenna og kylfinga 65 ára og eldri, Jónsmessan og Meistaramótið, og árinu lauk með **Bændaglímunni** og Keilisferð til Spánar í október." },
        { t: "p", texti: "Í þessum kafla er sagt frá mótahaldi og skemmtunum, 65+ starfinu og kvennastarfinu." }],
      haegri: [
        { t: "arshjol", titill: "Félagsárið 2026", ar: "2026", midjutexti: "félagsárið", atridi: [
          { dags: "14. maí", fra: "2026-05-14", heiti: "Hreinsunardagurinn", texti: "og kynning á nýjum golfskála" },
          { dags: "maí–sept.", fra: "2026-05-27", til: "2026-09-24", heiti: "Miðvikudagsmótaröð kvenna", texti: "um 130 konur" },
          { dags: "jún.–sept.", fra: "2026-06-11", til: "2026-09-10", heiti: "Mótaröð 65+", texti: "68 kylfingar" },
          { dags: "16. júní", fra: "2026-06-16", heiti: "Jónsmessan", texti: "123 keppendur" },
          { dags: "2. júlí", fra: "2026-07-02", heiti: "Golfreglukviss" },
          { dags: "5.–11. júlí", fra: "2026-07-05", midja: "2026-07-08", heiti: "Meistaramótið", texti: "347 keppendur" },
          { dags: "15. ágúst", fra: "2026-08-15", heiti: "Opna kvennamótið", texti: "161 keppandi" },
          { dags: "5. sept.", fra: "2026-09-05", heiti: "Haustferð Keiliskvenna", texti: "95 konur" },
          { dags: "10. okt.", fra: "2026-10-10", heiti: "Bændaglíman", texti: "90 keppendur" },
          { dags: "22. okt.", fra: "2026-10-22", heiti: "Keilisferð til Spánar", texti: "tæplega 50 félagar" },
          { dags: "23. des.", fra: "2026-12-23", heiti: "Skötuveislan", texti: "á Þorláksmessu" }] }] },
    { t: "mynd", breidd: "full", stada: "center 45%", src: K + "team-olive.jpg", alt: "Stór hópur kvenna í ólífugrænum fatnaði stillir sér upp á grasflöt; trjálundur og fjöll í baksýn.", texti: "Keiliskonur í haustferðinni í Borgarnesi í september" },

    // ───────── Lykiltölur ─────────
    { t: "hluti", blokkir: [
      { t: "tolukort", atridi: [
        { heiti: "Keppendur í mótum", tala: "1.775", texti: "í 13 mótum á mótaskrá" },
        { heiti: "Konur í mótaröðinni", tala: "130", texti: "um það bil, í miðvikudagsmótaröðinni" },
        { heiti: "Kylfingar í mótaröð 65+", tala: "68", texti: "sex mót haldin" },
        { heiti: "Konur í haustferðinni", tala: "95", texti: "á Hótel Hamri í Borgarnesi" }] }] },

    // ───────── Viðburðir ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Viðburðir sem halda samfélaginu saman" },
        { t: "p", texti: "**Hreinsunardagurinn** var haldinn á uppstigningardag, fimmtudaginn 14. maí. Félagsmenn reittu lúpínu, fylltu í kylfuför, settu saman bekki og tíndu rusl á völlunum. Að loknu verki var boðið upp á súpu í golfskálanum, þar sem Ólafur Þór Ágústsson kynnti verkefnið um nýjan golfskála og nýjungar á vellinum. Þátttakendur unnu sér inn rétt til að leika í Hreinsunarmótinu sunnudaginn 17. maí." },
        { t: "p", texti: "Kvöldið 2. júlí, rétt fyrir Meistaramótið, var haldið **golfreglukviss** í golfskálanum. Það var sett upp sem 18 holu hringur með raundæmum og almennum golfreglum, og strákarnir í Steve Dagskrá stýrðu því." },
        { t: "p", texti: "Í október hélt tæplega 50 manna hópur Keilisfélaga til Fairplay á Spáni, og **Skötuveislan** á Þorláksmessu er orðin fastur liður í vetrarstarfinu. Síðast mættu 183 gestir, og allur ágóði rennur til barna- og unglingastarfs Keilis." }],
      haegri: [
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "123", texti: "keppendur á Jónsmessunni, „Hefnd vallarstjórans“" },
          { tala: "90", texti: "keppendur í Bændaglímunni, síðasta móti ársins" },
          { tala: "183", texti: "gestir í Skötuveislunni síðast" }] }] },

    // ───────── Undirsíður ─────────
    { t: "hluti", snid: "kort",
      blokkir: [
        { t: "h2", texti: "Í þessum kafla" },
        { t: "p", texti: "Við tökum alltaf vel í ábendingar um það sem betur má fara í félagsstarfinu." },
        { t: "undirsidur", atridi: [{ heiti: "Mótahald og skemmtanir", slug: "motahald" }, { heiti: "65+ starfið", slug: "eldri" }, { heiti: "Kvennastarfið", slug: "kvennastarf" }] }] },

    { t: "hluti", snid: "fotur", blokkir: [
      { t: "p", texti: "Heimildir: undirsíður kaflans, Mótamál 2026 og mótaskrá 2027 (26. nóvember 2026) og fréttir Keilis 2026 um hreinsunardaginn, golfreglukvissið og kvennastarfið." }] },
  ],
};

export default { ...sida, efnisar: "2026" };

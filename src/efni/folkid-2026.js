// Fólkið 2026 – efni úr skjalinu „Fólkið 2026“ (deilt sem Artifact). Heimildir skjalsins: kynning aðalfundar
// 9. desember 2025, Ársskýrsla vallastjóra 2026, íþróttastarf Keilis 2026, starfsmannalisti des. 2025 – nóv. 2026
// og upplýsingar frá skrifstofu. Öldunganefndin var gulmerkt í skjalinu (óbreytt frá 2025, nema Þórir Gíslason).
// Sér skrá svo kaflinn rekist ekki á aðrar breytingar í efnisskránni; hún er flutt inn í síðulistann í efni-2025.js
// (í stað síðunnar „folkid“ í Skýrslu stjórnar). Slóðin helst óbreytt.
// Heilsíða (snid: "heilsida") í böndum (`hluti`). Haus: `stigatafla`; félagar: `staflar`; fólk sem nafnspjöld
// (`folk` með snid "spjold").

const M = "myndir/folk-2026/";

const sida = {
  slug: "folkid", kafli: "stjorn", heiti: "Fólkið", snid: "heilsida",
  fyrirsogn: "Fólkið á bak við ", fyrirsognSkaletrun: "Keili", kicker: "Ársskýrsla Keilis 2026 · Fólkið",
  heimild: "https://2025.keilir.is/skyrsla-stjornar-folkid/",
  blokkir: [
    // ───────── Haus ─────────
    { t: "hluti", snid: "hetja",
      vinstri: [
        { t: "p", texti: "Golfklúbburinn Keilir er fyrst og fremst fólkið sem í honum starfar: stjórn, starfsfólk, þjálfarar, nefndarfólk og sjálfboðaliðar. Hér er sagt frá því hverjir héldu starfinu gangandi á starfsárinu 2026." },
        { t: "p", texti: "Félögum fjölgaði um **148** á árinu og voru **2.340** í lok starfsársins. Nær öll fjölgunin var á Sveinskotsvelli. Fyrir framlag allra sem lögðu hönd á plóg er klúbburinn þakklátur." }],
      haegri: [
        { t: "stigatafla", yfirskrift: "Keilir 2026", titill: "Fólkið í tölum, starfsárið 2026. Rauðu tölurnar sýna fjölgun á árinu, eins og skor undir pari; 415 bættust við á biðlistann.",
          dalkar: ["", "Fjöldi", "Breyting"], atridi: [
            { heiti: "Félagar", tala: "2.340", breyting: "+148" },
            { heiti: "Sveinskot", tala: "917", breyting: "+143" },
            { heiti: "Hvaleyri", tala: "1.423", breyting: "+5" },
            { heiti: "Biðlisti", tala: "806", breyting: "+415" },
            { heiti: "Vallar|starfsmenn", tala: "20", breyting: "+1" },
            { heiti: "Þjálfarar", tala: "12" },
            { heiti: "Stjórn", tala: "7" }] }] },

    // ───────── Félagar ─────────
    { t: "hluti", jafnt: true,
      vinstri: [
        { t: "h2", texti: "Fjölgunin er á Sveinskotsvelli" },
        { t: "p", texti: "Félögum fjölgaði um 148 á starfsárinu, úr 2.192 í **2.340**. Nær öll fjölgunin, 143 félagar, var á Sveinskotsvelli, enda er Hvaleyrarvöllur fullur og þar fjölgaði aðeins um fimm." },
        { t: "p", texti: "Mest fjölgaði í aldurshópnum 27–70 ára (+135) og meðal 75 ára og eldri (+28), en yngri félögum fækkaði lítillega." },
        { t: "p", texti: "Á biðlista fyrir árið 2027 eru **806**." }],
      haegri: [
        { t: "staflar", titill: "Félagar eftir aldri og völlum", flokkar: ["Hvaleyrarvöllur", "Sveinskotsvöllur"], atridi: [
          { heiti: "0–16 ára", gildi: ["139", "188"], breyting: "−9" },
          { heiti: "19–26 ára", gildi: ["92", "120"], breyting: "−11" },
          { heiti: "27–70 ára", gildi: ["973", "541"], breyting: "+135" },
          { heiti: "71–74 ára", gildi: ["72", "32"], breyting: "+5" },
          { heiti: "75 ára og eldri", gildi: ["147", "36"], breyting: "+28" }],
          athugasemd: "Félagar í lok starfsárs 2026 og breyting frá fyrra ári. Samtals 1.423 á Hvaleyrarvelli og 917 á Sveinskotsvelli. Enginn félagi er skráður í aldursflokkinn 17–18 ára." }] },

    // ───────── Stjórn ─────────
    { t: "hluti", snid: "kort",
      blokkir: [
        { t: "h2", texti: "Stjórn Keilis" },
        { t: "p", texti: "Á aðalfundi Keilis, sem haldinn var þriðjudaginn 9. desember 2025, var Guðmundur Örn Óskarsson endurkjörinn formaður til eins árs. Kosið var um þrjú sæti í stjórn til tveggja ára og voru Már Sveinbjörnsson, Ólafur Ingi Tómasson og Lilja Guðríður Karlsdóttir kjörin. Fyrir í stjórn voru Bjarni Þór Gunnlaugsson, Guðríður Hjördís Baldursdóttir og Sveinn Sigurbergsson." },
        { t: "p", texti: "Á starfsárinu voru haldnir **14 formlegir stjórnarfundir**, auk fjölmargra nefndafunda og annarra vinnufunda." }],
      eftir: [
        { t: "folk", snid: "spjold", titill: "Stjórn starfsárið 2026", atridi: [
          { nafn: "Guðmundur Örn Óskarsson", hlutverk: "Formaður", mynd: M + "gudmundur-orn-oskarsson.jpg" },
          { nafn: "Guðríður Hjördís Baldursdóttir", hlutverk: "Varaformaður", mynd: M + "gudridur-hjordis-baldursdottir.jpg" },
          { nafn: "Bjarni Þór Gunnlaugsson", hlutverk: "Gjaldkeri", mynd: M + "bjarni-thor-gunnlaugsson.jpg" },
          { nafn: "Már Sveinbjörnsson", hlutverk: "Ritari", mynd: M + "mar-sveinbjornsson.jpg" },
          { nafn: "Sveinn Sigurbergsson", hlutverk: "Meðstjórnandi", mynd: M + "sveinn-sigurbergsson.jpg" },
          { nafn: "Ólafur Ingi Tómasson", hlutverk: "Meðstjórnandi", mynd: M + "olafur-ingi-tomasson.jpg" },
          { nafn: "Lilja Guðríður Karlsdóttir", hlutverk: "Meðstjórnandi", merki: "Ný", mynd: M + "lilja-gudridur-karlsdottir.jpg" }] },
        { t: "folk", titill: "Skoðunarmenn ársreiknings", atridi: [
          { nafn: "Jón Hákon Hjaltalín", hlutverk: "Skoðunarmaður" },
          { nafn: "Sigurður Tryggvi Sigurðsson", hlutverk: "Skoðunarmaður" }] }] },

    // ───────── Heilsársstarfsfólk ─────────
    { t: "hluti",
      blokkir: [
        { t: "h2", texti: "Heilsársstarfsfólk" },
        { t: "p", texti: "Fastráðið starfsfólk Keilis sér um rekstur klúbbsins, vallanna, veitingasölunnar, Hraunkots og íþróttastarfsins allt árið. **Bjarki Freyr Ragnarsson** bættist í hópinn á vellinum, en hann hafði áður starfað hjá okkur tímabundið, meðal annars við uppbyggingu nýrrar starfsmannaaðstöðu í áhaldahúsinu. **Jón Árni Kárason** kom nýr til starfa í Hraunkoti." }],
      eftir: [
        { t: "folk", snid: "spjold", titill: "Heilsársstarfsfólk 2026", atridi: [
          { nafn: "Ólafur Þór Ágústsson", hlutverk: "Framkvæmdastjóri", mynd: M + "olafur-thor-agustsson.jpg" },
          { nafn: "Hrefna Helgadóttir", hlutverk: "Veitingasala", mynd: M + "hrefna-helgadottir.jpg" },
          { nafn: "Haukur Jónsson", hlutverk: "Yfirvallarstjóri", mynd: M + "haukur-jonsson.jpg" },
          { nafn: "Rúnar Geir Gunnarsson", hlutverk: "Aðstoðarvallarstjóri", mynd: M + "runar-geir-gunnarsson.jpg" },
          { nafn: "Ingibergur Alex Elvarsson", hlutverk: "Aðstoðarvallarstjóri", mynd: M + "ingibergur-alex-elvarsson.jpg" },
          { nafn: "Sveinn Ingi Nilsen", hlutverk: "Vélvirki, verkstæði" },
          { nafn: "Bjarki Freyr Ragnarsson", hlutverk: "Vallarstarfsmaður", merki: "Nýr" },
          { nafn: "Davíð Kristján Hreiðarsson", hlutverk: "Skrifstofa", mynd: M + "david-kristjan-hreidarsson.jpg" },
          { nafn: "Vikar Jónasson", hlutverk: "Þjónustustjóri", mynd: M + "vikar-jonasson.jpg" },
          { nafn: "Birgir Björn Magnússon", hlutverk: "Íþróttastjóri", mynd: M + "birgir-bjorn-magnusson.jpg" },
          { nafn: "Axel Bóasson", hlutverk: "Afreks- og yfirþjálfari", mynd: M + "axel-boasson.jpg" },
          { nafn: "Nökkvi Andrésson", hlutverk: "Hraunkot" },
          { nafn: "Jón Árni Kárason", hlutverk: "Hraunkot", merki: "Nýr" }] }] },

    // ───────── Á vellinum í sumar ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Á vellinum í sumar" },
        { t: "p", texti: "Alls störfuðu **20** á völlunum í sumar, fimm fastráðnir og 15 með tímabundna ráðningu, einum fleiri en árið 2025." }],
      haegri: [
        { t: "mynd", src: "myndir/u/2025/12/IMG-20251204-WA0014-600x450.jpg", alt: "Vallarstarfsmaður á flatarsláttuvél á Hvaleyrarvelli í morgunsól; sólin lágt á lofti yfir byggðinni.", texti: "Morgunsláttur á Hvaleyrarvelli" }],
      eftir: [
        { t: "nofn", titill: "Starfsfólk með tímabundna ráðningu 2026", atridi: ["Arnar Ómarsson", "Arnór Egill Einarsson", "Ásgeir Bent Ómarsson", "Björgvin Árni Atlason", "Eiríkur Þróttur Helgason", "Elvar Sigþórsson", "Hannes Ívar Ingólfsson", "Haraldur Breki Davíðsson", "Heiðar Bjarki Davíðsson", "Helgi Valur Ingólfsson", "Jakub Lukas", "Jón Örn Ingólfsson", "Kristján Ólafsson", "Tómas Örn Meyer", "Tristan Snær Daníelsson"] }] },

    // ───────── Takk ─────────
    { t: "hluti", snid: "dokkt", jafnt: true,
      blokkir: [
        { t: "h2", texti: "Fólk sem munar um" }],
      vinstri: [
        { t: "h3", texti: "Sjálfboðaliðar á vellinum" },
        { t: "p", texti: "**Benedikt Jónasson** og **Sveinn Sigurbergsson** hlupu í öll verk á vellinum og veittu ómetanlega hjálp á árinu. Við þökkum þeim kærlega fyrir." }],
      haegri: [
        { t: "h3", texti: "Kvödd með þökkum" },
        { t: "p", texti: "**Tinna Jóhannsdóttir** gekk úr stjórn á síðasta aðalfundi. Við þökkum henni kærlega fyrir störf sín í þágu klúbbsins, meðal annars sem formaður íþróttanefndar og markaðsnefndar." },
        { t: "p", texti: "**Christopher Elrick** (Chris) lét af störfum í febrúar 2026. Hann kom aftur til okkar árið 2025 eftir uppbyggingu nýju holanna í Brautarholti og nýttist vel í framkvæmdum á vellinum. Við þökkum honum fyrir vel unnin störf og óskum honum velfarnaðar." }] },

    // ───────── Eftirlit, verslun og veitingar ─────────
    { t: "hluti",
      blokkir: [
        { t: "h2", texti: "Eftirlit, verslun og veitingar" },
        { t: "nofn", titill: "Eftirlit á völlunum", atridi: ["Birkir Óli Júlíusson", "Brynjar Logi", "Erlingur Ari Atlason"] },
        { t: "nofn", titill: "Golfverslun", atridi: ["Aðalbjörg Emma Hafsteinsdóttir", "Arna Diljá Guðjónsdóttir", "Breki Víðisson", "Karitas Ósk Tynes Jónsdóttir"] },
        { t: "nofn", titill: "Veitingasala, með Hrefnu Helgadóttur", atridi: ["Arul Das, matreiðslumaður", "Barbara Warwara", "Ebba Guðríður Ægisdóttir", "Ester Amira Ægisdóttir", "Hekla Hergilsdóttir", "Hulda Karen B. Freysdóttir", "Leszek Józefowski", "Lidia Przybycien", "Líney Anna Baldursdóttir", "Lóa María Jónsdóttir", "Margrét Svava Bjarnadóttir", "Sandra Karen Hjálmarsdóttir", "Sigurbjörg Diljá", "Sigurbjörg Pálsdóttir", "Sigurður Stefán Ólafsson", "Þóranna Sveinsdóttir"] },
        { t: "folk", titill: "Annað", atridi: [
          { nafn: "Ísak Traustason", hlutverk: "Samfélagsmiðlar" },
          { nafn: "Sólar ehf.", hlutverk: "Þjónustusamningur, ræstingar" }] }] },

    // ───────── Þjálfarateymið ─────────
    { t: "hluti", snid: "kort",
      blokkir: [
        { t: "h2", texti: "Þjálfarateymið" },
        { t: "p", texti: "Tólf manns skipuðu þjálfarateymi Keilis árið 2026, og tíu þeirra eru með PGA- eða ÍSÍ-menntun. Nánar er sagt frá þjálfurunum og menntun þeirra í kaflanum um íþróttastarfið." }],
      eftir: [
        { t: "folk", snid: "spjold", titill: "Þjálfarateymi Keilis 2026", atridi: [
          { nafn: "Birgir Björn Magnússon", hlutverk: "Íþróttastjóri", mynd: M + "birgir-bjorn-magnusson.jpg" },
          { nafn: "Axel Bóasson", hlutverk: "Afreks- og yfirþjálfari", mynd: M + "axel-boasson.jpg" },
          { nafn: "Karen Sævarsdóttir", hlutverk: "Golfkennari" },
          { nafn: "Gunnar Geir Gústafsson", hlutverk: "Golfkennari" },
          { nafn: "Ísak Jasonarson", hlutverk: "Golfkennari" },
          { nafn: "Helga Lind Þóreyjardóttir", hlutverk: "Leiðbeinandi" },
          { nafn: "Hjalti Jóhannsson", hlutverk: "Aðstoðarþjálfari" },
          { nafn: "Svanberg Addi Stefánsson", hlutverk: "Þjálfari" },
          { nafn: "Víkingur Óli Eyjólfsson", hlutverk: "Aðstoðarþjálfari" },
          { nafn: "Viktor Tumi Valdimarsson", hlutverk: "Aðstoðarþjálfari" },
          { nafn: "Sigurást Júlía Arnarsdóttir", hlutverk: "Aðstoðarþjálfari" },
          { nafn: "Kristín María Valsdóttir", hlutverk: "Leiðbeinandi" }] }] },

    // ───────── Nefndir og ráð ─────────
    { t: "hluti", blokkir: [
      { t: "h2", texti: "Nefndir og ráð" },
      { t: "p", texti: "Nefndir Keilis starfa samkvæmt skilgreindum sviðum. Þar leggur fjöldi félagsmanna fram tíma sinn og þekkingu, og fyrir það erum við þakklát." },
      { t: "nefndir", atridi: [
        { heiti: "Rekstrarnefnd (rekstrar- og mótamál)", texti: "Bjarni Þór Gunnlaugsson formaður, Guðmundur Örn Óskarsson, Már Sveinbjörnsson og Ólafur Þór Ágústsson." },
        { heiti: "Markaðsnefnd (markaðsmál og skemmtanir)", texti: "Guðríður Hjördís Baldursdóttir formaður, Bjarni Þór Gunnlaugsson, Silja Rún Gunnlaugsdóttir, Vikar Jónasson og Ólafur Þór Ágústsson." },
        { heiti: "Íþróttanefnd (íþrótta-, forgjafar- og nýliðamál)", texti: "Lilja Guðríður Karlsdóttir formaður, Sveinn Sigurbergsson, Birgir Björn Magnússon, Axel Bóasson og Ólafur Þór Ágústsson." },
        { heiti: "Mannvirkjanefnd (mannvirkja- og vallarmál)", texti: "Ólafur Ingi Tómasson formaður, Bjarni Þór Gunnlaugsson, Guðríður Hjördís Baldursdóttir, Lilja Guðríður Karlsdóttir, Sveinn Sigurbergsson, Ólafur Þór Ágústsson, Haukur Jónsson, Ingibergur Alex Elvarsson og Rúnar Geir Gunnarsson." },
        { heiti: "Foreldraráð", texti: "Karen Ósk Lárusdóttir formaður, Birgir Björn Magnússon íþróttastjóri og ritari, Ingibjörg Sveinsdóttir, Guðvarður Björgvin Ólafsson, Guðmundur Valgeir Gunnarsson, Gunnar Þór Sigurjónsson, Elva Rut Sigmarsdóttir og Símon Örn Birgisson." },
        { heiti: "Öldunganefnd 65+", texti: "Már Sveinbjörnsson formaður, Lucinda Grímsdóttir, Björk Ingvarsdóttir, Erna Jónsdóttir og Gunnar Hjaltalín." },
        { heiti: "Kvennanefnd", texti: "Rósa Lyng Svavarsdóttir formaður, Kristín Geirsdóttir, Nína Edvardsdóttir, Rut Sigurvinsdóttir, Sigrún Einarsdóttir og Sigurlaug Jóhannsdóttir." },
        { heiti: "Aganefnd", texti: "Hálfdan Þór Karlsson." },
        { heiti: "Orðunefnd", texti: "Ágúst Húbertsson." },
        { heiti: "Laganefnd", texti: "Karl Ó. Karlsson." }] }] },

    { t: "hluti", snid: "fotur", blokkir: [
      { t: "p", texti: "Heimildir: kynning aðalfundar Keilis 9. desember 2025, Ársskýrsla vallastjóra 2026, Íþróttastarf Keilis 2026, starfsmannalisti Keilis fyrir tímabilið desember 2025 til nóvember 2026 og upplýsingar frá skrifstofu Keilis." }] },
  ],
};

export default { ...sida, efnisar: "2026" };

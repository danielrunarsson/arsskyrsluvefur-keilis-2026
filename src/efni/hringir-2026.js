// Leiknir hringir 2026 – tölur úr greiningum Keilis „Keilir í tölum“, „Vallanýting Keilis“ og „Kylfingarnir í Keili“
// (uppfærðar 5. desember 2026), sem byggja á rástímaskrá, bókunarútflutningi og Mótaskrá GolfBox 2024–2026.
// Hvaleyrarvöllur og Sveinskotsvöllur eru alltaf taldir hvor í sínu lagi.
// Einn leikinn hringur = einn kylfingur skráður í einn rástíma (fullur ráshópur = fjórir hringir).
// Tímabil: heildartölur ársins ná frá 18. maí til 10. nóvember (Hvaleyri) og 25. nóvember (Sveinskot);
// samanburður milli ára, nýting og hlutur félaga miðast við 18. maí – 22. október (opið öll þrjú árin);
// kylfingar, dreifing og gestir miðast við 1. apríl – 4. október hvert ár (Kylfingarnir í Keili).
// Sér skrá svo kaflinn rekist ekki á aðrar breytingar í efnisskránni; hún er flutt inn í síðulistann í efni-2025.js
// (í stað síðunnar „hringir“ í Skýrslu stjórnar). Slóðin helst óbreytt.
// Heilsíða (snid: "heilsida") í böndum (`hluti`). Rástímaskráin í haus og hjá Sveinskoti er í src/components/Rastimaskra.astro
// (kylfingar í bókuðum ráshópi að jafnaði eftir vikudegi og klukkustund, kl. 6–21, mælt yfir sumarið;
// null = of fáir bókaðir ráshópar).

const sida = {
  slug: "hringir", kafli: "stjorn", heiti: "Leiknir hringir", snid: "heilsida",
  fyrirsogn: "Leiknir ", fyrirsognSkaletrun: "hringir", kicker: "Ársskýrsla Keilis 2026 · Leiknir hringir",
  heimild: "https://2025.keilir.is/skyrsla-stjornar-leiknir-hringir/",
  blokkir: [
    // ───────── Haus: rástímaskrá Hvaleyrar ─────────
    { t: "hluti", snid: "hetja",
      vinstri: [
        { t: "p", texti: "Á Hvaleyrarvelli voru leiknir **31.939 hringir** árið 2026 og **17.435** á Sveinskotsvelli, samtals tæplega 49.400 hringir. Tímabilið hófst 18. maí og síðasti hringurinn var leikinn 10. nóvember á Hvaleyri og 25. nóvember á Sveinskoti." },
        { t: "p", texti: "Hvaleyrin stendur í stað á milli ára en Sveinskotsvöllur heldur áfram að vaxa hratt: þar hafa leiknir hringir nær tvöfaldast á tveimur árum." },
        { t: "p", texti: "Myndin sýnir rástímaskrá Hvaleyrar eins og vikan leit út að jafnaði í sumar. Hver reitur er ráshópur með fjórum plássum, og þegar ráshópur var bókaður fóru að jafnaði rúmlega þrír kylfingar út saman." }],
      haegri: [
        { t: "rastimaskra", tala: "3,25", texti: "kylfingar af fjórum í hverjum bókuðum ráshópi á Hvaleyri",
          titill: "Rástímaskrá Hvaleyrarvallar sumarið 2026: kylfingar í bókuðum ráshópi að jafnaði, eftir vikudegi og klukkustund",
          lysing: "Rástímaskrá Hvaleyrarvallar sumarið 2026. Bókaðir ráshópar voru að jafnaði með 3,25 kylfinga af fjórum. Frá kl. 8 til 17 voru flestir ráshópar með þrjá til fjóra kylfinga, en snemma morguns og eftir kl. 19 fóru færri saman, niður í um tvo.",
          fra: 6, radir: [
            { heiti: "mán", gildi: [null, 2.97, 3.43, 3.62, 3.49, 3.42, 3.65, 3.61, 3.22, 3.41, 3.61, 3.52, 3.2, 3.09, 3.12, 1.97] },
            { heiti: "þri", gildi: [2.12, 2.69, 3.2, 3.5, 3.39, 3.34, 3.3, 3.54, 3.56, 3.34, 3.28, 3.5, 3.4, 3.11, 2.69, 1.82] },
            { heiti: "mið", gildi: [null, 3.08, 3.29, 3.25, 3.51, 3.12, 3, 3.16, 3.34, 3.38, 3.29, 3.13, 3.31, 3.17, 2.63, 2.07] },
            { heiti: "fim", gildi: [1.63, 2.55, 3.29, 3.34, 2.98, 3.19, 3.36, 3.14, 3.53, 3.56, 3.64, 3.21, 3.19, 3.41, 2.56, 1.92] },
            { heiti: "fös", gildi: [null, 2.74, 3.41, 3.49, 3.48, 3.38, 3.42, 3.61, 3.51, 3.35, 3.47, 3.17, 2.95, 2.7, 2.09, 1.67] },
            { heiti: "lau", gildi: [2.34, 3.31, 3.36, 3.68, 3.51, 3.55, 3.6, 3.56, 3.42, 3.5, 2.96, 2.63, 2.28, 1.93, 1.95, 1.59] },
            { heiti: "sun", gildi: [2.44, 3.28, 3.57, 3.58, 3.69, 3.53, 3.62, 3.68, 3.79, 3.37, 3.42, 3.16, 2.96, 3.06, 2.39, 1.76] }] }] },

    // ───────── Lykiltölur ─────────
    { t: "hluti", blokkir: [
      { t: "tolukort", atridi: [
        { heiti: "Leiknir hringir á Hvaleyrarvelli", tala: "31.939", texti: "30.687 í almennu spili og 1.252 í mótum" },
        { heiti: "Leiknir hringir á Sveinskotsvelli", tala: "17.435", breyting: "+29,2%", texti: "miðað við sama tímabil 2025" },
        { heiti: "Keilisfélagar sem léku golf", tala: "2.123", texti: "956 þeirra léku á báðum völlunum (til 4. október)" },
        { heiti: "Hringir Keilisfélaga á Hvaleyri", tala: "90%", texti: "í almennu spili, 84% á Sveinskoti" }] },
      { t: "p", texti: "Einn leikinn hringur er einn kylfingur í einum rástíma, svo ráshópur sem fer út fullur telur fjóra hringi. Níu holu hringur á haustvöllunum telst jafnt og átján holu hringur." }] },

    // ───────── Þrjú ár ─────────
    { t: "hluti", snid: "kort", kort: true,
      vinstri: [
        { t: "h2", texti: "Hvaleyrin stendur í stað, Sveinskot vex" },
        { t: "p", texti: "Til að bera árin saman þarf tímabil sem vellirnir voru opnir öll þrjú árin: **18. maí – 22. október**. Á því tímabili eru leiknir hringir á Hvaleyri nánast óbreyttir, 31.383 árið 2024, 30.963 árið 2025 og 31.625 í ár." },
        { t: "p", texti: "Á Sveinskotsvelli er vöxturinn raunverulegur. Leiknir hringir fóru úr 8.823 árið 2024 í 17.346 í ár, **97% fleiri**, og það á nánast sama fjölda rástíma." },
        { t: "p", texti: "Hvaleyrin er líka orðin þéttari. Rástímum í boði á tímabilinu fækkaði um 8% á tveimur árum, en hringjunum fækkaði ekki. Nýtingin með mótum fór því úr 45,4% í 49,6%." }],
      haegri: [
        { t: "sulur", titill: "Leiknir hringir 18. maí – 22. október", eining: "hringir", hlutfallAf: "hringjum beggja valla á tímabilinu", ar: "2026", fyrraAr: "2025", atridi: [
          { heiti: "Hvaleyrarvöllur", gildi: "31.625", pct: 100, fyrra: "30.963" },
          { heiti: "Sveinskotsvöllur", gildi: "17.346", pct: 54.8, fyrra: "13.426" },
          { heiti: "Sveinskotsvöllur 2024", gildi: "8.823", pct: 27.9, daufur: true }] }] },

    // ───────── Nýtingin ─────────
    { t: "hluti", afast: true,
      blokkir: [
        { t: "h2", texti: "Hvernig nýttust rástímarnir?" },
        { t: "p", texti: "Hver ráshópur rúmar fjóra rástíma. Nýtingin er fjöldi rástíma sem kylfingur stóð í, deilt með öllum rástímum sem stóðu til boða í almennu spili frá 18. maí til 22. október. Lokanir vegna móta og árstíðar eru ekki taldar með." }],
      vinstri: [
        { t: "h3", texti: "Hvaleyrarvöllur: 50,8% nýting" },
        { t: "skipting", titill: "Rástímar í boði á Hvaleyrarvelli, 18. maí – 22. október 2026", eining: "rástímar", aukastafir: 0, merkiFra: 8, atridi: [
          { heiti: "Keilisfélagar", gildi: "27.477" },
          { heiti: "Aðrir klúbbar", gildi: "1.471" },
          { heiti: "Gestir", gildi: "1.425" },
          { heiti: "Ónotað", gildi: "29.423" }] }],
      haegri: [
        { t: "h3", texti: "Sveinskotsvöllur: 31,4% nýting" },
        { t: "skipting", titill: "Rástímar í boði á Sveinskotsvelli, 18. maí – 22. október 2026", eining: "rástímar", aukastafir: 0, merkiFra: 8, atridi: [
          { heiti: "Keilisfélagar", gildi: "14.605" },
          { heiti: "Aðrir klúbbar", gildi: "1.452" },
          { heiti: "Gestir", gildi: "1.282" },
          { heiti: "Ónotað", gildi: "37.909" }] }],
      eftir: [
        { t: "p", texti: "Nýtingin hefur hækkað á báðum völlum: á Hvaleyri úr 46,4% árið 2024 í 50,8%, og á Sveinskoti úr 16,2% í 31,4%. Keilisfélagar eiga langstærstan hluta hringjanna, **90%** í almennu spili á Hvaleyri og **84%** á Sveinskoti. Á Sveinskoti hefur hlutur félaga vaxið úr 80% árið 2024, en á Hvaleyri hefur hann haldist um 90–91% öll þrjú árin." }] },

    // ───────── Tveir vellir, tveir hópar ─────────
    { t: "hluti", snid: "kort",
      vinstri: [
        { t: "h2", texti: "Tveir ólíkir vellir" },
        { t: "p", texti: "**2.123 Keilisfélagar** léku að minnsta kosti einn hring í sumar. Tæpur helmingur þeirra, 956, lék á báðum völlunum, 712 léku aðeins á Hvaleyri og 455 aðeins á Sveinskoti." },
        { t: "p", texti: "Á Hvaleyri dreifist spilið á breiðan hóp. Miðgildið er 13 hringir á félaga og virkustu 10% kylfinganna taka 29% rástímanna. Það þarf 765 af 1.668 kylfingum, tæpan helming, til að ná 80% allra hringja vallarins." },
        { t: "p", texti: "Sveinskot er kjarnahópur með langan hala: lítill hópur fastagesta sem spilar nánast daglega og margir sem koma örfáum sinnum. Þar er miðgildið fimm hringir og virkustu 10% taka 42% rástímanna." },
        { t: "p", texti: "Aldurinn skiptist líka. Fimm af 25 virkustu kylfingunum á Hvaleyri eru afreksunglingar, 14–17 ára með forgjöf undir fjórum. Á Sveinskoti er virkasti kylfingurinn 74 ára með 111 hringi, en í fjórða sæti er ellefu ára kylfingur með 81 hring." }],
      haegri: [
        { t: "skipting", titill: "Keilisfélagar sem léku golf 2026, eftir völlum", eining: "kylfingar", aukastafir: 0, merkiFra: 40, atridi: [
          { heiti: "Báða vellina", gildi: "956" },
          { heiti: "Aðeins Hvaleyri", gildi: "712" },
          { heiti: "Aðeins Sveinskot", gildi: "455" }] },
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "13", texti: "hringir á félaga, miðgildi á Hvaleyri" },
          { tala: "5", texti: "hringir á félaga, miðgildi á Sveinskoti" },
          { tala: "42%", texti: "rástímanna á Sveinskoti hjá virkustu 10%, á móti 29% á Hvaleyri" }] },
        { t: "tafla", snid: "texti", titill: "Leiknir hringir eftir forgjöf kylfinga 2026", dalkar: ["Forgjöf", "Hvaleyrarvöllur", "Sveinskotsvöllur"], radir: [
          ["Undir 5", "1.873", "138"],
          ["5–10", "3.093", "197"],
          ["10–15", "4.574", "476"],
          ["15–20", "5.204", "1.019"],
          ["20–28", "**8.029**", "3.370"],
          ["28–36", "3.417", "4.036"],
          ["Yfir 36", "972", "**6.612**"]] }] },

    // ───────── Ráshóparnir ─────────
    { t: "hluti", afast: true,
      vinstri: [
        { t: "h2", texti: "Hvaleyrin óbókuð, Sveinskot hálftómt" },
        { t: "p", texti: "Vellirnir tveir hafa hvor sitt verkefni. Á Hvaleyri fer bókaður ráshópur að jafnaði út með **3,25 kylfinga** og aðeins fjórðungur ráshópa fer með einn eða tvo. Svigrúmið þar liggur í ráshópum sem enginn bókaði, aðallega snemma morguns og seint á kvöldin." },
        { t: "p", texti: "Á Sveinskoti fara **62% bókaðra ráshópa** út með einn eða tvo kylfinga og meðaltalið er 2,33 af fjórum. Það hefur samt batnað mikið, því árið 2024 var hlutfallið 80%. Virka daga er Sveinskot kvöldvöllur, en um helgar fyllist hann á morgnana." },
        { t: "p", texti: "Ef kylfingarnir á Sveinskoti í sumar hefðu farið út þrír saman hefðu **1.646 ráshópar** losnað án þess að nokkur spilaði minna." }],
      haegri: [
        { t: "rastimaskra", tala: "2,33", texti: "kylfingar af fjórum í hverjum bókuðum ráshópi á Sveinskoti",
          titill: "Rástímaskrá Sveinskotsvallar sumarið 2026: kylfingar í bókuðum ráshópi að jafnaði, eftir vikudegi og klukkustund",
          lysing: "Rástímaskrá Sveinskotsvallar sumarið 2026. Bókaðir ráshópar voru að jafnaði með 2,33 kylfinga af fjórum. Á morgnana fóru oftast einn eða tveir saman, en á virkum dögum milli kl. 17 og 20 og um helgar fór fjöldinn upp í um þrjá.",
          fra: 6, radir: [
            { heiti: "mán", gildi: [1.5, 1.33, 1.38, 1.65, 1.92, 2.25, 2.02, 2.05, 1.99, 2.1, 2.35, 2.93, 2.92, 2.7, 2.41, 1.87] },
            { heiti: "þri", gildi: [1.46, 1.19, 1.45, 1.65, 2.11, 2.14, 1.82, 1.61, 1.89, 1.99, 2.34, 2.85, 3.01, 3.01, 2.59, 2.02] },
            { heiti: "mið", gildi: [1.75, 1.48, 1.69, 2.08, 2.29, 2.22, 1.71, 1.83, 1.78, 2.06, 2.57, 2.89, 2.82, 3.06, 2.77, 2.31] },
            { heiti: "fim", gildi: [1.71, 1.38, 1.23, 1.71, 2.2, 2.15, 1.83, 1.6, 1.96, 1.95, 2.51, 2.86, 2.93, 2.63, 2.46, 1.88] },
            { heiti: "fös", gildi: [2.22, 1.45, 1.47, 1.94, 2.23, 2.2, 2.28, 2.34, 2.21, 2.27, 2.57, 2.68, 2.46, 2.24, 2.01, 1.83] },
            { heiti: "lau", gildi: [null, 1.31, 2, 2.39, 2.66, 2.79, 2.56, 2.66, 2.64, 2.43, 2.17, 2.05, 2.02, 1.79, 1.88, 1.53] },
            { heiti: "sun", gildi: [null, 1.42, 1.89, 2.19, 2.63, 2.87, 2.87, 2.67, 2.51, 2.73, 2.67, 2.73, 2.61, 2.62, 2.49, 2.27] }] }] },

    // ───────── Gestirnir ─────────
    { t: "hluti", snid: "kort",
      blokkir: [
        { t: "h2", texti: "Hvaðan koma gestirnir?" },
        { t: "p", texti: "Kylfingar úr öðrum klúbbum velja sér völl eftir því hvaðan þeir koma. Höfuðborgarklúbbarnir senda flesta á Hvaleyri, en nálægir klúbbar með styttri velli velja Sveinskot. Af 1.970 kylfingum úr öðrum klúbbum léku aðeins 88 á báðum völlunum." },
        { t: "p", texti: "Flestir gestir koma einu sinni: **81%** gesta á Hvaleyri og **70%** á Sveinskoti. Á Sveinskoti eru fastagestirnir þó fleiri, 39 gestir komu þangað fimm til níu sinnum á móti tólf á Hvaleyri." }],
      vinstri: [
        { t: "topplisti", titill: "Hvaleyrarvöllur: hringir kylfinga úr öðrum klúbbum", athugasemd: "Golfklúbbar eftir fjölda hringja, 1. apríl – 4. október 2026.", atridi: [
          { heiti: "Golfklúbbur Reykjavíkur", gildi: "307" },
          { heiti: "Golfklúbbur Kópavogs og Garðabæjar", gildi: "185" },
          { heiti: "Golfklúbburinn Oddur", gildi: "134" },
          { heiti: "Golfklúbbur Grindavíkur", gildi: "100" },
          { heiti: "Golfklúbburinn Vestarr", gildi: "84" }] }],
      haegri: [
        { t: "topplisti", titill: "Sveinskotsvöllur: hringir kylfinga úr öðrum klúbbum", athugasemd: "Golfklúbbar eftir fjölda hringja, 1. apríl – 4. október 2026.", atridi: [
          { heiti: "Golfklúbbur Þorlákshafnar", gildi: "226" },
          { heiti: "Golfklúbbur Grindavíkur", gildi: "121" },
          { heiti: "Golfklúbbur Kópavogs og Garðabæjar", gildi: "107" },
          { heiti: "Golfklúbburinn Vestarr", gildi: "93" },
          { heiti: "Golfklúbbur Hveragerðis", gildi: "90" }] }] },

    // ───────── Mótin ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Stóru mótin taka heila daga" },
        { t: "p", texti: "Á Hvaleyri fóru **3.944 rástímar** undir mót sem tóku rástíma frá, 6,0% allra rástíma í boði. Þeir dreifðust á aðeins **16 daga**, því stór mót loka heilum degi eða stærstum hluta hans. Föstudagar og laugardagar vega þyngst, með 56% allra mótaráshópa ársins." },
        { t: "p", texti: "Mótaraðir félagsins, svo sem Kvennamótaröðin, GH-mótaröðin, Bleiku bytturnar og mótaröð 65+, bóka venjulega rástíma og teljast því með almennu spili. Á Sveinskoti fóru aðeins 368 rástímar undir mót, á þremur dögum." }],
      haegri: [
        { t: "topplisti", snid: "hlutfall", titill: "Hlutfall ráshópa sem fór undir mót á Hvaleyri, eftir vikudegi", atridi: [
          { heiti: "Laugardagar", gildi: "14,0", birta: "14,0%" },
          { heiti: "Föstudagar", gildi: "11,8", birta: "11,8%" },
          { heiti: "Sunnudagar", gildi: "5,3", birta: "5,3%" },
          { heiti: "Þriðjudagar", gildi: "4,2", birta: "4,2%" },
          { heiti: "Miðvikudagar", gildi: "3,5", birta: "3,5%" },
          { heiti: "Fimmtudagar", gildi: "3,4", birta: "3,4%" },
          { heiti: "Mánudagar", gildi: "2,2", birta: "2,2%" }] }] },

    // ───────── Framundan ─────────
    { t: "hluti", snid: "dokkt", yfirmerking: "Framundan",
      blokkir: [
        { t: "h2", texti: "Tvennt sem stækkar völlinn án nýrra rástíma" },
        { t: "p", texti: "Mælingar sumarsins sýna tvær leiðir til að koma fleiri kylfingum á Hvaleyri án þess að bæta við einum einasta ráshópi. Sú fyrri er mæting: frá 18. maí til 21. ágúst voru **1.385 af 21.627** rástímum félaga óstaðfestir, það er bókaðir en ekki mætt. Hlutfallið hækkaði úr 5,1% í maí í 8,7% í ágúst og safnast á fáa: 40 félagar eiga 22% allra tilvika. Hver óstaðfestur rástími er pláss sem einhver annar hefði getað nýtt." },
        { t: "p", texti: "Sú seinni snýr að seinbókunum. Um þriðjungur kylfinga hvers dags bókar sig inn á síðustu stundu, oft í pláss sem losnar. Eftirspurnin er því til staðar en skilar sér seint, og því fyrr sem laus pláss losna, því betur nýtast þau." },
        { t: "skref", atridi: [
          { tala: "6,4%", texti: "rástíma félaga á Hvaleyri voru óstaðfestir í sumar" },
          { tala: "22%", texti: "óstaðfestra rástíma voru hjá aðeins 40 félögum" },
          { tala: "35%", texti: "kylfinga bókuðu sig inn á síðustu stundu á mældum dögum í ágúst" }] }] },

    { t: "hluti", snid: "fotur", blokkir: [
      { t: "p", texti: "Heimild: rástímaskrá, bókunarútflutningur og Mótaskrá GolfBox 2024–2026; greiningar Keilis „Keilir í tölum“, „Vallanýting Keilis“ og „Kylfingarnir í Keili“, uppfærðar 5. desember 2026. Heildartölur ársins ná frá 18. maí til 10. nóvember á Hvaleyri og 25. nóvember á Sveinskoti. Samanburður milli ára, nýting og hlutur félaga miðast við 18. maí – 22. október, og tölur um kylfinga, forgjöf og gesti við 1. apríl – 4. október. Hringir í mótum sem tóku rástíma frá eru taldir eftir staðfestum skráningum og eru því neðri mörk; mót sem bókuðu venjulega rástíma eru talin með almennu spili. Talningin er önnur en í ársskýrslu 2025, svo tölurnar þar eru ekki sambærilegar við tölurnar hér." }] },
  ],
};

export default { ...sida, efnisar: "2026" };

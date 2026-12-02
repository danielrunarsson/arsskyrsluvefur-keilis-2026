// Leiknir hringir 2026 – tölur úr greiningunni „Keilir í tölum“ (uppfærð 13. október 2026), sem byggir á
// rástímaskrá og Mótaskrá GolfBox 2024–2026. Hvaleyrarvöllur og Sveinskotsvöllur eru alltaf taldir hvor í sínu lagi.
// Einn leikinn hringur = einn kylfingur skráður í einn rástíma (fullur ráshópur = fjórir hringir).
// Sér skrá svo kaflinn rekist ekki á aðrar breytingar í efnisskránni; hún er flutt inn í síðulistann í efni-2025.js
// (í stað síðunnar „hringir“ í Skýrslu stjórnar). Slóðin helst óbreytt.
// Heilsíða (snid: "heilsida") í böndum (`hluti`). Rástímaskráin í haus og hjá Sveinskoti er í src/components/Rastimaskra.astro
// (kylfingar í bókuðum ráshópi að jafnaði eftir vikudegi og klukkustund, kl. 6–21; null = of fáir bókaðir ráshópar).

const sida = {
  slug: "hringir", kafli: "stjorn", heiti: "Leiknir hringir", snid: "heilsida",
  fyrirsogn: "Leiknir ", fyrirsognSkaletrun: "hringir", kicker: "Ársskýrsla Keilis 2026 · Leiknir hringir",
  heimild: "https://2025.keilir.is/skyrsla-stjornar-leiknir-hringir/",
  blokkir: [
    // ───────── Haus: rástímaskrá Hvaleyrar ─────────
    { t: "hluti", snid: "hetja",
      vinstri: [
        { t: "p", texti: "Á Hvaleyrarvelli voru leiknir **30.950 hringir** árið 2026 og **17.135** á Sveinskotsvelli, samtals rúmlega 48 þúsund hringir á 140 dögum, frá 18. maí til 4. október." },
        { t: "p", texti: "Hvaleyrin stendur í stað á milli ára en Sveinskotsvöllur heldur áfram að vaxa hratt: þar hafa leiknir hringir nær tvöfaldast á tveimur árum." },
        { t: "p", texti: "Myndin sýnir rástímaskrá Hvaleyrar eins og vikan leit út að jafnaði í sumar. Hver reitur er ráshópur með fjórum plássum, og þegar ráshópur var bókaður fóru að jafnaði rúmlega þrír kylfingar út saman." }],
      haegri: [
        { t: "rastimaskra", tala: "3,25", texti: "kylfingar af fjórum í hverjum bókuðum ráshópi á Hvaleyri",
          titill: "Rástímaskrá Hvaleyrarvallar 2026: kylfingar í bókuðum ráshópi að jafnaði, eftir vikudegi og klukkustund",
          lysing: "Rástímaskrá Hvaleyrarvallar 2026. Bókaðir ráshópar voru að jafnaði með 3,25 kylfinga af fjórum. Frá kl. 8 til 17 voru flestir ráshópar með þrjá til fjóra kylfinga, en snemma morguns og eftir kl. 19 fóru færri saman, niður í um tvo.",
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
        { heiti: "Leiknir hringir á Hvaleyrarvelli", tala: "30.950", texti: "29.698 í almennu spili og 1.252 í mótum" },
        { heiti: "Leiknir hringir á Sveinskotsvelli", tala: "17.135", breyting: "+29,6%", texti: "13.217 á sama tímabili 2025" },
        { heiti: "Nýting rástíma á Hvaleyri", tala: "58,8%", texti: "af rástímum í boði fyrir almennt spil" },
        { heiti: "Hringir Keilisfélaga á Hvaleyri", tala: "90%", texti: "í almennu spili, 84% á Sveinskoti" }] },
      { t: "p", texti: "Einn leikinn hringur er einn kylfingur í einum rástíma, svo ráshópur sem fer út fullur telur fjóra hringi. Níu holu hringur á haustvöllunum telst jafnt og átján holu hringur." }] },

    // ───────── Þrjú ár ─────────
    { t: "hluti", snid: "kort", kort: true,
      vinstri: [
        { t: "h2", texti: "Hvaleyrin stendur í stað, Sveinskot vex" },
        { t: "p", texti: "Til að bera árin saman þarf tímabil sem vellirnir voru opnir öll þrjú árin: **18. maí – 4. október**. Á því tímabili eru leiknir hringir á Hvaleyri nánast óbreyttir, 30.697 árið 2024, 29.872 árið 2025 og 30.950 í ár." },
        { t: "p", texti: "Á Sveinskotsvelli er vöxturinn raunverulegur. Leiknir hringir fóru úr 8.699 árið 2024 í 17.135 í ár, **97% fleiri**, og það á nánast sama fjölda rástíma." },
        { t: "p", texti: "Hvaleyrin er líka orðin þéttari. Rástímum í boði á tímabilinu fækkaði um 7% á tveimur árum, en hringjunum fækkaði ekki. Nýtingin á tímabilinu fór því úr 51,6% í 56,0%." }],
      haegri: [
        { t: "sulur", titill: "Leiknir hringir 18. maí – 4. október", eining: "hringir", hlutfallAf: "hringjum beggja valla 2026", ar: "2026", fyrraAr: "2025", atridi: [
          { heiti: "Hvaleyrarvöllur", gildi: "30.950", pct: 100, fyrra: "29.872" },
          { heiti: "Sveinskotsvöllur", gildi: "17.135", pct: 55.4, fyrra: "13.217" },
          { heiti: "Sveinskotsvöllur 2024", gildi: "8.699", pct: 28.1, daufur: true }] }] },

    // ───────── Nýtingin ─────────
    { t: "hluti", afast: true,
      blokkir: [
        { t: "h2", texti: "Hvernig nýttust rástímarnir?" },
        { t: "p", texti: "Hver ráshópur rúmar fjóra rástíma. Nýtingin er fjöldi rástíma sem kylfingur stóð í, deilt með öllum rástímum sem stóðu til boða í almennu spili. Lokanir vegna móta og árstíðar eru ekki taldar með." }],
      vinstri: [
        { t: "h3", texti: "Hvaleyrarvöllur: 58,8% nýting" },
        { t: "skipting", titill: "Rástímar í boði á Hvaleyrarvelli 2026", eining: "rástímar", aukastafir: 0, merkiFra: 8, atridi: [
          { heiti: "Keilisfélagar", gildi: "27.303" },
          { heiti: "Aðrir klúbbar", gildi: "1.489" },
          { heiti: "Gestir", gildi: "1.440" },
          { heiti: "Ónotað", gildi: "21.140" }] }],
      haegri: [
        { t: "h3", texti: "Sveinskotsvöllur: 34,8% nýting" },
        { t: "skipting", titill: "Rástímar í boði á Sveinskotsvelli 2026", eining: "rástímar", aukastafir: 0, merkiFra: 8, atridi: [
          { heiti: "Keilisfélagar", gildi: "14.546" },
          { heiti: "Aðrir klúbbar", gildi: "1.467" },
          { heiti: "Gestir", gildi: "1.287" },
          { heiti: "Ónotað", gildi: "32.436" }] }],
      eftir: [
        { t: "p", texti: "Keilisfélagar eiga langstærstan hluta hringjanna: **90%** í almennu spili á Hvaleyri og **84%** á Sveinskoti. Á Sveinskoti hefur hlutur félaga vaxið úr 80% árið 2024, en á Hvaleyri hefur hann haldist um 90–91% öll þrjú árin." }] },

    // ───────── Ráshóparnir ─────────
    { t: "hluti", snid: "kort",
      vinstri: [
        { t: "h2", texti: "Hvaleyrin er óbókuð, Sveinskot hálftómt" },
        { t: "p", texti: "Vellirnir tveir hafa hvor sitt verkefni. Á Hvaleyri fer bókaður ráshópur að jafnaði út með **3,25 kylfinga** og aðeins fjórðungur ráshópa fer með einn eða tvo. Svigrúmið þar liggur í **3.528 ráshópum** sem enginn bókaði, aðallega snemma morguns og seint á kvöldin." },
        { t: "p", texti: "Á Sveinskoti fara **62% bókaðra ráshópa** út með einn eða tvo kylfinga og meðaltalið er 2,33 af fjórum. Það hefur samt batnað mikið, því árið 2024 var hlutfallið 80%. Ráshóparnir fyllast helst síðdegis og á kvöldin, eftir vinnu." },
        { t: "p", texti: "Ef sömu 17.310 kylfingar á Sveinskoti hefðu farið út þrír saman hefði þurft 5.770 ráshópa. Þá hefðu **1.646 ráshópar** losnað án þess að nokkur spilaði minna." }],
      haegri: [
        { t: "rastimaskra", tala: "2,33", texti: "kylfingar af fjórum í hverjum bókuðum ráshópi á Sveinskoti",
          titill: "Rástímaskrá Sveinskotsvallar 2026: kylfingar í bókuðum ráshópi að jafnaði, eftir vikudegi og klukkustund",
          lysing: "Rástímaskrá Sveinskotsvallar 2026. Bókaðir ráshópar voru að jafnaði með 2,33 kylfinga af fjórum. Á morgnana fóru oftast einn eða tveir saman, en á virkum dögum milli kl. 17 og 20 og um helgar fór fjöldinn upp í um þrjá.",
          fra: 6, radir: [
            { heiti: "mán", gildi: [1.5, 1.33, 1.38, 1.65, 1.92, 2.25, 2.02, 2.05, 1.99, 2.1, 2.35, 2.93, 2.92, 2.7, 2.41, 1.87] },
            { heiti: "þri", gildi: [1.46, 1.19, 1.45, 1.65, 2.11, 2.14, 1.82, 1.61, 1.89, 1.99, 2.34, 2.85, 3.01, 3.01, 2.59, 2.02] },
            { heiti: "mið", gildi: [1.75, 1.48, 1.69, 2.08, 2.29, 2.22, 1.71, 1.83, 1.78, 2.06, 2.57, 2.89, 2.82, 3.06, 2.77, 2.31] },
            { heiti: "fim", gildi: [1.71, 1.38, 1.23, 1.71, 2.2, 2.15, 1.83, 1.6, 1.96, 1.95, 2.51, 2.86, 2.93, 2.63, 2.46, 1.88] },
            { heiti: "fös", gildi: [2.22, 1.45, 1.47, 1.94, 2.23, 2.2, 2.28, 2.34, 2.21, 2.27, 2.57, 2.68, 2.46, 2.24, 2.01, 1.83] },
            { heiti: "lau", gildi: [null, 1.31, 2, 2.39, 2.66, 2.79, 2.56, 2.66, 2.64, 2.43, 2.17, 2.05, 2.02, 1.79, 1.88, 1.53] },
            { heiti: "sun", gildi: [null, 1.42, 1.89, 2.19, 2.63, 2.87, 2.87, 2.67, 2.51, 2.73, 2.67, 2.73, 2.61, 2.62, 2.49, 2.27] }] }] },

    // ───────── Mótin ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Stóru mótin taka heila daga" },
        { t: "p", texti: "Á Hvaleyri fóru **3.944 rástímar** undir mót sem tóku rástíma frá, 6,9% allra rástíma í boði. Þeir dreifðust á aðeins **16 daga**, því stór mót loka heilum degi eða stærstum hluta hans. Föstudagar og laugardagar vega þyngst, með 56% allra mótaráshópa ársins." },
        { t: "p", texti: "Mótaraðir félagsins, svo sem Kvennamótaröðin, GH-mótaröðin, Bleiku bytturnar og mótaröð 65+, bóka venjulega rástíma og teljast því með almennu spili. Á Sveinskoti fóru aðeins 368 rástímar undir mót, á þremur dögum." }],
      haegri: [
        { t: "topplisti", snid: "hlutfall", titill: "Hlutfall ráshópa sem fór undir mót á Hvaleyri, eftir vikudegi", atridi: [
          { heiti: "Laugardagar", gildi: "14,7", birta: "14,7%" },
          { heiti: "Föstudagar", gildi: "12,6", birta: "12,6%" },
          { heiti: "Sunnudagar", gildi: "5,8", birta: "5,8%" },
          { heiti: "Þriðjudagar", gildi: "4,8", birta: "4,8%" },
          { heiti: "Fimmtudagar", gildi: "3,9", birta: "3,9%" },
          { heiti: "Miðvikudagar", gildi: "3,8", birta: "3,8%" },
          { heiti: "Mánudagar", gildi: "2,6", birta: "2,6%" }] }] },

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
      { t: "p", texti: "Heimild: rástímaskrá og Mótaskrá GolfBox 2024–2026, greining Keilis „Keilir í tölum“, uppfærð 13. október 2026. Tölur ársins 2026 ná frá 18. maí til 4. október. Hringir í mótum sem tóku rástíma frá eru taldir eftir staðfestum skráningum og eru því neðri mörk; mót sem bókuðu venjulega rástíma eru talin með almennu spili. Talningin er önnur en í ársskýrslu 2025, svo tölurnar þar eru ekki sambærilegar við tölurnar hér." }] },
  ],
};

export default { ...sida, efnisar: "2026" };

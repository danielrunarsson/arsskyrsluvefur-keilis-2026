// Samfélagsmiðlar 2026 – tölur úr Meta Business Suite (Facebook-síða Keilis og Instagram @keilirgolf),
// tímabilið 1. janúar – 1. desember 2026, samanburður við árið 2025 eins og Meta reiknar hann.
// Sér skrá svo kaflinn rekist ekki á aðrar breytingar í efnisskránni; hún er flutt inn í síðulistann í efni-2025.js
// (í stað síðunnar „samfelagsmidlar“ í Skýrslu stjórnar). Slóðin helst óbreytt.
// Heilsíða (snid: "heilsida") í böndum (`hluti`), sama uppbygging og veitingasalan og kvennastarfið.
// Prófíllinn efst er í src/components/Profill.astro.

const M = "myndir/ithrottir-2026/"; // myndir af afrekum sem voru vinsælust á Instagram

const sida = {
  slug: "samfelagsmidlar", kafli: "stjorn", heiti: "Samfélagsmiðlar", snid: "heilsida",
  fyrirsogn: "Keilir á ", fyrirsognSkaletrun: "skjánum", kicker: "Ársskýrsla Keilis 2026 · Samfélagsmiðlar",
  heimild: "https://2025.keilir.is/samfelagsmidlar/",
  blokkir: [
    // ───────── Haus: prófíllinn ─────────
    { t: "hluti", snid: "hetja",
      vinstri: [
        { t: "p", texti: "Facebook og Instagram eru helstu miðlar Keilis til að segja frá starfinu, kynna mót og ná til félagsfólks og annarra kylfinga. Í lok árs fylgdu **5.524** Keili á miðlunum tveimur, en þeir voru um 5.000 fyrir ári." },
        { t: "p", texti: "Efni Keilis fékk um **2,2 milljónir áhorfa** á árinu. Stutt myndbönd frá vellinum náðu lengst, sérstaklega myndbönd þar sem Sóli og Halli fara yfir góða umgengni á vellinum." },
        { t: "p", texti: "Hér er árið gert upp eins og prófíll í símanum: fylgjendur, áhorf og það sem fólk skoðaði mest." }],
      haegri: [
        { t: "profill", titill: "Mest skoðað á Facebook 2026", nafn: "Golfklúbburinn Keilir", notandi: "keilirgolf",
          reitirTitill: "Sex mest skoðuðu færslurnar á Facebook 2026, án auglýsinga",
          tolur: [
            { tala: "5.524", texti: "fylgjendur" },
            { tala: "2,2 m.", texti: "áhorf" },
            { tala: "504", texti: "nýir á Facebook" }],
          atridi: [
            { heiti: "Óskilamunur úr Hraunkoti", gildi: "70,8 þ." },
            { heiti: "Sóli og Halli: umgengni í glompum", gildi: "49,8 þ.", merki: "Reel" },
            { heiti: "1. maí: takk, vallarfólk!", gildi: "34,8 þ." },
            { heiti: "Sóli og Halli flottir", gildi: "34,4 þ.", merki: "Reel" },
            { heiti: "Sóli og Halli: kylfuförin", gildi: "34,3 þ.", merki: "Reel" },
            { heiti: "Skráning á Jónsmessuna", gildi: "27,9 þ.", merki: "Reel" }] }] },
    { t: "mynd", breidd: "full", stada: "center 35%", src: M + "hvaleyrarbikarinn.jpg", alt: "Axel Bóasson og Guðrún Brá Björgvinsdóttir lyfta bikurum og halda á blómvöndum á Hvaleyrarvelli.", texti: "Sigur Axels Bóassonar á Hvaleyrarbikarnum var mest skoðaða myndband Keilis á Instagram" },

    // ───────── Lykiltölur ─────────
    { t: "hluti", blokkir: [
      { t: "tolukort", atridi: [
        { heiti: "Fylgjendur á Facebook og Instagram", tala: "5.524", texti: "3.490 á Facebook og 2.034 á Instagram, um 5.000 árið 2025" },
        { heiti: "Áhorf á árinu", tala: "2,2 m.", texti: "þar af um 1,4 milljónir án auglýsinga" },
        { heiti: "Nýir fylgjendur á Facebook", tala: "504", texti: "53% fleiri en árið 2025" },
        { heiti: "Áhorf á Instagram án auglýsinga", tala: "198 þ.", texti: "nærri fjórfalt fleiri en árið 2025" }] },
      { t: "p", texti: "Tímabilið 1. janúar – 1. desember 2026. Áhorf eru öll skipti sem efni Keilis birtist á skjá." }] },

    // ───────── Stuttu myndböndin ─────────
    { t: "hluti", snid: "kort",
      vinstri: [
        { t: "h2", texti: "Stuttu myndböndin ná lengst" },
        { t: "p", texti: "Þrjár af fimm mest skoðuðu færslum ársins á Facebook voru myndbönd með Sóla og Halla. Í stuttum og léttum myndböndum fara þeir yfir hvernig á að ganga um glompur, laga kylfuför og fleira sem skiptir máli á vellinum. Saman fengu þessi þrjú myndbönd um 118 þúsund áhorf og um þúsund viðbrögð." },
        { t: "p", texti: "Stutt myndbönd (reels) voru aðeins lítill hluti af því sem var birt á Facebook, en þau skiluðu **37% allra viðbragða** á árinu, fleiri en nokkur önnur gerð af efni." },
        { t: "p", texti: "Mest skoðaða færsla ársins var þó einföld mynd af óskilamun sem gleymdist í Hraunkoti, með um 71 þúsund áhorf. Þakkir til vallarstarfsmanna á 1. maí, með myndum af vorverkunum, fengu líka mikla athygli." }],
      haegri: [
        { t: "topplisti", titill: "Mest skoðað á Facebook, áhorf", athugasemd: "Án auglýsinga. Kostaðar færslur eru ekki á listanum.", atridi: [
          { heiti: "Óskilamunur úr Hraunkoti", gildi: "70.764" },
          { heiti: "Sóli og Halli: umgengni í glompum", gildi: "49.821" },
          { heiti: "Takk, vallarstarfsmenn! (1. maí)", gildi: "34.809" },
          { heiti: "Sóli og Halli flottir", gildi: "34.366" },
          { heiti: "Sóli og Halli: kylfuförin", gildi: "34.306" }] }] },

    // ───────── Ekki vera þessi týpa ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "„Ekki vera þessi týpa“" },
        { t: "p", texti: "Í sumar gerðu grínistarnir **Sóli Hólm og Halli Mello** sex stutt myndbönd fyrir Keili um umgengni á vellinum: glompur, kylfuför, boltaför, lummur, rusl og að slá í átt að starfsfólki." },
        { t: "p", texti: "Í hverju myndbandi er einhver sem gerir það sem á ekki að gera, og alltaf kemur sama niðurstaðan: **„Ekki vera þessi týpa.“** Setningin varð að slagorði sumarsins og minnir á að við göngum vel um golfvellina okkar." },
        { t: "p", texti: "Hér er samantekt úr öllum sex myndböndunum." }],
      haegri: [
        { t: "myndband", src: "/myndbond/samfelagsmidlar-samantekt-2026.mp4", poster: "/myndbond/samfelagsmidlar-samantekt-2026.webp", texti: "Samantekt: „Ekki vera þessi týpa“ með Sóla Hólm og Halla Mello", lodrett: true }] },

    // ───────── Instagram ─────────
    { t: "hluti", afast: true, jafnt: true,
      blokkir: [
        { t: "h2", texti: "Instagram: afrekin á vellinum" },
        { t: "p", texti: "Á Instagram var birt helmingi minna en árið áður, 35 færslur og 61 saga, en áhorfin án auglýsinga nærri fjórfölduðust. Þar vakti keppnisgolfið mesta athygli: lokaholurnar og umspilið í sigri Axels Bóassonar á Hvaleyrarbikarnum, og fimmti Íslandsmeistaratitill Guðrúnar Brár Björgvinsdóttur. Golfráð frá golfkennara Keilis voru líka vinsæl." }],
      vinstri: [
        { t: "mynd", src: M + "gudrun-bra-islandsmeistari.jpg", alt: "Guðrún Brá Björgvinsdóttir brosir og lyftir Íslandsmeistarabikarnum hátt á loft á golfvelli.", texti: "Færslan um fimmta Íslandsmeistaratitil Guðrúnar Brár fékk flest viðbrögð á Instagram. Mynd: mbl.is" }],
      haegri: [
        { t: "topplisti", titill: "Mest skoðað á Instagram, áhorf", athugasemd: "Færslur sem Keilir birti sjálfur.", atridi: [
          { heiti: "Axel Bóasson vinnur Hvaleyrarbikarinn", gildi: "22,7", birta: "22,7 þ." },
          { heiti: "Guðrún Brá Íslandsmeistari", gildi: "15,9", birta: "15,9 þ." },
          { heiti: "Meistaramót Keilis 2026", gildi: "14,9", birta: "14,9 þ." },
          { heiti: "Skráning á Meistaramótið", gildi: "7,5", birta: "7,5 þ." },
          { heiti: "Golfráð: áhættuatriði", gildi: "7,0", birta: "7,0 þ." },
          { heiti: "Golfráð: hitta á miðjuna", gildi: "6,7", birta: "6,7 þ." }] }] },

    // ───────── Fylgjendur ─────────
    { t: "hluti", snid: "kort", kort: true,
      vinstri: [
        { t: "h2", texti: "Hverjir fylgja Keili?" },
        { t: "p", texti: "Fylgjendur á Facebook eru fleiri og eldri. Stærstu aldurshóparnir eru 45–54 ára og 55–64 ára, og nær allir búa á Íslandi, flestir í Hafnarfirði." },
        { t: "p", texti: "Á Instagram er hópurinn yngri. Þar eru 35–44 ára stærsti aldurshópurinn og karlar um sjö af hverjum tíu. Um 14% fylgjenda á Instagram búa í Bandaríkjunum." }],
      haegri: [
        { t: "tafla", snid: "texti", titill: "Fylgjendur Keilis á Facebook og Instagram í lok nóvember 2026", dalkar: ["", "Facebook", "Instagram"], radir: [
          ["Fylgjendur", "**3.490**", "**2.034**"],
          ["Karlar / konur", "62% / 38%", "71% / 29%"],
          ["Stærsti aldurshópur", "45–54 ára", "35–44 ára"],
          ["Búa í Hafnarfirði", "39%", "30%"],
          ["Búa á Íslandi", "95%", "68%"]] }] },

    // ───────── Auglýsingar og samstarf ─────────
    { t: "hluti", snid: "kort",
      blokkir: [
        { t: "h2", texti: "Auglýsingar og samstarf" },
        { t: "p", texti: "Nokkrar færslur voru kostaðar til að ná til fleiri, til dæmis kynning á Bikarkeppni Keilis í samstarfi við Hjarta Hafnarfjarðar, útsala í golfbúðinni og jólahlaðborð í golfskálanum. Auglýsingin um Bikarkeppnina ein og sér fékk um 665 þúsund áhorf." },
        { t: "p", texti: "Um 30% áhorfa á Facebook komu frá auglýsingum, en á Instagram var hlutfallið hærra, um 63%. Samstarfsfærsla með NOCCO um Opna NOCCO-mótið í september fékk líka yfir 59 þúsund áhorf og yfir 500 viðbrögð." },
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "665 þ.", texti: "áhorf á auglýsingu um Bikarkeppni Keilis" },
          { tala: "59 þ.", texti: "áhorf á samstarfsfærslu með NOCCO" }] }] },

    // ───────── Framundan ─────────
    { t: "hluti", snid: "dokkt", yfirmerking: "Framundan",
      blokkir: [
        { t: "h2", texti: "Fylgstu með Keili" },
        { t: "p", texti: "Árið sýnir að stutt og lífleg myndbönd frá vellinum og fréttir af afrekum kylfinga ná best til fólks. Félagsfólk er hvatt til að fylgja Keili á Facebook og Instagram og senda ábendingar um efni og myndir." },
        { t: "skref", atridi: [
          { tala: "5.524", texti: "fylgjendur á Facebook og Instagram" },
          { tala: "37%", texti: "allra viðbragða á Facebook komu frá stuttum myndböndum" },
          { tala: "4×", texti: "fleiri áhorf á Instagram án auglýsinga en árið 2025" }] }] },

    { t: "hluti", snid: "fotur", blokkir: [
      { t: "p", texti: "Heimild: Meta Business Suite, Facebook-síða Keilis og Instagram @keilirgolf, 1. janúar – 1. desember 2026. Meta breytti mælingum á áhorfum árið 2025, svo samanburður við fyrri ár er ekki alveg sambærilegur. Myndir: keilir.is og mbl.is." }] },
  ],
};

export default { ...sida, efnisar: "2026" };

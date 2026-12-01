// Veitingasalan 2026 – efni úr skjalinu „Veitingasalan 2026“ (kassakerfi veitingasölunnar nóv. 2025 – okt. 2026,
// Viðhorfskönnun Keilis 2026 og Better Business, Mystery Golfers 2026). Uppfært 1. desember 2026 eftir nýrri útgáfu
// skjalsins: áfengi tekið út, nýir kaflar um jólahlaðborð, veislur og skötuveisluna á Þorláksmessu.
// Sér skrá svo kaflinn rekist ekki á aðrar breytingar í efnisskránni; hún er flutt inn í síðulistann í efni-2025.js
// (í stað síðunnar „veitingasala“ í Skýrslu stjórnar). Slóðin helst óbreytt.
// Heilsíða (snid: "heilsida") í böndum (`hluti`), sama uppbygging og skjalið, með litum og letri vefsins.
// Kvittunin og topplistarnir eru í src/components/Veitingagraf.astro.

const M = "myndir/veitingasala-2026/";
const F = "myndir/fjarmal-2026/"; // Hvaleyrin úr lofti, sama mynd og í fjármálakaflanum

const sida = {
  slug: "veitingasala", kafli: "stjorn", heiti: "Veitingasala", snid: "heilsida",
  fyrirsogn: "Fólkið á 19. holunni", kicker: "Ársskýrsla Keilis 2026 · Veitingasalan",
  heimild: "https://2025.keilir.is/veitingasala/",
  blokkir: [
    // ───────── Haus: þakkir og kvittun ársins ─────────
    { t: "hluti", snid: "hetja",
      vinstri: [
        { t: "p", texti: "Veitingasalan í golfskálanum var fjórða árið í rekstri Keilis. **Hrefna Helgadóttir, Das kokkur og þeirra fólk** báru hitann og þungann af rekstrinum, frá fyrsta kaffibollanum á vorin til síðustu veislunnar á haustin. Fyrir það er klúbburinn þakklátur." },
        { t: "p", texti: "Félagsmenn tóku eftir. Í viðhorfskönnun ársins hækkuðu allar einkunnir veitingasölunnar, og viðmót starfsfólks fékk 4,7 af 5. Huldugestir gáfu veitingunum 89%." },
        { t: "p", texti: "Hér er árið gert upp eins og kvittun úr kassanum: hvað seldist mest og hvað félagsmönnum og gestum fannst." }],
      haegri: [
        { t: "kvittun", titill: "19. HOLAN", undirtitill: "Golfskáli Keilis · Hvaleyri|nóv. 2025 – okt. 2026",
          lysing: "Kvittun ársins: 8.795 kaffibollar, 5.472 rúnstykki, 4.550 Powerade og 4.140 hamborgarar. Vinsælasti borgarinn var með osti.",
          atridi: [
            { heiti: "Kaffibollar", gildi: "8.795" },
            { heiti: "Rúnstykki", gildi: "5.472" },
            { heiti: "Powerade", gildi: "4.550" },
            { heiti: "Hamborgarar", gildi: "4.140" }],
          vinsaelast: [
            { heiti: "Vinsælasti borgarinn", gildi: "Með osti" }],
          athugasemd: "Algengasta breytingin:|„mínus tómatar“ – 24 sinnum",
          kvedja: "Takk fyrir komuna!" }] },
    { t: "mynd", breidd: "full", stada: "center 60%", src: M + "jolahladbord-pate.jpg", alt: "Paté í smjördeigi með berjum og sultu á jólahlaðborði.", texti: "Af jólahlaðborðinu í golfskálanum" },

    // ───────── Lykiltölur ─────────
    { t: "hluti", blokkir: [
      { t: "tolukort", atridi: [
        { heiti: "Einkunn huldugesta fyrir veitingar", tala: "89%", texti: "veitingar vega mest í heildareinkunn" },
        { heiti: "Hamborgarar seldir", tala: "4.140", texti: "mest seldur: borgari með osti" },
        { heiti: "Heildarupplifun félagsmanna", tala: "4,4", breyting: "var 4,0", texti: "árið 2025" },
        { heiti: "Viðmót starfsfólks", tala: "4,7", breyting: "var 4,4", texti: "árið 2025" }] },
      { t: "p", texti: "Tímabilið 1. nóvember 2025 – 31. október 2026. Einkunnir félagsmanna eru á kvarðanum 1–5." }] },

    // ───────── Borgarakeppnin ─────────
    { t: "hluti", afast: true, midja: true,
      vinstri: [
        { t: "h2", texti: "Borgarakeppnin" },
        { t: "p", texti: "Á árinu seldust 4.140 hamborgarar. Klassíski borgarinn með osti hélt toppsætinu, en Lúxusborgarinn og Keilisborgarinn háðu harða baráttu um annað sætið og munaði aðeins 20 borgurum." },
        { t: "p", texti: "Meistaraborgarinn náði fjórða sætinu og kjúklingaborgarinn því fimmta. Veganborgarinn seldist fjórum sinnum." }],
      haegri: [
        { t: "topplisti", titill: "Hamborgarar, seldir", atridi: [
          { heiti: "Með osti", gildi: "1.195" },
          { heiti: "Lúxusborgari", gildi: "958" },
          { heiti: "Keilisborgari", gildi: "938" },
          { heiti: "Meistaraborgarinn", gildi: "581" },
          { heiti: "Kjúklingaborgari", gildi: "393" }] }] },

    // ───────── Hvað seldist? ─────────
    { t: "hluti", snid: "kort",
      vinstri: [
        { t: "h2", texti: "Hvað seldist?" },
        { t: "p", texti: "Réttir dagsins og aðalréttir eru stærsti matarflokkurinn, þar á eftir koma hamborgarar og hópar og veislur. Samlokur, vefjur og smáréttir fylgja fast á eftir." },
        { t: "p", texti: "Salan jókst lítillega frá fyrra ári, eftir mikið stökk árið 2025. Vöxturinn kom úr hópum og veislum, þar sem salan tvöfaldaðist milli ára og er nú um 12% af allri sölu." },
        { t: "p", texti: "Powerade hefur sótt hratt á: 4.550 flöskur seldust, 55% fleiri en fyrir tveimur árum. Kaffið stendur alltaf fyrir sínu." }],
      haegri: [
        { t: "topplisti", snid: "hlutfall", athugasemd: "Stærstu flokkar í mat, kaffi og gosi, sem hlutfall af allri sölu í kassakerfinu.", atridi: [
          { heiti: "Réttir dagsins og aðalréttir", gildi: "13,2", birta: "13%" },
          { heiti: "Hamborgarar", gildi: "12,0", birta: "12%" },
          { heiti: "Hópar og veislur", gildi: "11,6", birta: "12%" },
          { heiti: "Samlokur, vefjur og smáréttir", gildi: "10,9", birta: "11%" },
          { heiti: "Bakkelsi", gildi: "7,0", birta: "7%" },
          { heiti: "Gos og orkudrykkir", gildi: "6,8", birta: "7%" },
          { heiti: "Kaffi og heitir drykkir", gildi: "3,9", birta: "4%" },
          { heiti: "Salöt", gildi: "3,2", birta: "3%" }] }] },

    // ───────── Jólahlaðborðin ─────────
    { t: "hluti", jafnt: true,
      vinstri: [
        { t: "h2", texti: "Jólahlaðborðin eru komin til að vera" },
        { t: "p", texti: "Jólahlaðborðin í golfskálanum hafa heppnast vel og eru orðin fastur liður á aðventunni hjá Keili. Eldhúsið leggur metnað í borðið: paté, grafinn lax, andabringur, kjötplattar og meðlæti, borið fram við kertaljós í skálanum við sjóinn." },
        { t: "p", texti: "Hópar og veislur voru sá hluti sölunnar sem óx mest á árinu, og jólahlaðborðin eiga sinn þátt í því." }],
      haegri: [
        { t: "nefndir", atridi: [
          { heiti: "Fyrir spilahópa", texti: "Hópar sem spila saman yfir sumarið geta lokað tímabilinu saman yfir góðum mat, á sama stað og þeir hittast hvort sem er." },
          { heiti: "Fyrir fyrirtækjahópa", texti: "Golfskálinn tekur vel á móti vinnustöðum sem vilja halda jólaboð í hlýlegu og fallegu umhverfi." }] }],
      eftir: [
        { t: "myndir", snid: "safn", atridi: [
          { src: M + "jolahladbord-bord.jpg", alt: "Jólahlaðborð í golfskálanum með kertum, salötum og kjötréttum.", texti: "Jólahlaðborð í golfskálanum", stada: "center 45%" },
          { src: M + "grafinn-lax.jpg", alt: "Grafinn lax á silfurbakka með rifsberjum og dilli.", texti: "Grafinn lax" },
          { src: M + "andabringur.jpg", alt: "Sneiddar andabringur á viðarbretti.", texti: "Andabringur" },
          { src: M + "kjotbretti.jpg", alt: "Þunnt skorið kjöt á viðarbretti með rifsberjum og timjan." },
          { src: M + "kjotbakki.jpg", alt: "Kjötbakki með rifsberjum og rósmarín og berjasósa í skál." }] }] },

    // ───────── Veislur ─────────
    { t: "hluti", snid: "kort", jafnt: true,
      vinstri: [
        { t: "h2", texti: "Veislur með útsýni yfir völlinn" },
        { t: "p", texti: "Utan aðventunnar er golfskálinn vinsæll fyrir fjölskylduveislur, móttökur og hópa af ýmsu tagi. Smáréttahlaðborðin eru í sérstöku uppáhaldi: litlir borgarar, vefjur, rækjur, spjót, snittur, ostabakkar og sætir bitar." }],
      haegri: [
        { t: "p", texti: "Salurinn horfir yfir Hvaleyrarvöll og útsýnið fylgir með í kaupbæti. Hópar og veislur tvöfölduðust milli ára og eru nú um 12% af allri sölu veitingasölunnar." }],
      eftir: [
        { t: "myndir", snid: "safn", atridi: [
          { src: M + "smarettahladbord-gluggi.jpg", alt: "Smáréttahlaðborð við glugga með útsýni yfir Hvaleyrarvöll.", texti: "Smáréttahlaðborð við gluggann út á völlinn" },
          { src: M + "vefjur-snittur.jpg", alt: "Litlar vefjur á viðarbretti og snittur á bökkum.", texti: "Vefjur og snittur" },
          { src: M + "raekjur-spjot-borgarar.jpg", alt: "Rækjur, spjót og litlir borgarar á veisluborði.", texti: "Rækjur, spjót og borgarar", stada: "center 70%" },
          { src: M + "ostabakki.jpg", alt: "Ostabakki með vínberjum og jarðarberjum og bakki með sætum bitum.", texti: "Ostabakki og sætir bitar" },
          { src: M + "snittur.jpg", alt: "Bakkar með snittum á veisluborði." }] },
        { t: "p", texti: "Spilahópar, vinnustaðir og aðrir sem vilja panta jólahlaðborð eða halda veislu í golfskálanum eru hvattir til að hafa samband við veitingasöluna." }] },

    // ───────── Skötuveislan á Þorláksmessu ─────────
    { t: "hluti", snid: "dokkt", jafnt: true, yfirmerking: "Hefð á Þorláksmessu",
      vinstri: [
        { t: "h2", texti: "Skötuveislan sem enginn vill missa af" },
        { t: "p", texti: "Skötuveislan í golfskálanum á Þorláksmessu er orðin ein vinsælasta samkoma ársins hjá Keili. Á hverju ári koma um 200 manns til okkar í kæsta skötu, saltfisk og grjónagraut, og ilmurinn segir til sín langt út á bílastæði." },
        { t: "p", texti: "Eins og síðustu ár sér Láki hjá Salthúsinu í Grindavík um herlegheitin. Allur ágóði rennur til barna- og unglingastarfs Keilis, svo hver diskur styður unga kylfinga klúbbsins." }],
      haegri: [
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "~200", texti: "gestir á hverju ári" },
          { tala: "23. des.", texti: "húsið opnar kl. 11:15" },
          { tala: "6.500 kr.", texti: "á mann" }] }],
      eftir: [
        { t: "mynd", snid: "auglysing", src: M + "skotuveisla-breid.jpg", farsimi: M + "skotuveisla-farsimi.jpg",
          alt: "Auglýsing: Skötuveisla í golfskála Keilis á Þorláksmessu. Húsið opnar kl. 11:15, 6.500 kr. á mann. Kæst skata fyrir byrjendur og lengra komna, saltfiskur, grjónagrautur og heimagert rúgbrauð. Frítt kaffi. Láki hjá Salthúsinu í Grindavík sér um matinn. Allur ágóði rennur til barna- og unglingastarfs Keilis. Bókið sæti á vikar@keilir.is." },
        { t: "p", texti: "Skata fyrir byrjendur og lengra komna, svo allir finna eitthvað við sitt hæfi. Við hvetjum félagsmenn, vini og vinnufélaga til að tryggja sér sæti sem fyrst." },
        { t: "hnappur", texti: "Bókið sæti: vikar@keilir.is", href: "mailto:vikar@keilir.is?subject=Sk%C3%B6tuveisla%20%C3%A1%20%C3%9Eorl%C3%A1ksmessu" }] },

    // ───────── Þrjú ár í tölum ─────────
    { t: "hluti", kort: true,
      vinstri: [
        { t: "h2", texti: "Þrjú ár í tölum" },
        { t: "p", texti: "Kaffibollunum fjölgar ár frá ári, Powerade-flöskunum líka, og hamborgarasalan er enn langt yfir því sem var 2024." },
        { t: "p", texti: "Beiðnum um „mínus tómata“ hefur fækkað úr 115 í 24. Hvort það er vegna betri tómata eða færri tómata á diskunum skal ósagt látið." }],
      haegri: [
        { t: "tafla", titill: "Þrjú ár í tölum: sala 2024–2026", dalkar: ["", "2024", "2025", "2026"], radir: [
          ["Kaffibollar", "7.680", "8.729", "**8.795**"],
          ["Hamborgarar", "3.800", "**4.936**", "4.140"],
          ["Powerade-flöskur", "2.943", "4.318", "**4.550**"],
          ["„Mínus tómatar“", "**115**", "98", "24"]] },
        { t: "p", texti: "Feitletrað: hæsta gildið á tímabilinu." }] },

    // ───────── Viðhorfskönnun og huldugestir ─────────
    { t: "hluti", snid: "kort", kort: true,
      vinstri: [
        { t: "h2", texti: "Stærsta stökk ársins í viðhorfskönnuninni" },
        { t: "p", texti: "Í viðhorfskönnun Keilis 2026 svöruðu 770 félagsmenn. Allar sex einkunnir veitingasölunnar hækkuðu og heildarupplifunin fór úr 4,0 í 4,4. Afgreiðsluhraði og verðlagning hækkuðu um 0,3–0,4 stig hvort." },
        { t: "p", texti: "Hulduheimsóknir Better Business segja sömu sögu. Veitingarnar vega mest í heildareinkunn Keilis, um 32%, og fengu 89%. Heildareinkunnin, 88,7%, er sú hæsta frá því mælingar hófust 2018." },
        { t: "tilvitnun", texti: "Gestur á líklega eftir að segja öllum frá þessum veitingastað" },
        { t: "p", texti: "Úr umsögn huldugests 2026." }],
      haegri: [
        { t: "tafla", titill: "Einkunnir veitingasölunnar í viðhorfskönnun 2023–2026", dalkar: ["Veitingasalan", "2023", "2024", "2025", "2026", "Br."], radir: [
          ["Viðmót starfsfólks", "4,1", "4,4", "4,4", "**4,7**", "+0,3"],
          ["Snyrtilegur skáli", "4,2", "4,3", "4,3", "**4,5**", "+0,2"],
          ["Heildarupplifun", "3,8", "4,0", "4,0", "**4,4**", "+0,4"],
          ["Verðlagning", "3,8", "3,9", "3,9", "**4,2**", "+0,3"],
          ["Afgreiðsluhraði", "3,4", "3,8", "3,8", "**4,2**", "+0,4"],
          ["Matseðill", "3,5", "3,7", "3,6", "**4,0**", "+0,4"]] },
        { t: "p", texti: "Meðaleinkunn 1–5. Árið 2026 gátu svarendur merkt við „hef ekki nýtt mér þessa þjónustu“ og þau svör eru ekki í meðaltalinu, svo samanburður við fyrri ár er ekki alveg sambærilegur." },
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "88,7%", texti: "heildareinkunn Keilis hjá huldugestum, sú hæsta frá 2018" },
          { tala: "2", texti: "félagsmenn bentu á glútenlaus hamborgarabrauð, og sama birgja" }] }] },

    // ───────── Að lokum ─────────
    { t: "hluti", snid: "dokkt", yfirmerking: "Að lokum",
      blokkir: [
        { t: "h2", texti: "Takk fyrir árið" },
        { t: "p", texti: "Einkunnir félagsmanna hækkuðu í öllum liðum veitingasölunnar og huldugestir gáfu golfskálanum hæstu einkunn sem mælingin gefur nokkrum þætti hjá Keili. Það er fyrst og fremst fólkinu á 19. holunni að þakka." },
        { t: "skref", atridi: [
          { tala: "4,7", texti: "einkunn félagsmanna fyrir viðmót starfsfólks, var 4,4 í fyrra" },
          { tala: "98%", texti: "einkunn huldugesta fyrir golfskálann, hæsta einkunnin í mælingunni" },
          { tala: "2×", texti: "sala í hópum og veislum tvöfaldaðist milli ára" }] }] },
    { t: "mynd", breidd: "full", stada: "center 40%", src: F + "hvaleyri-sjovarnargardur.jpg", alt: "Hvaleyrarvöllur úr lofti: brautir og flatir á sjávarbakkanum, grjótgarður meðfram sjónum og áhorfendur á vellinum." },

    { t: "hluti", snid: "fotur", blokkir: [
      { t: "p", texti: "Heimildir: Kassakerfi veitingasölunnar nóv. 2025 – okt. 2026; Viðhorfskönnun Keilis 2026 og Better Business, Mystery Golfers 2026. Vöruflokkar eru flokkaðir eftir heiti vöru." }] },
  ],
};

export default { ...sida, efnisar: "2026" };

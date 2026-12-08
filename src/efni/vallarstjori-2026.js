// Skýrsla vallarstjóra 2026 – efni úr skjalinu „Ársskýrsla vallastjóra 2026“ (Haukur Jónsson, 23. nóv. 2026),
// deilt sem Claude-skjal: https://claude.ai/artifact/CkCsN3izzHytzEf6upJ4K9. Myndirnar níu eru úr skjalinu.
// Nöfn starfsfólks stafsett eins og í starfsmannalistanum á síðunni „Fólkið“ (folkid-2026.js) þar sem þau stangast á.
// Opnun 2025 (10. maí) er úr skýrslu vallarstjóra 2025.
// Sér skrá svo kaflinn rekist ekki á aðrar breytingar í efnisskránni; hún er flutt inn í síðulistann í efni-2025.js
// (í stað síðunnar „vallarstjori“ í Skýrslu stjórnar). Slóðin helst óbreytt.
// Heilsíða (snid: "heilsida") í böndum (`hluti`). Haus: `timabil` (opnunartími Hvaleyrarvallar 2025 og 2026).

const M = "myndir/vallarstjori-2026/";

const sida = {
  slug: "vallarstjori", kafli: "stjorn", heiti: "Skýrsla vallarstjóra", snid: "heilsida",
  fyrirsogn: "Blautt sumar, ", fyrirsognSkaletrun: "fullur verkefnalisti", kicker: "Ársskýrsla Keilis 2026 · Skýrsla vallarstjóra",
  heimild: "https://2025.keilir.is/skyrsla-stjornar-golfvellirnir/",
  blokkir: [
    // ───────── Haus ─────────
    { t: "hluti", snid: "hetja",
      vinstri: [
        { t: "p", texti: "Árið 2026 var viðburðaríkt og annasamt hjá okkur á vellinum. Þótt Íslandsmótið hafi ekki verið haldið á Hvaleyrarvelli í ár var verkefnalistinn síður en svo styttri." },
        { t: "p", texti: "Mikil umferð var um báða vellina og alls voru leiknir tæplega **49.400 hringir** á Hvaleyrarvelli og Sveinskotsvelli. Golfsumarið hófst á hreinsunardeginum 14. maí og vellirnir voru formlega opnaðir **18. maí**." }],
      haegri: [
        { t: "timabil", titill: "Hvaleyrarvöllur var opinn í 177 daga",
          atridi: [
            { heiti: "2025", fra: "2025-05-10", til: "2025-10-21" },
            { heiti: "2026", fra: "2026-05-18", til: "2026-11-10", aherslu: true }],
          athugasemd: "Völlurinn opnaði átta dögum síðar en í fyrra en lokaði tæpum þremur vikum seinna, 10. nóvember í stað 21. október." }] },

    // ───────── Lykiltölur ─────────
    { t: "hluti", blokkir: [
      { t: "tolukort", atridi: [
        { heiti: "Leiknir hringir", tala: "49.400", texti: "tæplega, á báðum völlum" },
        { heiti: "Opið á Hvaleyrarvelli", tala: "177", texti: "dagar, 165 árið 2025" },
        { heiti: "Maí", tala: "2,4°", texti: "kaldari en í fyrra" },
        { heiti: "Brýnd sláttukefli", tala: "283", texti: "í brýningarþjónustu Keilis" }] }] },

    // ───────── Veðrið ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Kalt og blautt sumar" },
        { t: "p", texti: "Golfsumarið hófst, líkt og undanfarin ár, á hreinsunardeginum 14. maí. Sá dagur er orðinn ómissandi hluti af undirbúningi okkar fyrir sumarið og ávallt ánægjulegt að sjá hversu margir leggja hönd á plóg. Vellirnir voru síðan formlega opnaðir 18. maí." },
        { t: "p", texti: "Vellirnir komu vel undan vetri, en það tók þó nokkurn tíma að koma þeim í toppstand. Okkur vantaði hlýju og sólríku dagana frá því í maí í fyrra. Mánuðurinn var 2,4 gráðum kaldari, sem er ansi mikið hér á landi. Hitinn var jafnframt undir meðallagi undanfarinna ára, þótt mánuðurinn hafi verið fremur þurr." },
        { t: "p", texti: "Veðrið það sem eftir lifði sumars var ekki heldur upp á marga fiska. Sumarið var að jafnaði kaldara en í fyrra og úrkoma frá júní til september um 30% yfir meðallagi." },
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "2,4", texti: "gráðum kaldari maí en árið 2025" },
          { tala: "30%", texti: "meiri úrkoma en í meðalári, júní–september" }] }],
      haegri: [
        { t: "mynd", breidd: "mjo", stada: "center 60%", src: M + "robot-hundur-pollur.jpg", alt: "Svartur og hvítur hundur og rauður og hvítur slátturóbot standa í stórum polli á braut; hraun og grá ský í baksýn.", texti: "Bleytan setti svip sinn á sumarið. Róbotinn og Tyson létu þó ekki pollana stöðva sig." }] },

    // ───────── Meistaramótið og umhirðan ─────────
    { t: "hluti", snid: "kort", jafnt: true,
      vinstri: [
        { t: "h2", texti: "Meistaramótið og dagleg umhirða" },
        { t: "p", texti: "Hápunktur sumarsins var sem fyrr **Meistaramótið**. Það er sjö daga vinnuveisla þar sem starfsmenn mæta klukkan fimm alla morgna og leggja sig alla fram um að hafa vellina tilbúna fyrir keppnisdaginn. Helgina eftir tók Hvaleyrarbikarinn við og því hélt veislan áfram hjá okkur." },
        { t: "p", texti: "Daglegt viðhald vallanna var með svipuðu sniði og undanfarin ár. Við héldum meðal annars áfram að sá í brautir og sanda þær, eins og einhverjir kylfingar hafa eflaust tekið eftir. Sú vinna er aðeins möguleg í þurru veðri og fengum við því stundum að heyra það þegar við sáumst með sáningarvél og sandara á bestu dögum sumarsins." },
        { t: "tilvitnun", texti: "Erfitt er, ef ekki ómögulegt, að sá og sanda í bleytu." },
        { t: "p", texti: "Þrátt fyrir veðrið gekk söndun brauta í hrauninu vel og er hún að skila góðum árangri. Söndun og sáning verða áfram á dagskrá næstu árin. Við vonumst því til þess að næsta sumar verði ögn úrkomuminna, svo við þurfum ekki að nýta bestu daga ársins í þessi verk." }],
      haegri: [
        { t: "mynd", breidd: "mjo", src: M + "snid-sondun.jpg", alt: "Torfa skorin upp úr braut með hníf: undir grasinu sést þykkt, dökkt sandlag ofan á brúnni moldinni.", texti: "Snið úr braut í hrauninu. Dökka sandlagið efst hefur byggst upp með reglulegri söndun brauta síðustu ár." }],
      eftir: [
        { t: "mynd", src: M + "sina-11-braut.jpg", alt: "Reykur stígur upp af brenndri sinu við skilti 11. brautar; stórir steinar og blár himinn í baksýn.", texti: "Sina brennd við 11. braut Hvaleyrarvallar." }] },

    // ───────── Umgengni ─────────
    { t: "hluti", jafnt: true,
      vinstri: [
        { t: "h2", texti: "Góðir siðir á vellinum" },
        { t: "p", texti: "Samhliða umhirðunni viljum við stuðla að góðri umgengni á völlunum. Ein nýjung sumarsins var samstarf við **Halla Melló og Sóla Hólm**, sem tóku upp nokkur myndbönd um góða siði á golfvellinum." }],
      haegri: [
        { t: "p", texti: "Óhætt er að segja að þau hafi slegið í gegn og vonandi verður framhald á með nýjum myndböndum næsta sumar. Myndböndin má sjá á síðunni um samfélagsmiðla." },
        { t: "tenglar", atridi: [{ heiti: "Samfélagsmiðlar", slug: "samfelagsmidlar" }] }] },

    // ───────── Sveinskotsvöllur ─────────
    { t: "mynd", breidd: "full", stada: "center 75%", src: M + "teigar-9-sveinskot.jpg", alt: "Nýslegnir, röndóttir teigar á 9. braut Sveinskotsvallar í sól; kylfingur gengur yfir teig, hundur og golfbíll á vellinum, sjór og Hafnarfjarðarhöfn í baksýn.", texti: "Nýju teigarnir á 9. braut Sveinskotsvallar." },
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Sveinskotsvöllur, perla með endalausa möguleika" },
        { t: "p", texti: "Á Sveinskotsvelli voru nýju teigarnir á 9. braut teknir í notkun í sumar, en framkvæmdir við þá hófust haustið 2025. Kylfingar hafa verið gríðarlega ánægðir með þá og þar sem vel tókst til var ákveðið að gefa aðeins meira í. Í haust var því hafist handa við nýja teiga á 2., 4. og 7. braut." },
        { t: "p", texti: "Álagið á Sveinskotsvöll er gríðarlegt og með auknum fjölda félagsmanna á Sveinskoti er viðhald hans alls ekki minna en á Hvaleyrarvelli. Ingibergur hefur unnið frábært starf á vellinum og mun halda því áfram." }],
      haegri: [
        { t: "tilvitnun", texti: "Markmið okkar er að Sveinskotsvöllur verði einn af bestu níu holu völlum landsins." },
        { t: "p", texti: "Mikill hugur er í starfsmönnum Keilis að Sveinskotsvöllur verði meira en bara æfingavöllur. Hann er algjör perla með endalausa möguleika." }],
      eftir: [
        { t: "skref", atridi: [
          { tala: "Upphaf", texti: "haustið 2025: framkvæmdir hefjast við nýja teiga á 9. braut", lokid: true },
          { tala: "Í notkun", texti: "sumarið 2026: nýju teigarnir á 9. braut teknir í notkun", lokid: true },
          { tala: "Næsta skref", texti: "haustið 2026: hafist handa við nýja teiga á 2., 4. og 7. braut", lokid: true },
          { tala: "Markmið", texti: "seinnipart sumars 2027: nýju teigarnir teknir í notkun" }] }] },

    // ───────── Vélar og Kress ─────────
    { t: "mynd", breidd: "full", stada: "center 70%", src: M + "kress-starfsmenn.jpg", alt: "Þrír vallarstarfsmenn og hundur standa á teig fyrir aftan röð af rauðum og hvítum Kress-slátturóbotum og verkfærum; sjórinn í baksýn.", texti: "Haukur, Rúnar og Ingi, ásamt Tyson, með Kress-róbotana og -verkfærin." },
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Rafvæddur vélafloti og sendiherrar Kress" },
        { t: "p", texti: "Til að styðja við starf hópsins höldum við áfram að endurnýja vélaflotann. Stærstu vélakaup ársins voru **þrjár rafknúnar Eclipse-sláttuvélar**, tvær fyrir teiga og svuntur og ein fyrir flatir. Með þeim heldur rafvæðingin áfram, í takt við rafmagnsvinnubílana sem keyptir voru 2024." },
        { t: "p", texti: "Önnur nýjung ársins var að Keilir gerðist **sendiherra Kress á Íslandi**. Í því felst að klúbburinn skuldbindur sig til að nota Kress-vörur næstu þrjú árin. Kress er stór framleiðandi handverkfæra og slátturóbota og hafa kylfingar eflaust tekið eftir nokkrum nýjum róbotum á vellinum í sumar. Þar ber helst að nefna Master-róbotinn frá Kress, sem var einn þeirra fyrstu sem prófaðir voru í Evrópu." },
        { t: "tilvitnun", texti: "Við erum mjög stoltir af því að Kress hafi leitað til okkar og treyst okkur fyrir þessu verkefni. Það er ágætis viðurkenning og segir okkur að við séum að gera eitthvað rétt." }],
      haegri: [
        { t: "mynd", src: M + "kress-verkfaeri.jpg", alt: "Rafknúin Kress-verkfæri, sláttuorf og laufblásarar, hanga í röð í hillukerfi í áhaldahúsinu.", texti: "Kress-verkfærin á sínum stað í áhaldahúsinu." },
        { t: "h3", texti: "Hrífur og bekkir" },
        { t: "p", texti: "Auk nýrra rafmagnsvéla og Kress-búnaðar skiptum við út hrífum í glompum og bekkjum á vellinum. Við erum enn að finna bestu staðsetningarnar fyrir suma bekkina en fengum þar góða hjálp frá kylfingum, sem voru ansi duglegir að færa þá á staði sem þeim þótti henta betur." },
        { t: "p", texti: "Markmiðið er að hafa bekkina þar sem allir eiga leið um, í stað þess að vera með þá við alla teiga. Með því að vinna þetta áfram í sameiningu, eins og í sumar, ættum við að finna réttu staðina fyrir næsta sumar og festa bekkina þá niður." }] },

    // ───────── Útseld þjónusta og brýning ─────────
    { t: "hluti", snid: "kort", jafnt: true,
      vinstri: [
        { t: "h2", texti: "Útseld þjónusta og brýning" },
        { t: "p", texti: "Samhliða starfinu á okkar eigin völlum héldum við áfram að selja út þjónustu með svipuðu sniði og síðustu ár. Við sinntum viðhaldi á knattspyrnuvöllum Hafnarfjarðarbæjar og sáum jafnframt um götun og söndun fyrir ÍTR." },
        { t: "p", texti: "Brýningarþjónusta Keilis heldur áfram í vetur og óhætt er að segja að Ingibergur haldi gríðarlega vel utan um hana. Þjónustan gerir okkur kleift að vera ávallt með bestu brýningarbekkina, sem tryggir að hlutirnir gangi vel yfir veturinn." },
        { t: "tolur", snid: "stadreyndir", atridi: [
          { tala: "283", texti: "sláttukefli fóru í gegnum brýningarbekkina á síðasta ári" }] }],
      haegri: [
        { t: "h3", texti: "Af hverju skiptir brýningin máli?" },
        { t: "p", texti: "Við erum einn af fáum klúbbum á Íslandi sem geta brýnt sláttukeflin jafnt og þétt yfir árið og þannig haldið besta mögulega skurði." },
        { t: "listi", atridi: [
          "Vel brýnd kefli **klippa grasið hreint** í stað þess að rífa það og tæta.",
          "Hreinn skurður veldur grasinu **minna álagi**, sárin gróa hraðar og minni hætta er á sjúkdómum.",
          "Fyrir vikið verður grasið **þéttara og heilbrigðara**, sem skiptir sköpum þegar halda þarf völlunum í toppstandi allt golfsumarið."] }] },

    // ───────── Framkvæmdir ─────────
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Framkvæmdir á Hvaleyrarvelli" },
        { t: "p", texti: "Þótt dagleg umhirða taki mestan tíma yfir sumarið reynum við að nýta haustið til framkvæmda og á því var engin breyting í ár. Helstu framkvæmdir á Hvaleyrarvelli í haust eru **nýir 47-teigar á 5. og 10. braut**. Auk þess höfum við tekið á móti öllum jarðveginum sem kom upp úr grunni nýja golfskálans." },
        { t: "p", texti: "Við munum jafnframt halda áfram að breyta landslaginu á milli 15. og 18. brautar. Þar var unnið síðasta vetur og nýja svæðið opnað í sumar við mikla gleði. Þótt röffið hafi verið ansi erfitt þóttu flestum kylfingum framkvæmdirnar vel heppnaðar og því var ákveðið að halda þeim áfram." },
        { t: "mynd", src: M + "sad-nytt-svaedi.jpg", alt: "Nýtt, slétt moldarsvæði með sáningarförum; sáðvél og pokar af grasfræi á grasinu fyrir framan og sjór í baksýn.", texti: "Sáð í nýja svæðið á Hvaleyrinni." }],
      haegri: [
        { t: "p", texti: "Í haust var einnig gert við **gönguleiðirnar á 16., 17. og 18. braut**. Vonandi munu þær reynast vel svo við getum einbeitt okkur að öðrum gönguleiðum á næstu árum, því fátt er flottara en grasgöngustígar á fallegum golfvelli." },
        { t: "mynd", breidd: "mjo", src: M + "gonguleid-hybrid.jpg", alt: "Ný gönguleið þakin grænni grasmottu á milli moldarbeða; vökvunarúðarar sprauta vatni yfir hana.", texti: "Ný gönguleið með hybrid-mottu sem grasið vex í gegnum." },
        { t: "p", texti: "Á árinu lukum við einnig við **nýja starfsmannaaðstöðu** í áhaldahúsinu. Verkefnið stóð yfir í tvo vetur og var að mestu unnið af starfsmönnum vallarins ásamt nokkrum harðduglegum sjálfboðaliðum. Með henni erum við í fararbroddi í íslensku golfi hvað varðar aðstöðu starfsmanna." }] },

    // ───────── Framundan ─────────
    { t: "hluti", snid: "dokkt", jafnt: true, yfirmerking: "Framundan",
      vinstri: [
        { t: "h2", texti: "Vökvun og salerni" },
        { t: "p", texti: "Til að halda úti golfvelli í hæsta gæðaflokki þarf gott vökvunarkerfi, að minnsta kosti flest ár, þótt kannski ekki í sumar. Stofnlögnin á Hvaleyrinni er **35 ára gömul** og var ekki hönnuð til að anna því vatnsmagni sem þarf í dag til að vökva völlinn. Því munum við uppfæra vökvunarkerfið í nokkrum skrefum á næstu árum. Við gerum ráð fyrir að kylfingar verði lítið varir við þær framkvæmdir." }],
      haegri: [
        { t: "p", texti: "Bætt aðstaða fyrir kylfinga er einnig hluti af uppbyggingunni. **Salernið á fyrri níu** var tekið í gegn í haust og er nú tilbúið." },
        { t: "mynd", breidd: "litil", src: M + "salerni-fyrri-niu.png", alt: "Uppgert salerni með brúnum flísum á gólfi og veggjum, grænum þiljum að ofan, upphengdu klósetti, hvítri innréttingu með vaski og litlum glugga.", texti: "Salernið á fyrri níu eftir endurbæturnar." },
        { t: "p", texti: "Við stefnum á að hefja framkvæmdir við **nýtt salerni á seinni níu** nú í vetur. Það verður staðsett á milli 13. teigs Hvaleyrarvallar og 3. flatar Sveinskotsvallar og mun því nýtast kylfingum á báðum völlum." }] },

    // ───────── Starfsfólkið ─────────
    { t: "hluti", snid: "kort",
      blokkir: [
        { t: "h2", texti: "Fólkið á bak við vellina" },
        { t: "p", texti: "Að baki þessari vinnu stendur öflugur hópur starfsfólks: sex fastráðnir starfsmenn og sautján með tímabundna ráðningu." },
        { t: "p", texti: "Auk þeirra nutum við aðstoðar tveggja sjálfboðaliða sem stóðu sérstaklega upp úr, þeirra **Benedikts Jónassonar** og **Sveins Sigurbergssonar**. Þeir hlupu í öll verk og veittu okkur gríðarlega mikla hjálp á árinu. Við erum þeim ævinlega þakklátir fyrir ómetanlegt framlag." }],
      vinstri: [
        { t: "nofn", titill: "Fastráðnir starfsmenn", atridi: ["Haukur Jónsson", "Rúnar Geir Gunnarsson", "Ingibergur Alex Elvarsson", "Sveinn Ingi Nilsen", "Jón Árni Kárason", "Bjarki Freyr Ragnarsson"] },
        { t: "nofn", titill: "Sjálfboðaliðar", atridi: ["Benedikt Jónasson", "Sveinn Sigurbergsson"] }],
      haegri: [
        { t: "nofn", titill: "Starfsfólk með tímabundna ráðningu", atridi: ["Arnar Ómarsson", "Arnór Egill Einarsson", "Ásgeir Bent Ómarsson", "Björgvin Árni Atlason", "Eiríkur Þróttur Helgason", "Elvar Sigþórsson", "Hannes Ívar Ingólfsson", "Haraldur Breki Davíðsson", "Heiðar Bjarki Davíðsson", "Helgi Valur Ingólfsson", "Jakub Lukas", "Jón Viktor Hauksson", "Jón Örn Ingólfsson", "Kristján Ólafsson", "Tómas Örn Meyer", "Tristan Snær Daníelsson", "Unnar Ingi Jónatansson"] }] },

    // ───────── Lokaorð ─────────
    { t: "mynd", breidd: "full", stada: "center 60%", src: M + "regnbogi.jpg", alt: "Tvöfaldur regnbogi yfir grænni braut og flaggi á Hvaleyrarvelli; hraun í forgrunni.", texti: "Regnbogi yfir Hvaleyrarvelli." },
    { t: "hluti", afast: true, jafnt: true,
      vinstri: [
        { t: "h2", texti: "Lokaorð" },
        { t: "p", texti: "Þegar litið er yfir árið stendur upp úr hversu margt hefur áunnist samhliða mikilli notkun vallanna. Meistaramótið og Hvaleyrarbikarinn sýndu að Hvaleyrarvöllur stendur undir mótum í hæsta gæðaflokki, og nýir teigar, gönguleiðir og rafvæddur vélafloti bæta vellina ár frá ári." },
        { t: "p", texti: "Hvaleyrarvelli var formlega lokað 10. nóvember, tæpum þremur vikum síðar en í fyrra þegar honum var lokað 21. október. Alls var völlurinn því opinn í 177 daga." }],
      haegri: [
        { t: "p", texti: "Ég vil þakka öllu starfsfólki, jafnt sumarstarfsfólki sem fastráðnum, fyrir ómetanlegt framlag og jákvætt viðhorf. Einnig þakka ég kylfingum fyrir þolinmæðina á meðan framkvæmdir stóðu yfir." },
        { t: "p", texti: "Við horfum björtum augum til ársins 2027, með áframhaldandi uppbyggingu á Sveinskotsvelli, nýju salerni á seinni níu og vandaðri umhirðu." },
        { t: "undirskrift", nafn: "Haukur Jónsson", titill: "Yfirvallarstjóri Keilis, f.h. vallarstarfsmanna", mynd: "myndir/portrett/haukur-jonsson.jpg", alt: "Haukur Jónsson brosandi í dökkri Keilispeysu." }] },
  ],
};

export default { ...sida, efnisar: "2026" };

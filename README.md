# Ársskýrsluvefur Keilis 2026

Ársskýrsluvefur Golfklúbbsins Keilis, byggður með [Astro](https://astro.build) eftir hönnun í `design/keilir-arsskyrsla/` (sjá `README.md` og `LESTU-FYRST.md` þar). Kyrrstæður vefur, hýstur á Netlify á `2026.keilir.is`.

## Keyrsla

Þarf Node 22.23.4 eða nýrra (Netlify notar Node 24).

```sh
npm install
npm run dev       # http://localhost:4321 – sýnir líka síður án efnis og /innra/veftre/
npm run build     # production build í dist/
npm run preview   # skoða dist/ staðbundið
```

## Hvar efnið býr

- **`src/efni/efni-2025.js`** – allt efni ársins: forsíða, kaflar, síður og blokkir. Uppbyggingin er lýst í `design/keilir-arsskyrsla/README.md` („Content model“ og „Block types“).
- **`src/efni/index.js`** – velur virka efnisskrá. Nýtt ár: afrita `efni-2025.js` → `efni-2026.js` og breyta innflutningnum.
- **`src/assets/myndir/`** – myndir. Í efnisskránni er vísað á þær sem `myndir/...`; Astro býr til AVIF/WebP í nokkrum stærðum við build. Ytri slóðir (`https://…`) birtast óbreyttar.
- **`public/myndbond/`** – myndbönd (`t: "myndband"`): H.264/AAC `.mp4` með `+faststart`, mest 1280 px á lengri hlið
  (~4–6 MB hvert), og `poster` (WebP-skjáskot, <100 KB) svo ekki birtist svartur kassi fyrir spilun. Umbreyting:
  `ffmpeg -i inn.mov -vf "scale=1280:-2" -c:v libx264 -preset slow -crf 24 -maxrate 4M -bufsize 8M -c:a aac -b:a 128k -movflags +faststart út.mp4`
  (lóðrétt: `scale=-2:1280`). Athugunin varar við `.mov` og myndböndum án `poster`, og stöðvar ef skrá vantar.
- Röð `sidur` í efnisskránni ræður röð í valmynd og „fyrri/næsta“.
- `forsida.timalina`: tímalína golfársins á forsíðu. Hver færsla `{ dags, titill, texti?, tala?, taliTexti?, mynd?, alt?, slug? }`;
  tölur telja upp, færslur renna inn við skrun, og `slug` tengir á síðu (sleppt sjálfkrafa ef síðan er ekki birt).
- `fyrirsognSkaletrun` (valkvætt á síðu): seinni hluti fyrirsagnar í gylltu skáletri, eins og á forsíðu.
- **Forsíðufyrirsögn** (`forsida.fyrirsogn` + `fyrirsognSkaletrun`): hlutarnir eru skeyttir saman; endi `fyrirsogn` ekki
  á bili myndast eitt samsett orð („Íslands“ + „mótsins“). `|` merkir línuskil og kemur í stað bils, t.d.
  `fyrirsogn: "Ár|Íslands"` → „Ár / Íslandsmótsins“. Án `|` jafnar vafrinn línurnar sjálfur. Leturstærðin lagar sig
  að dálkinum (64 px farsími, 168 px skjáborð að hámarki) svo lengsta lína/orð kemst alltaf fyrir – reiknað við build
  í `src/lib/fyrirsogn.js`. Fyrir mjög löng samsett orð má setja mjúkt bandstrik (`­`) þar sem skipta má, ef orðið
  kemst ekki fyrir í lágmarksstærð. `|` virkar aðeins á forsíðu; á deilikortinu verður það bil.
- `snid: "langlestur"` (valkvætt á síðu): langlestrarútgáfa, t.d. ávarp formanns. Búin til úr blokkunum:
  fallstafur á innganginum, hvert `h2` verður númeraður kafli („Heiti – Fyrirsögn“ → „01 · Heiti“ + fyrirsögn),
  efnisyfirlit (fast á skjáborði, fellanlegt á farsíma) og síðasti kaflinn með `undirskrift` verður lokakassi.
- **Lesframvinda** (`components/Lesframvinda.astro` + `scripts/lesframvinda.ts`): 3 px gyllt lína efst á skjánum
  sem fyllist frá upphafi `main` að lokum greinarinnar. Alltaf á langlestrarsíðum, sjálfkrafa á öðrum undirsíðum
  ef efnið er lengra en 2,5 skjáhæðir; aldrei á forsíðu. Á langlestri: teljari „04 / 11“ á farsíma og núverandi
  kafli fær `aria-current` í efnisyfirlitinu. Línan og teljarinn eru `aria-hidden` (engar tilkynningar við skrun);
  án JavaScript birtist ekkert.

## Letur og afköst

Lighthouse (farsími, hæg 4G): forsíða 94, aðrar síður 98–100. Helstu atriði:

- **Letur, 161 KB alls** (var 440 KB): Newsreader er klofið í textaútgáfu (opsz 16, 400–600) og fyrirsagnaútgáfu
  „Newsreader Display“ (opsz 72, 300–400); Inter er fest í opsz 14, 400–700. Aðeins latnesk + íslensk tákn.
  Fyrirsagnir, stórar tölur og tilvitnanir nota `--serif-display` (listi aftast í `global.css`).
- **Varaletur með sömu málum** (Georgia/Arial með `size-adjust`) svo texti hoppar ekki þegar vefletrið hleðst.
- **CSS beint í síðunni** (`inlineStylesheets: 'always'`) – engin beiðni sem stöðvar fyrstu birtingu.
- **Aðalmynd forsíðu** fær `forgangur` (fetchpriority=high); aðrar myndir lazy og í réttum stærðum fyrir farsíma.
- **Favicon** í réttum stærðum (32/192 px + apple-touch-icon) – áður var 715 KB merki notað sem favicon.

## Aðgengi (WCAG 2.2 AA)

Vefurinn stenst axe-prófun (WCAG 2.0–2.2 A/AA + best practices) á öllum síðum, bæði á farsíma og skjáborði.

- **Litir:** `#AE9453` (gull merkisins) er notað á fleti, súlur og línur – **ekki á texta**. Á texta:
  `--gull-dokkt` `#816932` (5,3:1 á hvítu, 4,6:1 á ljósgulli) og `--gull-texti` `#A68D4F` (3,2:1, aðeins stór texti).
  Hnappar eru `--gull-dokkt` með hvítum texta.
- **Lyklaborð:** „Fara beint í efni“ er fyrsti tengill á hverri síðu. Valmyndin („Efni“) og efnisyfirlit langlesturs
  opnast með Enter/Space og lokast með Escape. Allir gagnvirkir hlutir hafa sýnilegan fókusramma.
- **Skjálesarar:** tölur sem telja upp lesast alltaf með réttu lokagildi (talningin sjálf er falin skjálesurum).
  Fyrirsagnaröð er rétt sjálfkrafa, töflur fá nafn eftir kaflanum sínum, PDF-tenglar segja að þeir opnist í nýjum flipa.
- **Á hverju deployi** keyrir Lighthouse (`@netlify/plugin-lighthouse`, stillt í `netlify.toml`) á lykilsíðum.
  Deploy fellur ef aðgengi < 0,95 eða best practices < 0,9. Einkunnir sjást í deploy-yfirliti Netlify.

## Regla: allar myndir fá lýsingu (alt)

Lýsingin er lesin upp í skjálesurum og birtist ef mynd hleðst ekki. Hún segir **hvað er á myndinni** (á gröfum: hvað gögnin sýna), ekki bara „mynd“.

| Hvar | Svið |
|---|---|
| Aðalmynd forsíðu | `forsida.myndAlt` |
| Greinar á forsíðu | `greinar[].alt` |
| Portrett síðu | `portrettAlt` (annars `hofundur`) |
| `mynd` blokk | `alt` (annars myndatextinn `texti`) |
| `myndir` blokk | `atridi: [{ src, alt }]` (strengur einn og sér virkar enn) |
| `grof` blokk | `atridi[].alt` (annars `heiti`) |

- Vanti lýsingu kemur gul viðvörun í build: `[myndalýsing] Vantar lýsingu (alt) á mynd: …`.
- Myndir sem eru eingöngu skraut (t.d. litla endurtekna portrettið) fá `skraut` í `Mynd`-íhlutnum og tómt alt.

## Regla: tölur telja upp

**Allar tölur utan meginmáls telja upp frá núlli þegar þær birtast á skjánum** – lykiltölur, `tolur`, gildi í `sulur`, tölur í `tafla` (og súlur vaxa frá vinstri).
Tölur inni í texta (`p`, `listi`, `inngangur`) hreyfast ekki.

- Útfært í `src/scripts/hreyfing.ts`. Merktu nýtt talnasvæði með `data-telja` (tala) eða `data-vaxa` (súlurit) – þá fylgir það reglunni sjálfkrafa.
- Íslenskt talnasnið helst í gegnum talninguna (2.192 · 569,3 · +21% · −4% · 337 → 774 · 14 klst.).
- Með „draga úr hreyfingu“ (prefers-reduced-motion) eða án JavaScript birtast lokagildin strax.

## Deiling (Facebook, LinkedIn, Slack o.fl.)

Hver síða fær Open Graph-, X/Twitter- og canonical-tögg og eigið deilikort (1200×630 JPEG) sem er teiknað við build:
`/deiling/forsida.jpg` og `/deiling/<slug>.jpg`.

- Kortið er búið til úr efninu: kaflamerki, fyrirsögn (gyllt skáletur ef `fyrirsognSkaletrun`), og til hægri
  portrett síðunnar (grátóna), fyrsta mynd hennar eða – ef engin mynd – fyrsta talan úr `tolur` blokk.
- Kóði: `src/deiling/kort.ts` (Satori + resvg, letur í `src/deiling/letur/`) og `src/pages/deiling/[slug].jpg.ts`.
- Slóðir í töggum nota aðallén Netlify (`URL`), svo þær verða sjálfkrafa `https://2026.keilir.is` þegar lénið er orðið aðallén.
- Prófa: [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) og [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

## Leitarvélar: sitemap, robots.txt og canonical

- **Sitemap:** `/sitemap-index.xml` (búið til við hvert build með `@astrojs/sitemap`). Inniheldur allar birtar síður; `/innra/` er aldrei með. Forsíða fær forgang 1.0, aðrar 0.7.
- **robots.txt** (`src/pages/robots.txt.ts`): í production eru leitarvélar velkomnar og vísað á sitemap. Í forskoðunum og greinum (`SYNA_VANTAR=true`) er allt bannað, svo hálfkláraðar síður lendi ekki í leit.
- **Canonical:** hver síða vísar á eigin fulla slóð á aðalléninu (nema `noindex`-síður, t.d. 404).
- Eftir að 2026.keilir.is er orðið aðallén: skrá sitemap-slóðina í [Google Search Console](https://search.google.com/search-console).

## Leit (Pagefind)

Leitarvísir er búinn til við hvert build (`astro build && pagefind --site dist`) úr `<main data-pagefind-body>`.
Leitin opnast úr haus (🔍 / „Leita“) eða með Ctrl/⌘+K og hleðst ekki fyrr en hún er opnuð.
Hlutir sem eru endurteknir eða aðeins til skrauts (efnisyfirlit, „næsti kafli“, deila, skjálesaratexti grafa) eru
merktir `data-pagefind-ignore`. Leit virkar aðeins á byggðum vef (`npm run build` + `npm run preview`), ekki á dev-þjóni.

## Efnisathugun

Efnisskráin er athuguð við hvert build (`src/lib/athuga.js`), og líka sér með:

```sh
npm run athuga
```

**Villur stöðva build** (á Netlify: deploy fellur og lifandi vefur helst óbreyttur):
óþekkt blokkargerð, skyldusvið vantar, tengill eða grein vísar á síðu sem er ekki til, mynd finnst ekki í
`src/assets/myndir/`, PDF-skjal (`kynningPdf` eða `pdf` blokk) finnst ekki í `public/`, tvítekið eða ólöglegt slug, kafli sem er ekki til, töfluröð með rangan dálkafjölda,
súla með `pct` utan 0–100.

**Viðvaranir** (build heldur áfram): óþekkt svið (líkleg innsláttarvilla), ójöfn `**feitletrun**`,
`.mov` myndbönd (spilast ekki í Chrome/Firefox), ytri myndir og ytri PDF-skjöl.

Hver athugasemd segir nákvæmlega hvar (síða › blokk nr.) og stingur upp á réttu nafni við innsláttarvillur,
t.d. `óþekkt blokkargerð „tilvitnum“ – áttirðu við „tilvitnun“?`

## PDF-skjöl

PDF-skjölin eru hýst á vefnum sjálfum í `public/skjol/` og birt á `/skjol/<skráarheiti>`
(upprunaleg skráarheiti af 2025.keilir.is halda sér). Í efnisskránni: `kynningPdf: S + "skjal.pdf"` eða
`{ t: "pdf", titill, src: S + "skjal.pdf" }`, þar sem `S = "/skjol/"`.

- **Stærðin** á „Sækja“-hnappnum er reiknuð úr skránni við build (`src/lib/skjol.js`), t.d. „1,6 MB“ – `staerd`
  þarf ekki og er hunsuð fyrir staðbundin skjöl. Hún gildir aðeins fyrir ytri slóðir (annars stendur „PDF“).
- **Efnisathugun:** staðbundið skjal sem finnst ekki í `public/` stöðvar build.
- **Ný útgáfa af skjali:** skipta skránni út undir sama heiti. Netlify sendir `Cache-Control: max-age=86400, must-revalidate`
  á `/skjol/*`, svo ný útgáfa berst gestum í síðasta lagi sólarhring síðar.

## Gestatalning (GoatCounter)

Talið með [GoatCounter](https://www.goatcounter.com): engar vafrakökur, engar persónuupplýsingar, svo enginn vafrakökuborði þarf.

- Kveikt með því að setja kóða síðunnar í `netlify.toml` → `[context.production.environment]` → `GOATCOUNTER_KODI`
  (t.d. `"keilir"` fyrir `keilir.goatcounter.com`). Tómt = engin talning.
- Aðeins talið á lifandi vef (production); forskoðanir, greinar og staðbundin keyrsla eru aldrei talin.
- Kóðinn má aðeins innihalda a–z, 0–9 og bandstrik; annað er hunsað.
- Tölurnar sjást á `https://<kóði>.goatcounter.com`.

## Súlurit (`sulur`)

Gagnvirkt (`src/components/Sulurit.astro`): músin, snerting eða lyklaborð (Tab, ↑/↓, Home/End, Esc) dregur röð fram,
hinar dofna og kall sýnir fullt gildi og hlutfall af heild, t.d. „228,0 mkr. · 40% af tekjum“. Skjálesarar fá sama texta
í hverri röð. Hlutföll eru reiknuð við build; daufar raðir (`daufur: true`, t.d. fyrra ár) teljast ekki með í heildinni.

```js
{ t: "sulur", titill: "Tekjur, mkr.", eining: "mkr.", hlutfallAf: "tekjum",
  atridi: [{ heiti: "Félagsgjöld", gildi: "228,0", pct: 100, fyrra: "202,4" }, …] }
```

| Svið | Skylda | Lýsing |
|---|---|---|
| `titill`, `atridi` | já | Fyrirsögn og raðir |
| `eining` | nei | Eining í kalli og fyrir skjálesara („mkr.“, „hringir“) |
| `hlutfallAf` | nei | „40% af …“ (sjálfgefið „heild“) |
| `ar`, `fyrraAr` | nei | Merki í skýringu og kalli (sjálfgefið ár efnisskrár og árið á undan) |
| `atridi[].heiti`, `gildi`, `pct` | já | Heiti, gildi (íslenskt snið) og lengd súlu 0–100 |
| `atridi[].hlutfall` | nei | Texti í stað reiknaða hlutfallsins í kalli og fyrir skjálesara, t.d. „39% stúlkur“ |
| `atridi[].aherslu` / `daufur` | nei | Gyllt súla / dauf súla (samanburður, utan heildar) |
| `atridi[].fyrra` | nei | Gildi fyrra árs, t.d. `"202,4"`: mjó súla undir, skýring (2025/2024) og breyting í kalli („+12,6%“) |
| `atridi[].fyrraPct` | nei | Lengd mjóu súlunnar 0–100; reiknuð úr `pct × fyrra / gildi` ef henni er sleppt |

Án `fyrra` breytist ekkert í útliti. Efnisathugunin stöðvar build ef `fyrra` er ekki tala eða `fyrraPct` er utan 0–100.

## PDF-forskoðanir

Spjald `pdf`-blokkar sýnir mynd af fyrstu síðu skjalsins úr
`src/assets/pdf-forskodun/<skráarheiti án .pdf>.png` (fundin eftir skráarheiti, svo `src` má vera
ytri slóð eða staðbundin `/skjol/…`). Vanti mynd birtist röndótt staðgengilsmynd. Þegar PDF-skjal
bætist við eða breytist:

```sh
npm run pdf-forskodun          # teiknar forskoðanir sem vantar
npm run pdf-forskodun -- --allt # teiknar allar aftur
```

Myndirnar (600 px breiðar) eru vistaðar í git; skriftan keyrir ekki í byggingu.
Skönnuð skjöl (JBIG2/JPEG 2000) teiknast með wasm-afkóðurum pdf.js úr `node_modules/pdfjs-dist/wasm`.

## Textatöflur (`tafla` með `snid: "texti"`)

Venjuleg `tafla` er hönnuð fyrir tölur (3–4 dálkar, hægrijafnað, fyrra ár grátt). Fyrir nöfn og lýsingar
(t.d. verðlaunasæti, sveitir, þjálfarateymi) er `snid: "texti"`: vinstrijafnað, línuskil í reitum, hvaða fjöldi
dálka sem er og tölur telja ekki upp. Efnisathugunin varar ekki við dálkafjölda í textatöflum.

```js
{ t: "tafla", snid: "texti", titill: "Þjálfarateymi Keilis 2026", dalkar: ["Nafn", "Hlutverk", "Menntun"], radir: [["Axel Bóasson", "Afreks- og yfirþjálfari", "PGA golfkennari"], …] }
```

## Íþróttastarf 2026 (`src/efni/ithrottastarf-2026.js`)

Íþróttakaflinn 2026 (11 síður, efni frá íþróttastjóra) býr í sérskrá sem er flutt inn í síðulistann í
`efni-2025.js` (`...ithrottastarf2026`), svo hann rekist ekki á aðrar breytingar í efnisskránni. Myndirnar eru í
`src/assets/myndir/ithrottir-2026/`. Þegar skipt er yfir í `efni-2026.js` fylgir innflutningurinn með.
Allar síðurnar eru heilsíður (`snid: "heilsida"`) í böndum, eins og félagsstarfið, og hver fær sína mynd eða sitt
graf í haus (`hopur`, `arasulur`, `motadagatal` eða ljósmynd). Efnið fylgir uppfærðu skjali íþróttastjóra (30. nóv. 2026).

## Ársreikningur 2026 (`src/efni/fjarmal-2026.js`)

Fjármálakaflinn 2026 (yfirlit, rekstrarreikningur, efnahagsreikningur, sjóðstreymi, rekstraráætlun 2027) býr í
sérskrá á sama hátt og íþróttakaflinn (`...fjarmal2026` í `efni-2025.js`). Slóðirnar eru óbreyttar frá fyrra ári,
svo Lighthouse-athuganir í `netlify.toml` halda sér. Myndirnar eru í `src/assets/myndir/fjarmal-2026/`.
Yfirlitið er heilsíða (`snid: "heilsida"`) sem fylgir uppbyggingu skjalsins „Fjármál Keilis 2026“ band fyrir band,
með litum og letri vefsins, og notar fjármálagröfin hér að neðan.

## Heilsíða, bönd og fjármálagröf

**Heilsíða** (`snid: "heilsida"` á síðu): engin hliðarvalmynd; kaflaflakkið sést efst á öllum skjástærðum og síðan
er byggð úr böndum í fullri breidd. Ef fyrsta blokkin er `hluti` með `snid: "hetja"` verður hún dökkur haus síðunnar
(yfirmerking, fyrirsögn og Deila efst í vinstri dálki). Á heilsíðu má líka nota `mynd` með `breidd: "mjo"` (mjó mynd upp á rönd, 4:5, mest 320px, t.d. andlitsmynd í haus), `mynd` með `breidd: "litil"` (eins og mjó en mest 240px, fyrir litlar frummyndir sem yrðu annars óskýrar), `mynd` með `breidd: "full"` (og
`stada`, t.d. `"center 60%"`, fyrir myndfókus), `myndir` með `snid: "threnna"` (þrjár myndir hlið við hlið) og
`tolur` með `snid: "stadreyndir"` (tala og texti með gylltri línu).
`undirskrift` getur fengið `mynd` (t.d. `"myndir/portrett/haukur-jonsson.jpg"`) og `alt`: lítil kringlótt grátóna
portrettmynd birtist vinstra megin við nafn og titil. Portrettmyndir starfsfólks búa í `src/assets/myndir/portrett/`.

Fjármálagröfin eru í `src/components/Fjarmalagraf.astro`, reiknuð við build. Tölur telja upp og súlur vaxa eins og annars
staðar. `deila: 1000000` (valkvætt) þýðir að gildi í efnisskránni eru í krónum en birt í m.kr.; `eining` (sjálfgefið
„m.kr.“) fer í texta fyrir skjálesara.

| Gerð | Svið | Hvað |
|---|---|---|
| `flogg` | `titill`, `atridi: [{ ar, gildi }]`, `eining`, `aukastafir` (sjálfgefið 1) | Tvær flaggstangir á flöt, hæð = gildi (t.d. hagnaður tveggja ára) |
| `skorkort` | `titill`, `lidur`, `ar`, `fyrraAr`, `atridi: [{ heiti, gildi, fyrra }]`, `samtals: { gildi, fyrra }` | Tafla þar sem hver liður er „hola“: súla fyrir árið, strik fyrir fyrra ár, breyting í % |
| `foss` | `titill`, `atridi: [{ heiti, gildi, heild? }]` | Lóðrétt fossrit (skrunast til hliðar á síma): `heild: true` = staða (upphaf/lok), annars hreyfing (+/−) |
| `skipting` | `titill`, `atridi: [{ heiti, gildi }]`, `litir: "bjart"`, `merkiFra` (% sem þarf til að merki sjáist inni í stiku, sjálfgefið 12), `aukastafir`, `lina: false` | Heild skipt í hluta: lárétt stika með merkingum og lína með öllum tölum undir |
| `arasulur` | `titill` (fyrir skjálesara; sýnilegur titill er `h3` á undan), `skyring: false`, `aukastafir` (sjálfgefið 1), `allarTolur: true` (tala yfir hverri súlu, annars bara fyrstu og tveimur síðustu), `atridi: [{ ar, gildi, aherslu?, aaetlun?, stutt? }]` | Lóðréttar súlur yfir ár; neikvæð gildi fara niður fyrir núll, `aaetlun` = röndótt. `ar` má vera texti (t.d. „Grunnspá 2027“); `stutt` er þá merkið á mjóum skjám (sjálfgefið ’26 úr ártali) |
| `linurit` | `titill` (fyrir skjálesara; sýnilegur titill er `h3` á undan), `ar: ["2017", …]`, `radir: [{ heiti, gildi: [..] }]` (mest 4, jafnmörg gildi og ár), `eining` (t.d. "%"), `aukastafir`, `skref` (bil milli grindarlína, sjálfgefið 5), `athugasemd` | Línurit yfir ár, allar línur á sama ás (t.d. hlutföll). Lykill efst, gildi síðasta árs merkt við enda línu, ábending með öllum gildum ársins þegar bendill er yfir ári, falin tafla fyrir skjálesara. Línan teiknast frá vinstri (data-vaxa) |
| `tolukort` | `atridi: [{ heiti, tala, breyting?, texti? }]` | Lykiltölur í kortum; `breyting` („+11,1%“) græn, neikvæð („−…“) rauð |
| `skyring` | `atridi: [{ heiti, gerd }]` (gerd: sula, strik, fyrri, aaetlun) | Sameiginleg skýring undir gröfum |
| `skref` | `atridi: [{ dags, tala, texti, lokid? }]` | Greiðslur/áfangar í tímaröð |
| `motadagatal` | `titill`, `atridi: [{ dags: "11. júní", stadur, stada?, merki? }]` eða `atridi: [{ heiti, dags?, stada?, merki?, logo?, logoAlt? }]` (stada: `haldid` sjálfgefið, `fellt`, `auka`, `laust`), `samantekt: [{ stada, texti }]` (valkvætt, annars reiknuð; `[]` = engin samantekt) | Mótadagatal (`src/components/Motadagatal.astro`): leikdagar eða mót sem reitir. Fáni á flöt = haldið, regnský og yfirstrikuð dagsetning = féll niður, gyllt flagg = aukamót, auð flöt með gylltri holu og brotinni línu = `laust` (t.d. mót sem fellur af mótaskrá). Með `heiti` sýnir reiturinn nafn móts (og `dags` smátt fyrir ofan) í stað stórrar dagsetningar. `logo` (`myndir/...`, t.d. merki styrktaraðila eða gyllta Keilismerkið) kemur í stað fánans; `logoAlt` lýsir merkinu, annars er það skraut. Góð tilbreyting frá `flogg` í haus síðu |
| `hopur` | `tala`, `fyrra`, `fyrraAr`, `eining`, `texti`, `titill`, `lysing` (skjálesari), `dalkar` (sjálfgefið 13), `skyringFast` (`""` felur þá skýringu), `skyringMunur` | Hópur (`src/components/Hopur.astro`): fjöldi fólks sem golfkúlur, ein á mann, með stórri tölu. Kúlur sem bættust við frá fyrra ári eru gylltar og birtast síðastar; ef fækkaði eru þær sem vantar daufar útlínur. Fyrir allt að 600 manns |
| `arshjol` | `titill`, `ar`, `midjutexti`, `atridi: [{ dags, heiti, texti?, fra: "2026-05-14", til?, midja? }]` | Árshjól (`src/components/Arshjol.astro`): árið sem hringur með mánuðunum. Stakir viðburðir eru tölusettir gylltir punktar á sínum stað (`midja` færir punkt fyrir margra daga viðburð), viðburðir með `til` eru litaðir bogar innan í hringnum. Listi undir hjólinu segir það sama í texta (skjálesarar lesa hann). Punktar sem lenda of nálægt fara á innri braut |
| `sveitir` | `samantekt: false` (valkvætt), `snid: "thett"` (valkvætt: minni hringir, þrír dálkar á tölvuskjá), `atridi: [{ keppni, flokkur?, stadur?, dags?, texti?, sveitir: [{ heiti, saeti?, af?, merki?, texti?, leikmenn? }] }]` | Sveitir (`src/components/Sveitir.astro`): sveitakeppnir sem spjöld, eitt á keppni (tveir dálkar á tölvuskjá). Hver sveit fær hring með sætinu: gull, silfur og brons fyrir 1.–3. sæti, hvítur hringur fyrir önnur sæti og auður hringur ef `saeti` vantar. `af` bætir „af 10“ við sætið; `merki` kemur í stað sætistextans (t.d. flokkur Íslandsmeistara). Keppnir með sama `flokkur` fá sameiginlega fyrirsögn. Efst er samantekt verðlauna (telur upp), nema `samantekt: false` |
| `profill` | `nafn`, `notandi`, `titill`, `reitirTitill`, `tolur: [{ tala, texti }]` (þrjár), `atridi: [{ heiti, gildi, merki? }]` (sex) | Prófíll (`src/components/Profill.astro`): samfélagsmiðlaprófíll í síma – nafn, þrjár tölur sem telja upp og reitir með vinsælasta efninu (`gildi` = áhorf, `merki` t.d. „Reel“). Reitirnir eru listi sem skjálesarar lesa; síminn er skraut og hallar örlítið frá 600px |
| `rastimaskra` | `radir: [{ heiti: "mán", gildi: [3.4, null, …] }]`, `fra` (fyrsta klukkustund, sjálfgefið 6), `tala`, `texti`, `titill`, `lysing` (skjálesari) | Rástímaskrá (`src/components/Rastimaskra.astro`): vikudagar í röðum og klukkustundir í dálkum. Hver reitur er ráshópur með fjórum golfkúlum; fylltar kúlur = kylfingar í bókuðum ráshópi að jafnaði (gildi 0–4, námundað), útlínur = laus pláss, `null` = enginn reitur (of fáir bókaðir). Kúlurnar birtast dálk fyrir dálk. Allar raðir jafnlangar |
| `hluti` | `snid` (hetja, dokkt, kort, fotur), `yfirmerking`, `afast`, `blokkir`, `vinstri`, `haegri`, `eftir`, `jafnt`, `midja`, `botn`, `kort` | Band í fullri breidd: blokkir, svo tveir dálkar (hlið við hlið frá 900px, hvor undir öðrum á síma), svo `eftir`. `kort: true` setur hægri dálk í spjald. `botn: true` lætur síðustu blokk hvors dálks (t.d. mynd) enda í sömu hæð á tölvuskjá |

Blokkir inni í `hluti` fara í gegnum sömu efnisathugun og aðrar blokkir.

`skref` má vera án `dags` (þá bara tala og texti, einn dálkur í síma og jafnmargir dálkar og skrefin á tölvuskjá).
Í töflu (`tafla`) má merkja áherslugildi með `**…**` í reit, t.d. `"**4,7**"` – það birtist feitletrað og grænt (t.d. hæsta gildi raðar).
Töflur mega hafa 3–6 dálka.

## Fólkið 2026 (`src/efni/folkid-2026.js`)

Síðan „Fólkið“ í Skýrslu stjórnar er heilsíða í sérskrá (`folkid2026` í `efni-2025.js`; slóðin er óbreytt). Hún notar þrjár almennar einingar:

| Gerð | Svið | Hvað |
|---|---|---|
| `stigatafla` | `titill` (birtist undir töflunni), `atridi: [{ heiti, tala, breyting? }]`, `yfirskrift` (skilti efst, sjálfgefið „Keilir“), `dalkar` (þrjár dálkafyrirsagnir), `athugasemd` | Stigatafla (`src/components/Stigatafla.astro`): lykiltölur eins og gamaldags stigatafla á golfmóti. Heiti stafað í hvítum reitum (mest 10 stafir í hverjum hluta; `|` skiptir löngu heiti í tvær línur í síma, t.d. `"Vallar|starfsmenn"`), tölur telja upp og `breyting` er rauð eins og skor undir pari. Hönnuð fyrir dökkt band (`hetja`). Venjuleg tafla fyrir skjálesara |
| `staflar` | `flokkar` (t.d. tveir vellir), `atridi: [{ heiti, gildi: [..], breyting? }]`, `titill`, `athugasemd` | Staflar (`src/components/Staflar.astro`): staflaðar láréttar súlur, ein röð á flokk, með samtölu (telur upp) og breytingu (`+…` gyllt). Fyrri flokkur svartur, seinni gylltur |
| `folk` með `snid: "spjold"` | `atridi: [{ nafn, hlutverk, merki?, mynd?, texti? }]` | Fólk sem nafnspjöld með mynd (`mynd`, t.d. `myndir/folk-2026/...`, ferningur) eða upphafsstöfum í hring; `merki` (t.d. „Nýr“) birtist sem lítill miði; `texti` er smærri lína undir hlutverki (t.d. menntun). Notið í fullri breidd (`blokkir`/`eftir`), ekki í hálfum dálki |
| `motaskrar` | `dalkar: ["Mótaskrá 2026", "Drög 2027"]`, `atridi: [{ manudur, fyrra: [{ heiti, dags?, fellur?, logo?, logoAlt? }], seinna: [{ heiti, dags?, logo?, logoAlt? }] }]`, `titill?`, `athugasemd?` | Tvær mótaskrár bornar saman eftir mánuðum (`src/components/Motaskrar.astro`), t.d. í haus mótahaldssíðu. Fjöldi móta í dálkfyrirsögn er talinn sjálfkrafa; `fellur: true` = yfirstrikað og merkt „fellur niður“. `logo` (`myndir/...`, t.d. merki styrktaraðila) birtist við mótið, annars lítill fáni á flöt; `logoAlt` lýsir merkinu, annars er það skraut |
| `undirsidur` | `atridi: [{ heiti, slug, texti? }]` | Spjöld sem vísa á undirsíður kafla; `texti` er ein stutt lína um hvað er á síðunni |

## Veitingasalan 2026 (`src/efni/veitingasala-2026.js`)

Síðan „Veitingasala“ í Skýrslu stjórnar er heilsíða sem fylgir skjalinu „Veitingasalan 2026“ band fyrir band, í sérskrá
(`veitingasala2026` í `efni-2025.js`, í stað fyrri síðu; slóðin er óbreytt). Myndirnar eru í `src/assets/myndir/veitingasala-2026/`.
Síðan notar líka þrjár almennar blokkir sem má nota annars staðar:

- `myndir` með `snid: "safn"`: myndasafn, fyrsta myndin stór (2×2) og hinar litlar (fjórar fylla röðina á tölvuskjá). `atridi: [{ src, alt, texti?, stada? }]`; `texti` birtist ofan á myndinni.
- `mynd` með `snid: "auglysing"`: öll myndin sést (ekki skorin), með skugga. `farsimi` (valkvætt) = önnur útgáfa myndarinnar, t.d. upprétt, sem sést á skjám undir 700px.
- `hnappur`: `{ texti, href }` – tengill sem hnappur (t.d. `mailto:` til að bóka sæti). Ljósgylltur í dökku bandi.

Veitingagröfin eru í `src/components/Veitingagraf.astro`:

| Gerð | Svið | Hvað |
|---|---|---|
| `kvittun` | `titill`, `lysing` (fyrir skjálesara), `undirtitill`, `atridi: [{ heiti, gildi }]`, `vinsaelast: [{ heiti, gildi }]`, `athugasemd`, `kvedja` | Kassakvittun með rifnum brúnum og strikamerki; `|` í texta = ný lína |
| `topplisti` | `titill`, `atridi: [{ heiti, gildi, birta? }]`, `athugasemd`, `snid: "hlutfall"` | Raðaðar láréttar súlur í spjaldi (efsta súlan gyllt); `hlutfall` = án sætisnúmera og spjalds, `birta` = texti sem sýndur er í stað gildis (t.d. „22%“), `fra` = gildið sem súlurnar byrja við (sjálfgefið 0; t.d. `"230"` svo munur á hringtímum sjáist – segið frá því í `athugasemd`) |

## Leikhraði 2026 (`src/efni/leikhradi-2026.js`)

Síðan „Leikhraði“ í Skýrslu stjórnar (slóðin `/tagmarshal/` er óbreytt) er heilsíða í sérskrá (`leikhradi2026` í
`efni-2025.js`, í stað fyrri TagMarshal-síðu). Tölurnar koma úr TagMarshal (dagleg meðaltöl, eftir rástíma og holum) tengdum
við rástímabókanir úr Golfbox. Mótsdagar eru dagar með skráðu móti eða átta eða fleiri samfelldum lokuðum rástímum milli
06:30 og 14:45 (mót bókuð sem lokun); dagar með styttri lokunum eru „dagar með gestahópum“ og viðhaldslokanir
mán/mið/fös 06:30–07:33 eru ekki taldar. Aðrir dagar með a.m.k. 10 bókuðum ráshópum eru venjulegir dagar.
Síðan er skrifuð fyrir almenning: orðið „lokun“ er ekki notað. Meðaltöl eru vegin með ráshópum, eins og TagMarshal
reiknar (venjulegir dagar 4:16, dagar með gestahópum 4:21, mótsdagar 4:40, allt saman 4:23); rástíma- og vikudagatölurnar
voru sóttar dag fyrir dag úr TagMarshal og eru vistaðar í `gogn/leikhradi-dagtegund-2026.json` (ekki í git).
Í vikudagagrafinu eru gildi aðeins sýnd þar sem flokkurinn átti a.m.k. þrjá daga.

**Tímasúlur** (`timasulur`, `src/components/Timasulur.astro`): tveir eða þrír flokkar bornir saman í hverri röð, t.d.
venjulegir dagar (gyllt), dagar með gestahópum (grátt) og mótsdagar (dökkt) eftir rástíma eða vikudegi.

```js
{ t: "timasulur", titill: "Meðalhringur eftir vikudögum 2026", flokkar: ["Venjulegir dagar", "Með gestahópum", "Mótsdagar"],
  fra: "3:50", athugasemd: "Súlurnar byrja við 3:50.", atridi: [{ heiti: "Þriðjudagur", gildi: ["4:13", null, "4:35"] }, …] }
```

Gildi eru tímar „k:mm“ (eða `null` ef gögn vantar), eitt á flokk; `fra` er tíminn sem súlurnar byrja við. Tímarnir telja
upp sem klukkustundir og mínútur. Efnisathugunin stöðvar build ef gildi er ekki á forminu „k:mm“ eða fjöldi gilda passar ekki.

**Handlóð** (`handlod`, `src/components/Handlod.astro`): tvö gildi í hverri röð, t.d. 2025 (hringur) og 2026 (fylltur
punktur), á sameiginlegum ási með línu á milli, svo breytingin sést í hverri röð.

```js
{ t: "handlod", titill: "Meðalhringur eftir rástíma", flokkar: ["2025", "2026"], fra: "4:00", til: "4:40",
  athugasemd: "…", atridi: [{ heiti: "kl. 7–8", gildi: ["4:31", "4:13"] }, …] }
```

Nákvæmlega tveir flokkar og tvö gildi „k:mm“ í hverri röð; `fra`/`til` ráða ásnum (sjálfgefið lægsta og hæsta gildi).

**Viðurkenning** (`vidurkenning`, `src/components/Vidurkenning.astro`): skjöldur fyrir viðurkenningu sem klúbburinn
hlaut, teiknaður í SVG í litum vefsins (ekki merki annarra): dökkur skjöldur með golfflaggi, gylltur borði og stjörnur.

```js
{ t: "vidurkenning", efst: "TagMarshal", bordi: "Gull 2026–27", nedst: "Leikhraði", stjornur: 5,
  lysing: "Skjöldur: gullviðurkenning TagMarshal 2026–27 …", texti: "Keilir í gullflokki TagMarshal 2026" }
```

`bordi` (texti á borðanum) og `lysing` (fyrir skjálesara) eru skyldusvið; `stjornur` 0–5 (sjálfgefið 5).
Notað sem lokapunktur Leikhraðasíðunnar.

**Skipting í %**: `skipting` með `eining: "%"` bætir „%“ aftan við tölurnar (í stikunni og línunni undir).

## Leiknir hringir 2026 (`src/efni/hringir-2026.js`)

Síðan „Leiknir hringir“ í Skýrslu stjórnar er heilsíða úr greiningunni „Keilir í tölum“ (rástímaskrá og Mótaskrá GolfBox
2024–2026, uppfærð 13. október 2026), í sérskrá (`hringir2026` í `efni-2025.js`, í stað fyrri síðu; slóðin er óbreytt).
Haus og ráshópakaflinn nota blokkina `rastimaskra` (sjá töfluna að ofan). Vellirnir eru alltaf taldir hvor í sínu lagi
og samanburður milli ára miðast við 18. maí – 4. október, tímabilið sem vellirnir voru opnir öll þrjú árin.

## Viðhorfskönnun 2026 (`src/efni/vidhorfskonnun-2026.js`)

Síðan „Viðhorfskönnun“ í Skýrslu stjórnar (slóðin `/vidhorfskannanir/` er óbreytt) er heilsíða í sérskrá
(`vidhorfskonnun2026` í `efni-2025.js`, í stað fyrri síðu), byggð á skjalinu „Viðhorfskönnun Keilis 2026 – frétt fyrir
ársskýrslu“. Hún notar fjármála- og veitingagröfin og sömu myndir og fjármálakaflinn. Neðst er `kynning`-blokk sem opnar
alla könnunina (glærurnar frá aðalfundi) sem glærusýningu í nýjum flipa: `/kynningar/vidhorfskonnun-2026/`.

**Glærusýning** (`kynning`-blokk): `titill`, `src` (slóð í `public/`, t.d. `/kynningar/heiti/`), `mynd` (forsíða, í
`src/assets/myndir/`), `alt`, `fjoldi` (fjöldi glæra). Sýningin sjálf er ein sjálfstæð HTML-síða í `public/kynningar/<heiti>/`,
búin til úr glærum sem sóttar eru úr Claude Slides (`project/deck.json`, `project/slides/*.html` og myndirnar í `blob/`):

```sh
node scripts/glaerusyning.mjs <glærumappa> public/kynningar/<heiti> --til=/<slóð síðunnar>/
```

Hún sýnir eina glæru í einu, kvarðaða að glugganum; flett er með örvum, bilslá, strokum eða hnöppum, `#3` vísar á glæru 3.
Letrið (Newsreader og Nunito Sans, OFL) er hýst í `letur/` í sömu möppu. Ef glærurnar breytast: sækja þær aftur og keyra skriftuna.

## 65+ starfið 2026 (`src/efni/eldri-2026.js`)

Síðan „65+ starfið“ í Félagsstarfi (slóðin `/eldri/` er óbreytt) er heilsíða í sérskrá (`eldri2026` í
`efni-2025.js`, í stað fyrri síðu), byggð á greinargerðinni „GK Kylfingar 65 plús – Mótaröð 2026“. Hún notar
fjármála- og veitingagröfin og sömu myndir og fjármálakaflinn.

## Kvennastarfið 2026 (`src/efni/kvennastarf-2026.js`)

Síðan „Kvennastarfið“ í Félagsstarfi (slóðin `/kvennastarf/` er óbreytt) er heilsíða í sérskrá (`kvennastarf2026` í
`efni-2025.js`), byggð á fréttunum „Haustferð Keiliskvenna“ og „Stuð á uppskeruhófi Kvennamótaraðarinnar“ á keilir.is.
Myndirnar eru úr sömu fréttum, í `src/assets/myndir/kvennastarf-2026/`.

## Mótahald og skemmtanir 2026 (`src/efni/motahald-2026.js`)

Síðan „Mótahald og skemmtanir“ í Félagsstarfi (slóðin `/motahald/` er óbreytt) er heilsíða í sérskrá (`motahald2026` í
`efni-2025.js`), byggð á skjalinu „Mótamál 2026 og mótaskrá 2027“ og tölum úr mótakerfi Keilis. Hún notar myndir úr
fjármála- og íþróttakaflanum.

## Ávarp formanns 2026 (`src/efni/avarp-2026.js`)

Síðan „Ávarp formanns“ í Skýrslu stjórnar (slóðin `/avarp/` er óbreytt) er heilsíða í sérskrá (`avarp2026` í
`efni-2025.js`, í stað fyrri langlestrarsíðu), byggð á skjalinu „Ávarp formanns 2026“ (Guðmundur Örn Óskarsson).
Kaflinn „Athugasemdir (eyða fyrir birtingu)“ í skjalinu er ekki birtur. Gröf og myndir eru úr íþrótta- og fjármálaköflunum.

## Skýrsla vallarstjóra 2026 (`src/efni/vallarstjori-2026.js`)

Síðan „Skýrsla vallarstjóra“ í Skýrslu stjórnar (slóðin `/vallarstjori/` er óbreytt) er heilsíða í sérskrá
(`vallarstjori2026` í `efni-2025.js`, í stað fyrri langlestrarsíðu), byggð á skjalinu „Ársskýrsla vallastjóra 2026“
(Haukur Jónsson). Myndirnar níu úr skjalinu eru í `src/assets/myndir/vallarstjori-2026/`. Hausinn notar nýja einingu:

| Gerð | Svið | Hvað |
|---|---|---|
| `timabil` | `atridi: [{ heiti, fra: "ÁÁÁÁ-MM-DD", til: "ÁÁÁÁ-MM-DD", aherslu? }]`, `titill`, `fraManudur` (sjálfgefið 5), `tilManudur` (sjálfgefið 11), `athugasemd` | Tímabil (`src/components/Timabil.astro`): opnunartími vallar borinn saman milli ára. Hvert ár er súla á sameiginlegum mánaðaás frá opnun til lokunar, með fjölda daga (reiknaður, telur upp) og dagsetningum undir. `aherslu` = gyllt súla. Virkar bæði í ljósu og dökku bandi |

## Töflur á farsíma

Fyrsti dálkur (heiti) er fastur, dálkar til hægri skrunast. Dofnun til hægri og „Strjúktu til hliðar →“ sýna að meira er til hliðar; vísbendingin hverfur eftir fyrsta skrun.

## Síða fannst ekki (404)

`src/pages/404.astro` verður `dist/404.html`, sem Netlify birtir sjálfkrafa (með stöðukóða 404) fyrir allar óþekktar slóðir,
t.d. gamla tengla á síður sem er sleppt í production. Í hönnun skýrslunnar: haus, stór fyrirsögn, hnappur á forsíðu og
efnisyfirlit úr `kaflar`. Fær `noindex`, enga canonical-slóð og er ekki í sitemap. Allar slóðir í henni eru frá rót (`/…`)
svo hún virkar á hvaða dýpt sem er. Staðbundið: `npm run build && npm run preview` og opna t.d. `/ekki-til/` (með skástriki).

## Staða 2026 í veftrénu (`efnisar`)

`/innra/veftre/` sýnir þrjár stöður: **efni 2026 komið** (gyllt), **efni enn frá 2025** (grátt – þarf að uppfæra)
og **vantar efni** (hringur), ásamt framvindustiku og fjölda. Síða telst uppfærð þegar hún hefur `efnisar: "2026"`
(forsíðan: `forsida.efnisar`); annars gildir `ar` efnisskrárinnar. Árið sem stefnt er að er `MARKAR` í
`src/pages/innra/[sida].astro`. Þegar efni síðu er uppfært fyrir 2026: bæta `efnisar: "2026"` við síðuna.

## Síður án efnis (`stada: "vantar"`)

Síða með `stada: "vantar"` eða engar blokkir:

- **dev og prufu-deploy** (`SYNA_VANTAR=true`): birtist með rendóttum „Efni vantar“ reit, og `/innra/veftre/` sýnir stöðu allra síðna. Síðurnar fá `noindex`.
- **production** (`SYNA_VANTAR=false`, sett í `netlify.toml`): sleppt úr buildi, ásamt tenglum á hana. Kafli sem hefur engar síður hverfur úr valmynd.

## Uppbygging

```
src/
  efni/            efnisskrá ársins
  lib/skyrsla.js   breytir efnisskrá í kafla, slóðir, fyrri/næsta
  components/      Haus, Fotur, Blokk (allar blokkagerðir), Mynd, Texti
  layouts/         Grunnur (<head>, letur)
  pages/           index.astro (forsíða), [slug].astro (undirsíður), innra/[sida].astro (veftré)
  styles/global.css  mobile first; @media (min-width: 900px) = hönnun í 1440px
public/fonts/      Inter og Newsreader, sjálfhýst WOFF2 (sjá „Letur og afköst“), OFL-leyfi
public/skjol/      PDF-skjöl (kynning stjórnar, ársreikningur, könnun), birt á /skjol/<heiti> (sjá „PDF-skjöl“)
scripts/letur.mjs  býr letrið til úr Google Fonts-skránum (npm i -D subset-font er þegar uppsett)
```

## Netlify

`netlify.toml` er tilbúið (build `npm run build`, publish `dist`, Node 24). Til að setja í loftið:

1. Ýta geymslunni á GitHub og tengja hana við nýja síðu í Netlify („Import from Git“). Hver push á `main` fer þá sjálfkrafa í loftið; aðrar greinar fá forskoðunarslóð.
2. Í Netlify: *Domain management → Add a domain* → `2026.keilir.is`.
3. Í DNS fyrir keilir.is: CNAME-færsla `2026` → `<síðuheiti>.netlify.app`. Netlify sér um HTTPS-skírteini.

### Lykilorðsvörn (`netlify/edge-functions/dyravordur.js`)

Edge-fall sem læsir öllum vefnum á bak við einfalda innskráningarsíðu. **Lykilorðið er aldrei í kóðanum**
(geymslan er opinber); það er umhverfisbreytan `VEF_LYKILORD` í Netlify
(*Site configuration → Environment variables*). Eftir að breytunni er bætt við, henni breytt eða eytt þarf að
byggja vefinn aftur (*Deploys → Trigger deploy*).

- Breytan ekki til eða tóm → vörnin er slökkt og vefurinn opinn öllum.
- Fastinn `VORN_VIRK` efst í skránni slekkur líka á vörninni (`false`) án þess að snerta Netlify-stillingar. Vefurinn var opnaður þannig 7. desember 2026.
- Rétt lykilorð gefur vafraköku sem gildir í 30 daga. Kakan er undirrituð með lykilorðinu, svo nýtt lykilorð skráir alla út.
- Á meðan vörnin er á sjá leitarvélar og deilingarforskoðanir (Facebook o.fl.) aðeins innskráningarsíðuna.
- Lighthouse í deployi prófar byggðu skrárnar beint og fer ekki í gegnum vörnina.

## Opið

- Myndbönd (.mov) vísa enn á `2025.keilir.is/wp-content/uploads/…`; þarf að sækja, umbreyta .mov → .mp4 og hýsa sjálf.
- Gröfin í „Leiknir hringir“ eru PNG af gamla vefnum; verða gagnvirk gröf þegar hrágögn fást.
- Efni 2026 kemur úr Word-skjali ársskýrslunnar.

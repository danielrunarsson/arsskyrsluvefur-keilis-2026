// Efnisathugun: keyrð við hvert build (og með `npm run athuga`).
// Villur stöðva build með skýrum lista; viðvaranir birtast en build heldur áfram.
import { existsSync } from 'node:fs';
import path from 'node:path';
import { skjalSkra } from './skjol.js';

const LIKLEG = (o) => (o && typeof o === 'object' ? o : {});

// Leyfð svið hverrar blokkargerðar. `*` = skylda.
const BLOKKIR = {
  inngangur: ['*texti'],
  p: ['*texti'],
  h2: ['*texti'],
  h3: ['*texti'],
  listi: ['*atridi'],
  tolur: ['*atridi', 'snid'],
  tilvitnun: ['*texti'],
  mynd: ['*src', 'alt', 'texti', 'breidd', 'stada', 'snid', 'farsimi'],
  hnappur: ['*texti', '*href'],
  myndir: ['*atridi', 'snid'],
  myndband: ['*src', 'texti', 'lodrett', 'poster'],
  tafla: ['*dalkar', '*radir', 'titill', 'snid'],
  sulur: ['*titill', '*atridi', 'eining', 'hlutfallAf', 'ar', 'fyrraAr'],
  pdf: ['*titill', '*src', 'staerd'],
  kynning: ['*titill', '*src', '*mynd', 'alt', 'fjoldi'],
  folk: ['*titill', '*atridi', 'snid'],
  nofn: ['*titill', '*atridi'],
  nefndir: ['*atridi'],
  grof: ['*atridi'],
  undirsidur: ['*atridi'],
  tenglar: ['*atridi'],
  undirskrift: ['*nafn', 'titill', 'mynd', 'alt'],
  // Fjármálagröf (src/components/Fjarmalagraf.astro). deila: t.d. 1000000 ef gildi eru í krónum en birt í m.kr.
  flogg: ['*titill', '*atridi', 'eining', 'deila', 'aukastafir'],
  skorkort: ['*titill', '*atridi', 'lidur', 'ar', 'fyrraAr', 'samtals', 'eining', 'deila'],
  foss: ['*titill', '*atridi', 'eining', 'deila'],
  skipting: ['titill', '*atridi', 'eining', 'deila', 'litir', 'merkiFra', 'aukastafir', 'lina'],
  arasulur: ['*titill', '*atridi', 'eining', 'deila', 'skyring', 'aukastafir', 'allarTolur'],
  linurit: ['*titill', '*ar', '*radir', 'eining', 'aukastafir', 'skref', 'athugasemd'],
  tolukort: ['*atridi'],
  skyring: ['*atridi'],
  skref: ['*atridi'],
  // Veitingagröf (src/components/Veitingagraf.astro).
  kvittun: ['*titill', '*atridi', '*lysing', 'undirtitill', 'vinsaelast', 'athugasemd', 'kvedja'],
  topplisti: ['*atridi', 'titill', 'snid', 'athugasemd', 'fra'],
  // Tímasúlur (src/components/Timasulur.astro): tveir flokkar bornir saman í hverri röð, tímar „k:mm“.
  timasulur: ['*flokkar', '*atridi', 'titill', 'fra', 'athugasemd'],
  // Stigatafla (src/components/Stigatafla.astro): lykiltölur eins og stigatafla á golfmóti.
  stigatafla: ['*titill', '*atridi', 'yfirskrift', 'dalkar', 'athugasemd'],
  // Staflar (src/components/Staflar.astro): staflaðar láréttar súlur, t.d. félagar eftir aldri og völlum.
  staflar: ['*flokkar', '*atridi', 'titill', 'athugasemd'],
  // Tímabil (src/components/Timabil.astro): opnunartími vallar borinn saman milli ára á mánaðaás.
  timabil: ['*atridi', 'titill', 'fraManudur', 'tilManudur', 'athugasemd'],
  motaskrar: ['*atridi', 'dalkar', 'titill', 'athugasemd'],
  handlod: ['*flokkar', '*atridi', 'titill', 'fra', 'til', 'athugasemd'],
  vidurkenning: ['*bordi', '*lysing', 'efst', 'nedst', 'stjornur', 'texti'],
  // Mótadagatal (src/components/Motadagatal.astro).
  motadagatal: ['*atridi', 'titill', 'samantekt'],
  // Hópur (src/components/Hopur.astro): fólk sem golfkúlur, ein á mann.
  // Árshjól (src/components/Arshjol.astro): árið sem hringur, viðburðir sem punktar og tímabil sem bogar.
  arshjol: ['*atridi', 'titill', 'ar', 'midjutexti'],
  hopur: ['*tala', 'fyrra', 'fyrraAr', 'titill', 'texti', 'eining', 'lysing', 'dalkar', 'synaTala', 'skyringFast', 'skyringMunur'],
  // Sveitir (src/components/Sveitir.astro): sveitakeppnir sem spjöld með sæti og leikmönnum.
  sveitir: ['*atridi', 'samantekt', 'snid'],
  // Prófíll (src/components/Profill.astro): samfélagsmiðlaprófíll í síma með tölum og vinsælasta efninu.
  profill: ['*nafn', '*tolur', '*atridi', 'notandi', 'titill', 'reitirTitill'],
  // Rástímaskrá (src/components/Rastimaskra.astro): vikudagar × klukkustundir, kylfingar í ráshópi (0–4).
  rastimaskra: ['*radir', 'fra', 'tala', 'texti', 'titill', 'lysing'],
  // Band á heilsíðu (snid: "heilsida" á síðu): blokkir, tveir dálkar (vinstri | haegri) og eftir.
  hluti: ['snid', 'yfirmerking', 'afast', 'blokkir', 'vinstri', 'haegri', 'eftir', 'jafnt', 'midja', 'botn', 'kort'],
};
// Leyfð svið hverrar súlu í `sulur`. fyrra/fyrraPct = valkvæður samanburður við fyrra ár; hlutfall = texti í stað reiknaðs hlutfalls.
const SULA = ['heiti', 'gildi', 'pct', 'hlutfall', 'aherslu', 'daufur', 'fyrra', 'fyrraPct'];
const ER_TALA = (g) => (typeof g === 'number' ? Number.isFinite(g) : /^[−-]?\d{1,3}(\.\d{3})*(,\d+)?$|^[−-]?\d+(,\d+)?$/.test(String(g).trim()));
const SIDA = ['*slug', '*kafli', '*heiti', 'fyrirsogn', 'fyrirsognSkaletrun', 'kicker', 'portrett', 'portrettAlt',
  'hofundur', 'lestur', 'heimild', 'stada', 'snid', 'efnisar', '*blokkir'];

/** Levenshtein-fjarlægð – til að stinga upp á réttu nafni við innsláttarvillu. */
function fjarlaegd(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
const uppastunga = (ord, valkostir) => {
  const best = valkostir.map((v) => [v, fjarlaegd(ord, v)]).sort((x, y) => x[1] - y[1])[0];
  return best && best[1] <= 2 ? ` – áttirðu við „${best[0]}“?` : '';
};

export function athugaEfni(efni, { rot = process.cwd() } = {}) {
  const villur = [];
  const vidvaranir = [];
  const v = (stadur, s) => villur.push(`${stadur}: ${s}`);
  const w = (stadur, s) => vidvaranir.push(`${stadur}: ${s}`);

  const myndTil = (src) => !src.startsWith('myndir/') || existsSync(path.join(rot, 'src/assets', src));
  const athugaMynd = (stadur, src) => {
    if (typeof src !== 'string' || !src) return v(stadur, 'myndaslóð vantar');
    if (/^https?:\/\//.test(src)) return w(stadur, `ytri mynd (${src}) – betra að hýsa sjálf í src/assets/myndir/`);
    if (!myndTil(src)) v(stadur, `mynd fannst ekki: src/assets/${src}`);
  };
  // PDF: staðbundin slóð (/skjol/…) verður að vera til í public/; ytri slóð er viðvörun.
  const athugaSkjal = (stadur, src) => {
    if (typeof src !== 'string' || !src) return;
    if (!/\.pdf($|[?#])/i.test(src)) w(stadur, `slóðin endar ekki á .pdf: ${src}`);
    if (/^https?:\/\//.test(src)) return w(stadur, `ytra skjal (${src}) – betra að hýsa sjálf í public/skjol/`);
    const skra = skjalSkra(src, rot);
    if (!skra) return v(stadur, `skjalaslóð á að byrja á / (t.d. /skjol/skjal.pdf) eða https://: ${src}`);
    if (!existsSync(skra)) v(stadur, `skjal fannst ekki: public${src.split(/[?#]/)[0]}`);
  };
  const athugaTexta = (stadur, t) => {
    if (typeof t === 'string' && (t.split('**').length - 1) % 2 === 1)
      w(stadur, `ójafnt **feitletrunar**-merki í „${t.slice(0, 50)}…“`);
  };
  const ohnapp = (stadur, hlutur, leyfd) => {
    const nofn = leyfd.map((s) => s.replace('*', ''));
    for (const k of Object.keys(LIKLEG(hlutur))) {
      if (k === 't') continue;
      if (!nofn.includes(k)) w(stadur, `óþekkt svið „${k}“${uppastunga(k, nofn)}`);
    }
    for (const s of leyfd.filter((s) => s.startsWith('*'))) {
      const k = s.slice(1);
      const g = hlutur?.[k];
      if (g === undefined || g === null || g === '' || (Array.isArray(g) && g.length === 0 && k !== 'blokkir'))
        v(stadur, `„${k}“ vantar`);
    }
  };

  // ── Efnisskráin í heild
  for (const k of ['ar', 'heiti', 'kaflar', 'forsida', 'sidur']) if (!efni?.[k]) v('efnisskrá', `„${k}“ vantar`);
  if (villur.length) return { villur, vidvaranir };
  if (efni.kynningPdf) athugaSkjal('kynningPdf', efni.kynningPdf);

  const kaflaIds = new Set();
  efni.kaflar.forEach((k, i) => {
    if (!k.id || !k.heiti) v(`kaflar[${i}]`, 'id og heiti verða að vera til');
    if (kaflaIds.has(k.id)) v(`kaflar[${i}]`, `tvítekið id „${k.id}“`);
    kaflaIds.add(k.id);
  });

  const slugs = new Map();
  efni.sidur.forEach((s, i) => {
    const st = `síða „${s?.slug ?? i}“`;
    if (s?.slug && !/^[a-z0-9-]+$/.test(s.slug)) v(st, 'slug má aðeins innihalda a–z, 0–9 og bandstrik');
    if (s?.slug && slugs.has(s.slug)) v(st, 'tvítekið slug');
    if (s?.slug === 'innra' || s?.slug === 'deiling') v(st, `slug „${s.slug}“ er frátekið`);
    slugs.set(s?.slug, s);
  });
  const til = (slug) => slugs.has(slug);

  // ── Forsíða
  const fs = efni.forsida;
  for (const k of ['fyrirsogn', 'inngangur']) if (!fs[k]) v('forsíða', `„${k}“ vantar`);
  // „|“ = línuskil í forsíðufyrirsögn (src/lib/fyrirsogn.js); tvöföld „||“ gefa tóma línu sem er sleppt.
  for (const k of ['fyrirsogn', 'fyrirsognSkaletrun']) {
    if (fs[k] !== undefined && typeof fs[k] !== 'string') v(`forsíða.${k}`, 'á að vera texti');
    else if (/\|\s*\|/.test(fs[k] ?? '')) w(`forsíða.${k}`, `tvöföld línuskil („||“) í „${fs[k]}“`);
  }
  if (fs.mynd) athugaMynd('forsíða.mynd', fs.mynd);
  (fs.lykiltolur ?? []).forEach((l, i) => { if (!l.tala || !l.texti) v(`forsíða.lykiltolur[${i}]`, 'tala og texti verða að vera til'); });
  (fs.greinar ?? []).forEach((g, i) => {
    const st = `forsíða.greinar[${i}]`;
    if (!g.titill) v(st, '„titill“ vantar');
    if (g.mynd) athugaMynd(st, g.mynd);
    if (g.slug && !til(g.slug)) v(st, `vísar á síðu sem er ekki til: „${g.slug}“${uppastunga(g.slug, [...slugs.keys()])}`);
  });

  // ── Tímalína á forsíðu
  (fs.timalina ?? []).forEach((a, i) => {
    const st = `forsíða.timalina[${i}]`;
    ohnapp(st, a, ['*dags', '*titill', 'texti', 'tala', 'taliTexti', 'mynd', 'alt', 'slug']);
    if (a.mynd) athugaMynd(st, a.mynd);
    if (a.mynd && !a.alt) w(st, 'mynd án lýsingar (alt)');
    if (a.tala && !a.taliTexti) w(st, 'tala án skýringar (taliTexti)');
    if (a.slug && !til(a.slug)) v(st, `vísar á síðu sem er ekki til: „${a.slug}“${uppastunga(a.slug, [...slugs.keys()])}`);
  });

  // ── Síður og blokkir
  for (const s of efni.sidur) {
    const st = `síða „${s.slug}“`;
    ohnapp(st, s, SIDA);
    for (const k of ['fyrirsogn', 'fyrirsognSkaletrun'])
      if (typeof s[k] === 'string' && s[k].includes('|')) w(st, `„|“ (línuskil) virkar aðeins í forsíðufyrirsögn og birtist hér óbreytt`);
    if (s.kafli && !kaflaIds.has(s.kafli)) v(st, `kafli „${s.kafli}“ er ekki til${uppastunga(s.kafli, [...kaflaIds])}`);
    if (s.portrett) athugaMynd(`${st}.portrett`, s.portrett);
    if (s.stada && s.stada !== 'vantar') v(st, `stada má aðeins vera „vantar“ (er „${s.stada}“)`);
    if (s.snid && !['langlestur', 'heilsida'].includes(s.snid)) v(st, `snid má aðeins vera „langlestur“ eða „heilsida“ (er „${s.snid}“)`);
    if (!Array.isArray(s.blokkir)) continue;

    // Blokkir inni í böndum (hluti) eru athugaðar eins og aðrar blokkir.
    const flata = (bl) => bl.flatMap((b) => (b?.t === 'hluti' ? [b, ...flata([...(b.blokkir ?? []), ...(b.vinstri ?? []), ...(b.haegri ?? []), ...(b.eftir ?? [])])] : [b]));
    flata(s.blokkir).forEach((b, i) => {
      const bs = `${st} › blokk ${i + 1}${b?.t ? ` (${b.t})` : ''}`;
      if (!b?.t) return v(bs, 'blokkargerð („t“) vantar');
      const leyfd = BLOKKIR[b.t];
      if (!leyfd) return v(bs, `óþekkt blokkargerð „${b.t}“${uppastunga(b.t, Object.keys(BLOKKIR))}`);
      ohnapp(bs, b, leyfd);
      athugaTexta(bs, b.texti);
      const atr = Array.isArray(b.atridi) ? b.atridi : [];

      switch (b.t) {
        case 'listi':
          atr.forEach((a, j) => (typeof a !== 'string' ? v(bs, `atriði ${j + 1} á að vera texti`) : athugaTexta(bs, a)));
          break;
        case 'tolur':
          atr.forEach((a, j) => { if (!a?.tala || !a?.texti) v(bs, `atriði ${j + 1}: tala og texti verða að vera til`); });
          break;
        case 'mynd':
          athugaMynd(bs, b.src);
          if (b.farsimi) athugaMynd(`${bs} › farsímaútgáfa`, b.farsimi);
          if (b.snid !== undefined && b.snid !== 'auglysing') w(bs, `óþekkt snið „${b.snid}“ – leyft er aðeins „auglysing“`);
          break;
        case 'myndir':
          atr.forEach((a, j) => athugaMynd(`${bs} › mynd ${j + 1}`, typeof a === 'string' ? a : a?.src));
          break;
        case 'grof':
          atr.forEach((a, j) => { if (!a?.heiti) v(bs, `graf ${j + 1}: heiti vantar`); athugaMynd(`${bs} › graf ${j + 1}`, a?.src); });
          break;
        case 'myndband':
          if (/\.mov($|\?)/i.test(b.src ?? '')) w(bs, `.mov spilast ekki í Chrome/Firefox – umbreyta í .mp4 (H.264): ${b.src}`);
          // Staðbundnar skrár (/myndbond/…) verða að vera til í public/.
          for (const s of [b.src, b.poster])
            if (typeof s === 'string' && s.startsWith('/') && !existsSync(path.join(rot, 'public', s)))
              v(bs, `skrá finnst ekki í public/: ${s}`);
          if (!b.poster) w(bs, 'myndband án poster – svartur kassi birtist þar til spilað er');
          break;
        case 'tafla': {
          const n = Array.isArray(b.dalkar) ? b.dalkar.length : 0;
          if (b.snid !== undefined && b.snid !== 'texti') w(bs, `óþekkt snið „${b.snid}“ – leyft er aðeins „texti“`);
          // Textatafla lagar sig að fjölda dálka; aðrar töflur eru hannaðar fyrir 3 eða 4.
          if (n && b.snid !== 'texti' && ![3, 4, 5, 6].includes(n)) w(bs, `tafla með ${n} dálkum – sniðmátið er hannað fyrir 3–6`);
          (b.radir ?? []).forEach((r, j) => {
            const c = Array.isArray(r) ? r : r?.c;
            if (!Array.isArray(c)) return v(bs, `röð ${j + 1}: á að vera fylki eða { c: [...] }`);
            if (c.length !== n) v(bs, `röð ${j + 1} („${c[0]}“) hefur ${c.length} dálka en taflan ${n}`);
          });
          break;
        }
        case 'sulur':
          atr.forEach((a, j) => {
            if (!a?.heiti || a?.gildi === undefined) v(bs, `súla ${j + 1}: heiti og gildi verða að vera til`);
            if (typeof a?.pct !== 'number' || a.pct < 0 || a.pct > 100) v(bs, `súla ${j + 1} („${a?.heiti}“): pct á að vera tala 0–100 (er ${a?.pct})`);
            ohnapp(`${bs} › súla ${j + 1}`, a, SULA);
            const s = `súla ${j + 1} („${a?.heiti}“)`;
            if (a?.fyrra !== undefined && !ER_TALA(a.fyrra)) v(bs, `${s}: fyrra á að vera tala, t.d. "202,4" (er ${a.fyrra})`);
            if (a?.fyrraPct !== undefined) {
              if (a?.fyrra === undefined) v(bs, `${s}: fyrraPct án fyrra – bættu við fyrra-gildinu`);
              if (typeof a.fyrraPct !== 'number' || a.fyrraPct < 0 || a.fyrraPct > 100) v(bs, `${s}: fyrraPct á að vera tala 0–100 (er ${a.fyrraPct})`);
            }
          });
          break;
        case 'flogg':
        case 'skorkort':
        case 'foss':
        case 'skipting':
        case 'arasulur':
          atr.forEach((a, j) => {
            if (!(a?.heiti ?? a?.ar)) v(bs, `atriði ${j + 1}: heiti (eða ar) vantar`);
            if (!ER_TALA(String(a?.gildi ?? '').replace(/^\+/, ''))) v(bs, `atriði ${j + 1}: gildi á að vera tala, t.d. "63,1" (er ${a?.gildi})`);
            if (b.t === 'skorkort' && !ER_TALA(a?.fyrra ?? '')) v(bs, `atriði ${j + 1}: fyrra á að vera tala (er ${a?.fyrra})`);
          });
          break;
        case 'linurit':
          if (!Array.isArray(b.ar) || !b.ar.length) v(bs, 'ar á að vera listi af árum, t.d. ["2025", "2026"]');
          (Array.isArray(b.radir) ? b.radir : []).forEach((r, j) => {
            if (!r?.heiti) v(bs, `lína ${j + 1}: heiti vantar`);
            if (!Array.isArray(r?.gildi) || r.gildi.length !== (b.ar?.length ?? 0)) v(bs, `lína ${j + 1}: gildi á að vera listi jafnlangur ar`);
            else r.gildi.forEach((g, k) => { if (!ER_TALA(String(g))) v(bs, `lína ${j + 1}, gildi ${k + 1}: á að vera tala (er ${g})`); });
          });
          if ((b.radir?.length ?? 0) > 4) v(bs, 'mest fjórar línur í einu línuriti');
          break;
        case 'arshjol':
          atr.forEach((a, j) => {
            if (!a?.heiti || !a?.dags) v(bs, `viðburður ${j + 1}: heiti og dags verða að vera til`);
            for (const s of ['fra', 'til', 'midja']) if (a?.[s] !== undefined && !/^2\d{3}-\d{2}-\d{2}$/.test(a[s])) v(bs, `viðburður ${j + 1}: ${s} á að vera dagsetning á forminu 2026-05-14 (er ${a[s]})`);
            if (!a?.fra) v(bs, `viðburður ${j + 1}: fra vantar (dagsetning, t.d. 2026-05-14)`);
          });
          break;
        case 'hopur': {
          const n = Number(String(b.tala ?? '').replace(/\./g, ''));
          if (!Number.isInteger(n) || n < 1 || n > 600) v(bs, `tala á að vera heil tala 1–600 (er ${b.tala})`);
          if (b.fyrra !== undefined && !Number.isInteger(Number(String(b.fyrra).replace(/\./g, '')))) v(bs, `fyrra á að vera heil tala (er ${b.fyrra})`);
          break;
        }
        case 'motadagatal':
          atr.forEach((a, j) => {
            if (!a?.heiti) {
              if (!/^\d{1,2}\. \S/.test(a?.dags ?? '')) v(bs, `dagur ${j + 1}: dags á að vera t.d. "11. júní" (er ${a?.dags}), eða notaðu heiti`);
              if (!a?.stadur) v(bs, `dagur ${j + 1}: stadur vantar`);
            }
            if (a?.stada !== undefined && !['haldid', 'fellt', 'auka', 'laust'].includes(a.stada)) v(bs, `reitur ${j + 1}: stada á að vera haldid, fellt, auka eða laust (er ${a.stada})`);
          });
          (b.samantekt ?? []).forEach((s, j) => { if (!s?.texti) v(bs, `samantekt ${j + 1}: texti vantar`); });
          break;
        case 'sveitir': {
          if (b.snid !== undefined && b.snid !== 'thett') v(bs, `snid á að vera "thett" (er ${b.snid})`);
          const KEPPNI = ['keppni', 'flokkur', 'stadur', 'dags', 'texti', 'sveitir'];
          const SVEIT = ['heiti', 'saeti', 'af', 'merki', 'texti', 'leikmenn'];
          atr.forEach((k, j) => {
            if (!k?.keppni) v(bs, `keppni ${j + 1}: keppni (heiti) vantar`);
            Object.keys(LIKLEG(k)).filter((s) => !KEPPNI.includes(s)).forEach((s) => v(bs, `keppni ${j + 1}: óþekkt svið „${s}“${uppastunga(s, KEPPNI)}`));
            if (!Array.isArray(k?.sveitir) || !k.sveitir.length) { v(bs, `keppni ${j + 1}: sveitir vantar (listi)`); return; }
            k.sveitir.forEach((s, i) => {
              if (!s?.heiti) v(bs, `keppni ${j + 1}, sveit ${i + 1}: heiti vantar`);
              if (s?.saeti !== undefined && !/^[0-9]{1,2}$/.test(String(s.saeti))) v(bs, `keppni ${j + 1}, sveit ${i + 1}: saeti á að vera heil tala (er ${s.saeti})`);
              Object.keys(LIKLEG(s)).filter((x) => !SVEIT.includes(x)).forEach((x) => v(bs, `keppni ${j + 1}, sveit ${i + 1}: óþekkt svið „${x}“${uppastunga(x, SVEIT)}`));
            });
          });
          break;
        }
        case 'rastimaskra': {
          const n = (b.radir ?? [])[0]?.gildi?.length;
          (b.radir ?? []).forEach((r, j) => {
            if (!r?.heiti) v(bs, `röð ${j + 1}: heiti (vikudagur) vantar`);
            if (!Array.isArray(r?.gildi)) return v(bs, `röð ${j + 1}: gildi á að vera listi af tölum 0–4 (eða null)`);
            if (r.gildi.length !== n) v(bs, `röð ${j + 1} („${r.heiti}“) hefur ${r.gildi.length} gildi en fyrsta röðin ${n}`);
            r.gildi.forEach((g, i) => { if (g !== null && !(typeof g === 'number' && g >= 0 && g <= 4)) v(bs, `röð ${j + 1}, gildi ${i + 1}: á að vera tala 0–4 eða null (er ${g})`); });
          });
          break;
        }
        case 'skref':
          atr.forEach((a, j) => { if (!a?.tala) v(bs, `skref ${j + 1}: tala verður að vera til`); });
          break;
        case 'hluti':
          if (![b.blokkir, b.vinstri, b.haegri, b.eftir].some(Array.isArray)) v(bs, 'hluti þarf blokkir, vinstri, haegri eða eftir (listi af blokkum)');
          if (b.snid !== undefined && !['hetja', 'dokkt', 'kort', 'fotur'].includes(b.snid)) w(bs, `óþekkt snið „${b.snid}“`);
          break;
        case 'kvittun':
          [...atr, ...(b.vinsaelast ?? [])].forEach((a, j) => { if (!a?.heiti || !a?.gildi) v(bs, `lína ${j + 1}: heiti og gildi verða að vera til`); });
          break;
        case 'topplisti':
          if (b.snid !== undefined && b.snid !== 'hlutfall') w(bs, `óþekkt snið „${b.snid}“ – leyft er aðeins „hlutfall“`);
          if (b.fra !== undefined && !ER_TALA(b.fra)) v(bs, `fra á að vera tala (er ${b.fra})`);
          atr.forEach((a, j) => {
            if (!a?.heiti) v(bs, `atriði ${j + 1}: heiti vantar`);
            if (!ER_TALA(a?.gildi ?? '')) v(bs, `atriði ${j + 1}: gildi á að vera tala, t.d. "1.195" (er ${a?.gildi})`);
          });
          break;
        case 'timasulur': {
          const TIMI = /^\d{1,2}:\d{2}$/;
          if (!Array.isArray(b.flokkar) || b.flokkar.length < 2 || b.flokkar.some((f) => typeof f !== 'string')) v(bs, 'flokkar á að vera listi með a.m.k. tveimur heitum');
          if (b.fra !== undefined && !TIMI.test(String(b.fra))) v(bs, `fra á að vera tími „k:mm“ (er ${b.fra})`);
          atr.forEach((a, j) => {
            if (!a?.heiti) v(bs, `röð ${j + 1}: heiti vantar`);
            if (!Array.isArray(a?.gildi) || a.gildi.length !== (b.flokkar?.length ?? 0)) { v(bs, `röð ${j + 1}: gildi á að vera listi, eitt gildi á flokk`); return; }
            a.gildi.forEach((g, i) => { if (g !== null && !TIMI.test(String(g))) v(bs, `röð ${j + 1}, gildi ${i + 1}: á að vera tími „k:mm“ eða null (er ${g})`); });
          });
          break;
        }
        case 'handlod': {
          const TIMI = /^\d{1,2}:\d{2}$/;
          if (!Array.isArray(b.flokkar) || b.flokkar.length !== 2 || b.flokkar.some((f) => typeof f !== 'string')) v(bs, 'flokkar á að vera listi með tveimur heitum, t.d. ["2025", "2026"]');
          if (b.fra !== undefined && !TIMI.test(String(b.fra))) v(bs, `fra á að vera tími „k:mm“ (er ${b.fra})`);
          if (b.til !== undefined && !TIMI.test(String(b.til))) v(bs, `til á að vera tími „k:mm“ (er ${b.til})`);
          atr.forEach((a, j) => {
            if (!a?.heiti) v(bs, `röð ${j + 1}: heiti vantar`);
            if (!Array.isArray(a?.gildi) || a.gildi.length !== 2) { v(bs, `röð ${j + 1}: gildi á að vera listi með tveimur tímum`); return; }
            a.gildi.forEach((g, i) => { if (!TIMI.test(String(g))) v(bs, `röð ${j + 1}, gildi ${i + 1}: á að vera tími „k:mm“ (er ${g})`); });
          });
          break;
        }
        case 'tolukort':
          atr.forEach((a, j) => { if (!a?.heiti || !a?.tala) v(bs, `kort ${j + 1}: heiti og tala verða að vera til`); });
          break;
        case 'stigatafla':
          atr.forEach((a, j) => {
            if (!a?.heiti || !a?.tala) v(bs, `röð ${j + 1}: heiti og tala verða að vera til`);
            else if (String(a.heiti).split('|').some((h) => h.length > 10)) v(bs, `röð ${j + 1}: hver hluti heitis má mest vera 10 stafir svo hann passi í síma; skiptu löngu heiti með | (t.d. "Vallar|starfsmenn")`);
          });
          break;
        case 'staflar':
          atr.forEach((a, j) => {
            if (!a?.heiti || !Array.isArray(a?.gildi)) v(bs, `röð ${j + 1}: heiti og gildi (listi) verða að vera til`);
            else if (a.gildi.length !== (b.flokkar ?? []).length) v(bs, `röð ${j + 1}: jafnmörg gildi og flokkar`);
          });
          break;
        case 'motaskrar':
          if (b.dalkar !== undefined && (!Array.isArray(b.dalkar) || b.dalkar.length !== 2)) v(bs, 'dalkar á að vera tvö heiti, t.d. ["Mótaskrá 2026", "Drög 2027"]');
          atr.forEach((m, j) => {
            if (!m?.manudur) v(bs, `röð ${j + 1}: manudur vantar`);
            for (const k of ['fyrra', 'seinna']) {
              if (m?.[k] !== undefined && !Array.isArray(m[k])) { v(bs, `röð ${j + 1}: ${k} á að vera listi`); continue; }
              (m?.[k] ?? []).forEach((x, i) => { if (!x?.heiti) v(bs, `röð ${j + 1}, ${k} ${i + 1}: heiti vantar`); if (x?.logo) athugaMynd(bs, x.logo); });
            }
          });
          break;
        case 'timabil': {
          const DAGS = /^\d{4}-\d{2}-\d{2}$/;
          const fraM = b.fraManudur ?? 5, tilM = b.tilManudur ?? 11;
          if (!(fraM >= 1 && tilM <= 12 && fraM <= tilM)) v(bs, `fraManudur og tilManudur eiga að vera 1–12, fraManudur ≤ tilManudur (er ${fraM}–${tilM})`);
          atr.forEach((a, j) => {
            if (!a?.heiti) v(bs, `röð ${j + 1}: heiti vantar`);
            if (!DAGS.test(String(a?.fra)) || !DAGS.test(String(a?.til))) { v(bs, `röð ${j + 1}: fra og til eiga að vera dagsetningar „ÁÁÁÁ-MM-DD“`); return; }
            const fm = Number(a.fra.slice(5, 7)), tm = Number(a.til.slice(5, 7));
            if (fm < fraM || tm > tilM) v(bs, `röð ${j + 1}: tímabilið ${a.fra} – ${a.til} fer út fyrir ásinn (mánuðir ${fraM}–${tilM})`);
            if (a.til < a.fra) v(bs, `röð ${j + 1}: til er á undan fra`);
          });
          break;
        }
        case 'folk':
          if (b.snid !== undefined && b.snid !== 'spjold') v(bs, `snid á að vera "spjold" (er ${b.snid})`);
          atr.forEach((a, j) => { if (!a?.nafn) v(bs, `manneskja ${j + 1}: nafn vantar`); });
          break;
        case 'nefndir':
          atr.forEach((a, j) => { if (!a?.heiti || !a?.texti) v(bs, `nefnd ${j + 1}: heiti og texti verða að vera til`); });
          break;
        case 'undirsidur':
        case 'tenglar':
          atr.forEach((a, j) => {
            if (!a?.heiti) v(bs, `tengill ${j + 1}: heiti vantar`);
            if (b.t === 'undirsidur' && a?.texti !== undefined && typeof a.texti !== 'string') v(bs, `tengill „${a?.heiti}“: texti á að vera strengur`);
            if (!til(a?.slug)) v(bs, `tengill „${a?.heiti}“ vísar á síðu sem er ekki til: „${a?.slug}“${uppastunga(String(a?.slug), [...slugs.keys()])}`);
          });
          break;
        case 'undirskrift':
          // Valkvæð portrettmynd við hlið nafnsins.
          if (b.mynd) athugaMynd(bs, b.mynd);
          break;
        case 'kynning': {
          // Glærusýning í public/ (t.d. /kynningar/heiti/), opnast í nýjum flipa; mynd = forsíða hennar.
          athugaMynd(bs, b.mynd);
          const s = String(b.src ?? '');
          if (/^https?:\/\//.test(s)) { w(bs, `ytri glærusýning (${s}) – betra að hýsa sjálf í public/kynningar/`); break; }
          if (!s.startsWith('/')) { v(bs, `slóð glærusýningar á að byrja á / (t.d. /kynningar/heiti/): ${s}`); break; }
          const skra = path.join(rot, 'public', s.split(/[?#]/)[0], s.endsWith('/') ? 'index.html' : '');
          if (!existsSync(skra)) v(bs, `glærusýning fannst ekki: ${path.relative(rot, skra)}`);
          break;
        }
        case 'pdf':
          athugaSkjal(bs, b.src);
          if (b.staerd && skjalSkra(b.src, rot)) w(bs, '„staerd“ er hunsuð fyrir skjöl á vefnum – stærðin er reiknuð úr skránni');
          break;
      }
    });
  }
  return { villur, vidvaranir };
}

/** Prentar niðurstöðu og kastar villu ef eitthvað er að. */
export function athugaOgStodva(efni, opts) {
  const { villur, vidvaranir } = athugaEfni(efni, opts);
  const gult = (s) => `\x1b[33m${s}\x1b[0m`;
  const rautt = (s) => `\x1b[31m${s}\x1b[0m`;
  if (vidvaranir.length) {
    console.warn(gult(`[efnisathugun] ${vidvaranir.length} ${vidvaranir.length === 1 ? 'viðvörun' : 'viðvaranir'}:`));
    vidvaranir.forEach((x) => console.warn(gult('  ⚠ ') + x));
  }
  if (villur.length) {
    const texti = [`[efnisathugun] ${villur.length} villa/villur í efnisskránni – lagfærið og keyrið aftur:`, ...villur.map((x) => `  ✗ ${x}`)].join('\n');
    console.error(rautt(texti));
    throw new Error(`Efnisathugun: ${villur.length} villa/villur (sjá lista að ofan)`);
  }
  return { villur, vidvaranir };
}

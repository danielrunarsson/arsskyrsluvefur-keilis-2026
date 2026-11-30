// `node scripts/glaerusyning.mjs <glærumappa> <úttaksmappa> [--til=/slóð/til/baka/]`
// Býr til sjálfstæða glærusýningu (eina HTML-síðu) úr glærum sem sóttar hafa verið úr Claude Slides.
//
// <glærumappa> inniheldur `project/deck.json`, `project/slides/<id>.html` og `blob/<id>.<ending>`
// (myndirnar sem glærurnar vísa á sem /_blob/<id>). Úttaksmappan er t.d.
// public/kynningar/vidhorfskonnun-2026: þangað fara index.html og myndir/; letrið í letur/ er sett þar
// inn einu sinni (Newsreader og Nunito Sans, latin, OFL) og er ekki snert hér.
//
// Glærurnar eru 1920×1080 með innbyggðum stílum. Sýningin kvarðar hverja glæru að glugganum,
// sýnir eina í einu og flettir með örvum, bilslá, strokum á snertiskjá og hnöppum. Hver glæra fær
// slóð (#3), svo hægt er að vísa beint á hana. Hátalaranótur (<aside>) eru teknar út.
import { mkdir, readFile, readdir, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';

const [inn, ut] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const til = (process.argv.find((a) => a.startsWith('--til=')) ?? '--til=/').slice(6);
if (!inn || !ut) {
  console.error('Notkun: node scripts/glaerusyning.mjs <glærumappa> <úttaksmappa> [--til=/slóð/]');
  process.exit(1);
}

const deck = JSON.parse(await readFile(path.join(inn, 'project/deck.json'), 'utf8'));
const blobSkrar = await readdir(path.join(inn, 'blob')).catch(() => []);
await mkdir(path.join(ut, 'myndir'), { recursive: true });

const notadar = new Set();
const glaerur = [];
for (const [i, id] of deck.order.entries()) {
  let s = await readFile(path.join(inn, 'project/slides', `${id}.html`), 'utf8');
  s = s.replace(/<aside>[\s\S]*?<\/aside>/g, '');
  s = s.replace(/\/_blob\/([0-9a-f]+)/g, (_, b) => {
    const skra = blobSkrar.find((f) => f.startsWith(b + '.'));
    if (!skra) throw new Error(`Mynd vantar: blob/${b}.* (glæra ${id})`);
    notadar.add(skra);
    return `myndir/${skra}`;
  });
  // Hver glæra verður hópur fyrir skjálesara; hún er falin þar til hún er sýnd.
  s = s.replace(/^<section\b/, `<section class="glaera" role="group" aria-roledescription="glæra" aria-label="Glæra ${i + 1} af ${deck.order.length}"${i ? ' hidden' : ''}`);
  glaerur.push(s.trim());
}
for (const f of notadar) await copyFile(path.join(inn, 'blob', f), path.join(ut, 'myndir', f));

const titill = deck.title ?? 'Glærusýning';
const html = `<!doctype html>
<html lang="is">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titill} · Golfklúbburinn Keilir</title>
<meta name="description" content="Glærusýning: ${titill}. Kynnt á aðalfundi Golfklúbbsins Keilis.">
<meta name="theme-color" content="#15130f">
<link rel="icon" href="/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="letur/newsreader.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="letur/nunito-sans.woff2" as="font" type="font/woff2" crossorigin>
<style>
/* Letur glæranna, hýst hér (SIL Open Font License). */
@font-face { font-family: 'Newsreader'; src: url('letur/newsreader.woff2') format('woff2'); font-weight: 400 800; font-display: swap; }
@font-face { font-family: 'Nunito Sans'; src: url('letur/nunito-sans.woff2') format('woff2'); font-weight: 400 700; font-display: swap; }
:root { --blek: #15130f; --ljost: #fbf8f1; --gull: #d2bd85; --daufur: #aaa392; color-scheme: dark; }
* { box-sizing: border-box; }
html, body { margin: 0; height: 100%; background: var(--blek); color: var(--ljost); font: 400 15px/1.4 'Nunito Sans', Arial, sans-serif; }
.syning { position: fixed; inset: 0; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; }
.slaa { display: flex; align-items: center; gap: 12px; padding: max(10px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) 10px max(16px, env(safe-area-inset-left)); }
.slaa__titill { flex: 1; min-width: 0; margin: 0; font: 400 16px/1.2 'Newsreader', Georgia, serif; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.slaa a, .hnappur { color: var(--ljost); font: 700 14px 'Nunito Sans', Arial, sans-serif; text-decoration: none; }
.slaa a { color: var(--gull); white-space: nowrap; }
.slaa a:hover { text-decoration: underline; }
.hnappur { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 44px; min-height: 44px; padding: 0 14px; background: transparent; border: 1px solid rgba(251, 248, 241, 0.35); border-radius: 22px; cursor: pointer; }
.hnappur:hover:not(:disabled) { border-color: var(--gull); color: var(--gull); }
.hnappur:disabled { opacity: 0.35; cursor: default; }
:focus-visible { outline: 2px solid var(--gull); outline-offset: 3px; }
.svid { position: relative; overflow: hidden; touch-action: pan-y; }
.svid__glaerur { position: absolute; left: 50%; top: 50%; width: 1920px; height: 1080px; transform-origin: center; transform: translate(-50%, -50%) scale(var(--kvordun, 0.3)); box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5); }
/* Glærusniðið: fastur 1920×1080 strigi, börn í flæði, position:absolute miðast við næsta kassa. */
.glaera { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: hidden; animation: inn 0.35s ease both; }
.glaera[hidden] { display: none !important; }
.glaera * { margin: 0; box-sizing: border-box; position: relative; }
.glaera [style*="position:absolute"] { position: absolute; }
.glaera ul, .glaera ol { padding-left: 1.2em; }
@keyframes inn { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .glaera { animation: none; } }
.stjorn { display: flex; align-items: center; justify-content: center; gap: 12px; padding: 10px max(16px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left)); }
.stjorn__teljari { min-width: 72px; text-align: center; font: 700 14px 'Nunito Sans', Arial, sans-serif; font-variant-numeric: tabular-nums; }
.framvinda { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: rgba(251, 248, 241, 0.12); }
.framvinda span { display: block; height: 100%; width: 0; background: #ae9453; transition: width 0.3s ease; }
.snua { display: none; margin: 0; padding: 0 16px 8px; text-align: center; color: var(--daufur); font-size: 13px; }
@media (orientation: portrait) and (max-width: 600px) { .snua { display: block; } }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
@media (max-width: 480px) { .slaa__titill { display: none; } .slaa { justify-content: space-between; } }
</style>
</head>
<body>
<div class="syning" data-pagefind-ignore="all">
  <header class="slaa">
    <a href="${til}">← Ársskýrsla Keilis</a>
    <h1 class="slaa__titill">${titill}</h1>
    <button class="hnappur" type="button" id="fullurSkjar" hidden>Allur skjárinn</button>
  </header>
  <main class="svid" id="svid" aria-label="Glærur">
    <div class="svid__glaerur" id="glaerur">
${glaerur.join('\n')}
    </div>
    <div class="framvinda" aria-hidden="true"><span id="framvinda"></span></div>
  </main>
  <div>
    <nav class="stjorn" aria-label="Fletta glærum">
      <button class="hnappur" type="button" id="fyrri" aria-label="Fyrri glæra">←</button>
      <span class="stjorn__teljari" id="teljari" aria-live="polite">1 / ${glaerur.length}</span>
      <button class="hnappur" type="button" id="naesta" aria-label="Næsta glæra">→</button>
    </nav>
    <p class="snua">Snúðu símanum á hlið til að sjá glærurnar stærri.</p>
  </div>
</div>
<noscript><p style="padding:16px">Glærusýningin þarf JavaScript.</p></noscript>
<script>
(() => {
  const glaerur = [...document.querySelectorAll('.glaera')];
  const svid = document.getElementById('svid');
  const strigi = document.getElementById('glaerur');
  const teljari = document.getElementById('teljari');
  const fyrri = document.getElementById('fyrri');
  const naesta = document.getElementById('naesta');
  const framvinda = document.getElementById('framvinda');
  const fullur = document.getElementById('fullurSkjar');
  let nu = 0;

  const kvarda = () => {
    const r = svid.getBoundingClientRect();
    strigi.style.setProperty('--kvordun', Math.min((r.width - 16) / 1920, (r.height - 16) / 1080));
  };
  const syna = (i, slod = true) => {
    nu = Math.max(0, Math.min(glaerur.length - 1, i));
    glaerur.forEach((g, j) => { g.hidden = j !== nu; });
    teljari.textContent = (nu + 1) + ' / ' + glaerur.length;
    fyrri.disabled = nu === 0;
    naesta.disabled = nu === glaerur.length - 1;
    framvinda.style.width = ((nu + 1) / glaerur.length) * 100 + '%';
    if (slod) history.replaceState(null, '', '#' + (nu + 1));
  };
  const urSlod = () => { const n = parseInt(location.hash.slice(1), 10); return Number.isFinite(n) ? n - 1 : 0; };

  fyrri.addEventListener('click', () => syna(nu - 1));
  naesta.addEventListener('click', () => syna(nu + 1));
  addEventListener('hashchange', () => syna(urSlod(), false));
  addEventListener('resize', kvarda);
  addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !e.target.closest('button, a'))) syna(nu + 1);
    else if (k === 'ArrowLeft' || k === 'PageUp') syna(nu - 1);
    else if (k === 'Home') syna(0);
    else if (k === 'End') syna(glaerur.length - 1);
    else if (k === 'f' && fullur && !fullur.hidden) fullur.click();
    else return;
    e.preventDefault();
  });

  // Strok á snertiskjá: til vinstri = næsta, til hægri = fyrri.
  let x0 = null, y0 = null;
  svid.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  svid.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) syna(nu + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  if (document.fullscreenEnabled) {
    fullur.hidden = false;
    fullur.addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen();
    });
    document.addEventListener('fullscreenchange', () => {
      fullur.textContent = document.fullscreenElement ? 'Loka öllum skjá' : 'Allur skjárinn';
      kvarda();
    });
  }

  kvarda();
  syna(urSlod(), false);
})();
</script>
</body>
</html>
`;
await writeFile(path.join(ut, 'index.html'), html);
console.log(`✓ ${glaerur.length} glærur → ${path.join(ut, 'index.html')} (${notadar.size} myndir)`);

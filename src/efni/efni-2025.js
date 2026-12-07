// Efni ársskýrslu Keilis 2025 — sótt af 2025.keilir.is.
// Fyrir 2026: afritið þessa skrá sem efni-2026.js, skiptið út efni og stillið „efni“ í sniðmátinu.
// Blokkagerðir (t): inngangur, p, h2, h3, listi, tolur, tilvitnun, mynd, myndir, myndband, tafla, sulur,
// pdf, folk, nofn, nefndir, grof, undirsidur, tenglar, undirskrift. **feitletrun** virkar í p og listi.
import ithrottastarf2026 from "./ithrottastarf-2026.js";
import fjarmal2026 from "./fjarmal-2026.js";
import veitingasala2026 from "./veitingasala-2026.js";
import vidhorfskonnun2026 from "./vidhorfskonnun-2026.js";
import eldri2026 from "./eldri-2026.js";
import kvennastarf2026 from "./kvennastarf-2026.js";
import motahald2026 from "./motahald-2026.js";
import felagsstarf2026 from "./felagsstarf-2026.js";
import avarp2026 from "./avarp-2026.js";
import samfelagsmidlar2026 from "./samfelagsmidlar-2026.js";
import leikhradi2026 from "./leikhradi-2026.js";
import folkid2026 from "./folkid-2026.js";
import vallarstjori2026 from "./vallarstjori-2026.js";
import hringir2026 from "./hringir-2026.js";
import forsida2026 from "./forsida-2026.js";

const U = "https://2025.keilir.is/wp-content/uploads/";
const K = "https://www.keilir.is/wp-content/uploads/";
const S = "/skjol/"; // PDF-skjöl í public/skjol/ (stærð reiknuð sjálfkrafa við build)

export default {
  ar: "2026",
  heiti: "Ársskýrsla 2026",
  adalfundur: "Aðalfundur 8. desember 2026",
  // FALIÐ fram að aðalfundi: setjið kynningu stjórnar 2026 hér (t.d. S + "kynning-adalfundur-2026.pdf");
  // á meðan kynningPdf er null birtast „Sækja PDF“-hlekkirnir ekki.
  kynningPdf: null,
  kaflar: [
    { id: "stjorn", heiti: "Skýrsla stjórnar" },
    { id: "ithrottir", heiti: "Íþróttastarf" },
    { id: "felagsstarf", heiti: "Félagsstarf" },
    { id: "fjarmal", heiti: "Ársreikningur" }
  ],

  // Forsíða 2026 (sjá forsida-2026.js)
  forsida: forsida2026,

  sidur: [
    // ───────── SKÝRSLA STJÓRNAR ─────────
    // Ávarp formanns (2026, sjá avarp-2026.js)
    avarp2026,
    // Fólkið (2026, sjá folkid-2026.js)
    folkid2026,
    // Leiknir hringir (2026, sjá hringir-2026.js)
    hringir2026,
    // Samfélagsmiðlar (2026, sjá samfelagsmidlar-2026.js)
    samfelagsmidlar2026,
    // Veitingasala (2026, sjá veitingasala-2026.js)
    veitingasala2026,
    // Leikhraði (2026, sjá leikhradi-2026.js)
    leikhradi2026,
    // Viðhorfskönnun (2026, sjá vidhorfskonnun-2026.js)
    vidhorfskonnun2026,
    // Skýrsla vallarstjóra (2026, sjá vallarstjori-2026.js)
    vallarstjori2026,

    // ───────── ÍÞRÓTTASTARF (2026, sjá ithrottastarf-2026.js) ─────────
    ...ithrottastarf2026,

    // ───────── FÉLAGSSTARF ─────────
    // Félagsstarf Keilis (2026, sjá felagsstarf-2026.js)
    felagsstarf2026,
    // Mótahald og skemmtanir (2026, sjá motahald-2026.js)
    motahald2026,
    // 65+ starfið (2026, sjá eldri-2026.js)
    eldri2026,
    // Kvennastarfið (2026, sjá kvennastarf-2026.js)
    kvennastarf2026,

    // ───────── ÁRSREIKNINGUR (2026, sjá fjarmal-2026.js) ─────────
    ...fjarmal2026
  ]
};

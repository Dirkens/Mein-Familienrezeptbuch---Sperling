{
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const R = Object.fromEntries(RECIPES.map(r => [r.id, r]));
const ORDER = Object.fromEntries(RECIPES.map((r, i) => [r.id, i]));
const MIN_LEFT = { warm: 5, kalt: 4, kita: 5, suess: 1 };
const DAYS = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
const PATTERN = ['warm', 'kalt', 'warm', 'kalt', 'warm', 'kalt', 'warm'];
const KEY = 'familienrezeptbuch.v1';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Icons ---------- */
const I = {
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  chef: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13a4 4 0 1 1 2-7.5 4 4 0 0 1 8 0A4 4 0 1 1 18 13v6H6z"/><path d="M6 17h12"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>',
  heartF: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
  swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
  dice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7M5 10v10h14V10"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14l-1.5 12a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15"/><path d="M5 19l7-7"/></svg>',
  fridge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 10h12M9 6v2M9 13v3"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="12" rx="3"/><path d="M8 8V6a4 4 0 0 1 8 0v2M3 13h18"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13"/><path d="M12 7v6M9 10h6"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>'
};

/* ---------- Speicher ---------- */
const DEF = {
  ver: 3, favs: [], plan: null, portions: 3, kitaOn: true, kitaPortions: 1, preferFav: true,
  checked: {}, pantry: {}, extras: [], own: [], staplesOn: true, staples: {}, custom: [], prod: {}, alt: {}, altAll: false,
  hidden: [], noTofu: 1, tofuAlt: {}, kitaNoTofu: true,
  f: { cat: 'alle', time: 0, vegan: false, kid: false, prep: false, no: [] }
};
let S;
try { S = { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; S.f = { ...DEF.f, ...S.f }; }
catch (e) { S = structuredClone(DEF); }
if (S.ver === 2) { S.ver = 3; S.favs = S.favs.filter(id => !/^v\d/.test(id)); if (S.plan) S.plan.kita = null; }
if (S.ver !== 3) { S.ver = 3; S.portions = 3; S.kitaPortions = 1; S.plan = null; S.checked = {}; S.extras = []; }
PROTEIN.sonstige = PROTEIN.sonstige || 'Sonstiges';
function ownVisual(r) {
  const ids = r.ing.map(([id]) => id);
  if (r.cat === 'kita') return { k: 'box', c: [ids[0] || '', ids[1] || '', ids[2] || ''] };
  if (r.cat === 'suess') return { k: 'porridge', base: '#f3e2c0', items: ids };
  if (r.cat === 'kalt') return { k: 'salad', items: ids };
  return { k: 'curry', sauce: '#e8b26a', items: ids };
}
function registerOwn(r) {
  for (const [id, x] of Object.entries(r.fx || {})) if (!ING[id]) ING[id] = { id, name: x.name, sec: x.sec, unit: x.unit, color: '#b9c4bc', n: null, own: 1 };
  r.v = r.vk ? { k: r.vk } : ownVisual(r); r.own = 1;
  const i = RECIPES.findIndex(q => q.id === r.id);
  if (i >= 0) RECIPES[i] = r; else RECIPES.push(r);
  R[r.id] = r;
}
S.own = S.own || []; S.seeded = S.seeded || [];
for (const r of SEED_OWN) if (!S.seeded.includes(r.id)) { S.seeded.push(r.id); if (!S.own.some(x => x.id === r.id)) S.own.push(structuredClone(r)); }
S.hidden = (S.hidden || []).filter(id => !SEED_OWN.some(r => r.id === id));
if (!S.altSeed) {
  S.altSeed = 1;
  for (const o of S.own) {
    const old = SEED_OLD[o.id], neu = SEED_OWN.find(r => r.id === o.id);
    if (!old || !neu || hash(JSON.stringify([o.ing, o.st])) !== old[0]) continue;
    Object.assign(o, structuredClone({ ing: neu.ing, st: neu.st, sw: neu.sw }));
    if (neu.src) o.src = { ...neu.src };
    if (o.t === old[1]) o.t = neu.t;
    if (o.d === old[2] || o.d === old[2].slice(0, 160)) o.d = neu.d;
  }
}
S.own.forEach(registerOwn);
S.hidden = (S.hidden || []).filter(id => R[id] && !R[id].own);
S.hidden.forEach(id => { const i = RECIPES.findIndex(r => r.id === id); if (i >= 0) RECIPES.splice(i, 1); });
S.favs = S.favs.filter(id => RECIPES.some(r => r.id === id));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* kein Speicher verfügbar */ } };
S.custom.forEach((c, i) => { if (!c.cid) c.cid = 'c' + Date.now().toString(36) + i; if (!SECTIONS.some(([k]) => k === c.sec)) c.sec = 'sonst'; });
const PROD = 'familienrezeptbuch.produkt.';
const prodPhoto = k => { try { return localStorage.getItem(PROD + k); } catch (e) { return null; } };
const getPhoto = id => { try { return localStorage.getItem('familienrezeptbuch.foto.' + id); } catch (e) { return null; } };

/* ---------- Hilfsfunktionen ---------- */
function hash(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const nf = (n, d = 0) => n.toLocaleString('de-DE', { maximumFractionDigits: d, minimumFractionDigits: 0 });
function frac(n) {
  const w = Math.floor(n), r = Math.round((n - w) * 4) / 4;
  const f = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾', 1: '' }[r];
  const whole = r === 1 ? w + 1 : w;
  return (whole ? whole : '') + f || '0';
}
function niceRound(v, up) {
  const step = v < 20 ? 1 : v < 200 ? 5 : 10;
  return (up ? Math.ceil(v / step) : Math.round(v / step)) * step || step;
}
function fmtAmt(amt, unit, up) {
  if (unit === 'Prise') return amt > 1.5 ? 'etwas' : '1 Prise';
  if (unit === 'bed') return 'nach Bedarf';
  if (unit === 'Stk') { const v = up ? Math.ceil(amt - 0.01) : Math.max(0.5, Math.round(amt * 2) / 2); return frac(v) + ' Stk'; }
  if (unit === 'Zehe') { const v = up ? Math.ceil(amt - 0.01) : Math.max(0.5, Math.round(amt * 2) / 2); return frac(v) + (v > 1 ? ' Zehen' : ' Zehe'); }
  if (unit === 'TL' || unit === 'EL') return frac(Math.max(0.25, Math.round(amt * 4) / 4)) + ' ' + unit;
  if (up && (unit === 'g' || unit === 'ml') && amt >= 1000) return nf(Math.ceil(amt / 100) / 10, 1) + (unit === 'g' ? ' kg' : ' l');
  if (unit === 'l') return nf(Math.ceil(amt)) + ' l';
  return nf(niceRound(amt, up)) + ' ' + unit;
}
function approx(ing, amt, up) {
  if (!ing.ap) return '';
  let n = amt / ing.ap[0];
  n = up ? Math.ceil(n * 2 - 0.1) / 2 : Math.round(n * 2) / 2;
  if (['Dose', 'Packung', 'Kopf', 'Bund', 'Becher', 'Schale'].includes(ing.ap[1])) n = Math.max(up ? Math.ceil(amt / ing.ap[0] - 0.05) : n, 0.5);
  if (n < 0.5) return '';
  let lbl = ing.ap[1];
  if (n > 1) lbl = { Dose: 'Dosen', Packung: 'Packungen', Zitrone: 'Zitronen', Kopf: 'Köpfe', Bund: 'Bund', Schale: 'Schalen', Becher: 'Becher' }[lbl] || lbl;
  return 'ca. ' + frac(n) + ' ' + lbl;
}
const stepText = (s, f) => s.replace(/\{(\d+) ml\}/g, (m, v) => fmtAmt(v * f, 'ml'));
/* Original oder milchfreie Alternative: Auswahl je Rezept, sonst die allgemeine Einstellung */
const useAlt = r => !!r.sw && (S.alt[r.id] ?? S.altAll);
const ingOf = r => useAlt(r) ? r.ing.map(([id, amt]) => [r.sw[id] || id, amt]) : r.ing;
const milchfrei = r => !allergens(r).includes('milch') && !r.ing.some(([id]) => ING[id].own);
function allergens(r) { const s = new Set(r.al || []); for (const [id] of [...ingOf(r), ...r.bas]) (ING[id].al || []).forEach(a => s.add(a)); return [...s]; }
const isVegan = r => !allergens(r).some(a => a === 'ei' || a === 'milch');
function nutrition(r) {
  const t = [0, 0, 0, 0, 0, 0, 0];
  for (const [id, amt] of [...ingOf(r), ...r.bas]) {
    const g = ING[id]; if (!g.n || !g.n.length) continue;
    const f = g.unit === 'Stk' ? amt : (g.unit === 'g' || g.unit === 'ml') ? amt / 100 : 0;
    g.n.forEach((v, i) => t[i] += v * f);
  }
  return t.map(v => v / r.srv);
}
function season() { const m = new Date().getMonth() + 1; return m <= 2 || m === 12 ? 'winter' : m <= 5 ? 'fruehling' : m <= 8 ? 'sommer' : 'herbst'; }
const SEASON_NAME = { winter: 'Winter', fruehling: 'Frühling', sommer: 'Sommer', herbst: 'Herbst' };
function monday(d = new Date()) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function parseYmd(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
const shortDate = d => d.toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' });
function weekNo(d) { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - y) / 864e5 + 1) / 7); }

/* ---------- Bild-Platzhalter ---------- */
const noImg = new Set(); // mitgelieferte Fotos, die nicht geladen werden konnten
const photoOf = r => getPhoto(r.id) || (r.img && !noImg.has(r.id) ? r.img : null);
document.addEventListener('error', e => {
  const id = e.target.dataset && e.target.dataset.img; if (!id) return;
  noImg.add(id); if (R[id]) e.target.outerHTML = PICS(R[id], CATS[R[id].cat]);
}, true);
function pic(r) {
  if (!getPhoto(r.id) && photoOf(r)) return `<img src="${esc(r.img)}" data-img="${r.id}" alt="Foto: ${esc(r.t)}">`;
  const ph = getPhoto(r.id);
  if (ph) return `<img src="${ph}" alt="Foto: ${esc(r.t)}">`;
  return PICS(r, CATS[r.cat]);
}

/* ---------- Plan-Logik ---------- */
const pool = cat => RECIPES.filter(r => r.cat === cat);
function weightOf(r, old) { let w = 1; if (S.preferFav && S.favs.includes(r.id)) w *= 3; if (old && old.includes(r.id)) w *= 0.25; return w; }
function wpick(list, old) {
  const ws = list.map(r => weightOf(r, old)); let t = ws.reduce((a, b) => a + b, 0) * Math.random();
  for (let i = 0; i < list.length; i++) { t -= ws[i]; if (t <= 0) return list[i]; }
  return list[list.length - 1];
}
function generateDays(old) {
  for (let attempt = 0; attempt < 400; attempt++) {
    const picks = [], cnt = {};
    let ok = true;
    for (let i = 0; i < 7; i++) {
      const prev = picks[i - 1] && R[picks[i - 1]].p;
      const cand = pool(PATTERN[i]).filter(r => !picks.includes(r.id) && r.p !== prev && (cnt[r.p] || 0) < 2);
      if (!cand.length) { ok = false; break; }
      const r = wpick(cand, old); picks.push(r.id); cnt[r.p] = (cnt[r.p] || 0) + 1;
    }
    if (ok) return picks;
  }
  return PATTERN.map((t, i) => pool(t)[i % pool(t).length].id);
}
function generateKita(old) {
  const picks = [];
  for (let i = 0; i < 5; i++) {
    const cand = pool('kita').filter(r => !picks.includes(r.id) && (!picks[i - 1] || R[picks[i - 1]].p !== r.p || pool('kita').filter(x => !picks.includes(x.id)).every(x => x.p === R[picks[i - 1]].p)));
    picks.push(wpick(cand, old).id);
  }
  return picks;
}
/* ---------- Zwei Wochen: diese (S.plan) und nächste (S.next) ---------- */
let wk = 0; // angezeigte Woche: 0 = diese, 1 = nächste
const P = () => wk ? S.next : S.plan;
const plans = () => [S.plan, S.next].filter(Boolean);
const planIds = pl => pl ? [...pl.days, ...(pl.kita || [])] : [];
function nextMonday() { const d = monday(); d.setDate(d.getDate() + 7); return d; }
function makePlan(week, old) { return { week, days: generateDays(old), kita: generateKita(old), checked: {}, extras: [] }; }
function newWeek() {
  const other = wk ? S.plan : S.next;
  const old = [...planIds(P()), ...planIds(other)];
  const pl = makePlan(ymd(wk ? nextMonday() : monday()), old.length ? old : null);
  if (P()) pl.extras = P().extras || [];
  if (wk) S.next = pl; else S.plan = pl;
  save();
}
/* Wochenwechsel: nächste Woche wird zur aktuellen, eine neue nächste Woche wird geplant */
function rollWeeks() {
  const thisMon = ymd(monday()), nextMon = ymd(nextMonday());
  if (S.plan && !S.plan.checked) { S.plan.checked = S.checked || {}; S.plan.extras = S.extras || []; }
  if (!S.plan) S.plan = makePlan(thisMon, null);
  if (S.plan.week < thisMon && S.next && S.next.week === thisMon) { S.plan = S.next; S.next = null; }
  if (S.next && !S.next.checked) { S.next.checked = {}; S.next.extras = []; }
  if (!S.next || S.next.week !== nextMon) S.next = makePlan(nextMon, planIds(S.plan));
  if (!S.plan.kita) S.plan.kita = generateKita();
  save();
}
function weekTabs() {
  const lbl = pl => { const a = parseYmd(pl.week), b = new Date(a); b.setDate(b.getDate() + 6); return `KW ${weekNo(a)} · ${shortDate(a)}–${shortDate(b)}`; };
  return `<div class="wtabs" role="group" aria-label="Woche wählen">${[S.plan, S.next].map((pl, i) => `<button data-act="wk" data-v="${i}" aria-pressed="${wk === i}"><b>${i ? 'Nächste Woche' : 'Diese Woche'}</b><small>${lbl(pl)}</small></button>`).join('')}</div>`;
}
function swapDay(i) {
  const r = pickDay(i, P());
  if (!r) return toast('Keine weitere passende Alternative gefunden.');
  save(); render(); toast(`${DAYS[i]}: ${r.t}`);
}
function pickDay(i, pl) {
  const days = pl.days, cur = R[days[i]];
  const cnt = {}; days.forEach((id, j) => { if (j !== i) cnt[R[id].p] = (cnt[R[id].p] || 0) + 1; });
  const nb = [days[i - 1], days[i + 1]].filter(Boolean).map(id => R[id].p);
  const base = pool(cur.cat).filter(r => !days.includes(r.id));
  let cand = base.filter(r => !nb.includes(r.p) && (cnt[r.p] || 0) < 2);
  if (!cand.length) cand = base.filter(r => (cnt[r.p] || 0) < 2);
  if (!cand.length) cand = base;
  if (!cand.length) return null;
  const r = wpick(cand); days[i] = r.id; return r;
}
function pickKita(i, pl) {
  const k = pl.kita, cand = pool('kita').filter(r => !k.includes(r.id));
  if (!cand.length) return null;
  const r = wpick(cand); k[i] = r.id; return r;
}
function swapKita(i) {
  if (!pickKita(i, P())) return toast('Alle Kita-Rezepte sind schon eingeplant.');
  save(); render();
}
/* Rezepte, die nicht im Bestand sind (gelöscht/ausgeblendet), aus dem Plan tauschen */
function cleanPlan() {
  const ok = id => RECIPES.some(r => r.id === id);
  for (const pl of plans()) {
    pl.days.forEach((d, i) => { if (!ok(d)) pickDay(i, pl); });
    if (pl.kita) pl.kita.forEach((d, i) => { if (!ok(d)) pickKita(i, pl); });
    if (pl.extras) pl.extras = pl.extras.filter(x => ok(x.id));
  }
}

/* ---------- Rezepte löschen, die man nicht mag ---------- */
function hideRecipe(id) {
  const r = R[id]; closeModal();
  const left = RECIPES.filter(x => x.cat === r.cat && !x.own && x.id !== id).length;
  if (left < MIN_LEFT[r.cat]) return toast(`Mindestens ${MIN_LEFT[r.cat]} Rezepte bei „${CATS[r.cat].name}“ müssen bleiben, damit der Wochenplan funktioniert.`);
  if (!S.hidden.includes(id)) S.hidden.push(id);
  const i = RECIPES.findIndex(x => x.id === id); if (i >= 0) RECIPES.splice(i, 1);
  S.favs = S.favs.filter(x => x !== id);
  cleanPlan(); save();
  toast(`„${r.t}“ gelöscht – wiederherstellbar unter Rezepte`);
  if (detail === id) { detail = null; location.hash = lastView || 'rezepte'; }
  render();
}
function unhideRecipe(id) {
  S.hidden = S.hidden.filter(x => x !== id);
  if (!RECIPES.some(x => x.id === id)) {
    let i = RECIPES.findIndex(x => x.own || ORDER[x.id] > ORDER[id]);
    if (i < 0) i = RECIPES.length;
    RECIPES.splice(i, 0, R[id]);
  }
  save();
}

/* ---------- Tofu-Alternativen ---------- */
const tofuIng = r => r.ing.find(([id]) => TOFU_IDS.includes(id));
const tofuAlts = r => r.cat === 'kita' ? TOFU_ALT_KITA[r.id] || TOFU_KITA_DEFAULT : TOFU_ALT[r.id] || TOFU_DEFAULT;
const tofuChoice = r => { const a = tofuAlts(r); return a[S.tofuAlt[r.id] || 0] || a[0]; };
function tofuSplit(r, srv) {
  const t = tofuIng(r); if (!t) return null;
  if (r.cat === 'kita') return S.kitaNoTofu ? { tofu: t[0], k: Math.max(1, Math.round(srv)), alt: tofuChoice(r), kita: 1 } : null;
  if (!S.noTofu) return null;
  const k = Math.min(S.noTofu, Math.max(1, Math.round(srv)));
  return { tofu: t[0], k, alt: tofuChoice(r) };
}
const tofuWho = k => k === 1 ? '1 Person' : k + ' Personen';
/* Allergene der Vesperbox, wenn der Tofu ersetzt wird */
function boxAllergens(r) {
  const sp = r.cat === 'kita' && tofuSplit(r, 1); if (!sp) return allergens(r);
  const st = new Set(r.al || []);
  for (const [id] of [...ingOf(r), ...r.bas]) if (id !== sp.tofu) (ING[id].al || []).forEach(x => st.add(x));
  (ING[sp.alt[0]].al || []).forEach(x => st.add(x));
  return [...st];
}
function stepsOf(r, f) {
  const st = r.st.map(s => stepText(s, f));
  const sp = tofuSplit(r, r.srv * f);
  if (sp) st.push(sp.kita ? `Ohne Tofu: ${sp.alt[2]}` : `Ohne Tofu (${tofuWho(sp.k)}): ${sp.alt[2]}`);
  return st;
}

/* ---------- Einkaufsliste ---------- */
function buildList() {
  const m = new Map();
  const put = (id, amt, label, sw) => {
    if (amt <= 0) return;
    const e = m.get(id) || { id, amt: 0, from: new Set() };
    e.amt += amt; e.from.add(label); if (sw) (e.sw || (e.sw = new Set())).add(sw); m.set(id, e);
  };
  const add = (r, srv, label) => {
    const f = srv / r.srv, sp = tofuSplit(r, srv);
    for (const [id, amt] of [...ingOf(r), ...r.bas]) put(id, sp && id === sp.tofu ? amt * f * (srv - sp.k) / srv : amt * f, label || r.t, r.sw && !useAlt(r) && r.sw[id]);
    if (sp) put(sp.alt[0], sp.alt[1] * sp.k, (label || r.t) + ' (statt Tofu)');
  };
  const pl = P();
  if (pl) {
    pl.days.forEach(id => add(R[id], S.portions));
    if (S.kitaOn) pl.kita.forEach(id => add(R[id], S.kitaPortions, 'Kita: ' + R[id].t.replace('Vesperbox: ', '')));
  }
  (pl ? pl.extras || [] : []).forEach(x => R[x.id] && add(R[x.id], x.srv, 'Extra: ' + R[x.id].t));
  if (S.staplesOn) STAPLES.forEach(([id, amt, why]) => {
    if (S.staples[id] === false) return;
    const e = m.get(id) || { id, amt: 0, from: new Set() };
    e.amt += amt; e.from.add('Grundbedarf: ' + why); m.set(id, e);
  });
  return [...m.values()];
}
function itemLine(e) {
  const g = ING[e.id], a = fmtAmt(e.amt, g.unit, true), ap = approx(g, e.amt, true);
  return { a: g.unit === 'Prise' || g.unit === 'bed' ? '' : a, ap };
}
function weekLabel() {
  if (!P()) return '';
  const a = parseYmd(P().week), b = new Date(a); b.setDate(b.getDate() + 6);
  return `KW ${weekNo(a)} (${shortDate(a)}–${shortDate(b)})`;
}
const CK = () => P().checked || (P().checked = {});
const openItems = items => items.filter(e => !S.pantry[e.id] && !CK()[e.id]);
/* Zusatzangaben als Klammer für Text-Listen, z. B. " (Marke X, Drogerie)" */
const prodText = d => { const t = d ? [d.brand, d.shop, d.note].filter(Boolean).join(', ') : ''; return t ? ` (${t})` : ''; };
function ponText(items) {
  const lines = [];
  for (const [sec] of SECTIONS) {
    for (const e of openItems(items).filter(e => ING[e.id].sec === sec)) { const l = itemLine(e); lines.push(`${ING[e.id].name}${l.a ? ' ' + l.a : ''}${prodText(S.prod[e.id])}`); }
    S.custom.filter(c => !c.done && c.sec === sec).forEach(c => lines.push(`${c.name}${c.qty ? ' ' + c.qty : ''}${prodText(c)}`));
  }
  return lines.join('\n');
}
function listText(items) {
  let out = `Wocheneinkaufsliste ${weekLabel()}\n(${items.some(e => (ING[e.id].al || []).includes('milch')) ? 'vegetarisch' : 'vegetarisch & milchfrei'})\n`;
  for (const [sec, name] of SECTIONS) {
    const its = items.filter(e => ING[e.id].sec === sec && !S.pantry[e.id] && !CK()[e.id]), cu = S.custom.filter(c => !c.done && c.sec === sec);
    if (!its.length && !cu.length) continue;
    out += `\n${name}\n`;
    for (const e of its) { const l = itemLine(e); out += `- ${l.a ? l.a + ' ' : ''}${ING[e.id].name}${l.ap ? ' (' + l.ap + ')' : ''}${prodText(S.prod[e.id])}\n`; }
    for (const c of cu) out += `- ${c.qty ? c.qty + ' ' : ''}${c.name}${prodText(c)}\n`;
  }
  return out;
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); toast('Liste kopiert – jetzt z. B. in WhatsApp einfügen.'); return true; }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { }
    ta.remove();
    if (ok) toast('Liste kopiert.'); else showText(t);
    return ok;
  }
}
function showText(t) {
  modal(`<h3>Liste zum Kopieren</h3><p class="hint">Text markieren und kopieren:</p><textarea readonly style="width:100%;min-height:50vh;font:15px/1.5 inherit;border-radius:12px;padding:10px;border:1px solid var(--line);background:var(--soft)">${esc(t)}</textarea><div class="actions"><button class="btn" data-act="closeModal">Schließen</button></div>`);
}

/* ---------- Rendering ---------- */
let view = 'rezepte', detail = null, detailSrv = 4, showFilter = false;

function card(r, extra = '') {
  const fav = S.favs.includes(r.id);
  return `<article class="card" data-act="open" data-id="${r.id}">
  <div class="ph">${pic(r)}<span class="cat" style="background:${CATS[r.cat].color};color:#fff">${CATS[r.cat].short}</span>
  <button class="fav" data-act="fav" data-id="${r.id}" aria-pressed="${fav}" aria-label="${fav ? 'Aus Favoriten entfernen' : 'Als Favorit merken'}">${fav ? I.heartF : I.heart}</button>${extra}</div>
  <div class="cb"><h3>${esc(r.t)}</h3>
  <div class="meta"><span>${I.clock}${r.min} Min</span><span>${I.chef}${r.lvl}</span><span>${I.user}${r.cat === 'kita' ? '1 Box' : r.srv + ' Port.'}</span></div>
  <div class="tags">${tagHtml(r)}</div></div></article>`;
}
function tagHtml(r) {
  return [r.own ? '<span class="tag o">eigenes Rezept</span>' : r.fam ? '<span class="tag o">Familienrezept</span>' : '', isVegan(r) ? '<span class="tag">vegan</span>' : '', allergens(r).includes('milch') ? '<span class="tag mi">enthält Milch</span>' : '', r.kid ? '<span class="tag k">kindgerecht</span>' : '', r.prep ? '<span class="tag m">meal-prep-geeignet</span>' : ''].join('');
}
function filtered() {
  const q = ($('#q') && $('#q').value || S.q || '').trim().toLowerCase(), f = S.f;
  return RECIPES.filter(r => {
    if (f.cat === 'eigene' ? !(r.own || r.fam) : f.cat !== 'alle' && r.cat !== f.cat) return false;
    if (f.time && r.min > f.time) return false;
    if (f.vegan && !isVegan(r)) return false;
    if (f.kid && !r.kid) return false;
    if (f.prep && !r.prep) return false;
    if (f.no.length && allergens(r).some(a => f.no.includes(a))) return false;
    if (q) { const hay = (r.t + ' ' + r.d + ' ' + r.ing.map(([id]) => ING[id].name).join(' ') + ' ' + CATS[r.cat].name).toLowerCase(); if (!q.split(/\s+/).every(w => hay.includes(w))) return false; }
    return true;
  });
}
function viewRecipes() {
  const f = S.f, nFil = (f.time ? 1 : 0) + f.vegan + f.kid + f.prep + f.no.length;
  const cats = [['alle', 'Alle'], ['eigene', 'Eigene Rezepte'], ...Object.entries(CATS).map(([k, c]) => [k, c.name])];
  const nOwn = RECIPES.filter(r => r.own || r.fam).length;
  return `<div class="vh"><div><h2>Rezepte</h2><p class="sub">${RECIPES.length - nOwn} Rezepte – alle vegetarisch und milchfrei${nOwn ? ` · ${nOwn} eigene` : ''}</p></div>
  <button class="btn acc" data-act="newOwn">+ Eigenes Rezept</button></div>
  <div class="search"><label>${I.search}<input id="q" type="search" placeholder="Suche: z. B. Linsen, Wraps, Muffins" value="${esc(S.q || '')}" aria-label="Rezepte durchsuchen"></label>
  <button class="btn sec fbtn" data-act="toggleFilter" aria-expanded="${showFilter}">${I.filter}Filter${nFil ? `<b>${nFil}</b>` : ''}</button></div>
  <div class="chips" role="group" aria-label="Kategorie">${cats.map(([k, n]) => `<button class="chip" data-act="cat" data-v="${k}" aria-pressed="${f.cat === k}">${n}</button>`).join('')}</div>
  <div class="panel ${showFilter ? '' : 'hidden'}" id="fpanel">
    <h4>Zubereitungszeit</h4><div class="chips wrap">${[[0, 'egal'], [15, 'bis 15 Min'], [20, 'bis 20 Min'], [25, 'bis 25 Min']].map(([v, n]) => `<button class="chip" data-act="time" data-v="${v}" aria-pressed="${f.time === v}">${n}</button>`).join('')}</div>
    <h4>Eigenschaften</h4><div class="chips wrap">${[['vegan', 'vegan (ohne Ei)'], ['kid', 'kindgerecht'], ['prep', 'meal-prep-geeignet']].map(([k, n]) => `<button class="chip" data-act="flag" data-v="${k}" aria-pressed="${!!f[k]}">${n}</button>`).join('')}</div>
    <h4>Ohne Allergen</h4><div class="chips wrap">${Object.entries(ALLERGENS).map(([k, n]) => `<button class="chip" data-act="noal" data-v="${k}" aria-pressed="${f.no.includes(k)}">ohne ${n}</button>`).join('')}</div>
    ${nFil ? '<div class="actions"><button class="btn sec sm" data-act="resetFilter">Filter zurücksetzen</button></div>' : ''}
  </div>
  <div class="note">${I.leaf}<p><b>Milchprodukte ersetzt:</b> Pflanzendrinks und Joghurtalternativen immer mit Calcium und ungesüßt. Kein Reisdrink für Kinder. Extra-Calcium: calciumreiches Mineralwasser (über 150 mg pro Liter) trinken.</p></div>
  <div id="results">${resultsHtml()}</div>
  ${hiddenHtml()}`;
}
function hiddenHtml() {
  if (!S.hidden.length) return '';
  return `<details class="pantry" style="margin-top:22px"><summary>Gelöschte Rezepte (${S.hidden.length})</summary>
  <p class="hint">Diese Rezepte werden nicht angezeigt und nicht eingeplant. Antippen zum Wiederherstellen.</p>
  <ul>${S.hidden.map(id => `<li><button data-act="unhideList" data-id="${id}">${esc(R[id].t)}</button></li>`).join('')}</ul>
  <div class="actions"><button class="btn sec sm" data-act="unhideAll">Alle wiederherstellen</button></div></details>`;
}
function resultsHtml() {
  const list = filtered();
  if (!list.length && S.f.cat === 'eigene') return `<div class="empty">${I.book}<p>Noch keine eigenen Rezepte.<br>Trage eure Lieblingsgerichte ein – mit Foto, Kategorie und Zutaten.</p><button class="btn acc" data-act="newOwn">+ Eigenes Rezept anlegen</button></div>`;
  if (!list.length) return `<div class="empty">${I.search}<p>Keine Rezepte gefunden. Filter lockern oder anderen Suchbegriff probieren.</p></div>`;
  if (S.f.cat !== 'alle') return `<div class="grid">${list.map(r => card(r)).join('')}</div>`;
  return Object.keys(CATS).map(k => { const l = list.filter(r => r.cat === k); return l.length ? `<h3 class="sec-h">${CATS[k].name} <span class="hint">(${l.length})</span></h3><div class="grid">${l.map(r => card(r)).join('')}</div>` : ''; }).join('');
}

function viewPlan() {
  const p = P(), start = parseYmd(p.week), thisMon = ymd(monday());
  const todayIdx = p.week === thisMon ? (new Date().getDay() + 6) % 7 : -1;
  const protCount = {}; p.days.forEach(id => protCount[R[id].p] = (protCount[R[id].p] || 0) + 1);
  const dayHtml = p.days.map((id, i) => {
    const r = R[id], d = new Date(start); d.setDate(d.getDate() + i);
    return `<article class="day ${i === todayIdx ? 'today' : ''}">
      <div class="ph" data-act="open" data-id="${r.id}" style="cursor:pointer">${pic(r)}</div>
      <div class="db"><div class="dn">${DAYS[i]}, ${shortDate(d)} <span class="ty" style="background:${CATS[r.cat].color}">${CATS[r.cat].short}</span>${i === todayIdx ? '<span class="ty" style="background:var(--acc)">heute</span>' : ''}</div>
      <h3 data-act="open" data-id="${r.id}">${esc(r.t)}</h3>
      <div class="meta"><span>${I.clock}${r.min} Min</span><span>Eiweiß: ${PROTEIN[r.p]}</span>${S.favs.includes(r.id) ? `<span style="color:#d6336c">${I.heartF}Favorit</span>` : ''}</div>
      ${tofuSplit(r, S.portions) ? `<div class="tofu-plan">Ohne Tofu: <b>${esc(ING[tofuChoice(r)[0]].name.replace(/ \(.*\)/, ''))}</b> für ${tofuWho(tofuSplit(r, S.portions).k)}</div>` : ''}
      <div class="row"><button class="btn sec sm" data-act="swap" data-i="${i}">${I.swap}Tauschen</button><button class="btn sec sm" data-act="${r.own ? 'delOwn' : 'hide'}" data-id="${r.id}">${I.close}Mag ich nicht</button></div></div></article>`;
  }).join('');
  const kitaHtml = p.kita.map((id, i) => { const r = R[id]; return `<div class="kday"><div class="kpic" data-act="open" data-id="${r.id}">${pic(r)}</div><b>${DAYS[i]}</b><a data-act="open" data-id="${r.id}">${esc(r.t.replace('Vesperbox: ', ''))}</a><span class="hint">${boxAllergens(r).map(a => ALLERGENS[a]).join(', ') || 'keine Hauptallergene'}</span>${tofuSplit(r, 1) ? `<span class="tofu-plan">ohne Tofu: <b>${esc(ING[tofuChoice(r)[0]].name.replace(/ \(.*\)/, ''))}</b></span>` : ''}<button class="btn sec sm" data-act="swapKita" data-i="${i}">${I.swap}Tauschen</button></div>`; }).join('');
  const stale = !wk && p.week !== thisMon;
  return `<div class="vh"><div><h2>Wochenplan</h2><p class="sub">Abendessen für die Woche ab ${shortDate(start)} · warm und kalt im Wechsel</p></div>
    <button class="btn acc" data-act="newWeek">${I.dice}${wk ? 'Nächste Woche neu generieren' : 'Neue Woche generieren'}</button></div>
    ${weekTabs()}
    ${stale ? `<div class="note acc">${I.info}<p>Dieser Plan ist von der Woche ab ${shortDate(start)}. Für die aktuelle Woche einfach „Neue Woche generieren“ tippen – oder schon unter „Nächste Woche“ vorplanen.</p></div>` : ''}
    <div class="settings">
      <div class="set-stp">Portionen pro Abend <span class="stepper"><button data-act="por" data-v="-1" aria-label="weniger">−</button><b>${S.portions}</b><button data-act="por" data-v="1" aria-label="mehr">+</button></span></div>
      <div class="set-stp">Davon ohne Tofu <span class="stepper"><button data-act="noTofu" data-v="-1" aria-label="weniger">−</button><b>${S.noTofu}</b><button data-act="noTofu" data-v="1" aria-label="mehr">+</button></span></div>
      <label><input type="checkbox" data-act="preferFav" ${S.preferFav ? 'checked' : ''}> Favoriten bevorzugen</label>
    </div>
    <div class="days">${dayHtml}</div>
    <p class="hint">Eiweißquellen diese Woche: ${Object.entries(protCount).map(([k, v]) => `${PROTEIN[k]} ${v}×`).join(' · ')}</p>
    <h3 class="sec-h">Kita-Vesperbox Mo–Fr</h3><p class="sub" style="margin-bottom:10px">Drei kleine Snacks pro Tag – z. B. Eierkuchen-Röllchen, Gurke und Cracker. Ohne Dips.</p>
    <div class="settings"><label><input type="checkbox" data-act="kitaOn" ${S.kitaOn ? 'checked' : ''}> In die Einkaufsliste übernehmen</label>
    <label><input type="checkbox" data-act="kitaNoTofu" ${S.kitaNoTofu ? 'checked' : ''}> Vesperboxen ohne Tofu</label>
    <div class="set-stp">Boxen pro Tag <span class="stepper"><button data-act="kpor" data-v="-1" aria-label="weniger">−</button><b>${S.kitaPortions}</b><button data-act="kpor" data-v="1" aria-label="mehr">+</button></span></div></div>
    <div class="kgrid">${kitaHtml}</div>
    ${ideasHtml()}`;
}
function ideasHtml() {
  const s = season(), now = new Date(), rand = rng(now.getFullYear() * 100 + weekNo(now));
  const inPlan = [...planIds(S.plan), ...planIds(S.next)];
  const scored = RECIPES.filter(r => !inPlan.includes(r.id)).map(r => ({ r, s: (r.sea.includes(s) ? 2 : 0) + rand() * 1.6 + (S.favs.includes(r.id) ? -0.5 : 0) }));
  scored.sort((a, b) => b.s - a.s);
  const picks = scored.slice(0, 4).map(x => x.r);
  return `<h3 class="sec-h">Neue Ideen für diese Woche</h3>
  <p class="sub" style="margin-bottom:12px">Wechselt jeden Montag · passend zum ${SEASON_NAME[s]}. Aktuelle Supermarkt-Angebote sind nicht angebunden (es gibt dafür keine frei nutzbare Datenquelle).</p>
  <div class="ideas">${picks.map(r => card(r, r.sea.includes(s) ? `<span class="new">${SEASON_NAME[s]}</span>` : '<span class="new">Neu entdecken</span>')).join('')}</div>`;
}

function viewList() {
  const items = buildList(), pl = P(), ex = pl.extras || [];
  const vis = items.filter(e => !S.pantry[e.id]), home = items.filter(e => S.pantry[e.id]);
  const done = vis.filter(e => CK()[e.id]).length + S.custom.filter(c => c.done).length, total = vis.length + S.custom.length;
  const secs = SECTIONS.map(([sec, name]) => {
    const its = vis.filter(e => ING[e.id].sec === sec).sort((a, b) => ING[a.id].name.localeCompare(ING[b.id].name, 'de'));
    const own = S.custom.map((c, i) => c.sec === sec ? customLi(c, i) : '').join(''), n = its.length + S.custom.filter(c => c.sec === sec).length;
    if (!n) return '';
    return `<section class="sect"><h3>${name} <span>${n}</span></h3><ul class="items">${its.map(e => {
      const g = ING[e.id], l = itemLine(e), ck = !!CK()[e.id];
      return `<li class="item ${ck ? 'done' : ''}">
        <button class="ck" data-act="check" data-id="${e.id}" aria-pressed="${ck}" aria-label="${esc(g.name)} abhaken"><i>${ck ? I.check : ''}</i></button>
        <div class="tx" data-act="check" data-id="${e.id}"><span class="am">${l.a}</span><span class="nm">${esc(g.name)}</span>${l.ap ? ` <span class="fr">(${l.ap})</span>` : ''}
        <div class="fr">für: ${(f => f.length > 2 ? f.slice(0, 2).map(esc).join(', ') + ' + ' + (f.length - 2) + ' weitere' : f.map(esc).join(', '))([...e.from])}</div>
        ${g.alt ? `<span class="tp">${ALT_HINT}${g.tip ? ' – ' + esc(g.tip) : ''}</span>` : g.tip ? `<span class="tp">${esc(g.tip)}</span>` : ''}${e.sw ? `<span class="swl">Alternative (milchfrei): ${[...e.sw].map(x => esc(ING[x].name)).join(', ')}</span>` : ''}${prodHtml(S.prod[e.id])}</div>
        <div class="acts">${thumb(e.id, g.name)}<button class="home" data-act="editProd" data-id="${e.id}" aria-label="${esc(g.name)}: Foto und Details">${I.edit}</button><button class="home" data-act="pantry" data-id="${e.id}" title="Habe ich schon zu Hause" aria-label="${esc(g.name)}: habe ich schon zu Hause">${I.home}</button></div></li>`;
    }).join('')}${own}</ul></section>`;
  }).join('');
  const extras = ex.length ? `<div class="extras">${ex.map((x, i) => R[x.id] ? `<span class="xchip">Extra: ${esc(R[x.id].t)} (${x.srv} Port.)<button data-act="rmExtra" data-i="${i}" aria-label="Entfernen">×</button></span>` : '').join('')}</div>` : '';
  return `<div class="vh"><div><h2>Wocheneinkaufsliste</h2><p class="sub">${weekLabel()} · alles für die Woche: ${pl.days.length} Abendessen (${S.portions} Portionen)${S.kitaOn ? `, ${S.kitaPortions * 5} Vesperboxen` : ''}${S.staplesOn ? ', Grundbedarf' : ''}${ex.length ? `, ${ex.length} Extras` : ''}</p></div></div>
  ${weekTabs()}
  <div class="lhead">
    <button class="btn acc" data-act="pon">${I.cart}An Pon übergeben</button>
    <button class="btn" data-act="share">${I.share}Teilen</button>
    <button class="btn sec" data-act="copy">${I.copy}Kopieren</button>
    <button class="btn sec" data-act="uncheck">Häkchen zurücksetzen</button>
  </div>
  <div class="settings">
    <label><input type="checkbox" data-act="kitaOn" ${S.kitaOn ? 'checked' : ''}> Kita-Vesperboxen (Mo–Fr)</label>
    <label><input type="checkbox" data-act="staplesOn" ${S.staplesOn ? 'checked' : ''}> Grundbedarf (Frühstück, Obst, Getränke)</label>
    <label><input type="checkbox" data-act="altAll" ${S.altAll ? 'checked' : ''}> Bei allen Rezepten milchfreie Alternativen nehmen</label>
  </div>
  ${S.staplesOn ? `<details class="pantry" style="margin-bottom:14px"><summary>Grundbedarf pro Woche anpassen</summary><p class="hint">Was ihr jede Woche unabhängig von den Rezepten braucht. Häkchen entfernen, wenn ihr etwas nicht wollt.</p><div class="stl">${STAPLES.map(([id, amt, why]) => `<label><input type="checkbox" data-act="staple" data-id="${id}" ${S.staples[id] !== false ? 'checked' : ''}> <b>${fmtAmt(amt, ING[id].unit, true)} ${esc(ING[id].name)}</b> <span class="hint">– ${esc(why)}</span></label>`).join('')}</div></details>` : ''}
  ${extras}
  <form class="addf" data-act="addForm"><input id="addIn" placeholder="Eigenen Artikel hinzufügen, z. B. Spülmittel" aria-label="Eigener Artikel" maxlength="80"><button class="btn sm" type="submit">Hinzufügen</button></form>
  <div class="actions addmore"><button class="btn sec sm" data-act="newItem">${I.cam}Mit Foto und Details</button>${S.custom.some(c => c.done) ? `<button class="btn sec sm" data-act="rmDone">Abgehakte eigene Artikel löschen</button>` : ''}</div>
  <p class="legend">${I.edit} Foto und Details <span></span>${I.home} schon zu Hause</p>
  <div class="hint">${done} von ${total} erledigt</div>
  <div class="prog"><i style="width:${total ? done / total * 100 : 0}%"></i></div>
  ${secs || `<div class="empty">${I.cart}<p>Alles erledigt oder zu Hause!</p></div>`}
  ${home.length ? `<details class="pantry"><summary>Habe ich schon zu Hause (${home.length}) – ausgeblendet</summary><p class="hint">Antippen, um wieder in die Liste aufzunehmen.</p><ul>${home.map(e => `<li><button data-act="pantry" data-id="${e.id}">${esc(ING[e.id].name)}</button></li>`).join('')}</ul></details>` : ''}`;
}

const euro = v => v.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
function prodHtml(d) {
  if (!d) return '';
  const chips = [d.prio && 'wichtig', d.brand, d.shop, d.price > 0 && euro(d.price)].filter(Boolean);
  return (chips.length ? `<div class="pchips">${chips.map((c, i) => `<span class="${d.prio && !i ? 'prio' : ''}">${esc(c)}</span>`).join('')}</div>` : '') + (d.note ? `<div class="pnote">${esc(d.note)}</div>` : '');
}
function thumb(k, name) {
  const ph = prodPhoto(k);
  return ph ? `<button class="thumb" data-act="showProd" data-id="${k}" data-n="${esc(name)}" aria-label="Foto von ${esc(name)} ansehen"><img src="${ph}" alt=""></button>` : '';
}
function customLi(c, i) {
  return `<li class="item ${c.done ? 'done' : ''}">
    <button class="ck" data-act="ckCustom" data-i="${i}" aria-pressed="${!!c.done}" aria-label="${esc(c.name)} abhaken"><i>${c.done ? I.check : ''}</i></button>
    <div class="tx" data-act="ckCustom" data-i="${i}">${c.qty ? `<span class="am">${esc(c.qty)}</span>` : ''}<span class="nm">${esc(c.name)}</span><div class="fr">eigener Artikel</div>${prodHtml(c)}</div>
    <div class="acts">${thumb(c.cid, c.name)}<button class="home" data-act="editCustom" data-i="${i}" aria-label="${esc(c.name)}: Foto und Details">${I.edit}</button><button class="home" data-act="rmCustom" data-i="${i}" aria-label="${esc(c.name)} löschen">${I.close}</button></div></li>`;
}
/* ---------- Artikel-Formular: eigene Artikel und Produktangaben zu Rezept-Zutaten ---------- */
let itemKey = null, itemOwn = true;
function openItem(key, d, own, name) {
  itemKey = key; itemOwn = own; formPhoto = null;
  const ph = key && prodPhoto(key);
  $('#layer').insertAdjacentHTML('beforeend', `<div class="fsheet" role="dialog" aria-modal="true" aria-label="Artikel">
  <form class="oform" data-act="itemForm" novalidate>
  <div class="fh"><button type="button" class="round" data-act="closeForm" aria-label="Abbrechen">${I.close}</button><h2>${own ? (key ? 'Artikel bearbeiten' : 'Eigener Artikel') : esc(name)}</h2><button class="btn" type="submit">Speichern</button></div>
  <div class="fphoto item-ph" id="fphoto">${ph ? `<img src="${ph}" alt="">` : `<span>${I.cam}Noch kein Produktfoto</span>`}</div>
  <div class="actions"><label class="btn sec sm" for="fCam">${I.cam}Foto aufnehmen</label><label class="btn sec sm" for="fGal">Aus Galerie</label><button type="button" class="btn sec sm ${ph ? '' : 'hidden'}" id="iRm" data-act="rmItemPhoto">Foto entfernen</button></div>
  <input type="file" id="fCam" accept="image/*" capture="environment" class="hidden"><input type="file" id="fGal" accept="image/*" class="hidden">
  ${own ? `<label class="fl">Artikel *<input id="iN" maxlength="80" value="${esc(d.name || '')}" placeholder="z. B. Spülmittel"></label>
  <div class="fgrid"><label class="fl">Menge<input id="iQ" maxlength="30" value="${esc(d.qty || '')}" placeholder="z. B. 2 Flaschen"></label>
  <label class="fl">Supermarkt-Bereich<select id="iS">${SECTIONS.map(([k, n]) => `<option value="${k}" ${k === (d.sec || 'sonst') ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>` : '<p class="hint" style="margin-top:12px">Foto und Angaben bleiben gespeichert und erscheinen jedes Mal, wenn diese Zutat auf der Liste steht.</p>'}
  <div class="fgrid"><label class="fl">Marke oder Sorte<input id="iB" maxlength="60" value="${esc(d.brand || '')}" placeholder="z. B. sensitiv"></label>
  <label class="fl">Laden<input id="iL" maxlength="40" value="${esc(d.shop || '')}" placeholder="z. B. Drogerie"></label>
  <label class="fl">Preis (€)<input id="iP" inputmode="decimal" maxlength="9" value="${d.price > 0 ? String(d.price).replace('.', ',') : ''}" placeholder="z. B. 1,95"></label></div>
  <label class="fl">Notiz<input id="iO" maxlength="200" value="${esc(d.note || '')}" placeholder="z. B. ohne Duftstoffe, blaue Packung"></label>
  <label class="tchk" style="min-height:44px"><input type="checkbox" id="iW" ${d.prio ? 'checked' : ''}> Wichtig – nicht vergessen</label>
  <p class="ferr" id="fErr" role="alert"></p>
  <div class="actions"><button class="btn" type="submit">Artikel speichern</button><button type="button" class="btn sec" data-act="closeForm">Abbrechen</button></div>
  </form></div>`);
  if (own && !key) $('#iN').focus();
}
function saveItem() {
  const val = id => $(id).value.trim(), err = m => { $('#fErr').textContent = m; $('#fErr').scrollIntoView({ block: 'center' }); };
  if (itemOwn && !val('#iN')) return err('Bitte einen Namen für den Artikel eingeben.');
  const pt = val('#iP').replace(/[€\s]/g, '').replace(',', '.'), price = pt ? Number(pt) : 0;
  if (!(price >= 0 && price < 1e5)) return err('Bitte den Preis als Zahl eingeben, z. B. 1,95.');
  const d = { brand: val('#iB'), shop: val('#iL'), price: Math.round(price * 100) / 100, note: val('#iO'), prio: $('#iW').checked ? 1 : 0 };
  let key = itemKey;
  if (itemOwn) {
    Object.assign(d, { name: val('#iN'), qty: val('#iQ'), sec: $('#iS').value });
    const c = S.custom.find(c => c.cid === key);
    if (c) Object.assign(c, d); else { key = newCid(); S.custom.push({ cid: key, done: false, ...d }); }
  } else if (d.brand || d.shop || d.price || d.note || d.prio) S.prod[key] = d; else delete S.prod[key];
  save();
  let msg = 'Artikel gespeichert';
  try { if (formPhoto) localStorage.setItem(PROD + key, formPhoto); else if (formPhoto === '') localStorage.removeItem(PROD + key); }
  catch (e) { msg = 'Artikel gespeichert, aber das Foto passt nicht mehr in den Speicher.'; }
  closeForm(); render(); toast(msg);
}
const newCid = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
function removeCustom(list) {
  list.forEach(c => { try { localStorage.removeItem(PROD + c.cid); } catch (e) { } });
  S.custom = S.custom.filter(c => !list.includes(c)); save(); render();
}
function viewFavs() {
  const list = S.favs.map(id => R[id]).filter(Boolean);
  return `<div class="vh"><div><h2>Favoriten</h2><p class="sub">${list.length ? `${list.length} Lieblingsgerichte – werden im Wochenplan bevorzugt` : 'Noch keine Favoriten'}</p></div></div>
  ${list.length ? `<div class="grid">${list.map(r => card(r)).join('')}</div>` : `<div class="empty">${I.heart}<p>Tippe auf das Herz bei einem Rezept, um es hier zu sammeln.<br>Favoriten kommen im Wochenplan häufiger dran.</p><a class="btn" href="#rezepte">Rezepte ansehen</a></div>`}`;
}

/* ---------- Detail ---------- */
function vitTip(r) {
  const ids = ingOf(r).map(([id]) => id);
  const fe = ids.filter(id => ING[id].fe), vc = ids.filter(id => ING[id].vc), ca = ids.filter(id => ING[id].ca);
  const nm = id => ING[id].name.split(/[ ,(]/)[0];
  let out = '';
  if (fe.length && vc.length) out += `<p><b>Eisen + Vitamin C:</b> ${vc.map(nm).join(' und ')} ${vc.length > 1 ? 'helfen' : 'hilft'}, das Eisen aus ${fe.map(nm).join(' und ')} besser aufzunehmen.</p>`;
  else if (fe.length) out += `<p><b>Eisen-Tipp:</b> ${fe.map(nm).join(' und ')} ${fe.length > 1 ? 'liefern' : 'liefert'} Eisen. Dazu etwas Vitamin C reichen – z. B. Paprikastreifen, Orangen- oder Mandarinenstücke.</p>`;
  if (ca.length) out += `<p><b>Calcium:</b> steckt hier in ${ca.map(nm).join(', ')}.</p>`;
  return out;
}
function viewDetail(r) {
  const fav = S.favs.includes(r.id), f = detailSrv / r.srv, n = nutrition(r), al = boxAllergens(r);
  const sp = tofuSplit(r, detailSrv), hidden = S.hidden.includes(r.id);
  const swBack = r.sw ? Object.fromEntries(Object.entries(r.sw).map(([a, b]) => [b, a])) : {}, altOn = useAlt(r);
  const altLine = (id, a) => !r.sw ? '' : !altOn && r.sw[id] ? `<br><span class="swl">Alternative (milchfrei): ${fmtAmt(a, ING[r.sw[id]].unit)} ${esc(ING[r.sw[id]].name)}</span>` : altOn && swBack[id] ? `<br><span class="swl">Alternative für ${esc(ING[swBack[id]].name)}</span>` : '';
  const ingLi = ingOf(r).map(([id, amt]) => {
    const g = ING[id], isT = sp && id === sp.tofu, a = isT ? amt * f * (detailSrv - sp.k) / detailSrv : amt * f, ap = approx(g, a);
    if (isT && a <= 0) return `<li><span class="amt">–</span><span><span class="dot" style="background:${g.color}"></span><s>${esc(g.name)}</s> <span class="hint">entfällt – ${sp.kita ? 'Box ohne Tofu' : 'alle essen ohne Tofu'}</span></span></li>`;
    return `<li><span class="amt">${fmtAmt(a, g.unit)}${ap ? `<small>${ap}</small>` : ''}</span><span><span class="dot" style="background:${g.color}"></span>${esc(g.name)}${isT ? ` <span class="hint">für ${nf(detailSrv - sp.k)} ${detailSrv - sp.k === 1 ? 'Portion' : 'Portionen'}</span>` : ''}${altLine(id, a)}${g.alt ? `<br><span class="alt">${I.fridge}${ALT_HINT}</span>` : ''}${g.tip ? `<br><span class="hint">${esc(g.tip)}</span>` : ''}</span></li>`;
  }).join('') + (sp ? (() => { const g = ING[sp.alt[0]], a = sp.alt[1] * sp.k; return `<li class="tofu-li"><span class="amt">${fmtAmt(a, g.unit)}</span><span><span class="dot" style="background:${g.color}"></span>${esc(g.name)} <span class="tag t">${sp.kita ? 'statt Tofu' : 'statt Tofu · ' + tofuWho(sp.k)}</span></span></li>`; })() : '');
  const isK = r.cat === 'kita', tofuOn = isK ? S.kitaNoTofu : S.noTofu;
  const tofuBox = tofuIng(r) ? `<div class="tofu" id="tofuBox"><h4>${I.swap} Ohne Tofu – vegetarische Alternative</h4>
    ${isK ? `<p>Statt Tofu kommt eine andere Eiweiß-Quelle in die Box – kindgerecht zubereitet.</p>
    <label class="tchk"><input type="checkbox" data-act="kitaNoTofu" ${S.kitaNoTofu ? 'checked' : ''}> Vesperboxen ohne Tofu</label>`
    : `<p>Wer keinen Tofu isst, bekommt eine eigene Eiweiß-Beilage. Die anderen essen das Gericht wie gewohnt mit Tofu.</p>
    <div class="set-stp">Personen ohne Tofu <span class="stepper"><button data-act="noTofu" data-v="-1" aria-label="weniger">−</button><b>${S.noTofu}</b><button data-act="noTofu" data-v="1" aria-label="mehr">+</button></span></div>`}
    ${tofuOn ? `<div class="chips wrap" role="group" aria-label="Alternative wählen">${tofuAlts(r).map((x, i) => `<button class="chip" data-act="tofuAlt" data-id="${r.id}" data-i="${i}" aria-pressed="${tofuChoice(r) === x}">${esc(ING[x[0]].name.replace(/ \(.*\)/, ''))}</button>`).join('')}</div>
    <p style="margin:10px 0 0"><b>So geht's:</b> ${esc(tofuChoice(r)[2])}</p><p class="hint" style="margin:6px 0 0">Menge und Einkaufsliste sind schon angepasst${ING[tofuChoice(r)[0]].al ? ` · enthält ${ING[tofuChoice(r)[0]].al.map(a => ALLERGENS[a]).join(', ')}` : ''}.</p>` : `<p class="hint" style="margin:8px 0 0">${isK ? 'Die Box wird mit Tofu gepackt.' : 'Alle essen mit Tofu.'}</p>`}</div>` : '';
  const bas = r.bas.map(([id, amt]) => { const g = ING[id]; return (g.unit === 'Prise' ? '' : fmtAmt(amt * f, g.unit) + ' ') + g.name; }).join(', ');
  const kita = r.cat === 'kita' ? `<div class="kita"><h4>${I.box} Hinweis für die Kita-Vesperbox</h4>
    ${r.own ? '<p style="margin:0 0 6px">Eigenes Rezept – bitte selbst prüfen: milchfrei, ohne zugesetzten Zucker, salzarm, nicht scharf.</p><div class="ok hidden">' : '<div class="ok">'}<span class="pill">milchfrei</span><span class="pill">ohne zugesetzten Zucker</span><span class="pill">salzarm</span><span class="pill">nicht scharf</span><span class="pill">kalt essbar</span></div>
    <p style="margin:10px 0 0"><b>Allergene:</b> ${al.length ? al.map(a => `<span class="pill w">${ALLERGENS[a]}</span>`).join(' ') : 'keine der 14 Hauptallergene'}</p>
    <ul>${(r.safe || []).map(s => `<li>${esc(s)}</li>`).join('')}<li>Ganze Nüsse, ganze Trauben und harte Rohkost vermeiden – Trauben und Kirschtomaten längs vierteln.</li><li>Box mit Kühlakku transportieren.</li></ul></div>`
    : `<p class="hint" style="margin-top:14px"><b>Allergene:</b> ${al.length ? al.map(a => ALLERGENS[a]).join(', ') : 'keine Hauptallergene'}${milchfrei(r) ? ' · milchfrei' : ''}${r.kid ? ' · Kinderportion vor dem Nachsalzen abnehmen' : ''}</p>`;
  const planBtn = r.cat === 'warm' || r.cat === 'kalt' ? `<button class="btn sec" data-act="toPlan" data-id="${r.id}">${I.cal}In den Wochenplan</button>` : r.cat === 'kita' ? `<button class="btn sec" data-act="toKita" data-id="${r.id}">${I.cal}Als Vesperbox planen</button>` : '';
  const nut = [['kcal', n[0], ''], ['Eiweiß', n[1], 'g'], ['Kohlenh.', n[2], 'g'], ['Fett', n[3], 'g'], ['Ballastst.', n[4], 'g'], ['Eisen', n[5], 'mg'], ['Calcium', n[6], 'mg']];
  return `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(r.t)}">
  <div class="top"><button class="round" data-act="closeDetail" aria-label="Zurück">${I.back}</button>
  <button class="round" data-act="fav" data-id="${r.id}" aria-pressed="${fav}" aria-label="Favorit" style="color:#d6336c">${fav ? I.heartF : I.heart}</button></div>
  <div class="dwrap"><div class="hero">${pic(r)}<div class="photo-row"><label class="photo-btn" for="camIn">${I.cam}Foto aufnehmen</label><label class="photo-btn" for="photoIn">Aus Galerie</label>${photoOf(r) ? `<button class="photo-btn" data-act="rmPhoto" data-id="${r.id}">Foto löschen</button>` : ''}</div></div>
  <div class="dbody">
    <span class="tag" style="background:${CATS[r.cat].color};color:#fff">${CATS[r.cat].name}</span>${r.own ? ' <span class="tag o">eigenes Rezept</span>' : r.fam ? ' <span class="tag o">Familienrezept</span>' : ''}
    <h2>${esc(r.t)}</h2><p class="lead">${esc(r.d)}</p>${r.src ? `<p class="hint">${r.src.l ? esc(r.src.l) : 'Quelle'}${r.src.l ? '' : r.img && r.src.foto !== 0 && !getPhoto(r.id) && photoOf(r) ? ' von Rezept und Foto' : ''}: <a href="${esc(r.src.u)}" target="_blank" rel="noopener">${esc(r.src.n)}</a></p>` : ''}
    <div class="tags">${tagHtml(r)}</div>
    <div class="facts">
      <div class="fact"><small>Zeit</small><strong>${r.min} Min</strong></div>
      <div class="fact"><small>Schwierigkeit</small><strong>${r.lvl}</strong></div>
      <div class="fact"><small>${r.cat === 'kita' ? 'Boxen' : 'Portionen'}</small><div class="stepper"><button data-act="srv" data-v="-1" aria-label="Weniger Portionen">−</button><strong id="srv">${nf(detailSrv)}</strong><button data-act="srv" data-v="1" aria-label="Mehr Portionen">+</button></div></div>
    </div>
    ${r.y && r.cat !== 'kita' ? `<p class="hint">Grundrezept (${r.srv} Portionen) ergibt ${esc(r.y)}.</p>` : ''}
    <div class="actions">
      <button class="btn" data-act="cook">${I.play}Schritt für Schritt kochen</button>
      ${planBtn}
      <button class="btn sec" data-act="toList" data-id="${r.id}">${I.cart}Zur Einkaufsliste</button>
      ${r.own ? `<button class="btn sec" data-act="editOwn" data-id="${r.id}">${I.edit}Bearbeiten</button><button class="btn sec" data-act="delOwn" data-id="${r.id}">${I.close}Löschen</button>` : hidden ? `<button class="btn acc" data-act="unhide" data-id="${r.id}">Wiederherstellen</button>` : `<button class="btn sec" data-act="hide" data-id="${r.id}">${I.close}Löschen (mag ich nicht)</button>`}
    </div>
    ${hidden ? `<div class="note acc">${I.info}<p>Dieses Rezept hast du gelöscht. Es wird nicht mehr angezeigt oder eingeplant, bis du es wiederherstellst.</p></div>` : ''}
    ${kita}
    <h3 class="sec-h">Zutaten <span class="hint">für ${nf(detailSrv)} ${r.cat === 'kita' ? (detailSrv === 1 ? 'Box' : 'Boxen') : detailSrv === 1 ? 'Portion' : 'Portionen'}</span></h3>
    ${r.sw ? `<div class="chips wrap swc" role="group" aria-label="Zutaten wählen"><button class="chip" data-act="useAlt" data-id="${r.id}" data-v="0" aria-pressed="${!altOn}">Original</button><button class="chip" data-act="useAlt" data-id="${r.id}" data-v="1" aria-pressed="${altOn}">Milchfreie Alternative</button></div>` : ''}
    <ul class="ings">${ingLi}</ul>
    ${bas ? `<p class="bas"><b>Außerdem:</b> ${esc(bas)}</p>` : ''}
    ${tofuBox}
    <h3 class="sec-h">Zubereitung</h3>
    ${altOn ? `<p class="hint">Im Text stehen die Originalzutaten. Nimm stattdessen: ${Object.entries(r.sw).map(([a, b]) => `${esc(ING[a].name)} → ${esc(ING[b].name)}`).join(' · ')}.</p>` : ''}
    <ol class="steps">${stepsOf(r, f).map(s => `<li><span>${esc(s)}</span></li>`).join('')}</ol>
    <h3 class="sec-h">Nährwerte pro ${r.cat === 'kita' ? 'Box' : 'Portion'} <span class="hint">(grob geschätzt${ingOf(r).some(([id]) => !ING[id].n) ? ', nur bekannte Zutaten' : ''})</span></h3>
    <div class="nut">${nut.map(([l, v, u]) => `<div><strong>${nf(v, u === 'mg' && v < 10 ? 1 : 0)}${u ? ' ' + u : ''}</strong><small>${l}</small></div>`).join('')}</div>
    <div class="note" style="margin-top:14px">${I.bulb}<div>${vitTip(r) || '<p>Dazu passt ein Glas calciumreiches Mineralwasser.</p>'}</div></div>
  </div></div></div>`;
}

/* ---------- Eigene Rezepte: Formular ---------- */
const UNITS = [['g', 'g'], ['ml', 'ml'], ['Stk', 'Stück'], ['EL', 'EL'], ['TL', 'TL'], ['Zehe', 'Zehe'], ['Prise', 'Prise'], ['bed', 'nach Bedarf']];
let formPhoto = null, formId = null;
function rowHtml(x = {}) {
  const u = x.unit || 'g', s = x.sec || 'obst';
  return `<div class="irow"><input class="in-n" list="ingList" placeholder="Zutat, z. B. Möhren" value="${esc(x.name || '')}" aria-label="Zutat" maxlength="60">
  <input class="in-a" inputmode="decimal" placeholder="Menge" value="${x.amt != null && u !== 'bed' ? esc(String(x.amt).replace('.', ',')) : ''}" aria-label="Menge">
  <select class="in-u" aria-label="Einheit">${UNITS.map(([k, n]) => `<option value="${k}" ${k === u ? 'selected' : ''}>${n}</option>`).join('')}</select>
  <select class="in-s" aria-label="Supermarkt-Bereich">${SECTIONS.map(([k, n]) => `<option value="${k}" ${k === s ? 'selected' : ''}>${n}</option>`).join('')}</select>
  <button type="button" class="rm" data-act="rmRow" aria-label="Zutat entfernen">${I.close}</button></div>`;
}
function openForm(r) {
  formId = r ? r.id : null; formPhoto = null;
  const e = r || { cat: CATS[S.f.cat] ? S.f.cat : 'warm', srv: 3, min: 20, lvl: 'leicht', p: 'sonstige', kid: 1, prep: 0, ing: [], st: [], al: [], t: '', d: '' };
  const rows = e.ing.length ? e.ing.map(([id, amt]) => ({ name: ING[id].name, amt, unit: ING[id].unit, sec: ING[id].sec })) : [{}, {}, {}];
  const ph = r && photoOf(r);
  $('#layer').insertAdjacentHTML('beforeend', `<div class="fsheet" role="dialog" aria-modal="true" aria-label="Eigenes Rezept">
  <form class="oform" data-act="ownForm" novalidate>
  <div class="fh"><button type="button" class="round" data-act="closeForm" aria-label="Abbrechen">${I.close}</button><h2>${r ? 'Rezept bearbeiten' : 'Eigenes Rezept'}</h2><button class="btn" type="submit">Speichern</button></div>
  <div class="fphoto" id="fphoto">${ph ? `<img src="${ph}" alt="">` : `<span>${I.cam}Noch kein Foto</span>`}</div>
  <div class="actions"><label class="btn sec sm" for="fCam">${I.cam}Foto aufnehmen</label><label class="btn sec sm" for="fGal">Aus Galerie</label></div>
  <input type="file" id="fCam" accept="image/*" capture="environment" class="hidden"><input type="file" id="fGal" accept="image/*" class="hidden">
  <label class="fl">Titel *<input id="fT" required maxlength="80" value="${esc(e.t)}" placeholder="z. B. Omas Gemüsesuppe"></label>
  <label class="fl">Kurzbeschreibung<input id="fD" maxlength="160" value="${esc(e.d)}" placeholder="Was macht das Gericht aus?"></label>
  <div class="fgrid">
    <label class="fl">Kategorie<select id="fCat">${Object.entries(CATS).map(([k, c]) => `<option value="${k}" ${k === e.cat ? 'selected' : ''}>${c.name}</option>`).join('')}</select></label>
    <label class="fl">Eiweißquelle<select id="fP">${Object.entries(PROTEIN).map(([k, n]) => `<option value="${k}" ${k === e.p ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <label class="fl">Zeit (Min)<input id="fMin" type="number" min="1" max="600" inputmode="numeric" value="${e.min}"></label>
    <label class="fl">Portionen<input id="fSrv" type="number" min="1" max="24" inputmode="numeric" value="${e.srv}"></label>
    <label class="fl">Schwierigkeit<select id="fLvl">${['leicht', 'mittel', 'aufwendig'].map(l => `<option ${l === e.lvl ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
  </div>
  <div class="fchk"><label><input type="checkbox" id="fKid" ${e.kid ? 'checked' : ''}> kindgerecht</label><label><input type="checkbox" id="fPrep" ${e.prep ? 'checked' : ''}> meal-prep-geeignet</label></div>
  <h3 class="sec-h">Zutaten</h3>
  <p class="hint">Bekannte Zutaten werden vorgeschlagen – dann stimmen Supermarkt-Bereich und Nährwerte automatisch.</p>
  <div id="rows">${rows.map(rowHtml).join('')}</div>
  <button type="button" class="btn sec sm" data-act="addRow">+ Zutat</button>
  <h3 class="sec-h">Zubereitung</h3>
  <label class="fl">Ein Schritt pro Zeile *<textarea id="fSt" rows="7" placeholder="Gemüse waschen und schneiden.&#10;Öl in der Pfanne erhitzen …">${esc(e.st.join('\n'))}</textarea></label>
  <h3 class="sec-h">Allergene</h3>
  <p class="hint">Bei bekannten Zutaten werden Allergene automatisch erkannt. Hier zusätzlich ankreuzen, was sonst noch enthalten ist.</p>
  <div class="fchk">${Object.entries(ALLERGENS).map(([k, n]) => `<label><input type="checkbox" class="fAl" value="${k}" ${(e.al || []).includes(k) ? 'checked' : ''}> ${n}</label>`).join('')}</div>
  <p class="hint" style="margin-top:14px">Bitte nur vegetarische Rezepte eintragen. Enthält ein Rezept Milch, bitte oben als Allergen ankreuzen. Eigene Rezepte werden nur auf diesem Gerät gespeichert.</p>
  <div class="actions"><button class="btn" type="submit">Rezept speichern</button><button type="button" class="btn sec" data-act="closeForm">Abbrechen</button></div>
  <div id="fErr" class="ferr" role="alert"></div>
  </form>
  <datalist id="ingList">${[...new Set(Object.values(ING).filter(g => !g.own).map(g => g.name))].map(n => `<option value="${esc(n)}">`).join('')}</datalist></div>`);
  document.body.style.overflow = 'hidden';
  $('#fT').focus();
}
function closeForm() { const f = $('#layer .fsheet'); if (f) f.remove(); if (!detail) document.body.style.overflow = ''; }
const catByName = name => Object.values(ING).find(g => !g.own && g.name.toLowerCase() === name.toLowerCase());
const slug = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40);
function saveForm() {
  const err = m => { $('#fErr').textContent = m; $('#fErr').scrollIntoView({ block: 'center' }); };
  const t = $('#fT').value.trim(); if (!t) return err('Bitte einen Titel eingeben.');
  const ing = [], fx = {};
  for (const row of document.querySelectorAll('#rows .irow')) {
    const name = row.querySelector('.in-n').value.trim(); if (!name) continue;
    const unit = row.querySelector('.in-u').value, sec = row.querySelector('.in-s').value;
    let amt = parseFloat(row.querySelector('.in-a').value.replace(',', '.'));
    if (unit === 'bed') amt = 1; else if (!(amt > 0)) { if (unit === 'Prise') amt = 1; else return err(`Bitte eine Menge für „${name}“ angeben (oder „nach Bedarf“ wählen).`); }
    const c = catByName(name);
    let id;
    if (c && c.unit === unit) id = c.id;
    else { id = 'u_' + slug(name) + '_' + unit; fx[id] = { name, unit, sec }; }
    ing.push([id, amt]);
  }
  if (!ing.length) return err('Bitte mindestens eine Zutat eintragen.');
  const st = $('#fSt').value.split('\n').map(s => s.trim()).filter(Boolean);
  if (!st.length) return err('Bitte mindestens einen Zubereitungsschritt eintragen.');
  const r = {
    id: formId || 'u' + Date.now().toString(36), own: 1, cat: $('#fCat').value, t: t.slice(0, 80), d: $('#fD').value.trim().slice(0, 160),
    min: Math.max(1, Math.min(600, parseInt($('#fMin').value) || 20)), lvl: $('#fLvl').value, srv: Math.max(1, Math.min(24, parseInt($('#fSrv').value) || 3)),
    p: $('#fP').value, kid: $('#fKid').checked ? 1 : 0, prep: $('#fPrep').checked ? 1 : 0, sea: ['all'],
    ing, bas: [], st, fx, al: [...document.querySelectorAll('.fAl:checked')].map(x => x.value), created: formId ? (R[formId].created || Date.now()) : Date.now()
  };
  if (formId && R[formId] && R[formId].sw) { const k = Object.entries(R[formId].sw).filter(([a]) => ing.some(([id]) => id === a)); if (k.length) r.sw = Object.fromEntries(k); }
  if (r.cat === 'kita') r.y = '1 Vesperbox';
  for (const k of ['img', 'src']) if (formId && R[formId] && R[formId][k]) r[k] = R[formId][k];
  if (formId && R[formId] && R[formId].vk && R[formId].cat === r.cat) r.vk = R[formId].vk;
  if (formId && R[formId] && R[formId].cat !== r.cat) {
    // Kategorie geändert: aus beiden Wochen nehmen, damit warm/kalt/Kita stimmen
    for (const pl of plans()) {
      pl.days.forEach((d, i) => { if (d === r.id) pickDay(i, pl); });
      pl.kita.forEach((d, i) => { if (d === r.id) pickKita(i, pl); });
    }
  }
  const { v, ...store } = r;
  const i = S.own.findIndex(x => x.id === r.id);
  if (i >= 0) S.own[i] = store; else S.own.push(store);
  registerOwn(r); save();
  if (formPhoto) { try { localStorage.setItem('familienrezeptbuch.foto.' + r.id, formPhoto); } catch (e2) { toast('Rezept gespeichert, Foto war zu groß für den Speicher.'); } }
  closeForm();
  toast(formId ? 'Rezept aktualisiert' : 'Eigenes Rezept gespeichert');
  if (detail === r.id) { detailSrv = r.cat === 'warm' || r.cat === 'kalt' ? S.portions : r.srv; render(); } else { lastView = view; location.hash = 'rezept-' + r.id; }
}
function deleteOwn(id) {
  S.own = S.own.filter(x => x.id !== id);
  S.favs = S.favs.filter(x => x !== id);
  const i = RECIPES.findIndex(r => r.id === id); if (i >= 0) RECIPES.splice(i, 1);
  cleanPlan();
  delete R[id];
  try { localStorage.removeItem('familienrezeptbuch.foto.' + id); } catch (e) { }
  save(); closeModal(); toast('Rezept gelöscht');
  if (detail === id) { detail = null; location.hash = lastView || 'rezepte'; }
  render();
}
function compress(file, cb, max = 800) {
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => {
    const k = Math.min(1, max / img.width, max * 1.5 / img.height), w = Math.round(img.width * k), h = Math.round(img.height * k);
    const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(url); cb(c.toDataURL('image/jpeg', 0.72));
  };
  img.onerror = () => toast('Bild konnte nicht gelesen werden.');
  img.src = url;
}

/* ---------- Kochmodus ---------- */
let cookStep = 0;
function viewCook(r) {
  const f = detailSrv / r.srv, st = stepsOf(r, f), n = st.length; if (cookStep >= n) cookStep = n - 1;
  return `<div class="cook" role="dialog" aria-modal="true" aria-label="Kochmodus">
  <div class="ch"><b>${esc(r.t)}</b><button class="round" data-act="closeCook" aria-label="Kochmodus schließen">${I.close}</button></div>
  <div class="bar"><i style="width:${(cookStep + 1) / n * 100}%"></i></div>
  <div class="mid"><div class="hint">Schritt ${cookStep + 1} von ${n}</div><div class="num">${cookStep + 1}</div><div class="txt">${esc(st[cookStep])}</div>
  <details><summary>Zutaten anzeigen (${nf(detailSrv)} Portionen)</summary><ul>${ingOf(r).map(([id, amt]) => `<li>${fmtAmt(amt * f, ING[id].unit)} ${esc(ING[id].name)}</li>`).join('')}</ul></details></div>
  <div class="nav"><button class="btn sec" data-act="cookPrev" ${cookStep === 0 ? 'disabled style="opacity:.4"' : ''}>Zurück</button>
  ${cookStep < n - 1 ? '<button class="btn" data-act="cookNext">Weiter</button>' : '<button class="btn acc" data-act="closeCook">Fertig – guten Appetit!</button>'}</div></div>`;
}

/* ---------- Modal & Toast ---------- */
function modal(html) { $('#layer').insertAdjacentHTML('beforeend', `<div class="modal" data-act="modalBg"><div class="box" role="dialog" aria-modal="true">${html}</div></div>`); }
function closeModal() { const m = $('#layer .modal'); if (m) m.remove(); }
let tt;
function toast(msg) { let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); } t.textContent = msg; clearTimeout(tt); tt = setTimeout(() => t.remove(), 2600); }

/* ---------- Haupt-Render ---------- */
function render() {
  const main = $('#main');
  const html = { rezepte: viewRecipes, wochenplan: viewPlan, einkauf: viewList, favoriten: viewFavs }[view]();
  main.innerHTML = html;
  const sh = $('#layer .sheet'); if (sh) $('#layer').dataset.scroll = sh.scrollTop;
  document.querySelectorAll('nav.bottom a').forEach(a => { if (a.dataset.v === view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  renderDetail();
}
function renderDetail() {
  const layer = $('#layer');
  layer.querySelectorAll('.sheet,.cook').forEach(e => e.remove());
  if (detail) {
    const keep = layer.dataset.scroll;
    layer.insertAdjacentHTML('afterbegin', viewDetail(R[detail]));
    if (keep) $('.sheet', layer).scrollTop = +keep;
    if (cookStep >= 0 && layer.dataset.cook === '1') layer.insertAdjacentHTML('beforeend', viewCook(R[detail]));
    document.body.style.overflow = 'hidden';
  } else document.body.style.overflow = '';
}
function rerenderDetail() { const sh = $('#layer .sheet'); $('#layer').dataset.scroll = sh ? sh.scrollTop : 0; renderDetail(); }

function route() {
  if (!S.next || S.next.week !== ymd(nextMonday())) rollWeeks();
  const h = location.hash.slice(1);
  if (h.startsWith('rezept-') && R[h.slice(7)]) {
    const id = h.slice(7);
    if (detail !== id) {
      detail = id; $('#layer').dataset.scroll = 0; $('#layer').dataset.cook = '0';
      const r = R[id];
      detailSrv = (r.cat === 'warm' || r.cat === 'kalt') ? S.portions : r.cat === 'kita' ? S.kitaPortions : r.srv;
    }
    if (!$('#main .vh')) render(); else renderDetail();
    return;
  }
  detail = null;
  view = ['rezepte', 'wochenplan', 'einkauf', 'favoriten'].includes(h) ? h : 'rezepte';
  render();
  window.scrollTo(0, 0);
}
let lastView = 'rezepte';
function openRecipe(id) { lastView = view; location.hash = 'rezept-' + id; }
function closeDetail() { location.hash = lastView || view; }

/* ---------- Events ---------- */
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act, id = el.dataset.id;
  if (act === 'modalBg' && e.target !== el) return;
  switch (act) {
    case 'open': if (e.target.closest('.fav')) return; openRecipe(id); break;
    case 'fav': {
      e.stopPropagation();
      const i = S.favs.indexOf(id); if (i >= 0) S.favs.splice(i, 1); else S.favs.push(id);
      save(); toast(i >= 0 ? 'Aus Favoriten entfernt' : 'Als Favorit gemerkt – wird bevorzugt eingeplant');
      render(); break;
    }
    case 'toggleFilter': showFilter = !showFilter; render(); break;
    case 'cat': S.f.cat = el.dataset.v; save(); render(); break;
    case 'time': S.f.time = +el.dataset.v; save(); render(); break;
    case 'flag': S.f[el.dataset.v] = !S.f[el.dataset.v]; save(); render(); break;
    case 'noal': { const v = el.dataset.v, i = S.f.no.indexOf(v); if (i >= 0) S.f.no.splice(i, 1); else S.f.no.push(v); save(); render(); break; }
    case 'resetFilter': S.f = structuredClone(DEF.f); S.q = ''; save(); render(); break;
    case 'newWeek': newWeek(); render(); toast(wk ? 'Nächste Woche neu geplant' : 'Neuer Wochenplan erstellt'); break;
    case 'wk': wk = +el.dataset.v; render(); break;
    case 'swap': swapDay(+el.dataset.i); break;
    case 'swapKita': swapKita(+el.dataset.i); break;
    case 'por': S.portions = Math.min(12, Math.max(1, S.portions + +el.dataset.v)); save(); render(); break;
    case 'kpor': S.kitaPortions = Math.min(8, Math.max(1, S.kitaPortions + +el.dataset.v)); save(); render(); break;
    case 'check': CK()[id] = !CK()[id]; save(); render(); break;
    case 'pantry': S.pantry[id] = !S.pantry[id]; if (!S.pantry[id]) delete S.pantry[id]; save(); render(); toast(S.pantry[id] ? `${ING[id].name}: zu Hause – ausgeblendet` : `${ING[id].name} wieder auf der Liste`); break;
    case 'uncheck': P().checked = {}; S.custom.forEach(c => c.done = false); save(); render(); break;
    case 'rmExtra': P().extras.splice(+el.dataset.i, 1); save(); render(); break;
    case 'copy': copyText(listText(buildList())); break;
    case 'share': {
      const t = listText(buildList());
      if (navigator.share) { try { await navigator.share({ title: 'Einkaufsliste', text: t }); break; } catch (err) { if (err && err.name === 'AbortError') break; } }
      copyText(t); break;
    }
    case 'closeDetail': closeDetail(); break;
    case 'srv': detailSrv = Math.min(24, Math.max(1, detailSrv + +el.dataset.v)); rerenderDetail(); break;
    case 'cook': cookStep = 0; $('#layer').dataset.cook = '1'; rerenderDetail(); break;
    case 'cookNext': cookStep++; rerenderDetail(); break;
    case 'cookPrev': cookStep = Math.max(0, cookStep - 1); rerenderDetail(); break;
    case 'closeCook': $('#layer').dataset.cook = '0'; rerenderDetail(); break;
    case 'toPlan': {
      const r = R[id];
      modal(`<h3>An welchem Tag?</h3><p class="hint">„${esc(r.t)}“ ersetzt das Gericht an diesem Tag.</p>${[S.plan, S.next].map((pl, w) => `<h4 class="pick-h">${w ? 'Nächste Woche' : 'Diese Woche'} <span class="hint">ab ${shortDate(parseYmd(pl.week))}</span></h4><div class="pick">${pl.days.map((d, i) => `<button data-act="setDay" data-id="${id}" data-w="${w}" data-i="${i}"><b>${DAYS[i]}</b><span>${esc(R[d].t)}${R[d].cat !== r.cat ? ' · ' + CATS[R[d].cat].short : ''}</span></button>`).join('')}</div>`).join('')}<div class="actions"><button class="btn sec" data-act="closeModal">Abbrechen</button></div>`);
      break;
    }
    case 'setDay': {
      const w = +el.dataset.w, i = +el.dataset.i, days = (w ? S.next : S.plan).days, j = days.indexOf(id);
      if (j >= 0) days[j] = days[i];
      days[i] = id; wk = w; save(); closeModal();
      toast(`${w ? 'Nächste Woche, ' : ''}${DAYS[i]}: ${R[id].t}${R[id].cat !== PATTERN[i] ? ' – Tipp: warm und kalt abwechseln' : ''}`); render(); break;
    }
    case 'toKita': {
      modal(`<h3>Vesperbox an welchem Tag?</h3>${[S.plan, S.next].map((pl, w) => `<h4 class="pick-h">${w ? 'Nächste Woche' : 'Diese Woche'} <span class="hint">ab ${shortDate(parseYmd(pl.week))}</span></h4><div class="pick">${pl.kita.map((d, i) => `<button data-act="setKita" data-id="${id}" data-w="${w}" data-i="${i}"><b>${DAYS[i]}</b><span>${esc(R[d].t)}</span></button>`).join('')}</div>`).join('')}<div class="actions"><button class="btn sec" data-act="closeModal">Abbrechen</button></div>`);
      break;
    }
    case 'setKita': { const w = +el.dataset.w, i = +el.dataset.i, k = (w ? S.next : S.plan).kita, j = k.indexOf(id); if (j >= 0) k[j] = k[i]; k[i] = id; wk = w; save(); closeModal(); toast(`Vesperbox ${w ? 'nächste Woche, ' : ''}${DAYS[i]}: ${R[id].t}`); render(); break; }
    case 'toList': (P().extras || (P().extras = [])).push({ id, srv: detailSrv }); save(); toast(`${R[id].t} (${detailSrv} Port.) zur Einkaufsliste ${wk ? 'der nächsten Woche' : 'dieser Woche'} hinzugefügt`); break;
    case 'closeModal': closeModal(); break;
    case 'newOwn': openForm(); break;
    case 'editOwn': openForm(R[id]); break;
    case 'closeForm': closeForm(); break;
    case 'addRow': { $('#rows').insertAdjacentHTML('beforeend', rowHtml()); const ins = document.querySelectorAll('#rows .in-n'); ins[ins.length - 1].focus(); break; }
    case 'rmRow': { const rows = document.querySelectorAll('#rows .irow'); if (rows.length > 1) el.closest('.irow').remove(); else el.closest('.irow').querySelectorAll('input').forEach(x => x.value = ''); break; }
    case 'delOwn': modal(`<h3>Rezept löschen?</h3><p>„${esc(R[id].t)}“ wird von diesem Gerät gelöscht und aus Wochenplan und Favoriten entfernt.</p><div class="actions"><button class="btn acc" data-act="delOwnYes" data-id="${id}">Ja, löschen</button><button class="btn sec" data-act="closeModal">Abbrechen</button></div>`); break;
    case 'delOwnYes': deleteOwn(id); break;
    case 'hide': modal(`<h3>Rezept löschen?</h3><p>„${esc(R[id].t)}“ verschwindet aus der Rezeptliste, dem Wochenplan und den Favoriten und wird nicht mehr eingeplant.</p><p class="hint">Du kannst es jederzeit unter Rezepte → „Gelöschte Rezepte“ wiederherstellen.</p><div class="actions"><button class="btn acc" data-act="hideYes" data-id="${id}">Ja, löschen</button><button class="btn sec" data-act="closeModal">Abbrechen</button></div>`); break;
    case 'hideYes': hideRecipe(id); break;
    case 'unhide': unhideRecipe(id); toast('Rezept wiederhergestellt'); render(); break;
    case 'unhideList': unhideRecipe(id); toast(`„${R[id].t}“ wiederhergestellt`); render(); break;
    case 'unhideAll': [...S.hidden].forEach(unhideRecipe); toast('Alle Rezepte wiederhergestellt'); render(); break;
    case 'noTofu': S.noTofu = Math.min(Math.max(0, S.noTofu + +el.dataset.v), 12); save(); render(); break;
    case 'tofuAlt': S.tofuAlt[id] = +el.dataset.i; save(); render(); break;
    case 'staple': return;
    case 'useAlt': S.alt[id] = el.dataset.v === '1'; save(); render(); break;
    case 'ckCustom': { const c = S.custom[+el.dataset.i]; c.done = !c.done; save(); render(); break; }
    case 'rmCustom': { const c = S.custom[+el.dataset.i]; removeCustom([c]); toast(`„${c.name}“ gelöscht`); break; }
    case 'rmDone': removeCustom(S.custom.filter(c => c.done)); toast('Abgehakte eigene Artikel gelöscht'); break;
    case 'newItem': { const n = $('#addIn').value.trim(), c = catByName(n); openItem(null, { name: n, sec: c ? c.sec : 'sonst' }, true); break; }
    case 'editCustom': { const c = S.custom[+el.dataset.i]; openItem(c.cid, c, true); break; }
    case 'editProd': openItem(id, S.prod[id] || {}, false, ING[id].name); break;
    case 'rmItemPhoto': formPhoto = ''; $('#fphoto').innerHTML = `<span>${I.cam}Noch kein Produktfoto</span>`; el.classList.add('hidden'); break;
    case 'showProd': modal(`<h3>${esc(el.dataset.n)}</h3><img class="bigph" src="${prodPhoto(id)}" alt="Produktfoto: ${esc(el.dataset.n)}"><div class="actions"><button class="btn" data-act="closeModal">Schließen</button></div>`); break;
    case 'rmPhoto': if (!getPhoto(id) && R[id].img) { delete R[id].img; const o = S.own.find(x => x.id === id); if (o) delete o.img; save(); }
      try { localStorage.removeItem('familienrezeptbuch.foto.' + id); } catch (err) { } toast('Foto gelöscht'); render(); break;
    case 'pon': {
      const t = ponText(buildList());
      if (!t) { toast('Die Liste ist leer – alles erledigt.'); break; }
      let shared = false;
      if (navigator.share) { try { await navigator.share({ text: t }); shared = true; } catch (err) { if (err && err.name === 'AbortError') break; } }
      if (shared) break;
      let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch (err) { }
      const n = t.split('\n').length;
      modal(`<h3>An Pon übergeben</h3>
        <p>${ok ? `<b>${n} Artikel sind kopiert</b> – je Artikel eine Zeile.` : 'Text unten markieren und kopieren – je Artikel eine Zeile.'}</p>
        <ol style="padding-left:20px;margin:8px 0 12px"><li>Pon öffnen und eure Einkaufsliste wählen.</li><li>Ins Eingabefeld für neue Artikel tippen und <b>Einfügen</b> wählen.</li><li>Fertig – jetzt in Pon einkaufen und abhaken.</li></ol>
        <p class="hint">Falls Pon alles in einen Artikel packt: Pon unterstützt das Einfügen mehrerer Zeilen dann nicht – nutze stattdessen „Kopieren“ und füge die Artikel einzeln ein oder diktiere sie.</p>
        <textarea readonly style="width:100%;min-height:30vh;font:15px/1.5 inherit;border-radius:12px;padding:10px;border:1px solid var(--line);background:var(--soft)">${esc(t)}</textarea>
        <div class="actions"><button class="btn" data-act="ponCopy">${I.copy}Nochmal kopieren</button><button class="btn sec" data-act="closeModal">Schließen</button></div>`);
      break;
    }
    case 'ponCopy': try { await navigator.clipboard.writeText(ponText(buildList())); toast('Kopiert – jetzt in Pon einfügen'); } catch (err) { const ta = $('#layer .modal textarea'); if (ta) { ta.focus(); ta.select(); } toast('Bitte Text markieren und kopieren'); } break;
    case 'modalBg': closeModal(); break;
  }
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.act === 'preferFav') { S.preferFav = el.checked; save(); }
  if (el.dataset.act === 'kitaOn') { S.kitaOn = el.checked; save(); render(); }
  if (el.dataset.act === 'kitaNoTofu') { S.kitaNoTofu = el.checked; save(); render(); }
  if (el.dataset.act === 'altAll') { S.altAll = el.checked; S.alt = {}; save(); render(); }
  if (el.dataset.act === 'staplesOn') { S.staplesOn = el.checked; save(); render(); }
  if (el.dataset.act === 'staple') { S.staples[el.dataset.id] = el.checked; save(); render(); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'q') { S.q = e.target.value; save(); $('#results').innerHTML = resultsHtml(); }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('#layer .modal')) closeModal();
  else if ($('#layer .fsheet')) closeForm();
  else if ($('#layer').dataset.cook === '1' && detail) { $('#layer').dataset.cook = '0'; rerenderDetail(); }
  else if (detail) closeDetail();
});
function onPhoto(e) {
  const file = e.target.files[0]; if (!file || !detail) return;
  const id = detail;
  compress(file, data => {
    try { localStorage.setItem('familienrezeptbuch.foto.' + id, data); toast('Foto gespeichert'); }
    catch (err) { toast('Foto konnte nicht gespeichert werden (Speicher voll).'); }
    e.target.value = ''; render();
  });
}
document.addEventListener('change', e => {
  if (e.target.id !== 'fCam' && e.target.id !== 'fGal') return;
  const file = e.target.files[0]; if (!file) return;
  compress(file, data => { formPhoto = data; $('#fphoto').innerHTML = `<img src="${data}" alt="">`; if ($('#iRm')) $('#iRm').classList.remove('hidden'); e.target.value = ''; }, $('#iRm') ? 500 : 800);
});
document.addEventListener('input', e => {
  if (!e.target.classList.contains('in-n')) return;
  const c = catByName(e.target.value.trim()); if (!c) return;
  const row = e.target.closest('.irow');
  row.querySelector('.in-u').value = c.unit === 'l' ? 'ml' : c.unit;
  row.querySelector('.in-s').value = c.sec;
});
$('#photoIn').addEventListener('change', onPhoto);
$('#camIn').addEventListener('change', onPhoto);
document.addEventListener('submit', e => {
  if (e.target.dataset.act === 'itemForm') { e.preventDefault(); saveItem(); return; }
  if (e.target.dataset.act === 'ownForm') { e.preventDefault(); saveForm(); return; }
  if (e.target.dataset.act !== 'addForm') return;
  e.preventDefault();
  const v = $('#addIn').value.trim(); if (!v) return;
  const kc = catByName(v);
  S.custom.push({ cid: newCid(), name: v.slice(0, 80), sec: kc ? kc.sec : 'sonst', done: false }); save(); render();
  const inp = $('#addIn'); if (inp) inp.focus();
});
window.addEventListener('hashchange', route);

rollWeeks();
if (S.hidden.length) { cleanPlan(); save(); }
route();
}

/* Gezeichnete Gericht-Illustrationen (SVG, Draufsicht) – pro Rezept aus r.v erzeugt */
const PICS = (() => {
  const f = n => (+n).toFixed(1);
  function rng(seed) { let a = seed || 1; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function hash(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

  // Aussehen je Zutat: [Form, Farbe, Zweitfarbe, Größe]
  const LOOK = {
    brokkoli: ['floret', '#3a8f3a', '#86c46a', 26], paprika: ['dice', '#e63b2e', '#f47466', 17],
    zucchini: ['ring', '#4f8a2f', '#dcefb6', 22], spinat: ['leaf', '#2e6b30', '#5aa05a', 26], tkspinat: ['leaf', '#24592a', '#4f9150', 24],
    gruenkohl: ['leaf', '#2f5d2f', '#5c8c4c', 28], tomate: ['quarter', '#d9442b', '#f38c72', 24], kirschtomaten: ['quarter', '#e0392b', '#f5a08a', 20],
    gurke: ['ring', '#5e9a2e', '#e3f2c4', 22], moehre: ['ring', '#f28c28', '#f9b866', 18], fruehl: ['ring', '#7cb342', '#eaf5cf', 10],
    zwiebel: ['ring', '#e6d6b4', '#f8f1e2', 16], avocado: ['dice', '#9cbd57', '#cfe08f', 18], banane: ['ring', '#f0dc94', '#fbf3d2', 22],
    apfel: ['slice', '#c0392b', '#f7ecc8', 28], birne: ['slice', '#b3ae45', '#f5f1cf', 28], kartoffel: ['dice', '#e2bd6f', '#f1d9a2', 22],
    suesskart: ['dice', '#ef8f3b', '#f6b06c', 20], kicher: ['dot', '#dcae5e', '#f2d79f', 17], kidney: ['bean', '#8b2e2e', '#b95a5a', 18],
    weiss: ['bean', '#eee4cc', '#fffaf0', 18], schwarz: ['bean', '#3a3540', '#6b6375', 16], mais: ['dot', '#f7d046', '#fde68a', 11],
    linsenrot: ['dot', '#e4774b', '#f1a07c', 8], linsendose: ['dot', '#8d6748', '#b08a68', 9], tofu: ['dice', '#f6edd2', '#e6c070', 20],
    raeuchertofu: ['dice', '#b08d57', '#d1ad75', 20], ei: ['eggq', '#ffffff', '#f2c230', 26], beeren: ['berry', '#8e2c5f', '#3b4a8f', 15],
    heidelbeeren: ['berry', '#3b4a8f', '#5a6ab0', 14], trauben: ['grape', '#9b6bc0', '#c9a8e0', 18], erdbeeren: ['straw', '#e8364f', '#fbe36b', 22],
    mandarine: ['seg', '#f39c12', '#f9c36a', 24], kiwi: ['kiwi', '#7fae2f', '#f4f1d0', 26], hafer: ['flake', '#d9bf8c', '#efe0c0', 9],
    erbsen: ['dot', '#6ab04c', '#9bd27f', 10], mandeln: ['dot', '#dcc39a', '#efe0c0', 8],
    salat: ['leaf', '#8bc34a', '#c5e1a5', 30], champignons: ['mush', '#e8dcc8', '#b59b7a', 22], kuerbis: ['dice', '#ef8a2a', '#f6b26b', 20],
    radieschen: ['ring', '#d6336c', '#fbeef2', 16], rotebete: ['dice', '#8e1f4a', '#b5476f', 18], edamame: ['bean', '#7cb342', '#a5d46a', 16],
    sojagranulat: ['dot', '#8a5a2b', '#a87a4a', 9], ei_scr: ['blob', '#f6d55c', '#fbe7a1', 20]
  };

  function shape(id, x, y, rot, rand, scale = 1) {
    const L = LOOK[id]; if (!L) return '';
    let [k, c, c2, s] = L; s *= scale;
    const g = inner => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">${inner}</g>`;
    const h = s / 2;
    switch (k) {
      case 'dice': return g(`<rect x="${f(-h)}" y="${f(-h)}" width="${f(s)}" height="${f(s)}" rx="${f(s * .22)}" fill="${c}" stroke="rgba(0,0,0,.12)"/><rect x="${f(-h + s * .15)}" y="${f(-h + s * .15)}" width="${f(s * .45)}" height="${f(s * .3)}" rx="${f(s * .12)}" fill="${c2}" opacity=".7"/>`);
      case 'floret': return g(`<rect x="${f(-s * .1)}" y="0" width="${f(s * .2)}" height="${f(s * .5)}" rx="3" fill="${c2}"/>` + [[-.25, -.05], [.25, -.05], [0, -.3], [0, .08], [-.15, -.22], [.17, -.22]].map(([a, b], i) => `<circle cx="${f(a * s)}" cy="${f(b * s)}" r="${f(s * .25)}" fill="${i % 2 ? c : '#2f7a30'}"/>`).join('') + `<circle cx="${f(-s * .08)}" cy="${f(-s * .2)}" r="${f(s * .08)}" fill="${c2}" opacity=".6"/>`);
      case 'ring': return g(`<circle r="${f(s * .55)}" fill="${c}"/><circle r="${f(s * .43)}" fill="${c2}"/>` + (id === 'gurke' || id === 'zucchini' ? [0, 120, 240].map(a => `<ellipse cx="${f(Math.cos(a / 57.3) * s * .16)}" cy="${f(Math.sin(a / 57.3) * s * .16)}" rx="${f(s * .06)}" ry="${f(s * .03)}" fill="${c}" opacity=".35"/>`).join('') : id === 'banane' ? `<circle r="${f(s * .1)}" fill="#c9b27a" opacity=".5"/>` : ''));
      case 'leaf': return g(`<path d="M${f(-s * .6)} 0Q0 ${f(-s * .55)} ${f(s * .6)} 0Q0 ${f(s * .55)} ${f(-s * .6)} 0Z" fill="${c}"/><path d="M${f(-s * .5)} 0H${f(s * .5)}" stroke="${c2}" stroke-width="1.5"/>`);
      case 'bean': return g(`<ellipse rx="${f(s * .5)}" ry="${f(s * .32)}" fill="${c}" stroke="rgba(0,0,0,.12)"/><ellipse cx="${f(-s * .12)}" cy="${f(-s * .1)}" rx="${f(s * .2)}" ry="${f(s * .08)}" fill="${c2}" opacity=".6"/>`);
      case 'dot': return g(`<circle r="${f(s * .45)}" fill="${c}" stroke="rgba(0,0,0,.1)"/><circle cx="${f(-s * .12)}" cy="${f(-s * .12)}" r="${f(s * .15)}" fill="${c2}" opacity=".8"/>`);
      case 'quarter': return g(`<path d="M0 0L${f(s * .6)} 0A${f(s * .6)} ${f(s * .6)} 0 0 1 0 ${f(s * .6)}Z" fill="${c}"/><path d="M${f(s * .08)} ${f(s * .08)}L${f(s * .48)} ${f(s * .08)}A${f(s * .4)} ${f(s * .4)} 0 0 1 ${f(s * .08)} ${f(s * .48)}Z" fill="${c2}"/><circle cx="${f(s * .22)}" cy="${f(s * .2)}" r="1.6" fill="#f8e7a8"/><circle cx="${f(s * .3)}" cy="${f(s * .3)}" r="1.6" fill="#f8e7a8"/>`);
      case 'slice': return g(`<path d="M${f(-s * .6)} 0A${f(s * .6)} ${f(s * .6)} 0 0 0 ${f(s * .6)} 0Q0 ${f(s * .22)} ${f(-s * .6)} 0Z" fill="${c2}" stroke="${c}" stroke-width="3"/>`);
      case 'eggq': return g(`<ellipse rx="${f(s * .6)}" ry="${f(s * .36)}" fill="#fff" stroke="#e8e2d0"/><ellipse cx="${f(s * .05)}" rx="${f(s * .27)}" ry="${f(s * .19)}" fill="${c2}"/>`);
      case 'berry': { const col = id === 'beeren' ? [c, c2, '#b8243a'][Math.floor(rand() * 3)] : c; return g(`<circle r="${f(s * .42)}" fill="${col}"/><circle cx="${f(-s * .12)}" cy="${f(-s * .14)}" r="${f(s * .1)}" fill="#fff" opacity=".35"/>`); }
      case 'grape': return g(`<path d="M0 0L${f(s * .5)} 0A${f(s * .5)} ${f(s * .5)} 0 0 1 0 ${f(s * .5)}Z" fill="${c}"/><path d="M${f(s * .06)} ${f(s * .06)}L${f(s * .42)} ${f(s * .06)}A${f(s * .36)} ${f(s * .36)} 0 0 1 ${f(s * .06)} ${f(s * .42)}Z" fill="${c2}"/>`);
      case 'straw': return g(`<path d="M0 ${f(s * .45)}C${f(-s * .5)} ${f(s * .1)} ${f(-s * .45)} ${f(-s * .4)} 0 ${f(-s * .3)}C${f(s * .45)} ${f(-s * .4)} ${f(s * .5)} ${f(s * .1)} 0 ${f(s * .45)}Z" fill="${c}"/>` + [[-.15, -.05], [.12, -.08], [0, .15], [-.1, .2], [.15, .15]].map(([a, b]) => `<circle cx="${f(a * s)}" cy="${f(b * s)}" r="1.3" fill="${c2}"/>`).join('') + `<path d="M${f(-s * .2)} ${f(-s * .32)}l${f(s * .2)} ${f(-s * .12)} ${f(s * .2)} ${f(s * .12)}" fill="#3a8f3a"/>`);
      case 'seg': return g(`<path d="M${f(-s * .5)} ${f(-s * .1)}Q0 ${f(-s * .55)} ${f(s * .5)} ${f(-s * .1)}Q0 ${f(s * .25)} ${f(-s * .5)} ${f(-s * .1)}Z" fill="${c}" stroke="${c2}" stroke-width="1.5"/>`);
      case 'kiwi': return g(`<circle r="${f(s * .5)}" fill="#8a6a3a"/><circle r="${f(s * .45)}" fill="${c}"/><circle r="${f(s * .15)}" fill="${c2}"/>` + Array.from({ length: 10 }, (_, i) => `<circle cx="${f(Math.cos(i * .63) * s * .25)}" cy="${f(Math.sin(i * .63) * s * .25)}" r="1.3" fill="#222"/>`).join(''));
      case 'blob': return g(`<path d="M${f(-s * .5)} 0C${f(-s * .5)} ${f(-s * .4)} ${f(s * .1)} ${f(-s * .5)} ${f(s * .45)} ${f(-s * .15)}C${f(s * .6)} ${f(s * .25)} ${f(s * .1)} ${f(s * .45)} ${f(-s * .2)} ${f(s * .35)}C${f(-s * .45)} ${f(s * .3)} ${f(-s * .5)} ${f(s * .15)} ${f(-s * .5)} 0Z" fill="${c}"/><circle cx="${f(-s * .1)}" cy="${f(-s * .1)}" r="${f(s * .15)}" fill="${c2}"/>`);
      case 'mush': return g(`<path d="M${f(-s * .5)} ${f(s * .05)}A${f(s * .5)} ${f(s * .45)} 0 0 1 ${f(s * .5)} ${f(s * .05)}Z" fill="${c}"/><rect x="${f(-s * .12)}" y="${f(s * .05)}" width="${f(s * .24)}" height="${f(s * .35)}" rx="3" fill="${c}"/><path d="M${f(-s * .4)} ${f(s * .05)}H${f(s * .4)}" stroke="${c2}" stroke-width="2"/>`);
      case 'flake': return g(`<ellipse rx="${f(s * .5)}" ry="${f(s * .32)}" fill="${c}" stroke="rgba(0,0,0,.08)"/>`);
    }
    return '';
  }
  function scatter(ids, cx, cy, R, n, rand, ry = 1, scale = 1) {
    let o = '';
    ids = ids.flatMap(id => id === 'tkasia' ? ['moehre', 'brokkoli', 'paprika'] : [id]);
    for (let i = 0; i < n; i++) for (const id of ids) {
      const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * R;
      o += shape(id, cx + Math.cos(a) * d, cy + Math.sin(a) * d * ry, rand() * 360, rand, scale);
    }
    return o;
  }
  function grains(kind, cx, cy, R, rand, n = 160) {
    const C = { reis: ['#fbf8ef', '#e2d9c2', 4.5, 2], couscous: ['#ecd08a', '#d6b46a', 2.3, 2.1], quinoa: ['#eadbb4', '#c9b27f', 2.6, 2.6], hirse: ['#f3cc5c', '#d9ad3e', 2.4, 2.4] }[kind];
    let o = `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}" fill="${C[0]}"/>`;
    for (let i = 0; i < n; i++) { const a = rand() * 6.283, d = Math.sqrt(rand()) * R * .95, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d; o += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${C[2]}" ry="${C[3]}" transform="rotate(${f(rand() * 180)} ${f(x)} ${f(y)})" fill="${C[0]}" stroke="${C[1]}" stroke-width=".7"/>`; }
    return o;
  }
  const plate = (cx, cy, r) => `<circle cx="${cx + 4}" cy="${cy + 6}" r="${r}" fill="rgba(0,0,0,.09)"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="${f(r * .8)}" fill="#faf8f3" stroke="#ece7dc"/>`;
  const bowl = (cx, cy, r, inner, outer = '#fff') => `<circle cx="${cx + 4}" cy="${cy + 7}" r="${r}" fill="rgba(0,0,0,.1)"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${outer}" stroke="#e7e1d4"/><circle cx="${cx}" cy="${cy}" r="${f(r * .85)}" fill="${inner}"/><circle cx="${cx}" cy="${cy}" r="${f(r * .85)}" fill="none" stroke="rgba(0,0,0,.08)" stroke-width="3"/>`;
  const fork = (x, y) => `<g transform="translate(${x} ${y})" fill="#b9bdc2"><rect x="-4" y="20" width="8" height="90" rx="4"/><rect x="-11" y="-14" width="22" height="38" rx="7"/><rect x="-11" y="-40" width="3.5" height="34" rx="1.7"/><rect x="-4.5" y="-40" width="3.5" height="34" rx="1.7"/><rect x="1" y="-40" width="3.5" height="34" rx="1.7"/><rect x="7.5" y="-40" width="3.5" height="34" rx="1.7"/></g>`;
  const spoon = (x, y) => `<g transform="translate(${x} ${y})" fill="#b9bdc2"><ellipse cx="0" cy="-18" rx="15" ry="22"/><rect x="-4" y="0" width="8" height="100" rx="4"/></g>`;
  function sauceBlob(cx, cy, R, col, rand) {
    let d = ''; const n = 14;
    for (let i = 0; i <= n; i++) { const a = i / n * 6.283, rr = R * (.85 + rand() * .2); d += (i ? 'L' : 'M') + f(cx + Math.cos(a) * rr) + ' ' + f(cy + Math.sin(a) * rr); }
    return `<path d="${d}Z" fill="${col}" stroke="${col}" stroke-width="10" stroke-linejoin="round"/>`;
  }
  function noodles(cx, cy, R, rand, col = '#e2b866', dark = '#c4964a') {
    let o = '';
    for (let i = 0; i < 46; i++) {
      const a = rand() * 6.283, d = Math.sqrt(rand()) * R * .8, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
      const p = `M${f(x)} ${f(y)}q${f(rand() * 40 - 20)} ${f(rand() * 40 - 20)} ${f(rand() * 50 - 25)} ${f(rand() * 50 - 25)}t${f(rand() * 40 - 20)} ${f(rand() * 40 - 20)}`;
      o += `<path d="${p}" fill="none" stroke="${dark}" stroke-width="7" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
    }
    return o;
  }
  function bread(x, y, w, rot, top, rand, extra = '') {
    const h = w * .95;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})"><path d="M${f(-w / 2)} ${f(h / 2)}V${f(-h * .15)}C${f(-w / 2)} ${f(-h * .62)} ${f(-w * .2)} ${f(-h * .58)} 0 ${f(-h * .5)}C${f(w * .2)} ${f(-h * .58)} ${f(w / 2)} ${f(-h * .62)} ${f(w / 2)} ${f(-h * .15)}V${f(h / 2)}Z" fill="#7a5640"/>
<path d="M${f(-w / 2 + 6)} ${f(h / 2 - 6)}V${f(-h * .12)}C${f(-w / 2 + 6)} ${f(-h * .5)} ${f(-w * .2)} ${f(-h * .48)} 0 ${f(-h * .42)}C${f(w * .2)} ${f(-h * .48)} ${f(w / 2 - 6)} ${f(-h * .5)} ${f(w / 2 - 6)} ${f(-h * .12)}V${f(h / 2 - 6)}Z" fill="${top || '#b58a68'}"/>
${top ? '' : Array.from({ length: 12 }, () => `<circle cx="${f((rand() - .5) * w * .7)}" cy="${f((rand() - .4) * h * .7)}" r="1.6" fill="#8d6a50"/>`).join('')}${extra}</g>`;
  }
  function bg(c, rand, decor = true) {
    const lf = (x, y, s, r) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0c8-14 26-16 34-12-4 12-20 20-34 12z" fill="#3c9a4f" opacity=".75"/>`;
    return `<rect width="400" height="250" fill="${c.tint}"/>` +
      Array.from({ length: 6 }, (_, i) => `<rect y="${i * 44 + 20}" width="400" height="1.5" fill="${c.color}" opacity=".07"/>`).join('') +
      (decor ? `<g transform="rotate(-14 40 220)"><rect x="-30" y="168" width="130" height="120" rx="8" fill="#fff" opacity=".85"/><rect x="-30" y="190" width="130" height="7" fill="${c.color}" opacity=".45"/><rect x="-30" y="204" width="130" height="3" fill="${c.color}" opacity=".45"/></g>` + lf(20, 40, 1.3, -25) + lf(36, 30, .9, 20) + lf(372, 232, 1.2, 200) : '');
  }

  function scene(r, c) {
    const v = r.v || { k: 'bowl', items: r.ing.map(i => i[0]) }, rand = rng(hash(r.id));
    const it = v.items || [];
    let o = bg(c, rand, v.k !== 'box');
    switch (v.k) {
      case 'pasta':
        o += plate(205, 125, 108) + sauceBlob(205, 125, 62, v.sauce, rand) + noodles(205, 125, 82, rand) + sauceBlob(212, 118, 26, v.sauce, rand) + scatter(it, 205, 125, 62, 6, rand);
        if (v.spr) o += Array.from({ length: 30 }, () => `<circle cx="${f(205 + (rand() - .5) * 110)}" cy="${f(125 + (rand() - .5) * 110)}" r="1.6" fill="${v.spr}"/>`).join('');
        o += fork(352, 120); break;
      case 'curry':
        o += bowl(210, 125, 108, v.sauce) + (v.side ? grains(v.side, 172, 112, 44, rand) : '') + (v.nood ? noodles(210, 125, 78, rand, '#f0cf88', '#d4a95c') : '') + (v.swirl ? `<path d="M180 120c10-25 50-25 55 0s-30 30-40 10" stroke="#fff6e0" stroke-width="7" fill="none" stroke-linecap="round"/>` : '') + scatter(it, 228, 132, 58, 7, rand) + `<path d="M190 175q20 -8 40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".35"/>` + spoon(355, 120); break;
      case 'pan':
        o += `<rect x="285" y="114" width="118" height="22" rx="10" fill="#2a2a2a"/><circle cx="214" cy="131" r="102" fill="rgba(0,0,0,.12)"/><circle cx="210" cy="125" r="102" fill="#2f2f2f"/><circle cx="210" cy="125" r="90" fill="#454545"/>` + (v.base ? grains(v.base, 210, 125, 84, rand, 260) : '') + (v.nood ? sauceBlob(210, 125, 60, '#a0642c', rand) + noodles(210, 125, 92, rand, '#edc77a', '#c99a4a') : '') + scatter(it, 210, 125, 72, it.length > 3 ? 6 : 8, rand);
        if (v.drz) o += `<path d="M150 100q20-25 40 0t40 0 40 0M160 150q20-20 40 0t40 0" stroke="${v.drz}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
        if (v.side) o += bowl(58, 66, 50, '#fff') + grains(v.side, 58, 66, 40, rand, 120);
        if (v.dip) o += bowl(60, 190, 36, v.dip) + `<path d="M48 186q12-10 24 0" stroke="#d8d0c0" stroke-width="2.5" fill="none"/>`;
        break;
      case 'omelette':
        o += plate(225, 125, 105) + `<path d="M145 140A82 82 0 0 1 305 140Z" fill="#f0c64a" transform="rotate(-8 225 125)"/><path d="M150 132A76 76 0 0 1 300 132Q225 150 150 132Z" fill="#f6d466" transform="rotate(-8 225 125)"/>` + scatter(it, 225, 105, 45, 6, rand, .55);
        o += bread(70, 85, 70, -12, '', rand) + bread(82, 175, 70, 10, '', rand) + fork(365, 125); break;
      case 'egg':
        o += plate(205, 125, 108) + grains(v.base, 205, 125, 80, rand, 220) + scatter(it, 205, 125, 72, 5, rand);
        for (const [x, y] of [[178, 108], [236, 146]]) o += `<path d="M${x - 34} ${y}c0-24 22-34 38-30 20 4 34 18 30 34-4 18-26 28-42 24-16-3-26-12-26-28z" fill="#fff" stroke="#eee"/><circle cx="${x}" cy="${y}" r="13" fill="#f2b81c"/><circle cx="${x - 4}" cy="${y - 4}" r="4" fill="#fff" opacity=".4"/>`;
        o += fork(355, 120); break;
      case 'wraps':
        o += `<rect x="64" y="34" width="276" height="186" rx="22" fill="rgba(0,0,0,.08)" transform="translate(4 6)"/><rect x="64" y="34" width="276" height="186" rx="22" fill="#d39b5f"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M80 ${55 + i * 28}h244" stroke="#b97f45" stroke-width="1.5" opacity=".5"/>`).join('');
        for (const [x, y] of [[140, 92], [262, 92], [140, 165], [262, 165]]) {
          o += `<circle cx="${x}" cy="${y}" r="44" fill="#e4c793" stroke="#c9a066" stroke-width="3"/><circle cx="${x}" cy="${y}" r="35" fill="#e8d6a8"/><circle cx="${x}" cy="${y}" r="30" fill="#ead9b0"/>` + `<path d="M${x} ${y}m-24 0a24 24 0 1 0 24 -24" fill="none" stroke="#d9bd88" stroke-width="3"/>` + scatter(it, x, y, 20, 2, rand, 1, .6) + `<circle cx="${x}" cy="${y}" r="13" fill="#e3c58f" opacity=".9"/>`;
        }
        break;
      case 'bowl': {
        o += bowl(205, 125, 110, '#fff') + grains(v.base, 205, 125, 92, rand, 200);
        const n = it.length;
        it.forEach((id, i) => { const a = i / n * 6.283 - 1.2; o += scatter([id], 205 + Math.cos(a) * 52, 125 + Math.sin(a) * 52, 26, id === 'mais' ? 10 : 6, rand); });
        if (v.dip) o += `<circle cx="205" cy="125" r="22" fill="${v.dip}" stroke="#e6dfcf" stroke-width="3"/>`;
        o += spoon(360, 120); break;
      }
      case 'salad':
        o += bowl(205, 125, 110, v.base ? '#fff' : '#f4f1e8') + (v.base ? grains(v.base, 205, 125, 92, rand, 220) : '') + scatter(it, 205, 125, 80, it.length > 3 ? 8 : 10, rand);
        if (v.drz) o += `<path d="M150 110q25-18 50 0t50 0M160 150q25-18 50 0t50 0" stroke="${v.drz}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>`;
        o += fork(360, 120); break;
      case 'bread':
        o += `<rect x="74" y="28" width="262" height="198" rx="24" fill="rgba(0,0,0,.08)" transform="translate(4 6)"/><rect x="74" y="28" width="262" height="198" rx="24" fill="#d39b5f"/><circle cx="318" cy="127" r="7" fill="#b97f45"/>`;
        if (v.under) o += scatter([v.under], 155, 125, 30, 4, rand) + scatter([v.under], 250, 125, 30, 4, rand);
        o += bread(160, 125, 104, -8, v.top, rand, scatter(it, 0, 6, 30, 4, rand)) + bread(255, 128, 104, 9, v.top, rand, scatter(it, 0, 6, 30, 4, rand));
        if (v.sticks) v.sticks.forEach((id, j) => { for (let i = 0; i < 4; i++) o += `<rect x="${352 + i * 7}" y="${30 + j * 100}" width="8" height="80" rx="4" fill="${LOOK[id][1]}" transform="rotate(${-6 + i * 4} 360 ${70 + j * 100})"/>`; });
        break;
      case 'muffins':
        o += plate(205, 125, 112);
        for (const [x, y] of [[160, 90], [250, 90], [205, 125], [160, 162], [250, 162]]) {
          o += `<circle cx="${x}" cy="${y}" r="38" fill="#fff" stroke="#e5ddd0" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${x}" cy="${y}" r="31" fill="#b9874d"/><circle cx="${x - 5}" cy="${y - 6}" r="22" fill="#c99a5e"/>` + scatter(['beeren'], x, y, 20, 3, rand, 1, .8) + scatter(['hafer'], x, y, 22, 4, rand);
        }
        break;
      case 'pancakes':
        o += plate(205, 125, 110);
        for (let i = 0; i < 4; i++) o += `<circle cx="${200 + i * 4}" cy="${132 - i * 6}" r="${70 - i * 2}" fill="#c98f45" stroke="#b07834" stroke-width="2"/><circle cx="${200 + i * 4}" cy="${132 - i * 6}" r="${60 - i * 2}" fill="#e2b06a"/>`;
        o += scatter(it, 212, 112, 40, 5, rand) + fork(358, 125); break;
      case 'balls':
        o += plate(205, 125, 110);
        for (const [x, y] of [[170, 95], [240, 95], [205, 125], [150, 150], [260, 150], [205, 175], [205, 72]]) o += `<circle cx="${x + 2}" cy="${y + 4}" r="24" fill="rgba(0,0,0,.12)"/><circle cx="${x}" cy="${y}" r="24" fill="${v.col}"/><circle cx="${x - 7}" cy="${y - 8}" r="8" fill="#fff" opacity=".12"/>` + Array.from({ length: 6 }, () => `<circle cx="${f(x + (rand() - .5) * 34)}" cy="${f(y + (rand() - .5) * 34)}" r="1.5" fill="#e3cfa8"/>`).join('');
        break;
      case 'deviled':
        o += plate(205, 125, 112);
        for (const [x, y, r] of [[150, 90, -15], [225, 80, 10], [285, 120, -5], [130, 155, 12], [205, 150, -8], [265, 185, 6], [175, 205, -10]]) o += `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x + 2}" cy="${y + 4}" rx="30" ry="20" fill="rgba(0,0,0,.1)"/><ellipse cx="${x}" cy="${y}" rx="30" ry="20" fill="#fff" stroke="#ece6da" stroke-width="2"/><circle cx="${x}" cy="${y}" r="13" fill="#f2c94c"/><circle cx="${x}" cy="${y}" r="8" fill="#f6d66e"/><circle cx="${x}" cy="${y}" r="3" fill="#f9e39a"/>` + Array.from({ length: 4 }, () => `<circle cx="${f(x + (rand() - .5) * 16)}" cy="${f(y + (rand() - .5) * 12)}" r="1.3" fill="#333"/>`).join('') + `</g>`;
        break;
      case 'dumplings':
        o += bowl(205, 125, 108, '#f3e9c6');
        for (const [x, y, r] of [[150, 150, 20], [255, 95, -30], [245, 165, 60], [160, 88, -70]]) o += `<g transform="rotate(${r} ${x} ${y})"><path d="M${x - 26} ${y}q26 -26 52 0q-26 14 -52 0z" fill="#e2d677" stroke="#c9bb55" stroke-width="2"/><path d="M${x - 10} ${y - 3}q10 -6 20 0" stroke="#fff" stroke-width="2" fill="none" opacity=".4"/></g>`;
        for (const [x, y] of [[205, 125], [185, 108], [228, 140], [200, 158]].slice(0, 3)) o += `<circle cx="${x + 2}" cy="${y + 4}" r="24" fill="rgba(0,0,0,.1)"/><circle cx="${x}" cy="${y}" r="24" fill="#f6ead0" stroke="#e2cfa6" stroke-width="2"/><circle cx="${x - 8}" cy="${y - 8}" r="7" fill="#fff" opacity=".5"/>`;
        o += spoon(355, 120); break;
      case 'porridge':
        o += bowl(205, 125, 108, v.base) + `<path d="M150 125c20-30 90-30 110 0" stroke="#fff" stroke-width="4" fill="none" opacity=".4"/>` + scatter(it, 205, 125, 70, 8, rand);
        if (v.drz) o += `<path d="M160 100q15 20 30 0t30 0 30 0" stroke="${v.drz}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
        o += spoon(355, 120); break;
      case 'crumble':
        o += `<rect x="92" y="32" width="226" height="186" rx="30" fill="rgba(0,0,0,.1)" transform="translate(4 7)"/><rect x="92" y="32" width="226" height="186" rx="30" fill="#fff" stroke="#e1d9ca" stroke-width="3"/><rect x="108" y="48" width="194" height="154" rx="20" fill="#cf9a4e"/>`;
        for (let i = 0; i < 140; i++) o += `<circle cx="${f(112 + rand() * 186)}" cy="${f(52 + rand() * 146)}" r="${f(2 + rand() * 5)}" fill="${['#b9803a', '#e0b56d', '#d8a65a', '#f0d08e'][i % 4]}"/>`;
        o += scatter(['apfel'], 205, 125, 60, 5, rand, .7, .8) + spoon(358, 125); break;
      case 'pudding':
        for (const [x, y] of [[130, 92], [270, 92], [200, 168]]) o += `<circle cx="${x + 3}" cy="${y + 5}" r="52" fill="rgba(0,0,0,.08)"/><circle cx="${x}" cy="${y}" r="52" fill="#eef3f6" stroke="#d6dee3" stroke-width="3"/><circle cx="${x}" cy="${y}" r="42" fill="${v.col}"/><path d="M${x - 20} ${y - 8}q20 -16 40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".2"/>` + (v.top ? scatter([v.top], x, y, 22, 3, rand) : `<ellipse cx="${x + 8}" cy="${y + 4}" rx="9" ry="6" fill="#7b4a2a"/>`);
        break;
      case 'burger': {
        o += `<rect x="60" y="182" width="290" height="40" rx="18" fill="#c98a4f"/><rect x="60" y="182" width="290" height="10" rx="5" fill="#b07338"/>`;
        const bx = 200, by = 160;
        o += `<ellipse cx="${bx + 4}" cy="${by + 30}" rx="112" ry="14" fill="rgba(0,0,0,.12)"/>
<path d="M${bx - 100} ${by}h200v12a14 14 0 0 1-14 14H${bx - 86}a14 14 0 0 1-14-14z" fill="#c98a45"/>
<path d="M${bx - 108} ${by - 4}q18 14 36 0t36 0 36 0 36 0 36 0 36 0" fill="#8bc34a" stroke="#6ea534" stroke-width="5" stroke-linejoin="round"/>
<rect x="${bx - 98}" y="${by - 34}" width="196" height="30" rx="14" fill="${v.patty}"/><path d="M${bx - 80} ${by - 24}h40M${bx - 20} ${by - 16}h50M${bx + 40} ${by - 26}h40" stroke="rgba(0,0,0,.18)" stroke-width="3" stroke-linecap="round"/>
<rect x="${bx - 92}" y="${by - 46}" width="80" height="14" rx="6" fill="#e0392b"/><rect x="${bx + 6}" y="${by - 46}" width="84" height="14" rx="6" fill="#e0392b"/>
<path d="M${bx - 104} ${by - 50}c0-60 208-60 208 0z" fill="#d99a4e"/><path d="M${bx - 104} ${by - 50}h208" stroke="#b9783a" stroke-width="4"/>` +
        Array.from({ length: 14 }, () => { const x = bx - 70 + rand() * 140, y = by - 92 + rand() * 30; return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="3.5" ry="2" transform="rotate(${f(rand() * 180)} ${f(x)} ${f(y)})" fill="#fbf1d8"/>`; }).join('') + scatter(['salat'], 345, 70, 20, 2, rand) + scatter(['tomate'], 60, 70, 22, 3, rand);
        break;
      }
      case 'wedges':
        o += plate(205, 125, 108);
        for (let i = 0; i < 6; i++) { const a = i * 60, x = 205, y = 125; o += `<g transform="rotate(${a + 4} ${x} ${y})"><path d="M${x + 8} ${y}l78 -44a90 90 0 0 1 0 88z" fill="#e3b56a" stroke="#c48d3e" stroke-width="3"/><path d="M${x + 22} ${y}l58 -30v60z" fill="#b8572e" opacity=".55"/></g>`; }
        o += scatter(it, 205, 125, 60, 2, rand, 1, .7) + `<circle cx="205" cy="125" r="18" fill="#8bc34a" opacity=".8"/>`; break;
      case 'angeleyes':
        o += plate(205, 125, 112);
        for (const [x, y] of [[160, 88], [244, 88], [200, 128], [150, 165], [255, 165], [205, 190], [205, 58]]) o += `<circle cx="${x + 2}" cy="${y + 3}" r="25" fill="rgba(0,0,0,.1)"/><circle cx="${x}" cy="${y}" r="25" fill="#ecc98a"/><circle cx="${x}" cy="${y}" r="10" fill="#b3263a"/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="#fff" opacity=".35"/>` + Array.from({ length: 10 }, () => `<circle cx="${f(x + (rand() - .5) * 42)}" cy="${f(y + (rand() - .5) * 42)}" r="1.4" fill="#fff" opacity=".85"/>`).join('');
        break;
      case 'tiramisu':
        o += plate(205, 125, 112) + `<g transform="translate(135 80)"><rect x="4" y="7" width="140" height="90" rx="8" fill="rgba(0,0,0,.12)"/>` + [['#5d3a1a', 0, 16], ['#fbf3e0', 14, 22], ['#c08a4e', 34, 16], ['#fbf3e0', 50, 22], ['#c08a4e', 72, 18]].map(([c, y, h]) => `<rect x="0" y="${y}" width="140" height="${h}" rx="5" fill="${c}"/>`).join('') + `</g>`;
        for (const [x, y] of [[118, 150], [130, 168], [292, 92]]) o += `<circle cx="${x}" cy="${y}" r="11" fill="#c2255c"/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="#fff" opacity=".35"/>`;
        o += fork(355, 120); break;
      case 'kokoswuerfel':
        o += plate(205, 125, 112);
        for (const [x, y] of [[130, 95], [192, 78], [254, 95], [150, 152], [214, 142], [268, 158]]) o += `<rect x="${x - 24}" y="${y - 20}" width="52" height="48" rx="7" fill="rgba(0,0,0,.1)"/><rect x="${x - 26}" y="${y - 24}" width="52" height="48" rx="7" fill="#f3d36b"/>` + Array.from({ length: 60 }, () => `<rect x="${f(x - 26 + rand() * 48)}" y="${f(y - 24 + rand() * 45)}" width="6" height="2.4" rx="1" fill="#fffdf6" transform="rotate(${f(rand() * 180)} ${x} ${y})"/>`).join('');
        break;
      case 'cookies':
        o += plate(205, 125, 110);
        for (const [x, y] of [[160, 88], [244, 88], [200, 128], [150, 165], [255, 165], [205, 190], [205, 58]]) o += `<circle cx="${x + 2}" cy="${y + 3}" r="27" fill="rgba(0,0,0,.1)"/><circle cx="${x}" cy="${y}" r="27" fill="#d9a85e"/>` + scatter(['hafer'], x, y, 20, 7, rand) + `<circle cx="${x - 6}" cy="${y - 6}" r="8" fill="#fff" opacity=".1"/>`;
        break;
      case 'apples':
        o += `<rect x="70" y="30" width="270" height="190" rx="28" fill="rgba(0,0,0,.1)" transform="translate(4 7)"/><rect x="70" y="30" width="270" height="190" rx="28" fill="#fff" stroke="#e1d9ca" stroke-width="3"/>`;
        for (const [x, y] of [[140, 100], [270, 100], [205, 165]]) o += `<circle cx="${x}" cy="${y}" r="48" fill="#c0392b"/><circle cx="${x - 14}" cy="${y - 16}" r="14" fill="#e06b55" opacity=".6"/><circle cx="${x}" cy="${y}" r="20" fill="#7b4a2a"/>` + scatter(['hafer'], x, y, 14, 5, rand) + `<rect x="${x - 2}" y="${y - 54}" width="5" height="14" rx="2" fill="#6b4a2a"/>`;
        o += spoon(370, 125); break;
      case 'waffles':
        o += plate(205, 125, 110);
        for (const [x, y, r0] of [[165, 100, -15], [245, 110, 20], [200, 170, 5]]) {
          o += `<g transform="rotate(${r0} ${x} ${y})"><rect x="${x - 42}" y="${y - 42}" width="84" height="84" rx="14" fill="${v.col}"/>`;
          for (let i = 1; i < 4; i++) o += `<path d="M${x - 42 + i * 21} ${y - 40}v80M${x - 40} ${y - 42 + i * 21}h80" stroke="rgba(0,0,0,.25)" stroke-width="5"/>`;
          o += `</g>`;
        }
        o += scatter(['banane'], 300, 60, 18, 2, rand); break;
      case 'box': o += box(v.c, c, rand); break;
    }
    return o;
  }

  function box(items, c, rand) {
    const X = 40, Y = 16, W = 320, H = 218;
    let o = `<rect x="${X + 5}" y="${Y + 8}" width="${W}" height="${H}" rx="30" fill="rgba(0,0,0,.12)"/><rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="30" fill="${c.color}"/><rect x="${X + 10}" y="${Y + 10}" width="${W - 20}" height="${H - 20}" rx="22" fill="#eaf2fb"/>`;
    const ix = X + 18, iy = Y + 18, iw = W - 36, ih = H - 36, gp = 8, n = items.length;
    let R = [];
    if (n === 2) R = [[ix, iy, iw * .58 - gp / 2, ih], [ix + iw * .58 + gp / 2, iy, iw * .42 - gp / 2, ih]];
    else if (n === 3) R = [[ix, iy, iw * .5 - gp / 2, ih], [ix + iw * .5 + gp / 2, iy, iw * .5 - gp / 2, ih / 2 - gp / 2], [ix + iw * .5 + gp / 2, iy + ih / 2 + gp / 2, iw * .5 - gp / 2, ih / 2 - gp / 2]];
    else if (n === 4) { const w = iw / 2 - gp / 2, h = ih / 2 - gp / 2; R = [[ix, iy, w, h], [ix + w + gp, iy, w, h], [ix, iy + h + gp, w, h], [ix + w + gp, iy + h + gp, w, h]]; }
    else { const lw = iw * .36, w = (iw - lw - gp * 2) / 2, h = ih / 2 - gp / 2; R = [[ix, iy, lw, ih], [ix + lw + gp, iy, w, h], [ix + lw + gp * 2 + w, iy, w, h], [ix + lw + gp, iy + h + gp, w, h], [ix + lw + gp * 2 + w, iy + h + gp, w, h]]; }
    items.forEach((item, i) => { const [x, y, w, h] = R[i]; o += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="14" fill="#fff"/>` + fill(item, x, y, w, h, rand); });
    return o;
  }
  function fill(item, x, y, w, h, rand) {
    const cx = x + w / 2, cy = y + h / 2, m = Math.min(w, h);
    const [k, a, b] = item.split(':');
    const cup = (col, top) => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(m * .42)}" fill="#dfe7ee"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(m * .35)}" fill="${col}"/><path d="M${f(cx - m * .15)} ${f(cy)}q${f(m * .15)} ${f(-m * .12)} ${f(m * .3)} 0" stroke="rgba(0,0,0,.12)" stroke-width="2.5" fill="none"/>` + (top ? scatter([top], cx, cy, m * .22, 5, rand) : '');
    if (k === 'dip' || k === 'cup') return cup(a, b);
    if (k === 'cracker') { let o = ''; const s = Math.min(34, m * .42); for (let yy = y + 10; yy + s < y + h - 4; yy += s * .82) for (let xx = x + 10; xx + s < x + w - 4; xx += s * .9) o += `<g transform="rotate(${f((rand() - .5) * 16)} ${f(xx + s / 2)} ${f(yy + s / 2)})"><rect x="${f(xx)}" y="${f(yy)}" width="${f(s)}" height="${f(s)}" rx="4" fill="#d9a75f" stroke="#b9853f"/>${[.3, .7].flatMap(p => [.3, .7].map(q => `<circle cx="${f(xx + s * p)}" cy="${f(yy + s * q)}" r="1.6" fill="#a87634"/>`)).join('')}</g>`; return o; }
    if (k === 'knaecke') { let o = ''; for (let i = 0; i < 3; i++) { const ww = w - 20, hh = Math.min(38, h * .26); const yy = y + 12 + i * (h - 24 - hh) / 2; o += `<rect x="${f(x + 10)}" y="${f(yy)}" width="${f(ww)}" height="${f(hh)}" rx="4" fill="#c99a5b" stroke="#a87b40" transform="rotate(${f((rand() - .5) * 6)} ${f(cx)} ${f(yy + hh / 2)})"/>` + Array.from({ length: 10 }, () => `<circle cx="${f(x + 16 + rand() * (ww - 12))}" cy="${f(yy + 4 + rand() * (hh - 8))}" r="1.5" fill="#8f6430"/>`).join(''); } return o; }
    if (k === 'brot') { let o = ''; const s = Math.min(46, (w - 24) / 2); for (let yy = y + 10; yy + s < y + h - 4; yy += s + 6) for (let xx = x + 10; xx + s < x + w - 4; xx += s + 6) o += `<rect x="${f(xx)}" y="${f(yy)}" width="${f(s)}" height="${f(s)}" rx="6" fill="#7a5640"/><rect x="${f(xx + 4)}" y="${f(yy + 4)}" width="${f(s - 8)}" height="${f(s - 8)}" rx="4" fill="${a}"/>`; return o; }
    if (k === 'roll') { let o = ''; const r0 = Math.min(26, m * .3); for (let yy = y + r0 + 8; yy + r0 < y + h; yy += r0 * 2 + 6) for (let xx = x + r0 + 8; xx + r0 < x + w; xx += r0 * 2 + 6) o += `<circle cx="${f(xx)}" cy="${f(yy)}" r="${f(r0)}" fill="#e7c48a" stroke="#c99a5a" stroke-width="2"/><path d="M${f(xx)} ${f(yy)}m${f(-r0 * .6)} 0a${f(r0 * .6)} ${f(r0 * .6)} 0 1 0 ${f(r0 * .6)} ${f(-r0 * .6)}a${f(r0 * .35)} ${f(r0 * .35)} 0 1 0 ${f(r0 * .2)} ${f(r0 * .5)}" fill="none" stroke="${a}" stroke-width="${f(r0 * .28)}" stroke-linecap="round"/>`; return o; }
    if (k === 'ball' || k === 'taler') { let o = ''; const r0 = Math.min(k === 'ball' ? 18 : 22, m * .22); for (let yy = y + r0 + 8; yy + r0 < y + h - 2; yy += r0 * 2 + 6) for (let xx = x + r0 + 8; xx + r0 < x + w - 2; xx += r0 * 2 + 6) o += `<circle cx="${f(xx + 2)}" cy="${f(yy + 3)}" r="${f(r0)}" fill="rgba(0,0,0,.1)"/><circle cx="${f(xx)}" cy="${f(yy)}" r="${f(r0)}" fill="${a}"/><circle cx="${f(xx - r0 * .3)}" cy="${f(yy - r0 * .3)}" r="${f(r0 * .3)}" fill="#fff" opacity=".22"/>`; return o; }
    if (k === 'nugget') { let o = ''; for (let i = 0; i < 7; i++) { const xx = x + 14 + rand() * (w - 46), yy = y + 12 + rand() * (h - 40); o += `<rect x="${f(xx)}" y="${f(yy)}" width="30" height="22" rx="8" fill="${a}" stroke="rgba(0,0,0,.15)" transform="rotate(${f((rand() - .5) * 60)} ${f(xx + 15)} ${f(yy + 11)})"/>`; } return o; }
    if (k === 'muffin') { let o = ''; for (const [px, py] of [[.32, .5], [.7, .5]]) { const xx = x + w * px, yy = y + h * py, r0 = Math.min(28, m * .3); o += `<circle cx="${f(xx)}" cy="${f(yy)}" r="${f(r0 + 5)}" fill="#fff" stroke="#e1d9ca" stroke-dasharray="3 3"/><circle cx="${f(xx)}" cy="${f(yy)}" r="${f(r0)}" fill="#e8b54e"/>` + scatter(['paprika', 'zucchini'], xx, yy, r0 * .6, 2, rand, 1, .5); } return o; }
    if (k === 'noodle') return noodles(cx, cy, m * .5, rand, '#e2b866', '#c4964a').replace(/stroke-width="7"/g, 'stroke-width="5"').replace(/stroke-width="5" stroke-linecap/g, 'stroke-width="4" stroke-linecap') + scatter(['erbsen'], cx, cy, m * .35, 8, rand);
    if (k === 'wedge') { let o = ''; for (let i = 0; i < 4; i++) { const xx = x + 12 + (i % 2) * (w / 2 - 4), yy = y + 12 + Math.floor(i / 2) * (h / 2 - 4); o += `<path d="M${f(xx)} ${f(yy)}h${f(w / 2 - 20)}l${f(-(w / 2 - 20) / 2)} ${f(h / 2 - 22)}z" fill="#e3b56a" stroke="#c48d3e" stroke-width="2.5"/>`; } return o; }
    if (k === 'waffle') { let o = ''; const s0 = Math.min(60, m * .7), xx = cx - s0 / 2, yy = cy - s0 / 2; o += `<rect x="${f(xx)}" y="${f(yy)}" width="${f(s0)}" height="${f(s0)}" rx="10" fill="#d9a24a"/>`; for (let i = 1; i < 4; i++) o += `<path d="M${f(xx + i * s0 / 4)} ${f(yy + 2)}v${f(s0 - 4)}M${f(xx + 2)} ${f(yy + i * s0 / 4)}h${f(s0 - 4)}" stroke="rgba(0,0,0,.22)" stroke-width="4"/>`; return o; }
    if (k === 'eihalb') { let o = ''; for (let i = 0; i < 4; i++) o += shape('ei', x + w * (i % 2 ? .7 : .3), y + h * (i < 2 ? .3 : .7), (rand() - .5) * 30, rand, Math.min(1.3, m / 70)); return o; }
    if (k === 'mix') return grains(a, cx, cy, m * .44, rand, 90) + scatter(b.split(','), cx, cy, m * .36, 3, rand, 1, .8);
    if (['gurke', 'paprika', 'moehre'].includes(k)) {
      const col = { gurke: ['#e3f2c4', '#5e9a2e'], paprika: ['#f04a3c', '#c8302a'], moehre: ['#f6a04a', '#e07d1e'] }[k];
      let o = ''; const n = Math.max(3, Math.floor((w - 16) / 14));
      for (let i = 0; i < n; i++) { const xx = x + 12 + i * (w - 24) / n; o += `<rect x="${f(xx)}" y="${f(y + 10)}" width="10" height="${f(h - 20)}" rx="5" fill="${col[0]}" stroke="${col[1]}" stroke-width="2.5" transform="rotate(${f((rand() - .5) * 8)} ${f(xx + 5)} ${f(cy)})"/>`; }
      return o;
    }
    const L = LOOK[k]; if (!L) return '';
    const sz = L[3], cnt = Math.min(16, Math.max(4, Math.round(w * h / (sz * sz * 2.2))));
    let o = '';
    for (let i = 0; i < cnt; i++) o += shape(k, x + sz * .6 + rand() * (w - sz * 1.2), y + sz * .6 + rand() * (h - sz * 1.2), rand() * 360, rand);
    return o;
  }

  return function pic(r, cat) {
    return `<svg viewBox="0 0 400 250" role="img" aria-label="Illustration: ${r.t.replace(/[<>&"]/g, '')}" preserveAspectRatio="xMidYMid slice">${scene(r, cat)}</svg>`;
  };
})();

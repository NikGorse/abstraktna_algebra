// Interaktivna orodja. Vsako ima ogrodje html in funkcijo start(), ki se zažene, ko je orodje na strani.
const Orodja = (() => {
  const { range, mod } = Alg;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const KEY = 'abstraktna-algebra-1';
  const start = { ax: 0, co: 'D4', gens: ['z'], ps: '(1 2 3)(4 5)', pt: '(2 4 6)', n: 12, m: 8, k: 2, rn: 12, ra: 8, fp: '2,3', ff: null, a: 5, b: 6, proof: 0, topic: 'Vse', type: 0, seed: 7, stats: {}, g1: 'S3', g2: 'Z4', ab: 72, de: 'kvadrat', dx: 1, on: 8, ok: 3, of: 1, oc: [0, 1, 1, 0, 2, 0, 1, 1], sy: 30, eu: ['321', '123'], kg: ['6', '9', '15'], cr: ['3', '6', '27', '55', '13', '91'], pp: 11, pf: '7x^3 + 3x^2 + 2', pg: '2x^2 + x + 3', done: {}, read: {}, lp: 1, lv: 1 };
  let S = { ...start };
  try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const options = (el, xs, v) => { el.innerHTML = xs.map(([k, t]) => `<option value="${esc(k)}">${esc(t)}</option>`).join(''); el.value = v; if (el.selectedIndex < 0) el.selectedIndex = 0; };
  const chips = (el, xs, on, click) => {
    el.innerHTML = xs.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${on(i)}">${x}</button>`).join('');
    el.onclick = e => { const b = e.target.closest('button'); if (!b) return; click(+b.dataset.i); el.querySelector(`[data-i="${b.dataset.i}"]`)?.focus(); };
  };
  const color = (i, n) => `hsl(${Math.round(12 + i * 360 / n) % 360} 78% ${i % 2 ? 84 : 74}%)`;
  const plural = (n, a, b, c, d) => n + ' ' + (n % 100 === 1 ? a : n % 100 === 2 ? b : [3, 4].includes(n % 100) ? c : d);
  const T = (s, d) => katex.renderToString(s, { displayMode: !!d, throwOnError: false });
  const on = (ids, f) => ids.forEach(i => ($(i).oninput = f));
  const cela = (id, lo, hi) => { const v = $(id).value.trim(); if (!/^-?\d+$/.test(v) || +v < lo || +v > hi) throw Error(`Vpiši celo število od ${lo} do ${hi}.`); return +v; };
  const napaka = (id, f) => { try { f(); } catch (e) { $(id).innerHTML = `<p class="bad">${esc(e.message)}</p>`; } };
  const Fp = a => Alg.polyStr(a).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => `^{${[...m].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')}}`);
  const clen = (k, x, prvi) => `${k < 0 ? '-' : prvi ? '' : '+'}${Math.abs(k)}\\cdot ${x}`;
  const poravnaj = vr => T(`\\begin{aligned}${vr.join('\\\\')}\\end{aligned}`, true);
  const evklid = e => poravnaj(e.steps.map(([u, q, v, r]) => `${u}&=${q}\\cdot ${v}${r ? '+' + r : ''}`));
  const nazaj = e => poravnaj(e.back.map(([x, u, y, v], i) => `${i ? '' : e.d}&=${clen(x, u, true)}${clen(y, v)}`));
  // grupe za orodje z direktnim produktom: zaporedje redov kot { red: število }
  const FAKTORJI = (() => {
    const zap = g => g.names.map((_, i) => Alg.order(g, i)).reduce((c, o) => (c[o] = (c[o] ?? 0) + 1, c), {}), out = {};
    for (let n = 2; n <= 24; n++) out['Z' + n] = [`ℤ${sub(n)}`, () => Object.fromEntries(Alg.divisors(n).map(d => [d, Alg.phi(d)]))];
    for (let n = 3; n <= 14; n++) out['D' + n] = [`D${sub(n)}`, () => zap(Alg.Dn(n))];
    return { ...out, S3: ['S₃', () => zap(Alg.Sn(3))], S4: ['S₄', () => zap(Alg.Sn(4))], A4: ['A₄', () => zap(Alg.An(4))], A5: ['A₅', () => ({ 1: 1, 2: 15, 3: 20, 5: 24 })], Q8: ['Q₈', () => zap(Alg.Q8())] };
  })();
  // delovanja: točke in seznam [ime elementa, slike točk]
  const DELOVANJA = {
    kvadrat: ['D₄ na ogliščih in stranicah kvadrata', () => {
      const t = ['A', 'B', 'C', 'D', 'AB', 'BC', 'CD', 'DA'], r = [1, 2, 3, 0, 5, 6, 7, 4], z = [1, 0, 3, 2, 4, 7, 6, 5];
      return [t, diedrska(4, r, z)];
    }],
    list: ['D₄ na osmih točkah (vaje 3, naloga 5)', () => {
      // List ne določa slik r • d in r • e do konca. To je ena od dveh možnosti; orbite so v obeh iste.
      return [[...'abcdefgh'], diedrska(4, [1, 0, 5, 2, 3, 4, 7, 6], [7, 6, 3, 2, 5, 4, 1, 0])];
    }],
    cikel: ['⟨(1 6 9)(2 10)(3 4 5 7 8)⟩ na {1, …, 10} (vaje 4, naloga 3)', () => {
      const g = Alg.parsePerm('(1 6 9)(2 10)(3 4 5 7 8)', 10), a = []; let p = range(10);
      for (let k = 0; k < 30; k++) { a.push([k === 0 ? 'id' : k === 1 ? 'g' : 'g' + Alg.sup(k), p]); p = Alg.compose(g, p); }
      return [range(10).map(x => x + 1), a];
    }],
    matrike: ['D₄ na matrikah 2 × 2 nad ℤ₂ (vaje 4, domača naloga 1)', () => {
      const m = range(16).map(i => [i >> 3, i >> 2 & 1, i >> 1 & 1, i & 1]), k = v => v[0] * 8 + v[1] * 4 + v[2] * 2 + v[3];
      return [m.map(v => `${v[0]} ${v[1]}<br>${v[2]} ${v[3]}`), diedrska(4, m.map(([a, b, c, d]) => k([b, d, a, c])), m.map(([a, b, c, d]) => k([b, a, d, c])))];
    }],
    pari: ['S₃ na parih (a, b) iz {1, 2, 3} × {1, 2, 3}', () => {
      const t = range(9).map(i => [Math.floor(i / 3), i % 3]);
      return [t.map(([a, b]) => `(${a + 1}, ${b + 1})`), Alg.allPerms(3).sort((a, b) => Alg.permOrder(a) - Alg.permOrder(b)).map(p => [Alg.cycleStr(p), t.map(([a, b]) => 3 * p[a] + p[b])])];
    }],
  };
  function diedrska(n, r, z) {
    const out = []; let p = range(r.length);
    for (let i = 0; i < n; i++) { out.push([i === 0 ? 'id' : i === 1 ? 'r' : 'r' + Alg.sup(i), p]); p = Alg.compose(r, p); }
    for (let i = 0; i < n; i++) out.push(['z' + (i === 0 ? '' : i === 1 ? 'r' : 'r' + Alg.sup(i)), Alg.compose(z, out[i][1])]);
    return out;
  }
  function sub(v) { return String(v).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join(''); }

  const NOVA = {
    redi: { naslov: 'Zaporedje redov direktnega produkta', html: `<p>Izberi faktorja. Tabela uporabi izrek 2.4 za vsak par redov.</p>
      <div class="row"><div class="grow"><label for="re-1">G₁</label><select id="re-1"></select></div><div class="grow"><label for="re-2">G₂</label><select id="re-2"></select></div></div><div id="re-out" aria-live="polite"></div>`, start() {
      const xs = Object.entries(FAKTORJI).map(([k, v]) => [k, v[0]]), draw = () => {
        const a = FAKTORJI[S.g1][1](), b = FAKTORJI[S.g2][1](), A = Object.keys(a), B = Object.keys(b), c = {};
        for (const i of A) for (const j of B) { const o = Alg.lcm(+i, +j); c[o] = (c[o] ?? 0) + a[i] * b[j]; }
        const O = Object.keys(c).map(Number), n = FAKTORJI[S.g1][0], m = FAKTORJI[S.g2][0];
        $('re-out').innerHTML = `<div class="scroll"><table><tr><th scope="col">red</th>${B.map(j => `<th scope="col">${j}<small> (${b[j]}×)</small></th>`).join('')}</tr>${A.map(i => `<tr><th scope="row">${i}<small> (${a[i]}×)</small></th>${B.map(j => { const o = Alg.lcm(+i, +j); return `<td style="background-color:${color(O.indexOf(o), O.length)}"><b>${o}</b><br><small>${a[i] * b[j]}</small></td>`; }).join('')}</tr>`).join('')}</table></div><p class="small">Krepko je red para, pod njim število takih parov. Vrstice pripadajo ${n}, stolpci ${m}.</p><p><b>${n} × ${m}</b> ima ${Object.values(c).reduce((x, y) => x + y)} elementov:</p><div class="scroll"><table><tr><th scope="row">red</th>${O.map((o, i) => `<th scope="col" style="background-color:${color(i, O.length)}">${o}</th>`).join('')}</tr><tr><th scope="row">število</th>${O.map(o => `<td>${c[o]}</td>`).join('')}</tr></table></div>`;
      };
      for (const [id, k] of [['re-1', 'g1'], ['re-2', 'g2']]) { if (!(S[k] in FAKTORJI)) S[k] = 'S3'; options($(id), xs, S[k]); $(id).onchange = e => { S[k] = e.target.value; save(); draw(); }; }
      draw();
    } },
    komutativne: { naslov: 'Vse komutativne grupe reda n', html: `<label for="ko-n">n</label><input id="ko-n" class="kratko" inputmode="numeric" autocomplete="off"><div id="ko-out" aria-live="polite"></div>`, start() {
      const Z = xs => xs.map(x => `\\mathbb Z_{${x}}`).join('\\times');
      const draw = () => napaka('ko-out', () => {
        const n = cela('ko-n', 2, 5000), g = Alg.abelian(n), f = Alg.factor(n); S.ab = n; save();
        $('ko-out').innerHTML = `<p>${T(`${n}=${f.map(([p, e]) => p + (e > 1 ? `^{${e}}` : '')).join('\\cdot')}`)}. Število grup: ${T(f.map(([, e]) => Alg.partitions(e).length).join('\\cdot') + (f.length > 1 ? `=${g.length}` : ''))}.</p><div class="scroll"><table class="podatki"><thead><tr><th scope="col">Razcep po izreku 2.6</th><th scope="col">Krajši zapis</th><th scope="col">Največji red</th></tr></thead><tbody>${g.map(x => `<tr><td>${T(Z(x.parts))}</td><td>${T(Z(x.inv))}</td><td>${T(String(x.inv.at(-1)))}</td></tr>`).join('')}</tbody></table></div>`;
      });
      $('ko-n').value = S.ab; on(['ko-n'], draw); draw();
    } },
    delovanje: { naslov: 'Orbite in stabilizatorji', html: `<label for="de-s">Delovanje</label><select id="de-s"></select><p>Izberi točko. Točke iste orbite imajo isto barvo.</p><div id="de-t" class="tiles" role="group" aria-label="Točke"></div><div id="de-out" aria-live="polite"></div>`, start() {
      const draw = () => {
        const [t, acts] = DELOVANJA[S.de][1](); S.dx = Math.min(S.dx, t.length - 1);
        const orb = t.map((_, i) => Alg.action(acts, i).orbit), reps = [...new Set(orb.map(o => o[0]))], { orbit, stab } = Alg.action(acts, S.dx);
        chips($('de-t'), t, i => i === S.dx, i => { S.dx = i; save(); draw(); });
        [...$('de-t').children].forEach((b, i) => (b.style.backgroundColor = color(reps.indexOf(orb[i][0]), reps.length)));
        const x = String(t[S.dx]).replace('<br>', ' / '), ime = i => String(t[i]).replace('<br>', ' / ');
        $('de-out').innerHTML = `<div class="note"><p>O(${x}) = {${orbit.map(ime).join(', ')}}</p><p>Stabilizator: {${stab.join(', ')}}</p></div><p><b>${acts.length} = ${orbit.length} · ${stab.length}</b>, kot pove izrek 3.5. Vseh orbit: ${reps.length}.</p>`;
      };
      if (!(S.de in DELOVANJA)) S.de = 'kvadrat';
      options($('de-s'), Object.entries(DELOVANJA).map(([k, v]) => [k, v[0]]), S.de); $('de-s').onchange = e => { S.de = e.target.value; S.dx = 0; save(); draw(); }; draw();
    } },
    ogrlice: { naslov: 'Preštej ogrlice', html: `<p>Tapni kroglico, da ji spremeniš barvo. Spodaj Burnsideova lema prešteje vse bistveno različne ogrlice.</p>
      <div class="two wide"><div><label for="og-n">Kroglic: <output id="og-no"></output></label><input type="range" id="og-n" min="3" max="12"><label for="og-k">Barv: <output id="og-ko"></output></label><input type="range" id="og-k" min="1" max="4"><label for="og-f">Ogrlici sta enaki, če ju povežejo</label><select id="og-f"><option value="1">zasuki in zrcaljenja</option><option value="0">samo zasuki</option></select><p id="og-info" aria-live="polite"></p></div><svg id="og-svg" viewBox="0 0 320 320" role="group" aria-label="Ogrlica"></svg></div><div id="og-out"></div>`, start() {
      const B = ['#c4301a', '#ffc93c', '#8ed1e8', '#241210'], IME = ['rdeča', 'rumena', 'modra', 'črna'];
      const draw = () => {
        const { on: n, ok: k, of: f } = S; S.oc = range(12).map(i => (S.oc[i] ?? 0) % k); $('og-n').value = n; $('og-k').value = k; $('og-f').value = f; $('og-no').textContent = n; $('og-ko').textContent = k;
        const c = S.oc.slice(0, n), P = i => [160 + 122 * Math.sin(2 * Math.PI * i / n), 160 - 122 * Math.cos(2 * Math.PI * i / n)];
        $('og-svg').innerHTML = `<circle cx="160" cy="160" r="122" fill="none" stroke="currentColor" stroke-width="4"/>` + c.map((v, i) => `<circle cx="${P(i)[0]}" cy="${P(i)[1]}" r="25" fill="${B[v]}" stroke="currentColor" stroke-width="3" data-i="${i}" tabindex="0" role="button" aria-label="Kroglica ${i + 1}: ${IME[v]}"/>`).join('');
        const img = range(n).flatMap(s => [c.map((_, i) => c[(i + s) % n]).join(''), ...(+f ? [c.map((_, i) => c[mod(s - i, n)]).join('')] : [])]), orb = new Set(img).size, st = img.length / orb, N = Alg.necklace(n, k, !!+f);
        $('og-info').innerHTML = `Orbita te ogrlice ima ${plural(orb, 'element', 'elementa', 'elemente', 'elementov')}, stabilizator pa ${plural(st, 'element', 'elementa', 'elemente', 'elementov')}: <b>${N.size} = ${orb} · ${st}</b>.`;
        $('og-out').innerHTML = `<div class="scroll"><table class="podatki"><thead><tr><th scope="col">Elementi</th><th scope="col">Koliko jih je</th><th scope="col">Ciklov</th><th scope="col">Fiksnih barvanj</th></tr></thead><tbody>${N.rows.map(([a, b, z]) => `<tr><td>${a}</td><td>${b}</td><td>${z}</td><td>${T(`${k}^{${z}}=${k ** z}`)}</td></tr>`).join('')}</tbody></table></div><div class="scroll">${T(`\\frac{1}{${N.size}}\\bigl(${N.rows.map(([, b, z]) => (b > 1 ? b + '\\cdot ' : '') + `${k}^{${z}}`).join('+')}\\bigr)=\\frac{${N.sum}}{${N.size}}=${N.count}`, true)}</div>`;
      };
      const klik = e => { const i = e.target.dataset?.i; if (i === undefined || (e.type === 'keydown' && ![' ', 'Enter'].includes(e.key))) return; e.preventDefault(); S.oc[i] = (S.oc[i] + 1) % S.ok; save(); draw(); $('og-svg').querySelector(`[data-i="${i}"]`).focus(); };
      $('og-svg').onclick = $('og-svg').onkeydown = klik;
      for (const [id, x] of [['og-n', 'on'], ['og-k', 'ok'], ['og-f', 'of']]) $(id).oninput = e => { S[x] = +e.target.value; save(); draw(); };
      draw();
    } },
    sylow: { naslov: 'Sylowov račun', html: `<label for="sy-n">Red grupe</label><input id="sy-n" class="kratko" inputmode="numeric" autocomplete="off"><div id="sy-out" aria-live="polite"></div>`, start() {
      const draw = () => napaka('sy-out', () => {
        const n = cela('sy-n', 2, 5000), L = Alg.sylow(n); S.sy = n; save();
        const eno = L.filter(x => x.cand.length === 1), prave = L.filter(x => x.e === 1 && x.cand.length > 1), vsota = prave.reduce((s, x) => s + x.cand[1] * (x.p - 1), 0);
        let sklep;
        if (L.length === 1) sklep = L[0].e === 1 ? `Red je praštevilo, zato je grupa po trditvi 5.1 izomorfna ${T(`\\mathbb Z_{${n}}`)} in je enostavna.` : `Grupa je ${T(L[0].p)}-grupa in sama svoja Sylowka. Po izreku 5.2 ima netrivialen center, zato ni enostavna.`;
        else if (eno.length) sklep = `${eno.map(x => T(`n_{${x.p}}=1`)).join(', ')}, zato je ustrezna Sylowka po izreku 4.7 prava netrivialna edinka. <b>Nobena grupa reda ${n} ni enostavna.</b>`;
        else if (vsota + 1 > n) sklep = `Če bi bili vsi ${T('n_p>1')}, bi imeli vsaj ${T(prave.map(x => `${x.cand[1]}\\cdot ${x.p - 1}`).join('+') + `=${vsota}`)} elementov redov ${prave.map(x => x.p).join(', ')}. Skupaj z nevtralnim je to več kot ${n}. <b>Nobena grupa reda ${n} ni enostavna.</b>`;
        else sklep = `Samo z deljivostjo in tem štetjem se tukaj ne da odločiti. Poglej še preseke Sylowk ali delovanje na Sylowkah.${n === 60 ? ' Pri redu 60 enostavna grupa res obstaja: <b>A₅</b>.' : ''}`;
        $('sy-out').innerHTML = `<p>${T(`${n}=${L.map(x => x.p + (x.e > 1 ? `^{${x.e}}` : '')).join('\\cdot')}`)}</p><div class="scroll"><table class="podatki"><thead><tr><th scope="col">${T('p')}</th><th scope="col">Red Sylowke</th><th scope="col">${T('n_p')} deli</th><th scope="col">Možni ${T('n_p')}</th></tr></thead><tbody>${L.map(x => `<tr><td>${x.p}</td><td>${x.q}</td><td>${x.m}</td><td><b>${x.cand.join(', ')}</b></td></tr>`).join('')}</tbody></table></div><p>${sklep}</p>`;
      });
      $('sy-n').value = S.sy; on(['sy-n'], draw); draw();
    } },
    evklid: { naslov: 'Evklidov algoritem korak za korakom', html: `<div class="row"><div class="grow"><label for="eu-0">b</label><input id="eu-0" inputmode="numeric" autocomplete="off"></div><div class="grow"><label for="eu-1">a</label><input id="eu-1" inputmode="numeric" autocomplete="off"></div></div><div id="eu-out" aria-live="polite"></div>`, start() {
      const draw = () => napaka('eu-out', () => {
        let b = cela('eu-0', 1, 1e6), a = cela('eu-1', 1, 1e6); S.eu = [String(b), String(a)]; save(); if (a > b) [a, b] = [b, a];
        const e = Alg.euclid(b, a);
        $('eu-out').innerHTML = `<div class="two"><div class="scroll"><p class="lab">Deljenje</p>${evklid(e)}</div><div class="scroll"><p class="lab">Vstavljanje nazaj</p>${e.back.length ? nazaj(e) : `<p>Prvo deljenje se izide, zato je ${T(`${e.d}=0\\cdot ${b}+1\\cdot ${a}`)}.</p>`}</div></div><div class="scroll rez">${T(`D(${a},${b})=${e.d}=${clen(e.s, b, true)}${clen(e.t, a)}`)}</div>${e.d === 1 && b > 1 ? `<p>Zato je v ${T(`\\mathbb Z_{${b}}`)} element ${T(a)} obrnljiv in ${T(`${a}^{-1}=${mod(e.t, b)}`)}.</p>` : ''}`;
      });
      $('eu-0').value = S.eu[0]; $('eu-1').value = S.eu[1]; on(['eu-0', 'eu-1'], draw); draw();
    } },
    kongruenca: { naslov: 'Linearna kongruenca', html: `<div class="kong"><input id="kg-0" aria-label="a" inputmode="numeric" autocomplete="off"><span>x ≡</span><input id="kg-1" aria-label="b" inputmode="numeric" autocomplete="off"><span>(mod</span><input id="kg-2" aria-label="n" inputmode="numeric" autocomplete="off"><span>)</span></div><div id="kg-out" aria-live="polite"></div>`, start() {
      const draw = () => napaka('kg-out', () => {
        const a = cela('kg-0', -1e6, 1e6), b = cela('kg-1', -1e6, 1e6), n = cela('kg-2', 2, 1e6), c = Alg.congruence(a, b, n); S.kg = [a, b, n].map(String); save();
        const A = mod(a, n), B = mod(b, n), red = A !== a || B !== b ? `<li>Zmanjšamo po modulu ${n}: ${T(`${A}x\\equiv ${B}\\pmod{${n}}`)}.</li>` : '';
        const vse = c.ok && range(Math.min(c.d, 8)).map(i => c.x + i * c.m);
        $('kg-out').innerHTML = `<ol>${red}<li>${T(`d=D(${A},${n})=${c.d}`)}. ${c.ok ? `Ker ${T(`${c.d}\\mid ${B}`)}, po izreku 7.16 rešitev obstaja.` : `Ker ${T(`${c.d}\\nmid ${B}`)}, po izreku 7.16 <b>rešitve ni</b>.`}</li>${c.ok ? `${c.d > 1 ? `<li>Delimo z ${c.d}: ${T(`${c.a1}x\\equiv ${c.b1}\\pmod{${c.m}}`)}.</li>` : ''}<li>${c.m === 1 ? 'Po modulu 1 je rešitev vsako celo število.' : `${T(`${c.a1}^{-1}=${c.inv}`)} v ${T(`\\mathbb Z_{${c.m}}`)}, zato je ${T(`x\\equiv ${c.inv}\\cdot ${c.b1}\\equiv ${c.x}\\pmod{${c.m}}`)}.`}</li><li>Po modulu ${n} je rešitev ${c.d}: ${T(vse.join(',\\ ') + (c.d > 8 ? ',\\ \\dots' : ''))}.</li>` : ''}</ol>`;
      });
      S.kg.forEach((v, i) => ($('kg-' + i).value = v)); on(['kg-0', 'kg-1', 'kg-2'], draw); draw();
    } },
    crt: { naslov: 'Sistem kongruenc z vstavljanjem', html: `${[0, 1, 2].map(i => `<div class="kong"><span>x ≡</span><input id="cr-${2 * i}" aria-label="Ostanek ${i + 1}" inputmode="numeric" autocomplete="off"><span>(mod</span><input id="cr-${2 * i + 1}" aria-label="Modul ${i + 1}" inputmode="numeric" autocomplete="off"><span>)</span></div>`).join('')}<div id="cr-out" aria-live="polite"></div>`, start() {
      const ids = range(6).map(i => 'cr-' + i), draw = () => napaka('cr-out', () => {
        const v = ids.map((id, i) => cela(id, i % 2 ? 2 : -1000, 1000)); S.cr = v.map(String); save();
        const m = [v[1], v[3], v[5]], tuji = m.every((x, i) => m.every((y, j) => i === j || Alg.gcd(x, y) === 1));
        let x = mod(v[0], v[1]), N = v[1]; const li = [`Iz prve kongruence je ${T(`x=${x}+${N}k`)}.`]; let ok = true;
        for (const i of [1, 2]) {
          const b = v[2 * i], n = v[2 * i + 1], c = Alg.congruence(N, b - x, n);
          const pred = `Vstavimo v ${i + 1}. kongruenco: ${T(`${N}k\\equiv ${b}-${x}\\equiv ${mod(b - x, n)}\\pmod{${n}}`)}. `;
          if (!c.ok) { li.push(`${pred}Ker ${T(`D(${N},${n})=${c.d}`)} ne deli ${mod(b - x, n)}, <b>sistem nima rešitve</b>.`); ok = false; break; }
          const nx = x + N * c.x; li.push(`${pred}Rešitev je ${T(`k\\equiv ${c.x}\\pmod{${c.m}}`)}, zato je ${T(`x=${x}+${N}\\cdot ${c.x}=${nx}`)} po modulu ${T(`${N}\\cdot ${c.m}=${N * c.m}`)}.`); N *= c.m; x = nx % N;
        }
        $('cr-out').innerHTML = `<p>${tuji ? `Moduli so paroma tuji, zato po izreku 7.17 obstaja natanko ena rešitev po modulu ${m[0] * m[1] * m[2]}.` : 'Moduli niso paroma tuji, zato izrek 7.17 obstoja rešitve ne zagotavlja.'}</p><ol>${li.map(s => `<li>${s}</li>`).join('')}</ol>${ok ? `<div class="scroll rez">${T(`x\\equiv ${x}\\pmod{${N}}`)}</div>` : ''}`;
      });
      ids.forEach((id, i) => ($(id).value = S.cr[i])); on(ids, draw); draw();
    } },
    polinomi: { naslov: 'Deljenje, največji skupni delitelj in razcep v ℤₚ[x]', html: `<div class="row"><div><label for="po-p">p</label><select id="po-p"></select></div><div class="grow"><label for="po-f">f(x)</label><input id="po-f" autocomplete="off" spellcheck="false"></div><div class="grow"><label for="po-g">g(x)</label><input id="po-g" autocomplete="off" spellcheck="false"></div></div><p class="small">Potenco zapiši s strešico, na primer 2x^3 + x + 1. Stopnja je največ 8.</p><div id="po-out" aria-live="polite"></div>`, start() {
      const draw = () => napaka('po-out', () => {
        const p = +$('po-p').value, f = Alg.parsePoly($('po-f').value, p), g = Alg.parsePoly($('po-g').value, p); S.pp = p; S.pf = $('po-f').value; S.pg = $('po-g').value; save();
        if (!f.length || !g.length) throw Error(`Po modulu ${p} je eden od polinomov ničelen. Vpiši neničelna polinoma.`);
        const { q, r, steps } = Alg.polyDiv(f, g, p), e = Alg.polyGcd(f, g, p), c = f.length > 1 ? Alg.polyFactor(f, p) : null, kor = Alg.roots(f, p), Zp = `\\mathbb Z_{${p}}`, ok = x => (x.length > 1 || !x.length ? `(${Fp(x)})` : Fp(x));
        const razc = c && (c.lead > 1 ? c.lead : '') + c.factors.map(([h, k]) => (c.factors.length === 1 && k === 1 && c.lead === 1 ? Fp(h) : `(${Fp(h)})`) + (k > 1 ? `^{${k}}` : '')).join(''), ner = c && c.factors.length === 1 && c.factors[0][1] === 1;
        $('po-out').innerHTML = `<p class="lab">Deljenje</p>${steps.length ? `<ol>${steps.map(s => `<li><span class="scroll vrst">${T(`${Fp(s.from)}-${Fp(s.t)}\\cdot(${Fp(g)})=${Fp(s.to)}`)}</span></li>`).join('')}</ol>` : '<p>Stopnja f je manjša od stopnje g, zato je kvocient 0.</p>'}<div class="scroll rez">${T(`q(x)=${Fp(q)},\\qquad r(x)=${Fp(r)}`)}</div>
          <p class="lab">Največji skupni delitelj</p><div class="scroll">${poravnaj(e.chain.map(([a, k, b, o]) => `${Fp(a)}&=(${Fp(k)})(${Fp(b)})${o.length ? '+(' + Fp(o) + ')' : ''}`))}</div><p>Zadnji neničelni ostanek normiramo:</p><div class="scroll rez">${T(`d(x)=${Fp(e.d)}=${ok(e.s)}\\,f(x)+${ok(e.t)}\\,g(x)`)}</div>
          <p class="lab">Polinom f(x)</p>${c ? `<p>Ničle v ${T(Zp)}: ${kor.length ? T(kor.join(',\\ ')) : 'jih ni'}. Nad ${T(Zp)} je f <b>${ner ? 'nerazcepen' : 'razcepen'}</b>${ner ? '.' : ':'}</p>${ner ? '' : `<div class="scroll rez">${T(`f(x)=${razc}`)}</div>`}` : '<p>f je konstanta.</p>'}`;
      });
      options($('po-p'), [2, 3, 5, 7, 11, 13].map(x => [x, x]), S.pp); $('po-f').value = S.pf; $('po-g').value = S.pg; on(['po-p', 'po-f', 'po-g'], draw); draw();
    } },
  };
  return { S, save, $, chips, T, start: { kvadrat() {
      const mul = Alg.dMul(4), css = ([k, e]) => `rotate(${-90 * k}deg) scaleX(${e ? -1 : 1})`;
      let g = [0, 0], goal, moves = 0, anim, word = [], dist = {};
      // najkrajše poti od enote; ker je grupa, je od g do cilja razdalja dist(cilj · g⁻¹)
      const queue = [[[0, 0], 0]];
      for (const [x, d] of queue) { if (x in dist) continue; dist[x] = d; queue.push([mul([1, 0], x), d + 1], [mul([0, 1], x), d + 1]); }
      const left = () => dist[mul(goal, g[1] ? g : [mod(-g[0], 4), 0])];
      const newGoal = () => { let x; do x = [Math.floor(Math.random() * 4), Math.floor(Math.random() * 2)]; while (dist[mul(x, g[1] ? g : [mod(-g[0], 4), 0])] < 2); goal = x; moves = 0; };
      const show = done => {
        $('sq').style.transform = css(g); $('sq-goal').style.transform = css(goal);
        { const w = word.slice(0, 9).join('') + (word.length > 9 ? '…' : ''), n = Alg.dName(4)(g); $('sq-word').textContent = !word.length ? 'id: kvadrat miruje' : w === n ? w : `${w} = ${n}`; }
        $('sq-info').innerHTML = word.length ? 'Zadnji premik zapišemo na levo, ker je produkt kompozicija preslikav.' : 'Poskusi najprej <i>r</i>, nato <i>z</i>. Potem začni znova in vrstni red zamenjaj. Rezultata nista enaka: <i>rz</i> = <i>zr</i>³ ≠ <i>zr</i>.';
        if (done) $('sq-task').textContent = done;
        else $('sq-task').textContent = `Cilj: spravi kvadrat v to lego. Najmanj ${plural(left(), 'premik', 'premika', 'premiki', 'premikov')}${moves ? ` od tu, doslej ${moves}` : ''}.`;
      };
      const act = (m, letter) => {
        anim?.cancel();
        g = mul(m, g); word.unshift(letter); moves++;
        if (String(g) === String(goal)) { const n = moves; newGoal(); show(`Uspelo, porabljenih premikov: ${n}. Tukaj je nov cilj.`); } else show();
        // slika je že v novem stanju, animacija pa jo pripelje iz starega
        if (!calm.matches) anim = $('sq-spin').animate([{ transform: m[1] ? 'scaleX(-1)' : 'rotate(90deg)' }, { transform: 'none' }], { duration: 420, easing: 'ease-in-out' });
      };
      $('sq-r').onclick = () => act([1, 0], 'r');
      $('sq-s').onclick = () => act([0, 1], 'z');
      $('sq-0').onclick = () => { anim?.cancel(); g = [0, 0]; word = []; newGoal(); show(); };
      newGoal(); show();
    }, dokazi() {
      const D = Vaje.dokazi; let ord, marks = [];
      const mix = () => { const n = D[S.proof].steps.length; do ord = Vaje.shuffle(Math.random, range(n)); while (ord.filter((x, i) => x === i).length > 1); marks = []; };
      const draw = () => {
        const P = D[S.proof];
        chips($('do-tabs'), D.map(x => x.name), i => i === S.proof, i => { S.proof = i; save(); mix(); $('do-out').textContent = ''; draw(); });
        $('do-claim').innerHTML = P.claim;
        $('do-list').innerHTML = ord.map((s, i) => `<li><span>${marks.length ? `<b class="${marks[i] ? 'good' : 'bad'}">${marks[i] ? '✓' : '✕'}</b> ` : ''}${P.steps[s]}</span><span><button class="ghost" data-i="${i}" data-d="-1" aria-label="Premakni korak ${i + 1} gor" ${i ? '' : 'disabled style="visibility:hidden"'}>↑</button><button class="ghost" data-i="${i}" data-d="1" aria-label="Premakni korak ${i + 1} dol" ${i < ord.length - 1 ? '' : 'disabled style="visibility:hidden"'}>↓</button></span></li>`).join('');
      };
      $('do-list').onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        const i = +b.dataset.i, j = i + +b.dataset.d; [ord[i], ord[j]] = [ord[j], ord[i]]; marks = []; $('do-out').textContent = ''; draw();
        const row = $('do-list').children[j]; (row.querySelector(`[data-d="${b.dataset.d}"]:not([disabled])`) ?? row.querySelector('button:not([disabled])')).focus();
      };
      $('do-check').onclick = () => {
        marks = ord.map((x, i) => x === i); const n = marks.filter(Boolean).length, all = n === ord.length; draw();
        $('do-out').className = all ? 'good' : 'bad'; $('do-out').textContent = all ? 'Dokaz je pravilen in popoln.' : `Na pravem mestu: ${n} od ${ord.length}. Pri vsakem koraku se vprašaj, katero prejšnjo ugotovitev uporablja.`;
      };
      $('do-mix').onclick = () => { mix(); $('do-out').textContent = ''; draw(); };
      if (!D[S.proof]) S.proof = 0;
      mix(); draw();
    }, vaje() {
      const T = Vaje.types, topics = [...new Set(T.map(t => t.topic))], tabs = ['Vse', ...topics];
      if (!T[S.type]) S.type = 0;
      let q, done, counted; // counted: naloga že šteje v statistiko (prvi poskus)
      const count = ok => { if (counted) return; counted = true; const s = S.stats[T[S.type].topic] ??= [0, 0]; s[1]++; if (ok) s[0]++; S.used = true; save(); stats(); };
      const stats = () => { $('va-stats').innerHTML = topics.map(t => { const [a, b] = S.stats[t] ?? [0, 0]; return `<div>${t}<span><i style="width:${b ? a / b * 100 : 0}%"></i></span>${a} / ${b}</div>`; }).join(''); };
      const say = (html, cls = '') => { $('va-out').className = cls; $('va-out').innerHTML = html; };
      const draw = () => {
        q = Vaje.make(S.type, S.seed); done = false; counted = !!S.used;
        chips($('va-tabs'), tabs, i => tabs[i] === S.topic, i => { S.topic = tabs[i]; next(); });
        $('va-meta').textContent = `${T[S.type].topic}, težavnost ${T[S.type].level} od 3`;
        $('va-q').innerHTML = q.q; say('');
        $('va-in').innerHTML = q.opts ? q.opts.map(o => `<button type="submit" class="ghost" value="${o}">${o}</button>`).join('') : '<input id="va-a" inputmode="numeric" autocomplete="off" aria-label="Odgovor" placeholder="Odgovor"><button type="submit">Preveri</button>';
      };
      const next = () => { const pool = range(T.length).filter(i => (S.topic === 'Vse' || T[i].topic === S.topic) && i !== S.type); S.type = pool[Math.floor(Math.random() * pool.length)]; S.seed = Math.floor(Math.random() * 1e9); S.used = false; save(); draw(); };
      $('va-form').onsubmit = e => {
        e.preventDefault(); if (done) return;
        const v = q.opts ? e.submitter?.value : $('va-a').value.trim();
        if (!q.opts && !/^\d+$/.test(v)) return say('Vpiši nenegativno celo število.', 'bad');
        const ok = String(q.a) === v; count(ok);
        if (ok) { done = true; say('Pravilno. ' + q.sol, 'good'); } else say('Ni pravilno. Poskusi znova ali odpri namig.', 'bad');
      };
      $('va-hint').onclick = () => say('Namig: ' + q.hint);
      $('va-sol').onclick = () => { count(false); done = true; say(`Odgovor je <b>${q.a}</b>. ${q.sol}`); };
      $('va-next').onclick = next;
      $('va-reset').onclick = () => { S.stats = {}; save(); stats(); };
      draw(); stats();
    } }, orodja: {
    aksiomi: { naslov: 'Je to grupa?', html: `<p>Izberi primer, preberi tabelo in najprej napovej, ali je to grupa.</p>
      <label for="ax-sel">Množica in operacija</label><select id="ax-sel"></select><div class="scroll" id="ax-table"></div><div id="ax-out" aria-live="polite"></div>`, start() {
      const num = (els, op) => Alg.build(els, op, String), Z = n => range(n);
      const L = [
        ['{1, 2, 3, 4, 5}, množenje po modulu 6', num([1, 2, 3, 4, 5], (a, b) => a * b % 6)],
        ['{0, …, 5}, seštevanje po modulu 6', num(Z(6), (a, b) => (a + b) % 6)],
        ['{0, …, 5}, množenje po modulu 6', num(Z(6), (a, b) => a * b % 6)],
        ['{1, 2, 3, 4}, množenje po modulu 5', num([1, 2, 3, 4], (a, b) => a * b % 5)],
        ['{0, …, 4}, odštevanje po modulu 5', num(Z(5), (a, b) => mod(a - b, 5))],
        ['{1, 3, 5, 7}, množenje po modulu 8', num([1, 3, 5, 7], (a, b) => a * b % 8)],
        ['{1, 2, 3, 4, 6, 12}, največji skupni delitelj', num([1, 2, 3, 4, 6, 12], Alg.gcd)],
        ['Simetrije trikotnika, kompozicija', Alg.Dn(3)],
        ['{id, r, z} iz simetrij trikotnika, kompozicija', (() => { const g = Alg.Dn(3), pick = [0, 1, 3]; return { names: pick.map(i => g.names[i]), t: pick.map(a => pick.map(b => pick.indexOf(g.t[a][b]))) }; })()],
      ];
      let guess = null;
      const draw = () => {
        const g = L[S.ax][1], N = g.names, c = Alg.check(g);
        const hit = new Set();
        if (guess !== null) { if (c.closed) hit.add(String(c.closed)); else if (c.id >= 0) g.t.forEach((r, a) => r.forEach((x, b) => x === c.id && hit.add(a + ',' + b))); }
        $('ax-table').innerHTML = `<table><tr><th></th>${N.map(n => `<th scope="col">${n}</th>`).join('')}</tr>${g.t.map((r, a) => `<tr><th scope="row">${N[a]}</th>${r.map((x, b) => `<td class="${x < 0 ? 'no' : hit.has(a + ',' + b) ? 'hit' : ''}">${x < 0 ? '✕' : N[x]}</td>`).join('')}</tr>`).join('')}</table>`;
        if (guess === null) {
          $('ax-out').innerHTML = '<p>✕ pomeni, da rezultat ni v množici. Najprej napovej: je to grupa?</p><div class="row"><button data-g="1">Je grupa</button><button data-g="0">Ni grupa</button></div>';
          return;
        }
        const li = (ok, name, why) => `<li><b class="${ok ? 'good' : 'bad'}">${ok ? '✓' : '✕'} ${name}</b>${why ? '. ' + why : ''}</li>`;
        const e = c.id >= 0 ? N[c.id] : null, T = c.assoc?.map(i => N[i]);
        const [x, y, z] = c.assoc ?? [], v = (a, b) => N[g.t[a][b]];
        $('ax-out').innerHTML = `<p class="${guess === c.group ? 'good' : 'bad'}">${guess === c.group ? 'Pravilna napoved' : 'Napoved ni pravilna'}: ${c.group ? 'to je grupa' : 'to ni grupa'}${c.group ? (c.comm ? ', ki ni komutativna' : ', in to komutativna') : ''}.</p><ul class="checks">` +
          li(!c.closed, 'Zaprtost', c.closed && `Produkt ${N[c.closed[0]]} in ${N[c.closed[1]]} ni v množici.`) +
          li(!c.assoc, 'Asociativnost', c.assoc ? `Protiprimer: (${T[0]}∗${T[1]})∗${T[2]} = ${v(g.t[x][y], z)}, ${T[0]}∗(${T[1]}∗${T[2]}) = ${v(x, g.t[y][z])}.` : c.closed && 'Velja povsod, kjer so vmesni rezultati v množici.') +
          li(e !== null, 'Nevtralni element', e !== null ? `To je ${e}.` : 'Noben element ne pusti vseh drugih pri miru z obeh strani.') +
          li(c.noInv && !c.noInv.length, 'Inverzi', !c.noInv ? 'Brez nevtralnega elementa o inverzih ne moremo govoriti.' : c.noInv.length ? `Brez inverza: ${c.noInv.map(i => N[i]).join(', ')}.` : 'Rumena polja kažejo pare, katerih rezultat je nevtralni element.') +
          `</ul><div class="row"><button data-next="1">Naslednji primer</button></div>`;
      };
      options($('ax-sel'), L.map((x, i) => [i, x[0]]), S.ax); S.ax = +$('ax-sel').value;
      $('ax-sel').onchange = e => { S.ax = +e.target.value; guess = null; save(); draw(); };
      $('ax-out').onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.next) { S.ax = (S.ax + 1) % L.length; $('ax-sel').value = S.ax; guess = null; save(); } else guess = b.dataset.g === '1';
        draw();
      };
      draw();
    } },
    permutacije: { naslov: 'Produkt permutacij', html: `<p>V produktu σ∘τ najprej deluje τ in nato σ. Permutacije množice {1, …, 6} zapiši s cikli.</p>
      <div class="two wide"><div><label for="pe-s">σ</label><input id="pe-s" autocomplete="off" spellcheck="false"><label for="pe-t">τ</label><input id="pe-t" autocomplete="off" spellcheck="false"><p id="pe-err" class="bad" role="alert"></p><div class="row"><button type="button" id="pe-swap">Zamenjaj σ in τ</button><button type="button" id="pe-rand" class="ghost">Naključni</button></div></div>
      <div><svg id="pe-svg" role="img" aria-label="Puščični prikaz produkta permutacij"></svg></div></div><div id="pe-out"></div>`, start() {
      const n = 6; let last;
      const draw = () => {
        const w = $('pe-svg').clientWidth; if (!w || !last) return;
        const [s, t] = last, pad = 34, X = i => pad + 22 + i * (w - 2 * pad - 22) / (n - 1), Y = [28, 158, 288];
        const inv = Alg.inversePerm(t); // barva sledi začetnemu elementu
        const line = (i, j, y, c) => `<path d="M${X(i)} ${Y[y] + 18}C${X(i)} ${Y[y] + 65} ${X(j)} ${Y[y] + 65} ${X(j)} ${Y[y + 1] - 18}" fill="none" stroke="hsl(${c * 60 + 8} 70% 50%)" stroke-width="4"/>`;
        $('pe-svg').setAttribute('viewBox', `0 0 ${w} 316`); $('pe-svg').style.height = '316px';
        $('pe-svg').innerHTML = range(n).map(i => line(i, t[i], 0, i) + line(i, s[i], 1, inv[i])).join('') + Y.map(y => range(n).map(i => `<text x="${X(i)}" y="${y}">${i + 1}</text>`).join('')).join('') + `<text x="14" y="93">τ</text><text x="14" y="223">σ</text>`;
      };
      const read = () => {
        try {
          last = [Alg.parsePerm($('pe-s').value, n), Alg.parsePerm($('pe-t').value, n)];
          $('pe-err').textContent = ''; S.ps = $('pe-s').value; S.pt = $('pe-t').value; save();
        } catch (e) { $('pe-err').textContent = e.message; return; }
        const [s, t] = last, st = Alg.compose(s, t), ts = Alg.compose(t, s);
        const rows = [['σ', s], ['τ', t], ['σ∘τ', st], ['τ∘σ', ts], ['(σ∘τ)⁻¹', Alg.inversePerm(st)]];
        $('pe-out').innerHTML = `<div class="scroll"><table><tr><th></th><th>cikli</th><th>red</th><th>parnost</th></tr>${rows.map(([a, p]) => `<tr><th scope="row">${a}</th><td>${Alg.cycleStr(p)}</td><td>${Alg.permOrder(p)}</td><td>${Alg.isEven(p) ? 'soda' : 'liha'}</td></tr>`).join('')}</table></div><p>${String(st) === String(ts) ? 'σ in τ komutirata.' : 'σ in τ ne komutirata, produkta pa imata vseeno enako zgradbo ciklov, ker sta konjugirana.'}</p>`;
        draw();
      };
      $('pe-s').value = S.ps; $('pe-t').value = S.pt;
      $('pe-s').oninput = $('pe-t').oninput = read;
      $('pe-swap').onclick = () => { [$('pe-s').value, $('pe-t').value] = [$('pe-t').value, $('pe-s').value]; read(); };
      $('pe-rand').onclick = () => { for (const i of ['pe-s', 'pe-t']) $(i).value = Alg.cycleStr(Vaje.shuffle(Math.random, range(n))); read(); };
      read(); const ro = new ResizeObserver(draw); ro.observe($('pe-svg'));
    } },
    odseki: { naslov: 'Podgrupa, odseki in kvocientna grupa', html: `<p>Izberi generatorje podgrupe <i>H</i>. Tabela se preuredi po levih odsekih <i>aH</i>. Če barve sestavijo enobarvne bloke, je <i>H</i> edinka.</p>
      <div class="two wide"><div><label for="co-sel">Grupa</label><select id="co-sel"></select><p class="lab" id="co-lab">Generatorji podgrupe</p><div id="co-gens" class="chips" role="group" aria-labelledby="co-lab"></div><div id="co-out" aria-live="polite"></div></div><div class="scroll" id="co-table"></div></div>`, start() {
      const G = {
        D4: ['D₄, simetrije kvadrata', Alg.Dn(4)], S3: ['S₃, permutacije treh elementov', Alg.Sn(3)], Q8: ['Q₈, kvaternionska grupa', Alg.Q8()], A4: ['A₄, sode permutacije štirih elementov', Alg.An(4)],
        V4: ['ℤ₂ × ℤ₂, seštevanje', Alg.V4()], Z12: ['ℤ₁₂, seštevanje', Alg.Zn(12)], Z8: ['ℤ₈, seštevanje', Alg.Zn(8)], U15: ['ℤ₁₅*, obrnljivi elementi, množenje', Alg.Un(15)], D6: ['D₆, simetrije šestkotnika', Alg.Dn(6)],
      };
      const draw = () => {
        const g = G[S.co][1], N = g.names, gens = S.gens.map(x => N.indexOf(x)).filter(i => i >= 0);
        const H = Alg.generated(g, gens), C = Alg.cosets(g, H), norm = Alg.isNormal(g, H), of = [];
        C.forEach((c, i) => c.forEach(x => (of[x] = i)));
        chips($('co-gens'), N, i => gens.includes(i), i => { S.gens = gens.includes(i) ? S.gens.filter(x => x !== N[i]) : [...S.gens, N[i]]; save(); draw(); });
        const name = a => (H.includes(a) ? 'H' : g.add ? `${N[a]} + H` : `${N[a]}H`), set = c => '{' + c.map(x => N[x]).join(', ') + '}';
        let why = '';
        if (!norm) {
          const a = range(N.length).find(a => H.some(h => !H.includes(g.t[g.t[a][h]][g.t[a].indexOf(Alg.identity(g))])));
          const right = H.map(h => g.t[h][a]);
          why = `<p class="bad">H ni edinka.</p><p>Levi in desni odsek se razlikujeta: <span class="big">${N[a]}H = ${set(H.map(h => g.t[a][h]))}, H${N[a]} = ${set(right)}</span></p>`;
        } else why = `<p class="good">H je edinka, zato je G/H grupa reda ${C.length}.</p>`;
        $('co-out').innerHTML = `<p class="big">H = ${set(H)}</p><p>|G| = |H| · število odsekov: <b>${N.length} = ${H.length} · ${C.length}</b></p>${why}<p class="chips">${C.map((c, i) => `<span class="key" style="background:${color(i, C.length)}">${name(c[0])}</span>`).join('')}</p>`;
        const ord = C.flat(), cut = i => i && i % H.length === 0;
        $('co-table').innerHTML = `<table><tr><th></th>${ord.map((x, i) => `<th scope="col" class="${cut(i) ? 'gap' : ''}">${N[x]}</th>`).join('')}</tr>${ord.map((a, i) => `<tr class="${cut(i) ? 'gapr' : ''}"><th scope="row">${N[a]}</th>${ord.map((b, j) => { const x = g.t[a][b]; return `<td class="${cut(j) ? 'gap' : ''}" style="background-color:${color(of[x], C.length)}">${N[x]}</td>`; }).join('')}</tr>`).join('')}</table>`;
      };
      if (!(S.co in G)) S.co = 'D4';
      options($('co-sel'), Object.entries(G).map(([k, v]) => [k, v[0]]), S.co);
      $('co-sel').onchange = e => { S.co = e.target.value; const g = G[S.co][1]; S.gens = [g.names[g.add && g.names.length > 4 ? 4 : 1]]; save(); draw(); };
      draw();
    } },
    homomorfizmi: { naslov: 'Homomorfizmi med cikličnimi grupami', html: `<p>Vsi homomorfizmi ℤ<sub><i>n</i></sub> → ℤ<sub><i>m</i></sub> so oblike <i>f</i>(<i>x</i>) = <i>kx</i>, vendar vsak <i>k</i> ni dober.</p>
      <div class="two wide"><div><label for="ho-n">n = <output id="ho-no"></output></label><input type="range" id="ho-n" min="2" max="12"><label for="ho-m">m = <output id="ho-mo"></output></label><input type="range" id="ho-m" min="2" max="12"><label for="ho-k">k = <output id="ho-ko"></output></label><input type="range" id="ho-k" min="0" max="11"><div id="ho-out" aria-live="polite"></div></div><svg id="ho-svg" role="img" aria-label="Preslikava elementov Zn v Zm"></svg></div>`, start() {
      const draw = () => {
        const { n, m, k } = S, h = Alg.hom(n, m, k), svg = $('ho-svg'), w = svg.clientWidth;
        for (const x of 'nmk') $(`ho-${x}o`).textContent = S[x];
        if (!w) return;
        const H = Math.max(n, m) * 38 + 50, y = (i, c) => 58 + (i + .5) * (H - 60) / c, x1 = w * .2, x2 = w * .8;
        const col = v => (h.ok ? color(h.im.indexOf(v), h.im.length) : '#bbb');
        const dot = (x, yy, t, c) => `<circle cx="${x}" cy="${yy}" r="16" fill="${c}"/><text x="${x}" y="${yy}" style="fill:#241210">${t}</text>`;
        svg.setAttribute('viewBox', `0 0 ${w} ${H}`); svg.style.height = H + 'px';
        svg.innerHTML = `<text x="${x1}" y="20">ℤ${sub(n)}</text><text x="${x2}" y="20">ℤ${sub(m)}</text>` +
          h.map.map((v, i) => `<path d="M${x1} ${y(i, n)}C${w / 2} ${y(i, n)} ${w / 2} ${y(v, m)} ${x2} ${y(v, m)}" fill="none" stroke="${col(v)}" stroke-width="4"/>`).join('') +
          range(n).map(i => dot(x1, y(i, n), i, col(h.map[i]))).join('') + range(m).map(i => dot(x2, y(i, m), i, h.im.includes(i) ? col(i) : '#d9b9b0')).join('');
        $('ho-out').innerHTML = h.ok
          ? `<p class="good">f je homomorfizem, ker ${m} deli ${n} · ${k} = ${n * k}.</p><p class="big">ker f = {${h.ker.join(', ')}}<br>im f = {${h.im.join(', ')}}</p><p>Elementi iste barve tvorijo en odsek jedra. Po <b>izreku o izomorfizmu 1.5</b> je ℤ<sub>${n}</sub>/ker f ≅ im f, zato je ${n} = ${h.ker.length} · ${h.im.length}.</p>${h.ker.length === 1 ? `<p>Jedro je trivialno, torej je f injektiven${n === m ? ' in celo izomorfizem' : ''}.</p>` : ''}`
          : `<p class="bad">To ni homomorfizem.</p><p>V ℤ<sub>${n}</sub> je ${n} = 0, zato bi moralo biti ${n} · ${k} = ${n * k} v ℤ<sub>${m}</sub> enako 0. Dobimo pa ${n * k % m}. Dobri k so: ${range(m).filter(j => j * n % m === 0).join(', ')}.</p>`;
      };
      const sub = v => String(v).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');
      const sync = () => { $('ho-k').max = S.m - 1; S.k = Math.min(S.k, S.m - 1); for (const x of 'nmk') $('ho-' + x).value = S[x]; draw(); };
      for (const x of 'nmk') $('ho-' + x).oninput = e => { S[x] = +e.target.value; save(); sync(); };
      sync(); const ro = new ResizeObserver(draw); ro.observe($('ho-svg').parentElement);
    } },
    kolobar: { naslov: 'Elementi kolobarja ℤₙ', html: `<p>Premakni drsnik in izberi element. Barva pove, ali je obrnljiv ali delitelj niča.</p>
      <label for="ri-n">n = <output id="ri-no"></output></label><input type="range" id="ri-n" min="2" max="36"><div id="ri-tiles" class="tiles" role="group" aria-label="Elementi kolobarja"></div><div id="ri-el" class="note" aria-live="polite"></div><div id="ri-out" aria-live="polite"></div>`, start() {
      const draw = () => {
        const n = S.rn, a = S.ra = Math.min(S.ra, n - 1), T = range(n).map(x => Alg.ringElement(x, n)), e = T[a];
        $('ri-n').value = n; $('ri-no').textContent = n;
        chips($('ri-tiles'), range(n), i => i === a, i => { S.ra = i; save(); draw(); });
        [...$('ri-tiles').children].forEach((b, i) => b.classList.add('t-' + T[i].type));
        const c = t => T.filter(x => x.type === t).length, ds = Alg.divisors(n);
        $('ri-out').innerHTML = `<p class="${c('div') ? 'bad' : 'good'}">${c('div') ? `ℤ<sub>${n}</sub> ni polje, ker ${n} ni praštevilo.` : `ℤ<sub>${n}</sub> je polje, ker je ${n} praštevilo.`}</p><p><span class="key t-unit">obrnljivi: ${c('unit')}</span> <span class="key t-div">delitelji niča: ${c('div')}</span> <span class="key t-zero">ničla</span></p><p><b>Ideali</b> ustrezajo deliteljem števila ${n}: ${ds.map(d => `(${d % n})`).join(', ')}. ${n > 1 && c('div') ? `Maksimalni so ${ds.filter(Alg.isPrime).map(d => `(${d})`).join(', ')}.` : 'Edina ideala sta ničelni in celoten kolobar.'}</p>`;
        let p = a, k = 1; while (p && k < 7) { p = p * a % n; k++; }
        $('ri-el').innerHTML = `<p>${e.type === 'zero' ? '0 ni niti obrnljiv niti (po naši definiciji) delitelj niča.' : e.type === 'unit' ? `${a} je obrnljiv: ${a} · ${e.inv} = ${a * e.inv} ≡ 1 (mod ${n})` : `${a} je delitelj niča: ${a} · ${e.wit} = ${a * e.wit} ≡ 0 (mod ${n})`}</p>` +
          (a ? `<p>Glavni ideal (${a}) = {${[...new Set(range(n).map(x => a * x % n))].sort((x, y) => x - y).join(', ')}}</p>` : '') +
          (e.type === 'div' && !p ? `<p>Je tudi nilpotenten: ${a}${Alg.sup(k)} = 0.</p>` : '') + (a > 1 && a * a % n === a ? `<p>Je tudi idempotent: ${a}² = ${a}.</p>` : '');
      };
      $('ri-n').oninput = e => { S.rn = +e.target.value; save(); draw(); };
      draw();
    } },
    polja: { naslov: 'Računaj v končnem polju', html: `<p>Izberi polinom <i>f</i>. Računamo s polinomi, <i>f</i> pa štejemo za 0. Namesto α tukaj pišemo kar x.</p>
      <div class="row"><div class="grow"><label for="fi-p">p in stopnja</label><select id="fi-p"></select></div><div class="grow"><label for="fi-f">Polinom <i>f</i></label><select id="fi-f"></select></div></div><div class="row"><div class="grow"><label for="fi-a">a</label><select id="fi-a"></select></div><div class="grow"><label for="fi-b">b</label><select id="fi-b"></select></div></div>
      <div id="fi-out" class="note" aria-live="polite"></div><div id="fi-tiles" class="tiles poly"></div><p class="small" id="fi-cap"></p>`, start() {
      const { polyStr: str, polyMul, polyMod } = Alg;
      const kinds = ['2,2', '2,3', '3,2', '3,3', '5,2'];
      let p, d, E, F, f;
      const setup = () => {
        [p, d] = S.fp.split(',').map(Number); E = Alg.polys(p, d);
        F = E.map(a => [...a, ...Array(d - a.length).fill(0), 1]);
        const lead = F.filter(g => !Alg.roots(g, p).length), rest = F.filter(g => Alg.roots(g, p).length);
        if (!F.some(g => g.join() === S.ff)) S.ff = lead[0].join();
        $('fi-f').innerHTML = [['Nerazcepni', lead], ['Razcepni', rest]].map(([l, gs]) => `<optgroup label="${l}">${gs.map(g => `<option value="${g}">${str(g)}</option>`).join('')}</optgroup>`).join('');
        $('fi-f').value = S.ff;
        S.a = Math.min(S.a, E.length - 1); S.b = Math.min(S.b, E.length - 1);
        options($('fi-a'), E.map((x, i) => [i, str(x)]), S.a); options($('fi-b'), E.map((x, i) => [i, str(x)]), S.b);
      };
      const draw = () => {
        f = S.ff.split(',').map(Number); const a = E[S.a], b = E[S.b], raw = polyMul(a, b, p), rs = Alg.roots(f, p), q = E.length, ring = `ℤ<sub>${p}</sub>[x]/(${str(f)})`;
        const inv = x => Alg.polyInverse(x, f, p), ai = inv(a);
        let ord = 0; if (ai) { let x = a; ord = 1; while (str(x) !== '1') { x = polyMod(polyMul(x, a, p), f, p); ord++; } }
        const wit = !ai && a.length && E.slice(1).find(x => !polyMod(polyMul(a, x, p), f, p).length);
        $('fi-out').innerHTML = `<p class="${rs.length ? 'bad' : 'good'}">${ring} ${rs.length ? `ni polje, ker ima f ničlo ${rs.join(', ')}.` : `je polje s ${q} elementi.`}</p>` +
          `<p>a + b = ${str(polyMod(range(d).map(i => ((a[i] ?? 0) + (b[i] ?? 0)) % p), f, p))}</p><p>a · b = ${str(raw)}${raw.length > d ? ` ≡ <b>${str(polyMod(raw, f, p))}</b>` : ''}</p>` +
          (ai ? `<p>a⁻¹ = ${str(ai)}</p><p>Red a v multiplikativni grupi: ${ord}${!rs.length && ord === q - 1 ? ', torej a generira vso grupo' : ''}</p>` : a.length ? `<p>a je delitelj niča: a · (${str(wit)}) = 0</p>` : '<p>a = 0 nima inverza.</p>');
        $('fi-tiles').innerHTML = E.map(x => `<span class="t-${!x.length ? 'zero' : inv(x) ? 'unit' : 'div'}">${str(x)}</span>`).join('');
        $('fi-cap').innerHTML = `Vsi elementi: <span class="key t-unit">obrnljivi</span> ${rs.length ? '<span class="key t-div">delitelji niča</span> ' : ''}<span class="key t-zero">ničla</span>`;
      };
      if (!kinds.includes(S.fp)) S.fp = '2,3';
      options($('fi-p'), kinds.map(k => [k, `p = ${k[0]}, stopnja ${k[2]}`]), S.fp);
      $('fi-p').onchange = e => { S.fp = e.target.value; S.ff = null; setup(); save(); draw(); };
      $('fi-f').onchange = e => { S.ff = e.target.value; save(); draw(); };
      $('fi-a').onchange = e => { S.a = +e.target.value; save(); draw(); };
      $('fi-b').onchange = e => { S.b = +e.target.value; save(); draw(); };
      setup(); draw();
    } },
    ...NOVA
  } };
})();

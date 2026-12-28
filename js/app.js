{
const { range, mod } = Alg;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const KEY = 'abstraktna-algebra-1';
const start = { ax: 0, co: 'D4', gens: ['s'], ps: '(1 2 3)(4 5)', pt: '(2 4 6)', n: 12, m: 8, k: 2, rn: 12, ra: 8, fp: '2,3', ff: null, a: 5, b: 6, proof: 0, topic: 'Vse', type: 0, seed: 7, stats: {} };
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

// ---- kvadrat: stanje [k, e] = r^k s^e ----
{
  const mul = Alg.dMul(4), css = ([k, e]) => `rotate(${-90 * k}deg) scaleX(${e ? -1 : 1})`;
  let g = [0, 0], goal, moves = 0, anim, word = [], dist = {};
  // najkrajše poti od enote; ker je grupa, je od g do cilja razdalja dist(cilj · g⁻¹)
  const queue = [[[0, 0], 0]];
  for (const [x, d] of queue) { if (x in dist) continue; dist[x] = d; queue.push([mul([1, 0], x), d + 1], [mul([0, 1], x), d + 1]); }
  const left = () => dist[mul(goal, g[1] ? g : [mod(-g[0], 4), 0])];
  const newGoal = () => { let x; do x = [Math.floor(Math.random() * 4), Math.floor(Math.random() * 2)]; while (dist[mul(x, g[1] ? g : [mod(-g[0], 4), 0])] < 2); goal = x; moves = 0; };
  const show = done => {
    $('sq').style.transform = css(g); $('sq-goal').style.transform = css(goal);
    $('sq-word').textContent = word.length ? `${word.slice(0, 9).join('') + (word.length > 9 ? '…' : '')} = ${Alg.dName(g)}` : 'e, kvadrat miruje';
    $('sq-info').innerHTML = word.length ? 'Zadnji premik zapišemo na levo, ker je produkt kompozicija preslikav.' : 'Poskusi najprej <i>r</i>, nato <i>s</i>. Potem začni znova in vrstni red zamenjaj. Rezultata nista enaka: <i>sr</i> = <i>r</i>³<i>s</i> ≠ <i>rs</i>.';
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
  $('sq-s').onclick = () => act([0, 1], 's');
  $('sq-0').onclick = () => { anim?.cancel(); g = [0, 0]; word = []; newGoal(); show(); };
  newGoal(); show();
}

// ---- aksiomi ----
{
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
    ['{e, r, s} iz simetrij trikotnika, kompozicija', (() => { const g = Alg.Dn(3), pick = [0, 1, 3]; return { names: pick.map(i => g.names[i]), t: pick.map(a => pick.map(b => pick.indexOf(g.t[a][b]))) }; })()],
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
    $('ax-out').innerHTML = `<p class="${guess === c.group ? 'good' : 'bad'}">${guess === c.group ? 'Pravilna napoved' : 'Napoved ni pravilna'}: ${c.group ? 'to je grupa' : 'to ni grupa'}${c.group ? (c.comm ? ', ki ni Abelova' : ', in to Abelova') : ''}.</p><ul class="checks">` +
      li(!c.closed, 'Zaprtost', c.closed && `Produkt ${N[c.closed[0]]} in ${N[c.closed[1]]} ni v množici.`) +
      li(!c.assoc, 'Asociativnost', c.assoc ? `Protiprimer: (${T[0]}∗${T[1]})∗${T[2]} = ${v(g.t[x][y], z)}, ${T[0]}∗(${T[1]}∗${T[2]}) = ${v(x, g.t[y][z])}.` : c.closed && 'Velja povsod, kjer so vmesni rezultati v množici.') +
      li(e !== null, 'Enota', e !== null ? `Enota je ${e}.` : 'Noben element ne pusti vseh drugih pri miru z obeh strani.') +
      li(c.noInv && !c.noInv.length, 'Inverzi', !c.noInv ? 'Brez enote o inverzih ne moremo govoriti.' : c.noInv.length ? `Brez inverza: ${c.noInv.map(i => N[i]).join(', ')}.` : 'Rumena polja kažejo pare z enoto kot rezultatom.') +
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
}

// ---- podgrupe in odseki ----
{
  const G = {
    D4: ['D₄, simetrije kvadrata', Alg.Dn(4)], S3: ['S₃, permutacije treh elementov', Alg.Sn(3)], Q8: ['Q₈, kvaternionska grupa', Alg.Q8()], A4: ['A₄, sode permutacije štirih elementov', Alg.An(4)],
    V4: ['V₄, Kleinova četverka', Alg.V4()], Z12: ['ℤ₁₂, seštevanje', Alg.Zn(12)], Z8: ['ℤ₈, seštevanje', Alg.Zn(8)], U15: ['ℤ₁₅*, obrnljivi elementi, množenje', Alg.Un(15)], D6: ['D₆, simetrije šestkotnika', Alg.Dn(6)],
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
  $('co-sel').onchange = e => { S.co = e.target.value; const g = G[S.co][1]; S.gens = [g.names[g.add ? 4 : 1]]; save(); draw(); };
  draw();
}

// ---- permutacije ----
{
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
}

// ---- homomorfizmi ----
{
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
      ? `<p class="good">f je homomorfizem, ker ${m} deli ${n} · ${k} = ${n * k}.</p><p class="big">ker f = {${h.ker.join(', ')}}<br>im f = {${h.im.join(', ')}}</p><p>Elementi iste barve tvorijo en odsek jedra. Po <b>prvem izreku o izomorfizmu</b> je ℤ<sub>${n}</sub>/ker f ≅ im f, zato je ${n} = ${h.ker.length} · ${h.im.length}.</p>${h.ker.length === 1 ? `<p>Jedro je trivialno, torej je f injektiven${n === m ? ' in celo izomorfizem' : ''}.</p>` : ''}`
      : `<p class="bad">To ni homomorfizem.</p><p>V ℤ<sub>${n}</sub> je ${n} = 0, zato bi moralo biti ${n} · ${k} = ${n * k} v ℤ<sub>${m}</sub> enako 0. Dobimo pa ${n * k % m}. Dobri k so: ${range(m).filter(j => j * n % m === 0).join(', ')}.</p>`;
  };
  const sub = v => String(v).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');
  const sync = () => { $('ho-k').max = S.m - 1; S.k = Math.min(S.k, S.m - 1); for (const x of 'nmk') $('ho-' + x).value = S[x]; draw(); };
  for (const x of 'nmk') $('ho-' + x).oninput = e => { S[x] = +e.target.value; save(); sync(); };
  sync(); const ro = new ResizeObserver(draw); ro.observe($('ho-svg').parentElement);
}

// ---- kolobarji ----
{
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
}

// ---- končna polja ----
{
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
}

// ---- dokazi ----
{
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
}

// ---- vaje ----
{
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
}
}

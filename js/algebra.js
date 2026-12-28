// Računsko jedro: brez dostopa do strani, zato ga lahko testiramo v Node.
const Alg = (() => {
  const range = n => Array.from({ length: n }, (_, i) => i);
  const mod = (a, n) => ((a % n) + n) % n;
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const lcm = (a, b) => (a / gcd(a, b)) * b;
  const divisors = n => range(n).map(i => i + 1).filter(d => n % d === 0);
  const phi = n => range(n).filter(i => gcd(i + 1, n) === 1).length;
  const isPrime = n => n > 1 && divisors(n).length === 2;
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = n => String(n).split('').map(c => SUP[c]).join('');
  const pow = (s, k) => (k === 0 ? '' : k === 1 ? s : s + sup(k));

  // ---- strukture z eno operacijo: { names, t }, kjer je t[a][b] indeks produkta ali -1 ----
  function build(els, op, name) {
    const key = new Map(els.map((e, i) => [JSON.stringify(e), i]));
    return {
      names: els.map(name),
      t: els.map(a => els.map(b => key.get(JSON.stringify(op(a, b))) ?? -1)),
    };
  }
  // Prvi protiprimer za vsak aksiom ali null, če aksiom velja.
  function check({ t }) {
    const R = range(t.length), r = {};
    r.closed = null;
    for (const a of R) for (const b of R) if (t[a][b] < 0) r.closed ??= [a, b];
    const m = (a, b) => (a < 0 || b < 0 ? -1 : t[a][b]);
    r.assoc = null;
    for (const a of R) for (const b of R) for (const c of R) {
      const ab = m(a, b), bc = m(b, c);
      if (ab < 0 || bc < 0) continue; // vmesni rezultat ni v množici
      if (m(ab, c) !== m(a, bc)) r.assoc ??= [a, b, c];
    }
    r.id = R.findIndex(e => R.every(a => t[e][a] === a && t[a][e] === a));
    r.noInv = r.id < 0 ? null : R.filter(a => !R.some(b => t[a][b] === r.id && t[b][a] === r.id));
    r.comm = null;
    for (const a of R) for (const b of R) if (t[a][b] !== t[b][a]) r.comm ??= [a, b];
    r.group = !r.closed && !r.assoc && r.id >= 0 && !r.noInv.length;
    return r;
  }

  // ---- permutacije: seznam slik, od 0 naprej; compose(a,b) = a∘b (najprej b) ----
  const compose = (a, b) => b.map(x => a[x]);
  const inversePerm = p => p.reduce((r, x, i) => ((r[x] = i), r), []);
  function cycles(p) {
    const seen = new Set(), out = [];
    for (const i of range(p.length)) {
      if (seen.has(i)) continue;
      const c = [];
      for (let j = i; !seen.has(j); j = p[j]) { seen.add(j); c.push(j); }
      if (c.length > 1) out.push(c);
    }
    return out;
  }
  const cycleStr = (p, sep = ' ') => cycles(p).map(c => '(' + c.map(x => x + 1).join(sep) + ')').join('') || 'id';
  const permOrder = p => cycles(p).reduce((m, c) => lcm(m, c.length), 1);
  const isEven = p => cycles(p).reduce((s, c) => s + c.length - 1, 0) % 2 === 0;
  // Cikli se množijo kot preslikave, z desne proti levi. Vrne permutacijo ali vrže napako z razlago.
  function parsePerm(str, n) {
    const s = str.replace(/\s+/g, ' ').trim();
    if (s === '' || s === 'e' || s === 'id' || s === '()') return range(n);
    if (!/^(\([\d ,]*\) ?)+$/.test(s)) throw Error('Zapiši cikle v oklepajih, na primer (1 2 3)(4 5).');
    return s.match(/\([^)]*\)/g).map(c => {
      const inner = c.slice(1, -1).trim();
      const xs = !inner ? [] : (/[ ,]/.test(inner) ? inner.split(/[ ,]+/).filter(Boolean) : inner.split('')).map(Number);
      const bad = xs.find(x => x < 1 || x > n);
      if (bad !== undefined) throw Error(`Število ${bad} ni med 1 in ${n}.`);
      if (new Set(xs).size < xs.length) throw Error(`V ciklu ${c} se število ponovi.`);
      const p = range(n);
      xs.forEach((x, i) => (p[x - 1] = xs[(i + 1) % xs.length] - 1));
      return p;
    }).reduceRight((acc, p) => compose(p, acc), range(n));
  }
  function allPerms(n) {
    if (!n) return [[]];
    return allPerms(n - 1).flatMap(p => range(n).map(i => [...p.slice(0, i), n - 1, ...p.slice(i)]));
  }

  // ---- grupe ----
  const Zn = n => ({ ...build(range(n), (a, b) => (a + b) % n, String), add: true });
  const Un = n => build(range(n).filter(a => gcd(a, n) === 1), (a, b) => (a * b) % n, String);
  // element [k, e] = r^k z^e, pri čemer velja zr = r⁻¹z; izpišemo ga kot v skripti: r^i ali zr^i
  const dMul = n => ([a, e], [b, f]) => [mod(a + (e ? -b : b), n), (e + f) % 2];
  const dName = n => ([k, e]) => (e ? 'z' + pow('r', mod(-k, n)) : pow('r', k) || 'id');
  const Dn = n => build([0, 1].flatMap(e => range(n).map(i => [e ? mod(-i, n) : i, e])), dMul(n), dName(n));
  const permGroup = ps => build(ps.sort((a, b) => permOrder(a) - permOrder(b) || cycleStr(a).localeCompare(cycleStr(b))), compose, p => cycleStr(p, ''));
  const Sn = n => permGroup(allPerms(n));
  const An = n => permGroup(allPerms(n).filter(isEven));
  const V4 = () => ({ ...build(range(4), (a, b) => a ^ b, i => `(${i >> 1},${i & 1})`), add: true });
  function Q8() {
    // element [predznak, enota], enote 1 i j k
    const u = [[[0, 0], [0, 1], [0, 2], [0, 3]], [[0, 1], [1, 0], [0, 3], [1, 2]], [[0, 2], [1, 3], [1, 0], [0, 1]], [[0, 3], [0, 2], [1, 1], [1, 0]]];
    const els = range(4).flatMap(i => [[0, i], [1, i]]);
    return build(els, ([s, a], [t, b]) => [(s + t + u[a][b][0]) % 2, u[a][b][1]], ([s, a]) => (s ? '−' : '') + '1ijk'[a]);
  }
  const identity = g => g.t.findIndex((row, e) => row.every((x, i) => x === i) && g.t.every((r, i) => r[e] === i));
  function generated(g, gens) {
    const H = new Set([identity(g)]);
    for (const h of H) for (const x of gens) H.add(g.t[h][x]); // Set med obhodom raste
    return [...H].sort((a, b) => a - b);
  }
  const order = (g, a) => generated(g, [a]).length;
  function cosets(g, H, side = 'left') {
    const seen = new Set(), out = [];
    for (const a of range(g.t.length)) {
      if (seen.has(a)) continue;
      const c = H.map(h => (side === 'left' ? g.t[a][h] : g.t[h][a]));
      c.forEach(x => seen.add(x));
      out.push(c);
    }
    return out;
  }
  function isNormal(g, H) {
    const s = c => c.map(x => [...x].sort((a, b) => a - b).join()).sort().join('|');
    return s(cosets(g, H)) === s(cosets(g, H, 'right'));
  }

  // ---- homomorfizem Z_n → Z_m, x ↦ kx ----
  function hom(n, m, k) {
    const ok = (k * n) % m === 0, map = range(n).map(x => (k * x) % m);
    return { ok, map, ker: range(n).filter(x => !map[x]), im: [...new Set(map)].sort((a, b) => a - b) };
  }

  // ---- kolobar Z_n ----
  function ringElement(a, n) {
    if (a === 0) return { type: 'zero' };
    const inv = range(n).find(x => (a * x) % n === 1 % n);
    if (inv !== undefined) return { type: 'unit', inv };
    return { type: 'div', wit: range(n).find(x => x > 0 && (a * x) % n === 0) };
  }

  // ---- polinomi nad Z_p: koeficienti od najnižje stopnje ----
  const trim = a => { a = [...a]; while (a.length && !a[a.length - 1]) a.pop(); return a; };
  function polyMul(a, b, p) {
    const r = Array(Math.max(a.length + b.length - 1, 0)).fill(0);
    a.forEach((x, i) => b.forEach((y, j) => (r[i + j] = (r[i + j] + x * y) % p)));
    return trim(r);
  }
  // f mora imeti vodilni koeficient 1
  function polyMod(a, f, p) {
    a = trim(a);
    while (a.length >= f.length) {
      const c = a[a.length - 1], d = a.length - f.length;
      f.forEach((y, i) => (a[i + d] = mod(a[i + d] - c * y, p)));
      a = trim(a);
    }
    return a;
  }
  const polyEval = (f, x, p) => f.reduceRight((s, c) => (s * x + c) % p, 0);
  const roots = (f, p) => range(p).filter(x => !polyEval(f, x, p));
  const polyStr = (a, v = 'x') => trim(a).map((c, i) => (!c ? '' : i === 0 ? String(c) : (c === 1 ? '' : c) + pow(v, i))).filter(Boolean).reverse().join(' + ') || '0';
  // vsi elementi Z_p[x]/(f)
  const polys = (p, d) => range(p ** d).map(i => trim(range(d).map(j => Math.floor(i / p ** j) % p)));
  function polyInverse(a, f, p) {
    return polys(p, f.length - 1).find(b => polyStr(polyMod(polyMul(a, b, p), f, p)) === '1') ?? null;
  }

  // ---- klasifikacija končnih komutativnih grup ----
  const partitions = (n, max = n) => (n ? range(Math.min(n, max)).map(i => Math.min(n, max) - i).flatMap(k => partitions(n - k, k).map(p => [k, ...p])) : [[]]);
  function factor(n) { const out = []; for (let p = 2; p * p <= n; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) out.push([p, e]); } if (n > 1) out.push([n, 1]); return out; }
  // vsaka grupa: { parts: [p^i, …], inv: [d1 | d2 | …] }; zadnji inv je največji red elementa
  function abelian(n) {
    return factor(n).reduce((gs, [p, e]) => gs.flatMap(g => partitions(e).map(q => [...g, q.map(i => p ** i)])), [[]]).map(g => {
      const len = Math.max(0, ...g.map(q => q.length));
      return { parts: g.flat(), inv: range(len).map(i => g.reduce((m, q) => m * (q[len - 1 - i] ?? 1), 1)) };
    });
  }

  // ---- izreki Sylowa ----
  function sylow(n) {
    return factor(n).map(([p, e]) => { const q = p ** e, m = n / q; return { p, e, q, m, cand: divisors(m).filter(d => d % p === 1) }; });
  }

  // ---- Burnsideova lema za ogrlice: vrstice [opis, koliko elementov, koliko ciklov] ----
  function necklace(n, k, flips) {
    const rows = [...divisors(n)].map(d => [`zasuki reda ${d}`, phi(d), n / d]);
    rows[0][0] = 'identiteta';
    if (flips) rows.push(...(n % 2 ? [['zrcaljenja', n, (n + 1) / 2]] : [['zrcaljenja brez fiksne kroglice', n / 2, n / 2], ['zrcaljenja z dvema fiksnima kroglicama', n / 2, n / 2 + 1]]));
    const sum = rows.reduce((s, [, c, z]) => s + c * k ** z, 0), size = flips ? 2 * n : n;
    return { rows, sum, size, count: sum / size };
  }

  // ---- Evklidov algoritem: steps [u, q, v, r] pomeni u = q·v + r; back [x, u, y, v] pomeni d = x·u + y·v ----
  function euclid(a, b) {
    const steps = [], back = [];
    for (let u = a, v = b; v; [u, v] = [v, u % v]) steps.push([u, Math.floor(u / v), v, u % v]);
    const d = steps.length ? steps.at(-1)[2] : a;
    let i = steps.length - 2;
    if (i < 0) return { d, steps, back, s: b ? 0 : 1, t: b ? 1 : 0 };
    let x = 1, y = -steps[i][1];
    back.push([x, steps[i][0], y, steps[i][2]]);
    while (i--) { [x, y] = [y, x - steps[i][1] * y]; back.push([x, steps[i][0], y, steps[i][2]]); }
    return { d, steps, back, s: x, t: y };
  }
  const inverse = (a, n) => { const e = euclid(mod(a, n), n); return e.d === 1 ? mod(e.s, n) : n === 1 ? 0 : null; };
  // ax ≡ b (mod n): vrne null ali { d, x, n } z rešitvijo x po modulu n/d
  function congruence(a, b, n) {
    a = mod(a, n); const d = gcd(a, n); if (mod(b, d)) return { d, ok: false };
    const m = n / d, a1 = a / d, b1 = mod(b, n) / d, inv = inverse(a1, m);
    return { d, ok: true, a1, b1, m, inv, x: mod(inv * b1, m) };
  }

  // ---- deljenje polinomov nad poljem Z_p ----
  const polySub = (a, b, p) => trim(range(Math.max(a.length, b.length)).map(i => mod((a[i] ?? 0) - (b[i] ?? 0), p)));
  function polyDiv(f, g, p) {
    let r = trim(f); const q = Array(Math.max(r.length - g.length + 1, 0)).fill(0), li = inverse(g.at(-1), p), steps = [];
    while (r.length >= g.length) { const d = r.length - g.length, c = r.at(-1) * li % p, t = [...Array(d).fill(0), c]; q[d] = c; const next = polySub(r, polyMul(t, g, p), p); steps.push({ t, from: r, sub: polyMul(t, g, p), to: next }); r = next; }
    return { q: trim(q), r, steps };
  }
  // normiran največji skupni delitelj in s, t z d = s·f + t·g
  function polyGcd(f, g, p) {
    let [a, s, t, b, u, v] = [trim(f), [1], [], trim(g), [], [1]]; const chain = [];
    while (b.length) { const { q, r } = polyDiv(a, b, p); chain.push([a, q, b, r]); [a, s, t, b, u, v] = [b, u, v, r, polySub(s, polyMul(q, u, p), p), polySub(t, polyMul(q, v, p), p)]; }
    const c = a.length ? [inverse(a.at(-1), p)] : []; return { d: polyMul(a, c, p), s: polyMul(s, c, p), t: polyMul(t, c, p), chain };
  }
  // faktorji: [[normiran nerazcepen polinom, eksponent], …] in vodilni koeficient
  function polyFactor(f, p) {
    f = trim(f); const lead = f.at(-1), out = []; f = polyMul(f, [inverse(lead, p)], p);
    for (let d = 1; 2 * d <= f.length - 1; d++) for (const low of polys(p, d)) {
      const g = [...range(d).map(i => low[i] ?? 0), 1]; let e = 0;
      while (f.length >= g.length) { const { q, r } = polyDiv(f, g, p); if (r.length) break; f = q; e++; }
      if (e) out.push([g, e]);
      if (2 * d > f.length - 1) break;
    }
    if (f.length > 1) { const same = out.find(([g]) => String(g) === String(f)); if (same) same[1]++; else out.push([f, 1]); }
    return { lead, factors: out };
  }
  function parsePoly(str, p, max = 8) {
    const s = str.replace(/\s|\*/g, '').replace(/−/g, '-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + [...m].map(c => SUP.indexOf(c)).join(''));
    if (!/^[+-]?(\d+(x(\^\d+)?)?|x(\^\d+)?)([+-](\d+(x(\^\d+)?)?|x(\^\d+)?))*$/i.test(s)) throw Error('Zapiši polinom, na primer 2x^3 + x + 1.');
    const out = [];
    for (const [, sg, c, x, , e] of s.matchAll(/([+-]?)(\d*)(x(\^(\d+))?)?/gi)) {
      if (!c && !x) continue;
      const d = x ? +(e ?? 1) : 0; if (d > max) throw Error(`Stopnja naj bo največ ${max}.`);
      out[d] = mod((out[d] ?? 0) + (sg === '-' ? -1 : 1) * (c ? Number(c) % p : 1), p);
    }
    return trim(Array.from(out, c => c ?? 0));
  }

  // ---- delovanje: acts je seznam [ime, preslikava indeksov točk] ----
  function action(acts, x) {
    return { orbit: [...new Set(acts.map(([, f]) => f[x]))].sort((a, b) => a - b), stab: acts.filter(([, f]) => f[x] === x).map(([n]) => n) };
  }

  return { partitions, factor, abelian, sylow, necklace, euclid, inverse, congruence, polyDiv, polyGcd, polyFactor, parsePoly, action, allPerms, range, mod, gcd, lcm, divisors, phi, isPrime, sup, build, check, compose, inversePerm, cycles, cycleStr, permOrder, isEven, parsePerm, Zn, Un, Dn, Sn, An, V4, Q8, dMul, dName, identity, generated, order, cosets, isNormal, hom, ringElement, polyMul, polyMod, roots, polyStr, polys, polyInverse };
})();
if (typeof module !== 'undefined') module.exports = Alg;

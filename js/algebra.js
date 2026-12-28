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
  const cycleStr = (p, sep = ' ') => cycles(p).map(c => '(' + c.map(x => x + 1).join(sep) + ')').join('') || 'e';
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
  // element [k, e] = r^k s^e, pri čemer velja s r = r⁻¹ s
  const dMul = n => ([a, e], [b, f]) => [mod(a + (e ? -b : b), n), (e + f) % 2];
  const dName = ([k, e]) => pow('r', k) + (e ? 's' : '') || 'e';
  const Dn = n => build([0, 1].flatMap(e => range(n).map(k => [k, e])), dMul(n), dName);
  const permGroup = ps => build(ps.sort((a, b) => permOrder(a) - permOrder(b) || cycleStr(a).localeCompare(cycleStr(b))), compose, p => cycleStr(p, ''));
  const Sn = n => permGroup(allPerms(n));
  const An = n => permGroup(allPerms(n).filter(isEven));
  const V4 = () => build(range(4), (a, b) => a ^ b, i => ['e', 'a', 'b', 'c'][i]);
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

  return { range, mod, gcd, lcm, divisors, phi, isPrime, sup, build, check, compose, inversePerm, cycles, cycleStr, permOrder, isEven, parsePerm, Zn, Un, Dn, Sn, An, V4, Q8, dMul, dName, identity, generated, order, cosets, isNormal, hom, ringElement, polyMul, polyMod, roots, polyStr, polys, polyInverse };
})();
if (typeof module !== 'undefined') module.exports = Alg;

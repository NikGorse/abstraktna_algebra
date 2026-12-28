const test = require('node:test'), eq = require('node:assert').strict;
const A = require('../js/algebra.js'), V = require('../js/vaje.js');

test('vse ponujene grupe so grupe pravilnega reda', () => {
  for (const [g, n, ab] of [[A.Zn(12), 12, 1], [A.Un(15), 8, 1], [A.Dn(3), 6, 0], [A.Dn(4), 8, 0], [A.Sn(3), 6, 0], [A.An(4), 12, 0], [A.V4(), 4, 1], [A.Q8(), 8, 0]]) {
    const c = A.check(g);
    eq.ok(c.group); eq.equal(g.names.length, n); eq.equal(!c.comm, !!ab); eq.equal(new Set(g.names).size, n);
  }
});
test('Q8: ij = k, ji = −k, i² = −1', () => {
  const g = A.Q8(), m = (a, b) => g.names[g.t[g.names.indexOf(a)][g.names.indexOf(b)]];
  eq.deepEqual([m('i', 'j'), m('j', 'i'), m('i', 'i'), m('j', 'k'), m('k', 'i')], ['k', '−k', '−1', 'i', 'j']);
});
test('aksiomi najdejo protiprimere', () => {
  const sub = A.check(A.build(A.range(5), (a, b) => A.mod(a - b, 5), String));
  eq.ok(sub.assoc); eq.equal(sub.id, -1);
  const z6 = A.check(A.build([1, 2, 3, 4, 5], (a, b) => a * b % 6, String));
  eq.ok(z6.closed); eq.ok(!z6.group);
});
test('podgrupe, odseki, edinke', () => {
  const g = A.Dn(4), i = n => g.names.indexOf(n);
  eq.equal(A.generated(g, [i('r'), i('z')]).length, 8);
  eq.ok(!A.isNormal(g, A.generated(g, [i('z')])));
  eq.ok(A.isNormal(g, A.generated(g, [i('r²')])));
  eq.equal(A.cosets(g, A.generated(g, [i('r²')])).length, 4);
});
test('permutacije', () => {
  eq.deepEqual(A.parsePerm('(1 2)(2 3)', 3), [1, 2, 0]);
  eq.equal(A.cycleStr(A.parsePerm('(123)(45)', 6)), '(1 2 3)(4 5)');
  eq.equal(A.permOrder(A.parsePerm('(1 2 3)(4 5)', 6)), 6);
  const p = A.parsePerm('(1 4 2)(3 6)', 6);
  eq.equal(A.cycleStr(A.compose(p, A.inversePerm(p))), 'id');
  for (const s of ['(1 1)', '(1 9)', '1 2', '(1 2']) eq.throws(() => A.parsePerm(s, 6));
});
test('končna polja', () => {
  const f = [1, 1, 0, 1];
  eq.ok(!A.roots(f, 2).length);
  for (const a of A.polys(2, 3).slice(1)) eq.ok(A.polyInverse(a, f, 2));
  eq.equal(A.polyInverse([1, 1], [1, 0, 1], 2), null);
  eq.equal(A.polyStr(A.polyMod([0, 0, 0, 1], f, 2)), 'x + 1');
});
test('naloge: 300 semen vsake vrste', () => {
  V.types.forEach((_, i) => {
    for (let s = 0; s < 300; s++) {
      const e = V.make(i, s);
      eq.ok(!/undefined|NaN/.test(JSON.stringify(e)), JSON.stringify(e));
      if (e.opts) { eq.ok(e.opts.includes(e.a)); eq.equal(new Set(e.opts).size, e.opts.length); }
      else eq.ok(Number.isInteger(e.a) && e.a >= 0);
    }
  });
});
test('število homomorfizmov se ujema s preštevanjem', () => {
  for (let n = 1; n < 13; n++) for (let m = 1; m < 13; m++) {
    eq.equal(A.range(m).filter(k => A.hom(n, m, k).ok).length, A.gcd(n, m));
    for (const k of A.range(m)) { const h = A.hom(n, m, k); if (h.ok) eq.equal(h.ker.length * h.im.length, n); }
  }
});
test('klasifikacija komutativnih grup', () => {
  const inv = n => A.abelian(n).map(g => g.inv.join()).sort();
  eq.deepEqual(inv(72), ['2,2,18', '2,36', '2,6,6', '3,24', '6,12', '72'].sort());
  eq.equal(A.abelian(16).length, 5); eq.equal(A.partitions(5).length, 7);
  for (const g of A.abelian(720)) { eq.equal(g.inv.reduce((a, b) => a * b), 720); eq.equal(g.parts.reduce((a, b) => a * b), 720); g.inv.slice(1).forEach((x, i) => eq.equal(x % g.inv[i], 0)); }
});
test('ogrlice: Burnside se ujema s preštevanjem orbit', () => {
  eq.equal(A.necklace(8, 3, true).count, 498); eq.equal(A.necklace(4, 2, false).count, 6);
  for (let n = 3; n < 8; n++) for (let k = 1; k < 4; k++) for (const f of [false, true]) {
    const seen = new Set(); let c = 0;
    for (const i of A.range(k ** n)) { const v = A.range(n).map(j => Math.floor(i / k ** j) % k); if (seen.has(v.join())) continue; c++; for (let s = 0; s < n; s++) { seen.add(v.map((_, j) => v[(j + s) % n]).join()); if (f) seen.add(v.map((_, j) => v[A.mod(s - j, n)]).join()); } }
    const N = A.necklace(n, k, f); eq.equal(N.count, c); eq.equal(N.rows.reduce((s, r) => s + r[1], 0), N.size);
  }
});
test('Evklid, kongruence, Sylow', () => {
  for (let a = 1; a < 60; a++) for (let b = 1; b < 60; b++) {
    const e = A.euclid(a, b); eq.equal(e.d, A.gcd(a, b)); eq.equal(e.s * a + e.t * b, e.d); for (const [x, u, y, v] of e.back) eq.equal(x * u + y * v, e.d);
    const n = b + 1, c = A.congruence(a, 7, n), all = A.range(n).filter(x => (a * x - 7) % n === 0);
    eq.deepEqual(all, c.ok ? A.range(c.d).map(i => c.x + i * c.m).sort((x, y) => x - y) : []);
  }
  eq.deepEqual(A.sylow(30).map(x => x.cand), [[1, 3, 5, 15], [1, 10], [1, 6]]); eq.deepEqual(A.sylow(24).map(x => x.cand), [[1, 3], [1, 4]]);
});
test('deljenje in razcep polinomov', () => {
  const { q, r } = A.polyDiv(A.parsePoly('7x^3+3x^2+2', 11), A.parsePoly('2x^2+x+3', 11), 11); eq.equal(A.polyStr(q), '9x + 8'); eq.equal(A.polyStr(r), '9x');
  for (const p of [2, 3, 5]) for (let i = 1; i < 400; i++) {
    const f = A.polys(p, 6)[i % p ** 6], g = A.polys(p, 4)[1 + (i * 7) % (p ** 4 - 1)], add = (a, b) => A.polyMod(A.range(Math.max(a.length, b.length)).map(j => ((a[j] || 0) + (b[j] || 0)) % p), [...Array(20).fill(0), 1], p);
    const d = A.polyDiv(f, g, p); eq.deepEqual(add(A.polyMul(d.q, g, p), d.r), f); eq.ok(d.r.length < g.length);
    const e = A.polyGcd(f, g, p); eq.deepEqual(add(A.polyMul(e.s, f, p), A.polyMul(e.t, g, p)), e.d); eq.ok(!A.polyDiv(f, e.d, p).r.length && !A.polyDiv(g, e.d, p).r.length);
    if (f.length > 1) { const c = A.polyFactor(f, p); eq.deepEqual(c.factors.reduce((s, [h, k]) => A.range(k).reduce(t => A.polyMul(t, h, p), s), [c.lead]), f); for (const [h] of c.factors) for (let k = 1; 2 * k < h.length; k++) for (const l of A.polys(p, k)) eq.ok(A.polyDiv(h, [...A.range(k).map(j => l[j] ?? 0), 1], p).r.length); }
  }
  eq.deepEqual(A.parsePoly('x² - 1', 5), [4, 0, 1]); for (const s of ['', 'x^', '2y', 'x^9', '+']) eq.throws(() => A.parsePoly(s, 5));
});

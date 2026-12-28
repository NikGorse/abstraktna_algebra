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
  eq.equal(A.generated(g, [i('r'), i('s')]).length, 8);
  eq.ok(!A.isNormal(g, A.generated(g, [i('s')])));
  eq.ok(A.isNormal(g, A.generated(g, [i('r²')])));
  eq.equal(A.cosets(g, A.generated(g, [i('r²')])).length, 4);
});
test('permutacije', () => {
  eq.deepEqual(A.parsePerm('(1 2)(2 3)', 3), [1, 2, 0]);
  eq.equal(A.cycleStr(A.parsePerm('(123)(45)', 6)), '(1 2 3)(4 5)');
  eq.equal(A.permOrder(A.parsePerm('(1 2 3)(4 5)', 6)), 6);
  const p = A.parsePerm('(1 4 2)(3 6)', 6);
  eq.equal(A.cycleStr(A.compose(p, A.inversePerm(p))), 'e');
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

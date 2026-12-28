// Vsak rezultat iz rešitev vaj preverimo neodvisno: s preštevanjem ali neposrednim računom.
const test = require('node:test'), eq = require('node:assert').strict, A = require('../js/algebra.js');
const { range: R, mod, gcd } = A, same = eq.deepEqual, j = JSON.stringify;
const G = (els, op) => A.build(els, op, String);
const perms = n => { const f = n => n ? f(n - 1).flatMap(p => R(n).map(i => [...p.slice(0, i), n - 1, ...p.slice(i)])) : [[]]; return f(n); };
const S = n => G(perms(n), A.compose), An = n => G(perms(n).filter(A.isEven), A.compose);
const Z = n => G(R(n), (a, b) => (a + b) % n), D = n => G([0, 1].flatMap(e => R(n).map(k => [k, e])), A.dMul(n));
const X = (...gs) => gs.reduce((g, h) => { const m = h.t.length; const N = g.t.length * m; return { names: R(N).map(i => g.names[Math.floor(i / m)] + ';' + h.names[i % m]), t: R(N).map(i => R(N).map(k => g.t[Math.floor(i / m)][Math.floor(k / m)] * m + h.t[i % m][k % m])) }; });
const ords = g => { const e = A.identity(g); return g.t.map((_, a) => { let x = a, k = 1; while (x !== e) { x = g.t[x][a]; k++; } return k; }); };
const seq = g => { const c = {}; for (const o of ords(g)) c[o] = (c[o] || 0) + 1; return c; };
const inv = (g, a) => g.t[a].indexOf(A.identity(g));
// vse podgrupe reda n, generirane z največ dvema ali tremi elementi
const subs = (g, n, gens = 2) => { const out = new Set(), I = R(g.t.length); const go = (H, k) => { if (H.length === n) out.add(H.join()); if (!k || H.length >= n) return; for (const a of I) if (!H.includes(a)) { const K = A.generated(g, [...H, a]); if (K.length <= n) go(K, k - 1); } }; go([A.identity(g)], gens); return [...out].map(s => s.split(',').map(Number)); };
const P = (s, n) => A.parsePerm(s, n), cyc = A.cycleStr, at = (g, x) => g.names.indexOf(String(x));
const pw = (a, e, m) => { let r = 1n; a = BigInt(a) % BigInt(m); e = BigInt(e); const M = BigInt(m); while (e) { if (e & 1n) r = r * a % M; a = a * a % M; e >>= 1n; } return Number(r); };

test('1. list', () => {
  eq.equal(A.phi(88), 40); eq.equal(A.divisors(88).length, 8);
  same([3, 4, 5].map(n => perms(n).some(p => A.permOrder(p) === 6)), [false, false, true]);
  same(seq(An(4)), { 1: 1, 2: 3, 3: 8 });
  same([cyc(P('(123)(12)(34)', 4)), cyc(P('(12)(34)(123)', 4))], ['(1 3 4)', '(2 4 3)']);
  same(seq(Z(60)), { 1: 1, 2: 1, 3: 2, 4: 2, 5: 4, 6: 2, 10: 4, 12: 4, 15: 8, 20: 8, 30: 8, 60: 16 });
  same(seq(D(12)), { 1: 1, 2: 13, 3: 2, 4: 2, 6: 2, 12: 4 }); same(seq(S(4)), { 1: 1, 2: 9, 3: 8, 4: 6 });
  same([cyc(P('(12)(13)', 3)), cyc(P('(13)(12)', 3))], ['(1 3 2)', '(1 2 3)']);
  for (const n of [3, 4, 5, 6, 7, 8]) { const g = D(n), H = subs(g, 2); same([H.length, H.filter(h => A.isNormal(g, h)).length], n % 2 ? [n, 0] : [n + 1, 1]); }
});
test('2. list', () => {
  same(seq(Z(20)), { 1: 1, 2: 1, 4: 2, 5: 4, 10: 4, 20: 8 }); same(seq(An(5)), { 1: 1, 2: 15, 3: 20, 5: 24 });
  eq.equal(cyc(P('(12)(45)(123)(12)(45)', 5)), '(1 3 2)');
  same([seq(D(6)), seq(Z(6)), seq(S(3))], [{ 1: 1, 2: 7, 3: 2, 6: 2 }, { 1: 1, 2: 1, 3: 2, 6: 2 }, { 1: 1, 2: 3, 3: 2 }]);
  same(seq(X(D(6), Z(6), S(3))), { 1: 1, 2: 63, 3: 26, 6: 342 });
  const s5 = S(5), o = ords(s5), V = subs(s5, 4).filter(H => H.every(x => o[x] < 4)); eq.equal(V.length, 20); eq.ok(!V.some(H => A.isNormal(s5, H)));
  const d = D(34), H = subs(d, 4); eq.equal(H.length, 17); eq.ok(!H.some(h => A.isNormal(d, h)));
  const q = seq(X(Z(5), D(21))); same([q[2], q[15]], [21, 8]);
});
test('3. list', () => {
  const t = [[X(Z(8), Z(9)), 72, 1], [X(Z(3), Z(24)), 24, 1], [X(Z(2), Z(36)), 36, 3], [X(Z(6), Z(12)), 12, 3], [X(Z(2), Z(2), Z(18)), 18, 7], [X(Z(2), Z(6), Z(6)), 6, 7]];
  for (const [g, max, n] of t) same([Math.max(...ords(g)), subs(g, 4).length], [max, n]);
  const Q8 = A.Q8(), aff = G([1, 2, 3, 4].flatMap(a => R(5).map(b => [a, b])), ([a, b], [c, d]) => [a * c % 5, (a * d + b) % 5]);
  const N = [[D(100), 101, 20], [X(Z(2), D(50)), 103, 20], [X(D(4), Z(25)), 5, 20], [X(Q8, Z(25)), 1, 20], [X(D(4), Z(5), Z(5)), 5, 0], [X(Q8, Z(5), Z(5)), 1, 0], [X(Z(5), D(20)), 21, 0], [X(D(5), D(10)), 71, 0], [X(Z(10), aff), 11, 0]];
  for (const [g, a, b] of N) { eq.equal(g.t.length, 200); eq.ok(g.t.some((r, x) => r.some((v, y) => v !== g.t[y][x]))); const q = seq(g); same([q[2], q[25] || 0], [a, b]); }
  const el = ['e', '(123)', '(132)', '(12)', '(13)', '(23)'].map(s => P(s, 3)), L = g => cyc(el.map(x => el.findIndex(y => j(y) === j(A.compose(g, x)))));
  same([L(el[1]), L(el[3])], ['(1 2 3)(4 5 6)', '(1 4)(2 6)(3 5)']);
  const mul = A.dMul(5), zr = i => mul([0, 1], [i, 0]), E = [...R(5).map(i => [i, 0]), ...R(5).map(zr)], M = g => cyc(E.map(x => E.findIndex(y => j(y) === j(mul(g, x)))));
  same([M([1, 0]), M([0, 1])], ['(1 2 3 4 5)(6 10 9 8 7)', '(1 6)(2 7)(3 8)(4 9)(5 10)']);
  const T = 'abcdefgh', r = [...'bahgdcfe'], z = [...'hgdcfeba']; // r: a↔b, g↔h, c→f; z podan na listu
  const rr = Object.fromEntries([['a', 'b'], ['b', 'a'], ['g', 'h'], ['h', 'g'], ['c', 'f'], ['e', 'd']]), zz = Object.fromEntries([...T].map((x, i) => [x, z[i]]));
  let ok = 0; for (const [d, f] of [['c', 'e'], ['e', 'c']]) { const q = { ...rr, d, f }; const pw4 = x => q[q[q[q[x]]]]; if ([...T].every(x => pw4(x) === x && zz[zz[x]] === x && q[zz[q[zz[x]]]] === x)) ok++; } eq.ok(ok > 0);
  for (const n of [3, 4, 5, 6, 7, 8]) eq.equal(j(seq(X(D(n), Z(2)))) === j(seq(D(2 * n))), n % 2 === 1);
  const g = X(Z(6), Z(8)), H = A.generated(g, [4 * 8 + 4]); eq.equal(H.length, 6);
  const o = (a, b) => R(9).slice(1).find(k => H.includes(k * a % 6 * 8 + k * b % 8)); same([0, 1].flatMap(a => R(4).map(b => o(a, b))), [1, 4, 2, 4, 2, 4, 2, 4]);
});
test('4. list', () => {
  const ac = (s, x) => s.map(i => x[i]), s = P('(12)', 3), t = P('(23)', 3), x = [0, 1, 2];
  same([ac(s, ac(t, x)), ac(A.compose(s, t), x), cyc(A.compose(s, t))], [[2, 0, 1], [1, 2, 0], '(1 2 3)']);
  const orb = (Gr, f, x) => new Set(Gr.map(g => j(f(g, x)))).size, st = (Gr, f, x) => Gr.filter(g => j(f(g, x)) === j(x));
  const s3 = perms(3); same([[0, 1, 2], [2, 1, 1], [1, 3, 1]].map(v => [orb(s3, ac, v), st(s3, ac, v).map(p => cyc(p)).sort()]), [[6, ['id']], [3, ['(2 3)', 'id']], [3, ['(1 3)', 'id']]]);
  const s4 = perms(4), im = (p, m) => m.map(v => p[v]); same([[0, 0, 0, 0], [0, 1, 1, 0], [0, 1, 2, 0], [0, 1, 2, 3]].map(m => orb(s4, im, m)), [4, 12, 24, 24]);
  eq.equal(A.permOrder(P('(1 6 9)(2 10)(3 4 5 7 8)', 10)), 30);
  const m = A.dMul(4), z = [0, 1], zr = i => m(z, [i, 0]), O = x => new Set([x, m(z, x), m(x, z), m(m(z, x), z)].map(j)), set = (...a) => new Set(a.map(j));
  same([O([0, 0]), O([2, 0]), O([1, 0])], [set([0, 0], z), set([2, 0], zr(2)), set([1, 0], [3, 0], zr(1), zr(3))]);
  const sizes = d => d.flatMap(a => d.map(b => a + b)); eq.ok(!sizes([1, 2, 5, 10]).includes(13));
  same([...new Set(sizes([1, 2, 5, 10]))].sort((a, b) => a - b), [2, 3, 4, 6, 7, 10, 11, 12, 15, 20]);
  // matrike 2x2 nad Z2, D4 (d1)
  const rr = ([a, b, c, d]) => [b, d, a, c], zz = ([a, b, c, d]) => [b, a, d, c], D4 = R(8).map(i => ({ n: (i > 3 ? 'z' : '') + 'r' + i % 4, f: v => { for (let k = 0; k < i % 4; k++) v = rr(v); return i > 3 ? zz(v) : v; } }));
  const F = v => [new Set(D4.map(g => j(g.f(v)))).size, D4.filter(g => j(g.f(v)) === j(v)).map(g => g.n).join()];
  for (const v of R(16).map(i => [i & 1, i >> 1 & 1, i >> 2 & 1, i >> 3])) eq.equal(j(zz(rr(zz(rr(v))))), j(v));
  same([[1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 0, 1], [0, 1, 1, 1]].map(F), [[4, 'r0,zr3'], [4, 'r0,zr0'], [2, 'r0,r2,zr1,zr3'], [4, 'r0,zr3']]);
  same([D4[5].f([1, 2, 3, 4]), D4[7].f([1, 2, 3, 4])], [[4, 2, 3, 1], [1, 3, 2, 4]]);
  // kocka (d3)
  const e = [[1, 2], [2, 6], [6, 5], [5, 1], [4, 3], [3, 7], [7, 8], [8, 4], [1, 4], [2, 3], [6, 7], [5, 8]], adj = new Set(e.flatMap(([a, b]) => [a + '' + b, b + '' + a])), auto = p => e.every(([a, b]) => adj.has((p[a - 1] + 1) + '' + (p[b - 1] + 1)));
  const K = perms(8).filter(auto); same([K.length, K.filter(p => !p[0]).length], [48, 6]);
  for (const c of ['(2 4 5)(3 8 6)', '(2 4)(6 8)', '(1 2)(3 4)(5 6)(7 8)', '(1 4)(2 3)(5 8)(6 7)', '(1 5)(2 6)(3 7)(4 8)']) eq.ok(auto(P(c, 8)), c);
});
test('5. list', () => {
  eq.equal(cyc(P('(12)(123)', 3)), '(2 3)');
  const d = D(14); eq.equal(subs(d, 4).length, 7); const s4 = S(4); same([subs(s4, 8, 3).length, subs(s4, 3).length], [3, 4]);
  const e = [...R(5).map(i => [i, (i + 1) % 5]), ...R(5).flatMap(i => [[i, 5], [i, 6]])], adj = new Set(e.flatMap(([a, b]) => [a + '' + b, b + '' + a]));
  const B = perms(7).filter(p => e.every(([a, b]) => adj.has(p[a] + '' + p[b]))); same([B.length, B.filter(p => !p[0]).length, B.filter(p => p[5] === 5).length], [20, 4, 10]);
  const g = G(B, A.compose); same(seq(g), seq(D(10)));
  // S3 x Z2 na parih (naloga 3)
  const t = [1, 0, 2], H = perms(3).flatMap(s => [0, 1].map(i => ([a, b]) => [s[a], i ? t[b] : b])), O = v => new Set(H.map(f => j(f(v)))).size; same([O([0, 1]), O([1, 2])], [6, 3]);
});
test('6. list', () => {
  const syl = (g, p) => { let q = 1; while (g.t.length % (q * p) === 0) q *= p; const o = ords(g); return subs(g, q, 4).length; };
  const a = X(Z(24), An(4)); eq.equal(subs(a, 9).length, 4);
  const g1 = X(An(4), Z(4)), g2 = X(D(4), S(3)); same([seq(g1)[2], seq(g2)[2]], [7, 23]); same([syl(g1, 2), syl(g2, 2), syl(g1, 3), syl(g2, 3)], [1, 3, 4, 1]);
  const s = X(S(3), S(3)), d = X(D(5), An(4)); same([syl(s, 2), syl(s, 3), syl(d, 2), syl(d, 3), syl(d, 5)], [9, 1, 5, 4, 1]);
  const a5 = An(5), els = perms(5).filter(A.isEven), i = at(a5, P('(12345)', 5)), C = A.generated(a5, [i]);
  const N = R(60).filter(x => C.includes(a5.t[a5.t[x][i]][inv(a5, x)])).map(x => cyc(els[x])).sort();
  same(N, ['id', '(1 2 3 4 5)', '(1 3 5 2 4)', '(1 4 2 5 3)', '(1 5 4 3 2)', '(2 5)(3 4)', '(1 3)(4 5)', '(1 5)(2 4)', '(1 2)(3 5)', '(1 4)(2 3)'].sort());
  eq.equal(syl(a5, 5), 6);
});
const mm = (A, B, m) => [(A[0] * B[0] + A[1] * B[2]) % m, (A[0] * B[1] + A[1] * B[3]) % m, (A[2] * B[0] + A[3] * B[2]) % m, (A[2] * B[1] + A[3] * B[3]) % m];
test('7. list', () => {
  same(R(8).filter(x => x * x % 8 === 1), [1, 3, 5, 7]);
  let n = 0; for (let m = 1; m < 4096; m += 2) { const L = R(12).filter(i => m >> i & 1); if (L.every(a => L.every(b => L.includes(mod(a - b, 12)) && L.includes(a * b % 12)))) n++; } eq.equal(n, 6);
  const V = i => [i >> 3, i >> 2 & 1, i >> 1 & 1, i & 1], I = v => v[0] * 8 + v[1] * 4 + v[2] * 2 + v[3], mul = (a, b) => I(mm(V(a), V(b), 2)), L = [];
  for (let a = 1; a < 16; a++) for (let b = a + 1; b < 16; b++) if ((a ^ b) > b) { const s = [0, a, b, a ^ b]; if (s.every(x => s.every(y => s.includes(mul(x, y))))) L.push(s); }
  same([L.length, L.filter(s => s.includes(9)).length], [13, 7]);
  eq.ok(!L.some(s => s.every(x => R(16).every(k => s.includes(mul(x, k)) && s.includes(mul(k, x))))));
  same(new Set(R(16).map(k => mul(k, 5))).size, 4);
  const F = L.find(s => s.includes(I([0, 1, 1, 1])) && s.includes(9)); eq.equal(mul(F[1], F[1]) !== 0, true);
});
test('8. list', () => {
  eq.equal(gcd(561, 1017), 3); eq.equal(-29 * 561 + 16 * 1017, 3); eq.equal(347 * 926 % 1001, 1);
  eq.equal(gcd(12327, 2409), 3); eq.equal(299 * 12327 - 1530 * 2409, 3); eq.equal(299 * 12327, 3685773);
  eq.equal(gcd(gcd(20, 56), 76), 4); same([331 * 557 % 2026, 725 * 1115 % 2026, 1513 * 857 % 2026, gcd(1836, 2026)], [1, 1, 1, 2]); eq.equal(1836 * 1013, 918 * 2026);
  same(R(1909).filter(x => x && 135 * x % 1908 === 531), [117, 329, 541, 753, 965, 1177, 1389, 1601, 1813]);
  same(R(35).filter(x => x * x % 35 === 1), [1, 6, 29, 34]); eq.equal(pw(7, 7n ** 2026n, 100), 7);
  eq.ok(A.isPrime(2027)); eq.equal(R(2024).reduce((p, i) => p * (i + 1) % 2027, 1), 1013);
  for (let n = 5; n < 60; n++) eq.equal(R(n - 1).reduce((p, i) => p * (i + 1) % n, 1), A.isPrime(n) ? n - 1 : 0);
});
test('9. list', () => {
  same(R(13).filter(x => pw(2026, 2026, 13) * x % 13 === 2), [8]); eq.equal(pw(10, 10n ** 100n, 7), 4); eq.equal(pw(2, 2026, 13), 10);
  for (let n = 0; n < 60; n++) { eq.equal((8 * n ** 5 + 7 * n) % 15, 0); eq.equal((14 * n ** 5 + 6 * n) % 10, 0); }
  eq.equal([2, 3, 4, 5, 6].reduce((s, a) => s + pw(a, 2026, 7), 0) % 7, 6);
  same(R(12).filter(x => (pw(2, 2n ** BigInt(x) + 1n, 17) + 2) % 17 === 0), [2]);
  same(R(2100).filter(x => x % 3 === 2 && 4 * x % 7 === 3 && 13 * x % 100 === 6), [62]);
  same(R(27720).filter(x => x % 28 === 2 && 3 * x % 90 === 3 && 5 * x % 77 === 6), []);
  same(R(1050).filter(x => 227 * x % 50 === pw(7, 1000, 50) && 198 * x % 21 === 60 % 21), [163, 513, 863]);
  eq.equal(R(2000).find(x => [2, 3, 4, 5, 6].every(m => x % m === 1) && x % 7 === 0), 301);
  const f = (a, m) => mod(pw(2, a, m) - a * a % m, m), T = R(2027), three = T.filter(a => !f(a, 3)), five = T.filter(a => !f(a, 5));
  same([three.length, five.length, f(2026, 3)], [676, 406, 0]); eq.ok(three.every(a => [2, 4].includes(a % 6))); eq.ok(five.every(a => [2, 4, 16, 18].includes(a % 20)));
});
test('10. list', () => {
  const mul = A.polyMul, add = (a, b, p) => A.polyMod(R(Math.max(a.length, b.length)).map(i => ((a[i] || 0) + (b[i] || 0)) % p), [...Array(30).fill(0), 1], p);
  same(mul([0, 1, 1], [1, 0, 1], 3), [0, 1, 1, 1, 1]); same(mul([1, 3, 2], [1, 0, 3], 5), [1, 3, 0, 4, 1]);
  same([A.roots([0, 1, 1], 3), A.roots([1, 3, 2], 5), A.roots([1, 0, 1], 3)], [[0, 2], [2, 4], []]);
  let f = [1, 0, 1, 1, 0, 1], g = [1, 2, 0, 1, 2]; same(add(mul([2], f, 3), mul([2, 2], g, 3), 3), [1, 0, 0, 1]); for (const h of [f, g]) same(A.polyMod(h, [1, 0, 0, 1], 3), []);
  f = [2, 3, 6, 1, 1]; g = [3, 6, 4, 2, 1]; same(add(mul([2, 4], f, 7), mul([2, 3], g, 7), 7), [3, 0, 1]); for (const h of [f, g]) same(A.polyMod(h, [3, 0, 1], 7), []);
  const P = [1, 0, 2, 1], Q = [2, 0, 0, 1], F = [2, 1, 0, 2], B = [1, 1, 0, 2], all = R(81).map(i => [i % 3, Math.floor(i / 3) % 3, Math.floor(i / 9) % 3, Math.floor(i / 27)]), pl = (a, b) => a.map((x, i) => (x + b[i]) % 3), ng = a => a.map(x => (3 - x) % 3), m = (a, b) => mm(a, b, 3);
  same([m(F, m(P, P)), m(F, pl(m(P, Q), m(Q, P))), pl(m(F, m(Q, Q)), ng(B))], [[0, 1, 2, 2], [2, 2, 0, 1], [1, 0, 0, 0]]);
  same([all.filter(x => !pl(m(P, x), Q).some(Boolean)), all.filter(x => !pl(m(F, m(x, x)), ng(B)).some(Boolean))], [[[1, 0, 1, 2]], []]);
  same(all.filter(v => Math.max(...v) < 2 && !mm(v, v, 2).some(Boolean)).length, 4);
  const w = n => R(n).filter(a => gcd(a, n) === 1).some(a => { let k = 1, x = a; while (x !== 1 % n) { x = x * a % n; k++; } return k === A.phi(n); }); same([4, 8, 9].map(w), [true, false, true]);
});
test('računi iz predavanj', () => {
  eq.equal(47 * 123 - 18 * 321, 3); eq.equal(pw(3, 2017, 17), 3); same([23127 % 6, 23127 % 55, 23127 % 91], [3, 27, 13]);
  same(A.polyMod(A.polyMul([3, 1, 2], [8, 9], 11), [...Array(9).fill(0), 1], 11).map((c, i) => (c + [0, 9][i] || c) % 11), [2, 0, 3, 7]);
  same(A.polyMul(A.polyMul([1, 2, 0, 1], [1, 1], 3), [2, 1], 3), [2, 1, 1, 1, 0, 1]);
  const s = (Math.SQRT2 + Math.sqrt(3)); eq.ok(Math.abs(s ** 4 - 10 * s ** 2 + 1) < 1e-9);
});

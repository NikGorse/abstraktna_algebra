const test = require('node:test'), eq = require('node:assert').strict, fs = require('fs'), path = require('path'), vm = require('vm');
const katex = require('../lib/katex/katex.min.js'), V = require('../vsebina/bralnik.js');
globalThis.Vsebina = V;
for (const d of ['predavanja', 'vaje']) for (const f of fs.readdirSync(path.join(__dirname, '../vsebina', d)).sort()) vm.runInThisContext(fs.readFileSync(path.join(__dirname, '../vsebina', d, f), 'utf8'), f);
const tex = (s, displayMode) => katex.renderToString(s, { displayMode, throwOnError: true, strict: 'error', trust: false });
const bloki = V.predavanja.flatMap(p => p.bloki), naloge = V.vaje.flatMap(v => v.naloge.map(n => ({ ...n, list: v.n })));

test('10 poglavij, 10 listov, vse naloge', () => {
  eq.equal(V.predavanja.filter(Boolean).length, 10);
  eq.deepEqual(V.vaje.filter(Boolean).map(v => [v.naloge.filter(n => !n.domaca).length, v.naloge.filter(n => n.domaca).length]),
    [[6, 3], [6, 3], [5, 2], [5, 3], [5, 3], [4, 3], [7, 3], [8, 3], [7, 3], [6, 3]]);
});
test('vsako orodje v predavanjih obstaja', () => {
  const o = fs.readFileSync(path.join(__dirname, '../js/orodja.js'), 'utf8');
  for (const b of bloki.filter(b => b.tip === 'orodje')) eq.ok(new RegExp('^ +' + b.ime + ': { naslov', 'm').test(o), b.ime);
});
test('oštevilčenje izrekov je popolno kot v skripti', () => {
  const max = { 1: 5, 2: 7, 3: 6, 4: 8, 5: 12, 6: 3, 7: 17, 8: 13, 9: 12, 10: 19 };
  const want = Object.entries(max).flatMap(([p, n]) => Array.from({ length: n }, (_, i) => `${p}.${i + 1}`));
  eq.deepEqual(bloki.filter(b => b.id && b.tip !== 'razdelek').map(b => b.id), want);
});
test('vsa matematika se izriše, vsi sklici obstajajo', () => {
  const src = [...bloki.flatMap(b => [b.telo, b.naslov]), ...naloge.flatMap(n => [n.ime, n.besedilo, n.namig, n.resitev])].filter(Boolean);
  for (const s of src) {
    const h = V.odstavki(s, (m, d) => { try { return tex(m, d); } catch (e) { throw Error(m + ' → ' + e.message); } });
    eq.ok(!/\$|\*\*|\[\[|\]\]|\u0001/.test(h.replace(/<annotation[\s\S]*?<\/annotation>/g, '')), 'ostanek zapisa: ' + s.slice(0, 200));
    for (const m of s.matchAll(/\[\[[^\]]*?(\d+\.\d+)\]\]/g)) eq.ok(V.izreki[m[1]], 'manjka ' + m[1]);
  }
  for (const b of bloki) V.blokHtml(b, tex);
});
test('vse datoteke strani obstajajo in imajo isto oznako različice', () => {
  const m = [...fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8').matchAll(/(?:src|href)="((?:js|vsebina|lib)\/[^"]*|style\.css[^"]*)"/g)].map(x => x[1].split('?v='));
  eq.ok(m.length > 20); eq.equal(new Set(m.map(x => x[1])).size, 1); eq.ok(m[0][1]);
  for (const [f] of m) eq.ok(fs.existsSync(path.join(__dirname, '..', f)), f);
});

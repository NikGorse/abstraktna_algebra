// Generatorji nalog. Vsaka dobi naključni vir R in vrne { q, a, hint, sol, opts? }.
const Vaje = (() => {
  const A = typeof Alg !== 'undefined' ? Alg : require('./algebra.js');
  const rng = seed => () => { // mulberry32: isto seme da isto nalogo
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const Z = n => `ℤ<sub>${n}</sub>`;
  const int = (R, a, b) => a + Math.floor(R() * (b - a + 1));
  const pick = (R, xs) => xs[int(R, 0, xs.length - 1)];
  const shuffle = (R, xs) => { xs = [...xs]; for (let i = xs.length - 1; i > 0; i--) { const j = int(R, 0, i); [xs[i], xs[j]] = [xs[j], xs[i]]; } return xs; };
  const perm = (R, n) => { let p; do p = shuffle(R, A.range(n)); while (A.permOrder(p) === 1); return p; };
  const COMP = [6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24];

  const types = [
    { topic: 'Grupe', level: 1, make(R) {
      const n = pick(R, COMP), a = int(R, 2, n - 1), d = A.gcd(a, n);
      return { q: `Kolikšen je red elementa ${a} v grupi (${Z(n)}, +)?`, a: n / d, hint: `Red elementa a v ${Z(n)} je n / D(a, n).`, sol: `D(${a}, ${n}) = ${d}, zato je red ${n} / ${d} = ${n / d}.` };
    } },
    { topic: 'Grupe', level: 1, make(R) {
      const n = pick(R, COMP);
      return { q: `Koliko generatorjev ima ciklična grupa ${Z(n)}?`, a: A.phi(n), hint: `Element a generira ${Z(n)} natanko tedaj, ko sta a in n tuji si števili.`, sol: `Števila, tuja ${n}: ${A.range(n).filter(x => A.gcd(x, n) === 1).join(', ')}. Skupaj φ(${n}) = ${A.phi(n)}.` };
    } },
    { topic: 'Grupe', level: 2, make(R) {
      const n = pick(R, COMP), ds = A.divisors(n);
      return { q: `Koliko podgrup ima ${Z(n)}? Štej tudi trivialno in celo grupo.`, a: ds.length, hint: 'Ciklična grupa ima za vsak delitelj svojega reda natanko eno podgrupo tega reda.', sol: `Delitelji števila ${n} so ${ds.join(', ')}, torej je podgrup ${ds.length}.` };
    } },
    { topic: 'Grupe', level: 2, make(R) {
      const n = pick(R, [4, 6, 8, 9, 10, 12]), m = pick(R, [4, 6, 8, 9, 10, 12]), a = int(R, 1, n - 1), b = int(R, 1, m - 1), x = n / A.gcd(a, n), y = m / A.gcd(b, m);
      return { q: `Kolikšen je red elementa (${a}, ${b}) v grupi ${Z(n)} × ${Z(m)}?`, a: A.lcm(x, y), hint: 'Po izreku 2.4 je red para najmanjši skupni večkratnik redov obeh komponent.', sol: `Red ${a} v ${Z(n)} je ${x}, red ${b} v ${Z(m)} je ${y}. v(${x}, ${y}) = ${A.lcm(x, y)}.` };
    } },
    { topic: 'Grupe', level: 2, make(R) {
      const h = int(R, 3, 9), i = int(R, 2, 8);
      return { q: `Grupa <i>G</i> ima ${h * i} elementov, podgrupa <i>H</i> pa ${h}. Koliko levih odsekov ima <i>H</i> v <i>G</i>?`, a: i, hint: 'Vsi odseki so enako veliki in razdelijo grupo.', sol: `Po Lagrangevem izreku je indeks ${h * i} / ${h} = ${i}.` };
    } },
    { topic: 'Permutacije', level: 1, make(R) {
      const p = perm(R, 7), ls = A.cycles(p).map(c => c.length);
      return { q: `Kolikšen je red permutacije ${A.cycleStr(p)}?`, a: A.permOrder(p), hint: 'Cikli so disjunktni, zato vzemi najmanjši skupni večkratnik njihovih dolžin.', sol: `Dolžine ciklov: ${ls.join(', ')}. Najmanjši skupni večkratnik je ${A.permOrder(p)}.` };
    } },
    { topic: 'Permutacije', level: 1, make(R) {
      const p = perm(R, 7), ls = A.cycles(p).map(c => c.length - 1), s = ls.reduce((a, b) => a + b);
      return { q: `Ali je permutacija ${A.cycleStr(p)} soda ali liha?`, opts: ['soda', 'liha'], a: A.isEven(p) ? 'soda' : 'liha', hint: 'Cikel dolžine k je produkt k − 1 transpozicij.', sol: `Število transpozicij: ${ls.join(' + ')}${ls.length > 1 ? ' = ' + s : ''}. To je ${s % 2 ? 'liho' : 'sodo'} število, zato je permutacija ${s % 2 ? 'liha' : 'soda'}.` };
    } },
    { topic: 'Permutacije', level: 2, make(R) {
      const s = perm(R, 5), t = perm(R, 5), x = int(R, 0, 4), y = t[x];
      return { q: `Naj bo σ = ${A.cycleStr(s)} in τ = ${A.cycleStr(t)}. Koliko je (σ∘τ)(${x + 1})?`, a: s[y] + 1, hint: 'Najprej deluje τ, šele nato σ.', sol: `τ(${x + 1}) = ${y + 1} in σ(${y + 1}) = ${s[y] + 1}.` };
    } },
    { topic: 'Homomorfizmi', level: 2, make(R) {
      const n = pick(R, COMP), m = pick(R, COMP), d = A.gcd(n, m);
      return { q: `Koliko je homomorfizmov grup ${Z(n)} → ${Z(m)}?`, a: d, hint: `Homomorfizem določa slika k elementa 1. Veljati mora ${n}k ≡ 0 (mod ${m}).`, sol: `Enačba ${n}k ≡ 0 (mod ${m}) ima D(${n}, ${m}) = ${d} ${d === 1 ? 'rešitev' : 'različnih rešitev'} v ${Z(m)}.` };
    } },
    { topic: 'Homomorfizmi', level: 2, make(R) {
      const m = pick(R, [4, 6, 8, 9, 10, 12]), n = m * int(R, 1, 3), k = int(R, 1, m - 1), h = A.hom(n, m, k);
      return { q: `Koliko elementov ima jedro homomorfizma <i>f</i>: ${Z(n)} → ${Z(m)}, <i>f</i>(x) = ${k === 1 ? '' : k}x?`, a: h.ker.length, hint: 'Najprej določi velikost slike, nato uporabi |jedro| · |slika| = n.', sol: `Slika ima ${m} / D(${k}, ${m}) = ${h.im.length} elementov, zato je velikost jedra ${n} / ${h.im.length} = ${h.ker.length}.` };
    } },
    { topic: 'Kolobarji', level: 1, make(R) {
      const n = int(R, 7, 26), a = pick(R, A.range(n).filter(x => x > 1 && A.gcd(x, n) === 1)), v = A.ringElement(a, n).inv;
      return { q: `Poišči multiplikativni inverz elementa ${a} v kolobarju ${Z(n)}.`, a: v, hint: `Iščeš x med 0 in ${n - 1}, za katerega je ${a}x ≡ 1 (mod ${n}). Pomaga razširjeni Evklidov algoritem.`, sol: `${a} · ${v} = ${a * v} = ${(a * v - 1) / n} · ${n} + 1.` };
    } },
    { topic: 'Kolobarji', level: 2, make(R) {
      const n = pick(R, COMP), f = A.phi(n);
      return { q: `Koliko neničelnih deliteljev niča ima kolobar ${Z(n)}?`, a: n - 1 - f, hint: `Vsak neničelni element ${Z(n)} je obrnljiv ali pa delitelj niča.`, sol: `Neničelnih elementov je ${n - 1}, obrnljivih φ(${n}) = ${f}. Ostane ${n - 1 - f}.` };
    } },
    { topic: 'Kolobarji', level: 2, make(R) {
      const p = pick(R, [7, 11, 13, 17]), a = int(R, 2, p - 2), r = int(R, 2, 4), c = int(R, 3, 9), k = c * (p - 1) + r, v = a ** r % p;
      return { q: `Koliko je ${a}<sup>${k}</sup> v polju ${Z(p)}?`, a: v, hint: `Po malem Fermatovem izreku je ${a}<sup>${p - 1}</sup> = 1.`, sol: `${k} = ${c} · ${p - 1} + ${r}, zato je ${a}<sup>${k}</sup> = ${a}<sup>${r}</sup> = ${a ** r} ≡ ${v} (mod ${p}).` };
    } },
    { topic: 'Polja', level: 3, make(R) {
      const p = pick(R, [3, 5, 7]), want = R() < 0.5;
      let f, rs;
      do { f = [int(R, 1, p - 1), int(R, 0, p - 1), 1]; rs = A.roots(f, p); } while (!rs.length !== want);
      return { q: `Ali je polinom ${A.polyStr(f)} nerazcepen nad ${Z(p)}?`, opts: ['nerazcepen', 'razcepen'], a: want ? 'nerazcepen' : 'razcepen', hint: 'Polinom stopnje 2 ali 3 je razcepen natanko tedaj, ko ima ničlo. Vstavi vse elemente polja.', sol: want ? `Noben element ${A.range(p).join(', ')} ni ničla, zato je polinom nerazcepen.` : `Ničla je x = ${rs[0]}, zato se polinom razcepi.` };
    } },
    { topic: 'Polja', level: 3, make(R) {
      const [p, f] = pick(R, [[2, [1, 1, 1]], [2, [1, 1, 0, 1]], [3, [1, 0, 1]], [3, [2, 1, 1]], [5, [2, 0, 1]]]), E = A.polys(p, f.length - 1).filter(a => a.length > 1);
      const a = pick(R, E), b = pick(R, E), raw = A.polyMul(a, b, p), res = A.polyStr(A.polyMod(raw, f, p));
      const all = A.polys(p, f.length - 1).map(x => A.polyStr(x)).filter(x => x !== res);
      return { q: `V polju ${Z(p)}[x]/(${A.polyStr(f)}) izračunaj (${A.polyStr(a)}) · (${A.polyStr(b)}).`, opts: shuffle(R, [res, ...shuffle(R, all).slice(0, 3)]), a: res, hint: 'Zmnoži polinoma, koeficiente računaj po modulu p, nato vzemi ostanek pri deljenju z danim polinomom.', sol: `Produkt je ${A.polyStr(raw)}, ostanek pri deljenju z ${A.polyStr(f)} pa ${res}.` };
    } },
    { topic: 'Polja', level: 3, make(R) {
      const p = pick(R, [2, 3, 5]), d = int(R, 2, p === 2 ? 5 : 3), g = p ** d - 1;
      return { q: `Koliko generatorjev ima multiplikativna grupa polja s ${p ** d} elementi?`, a: A.phi(g), hint: 'Multiplikativna grupa končnega polja je ciklična.', sol: `Grupa je ciklična reda ${p ** d} − 1 = ${g}, zato ima φ(${g}) = ${A.phi(g)} generatorjev.` };
    } },
  ];

  const dokazi = [
    { name: 'Vsi kvadrati so e', claim: 'Če za vsak <i>g</i> ∈ <i>G</i> velja <i>g</i>² = <i>e</i>, je grupa <i>G</i> komutativna.', steps: [
      'Vzemimo poljubna a, b ∈ G.',
      'Tudi ab je element grupe G, zato je (ab)² = e, torej abab = e.',
      'To enakost z leve pomnožimo z a. Ker je a² = e, dobimo bab = a.',
      'Dobljeno enakost z leve pomnožimo še z b. Ker je b² = e, dobimo ab = ba.',
      'Elementa a in b sta bila poljubna, zato je G komutativna.'] },
    { name: 'Jedro je edinka', claim: 'Jedro homomorfizma <i>f</i>: <i>G</i> → <i>H</i> je edinka v <i>G</i>. (Da je podgrupa, že vemo.)', steps: [
      'Naj bosta k ∈ ker f in g ∈ G poljubna. Oglejmo si element gkg⁻¹.',
      'Ker je f homomorfizem, je f(gkg⁻¹) = f(g) f(k) f(g⁻¹).',
      'Iz k ∈ ker f sledi f(k) = e, zato se ta produkt skrajša v f(g) f(g⁻¹).',
      'Ta izraz je enak f(gg⁻¹) = f(e) = e.',
      'Torej je gkg⁻¹ ∈ ker f, zato je jedro edinka.'] },
    { name: 'Lagrangev izrek', claim: 'Red podgrupe <i>H</i> končne grupe <i>G</i> deli red grupe <i>G</i>.', steps: [
      'Relacija a ~ b ⇔ a⁻¹b ∈ H je ekvivalenčna, njeni razredi pa so levi odseki aH.',
      'Ekvivalenčni razredi razdelijo G na paroma disjunktne odseke. Naj jih bo m.',
      'Za vsakega od teh odsekov je h ↦ ah bijekcija H → aH, saj lahko a krajšamo. Vsak ima zato |H| elementov.',
      'Seštejemo elemente vseh m enako velikih odsekov in dobimo |G| = m · |H|.',
      'Iz te enakosti sledi, da |H| deli |G|.'] },
    { name: 'Končen cel kolobar', claim: 'Vsak končen cel kolobar <i>R</i> je polje.', steps: [
      'Naj bo a ∈ R poljuben neničelni element. Poiskati moramo njegov inverz.',
      'S tem elementom definiramo preslikavo f: R → R, f(x) = ax.',
      'Če je f(x) = f(y), je a(x − y) = 0. Ker R nima deliteljev niča, je x = y, torej je f injektivna.',
      'Injektivna preslikava končne množice vase je tudi surjektivna.',
      'Zato obstaja x, za katerega je ax = 1. Element a je torej obrnljiv in R je polje.'] },
  ];
  return { types, dokazi, rng, shuffle, make: (i, seed) => types[i].make(rng(seed)) };
})();
if (typeof module !== 'undefined') module.exports = Vaje;

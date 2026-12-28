// Ogrodje strani: poti (#domov, #p3, #p3-i-3-5, #v5, #v5-n-d1, #utrjevanje), izris vsebine, okno s sklici, napredek.
{
const { S, save, $, T, orodja, start } = Orodja, P = Vsebina.predavanja, V = Vsebina.vaje, tex = T;
const v = s => Vsebina.vrstica(s, tex), glava = $('vsebina'), okno = $('okno'), odprte = {};
const kljuc = (n, id) => `v${n}-${id}`, resenih = n => V[n].naloge.filter(x => S.done[kljuc(n, x.id)]).length;

function seznam(vrsta, trenutni) {
  const X = vrsta === 'p' ? P : V;
  return `<ol class="kazalo">${X.slice(1).map(x => { const d = vrsta === 'v' ? resenih(x.n) : 0; return `<li><a href="#${vrsta}${x.n}"${x.n === trenutni ? ' aria-current="page"' : ''}><b>${x.n}</b><span>${x.naslov}${vrsta === 'v' ? `<small data-stevec="${x.n}">${d} od ${x.naloge.length} rešenih</small>` : S.read[x.n] ? '<small>predelano</small>' : ''}</span></a></li>`; }).join('')}</ol>`;
}
const izbirnik = (vrsta, n) => `<label class="izbirnik">${vrsta === 'p' ? 'Predavanje' : 'Vaje'}<select data-pojdi="${vrsta}">${(vrsta === 'p' ? P : V).slice(1).map(x => `<option value="${x.n}"${x.n === n ? ' selected' : ''}>${x.n}. ${x.naslov}</option>`).join('')}</select></label>`;
const koraki = (vrsta, n) => `<nav class="koraki" aria-label="Sosednje strani">${[-1, 1].map(d => { const x = (vrsta === 'p' ? P : V)[n + d]; return x && n + d ? `<a href="#${vrsta}${x.n}"${d > 0 ? ' class="desno"' : ''}><small>${d < 0 ? 'Prejšnje' : 'Naslednje'}</small>${x.n}. ${x.naslov}</a>` : '<span></span>'; }).join('')}</nav>`;

function predavanje(n) {
  const p = P[n], listi = V.slice(1).filter(x => x.poglavja.includes(n));
  const razdelki = p.bloki.filter(b => b.tip === 'razdelek' && b.id);
  return `<aside>${seznam('p', n)}</aside><article class="besedilo">${izbirnik('p', n)}<header><p class="nad">${n}. predavanje</p><h1 tabindex="-1">${p.naslov}</h1><p class="uvod">${p.opis}</p>
    ${razdelki.length ? `<p class="razdelki">${razdelki.map(b => `<a href="#p${n}-r-${b.id.replace('.', '-')}">${b.id} ${v(b.naslov)}</a>`).join('')}</p>` : ''}</header>
    ${p.bloki.map(b => (b.tip === 'orodje' ? `<section class="orodje" data-orodje="${b.ime}"><h3>${orodja[b.ime].naslov}</h3>${orodja[b.ime].html}</section>` : Vsebina.blokHtml(b, tex))).join('')}
    <footer class="konec-strani"><label class="kljuk"><input type="checkbox" data-prebrano="${n}"${S.read[n] ? ' checked' : ''}> To predavanje sem predelal/a</label>${listi.length ? `<p>Vadi na listih: ${listi.map(x => `<a href="#v${x.n}">${x.n}. ${x.naslov}</a>`).join(', ')}</p>` : ''}${koraki('p', n)}</footer></article>`;
}
function naloga(n, x) {
  const k = kljuc(n, x.id);
  return `<section class="naloga" id="n-${n}-${x.id}"><h3 tabindex="-1"><span class="st">${x.st}</span><span>${v(x.ime)}</span></h3>${Vsebina.odstavki(x.besedilo, tex)}
    <details><summary>Namig</summary><div>${Vsebina.odstavki(x.namig, tex)}</div></details><details class="resitev"><summary>Rešitev</summary><div>${Vsebina.odstavki(x.resitev, tex)}</div></details>
    <label class="kljuk"><input type="checkbox" data-reseno="${k}"${S.done[k] ? ' checked' : ''}> Rešeno</label></section>`;
}
function vaja(n) {
  const x = V[n], sk = d => x.naloge.filter(y => y.domaca === d);
  return `<aside>${seznam('v', n)}</aside><article class="besedilo">${izbirnik('v', n)}<header><p class="nad">${n}. list vaj</p><h1 tabindex="-1">${x.naslov}</h1>
    <p class="uvod">Snov: ${x.poglavja.map(c => `<a href="#p${c}">${c}. predavanje (${P[c].naslov})</a>`).join(', ')}. Najprej poskusi brez pomoči, nato odpri namig in šele na koncu rešitev.</p>
    <p class="razdelki">${x.naloge.map(y => `<a href="#v${n}-n-${y.id}">${y.domaca ? 'DN ' : ''}${y.st}</a>`).join('')}</p></header>
    <h2>Naloge za vaje</h2>${sk(false).map(y => naloga(n, y)).join('')}<h2>Domača naloga</h2>${sk(true).map(y => naloga(n, y)).join('')}
    <footer class="konec-strani">${koraki('v', n)}</footer></article>`;
}

function pokazi() {
  const m = location.hash.match(/^#([pv])(\d+)(?:-(\w+)-([\w-]+))?$/), X = m && (m[1] === 'p' ? P : V)[+m[2]];
  const ime = X ? m[1] + m[2] : location.hash === '#utrjevanje' ? 'utrjevanje' : 'domov', prej = document.body.dataset.stran;
  if (X && !odprte[ime]) {
    const el = document.createElement('div'); el.className = 'stran'; el.id = 'stran-' + ime; el.innerHTML = m[1] === 'p' ? predavanje(X.n) : vaja(X.n);
    glava.append(el); odprte[ime] = el;
  }
  document.querySelectorAll('.stran').forEach(e => (e.hidden = e.id !== 'stran-' + ime));
  document.body.dataset.stran = ime;
  // orodja potrebujejo širino, zato jih zaženemo, ko je stran že vidna
  if (X && !odprte[ime].dataset.zagnano) { odprte[ime].dataset.zagnano = 1; odprte[ime].querySelectorAll('.orodje').forEach(o => orodja[o.dataset.orodje].start()); }
  if (ime === 'domov') { $('d-p').innerHTML = seznam('p'); $('d-v').innerHTML = seznam('v'); }
  if (X) { S[m[1] === 'p' ? 'lp' : 'lv'] = X.n; save(); }
  $('n-p').href = '#p' + S.lp; $('n-v').href = '#v' + S.lv;
  for (const [id, on] of [['n-p', X && m[1] === 'p'], ['n-v', X && m[1] === 'v'], ['n-u', ime === 'utrjevanje']]) on ? $(id).setAttribute('aria-current', 'page') : $(id).removeAttribute('aria-current');
  document.title = (X ? `${X.naslov} (${m[1] === 'p' ? 'predavanje' : 'vaje'} ${X.n})` : ime === 'utrjevanje' ? 'Utrjevanje' : '') + (ime === 'domov' ? 'Abstraktna algebra' : ' | Abstraktna algebra');
  const cilj = m?.[3] && $(m[3] === 'n' ? `n-${m[2]}-${m[4]}` : `${m[3]}-${m[4]}`);
  if (cilj) cilj.scrollIntoView(); else if (prej !== undefined && prej !== ime) scrollTo(0, 0);
  if (prej !== undefined && prej !== ime) (cilj && cilj.querySelector('[tabindex="-1"]') || $('stran-' + ime).querySelector('h1'))?.focus({ preventScroll: true });
}

document.addEventListener('click', e => {
  const s = e.target.closest('.sklic');
  if (s) {
    const b = Vsebina.izreki[s.dataset.izrek], d = P[b.poglavje].bloki, i = d.findIndex(x => x.id === b.id && x.tip === b.tip);
    $('okno-telo').innerHTML = Vsebina.blokHtml({ ...b, id: undefined, naslov: undefined }, tex).replace(/<p class="ime">.*?<\/p>/, '') + (d[i + 1]?.tip === 'dokaz' ? Vsebina.blokHtml(d[i + 1], tex) : '');
    $('okno-ime').innerHTML = `${Vsebina.IMENA[b.tip]} ${b.id}${b.naslov ? ` (${v(b.naslov)})` : ''}`;
    $('okno-pot').href = `#p${b.poglavje}-i-${b.id.replace('.', '-')}`;
    if (!okno.open) okno.showModal(); okno.scrollTop = 0; return;
  }
  if (e.target === okno || e.target.closest('#okno-zapri')) okno.close();
  const a = e.target.closest('a[href^="#"]');
  if (a) { okno.close(); if (a.getAttribute('href') === location.hash) { e.preventDefault(); pokazi(); } }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.pojdi) { const cilj = t.value; t.value = document.body.dataset.stran.slice(1); location.hash = '#' + t.dataset.pojdi + cilj; }
  if (t.dataset.prebrano) { S.read[t.dataset.prebrano] = t.checked; save(); }
  if (t.dataset.reseno) {
    S.done[t.dataset.reseno] = t.checked; save(); const n = +t.dataset.reseno.match(/^v(\d+)/)[1];
    document.querySelectorAll(`[data-stevec="${n}"]`).forEach(x => (x.textContent = `${resenih(n)} od ${V[n].naloge.length} rešenih`));
  }
});
// svetli in temni način: dokler uporabnik ne izbere, velja nastavitev naprave
const sistem = matchMedia('(prefers-color-scheme: dark)'), koren = document.documentElement;
const temno = () => (koren.dataset.theme ? koren.dataset.theme === 'dark' : sistem.matches);
const gumbTeme = () => { $('tema').lastElementChild.textContent = temno() ? 'Svetli način' : 'Temni način'; $('tema').dataset.temno = temno(); };
$('tema').onclick = () => {
  koren.dataset.theme = temno() ? 'light' : 'dark';
  try { localStorage.setItem('abstraktna-algebra-tema', koren.dataset.theme); } catch {}
  gumbTeme();
};
sistem.addEventListener('change', gumbTeme); gumbTeme();
addEventListener('hashchange', pokazi);
$('preskoci').onclick = () => $('stran-' + document.body.dataset.stran).querySelector('h1').focus();
start.kvadrat(); start.dokazi(); start.vaje();
pokazi();
}

// Bere vsebino predavanj in vaj iz preprostega zapisa in jo pretvori v HTML.
// Zapis: "## razdelek", bloki "::tip številka | naslov" … "::", "@@orodje", odstavki, "- " in "1. " seznami,
// "| a | b |" tabele, **krepko**, *ležeče*, $formula$, $$formula$$, [[izrek 3.5]] je sklic.
const Vsebina = (() => {
  const predavanja = [], vaje = [], izreki = {};
  const IMENA = { def: 'Definicija', trditev: 'Trditev', izrek: 'Izrek', posledica: 'Posledica', lema: 'Lema', dokaz: 'Dokaz', zgled: 'Zgled', domace: 'Po domače', postopek: 'Postopek', opomba: 'Opomba', preveri: 'Preveri se' };
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // dovoli prelom vrstice za vejicami zunaj okroglih oklepajev in skupin
  function prelom(m) {
    let g = 0, out = '';
    for (let i = 0; i < m.length; i++) {
      const c = m[i];
      if (c === '\\') { out += c + m[++i]; continue; }
      if ('{(['.includes(c)) g++; if ('})]'.includes(c)) g--;
      out += c; if (c === ',' && !g) out += '\\allowbreak ';
    }
    return out;
  }
  // prikazano formulo razreže pri \quad in \qquad, da se deli na ozkem zaslonu zložijo drug pod drugega
  function prikaz(m, tex) {
    const deli = ['']; let g = 0;
    for (const z of m.match(/\\[a-zA-Z]+|\\[\s\S]|[\s\S]/g)) {
      if (z === '{' || z === '\\begin' || z === '\\left') g++;
      if (z === '}' || z === '\\end' || z === '\\right') g--;
      if (!g && (z === '\\quad' || z === '\\qquad')) deli.push(''); else deli[deli.length - 1] += z;
    }
    const d = deli.filter(x => x.trim());
    return d.length < 2 ? tex(m, true) : `<span class="formule">${d.map(x => tex(x, true)).join('')}</span>`;
  }
  function vrstica(s, tex) {
    const deli = [], shrani = h => `\u0001${deli.push(h) - 1}\u0002`;
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => shrani(prikaz(m, tex))).replace(/(\(?)\$([^$]+)\$([,.;:!?)]*)/g, (_, pred, m, loc) => {
      if (m.length < 18) return shrani(`<span class="nb">${pred}${tex(m, false)}${loc}</span>`);
      const pika = /^[,.;:]$/.test(loc); // ločilo gre v formulo, da ne zdrsne v novo vrstico
      return shrani(tex((pred && '\\text{(}') + prelom(m) + (pika ? `\\text{${loc}}` : ''), false) + (pika ? '' : loc));
    });
    s = esc(s)
      .replace(/\[\[([^\]]*?(\d+\.\d+))\]\]/g, (_, t, id) => `<button type="button" class="sklic" data-izrek="${id}">${t.replace(' ', '\u00a0')}</button>`)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<em>$1</em>');
    return s.replace(/\u0001(\d+)\u0002/g, (_, i) => deli[i]);
  }

  function odstavki(src, tex) {
    return src.trim().split(/\n\s*\n/).filter(Boolean).map(o => {
      const L = o.split('\n').map(x => x.trim()), v = s => vrstica(s, tex);
      const seznam = (re, tag) => {
        const uvod = [], t = [];
        for (const x of L) if (re.test(x)) t.push(x.replace(re, '')); else if (t.length) t[t.length - 1] += '\n' + x; else uvod.push(x);
        return (uvod.length ? `<p>${v(uvod.join('\n'))}</p>` : '') + `<${tag}>${t.map(x => `<li>${v(x)}</li>`).join('')}</${tag}>`;
      };
      if (L.every(x => x.startsWith('|'))) {
        const R = L.filter(x => !/^\|[-| ]+\|$/.test(x)).map(x => x.slice(1, -1).split(' | ').map(c => v(c.trim())));
        return `<div class="scroll" tabindex="0" role="group" aria-label="Tabela"><table class="podatki"><thead><tr>${R[0].map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${R.slice(1).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      }
      if (L.some(x => x.startsWith('- '))) return seznam(/^- /, 'ul');
      if (L.some(x => /^\d+\. /.test(x))) return seznam(/^\d+\. /, 'ol');
      if (/^\$\$[\s\S]+\$\$$/.test(o.trim()) && !o.trim().slice(2, -2).includes('$$')) return prikaz(o.trim().slice(2, -2), tex);
      const del = L[0].match(/^\(([a-z])\)\s*/);
      if (del) return `<p class="del"><b>(${del[1]})</b><span>${v(L.join('\n').slice(del[0].length))}</span></p>`;
      return `<p>${v(L.join('\n'))}</p>`;
    }).join('');
  }

  // razčleni predavanje v seznam {tip, id, naslov, telo}
  function razcleni(src) {
    const out = []; let b = null, buf = [];
    const tekst = () => { if (buf.join('').trim()) out.push({ tip: 'besedilo', telo: buf.join('\n') }); buf = []; };
    for (const l of src.split('\n')) {
      let m;
      if (b) { if (l.trim() === '::') { b.telo = buf.join('\n'); out.push(b); b = null; buf = []; } else buf.push(l); }
      else if ((m = l.match(/^::(\w+)\s*(\d+\.\d+)?\s*(?:\|\s*(.*))?$/))) { if (!IMENA[m[1]]) throw Error('Neznan blok: ' + l); tekst(); b = { tip: m[1], id: m[2], naslov: m[3] }; }
      else if ((m = l.match(/^## (?:(\d+\.\d+) )?(.*)$/))) { tekst(); out.push({ tip: 'razdelek', id: m[1], naslov: m[2] }); }
      else if ((m = l.match(/^### (.*)$/))) { tekst(); out.push({ tip: 'podnaslov', naslov: m[1] }); }
      else if ((m = l.match(/^@@(\w+)$/))) { tekst(); out.push({ tip: 'orodje', ime: m[1] }); }
      else buf.push(l);
    }
    if (b) throw Error('Blok ni zaprt: ' + JSON.stringify(b));
    tekst(); return out;
  }

  function blokHtml(b, tex) {
    if (b.tip === 'besedilo') return odstavki(b.telo, tex);
    if (b.tip === 'razdelek') return `<h2 ${b.id ? `id="r-${b.id.replace('.', '-')}"` : ''}>${b.id ? `<span class="st">${b.id}</span> ` : ''}${vrstica(b.naslov, tex)}</h2>`;
    if (b.tip === 'podnaslov') return `<h3>${vrstica(b.naslov, tex)}</h3>`;
    if (b.tip === 'orodje') return `<div class="orodje" data-orodje="${b.ime}"></div>`;
    const ime = IMENA[b.tip] + (b.id ? ' ' + b.id : ''), nasl = b.naslov ? vrstica(b.naslov, tex) : '';
    if (b.tip === 'dokaz') return `<details class="blok dokaz"><summary>${nasl || 'Dokaz'}</summary><div>${odstavki(b.telo, tex)}<span class="konec" aria-hidden="true">□</span></div></details>`;
    if (b.tip === 'preveri') { const [q, a] = b.telo.split(/^---$/m); return `<div class="blok preveri"><p class="ime">${ime}</p>${odstavki(q, tex)}<details><summary>Pokaži odgovor</summary><div>${odstavki(a, tex)}</div></details></div>`; }
    return `<div class="blok ${b.tip}"${b.id ? ` id="i-${b.id.replace('.', '-')}"` : ''}><p class="ime">${ime}${nasl ? `<span> ${b.tip === 'zgled' || b.tip === 'domace' || b.tip === 'postopek' || b.tip === 'opomba' ? nasl : `(${nasl})`}</span>` : ''}</p>${odstavki(b.telo, tex)}</div>`;
  }

  return {
    predavanja, vaje, izreki, IMENA, vrstica, odstavki, blokHtml,
    predavanje(n, naslov, opis, src) {
      const bloki = razcleni(src);
      for (const b of bloki) if (b.id && b.tip !== 'razdelek') { if (izreki[b.id]) throw Error('Dvojna oznaka ' + b.id); izreki[b.id] = { ...b, poglavje: n }; }
      predavanja[n] = { n, naslov, opis, bloki };
    },
    // naloge: "=== oznaka | naslov", nato besedilo, "--- namig", "--- resitev"
    vaja(n, naslov, poglavja, src) {
      const naloge = src.split(/^=== /m).slice(1).map(s => {
        const i = s.indexOf('\n'), [id, ime] = s.slice(0, i).split(' | ').map(x => x.trim()), [q, h, r] = s.slice(i + 1).split(/^--- (?:namig|resitev)$/m);
        if (r === undefined) throw Error(`Vaje ${n}, naloga ${id}: manjka namig ali rešitev`);
        return { id, ime, domaca: id[0] === 'd', st: id.replace('d', ''), besedilo: q, namig: h, resitev: r };
      });
      vaje[n] = { n, naslov, poglavja, naloge };
    },
  };
})();
if (typeof module !== 'undefined') module.exports = Vsebina;

# Abstraktna algebra

Interaktivna učna stran v slovenščini: https://nikgorse.github.io/abstraktna_algebra/

- **Predavanja**: 10 poglavij z definicijami, izreki, dokazi in razlagami po domače. Oštevilčenje sledi skripti.
- **Vaje**: 10 listov z namigi in rešitvami po korakih. Rešitve se sklicujejo na oštevilčene izreke iz predavanj.
- **Utrjevanje**: naključne naloge in sestavljanje dokazov.

Koraka gradnje ni. Odpri `index.html` v brskalniku.

Ob vsaki spremembi v `index.html` povečaj število v vseh `?v=…`, da brskalniki ne uporabijo stare shranjene različice datotek.

## Zgradba

- `vsebina/predavanja/`, `vsebina/vaje/`: besedilo; `vsebina/bralnik.js` ga pretvori v HTML
- `js/algebra.js`: računsko jedro (grupe, permutacije, števila, polinomi)
- `js/orodja.js`: interaktivna orodja
- `js/vaje.js`: naključne naloge in dokazi
- `js/app.js`: poti, izris strani, napredek
- `lib/katex/`: knjižnica KaTeX (licenca MIT)
- `test/`: testi, tudi neodvisno računalniško preverjanje rezultatov rešitev. Zaženeš jih z `node --test`.

## Viri

Vsebina sledi skripti Primoža Šparla *Abstraktna algebra* (Ljubljana, 2023) in listom vaj Pedagoške fakultete Univerze v Ljubljani za leto 2026/2027. Izvirnih datotek v repozitoriju ni, besedilo je povzeto z drugimi besedami. To ni uradno gradivo predmeta.

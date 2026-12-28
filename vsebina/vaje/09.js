Vsebina.vaja(9, 'Mali Fermatov izrek in sistemi kongruenc', [7], String.raw`
=== 1 | $2026^{2026}x\equiv2\pmod{13}$
Poišči vsa cela števila $x$, ki rešijo $2026^{2026}x\equiv2\pmod{13}$.
--- namig
Osnovo zmanjšaj po modulu 13, eksponent po modulu 12.
--- resitev
$2026=155\cdot13+11$, zato je $2026\equiv11\equiv-2\pmod{13}$. Eksponent je sod, zato je $2026^{2026}\equiv2^{2026}$. Po [[malem Fermatovem izreku 7.14]] je $2^{12}\equiv1$. Iz $2026=12\cdot168+10$ sledi
$$2^{2026}\equiv2^{10}=1024=78\cdot13+10\equiv10\pmod{13}.$$
Rešujemo $10x\equiv2\pmod{13}$. Ker je $10\cdot4=40\equiv1$, je $10^{-1}=4$ in $x\equiv4\cdot2=8$.

**Odgovor:** $x=8+13k$, $k\in\mathbb Z$.
=== 2 | Dan čez googolplex dni
Število googolplex je $10^{10^{100}}$. Če je danes četrtek, kateri dan bo čez googolplex dni?
--- namig
Potrebuješ ostanek po modulu 7. Za to potrebuješ eksponent po modulu 6.
--- resitev
Iščemo ostanek števila $10^{10^{100}}$ po modulu 7. Velja $10\equiv3\pmod7$ in po [[izreku 7.14]] $3^6\equiv1\pmod7$. Potrebujemo torej eksponent $10^{100}$ po modulu 6.

Velja $10\equiv4\pmod6$ in $4\cdot4=16\equiv4\pmod6$, zato je $4^k\equiv4$ za vsak $k\ge1$. Torej je $10^{100}\equiv4\pmod6$ in
$$10^{10^{100}}\equiv3^4=81=11\cdot7+4\equiv4\pmod7.$$
Štirje dnevi po četrtku so petek, sobota, nedelja, ponedeljek.

**Odgovor:** ponedeljek.
=== 3 | Ostanek števila $2^{2026}$ pri deljenju s 13
Kakšen je ostanek števila $2^{2026}$ pri deljenju s 13?
--- namig
$2^{12}\equiv1\pmod{13}$.
--- resitev
Po [[izreku 7.14]] je $2^{12}\equiv1\pmod{13}$. Ker je $2026=12\cdot168+10$, je
$$2^{2026}=(2^{12})^{168}\cdot2^{10}\equiv1024\equiv10\pmod{13}.$$

**Odgovor:** ostanek je 10.
=== 4 | Deljivost za vsak $n$
Dokaži, da za vsako naravno število $n$ velja:

(a) $15\mid8n^5+7n$;

(b) $10\mid14n^5+6n$.
--- namig
$15=3\cdot5$ in $10=2\cdot5$. Preveri vsako praštevilo posebej.
--- resitev
(a) Ker sta 3 in 5 tuji, zadošča deljivost z vsakim posebej.

**Modul 3.** Po [[izreku 7.14]] je $n^3\equiv n$, zato je $n^5=n^3n^2\equiv n\cdot n^2=n^3\equiv n$. Torej je $8n^5+7n\equiv8n+7n=15n\equiv0\pmod3$.

**Modul 5.** $n^5\equiv n$, zato je $8n^5+7n\equiv15n\equiv0\pmod5$.

(b) **Modul 2.** $14n^5$ in $6n$ sta sodi števili.

**Modul 5.** $14n^5+6n\equiv14n+6n=20n\equiv0\pmod5$.

Ker sta 2 in 5 tuji, 10 deli $14n^5+6n$.
=== 5 | Vsota potenc po modulu 7
Določi ostanek števila $2^{2026}+3^{2026}+4^{2026}+5^{2026}+6^{2026}$ po modulu 7.
--- namig
$2026\equiv4\pmod6$.
--- resitev
Po [[izreku 7.14]] je $a^6\equiv1\pmod7$ za $7\nmid a$. Ker je $2026=6\cdot337+4$, je $a^{2026}\equiv a^4$:

| $a$ | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|
| $a^2$ | 4 | 2 | 2 | 4 | 1 |
| $a^4$ | 2 | 4 | 4 | 2 | 1 |

Vsota je $2+4+4+2+1=13\equiv6\pmod7$.

**Odgovor:** ostanek je 6.
=== 6 | Kdaj 17 deli $2^{2^x+1}+2$
Poišči vsa cela števila $x$, za katera je $2^{2^x+1}+2$ deljivo s 17.
--- namig
Izpostavi 2. Kateri eksponenti $k$ dajo $2^k\equiv-1\pmod{17}$?
--- resitev
Da je izraz celo število, mora biti $2^x$ celo število, torej $x\ge0$. Velja $2^{2^x+1}+2=2\,(2^{2^x}+1)$. Ker 17 ne deli 2, po [[Evklidovi lemi 7.4]] iščemo $x$, za katere je
$$2^{2^x}\equiv-1\pmod{17}.$$
Velja $2^4=16\equiv-1$ in $2^8\equiv1$. Zato ima 2 v $\mathbb Z_{17}^*$ red 8 in $2^k\equiv-1$ velja natanko tedaj, ko je $k\equiv4\pmod8$.

Potrebujemo torej $2^x\equiv4\pmod8$. Za $x=0,1,2$ je $2^x=1,2,4$, za $x\ge3$ pa je $2^x\equiv0\pmod8$. Ustreza samo $x=2$.

**Odgovor:** $x=2$. Preizkus: $2^5+2=34=2\cdot17$.
=== 7 | Sistemi kongruenc
Poišči splošno rešitev sistema, če obstaja.

(a) $x\equiv2\pmod3$, $\ 4x\equiv3\pmod7$, $\ 13x\equiv6\pmod{100}$

(b) $x\equiv2\pmod{28}$, $\ 3x\equiv3\pmod{90}$, $\ 5x\equiv6\pmod{77}$

(c) $227x\equiv7^{1000}\pmod{50}$, $\ 198x\equiv60\pmod{21}$
--- namig
Vsako kongruenco najprej preoblikuj v $x\equiv b\pmod n$. Pri (b) primerjaj parnost.
--- resitev
(a) **Preoblikujemo.** V $\mathbb Z_7$ je $4^{-1}=2$, zato $x\equiv6\pmod7$. V $\mathbb Z_{100}$ je $13\cdot77=1001\equiv1$, zato $x\equiv77\cdot6=462\equiv62\pmod{100}$. Moduli $3,7,100$ so paroma tuji, zato po [[izreku 7.17]] obstaja natanko ena rešitev po modulu 2100.

**Vstavljamo.** $x=2+3k$. Druga kongruenca: $3k\equiv4\pmod7$, $3^{-1}=5$, $k\equiv20\equiv6\pmod7$. Torej je $x=2+3(6+7\ell)=20+21\ell$. Tretja: $21\ell\equiv42\pmod{100}$. Ker je $D(21,100)=1$, krajšamo in dobimo $\ell\equiv2\pmod{100}$. Sledi $x=20+42=62$.

**Odgovor:** $x=62+2100m$, $m\in\mathbb Z$.

(b) Iz $3x\equiv3\pmod{90}$ po deljenju s 3 sledi $x\equiv1\pmod{30}$, torej je $x$ liho število. Iz $x\equiv2\pmod{28}$ sledi, da je $x$ sodo število. To je protislovje.

**Odgovor:** sistem nima rešitve. (Moduli niso tuji, zato [[izrek 7.17]] obstoja ne zagotavlja.)

(c) **Prva.** $227\equiv27\pmod{50}$. Ker je $7^2=49\equiv-1\pmod{50}$, je $7^4\equiv1$ in $7^{1000}\equiv1$. Rešujemo $27x\equiv1\pmod{50}$. Ker je $27\cdot13=351\equiv1$, je $x\equiv13\pmod{50}$.

**Druga.** $198=9\cdot21+9$ in $60=2\cdot21+18$, torej $9x\equiv18\pmod{21}$. $D(9,21)=3$ deli 18, zato po [[izreku 7.16]] delimo s 3: $3x\equiv6\pmod7$ in $x\equiv2\pmod7$.

**Skupaj.** $x=13+50k$. Po modulu 7 je $13\equiv6$ in $50\equiv1$, zato $6+k\equiv2$, torej $k\equiv3\pmod7$ in $x=13+150=163$.

**Odgovor:** $x=163+350m$, $m\in\mathbb Z$.
=== d1 | Jajca v košari
Če iz košare jemljemo po 2, 3, 4, 5 ali 6 jajc hkrati, na koncu vedno ostane eno. Če jemljemo po 7, ne ostane nobeno. Koliko jajc je najmanj v košari?
--- namig
Prvih pet pogojev združi v eno kongruenco za $x-1$.
--- resitev
Naj bo $x$ število jajc. Pogoji $x\equiv1$ po modulih $2,3,4,5,6$ pomenijo, da je $x-1$ deljivo z vsemi temi števili, torej z $v(2,3,4,5,6)=60$. Sistem je zato enakovreden
$$x\equiv1\pmod{60},\qquad x\equiv0\pmod7.$$
Modula sta tuja, zato po [[izreku 7.17]] obstaja ena rešitev po modulu 420. Vstavimo $x=1+60k$: $60\equiv4\pmod7$, torej $4k\equiv-1\equiv6\pmod7$. Ker je $4^{-1}=2$, je $k\equiv12\equiv5\pmod7$ in $x=1+300=301$.

**Odgovor:** v košari je najmanj **301** jajce. Preizkus: $301=7\cdot43$.
=== d2 | $p$ ne deli $\binom{np}{p}$
Naj bo $p$ praštevilo in $n$ naravno število, ki ni deljivo s $p$. Pokaži, da $p$ ne deli $\binom{np}p$.
--- namig
Krajšaj $p$ in primerjaj preostale faktorje po modulu $p$.
--- resitev
Po definiciji je
$$\binom{np}p=\frac{np(np-1)\cdots(np-p+1)}{p\,(p-1)!}=\frac{n(np-1)(np-2)\cdots(np-(p-1))}{(p-1)!}.$$
Torej je
$$(p-1)!\,\binom{np}p=n(np-1)(np-2)\cdots(np-(p-1)).$$
Velja $np-i\equiv-i\pmod p$ in $p\nmid i$ za $1\le i\le p-1$. Po predpostavki $p\nmid n$. Na desni strani torej $p$ ne deli nobenega faktorja in po [[Evklidovi lemi 7.4]] ne deli produkta. Zato $p$ ne deli niti leve strani in posebej ne deli $\binom{np}p$.
=== d3 | Funkcija $f(a)=2^a-a^2$
Naj bo $f(a)=2^a-a^2$.

(a) Je $f(2026)$ deljivo s 3?

(b) Določi vse $a$, $0\le a\le2026$, za katere je $f(a)$ deljivo s 3.

(c) Določi vse $a$, $0\le a\le2026$, za katere je $f(a)$ deljivo s 5.
--- namig
$2^a$ ima po modulu 3 periodo 2, po modulu 5 pa periodo 4.
--- resitev
(Za negativne $a$ vrednost $f(a)$ ni celo število, zato gledamo $a\ge0$.)

(b) Po modulu 3 je $2^a\equiv(-1)^a$, torej 1 za sode in 2 za lihe $a$. Kvadrat $a^2$ je 0, če $3\mid a$, sicer 1. Enakost $2^a\equiv a^2$ velja le, ko sta obe strani 1, torej ko je $a$ sod in ni deljiv s 3:
$$a\equiv2\text{ ali }4\pmod6.$$
Med 0 in 2026 je $2026=6\cdot337+4$, zato je takih števil $2\cdot338=676$.

(a) $2026\equiv4\pmod6$, zato je $f(2026)$ po (b) **deljivo** s 3.

(c) Po modulu 5 je $2^a$ odvisen od $a$ mod 4, $a^2$ pa od $a$ mod 5:

| $a$ mod 4 | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $2^a$ mod 5 | 1 | 2 | 4 | 3 |

Kvadrati po modulu 5 so $0,1,4$, zato prideta v poštev le dva primera.

- $a\equiv0\pmod4$ in $a^2\equiv1$, torej $a\equiv\pm1\pmod5$. Po [[izreku 7.17]] je $a\equiv16$ ali $4\pmod{20}$.
- $a\equiv2\pmod4$ in $a^2\equiv4$, torej $a\equiv\pm2\pmod5$. Dobimo $a\equiv2$ ali $18\pmod{20}$.

**Odgovor:** $a\equiv2,4,16,18\pmod{20}$. Med 0 in 2026 je takih števil $4\cdot101+2=406$.
`);

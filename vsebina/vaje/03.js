Vsebina.vaja(3, 'Klasifikacija komutativnih grup, Cayleyev izrek, delovanje', [2, 3], String.raw`
=== 1 | Komutativne grupe reda 72
Poišči vse paroma neizomorfne komutativne grupe reda 72. Katere od njih imajo več kot eno podgrupo reda 4?
--- namig
Podgrupa reda 4 leži v delu grupe, ki pripada praštevilu 2.
--- resitev
$72=2^3\cdot3^2$. Eksponent 3 razčlenimo kot $3,\ 2+1,\ 1+1+1$, eksponent 2 kot $2,\ 1+1$. Po [[izreku 2.6]] dobimo 6 grup:

| Grupa | Krajši zapis | Največji red | Podgrup reda 4 |
|---|---|---|---|
| $\mathbb Z_8\times\mathbb Z_9$ | $\mathbb Z_{72}$ | 72 | 1 |
| $\mathbb Z_8\times\mathbb Z_3\times\mathbb Z_3$ | $\mathbb Z_3\times\mathbb Z_{24}$ | 24 | 1 |
| $\mathbb Z_2\times\mathbb Z_4\times\mathbb Z_9$ | $\mathbb Z_2\times\mathbb Z_{36}$ | 36 | 3 |
| $\mathbb Z_2\times\mathbb Z_4\times\mathbb Z_3\times\mathbb Z_3$ | $\mathbb Z_6\times\mathbb Z_{12}$ | 12 | 3 |
| $\mathbb Z_2^3\times\mathbb Z_9$ | $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_{18}$ | 18 | 7 |
| $\mathbb Z_2^3\times\mathbb Z_3\times\mathbb Z_3$ | $\mathbb Z_2\times\mathbb Z_6\times\mathbb Z_6$ | 6 | 7 |

Največji redi elementov (po [[izreku 2.4]]) so različni, zato so grupe paroma neizomorfne.

**Podgrupe reda 4.** Elementi podgrupe reda 4 imajo red 1, 2 ali 4, zato ležijo v faktorju reda 8.

- V $\mathbb Z_8$ je natanko ena podgrupa reda 4, $\langle2\rangle$.
- V $\mathbb Z_2\times\mathbb Z_4$ so tri: $\langle(0,1)\rangle$, $\langle(1,1)\rangle$ in $\{(0,0),(1,0),(0,2),(1,2)\}$.
- V $\mathbb Z_2^3$ vsaka podgrupa reda 4 nastane iz dveh različnih elementov reda 2. Parov je $\binom72=21$, vsaka podgrupa vsebuje 3 pare, zato jih je 7.

**Odgovor:** več kot eno podgrupo reda 4 imajo $\mathbb Z_2\times\mathbb Z_{36}$, $\mathbb Z_6\times\mathbb Z_{12}$, $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_{18}$ in $\mathbb Z_2\times\mathbb Z_6\times\mathbb Z_6$.
=== 2 | Grupe reda 200
Poišči čim več paroma neizomorfnih grup reda 200. Določi še vse komutativne grupe reda 200.
--- namig
$200=2^3\cdot5^2$. Nekomutativne sestavi iz diedrskih grup, $Q_8$ in cikličnih grup ter primerjaj število elementov reda 2.
--- resitev
**Komutativne.** $200=2^3\cdot5^2$, po [[izreku 2.6]] jih je $3\cdot2=6$:

| Razcep | Krajši zapis | Največji red |
|---|---|---|
| $\mathbb Z_8\times\mathbb Z_{25}$ | $\mathbb Z_{200}$ | 200 |
| $\mathbb Z_2\times\mathbb Z_4\times\mathbb Z_{25}$ | $\mathbb Z_2\times\mathbb Z_{100}$ | 100 |
| $\mathbb Z_2^3\times\mathbb Z_{25}$ | $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_{50}$ | 50 |
| $\mathbb Z_8\times\mathbb Z_5\times\mathbb Z_5$ | $\mathbb Z_5\times\mathbb Z_{40}$ | 40 |
| $\mathbb Z_2\times\mathbb Z_4\times\mathbb Z_5\times\mathbb Z_5$ | $\mathbb Z_{10}\times\mathbb Z_{20}$ | 20 |
| $\mathbb Z_2^3\times\mathbb Z_5\times\mathbb Z_5$ | $\mathbb Z_2\times\mathbb Z_{10}\times\mathbb Z_{10}$ | 10 |

**Nekomutativne.** Sestavimo jih z direktnimi produkti. Po [[trditvi 2.3]] zadošča en nekomutativen faktor. Po [[izreku 2.4]] izračunamo število elementov reda 2 in število elementov reda 25:

| Grupa | Elementov reda 2 | Elementov reda 25 |
|---|---|---|
| $D_{100}$ | 101 | 20 |
| $\mathbb Z_2\times D_{50}$ | 103 | 20 |
| $D_4\times\mathbb Z_{25}$ | 5 | 20 |
| $Q_8\times\mathbb Z_{25}$ | 1 | 20 |
| $D_4\times\mathbb Z_5\times\mathbb Z_5$ | 5 | 0 |
| $Q_8\times\mathbb Z_5\times\mathbb Z_5$ | 1 | 0 |
| $\mathbb Z_5\times D_{20}$ | 21 | 0 |
| $D_5\times D_{10}$ | 71 | 0 |
| $\mathbb Z_{10}\times AGL_1(5)$ | 11 | 0 |

Pari števil so različni, zato so te grupe paroma neizomorfne. Skupaj s komutativnimi smo našli **15 grup**. To niso vse; naloga zahteva le čim več.
=== 3 | Cayleyev izrek za $S_3$ in $D_5$
S Cayleyevim izrekom poišči podgrupo grupe $S_6$, izomorfno $S_3$, in podgrupo grupe $S_{10}$, izomorfno $D_5$.
--- namig
Oštevilči elemente in za vsak generator zapiši, kam pošlje posamezni element pri množenju z leve.
--- resitev
Po dokazu [[Cayleyevega izreka 3.3]] grupa deluje na sebi z množenjem z leve, $\sigma_g(x)=gx$, in je izomorfna grupi vseh $\sigma_g$. Dovolj je določiti $\sigma_g$ za generatorja.

**$S_3$.** Oštevilčimo $1=\mathrm{id}$, $2=(1\,2\,3)$, $3=(1\,3\,2)$, $4=(1\,2)$, $5=(1\,3)$, $6=(2\,3)$.

Za $a=(1\,2\,3)$: $a\cdot\mathrm{id}=a$, $a\cdot a=(1\,3\,2)$, $a\cdot(1\,3\,2)=\mathrm{id}$, $a(1\,2)=(1\,3)$, $a(1\,3)=(2\,3)$, $a(2\,3)=(1\,2)$. Torej je $\sigma_a=(1\,2\,3)(4\,5\,6)$.

Za $b=(1\,2)$: $b\cdot\mathrm{id}=(1\,2)$, $b(1\,2\,3)=(2\,3)$, $b(1\,3\,2)=(1\,3)$. Torej je $\sigma_b=(1\,4)(2\,6)(3\,5)$.

Iskana podgrupa v $S_6$ je $\langle(1\,2\,3)(4\,5\,6),\ (1\,4)(2\,6)(3\,5)\rangle\cong S_3$.

**$D_5$.** Oštevilčimo $r^i\to i+1$ in $zr^i\to i+6$ za $0\le i\le4$.

Za $r$: $r\cdot r^i=r^{i+1}$ in $r\cdot zr^i=zr^{i-1}$. Torej je $\sigma_r=(1\,2\,3\,4\,5)(6\,10\,9\,8\,7)$.

Za $z$: $z\cdot r^i=zr^i$ in $z\cdot zr^i=r^i$. Torej je $\sigma_z=(1\,6)(2\,7)(3\,8)(4\,9)(5\,10)$.

Iskana podgrupa v $S_{10}$ je $\langle\sigma_r,\sigma_z\rangle\cong D_5$.
=== 4 | Cayleyev izrek za grupi reda 4
S Cayleyevim izrekom poišči podgrupi grupe $S_4$, izomorfni $\mathbb Z_4$ in $\mathbb Z_2\times\mathbb Z_2$.
--- namig
Postopek je isti kot pri nalogi 3, operacija pa je seštevanje.
--- resitev
Uporabimo delovanje $\sigma_g(x)=g+x$ iz dokaza [[izreka 3.3]].

**$\mathbb Z_4$.** Označimo $0,1,2,3$ z $1,2,3,4$. Prištevanje generatorja 1 da $0\to1\to2\to3\to0$, torej $\sigma_1=(1\,2\,3\,4)$. Podgrupa je $\langle(1\,2\,3\,4)\rangle$.

**$\mathbb Z_2\times\mathbb Z_2$.** Označimo $(0,0),(0,1),(1,0),(1,1)$ z $1,2,3,4$.

- Prištevanje $(0,1)$: $1\leftrightarrow2$, $3\leftrightarrow4$, torej $(1\,2)(3\,4)$.
- Prištevanje $(1,0)$: $1\leftrightarrow3$, $2\leftrightarrow4$, torej $(1\,3)(2\,4)$.
- Prištevanje $(1,1)$: $1\leftrightarrow4$, $2\leftrightarrow3$, torej $(1\,4)(2\,3)$.

Podgrupa je $\{\mathrm{id},(1\,2)(3\,4),(1\,3)(2\,4),(1\,4)(2\,3)\}$.
=== 5 | Delovanje $D_4$ na osmih točkah
Grupa $D_4=\langle r,z\mid r^4=z^2=\mathrm{id},\ zrz=r^{-1}\rangle$ deluje na $X=\{a,b,c,d,e,f,g,h\}$. Velja $z\bullet a=h$, $z\bullet b=g$, $z\bullet c=d$, $z\bullet e=f$, $r\bullet a=b$, $r\bullet b=a$ in $r\bullet c=f$.

(a) Določi delovanje $z$ na preostalih točkah. Ima delovanje kakšno fiksno točko?

(b) Določi $r\bullet g$.

(c) Določi stabilizator točke $a$ in vse orbite.
--- namig
Pri (b) zapiši $g=z\bullet b$ in uporabi $rz=zr^{-1}$.
--- resitev
(a) Ker je $z^2=\mathrm{id}$, je $z\bullet(z\bullet x)=x$. Iz danih vrednosti sledi $z\bullet h=a$, $z\bullet g=b$, $z\bullet d=c$, $z\bullet f=e$. Element $z$ premakne vse točke, zato delovanje nima fiksne točke.

(b) Iz $zrz=r^{-1}$ sledi $rz=zr^{-1}$. Iz $r\bullet a=b$ sledi $r^{-1}\bullet b=a$. Zato je
$$r\bullet g=r\bullet(z\bullet b)=(rz)\bullet b=(zr^{-1})\bullet b=z\bullet(r^{-1}\bullet b)=z\bullet a=h.$$

(c) **Orbita točke $a$.** Z $r$ pridemo do $b$, z $z$ do $h$ in iz $b$ z $z$ do $g$. Preverimo, da je $\{a,b,g,h\}$ zaprta za $r$ in $z$. Za $z$ je to jasno. Za $r$ velja $a\to b\to a$, $g\to h$ in $r\bullet h=(rz)\bullet a=z\bullet(r^{-1}\bullet a)=z\bullet b=g$. Torej je $O(a)=\{a,b,g,h\}$.

**Stabilizator.** Po [[izreku 3.5]] je $|(D_4)_a|=8/4=2$. Ker je $r^2\bullet a=r\bullet b=a$, je $(D_4)_a=\{\mathrm{id},r^2\}$.

**Preostale točke.** Iz $c$ pridemo z $z$ do $d$, z $r$ do $f$ in iz $f$ z $z$ do $e$. Zato so $c,d,e,f$ v isti orbiti. V orbito $O(a)$ ne sodijo, zato je $O(c)=\{c,d,e,f\}$.

**Odgovor:** orbiti sta dve, $\{a,b,g,h\}$ in $\{c,d,e,f\}$.
=== d1 | $D_n\times\mathbb Z_2$ in $D_{2n}$
Dokaži, da je $D_n\times\mathbb Z_2\cong D_{2n}$ za vsak lih $n\geq3$. Dokaži tudi, da za sode $n\ge4$ grupi nista izomorfni.
--- namig
Za lihe $n$ vzemi $r'=(r,1)$ in $z'=(z,0)$. Za sode $n$ primerjaj največji red elementa.
--- resitev
**Lih $n$.** Naj bo $r'=(r,1)$ in $z'=(z,0)$. Po [[izreku 2.4]] je $|r'|=v(n,2)=2n$ in $|z'|=2$. Velja
$$z'r'z'=(zrz,1)=(r^{-1},1)=(r')^{-1},$$
saj je v $\mathbb Z_2$ $-1=1$. Element $z'$ ni v $\langle r'\rangle$, ker prva komponenta elementov iz $\langle r'\rangle$ ni zrcaljenje. Podgrupa $\langle r',z'\rangle$ zato vsebuje $\langle r'\rangle$ in še vsaj en element, njen red pa je večkratnik števila $2n$, torej je enak $4n=|D_n\times\mathbb Z_2|$. Grupa je generirana z $r'$ reda $2n$ in $z'$ reda 2, ki zadoščata $z'r'z'=(r')^{-1}$, zato je izomorfna $D_{2n}$.

**Sod $n$.** V $D_{2n}$ je vrtenje reda $2n$. V $D_n\times\mathbb Z_2$ je red elementa $(g,t)$ enak $v(|g|,|t|)$, kjer $|g|$ deli $n$ (vrtenja) ali je 2 (zrcaljenja), $|t|\in\{1,2\}$. Ker je $n$ sod, vsa ta števila delijo $n$, zato red elementa deli $n$. Elementa reda $2n$ ni, grupi nista izomorfni.
=== d2 | Kvocient $(\mathbb Z_6\times\mathbb Z_8)/\langle(4,4)\rangle$
Naj bo $(4,4)\in\mathbb Z_6\times\mathbb Z_8$. (Na listu sta nalogi 2 in 3 domače naloge enaki, zato je rešitev ena.)

(a) Izračunaj red elementa $(4,4)$ in zapiši vse elemente grupe $H=\langle(4,4)\rangle$.

(b) Zapiši vse elemente grupe $(\mathbb Z_6\times\mathbb Z_8)/H$ in določi njihove rede.

(c) Kateri znani grupi je kvocientna grupa izomorfna?
--- namig
Pokaži, da je $H=\langle2\rangle\times\langle4\rangle$. Red odseka $x+H$ je najmanjši $k$, za katerega je $kx\in H$.
--- resitev
(a) V $\mathbb Z_6$ je $|4|=\frac6{D(6,4)}=3$, v $\mathbb Z_8$ je $|4|=\frac8{D(8,4)}=2$. Po [[izreku 2.4]] je $|(4,4)|=v(3,2)=6$. Zaporedni večkratniki so
$$H=\{(0,0),(4,4),(2,0),(0,4),(4,0),(2,4)\}.$$
To so natanko pari $(a,b)$ z $a\in\{0,2,4\}$ in $b\in\{0,4\}$.

(b) Kvocientna grupa ima $\frac{48}6=8$ elementov. Odsek elementa $(a,b)$ je določen z ostankom $a$ po modulu 2 in ostankom $b$ po modulu 4, zato so elementi $(a,b)+H$ z $a\in\{0,1\}$, $b\in\{0,1,2,3\}$. Red odseka je najmanjši $k$, za katerega je $k(a,b)\in H$, to je $2\mid ka$ in $4\mid kb$:

| odsek | red |
|---|---|
| $(0,0)+H$ | 1 |
| $(1,0)+H,\ (0,2)+H,\ (1,2)+H$ | 2 |
| $(0,1)+H,\ (0,3)+H,\ (1,1)+H,\ (1,3)+H$ | 4 |

(c) Grupa je komutativna reda 8, zato je po [[izreku 2.6]] $\mathbb Z_8$, $\mathbb Z_2\times\mathbb Z_4$ ali $\mathbb Z_2^3$. Element reda 4 ima, elementa reda 8 pa ne, zato je izomorfna $\mathbb Z_2\times\mathbb Z_4$.
`);

Vsebina.vaja(1, 'Grupe, podgrupe in zaporedje redov', [1], String.raw`
=== 1 | Generatorji in podgrupe grupe $\mathbb Z_{88}$
Določi število generatorjev grupe $\mathbb Z_{88}$. Koliko podgrup ima ta grupa?
--- namig
Element $k$ generira $\mathbb Z_n$ natanko tedaj, ko je $D(n,k)=1$. Podgrupe ciklične grupe ustrezajo deliteljem njenega reda.
--- resitev
Razcepimo $88=2^3\cdot11$. Red elementa $k\in\mathbb Z_{88}$ je $\frac{88}{D(88,k)}$, zato je $k$ generator natanko tedaj, ko je $D(88,k)=1$. Takih elementov je
$$\varphi(88)=\varphi(8)\cdot\varphi(11)=4\cdot10=40.$$

Po [[Lagrangevem izreku 1.3]] red podgrupe deli 88, ciklična grupa pa ima za vsak delitelj natanko eno podgrupo tega reda. Delitelji so $1,2,4,8,11,22,44,88$.

**Odgovor:** 40 generatorjev in 8 podgrup.
=== 2 | Najmanjši $n$ za element reda 6 v $S_n$
Določi najmanjše naravno število $n$, za katero ima simetrična grupa $S_n$ element reda 6.
--- namig
Red permutacije je najmanjši skupni večkratnik dolžin njenih disjunktnih ciklov.
--- resitev
Permutacijo zapišemo kot produkt disjunktnih ciklov. Njen red je najmanjši skupni večkratnik dolžin ciklov. Da bo enak $6=2\cdot3$, imamo dve možnosti:

- kateri od ciklov ima dolžino, ki je večkratnik števila 6. Tedaj je $n\ge6$;
- en cikel ima dolžino, deljivo z 2, drug pa dolžino, deljivo s 3. Tedaj je $n\ge2+3=5$.

Pri $n=5$ je $(1\,2\,3)(4\,5)$ res reda $v(3,2)=6$.

**Odgovor:** $n=5$.
=== 3 | Zaporedje redov grupe $A_4$
Določi zaporedje redov grupe $A_4$. V njej poišči vsaj eno pravo podgrupo, ki je ciklična, in vsaj eno pravo podgrupo, ki ni ciklična.
--- namig
Naštej sode permutacije štirih elementov glede na zgradbo ciklov.
--- resitev
Grupa $A_4$ ima $\frac{4!}2=12$ elementov. Sode permutacije so:

- identiteta: 1 element reda 1;
- produkti dveh disjunktnih transpozicij $(1\,2)(3\,4)$, $(1\,3)(2\,4)$, $(1\,4)(2\,3)$: 3 elementi reda 2;
- 3-cikli: izberemo negibni element (4 možnosti) in smer (2 možnosti), torej 8 elementov reda 3.

Skupaj $1+3+8=12$, zaporedje redov je $1,3,8$.

Ciklična prava podgrupa je $\langle(1\,2\,3)\rangle=\{\mathrm{id},(1\,2\,3),(1\,3\,2)\}$.

Neciklična prava podgrupa je $V=\{\mathrm{id},(1\,2)(3\,4),(1\,3)(2\,4),(1\,4)(2\,3)\}$. Zaprta je za množenje, saj je produkt poljubnih dveh različnih elementov reda 2 enak tretjemu. Ima 4 elemente, nobeden pa ni reda 4, zato ni ciklična.
=== 4 | Tri neizomorfne grupe reda 12
Poišči tri paroma neizomorfne grupe reda 12 in utemelji, da so res neizomorfne.
--- namig
Primerjaj komutativnost in zaporedja redov.
--- resitev
Vzemimo $\mathbb Z_{12}$, $D_6$ in $A_4$. Vse so reda 12.

Izomorfizem ohranja komutativnost. Grupa $\mathbb Z_{12}$ je komutativna, $D_6$ in $A_4$ pa nista: v $D_6$ je $zrz=r^{-1}\neq r$, v $A_4$ pa $(1\,2\,3)(1\,2)(3\,4)=(1\,3\,4)$ in $(1\,2)(3\,4)(1\,2\,3)=(2\,4\,3)$.

Izomorfizem ohranja tudi rede elementov. V $D_6$ je $r$ reda 6, v $A_4$ pa po nalogi 3 elementa reda 6 ni. Zato $D_6\not\cong A_4$.
=== 5 | Zaporedja redov grup $\mathbb Z_{60}$, $D_{12}$ in $S_4$
Določi zaporedja redov grup $\mathbb Z_{60}$, $D_{12}$ in $S_4$.
--- namig
V $\mathbb Z_n$ je za vsak delitelj $d$ natanko $\varphi(d)$ elementov reda $d$. V $D_n$ loči vrtenja in zrcaljenja.
--- resitev
**$\mathbb Z_{60}$.** Za vsak delitelj $d\mid60$ obstaja natanko ena podgrupa reda $d$, ki ima $\varphi(d)$ generatorjev. Zato je elementov reda $d$ natanko $\varphi(d)$:

| red | 1 | 2 | 3 | 4 | 5 | 6 | 10 | 12 | 15 | 20 | 30 | 60 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| število | 1 | 1 | 2 | 2 | 4 | 2 | 4 | 4 | 8 | 8 | 8 | 16 |

Vsota je 60, kot mora biti.

**$D_{12}$.** Vrtenja sestavljajo $\langle r\rangle\cong\mathbb Z_{12}$ in prispevajo $\varphi(d)$ elementov reda $d\mid12$. Vseh 12 zrcaljenj $zr^i$ je reda 2. Zato je elementov reda 2 skupaj $1+12=13$:

| red | 1 | 2 | 3 | 4 | 6 | 12 |
|---|---|---|---|---|---|---|
| število | 1 | 13 | 2 | 2 | 2 | 4 |

**$S_4$.** Permutacije razvrstimo po zgradbi ciklov:

- identiteta: 1 element reda 1;
- transpozicije: $\binom42=6$ in produkti dveh disjunktnih transpozicij: 3, skupaj 9 elementov reda 2;
- 3-cikli: 8 elementov reda 3;
- 4-cikli: $3!=6$ elementov reda 4.

Zaporedje redov je $1,9,8,6$, vsota pa 24.
=== 6 | Primeri grup z danimi lastnostmi
Poišči primer

(a) grupe, ki ni komutativna;

(b) končne komutativne grupe, ki ni ciklična;

(c) grup, ki imata enak red, vendar nista izomorfni;

(d) neskončne grupe s podgrupo indeksa 5;

(e) grupe $G$ s podgrupo edinko $H$, za katero $G/H$ ni izomorfna nobeni podgrupi grupe $G$.
--- namig
Pri (d) in (e) poglej grupo $\mathbb Z$ in njene podgrupe $n\mathbb Z$.
--- resitev
(a) $S_3$: $(1\,2)(1\,3)=(1\,3\,2)\neq(1\,2\,3)=(1\,3)(1\,2)$.

(b) $\mathbb Z_2\times\mathbb Z_2$: ima 4 elemente, največji red elementa pa je 2.

(c) $\mathbb Z_4$ in $\mathbb Z_2\times\mathbb Z_2$: obe imata red 4, element reda 4 pa ima samo prva.

(d) $G=\mathbb Z$ in $H=5\mathbb Z$. Odseki so $H,1+H,2+H,3+H,4+H$, torej je $[G:H]=5$.

(e) $G=\mathbb Z$ in $H=2\mathbb Z$. Podgrupa je edinka, ker je $\mathbb Z$ komutativna. Kvocientna grupa $\mathbb Z/2\mathbb Z\cong\mathbb Z_2$ ima element reda 2. V $\mathbb Z$ pa je edini element končnega reda $0$, saj iz $n\cdot a=0$ in $n\geq1$ sledi $a=0$. Zato $\mathbb Z$ nima podgrupe, izomorfne $\mathbb Z_2$.
=== d1 | Seštevanje na intervalu $[0,1)$
Naj bo $G=\{x\in\mathbb R:0\le x<1\}$ in $x\star y=x+y-\lfloor x+y\rfloor$. Dokaži, da je $(G,\star)$ grupa. (Koristi oznaka $\overline a=a-\lfloor a\rfloor$.)
--- namig
Najprej dokaži $\overline{x+n}=\overline x$ za $n\in\mathbb Z$, nato izrazi $(x\star y)\star w$ z eno samo črto.
--- resitev
Za $a\in\mathbb R$ je $\lfloor a\rfloor\le a<\lfloor a\rfloor+1$, zato je $0\le\overline a<1$, torej $\overline a\in G$. Po definiciji je $x\star y=\overline{x+y}$, zato je $\star$ dvočlena operacija na $G$.

**Pomožna trditev.** Za $n\in\mathbb Z$ je $\lfloor x+n\rfloor=\lfloor x\rfloor+n$, zato je $\overline{x+n}=x+n-\lfloor x\rfloor-n=\overline x$. Ker se $\overline a$ in $a$ razlikujeta za celo število, sledi tudi $\overline{\overline a+b}=\overline{a+b}$.

**Asociativnost.** Za $x,y,w\in G$ je
$$(x\star y)\star w=\overline{\overline{x+y}+w}=\overline{x+y+w}=\overline{x+\overline{y+w}}=x\star(y\star w).$$

**Nevtralni element** je $0$: $x\star0=\overline x=x=0\star x$, ker je $0\le x<1$.

**Inverz.** Inverz elementa $0$ je $0$. Za $0<x<1$ je $1-x\in G$ in $x\star(1-x)=\overline1=0$, enako v obratnem vrstnem redu.

Torej je $(G,\star)$ grupa.
=== d2 | Zamaknjena operacija $x*y=xc^{-1}y$
Naj bo $(G,\cdot)$ grupa, $c\in G$ in $x*y=xc^{-1}y$.

(a) Dokaži, da je $(G,*)$ grupa, in poišči nevtralni element.

(b) Dokaži, da sta $(G,\cdot)$ in $(G,*)$ izomorfni. Pomagaj si z $f(x)=cx$.

(c) Navedi operacijo $\oplus$, za katero je $(\mathbb Z,\oplus)$ grupa z nevtralnim elementom 2026.
--- namig
Pri inverzu reši enačbo $xc^{-1}y=c$. Pri (c) uporabi (a) za $(\mathbb Z,+)$ in $c=2026$.
--- resitev
(a) Produkt $xc^{-1}y$ je v $G$. Asociativnost sledi iz asociativnosti v $(G,\cdot)$:
$$(x*y)*w=xc^{-1}yc^{-1}w=x*(y*w).$$
Nevtralni element je $c$, saj je $x*c=xc^{-1}c=x$ in $c*x=cc^{-1}x=x$. Inverz elementa $x$ je $y=cx^{-1}c$: $x*y=xc^{-1}cx^{-1}c=c$ in $y*x=cx^{-1}cc^{-1}x=c$.

(b) Naj bo $f:(G,\cdot)\to(G,*)$, $f(x)=cx$. Tedaj je
$$f(x)*f(y)=(cx)c^{-1}(cy)=cxy=f(xy),$$
zato je $f$ homomorfizem. Je bijekcija z inverzom $x\mapsto c^{-1}x$, torej izomorfizem.

(c) V $(\mathbb Z,+)$ vzamemo $c=2026$. Predpis iz (a) postane $x\oplus y=x+y-2026$. Nevtralni element je 2026: $x\oplus2026=x$.
=== d3 | Podgrupe reda 2 v $D_n$
Naj bo $n\ge3$ liho. Določi število podgrup reda 2 v $D_n$. Koliko izmed njih je edink? Kako je pri sodem $n$?
--- namig
Podgrupa reda 2 je $\{\mathrm{id},g\}$, kjer je $g$ reda 2. Edinka je natanko tedaj, ko $g$ komutira z vsemi elementi.
--- resitev
Podgrupa reda 2 ima obliko $\{\mathrm{id},g\}$ z $|g|=2$, zato jih je toliko kot elementov reda 2. Zrcaljenja $zr^i$, $0\le i<n$, so vsa reda 2.

**Lih $n$.** Med vrtenji ni elementa reda 2, ker 2 ne deli $n$. Podgrup reda 2 je zato $n$. Iz $rz=zr^{-1}$ sledi
$$r\,(zr^i)\,r^{-1}=zr^{-1}r^ir^{-1}=zr^{i-2}.$$
Ker je $n\ge3$, je $r^2\ne\mathrm{id}$, zato $zr^{i-2}\ne zr^i$. Nobena od teh podgrup ni edinka.

**Sod $n$.** Med vrtenji je reda 2 natanko $r^{n/2}$, zato je podgrup reda 2 skupaj $n+1$. Zrcaljenja z istim računom kot prej ne dajo edink. Element $r^{n/2}$ pa komutira z $r$ in tudi z $z$, saj je $zr^{n/2}z=r^{-n/2}=r^{n/2}$. Zato je $\langle r^{n/2}\rangle$ edinka.

**Odgovor:** pri lihem $n$ je podgrup $n$ in nobena ni edinka, pri sodem jih je $n+1$ in natanko ena je edinka.
`);

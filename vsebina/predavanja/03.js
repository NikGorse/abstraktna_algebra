Vsebina.predavanje(3, 'Delovanja grup', 'Orbite, stabilizatorji, Cayleyev izrek in preštevanje s simetrijami.', String.raw`
Končne komutativne grupe znamo popolnoma opisati. Za nekomutativne potrebujemo drugačno orodje: grupo opazujemo skozi to, kako premika točke neke množice.

## 3.1 Pojem delovanja grupe

::def | delovanje
Naj bo $G$ grupa z nevtralnim elementom $e$ in $X$ neprazna množica. Preslikava $\bullet:G\times X\to X$ je **delovanje** grupe $G$ na množici $X$, če velja:

- (i) $e\bullet x=x$ za vsak $x\in X$;
- (ii) $(gh)\bullet x=g\bullet(h\bullet x)$ za vse $g,h\in G$ in vsak $x\in X$.

Elementom množice $X$ rečemo **točke**. Kadar ni nesporazuma, namesto $g\bullet x$ pišemo $gx$.
::

::domace
Grupa so gumbi na daljincu, množica $X$ pa stvari, ki jih daljinec premika. Pogoj (i) pravi, da gumb »nič« res ne premakne ničesar. Pogoj (ii) pravi, da je vseeno, ali gumba $h$ in $g$ pritisneš enega za drugim ali pa pritisneš en gumb $gh$.

Primer: $S_3$ na točkah $1,2,3$. Naj bo $g=(1\,2)$, $h=(2\,3)$. Točka 3 gre najprej s $h$ v 2, nato z $g$ v 1. Produkt $gh=(1\,2\,3)$ pošlje $3$ naravnost v $1$. Rezultat je isti.
::

::zgled | Naravno delovanje permutacij.
Podgrupa $G\le S_n$ deluje na $X=\{1,\dots,n\}$ s predpisom $\alpha\bullet i=\alpha(i)$. Res je $\mathrm{id}\bullet i=i$ in $(\alpha\beta)\bullet i=\alpha(\beta(i))=\alpha\bullet(\beta\bullet i)$.
::

::zgled | Delovanje na odsekih.
Naj bo $H\le G$ in $X=G/H$. Predpis $g\bullet aH=gaH$ je dobro definiran: če je $aH=a'H$, je $(ga)^{-1}ga'=a^{-1}a'\in H$, zato je $gaH=ga'H$. Pogoja (i) in (ii) sledita neposredno iz predpisa.
::

::postopek | Kako dokažeš, da je predpis delovanje.
1. Preveri, da je $g\bullet x$ res v $X$ in da je predpis dobro definiran.
2. Izračunaj $e\bullet x$ in potrdi, da je enako $x$.
3. Za poljubna $g,h\in G$ izračunaj $g\bullet(h\bullet x)$ in $(gh)\bullet x$ ter ju primerjaj.
::

## 3.2 Cayleyev izrek

::trditev 3.1
Naj $G$ deluje na $X$ in naj bo $g\in G$. Preslikava $\sigma_g:X\to X$, $\sigma_g(x)=gx$, je bijekcija.
::

::dokaz
Če je $gx=gy$, delujemo z $g^{-1}$ in dobimo $x=y$. Za $y\in X$ vzemimo $x=g^{-1}y$. Tedaj je $\sigma_g(x)=g(g^{-1}y)=y$.
::

::izrek 3.2
Naj $G$ deluje na $X$. Preslikava $\phi:G\to S_X$, $\phi(g)=\sigma_g$, je homomorfizem grup.
::

::dokaz
Za vsak $x\in X$ je $\sigma_{gh}(x)=(gh)x=g(hx)=\sigma_g(\sigma_h(x))$, torej je $\phi(gh)=\phi(g)\phi(h)$.
::

::izrek 3.3 | Cayleyev izrek
Vsaka končna grupa $G$ je izomorfna neki podgrupi grupe $S_n$, kjer je $n=|G|$.
::

::dokaz
Grupa $G$ deluje na sebi z $g\bullet x=gx$ (levo regularno delovanje). Po [[izreku 3.2]] je $\phi(g)=\sigma_g$ homomorfizem $G\to S_G\cong S_n$. Če je $g\in\mathrm{Ker}(\phi)$, je $\sigma_g=\mathrm{id}$, zato je $g=ge=\sigma_g(e)=e$. Jedro je trivialno in po [[izreku 1.5]] je $G\cong\mathrm{Im}(\phi)\le S_n$.
::

::domace
Vzemi tabelo množenja grupe. Vsaka vrstica vsebuje vse elemente natanko enkrat, torej je vrstica permutacija. Cayleyev izrek pravi: grupa **je** zbirka svojih vrstic.
::

::postopek | Uporaba Cayleyevega izreka.
1. Oštevilči elemente grupe: $e\to1$ in tako naprej.
2. Za generator $g$ izračunaj $gx$ za vsak element $x$.
3. Prevedi v števila in zapiši permutacijo $\sigma_g$ s cikli.
4. Iskana podgrupa je $\langle\sigma_g : g\text{ generator}\rangle$.
::

::zgled
Poiščimo podgrupo v $S_4$, izomorfno $\mathbb Z_2\times\mathbb Z_2$. Označimo $(0,0),(0,1),(1,0),(1,1)$ po vrsti z $1,2,3,4$. Prištevanje $(0,1)$ zamenja $1\leftrightarrow2$ in $3\leftrightarrow4$. Tako dobimo
$$\sigma_{(0,1)}=(1\,2)(3\,4),\quad\sigma_{(1,0)}=(1\,3)(2\,4),\quad\sigma_{(1,1)}=(1\,4)(2\,3).$$
Iskana podgrupa je $\langle(1\,2)(3\,4),(1\,3)(2\,4)\rangle$.
::

## 3.3 Orbite in stabilizatorji

::def | orbita in stabilizator
Naj $G$ deluje na $X$ in naj bo $x\in X$. **Orbita** točke $x$ je $O_G(x)=\{gx:g\in G\}$, **stabilizator** točke $x$ pa $G_x=\{g\in G:gx=x\}$.
::

::domace
**Orbita**: kam vse lahko pridem? **Stabilizator**: kateri gumbi me pustijo pri miru?

Primer: $S_3$ na točkah $1,2,3$. Iz 1 pridem povsod, zato je $O(1)=\{1,2,3\}$. Točko 1 pustita pri miru $\mathrm{id}$ in $(2\,3)$. In res: $3\cdot2=6=|S_3|$.
::

::trditev 3.4
Stabilizator $G_x$ je podgrupa grupe $G$.
::

::dokaz
Velja $e\in G_x$. Za $g,h\in G_x$ je $(gh)x=g(hx)=gx=x$. Iz $gx=x$ dobimo še $x=g^{-1}(gx)=g^{-1}x$. Po [[trditvi 1.2]] je $G_x\le G$.
::

Orbite so ekvivalenčni razredi relacije »$y=gx$ za neki $g\in G$«, zato razbijejo množico $X$ na disjunktne dele.

::izrek 3.5 | o orbiti in stabilizatorju
Naj končna grupa $G$ deluje na $X$ in naj bo $x\in X$. Tedaj je
$$|G|=|O(x)|\cdot|G_x|.$$
::

::dokaz
Točki $y=gx$ priredimo odsek $\varphi(y)=gG_x$. Velja $gx=g'x$ natanko tedaj, ko je $g^{-1}g'\in G_x$, torej natanko tedaj, ko je $gG_x=g'G_x$. Zato je $\varphi$ dobro definirana in injektivna, očitno pa tudi surjektivna. Sledi $|O(x)|=[G:G_x]$, po [[izreku 1.3]] pa $|G|=|O(x)|\cdot|G_x|$.
::

Posledično **velikost vsake orbite deli red grupe**.

@@delovanje

::zgled | Red grupe simetrij petstrane prizme.
Oglišča ene osnovne ploskve označimo z $1,\dots,5$, druge s $6,\dots,10$, pri čemer je rob med $i$ in $i+5$. Zasuk $(1\,2\,3\,4\,5)(6\,7\,8\,9\,10)$ in zrcaljenje $(1\,6)(2\,7)(3\,8)(4\,9)(5\,10)$ pokažeta $|O(1)|=10$, torej $|G|=10\cdot|G_1|$.

Element iz $G_1$ fiksira tudi oglišče 6, ker je rob $1$–$6$ edini rob iz 1, ki ne leži na petkotniku. Oglišče 2 se lahko preslika le v 2 ali 5, zrcaljenje $(2\,5)(3\,4)(7\,10)(8\,9)$ pa pokaže, da sta možnosti res dve. Kdor fiksira 1 in 2, je identiteta. Zato je $|G_1|=2\cdot1$ in $|G|=20$.
::

::postopek | Red grupe simetrij telesa.
1. Določi orbito izbranega oglišča.
2. V stabilizatorju tega oglišča določi orbito sosednjega oglišča.
3. Nadaljuj, dokler ne ostane le identiteta. Red grupe je produkt velikosti orbit.
::

## 3.4 Preštevanje z grupami

Za $g\in G$ označimo $\mathrm{fix}(g)=\{x\in X: gx=x\}$.

::izrek 3.6 | Burnsideova lema
Naj končna grupa $G$ deluje na končni množici $X$. Število orbit je
$$\frac1{|G|}\sum_{g\in G}|\mathrm{fix}(g)|.$$
::

::dokaz
Pare $(g,x)$, za katere je $gx=x$, preštejemo na dva načina. Po $g$ dobimo $\sum_g|\mathrm{fix}(g)|$. Po $x$ dobimo $\sum_x|G_x|=\sum_x\frac{|G|}{|O(x)|}$ po [[izreku 3.5]]. Točke ene orbite skupaj prispevajo $|O|\cdot\frac{|G|}{|O|}=|G|$, zato je vsota enaka $m\cdot|G|$, kjer je $m$ število orbit.
::

::domace
Število bistveno različnih predmetov je **povprečno število predmetov, ki jih posamezna simetrija pusti pri miru**.

Primer: kvadrat, katerega oglišča barvaš z 2 barvama, šteješ pa do zasukov. Zasuki za $0^\circ,90^\circ,180^\circ,270^\circ$ fiksirajo $16,2,4,2$ barvanj. Povprečje je $24/4=6$.
::

::zgled | Ogrlice iz 8 kroglic v 3 barvah.
Grupa simetrij je $D_8$, $|D_8|=16$. Barvanje je fiksirano natanko tedaj, ko so enako pobarvane vse kroglice istega cikla, zato je $|\mathrm{fix}(g)|=3^{\text{število ciklov}}$.

| Elementi | Koliko jih je | Ciklov | Fiksnih točk |
|---|---|---|---|
| identiteta | 1 | 8 | $3^8$ |
| zasuki reda 8 | 4 | 1 | $3$ |
| zasuka reda 4 | 2 | 2 | $3^2$ |
| zasuk reda 2 | 1 | 4 | $3^4$ |
| zrcaljenja brez fiksne kroglice | 4 | 4 | $3^4$ |
| zrcaljenja z dvema fiksnima kroglicama | 4 | 5 | $3^5$ |

$$\frac1{16}\bigl(3^8+4\cdot3+2\cdot3^2+3^4+4\cdot3^4+4\cdot3^5\bigr)=\frac{7968}{16}=498.$$
::

@@ogrlice

::preveri
Grupa reda 15 deluje na množici s 7 točkami. Ali mora imeti fiksno točko?
---
Da. Velikosti orbit po [[izreku 3.5]] delijo 15, torej so 1, 3, 5 ali 15. Brez fiksnih točk bi moralo biti $7=3a+5b$, kar v nenegativnih celih številih nima rešitve. Pri 8 točkah ta sklep odpove, saj je $8=3+5$.
::
`);

Vsebina.predavanje(9, 'Enoličnost faktorizacije polinomov in končna polja', 'Praideali, maksimalni ideali in konstrukcija polj s pⁿ elementi.', String.raw`
## 9.1 Praideali in maksimalni ideali

::trditev 9.1
Naj bo $K$ kolobar z enico in $I$ ideal, ki vsebuje obrnljiv element. Tedaj je $I=K$.
::

::dokaz
Če je $a\in I$ obrnljiv, je $1=a^{-1}a\in I$ in $b=b\cdot1\in I$ za vsak $b\in K$.
::

::posledica 9.2
Polje nima pravih netrivialnih idealov.
::

::dokaz
Vsak neničelni ideal vsebuje obrnljiv element, zato je po [[trditvi 9.1]] enak celemu polju.
::

::def | maksimalen ideal
Pravi ideal $M$ kolobarja $K$ je **maksimalen**, če ni ideala $I$, za katerega bi veljalo $M\subsetneq I\subsetneq K$.
::

::zgled
Pravi ideali kolobarja $\mathbb Z_{10}$ so $(0)$, $(5)=\{0,5\}$ in $(2)=\{0,2,4,6,8\}$. Maksimalna sta $(2)$ in $(5)$. Imata različno število elementov.
::

::izrek 9.3
Naj bo $K$ komutativen kolobar z enico in $M$ njegov pravi ideal. Tedaj je $M$ maksimalen natanko tedaj, ko je $K/M$ polje.
::

::dokaz
Ideali kolobarja $K/M$ ustrezajo idealom kolobarja $K$, ki vsebujejo $M$.

Naj bo $M$ maksimalen in $a\notin M$. Ideal $\{ak+M:k\in K\}$ kolobarja $K/M$ je neničelen, zato je enak $K/M$ in vsebuje $1+M$. Torej je $a+M$ obrnljiv in $K/M$ je polje.

Če je $K/M$ polje, po [[posledici 9.2]] nima pravih netrivialnih idealov, zato med $M$ in $K$ ni ideala.
::

::posledica 9.4
Netrivialen komutativen kolobar z enico je polje natanko tedaj, ko nima pravih netrivialnih idealov.
::

::dokaz
Ena smer je [[posledica 9.2]]. Za drugo je $\{0\}$ maksimalen ideal in po [[izreku 9.3]] je $K\cong K/\{0\}$ polje.
::

::izrek 9.5
Naj bo $K$ komutativen kolobar z enico in $P$ njegov pravi ideal. Tedaj je $P$ praideal natanko tedaj, ko je $K/P$ cel kolobar.
::

::dokaz
V $K/P$ je $(a+P)(b+P)=P$ natanko tedaj, ko je $ab\in P$. Zato je pogoj »iz $ab\in P$ sledi $a\in P$ ali $b\in P$« isto kot »$K/P$ nima deliteljev niča«.
::

::posledica 9.6
V komutativnem kolobarju z enico je vsak maksimalen ideal praideal.
::

::dokaz
Če je $M$ maksimalen, je $K/M$ po [[izreku 9.3]] polje, torej cel kolobar. Uporabimo [[izrek 9.5]].
::

::zgled | Obrat ne velja.
$P=\mathbb Z\times\{0\}$ je praideal kolobarja $\mathbb Z\times\mathbb Z$, saj je kvocient izomorfen celemu kolobarju $\mathbb Z$. Ni pa maksimalen, ker $\mathbb Z$ ni polje. Vmes je na primer $\mathbb Z\times2\mathbb Z$.
::

::domace
Ideal pove, kaj razglasiš za nič. **Praideal**: po tem ne nastanejo delitelji niča. **Maksimalen ideal**: razglasil si največ, kar se da, ne da bi se vse sesulo v nič. Kar ostane, je polje.

Primer v $\mathbb Z$: če 5 razglasiš za nič, dobiš polje $\mathbb Z_5$. Če razglasiš 6, dobiš $\mathbb Z_6$, kjer je $2\cdot3=0$.
::

## 9.2 Enoličnost faktorizacije v $F[x]$

::izrek 9.7
Naj bo $F$ polje. Tedaj je $F[x]$ glavni kolobar.
::

::dokaz
Naj bo $I\ne\{0\}$ ideal in $f\in I$ neničelen polinom najmanjše stopnje. Za $g\in I$ po [[izreku 8.3]] zapišemo $g=qf+r$. Ker je $r=g-qf\in I$ in ne more biti neničelen manjše stopnje, je $r=0$. Torej je $I=(f)$.
::

::izrek 9.8
Naj bo $F$ polje in $(f(x))$ pravi netrivialen ideal kolobarja $F[x]$. Ideal $(f(x))$ je maksimalen natanko tedaj, ko je $f(x)$ nerazcepen nad $F$.
::

::dokaz
Naj bo $(f)$ maksimalen in $f=gh$. Po [[posledici 9.6]] je praideal, zato je recimo $g\in(f)$. Tedaj je $\deg g\ge\deg f$, torej je $h$ konstanta in razcep ni pravi.

Naj bo $f$ nerazcepen in $(f)\subseteq I$. Po [[izreku 9.7]] je $I=(g)$, zato $f=gh$. Če je $g$ konstanta, je $I=F[x]$. Sicer je konstanta $h$ in $I=(f)$.
::

::izrek 9.9
Naj bo $f(x)$ nerazcepen nad poljem $F$. Če $f(x)$ deli $g(x)h(x)$, deli vsaj enega od njiju.
::

::dokaz
Ideal $(f)$ je po [[izreku 9.8]] maksimalen, po [[posledici 9.6]] praideal. Iz $gh\in(f)$ sledi $g\in(f)$ ali $h\in(f)$.
::

::posledica 9.10
Če nerazcepen polinom $f(x)$ deli produkt $g_1(x)\cdots g_n(x)$, deli vsaj enega od faktorjev.
::

::dokaz
Indukcija na $n$ z uporabo [[izreka 9.9]].
::

Elementa $a$ in $b$ celega kolobarja sta **asociirana**, če je $b=ac$ za neki obrnljiv $c$. V $F[x]$ to pomeni, da se razlikujeta za neničelno konstanto.

::izrek 9.11 | enolična faktorizacija v $F[x]$
Naj bo $F$ polje. Vsak nekonstanten polinom iz $F[x]$ je produkt nerazcepnih polinomov nad $F$. Zapis je enoličen do vrstnega reda in asociiranosti faktorjev.
::

::dokaz
**Obstoj.** Če polinom ni nerazcepen, ga razcepimo na faktorja manjše stopnje in nadaljujemo. Postopek se konča.

**Enoličnost.** Naj bo $g_1\cdots g_n=h_1\cdots h_m$. Po [[posledici 9.10]] $h_1$ deli neki $g_i$. Ker je $g_i$ nerazcepen, sta asociirana. Pokrajšamo in nadaljujemo.
::

::zgled
Razcepimo $f(x)=x^5+x^3+x^2+x+2\in\mathbb Z_3[x]$. Velja $f(1)=6=0$ in $f(-1)=-1-1+1-1+2=0$, zato sta $x+2$ in $x+1$ faktorja. Po deljenju dobimo
$$f(x)=(x^3+2x+1)(x+1)(x+2).$$
Polinom $x^3+2x+1$ nima ničle v $\mathbb Z_3$ (vrednosti so $1,1,1$), zato je po [[izreku 8.7]] nerazcepen.
::

## 9.3 Konstrukcija končnih polj

::izrek 9.12
Naj bo $p$ praštevilo in $f(x)\in\mathbb Z_p[x]$ nerazcepen polinom stopnje $n$. Tedaj je $\mathbb Z_p[x]/(f(x))$ polje s $p^n$ elementi.
::

::dokaz
Po [[izreku 9.8]] je $(f)$ maksimalen, po [[izreku 9.3]] je kvocient polje. Vsak odsek ima po [[izreku 8.3]] natanko enega predstavnika, ki je 0 ali stopnje manjše od $n$. Takih polinomov je $p^n$.
::

::domace
Vzameš polinome in postaviš pravilo $f(x)=0$. To je ista zamisel kot pri kompleksnih številih, kjer postaviš $i^2+1=0$.

Primer: polje s 4 elementi. Nad $\mathbb Z_2$ postavimo $\alpha^2+\alpha+1=0$, torej $\alpha^2=\alpha+1$. Elementi so $0,1,\alpha,\alpha+1$ in $\alpha(\alpha+1)=\alpha^2+\alpha=1$. **To ni $\mathbb Z_4$**, kjer je $2\cdot2=0$.
::

::zgled | Polje reda 9.
Vzemimo $p=3$ in $f(x)=x^2+1$. Vrednosti v $0,1,2$ so $1,2,2$, zato je $f$ nerazcepen. Naj bo $\alpha=x+(f(x))$. Elementi polja so $a+b\alpha$ z $a,b\in\mathbb Z_3$, računamo pa z $\alpha^2=-1=2$:
$$(\alpha+1)(\alpha+2)=\alpha^2+3\alpha+2=2+0+2=1.$$
Po [[posledici 8.6]] je multiplikativna grupa ciklična reda 8. Njeni generatorji so $\alpha+1,\alpha+2,2\alpha+1,2\alpha+2$.
::

::postopek | Konstrukcija polja reda $p^n$.
1. Poišči nerazcepen polinom $f(x)$ stopnje $n$ nad $\mathbb Z_p$. Pri $n=2,3$ zadošča, da nima ničle.
2. Elementi so $a_0+a_1\alpha+\cdots+a_{n-1}\alpha^{n-1}$.
3. Iz $f(\alpha)=0$ izrazi $\alpha^n$ in ga uporabljaj pri množenju.
::

@@polja

::preveri
Ali obstaja polje s 6 elementi?
---
Ne. Red vsakega končnega polja je potenca praštevila, 6 pa ni. (Skripta to dejstvo navede brez dokaza.)
::
`);

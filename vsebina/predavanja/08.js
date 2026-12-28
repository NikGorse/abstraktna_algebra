Vsebina.predavanje(8, 'Kolobarji polinomov', 'Evaluacija, deljenje polinomov, ničle in kriteriji nerazcepnosti.', String.raw`
::def | polinom
Naj bo $K$ kolobar. **Polinom** nad $K$ je formalna vsota $f(x)=a_0+a_1x+a_2x^2+\cdots$, v kateri je le končno mnogo koeficientov $a_i\in K$ različnih od 0. Največji $n$ z $a_n\neq0$ je **stopnja** $\deg f$, $a_n$ pa **vodilni koeficient**. Ničelni polinom stopnje nima. Množico vseh polinomov označimo s $K[x]$.
::

Seštevamo po koeficientih, množimo pa tako, da je koeficient produkta pri $x^s$ enak $c_s=a_0b_s+a_1b_{s-1}+\cdots+a_sb_0$. Tako je $K[x]$ kolobar.

::opomba | Polinom ni funkcija.
Polinoma $1+x$ in $1+x^2$ iz $\mathbb Z_2[x]$ imata v obeh točkah $0$ in $1$ enaki vrednosti, vendar sta **različna**, saj imata različne koeficiente.
::

## 8.1 Evaluacija v točki in ničla polinoma

::trditev 8.1
Naj bosta $f(x),g(x)\in K[x]$ neničelna. Če vodilni koeficient vsaj enega od njiju ni delitelj niča, je $f(x)g(x)\ne0$ in
$$\deg(fg)=\deg f+\deg g.$$
Če je $K$ brez deliteljev niča, je tak tudi $K[x]$.
::

::dokaz
Naj bosta $a_n$ in $b_m$ vodilna koeficienta. Koeficienti pri $x^s$ za $s>n+m$ so 0, koeficient pri $x^{n+m}$ pa je $a_nb_m\ne0$.
::

::zgled
V $\mathbb Z_6[x]$ je $(2x+1)(3x+1)=6x^2+5x+1=5x+1$. Stopnja produkta je 1 in ne 2, ker je $2\cdot3=0$.
::

::izrek 8.2 | evaluacija
Naj bo $L$ cel kolobar, $K$ njegov cel podkolobar in $\alpha\in L$. Preslikava
$$\phi_\alpha:K[x]\to L,\qquad\phi_\alpha(a_0+a_1x+\cdots+a_nx^n)=a_0+a_1\alpha+\cdots+a_n\alpha^n$$
je homomorfizem kolobarjev, ki konstante preslika same vase.
::

::dokaz
Vsota: $(a_i+b_i)\alpha^i=a_i\alpha^i+b_i\alpha^i$. Produkt: ker je $L$ komutativen, je $a_i\alpha^i\cdot b_j\alpha^j=a_ib_j\alpha^{i+j}$, kar se ujema z definicijo množenja polinomov.
::

::def | evaluacija in ničla
Homomorfizem $\phi_\alpha$ imenujemo **evaluacija v $\alpha$** in pišemo $f(\alpha)=\phi_\alpha(f(x))$. Element $\alpha$ je **ničla** polinoma $f(x)$, če je $f(\alpha)=0$, to je $f(x)\in\mathrm{Ker}(\phi_\alpha)$.
::

::domace
Evaluacija je vstavljanje. Izrek pravi, da je vseeno, ali **najprej zmnožiš in nato vstaviš** ali pa **najprej vstaviš in nato zmnožiš**.

Primer: $f=x+1$, $g=x-1$, $\alpha=3$. $f(3)g(3)=4\cdot2=8$ in $(x^2-1)$ pri 3 je $9-1=8$. Če vrednosti **ne komutirajo**, na primer pri matrikah, to ni več res.
::

## 8.2 Algoritem deljenja za polinome

::izrek 8.3 | algoritem deljenja
Naj bo $F$ polje in $f(x),g(x)\in F[x]$, $g(x)\neq0$. Obstajata enolično določena $q(x),r(x)\in F[x]$, da je
$$f(x)=q(x)g(x)+r(x),\qquad r(x)=0\ \text{ ali }\ \deg r<\deg g.$$
::

::dokaz
**Obstoj.** Med polinomi $f-hg$, $h\in F[x]$, izberimo $r$, ki je 0 ali ima najmanjšo stopnjo. Če bi bila $\deg r=s\ge m=\deg g$, bi z odštevanjem $c_sb_m^{-1}x^{s-m}g(x)$ vodilni člen izginil in dobili bi polinom manjše stopnje. Tu potrebujemo, da je vodilni koeficient $b_m$ obrnljiv.

**Enoličnost.** Iz $qg+r=\tilde qg+\tilde r$ sledi $(q-\tilde q)g=\tilde r-r$. Če je $q\ne\tilde q$, je leva stran po [[trditvi 8.1]] stopnje vsaj $\deg g$, desna pa manj. Protislovje.
::

::zgled
V $\mathbb Z_{11}[x]$ delimo $f(x)=7x^3+3x^2+2$ z $g(x)=2x^2+x+3$. Ker je $2\cdot9=18=7$, je prvi člen $9x$:
$$7x^3+3x^2+2-9x(2x^2+x+3)=5x^2+6x+2.$$
Ker je $2\cdot8=16=5$, je drugi člen $8$:
$$5x^2+6x+2-8(2x^2+x+3)=9x.$$
Torej je $q(x)=9x+8$ in $r(x)=9x$.
::

@@polinomi

::posledica 8.4
Naj bo $F$ polje in $f(x)\in F[x]$ neničelen. Element $a\in F$ je ničla polinoma $f(x)$ natanko tedaj, ko je $f(x)=(x-a)q(x)$ za neki $q(x)\in F[x]$.
::

::dokaz
Po [[izreku 8.3]] je $f(x)=(x-a)q(x)+r$, kjer je $r$ konstanta. Vstavimo $a$: $f(a)=r$. Zato je $f(a)=0$ natanko tedaj, ko je $r=0$.
::

::posledica 8.5
Neničelen polinom $f(x)\in F[x]$ nad poljem $F$ ima v $F$ največ $\deg f$ različnih ničel.
::

::dokaz
Za vsako ničlo $a$ je $f(x)=(x-a)g(x)$ z $\deg g=\deg f-1$, vsaka druga ničla pa je ničla polinoma $g$. Postopek se konča po največ $\deg f$ korakih.
::

::zgled | Nad kolobarjem, ki ni polje, to ne velja.
Polinom $4x^2+6x+18\in\mathbb Z_{36}[x]$ ima stopnjo 2 in šest ničel: $3,9,15,21,27,33$.
::

::posledica 8.6
Naj bo $F$ končno polje. Multiplikativna grupa $F^*$ je ciklična. Posebej je $(\mathbb Z_p^*,\cdot)\cong(\mathbb Z_{p-1},+)$.
::

::dokaz
Po [[izreku 2.6]] je $F^*$ produkt cikličnih grup redov $n_1,\dots,n_k$. Naj bo $n=v(n_1,\dots,n_k)$. Tedaj je $a^n=1$ za vsak $a\in F^*$, torej ima polinom $x^n-1$ vsaj $|F^*|=n_1\cdots n_k$ ničel. Po [[posledici 8.5]] je $n_1\cdots n_k\le n$, zato so števila $n_i$ paroma tuja. Po [[posledici 2.5]] je $F^*$ ciklična.
::

## 8.3 Nerazcepnost polinomov

::def | razcepen, nerazcepen
Naj bo $F$ polje. Nekonstanten polinom $f(x)\in F[x]$ je **razcepen nad $F$**, če je $f(x)=g(x)h(x)$ za nekonstantna $g(x),h(x)\in F[x]$. Sicer je **nerazcepen nad $F$**.
::

Vedno povemo, **nad katerim poljem**. Polinom $x^2+1$ je nerazcepen nad $\mathbb R$, nad $\mathbb C$ pa je $x^2+1=(x-i)(x+i)$.

::domace
Nerazcepni polinomi so praštevila med polinomi. Kako daleč lahko razcepiš, pa je odvisno od tega, katera števila smeš uporabiti.

Primer: $x^2-2$ se nad $\mathbb Q$ ne razcepi, nad $\mathbb R$ pa je $(x-\sqrt2)(x+\sqrt2)$. Nad $\mathbb Z_7$ se prav tako razcepi, saj je $3^2=9=2$: $x^2-2=(x-3)(x+3)$.
::

::izrek 8.7
Naj bo $F$ polje in $f(x)\in F[x]$ stopnje 2 ali 3. Tedaj je $f(x)$ nerazcepen nad $F$ natanko tedaj, ko v $F$ nima ničle.
::

::dokaz
Pri razcepu $f=gh$ je $\deg g+\deg h$ enako 2 ali 3, zato je eden od faktorjev stopnje 1 in ima ničlo v $F$. Obratno ničla $a$ po [[posledici 8.4]] da faktor $x-a$.
::

::zgled
$f(x)=x^3+x^2+3\in\mathbb Z_7[x]$. Vrednosti v $0,1,\dots,6$ so $3,5,1,4,6,6,3$. Ničle ni, zato je polinom po [[izreku 8.7]] nerazcepen nad $\mathbb Z_7$.
::

::opomba | Od stopnje 4 naprej to ne zadošča.
Polinom $x^4+x^2+1\in\mathbb Z_2[x]$ v $\mathbb Z_2$ nima ničle, vendar je $x^4+x^2+1=(x^2+x+1)^2$.
::

::izrek 8.8
Nekonstanten polinom $f(x)\in\mathbb Z[x]$ je produkt polinomov stopenj $r,s\ge1$ iz $\mathbb Q[x]$ natanko tedaj, ko je produkt polinomov istih stopenj iz $\mathbb Z[x]$.
::

::posledica 8.9 | racionalne ničle
Naj bo $f(x)=a_nx^n+\cdots+a_0\in\mathbb Z[x]$ z $a_n\neq0$. Če je $\frac st$ z $D(s,t)=1$ njegova ničla, potem $s\mid a_0$ in $t\mid a_n$.
::

::dokaz
Enakost $f(\frac st)=0$ pomnožimo s $t^n$: $a_ns^n+a_{n-1}s^{n-1}t+\cdots+a_0t^n=0$. Vsi členi razen prvega so deljivi s $t$, zato $t\mid a_ns^n$ in zaradi $D(s,t)=1$ $t\mid a_n$. Vsi razen zadnjega so deljivi s $s$, zato $s\mid a_0$.
::

::zgled
Ali je $f(x)=\frac25x^3+\frac25x+1$ razcepen nad $\mathbb Q$? Oglejmo si $5f(x)=2x^3+2x+5$. Kandidati za racionalne ničle so $\pm1,\pm5,\pm\frac12,\pm\frac52$. Pozitivni odpadejo, za negativne pa dobimo $1,-255,\frac{15}4,-\frac{125}4$. Ničle ni, zato je polinom po [[izreku 8.7]] nerazcepen.
::

::izrek 8.10 | Eisensteinov kriterij
Naj bo $f(x)=a_nx^n+\cdots+a_0\in\mathbb Z[x]$ nekonstanten in $p$ praštevilo, za katero velja:

- $p\nmid a_n$;
- $p\mid a_k$ za vse $0\le k\le n-1$;
- $p^2\nmid a_0$.

Tedaj je $f(x)$ nerazcepen nad $\mathbb Q$.
::

::dokaz
Po [[izreku 8.8]] bi razcep dal $f=gh$ v $\mathbb Z[x]$ z $g=b_mx^m+\cdots+b_0$ in $h=c_sx^s+\cdots+c_0$. Ker $p\mid b_0c_0$ in $p^2\nmid b_0c_0$, $p$ deli natanko enega, recimo $c_0$. Ker $p\nmid c_s$, obstaja najmanjši $k$, za katerega $p\nmid c_k$. V $a_k=b_0c_k+b_1c_{k-1}+\cdots$ so vsi členi razen prvega deljivi s $p$, zato $p\nmid a_k$ in $k=n$. Sledi $s=n$, torej je $g$ konstanta.
::

::zgled
$2x^{17}+49x^{11}-35x^5+14x^3+343x-77$ je nerazcepen nad $\mathbb Q$: vzamemo $p=7$. Število 7 ne deli 2, deli vse druge koeficiente, 49 pa ne deli 77.
::

::trditev 8.11
Naj bo $K$ cel kolobar in $a\in K$. Nekonstanten polinom $f(x)\in K[x]$ se razcepi na nekonstantna faktorja natanko tedaj, ko se tako razcepi $f(x-a)$.
::

::dokaz
Iz $f(x)=g(x)h(x)$ sledi $f(x-a)=g(x-a)h(x-a)$, stopnje pa se ohranijo. Obratno zamaknemo z $-a$.
::

::zgled
Pri $f(x)=x^4-4x^2+1$ Eisensteinov kriterij neposredno ne deluje. Zamaknemo: $f(x+1)=x^4+4x^3+2x^2-4x-2$. Pri $p=2$ kriterij velja, zato je $f(x)$ nerazcepen nad $\mathbb Q$.
::

::trditev 8.12
Za vsako praštevilo $p$ je $\Phi_p(x)=x^{p-1}+x^{p-2}+\cdots+x+1$ nerazcepen nad $\mathbb Q$.
::

::dokaz
Velja $\Phi_p(x)(x-1)=x^p-1$, zato je
$$\Phi_p(x+1)=\frac{(x+1)^p-1}{x}=x^{p-1}+\binom p{p-1}x^{p-2}+\cdots+\binom p2x+\binom p1.$$
Po [[posledici 7.5]] $p$ deli vse koeficiente razen vodilnega, prosti člen pa je $p$. Uporabimo [[izrek 8.10]] in [[trditev 8.11]].
::

::trditev 8.13 | redukcija po modulu $p$
Naj bo $f(x)\in\mathbb Z[x]$ stopnje $m\ge1$ in $p$ praštevilo, ki ne deli vodilnega koeficienta. Če je polinom, ki ga dobimo z zmanjšanjem koeficientov po modulu $p$, nerazcepen nad $\mathbb Z_p$, je $f(x)$ nerazcepen nad $\mathbb Q$.
::

::dokaz
Razcep $f=gh$ v $\mathbb Z[x]$ bi po modulu $p$ dal razcep. Ker $p$ ne deli vodilnega koeficienta, se stopnji faktorjev ohranita. Uporabimo še [[izrek 8.8]].
::

::zgled
$f(x)=3x^4+6x^3+8x^2-3x+11$ po modulu 2 postane $x^4+x+1$. Ta nima ničle v $\mathbb Z_2$. Edini nerazcepni polinom stopnje 2 nad $\mathbb Z_2$ je $x^2+x+1$, njegov kvadrat pa je $x^4+x^2+1$. Zato je $x^4+x+1$ nerazcepen in z njim tudi $f(x)$ nad $\mathbb Q$.
::

::postopek | Kako preverjaš nerazcepnost nad $\mathbb Q$.
1. Odpravi ulomke, da so koeficienti celi.
2. Stopnja 2 ali 3: preglej racionalne ničle ([[posledica 8.9]], [[izrek 8.7]]).
3. Poskusi Eisensteina ([[izrek 8.10]]), po potrebi z zamikom ([[trditev 8.11]]).
4. Poskusi redukcijo po modulu majhnega praštevila ([[trditev 8.13]]).
5. Pri stopnji 4 izloči ničle in nato z nastavkom izloči razcep na dva kvadratna polinoma.
::

::preveri
Polinom $x^2+x+1$ je po modulu 3 razcepen: $x^2+x+1=(x-1)^2$. Ali je zato razcepen nad $\mathbb Q$?
---
Ne. [[Trditev 8.13]] deluje samo v eno smer. Racionalni kandidati $\pm1$ niso ničle, zato je polinom po [[izreku 8.7]] nad $\mathbb Q$ nerazcepen.
::
`);

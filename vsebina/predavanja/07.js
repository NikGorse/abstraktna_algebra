Vsebina.predavanje(7, 'Kolobar celih števil', 'Evklidov algoritem, kongruence, mali Fermatov in Eulerjev izrek ter kitajski izrek o ostankih.', String.raw`
Največji skupni delitelj označujemo z $D(a,b)$, najmanjši skupni večkratnik z $v(a,b)$.

## 7.1 Faktorizacija in Evklidov algoritem

::izrek 7.1 | algoritem deljenja v $\mathbb Z$
Naj bosta $a,b\in\mathbb Z$ in $a\ne0$. Obstajata enolično določeni celi števili $q$ in $r$, da je
$$b=qa+r,\qquad 0\le r<|a|.$$
::

::dokaz
Naj bo $a>0$. Za $q$ vzemimo največje celo število, za katero je $qa\le b$, in $r=b-qa$. Tedaj je $0\le r<a$, sicer bi bil dober že $q+1$. Za $a<0$ uporabimo dokazano za $-a$.

Enoličnost: če je $qa+r=q'a+r'$, je $|r-r'|=|q'-q|\cdot|a|$. Leva stran je manjša od $|a|$, zato je $q=q'$ in $r=r'$.
::

::def | deljivost in praštevilo
Število $a$ **deli** $b$, oznaka $a\mid b$, če je $b=qa$ za neki $q\in\mathbb Z$. Naravno število $p\ge2$ je **praštevilo**, če je deljivo le z $\pm1$ in $\pm p$. Največji skupni delitelj $D(a,b)$ je največje število, ki deli $a$ in $b$, posebej $D(0,0)=0$.
::

::izrek 7.2
Za vsaka $a,b\in\mathbb Z$ obstajata $s,t\in\mathbb Z$, da je $D(a,b)=sa+tb$.
::

::dokaz
Naj ne bosta oba enaka 0. Naj bo $d$ najmanjše naravno število v $K=\{sa+tb:s,t\in\mathbb Z\}$. Delimo $a=qd+r$, $0\le r<d$. Ker je $r=a-qd\in K$, zaradi minimalnosti sledi $r=0$, torej $d\mid a$. Enako $d\mid b$. Vsak skupni delitelj števil $a,b$ deli tudi $sa+tb=d$, zato je $d=D(a,b)$.
::

::izrek 7.3
Vsak ideal kolobarja $\mathbb Z$ je oblike $(a)$ za neko nenegativno celo število $a$.
::

::dokaz
Za $I=\{0\}$ je $a=0$. Sicer naj bo $a$ najmanjše naravno število v $I$. Za $b\in I$ delimo $b=qa+r$. Ker je $r=b-qa\in I$ in $r<a$, je $r=0$ in $b\in(a)$.
::

::def | glavni kolobar
Cel kolobar, v katerem je vsak ideal generiran z enim elementom, je **glavni kolobar**.
::

::izrek 7.4 | Evklidova lema
Naj bo $p$ praštevilo. Če $p\mid ab$, potem $p\mid a$ ali $p\mid b$. Obratno: če ima $m\ge2$ to lastnost za vsaka $a,b\in\mathbb Z$, je $m$ praštevilo.
::

::dokaz
Naj $p\mid ab$ in $p\nmid a$. Tedaj je $D(p,a)=1$ in po [[izreku 7.2]] je $1=sp+ta$. Pomnožimo z $b$: $b=spb+tab$. Oba člena sta deljiva s $p$, zato $p\mid b$.

Če $m=ab$ z $1<a,b<m$, $m$ deli $ab$, ne deli pa ne $a$ ne $b$.
::

::def | praideal
Pravi ideal $P$ komutativnega kolobarja $K$ je **praideal**, če iz $ab\in P$ sledi $a\in P$ ali $b\in P$.
::

Neničelni praideali kolobarja $\mathbb Z$ so torej natanko $(p)$, kjer je $p$ praštevilo. Praideal je tudi $(0)$, saj je $\mathbb Z$ brez deliteljev niča.

::posledica 7.5
Če je $p$ praštevilo in $0<k<p$, potem $p$ deli $\binom pk$.
::

::dokaz
Velja $\binom pk\,k!=p(p-1)\cdots(p-k+1)$. Desna stran je deljiva s $p$, število $k!$ pa po [[izreku 7.4]] ni, zato $p\mid\binom pk$.
::

::izrek 7.6 | Evklidov algoritem
Z zaporednim deljenjem z ostankom
$$r_0=q_1r_1+r_2,\quad r_1=q_2r_2+r_3,\ \dots,\ r_{n-1}=q_nr_n,$$
kjer je $r_0=b$ in $r_1=a$, dobimo $D(a,b)=r_n$, zadnji neničelni ostanek. Z vstavljanjem nazaj dobimo še $s$ in $t$, da je $D(a,b)=sa+tb$.
::

::dokaz
Ostanki so nenegativni in padajo, zato se postopek konča. Skupni delitelji števil $r_{i-1}$ in $r_i$ so isti kot skupni delitelji števil $r_i$ in $r_{i+1}$, ker je $r_{i-1}=q_ir_i+r_{i+1}$. Zato je $D(b,a)=D(r_n,0)=r_n$.
::

::domace
Če nekaj deli dve števili, deli tudi njuno razliko. Zato lahko večje število pomanjšuješ, dokler ne ostane samo še skupni delitelj.

Primer: $D(48,18)$. $48=2\cdot18+12$, $18=1\cdot12+6$, $12=2\cdot6$. Zadnji neničelni ostanek je $6$. Nazaj: $6=18-12=18-(48-2\cdot18)=3\cdot18-48$.
::

::zgled
Poiščimo $D(123,321)$ in koeficienta.
$$\begin{aligned}321&=2\cdot123+75\\123&=1\cdot75+48\\75&=1\cdot48+27\\48&=1\cdot27+21\\27&=1\cdot21+6\\21&=3\cdot6+3\\6&=2\cdot3\end{aligned}$$
Torej je $D(123,321)=3$. Sedaj vstavljamo od spodaj navzgor:
$$\begin{aligned}3&=1\cdot21-3\cdot6\\&=-3\cdot27+4\cdot21\\&=4\cdot48-7\cdot27\\&=-7\cdot75+11\cdot48\\&=11\cdot123-18\cdot75\\&=-18\cdot321+47\cdot123.\end{aligned}$$
::

@@evklid

::izrek 7.7 | Lamé
Naj bo $b\ge a\ge1$. Evklidov algoritem za $b$ in $a$ potrebuje največ petkrat toliko korakov, kolikor ima $b$ desetiških mest.
::

Tudi skripta ta izrek navede brez dokaza.

::izrek 7.8 | osnovni izrek aritmetike
Vsako naravno število $n\ge2$ lahko zapišemo kot produkt praštevil. Zapis je do vrstnega reda faktorjev enoličen.
::

::dokaz
**Obstoj.** Naj bo $n$ najmanjše število brez takega zapisa. Ni praštevilo, zato je $n=ab$ z $1<a,b<n$. Števili $a$ in $b$ sta produkta praštevil, torej je tudi $n$. Protislovje.

**Enoličnost.** Naj bo $p_1\cdots p_s=q_1\cdots q_t$. Po [[izreku 7.4]] $p_s$ deli kak $q_j$ in mu je zato enak. Ju pokrajšamo in nadaljujemo z indukcijo.
::

## 7.2 Kongruence in kolobar $\mathbb Z_n$

::def | kongruenca
Za $n\in\mathbb N$ je $a\equiv b\pmod n$ natanko tedaj, ko $n\mid(b-a)$.
::

::trditev 7.9
Če je $a\equiv a'$ in $b\equiv b'\pmod n$, je $a+b\equiv a'+b'$ in $ab\equiv a'b'\pmod n$.
::

::dokaz
Naj bo $a=a'+kn$ in $b=b'+ln$. Tedaj je $a+b=a'+b'+(k+l)n$ in $ab=a'b'+(a'l+b'k+kln)n$.
::

::zgled
Ali je $79\,263\,748\,927\,356\,931$ popoln kvadrat? Ker $8\mid1000$, je število po modulu 8 kongruentno $931\equiv3$. Kvadrati v $\mathbb Z_8$ so samo $0,1,4$. Število zato ni popoln kvadrat.
::

::trditev 7.10
Naj $a\ne0$ v kolobarju $K$ ni delitelj niča. Tedaj lahko z $a$ krajšamo: iz $ab=ac$ sledi $b=c$, iz $ba=ca$ sledi $b=c$.
::

::dokaz
Iz $ab=ac$ sledi $a(b-c)=0$. Ker $a$ ni delitelj niča, je $b-c=0$. Z desne enako.
::

::trditev 7.11
Naj bo $n\ge2$ in $a\in\mathbb Z_n$, $a\neq0$. Element $a$ je delitelj niča natanko tedaj, ko je $D(n,a)>1$, in obrnljiv natanko tedaj, ko je $D(n,a)=1$.
::

::dokaz
Naj bo $d=D(n,a)>1$, $n=cd$, $a=bd$. Tedaj je $c\ne0$ v $\mathbb Z_n$ in $ac=bdc=bn=0$, zato je $a$ delitelj niča. Delitelj niča ni obrnljiv: iz $as=1$ bi sledilo $c=cas=0$.

Naj bo $D(n,a)=1$. Po [[izreku 7.2]] je $1=sa+tn$, torej je v $\mathbb Z_n$ $sa=1$ in $s$ je inverz.
::

::postopek | Inverz v $\mathbb Z_n$.
1. Z Evklidovim algoritmom preveri, da je $D(n,a)=1$.
2. Z vstavljanjem nazaj zapiši $1=sa+tn$.
3. Inverz je ostanek števila $s$ po modulu $n$.
::

::posledica 7.12
Kolobar $\mathbb Z_n$ je polje natanko tedaj, ko je $n$ praštevilo.
::

::dokaz
Po [[trditvi 7.11]] so obrnljivi vsi neničelni elementi natanko tedaj, ko je $D(n,a)=1$ za vse $0<a<n$.
::

::izrek 7.13
Končen kolobar brez deliteljev niča, ki ima vsaj en neničelni element, je obseg.
::

::dokaz
Naj bodo $a_1,\dots,a_n$ vsi neničelni elementi. Produkti $a_1a_1,\dots,a_1a_n$ so po [[trditvi 7.10]] različni in neničelni, zato so to spet vsi neničelni elementi. Torej obstaja $a_i$, da je $a_1a_i=a_1$. Za vsak $a_j$ je $a_1a_j=a_1a_ia_j$, s krajšanjem $a_j=a_ia_j$. Zato je tudi $a_ia_1=a_1$ in enako z druge strani $a_ja_i=a_j$. Element $a_i$ je enica.

Za vsak $a_j$ so tudi produkti $a_ja_1,\dots,a_ja_n$ vsi neničelni elementi, zato je eden enak 1. Enako z leve. Levi in desni inverz se ujemata, torej je $a_j$ obrnljiv.
::

Velja celo več: po malem Wedderburnovem izreku je vsak končen obseg polje.

::izrek 7.14 | mali Fermatov izrek
Naj bo $p$ praštevilo. Za vsak $a\in\mathbb Z$ je $a^p\equiv a\pmod p$. Če $p\nmid a$, je $a^{p-1}\equiv1\pmod p$.
::

::dokaz
Če $p\nmid a$, je $a$ element grupe $\mathbb Z_p^*$ reda $p-1$. Po [[izreku 1.3]] je $a^{p-1}=1$ v $\mathbb Z_p$. Množimo z $a$ in dobimo prvo trditev, ki za $p\mid a$ očitno velja.
::

::zgled
Ostanek števila $3^{2017}$ pri deljenju s 17: ker je $3^{16}\equiv1\pmod{17}$ in $2017=16\cdot126+1$, je $3^{2017}\equiv3\pmod{17}$.
::

::zgled
Število $n^{13}-n$ je za vsak $n\in\mathbb N$ deljivo s $105=3\cdot5\cdot7$. Dovolj je preveriti $p=3,5,7$. Če $p\mid n$, je jasno. Sicer je $n^{p-1}\equiv1\pmod p$. Ker $2,4,6$ delijo 12, je v vseh treh primerih $n^{12}\equiv1\pmod p$.
::

::izrek 7.15 | Euler
Naj bo $\varphi(n)$ število naravnih števil od 1 do $n$, ki so tuja $n$. Če je $D(a,n)=1$, je
$$a^{\varphi(n)}\equiv1\pmod n.$$
::

::dokaz
Po [[trditvi 7.11]] je $|\mathbb Z_n^*|=\varphi(n)$ in $a\in\mathbb Z_n^*$. Uporabimo [[izrek 1.3]].
::

::domace
Potence se po modulu **ponavljajo**. Fermat in Euler povesta, na koliko korakov se zagotovo ponovijo, zato lahko ogromen eksponent zamenjaš z njegovim ostankom.

Primer: zadnja števka števila $7^{100}$. Modul je 10, $\varphi(10)=4$, zato $7^4\equiv1$ in $7^{100}=(7^4)^{25}\equiv1$. **Pozor:** osnovo zmanjšuješ po modulu $n$, eksponent pa po modulu $\varphi(n)$.
::

::izrek 7.16
Naj bo $d=D(a,n)$. Kongruenca $ax\equiv b\pmod n$ ima rešitev natanko tedaj, ko $d\mid b$. Tedaj ima natanko $d$ rešitev po modulu $n$.
::

::dokaz
Pišimo $a=a_1d$, $n=n_1d$. Če je $x$ rešitev, $n\mid b-ax$, zato $d\mid b$. Obratno naj bo $b=b_1d$. Ker je $D(a_1,n_1)=1$, ima $a_1x\equiv b_1\pmod{n_1}$ rešitev, ki je do modula $n_1$ enolična. Pomnožimo z $d$ in dobimo $ax\equiv b\pmod n$. Rešitve po modulu $n$ so $x,\ x+n_1,\ \dots,\ x+(d-1)n_1$.
::

::postopek | Reševanje $ax\equiv b\pmod n$.
1. Izračunaj $d=D(a,n)$. Če $d\nmid b$, rešitve ni.
2. Vse tri deli z $d$: $a_1x\equiv b_1\pmod{n_1}$.
3. Poišči inverz $a_1^{-1}$ v $\mathbb Z_{n_1}$ in izračunaj $x\equiv a_1^{-1}b_1\pmod{n_1}$.
::

::zgled
$6x\equiv9\pmod{15}$: $D(6,15)=3$ in $3\mid9$. Rešujemo $2x\equiv3\pmod5$, torej $x\equiv4\pmod5$. Po modulu 15 so to tri rešitve: $4,9,14$.
::

@@kongruenca

::izrek 7.17 | kitajski izrek o ostankih
Naj bodo $n_1,\dots,n_m$ paroma tuja naravna števila in $b_1,\dots,b_m$ cela števila. Sistem
$$x\equiv b_1\!\!\pmod{n_1},\ \dots,\ x\equiv b_m\!\!\pmod{n_m}$$
ima rešitev, ki je enolično določena po modulu $N=n_1n_2\cdots n_m$.
::

::dokaz
Indukcija na $m$. Rešitve prvih $m-1$ kongruenc so $x=\tilde x+kN_m$, kjer je $N_m=n_1\cdots n_{m-1}$. Zadnja kongruenca zahteva $kN_m\equiv b_m-\tilde x\pmod{n_m}$. Ker sta $N_m$ in $n_m$ tuji, je $k$ po [[izreku 7.16]] do modula $n_m$ enolično določen.
::

::postopek | Sistem kongruenc z vstavljanjem.
1. Vsako kongruenco najprej preoblikuj v $x\equiv b\pmod n$ (glej [[izrek 7.16]]).
2. Iz prve zapiši $x=b_1+n_1k$ in vstavi v drugo.
3. Reši po $k$, vstavi nazaj in nadaljuj z naslednjo kongruenco.
::

::zgled
Sistem $x\equiv3\pmod6$, $x\equiv27\pmod{55}$, $x\equiv13\pmod{91}$. Moduli so paroma tuji.

Iz prve je $x=3+6k$. Druga da $6k\equiv24\pmod{55}$, torej $k=4+55\ell$ in $x=27+330\ell$. Tretja da $330\ell\equiv-14\pmod{91}$, torej $57\ell\equiv77\pmod{91}$. Inverz števila 57 po modulu 91 je 8, zato $\ell\equiv616\equiv70\pmod{91}$.

Rešitev je $x=27+330\cdot70=23\,127$ po modulu $30\,030$.
::

::domace
Če poznaš ostanke pri deljenju s tujimi števili, poznaš tudi ostanek pri deljenju z njihovim produktom.

Primer: število od 0 do 14 je natanko določeno z ostankoma pri 3 in 5. Ostanka $(2,3)$ ima samo $8$. To je hkrati izomorfizem $\mathbb Z_{15}\cong\mathbb Z_3\times\mathbb Z_5$.
::

@@crt
`);

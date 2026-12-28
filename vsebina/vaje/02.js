Vsebina.vaja(2, 'Zaporedje redov in direktni produkt', [1, 2], String.raw`
=== 1 | $\mathbb Z_{20}$, $A_5$ in podgrupa $S_3$
Določi zaporedji redov grup $\mathbb Z_{20}$ in $A_5$. Ali katera od njiju vsebuje podgrupo, izomorfno $S_3$?
--- namig
$S_3$ generirata element $a$ reda 3 in element $b$ reda 2 z lastnostjo $bab=a^{-1}$.
--- resitev
**$\mathbb Z_{20}$:** elementov reda $d\mid20$ je $\varphi(d)$. Po redih $1,2,4,5,10,20$ dobimo $1,1,2,4,4,8$ elementov.

**$A_5$** ima 60 elementov:

- identiteta: 1;
- $(a\,b)(c\,d)$: izberemo negibni element (5) in razdelitev preostalih štirih na para (3), torej 15 elementov reda 2;
- 3-cikli: $\binom53\cdot2=20$ elementov reda 3;
- 5-cikli: $4!=24$ elementov reda 5.

Zaporedje je $1,15,20,0,24$.

**Podgrupa $S_3$.** V $\mathbb Z_{20}$ je vsaka podgrupa komutativna, $S_3$ pa ni, zato take podgrupe ni. V $A_5$ vzamemo $a=(1\,2\,3)$ in $b=(1\,2)(4\,5)$. Element $a$ je reda 3, $b$ je reda 2 in
$$bab=(1\,2)(4\,5)(1\,2\,3)(1\,2)(4\,5)=(1\,3\,2)=a^{-1}.$$
Zato je $\langle a,b\rangle\cong D_3\cong S_3$.

**Odgovor:** taka podgrupa obstaja v $A_5$, v $\mathbb Z_{20}$ pa ne.
=== 2 | Vsota vseh elementov komutativne grupe
Naj bo $(G,+)$ končna komutativna grupa lihega reda. Dokaži $\sum_{g\in G}g=0$. Ali to velja tudi pri sodem redu?
--- namig
Vsak element združi z njegovim nasprotnim. Kdaj je $g=-g$?
--- resitev
Če je $g=-g$, je $2g=0$ in red elementa $g$ je 1 ali 2. Red elementa po [[Lagrangevem izreku 1.3]] deli $|G|$, ki je liho število, zato je $g=0$. Vsi elementi $g\ne0$ torej razpadejo na pare $\{g,-g\}$ dveh različnih elementov. Vsota vsakega para je 0. Ker je $G$ komutativna, vrstni red seštevanja ni pomemben, zato je celotna vsota enaka $0$.

**Sodi red:** trditev v splošnem ne velja. V $\mathbb Z_2$ je vsota $0+1=1\ne0$. Lahko pa vseeno velja, na primer v $\mathbb Z_2\times\mathbb Z_2$ je $(0,0)+(0,1)+(1,0)+(1,1)=(0,0)$.
=== 3 | Grupa $D_6\times\mathbb Z_6\times S_3$
Naj bo $G=D_6\times\mathbb Z_6\times S_3$.

(a) Določi zaporedje redov grupe $G$.

(b) Koliko cikličnih podgrup reda 2 ima ta grupa?
--- namig
Lažje je prešteti elemente, za katere je $g^2=e$ oziroma $g^3=e$, kot elemente točno določenega reda.
--- resitev
Zaporedja redov faktorjev so $D_6:\ 1,7,2,0,0,2$, $\mathbb Z_6:\ 1,1,2,0,0,2$ in $S_3:\ 1,3,2$.

(a) Po [[izreku 2.4]] (posplošenem na tri faktorje) je red elementa $(a,b,c)$ enak $v(|a|,|b|,|c|)$. Vsi redi delijo 6, zato so možni redi 1, 2, 3 in 6. Red grupe je $12\cdot6\cdot6=432$.

- $g^2=e$ velja natanko tedaj, ko so vse komponente reda 1 ali 2: $(1+7)(1+1)(1+3)=8\cdot2\cdot4=64$. Elementov reda 2 je $64-1=63$.
- $g^3=e$: $(1+2)(1+2)(1+2)=27$. Elementov reda 3 je $27-1=26$.
- Preostali so reda 6: $432-1-63-26=342$.

Zaporedje redov je $1,63,26,0,0,342$.

(b) Vsaka podgrupa reda 2 vsebuje natanko en element reda 2, zato je takih podgrup **63**.
=== 4 | Neciklične podgrupe reda 4 v $S_5$
Določi število vseh necikličnih podgrup reda 4 v $S_5$. Je katera od njih edinka?
--- namig
Taka podgrupa je $\{\mathrm{id},a,b,ab\}$, kjer so $a,b,ab$ reda 2. Kateri elementi reda 2 v $S_5$ komutirajo?
--- resitev
Neciklična grupa reda 4 nima elementa reda 4, zato je po [[posledici 5.4]] izomorfna $\mathbb Z_2\times\mathbb Z_2$ in ima obliko $\{\mathrm{id},a,b,ab\}$ s tremi elementi reda 2. Elementi reda 2 v $S_5$ so transpozicije in produkti dveh disjunktnih transpozicij.

**Podgrupa vsebuje transpozicijo $(a\,b)$.** Element reda 2, ki z njo komutira in ni enak njej, je $(c\,d)$ ali $(a\,b)(c\,d)$, kjer sta $c,d$ različna od $a,b$. V obeh primerih dobimo
$$\{\mathrm{id},(a\,b),(c\,d),(a\,b)(c\,d)\}.$$
Takih podgrup je toliko kot elementov oblike $(a\,b)(c\,d)$, torej 15.

**Podgrupa ne vsebuje transpozicije.** Vsi trije elementi so oblike $(a\,b)(c\,d)$. Če bi imela dva različna negibna elementa, na primer $(a\,b)(c\,d)$ in $(a\,b)(c\,e)$ ali $(a\,b)(c\,d)$ in $(a\,c)(b\,e)$, bi bil njun produkt reda 3 oziroma 5. Zato imajo vsi isti negibni element in dobimo
$$\{\mathrm{id},(a\,b)(c\,d),(a\,c)(b\,d),(a\,d)(b\,c)\}.$$
Taka je po ena za vsak negibni element, torej 5.

Skupaj $15+5=20$ podgrup.

**Edinke.** Konjugiranje s permutacijo $\sigma$ preimenuje elemente v ciklih: $\sigma(a\,b)(c\,d)\sigma^{-1}=(\sigma(a)\,\sigma(b))(\sigma(c)\,\sigma(d))$. Vsaka od podgrup vsebuje $(a\,b)(c\,d)$, zato bi edinka vsebovala vseh 15 takih elementov. Ima pa le 4 elemente. Nobena torej ni edinka.
=== 5 | Zaporedje redov grupe $\mathbb Z_{pq}$
Naj bosta $p$ in $q$ različni praštevili. Določi zaporedje redov grupe $\mathbb Z_{pq}$.
--- namig
Delitelji števila $pq$ so samo štirje.
--- resitev
Red elementa po [[izreku 1.3]] deli $pq$, zato je $1,p,q$ ali $pq$. Ciklična grupa ima $\varphi(d)$ elementov reda $d$:

| red | $1$ | $p$ | $q$ | $pq$ |
|---|---|---|---|---|
| število | $1$ | $p-1$ | $q-1$ | $(p-1)(q-1)$ |

Preizkus: $1+(p-1)+(q-1)+(p-1)(q-1)=pq$.

Drugače: po [[posledici 2.5]] je $\mathbb Z_{pq}\cong\mathbb Z_p\times\mathbb Z_q$ in število elementov reda $pq$ je po [[izreku 2.4]] $(p-1)(q-1)$.
=== 6 | Podgrupe reda 4 v $D_{34}$
Določi vse podgrupe reda 4 v diedrski grupi $D_{34}$. Je katera od njih edinka?
--- namig
Ali ima $D_{34}$ element reda 4? Katero vrtenje je reda 2?
--- resitev
Grupa $D_{34}$ ima 68 elementov. Zrcaljenja so reda 2, redi vrtenj pa delijo 34. Ker 4 ne deli 34, elementa reda 4 ni. Vsaka podgrupa reda 4 je torej izomorfna $\mathbb Z_2\times\mathbb Z_2$ in ima tri elemente reda 2.

Edino vrtenje reda 2 je $r^{17}$. V podgrupi sta zato vsaj dve zrcaljenji $zr^i$ in $zr^j$. Njun produkt $zr^izr^j=r^{j-i}$ je vrtenje in mora biti $r^{17}$. Torej je $j=i+17$ in podgrupa je
$$H_i=\{\mathrm{id},r^{17},zr^i,zr^{i+17}\},\qquad i=0,1,\dots,16.$$
To je res podgrupa, ker je $r^{17}$ v centru. Različnih podgrup je $34/2=17$.

**Edinke.** Velja $r\,zr^i\,r^{-1}=zr^{i-2}$. Za $zr^{i-2}\in H_i$ bi moralo biti $i-2\equiv i$ ali $i-2\equiv i+17\pmod{34}$, torej $34\mid2$ ali $34\mid19$. Nobeno ne drži, zato nobena $H_i$ ni edinka.
=== d1 | 21 elementov reda 2 in 8 elementov reda 15
Poišči vsaj en par grup $G_1,G_2$, da ima $G_1\times G_2$ natanko 21 elementov reda 2 in natanko 8 elementov reda 15.
--- namig
Diedrska grupa $D_n$ z lihim $n$ ima natanko $n$ elementov reda 2.
--- resitev
Vzemimo $G_1=\mathbb Z_5$ in $G_2=D_{21}$. Uporabimo [[izrek 2.4]].

**Red 2.** Elementi grupe $\mathbb Z_5$ so reda 1 ali 5, zato mora biti prva komponenta 0. Druga je reda 2. Ker je 21 liho število, so to natanko zrcaljenja, teh je 21.

**Red 15.** Potrebujemo $v(|a|,|b|)=15$. Ker je $|a|\in\{1,5\}$ in ima $D_{21}$ elemente redov $1,2,3,7,21$, je edina možnost $|a|=5$, $|b|=3$. Takih parov je $\varphi(5)\cdot\varphi(3)=4\cdot2=8$.

Grupa $\mathbb Z_5\times D_{21}$ ustreza pogojema.
=== d2 | Podgrupe direktnega produkta
Naj bosta $G_1,G_2$ grupi.

(a) Dokaži: če je $H_1\le G_1$ in $H_2\le G_2$, je $H_1\times H_2\le G_1\times G_2$.

(b) Ali so vse podgrupe direktnega produkta take oblike?

(c) Naj bosta $H_1,H_2$ edinki. Je $H_1\times H_2$ nujno edinka?

(d) Ali je vsaka edinka grupe $G_1\times G_2$ oblike $H_1\times H_2$, kjer sta $H_1,H_2$ edinki?
--- namig
Pri (b) in (d) poglej diagonalo v $\mathbb Z_2\times\mathbb Z_2$.
--- resitev
(a) Množica vsebuje $(e,e)$. Za $(a,b),(c,d)\in H_1\times H_2$ je $(a,b)(c,d)^{-1}=(ac^{-1},bd^{-1})\in H_1\times H_2$, saj sta $H_1$ in $H_2$ podgrupi. Po [[trditvi 1.2]] je $H_1\times H_2$ podgrupa.

(b) Ne. V $\mathbb Z_2\times\mathbb Z_2$ je $K=\{(0,0),(1,1)\}$ podgrupa. Če bi bila $K=H_1\times H_2$, bi iz $(1,1),(0,0)\in K$ sledilo $1,0\in H_1$ in $1,0\in H_2$, torej tudi $(1,0)\in K$, kar ni res.

(c) Da. Za $(g_1,g_2)\in G_1\times G_2$ in $(h_1,h_2)\in H_1\times H_2$ je
$$(g_1,g_2)(h_1,h_2)(g_1,g_2)^{-1}=(g_1h_1g_1^{-1},g_2h_2g_2^{-1})\in H_1\times H_2.$$

(d) Ne. Podgrupa $K$ iz (b) je edinka, ker je $\mathbb Z_2\times\mathbb Z_2$ komutativna, ni pa zahtevane oblike.
=== d3 | Edinki s trivialnim presekom
Naj bosta $H,K$ edinki grupe $G$ in $H\cap K=\{1\}$.

(a) Dokaži, da je $HK=\{hk:h\in H,k\in K\}$ podgrupa.

(b) Pokaži: če je $h_1k_1=h_2k_2$, je $h_1=h_2$ in $k_1=k_2$.

(c) Dokaži, da je $\varphi:HK\to H\times K$, $\varphi(hk)=(h,k)$, izomorfizem.
--- namig
Za (c) najprej pokaži, da elementi iz $H$ in $K$ komutirajo: poglej $hkh^{-1}k^{-1}$.
--- resitev
(a) Množica ni prazna, saj je $1\in HK$. Ker je $H$ edinka, je
$$(h_1k_1)(h_2k_2)=h_1(k_1h_2k_1^{-1})\,k_1k_2\in HK,\qquad(hk)^{-1}=k^{-1}h^{-1}=(k^{-1}h^{-1}k)k^{-1}\in HK.$$
Po [[trditvi 1.2]] je $HK\le G$.

(b) Iz $h_1k_1=h_2k_2$ sledi $h_2^{-1}h_1=k_2k_1^{-1}$. Leva stran je v $H$, desna v $K$, zato sta obe v $H\cap K=\{1\}$. Torej je $h_1=h_2$ in $k_1=k_2$.

(c) Po (b) je $\varphi$ dobro definirana in injektivna. Surjektivna je očitno: $(h,k)=\varphi(hk)$.

Element $hkh^{-1}k^{-1}$ je enak $(hkh^{-1})k^{-1}\in K$, ker je $K$ edinka, in $h(kh^{-1}k^{-1})\in H$, ker je $H$ edinka. Zato je $hkh^{-1}k^{-1}=1$, torej $hk=kh$. Sledi
$$\varphi(h_1k_1\cdot h_2k_2)=\varphi(h_1h_2\cdot k_1k_2)=(h_1h_2,k_1k_2)=\varphi(h_1k_1)\,\varphi(h_2k_2).$$
Preslikava $\varphi$ je bijektiven homomorfizem, torej izomorfizem.
`);

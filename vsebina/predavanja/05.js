Vsebina.predavanje(5, 'Grupe majhnih redov', 'Vse grupe do reda 15 in najmanjša nekomutativna enostavna grupa.', String.raw`
Klasifikacija komutativnih grup, Cauchyev izrek in izreki Sylowa skupaj zadoščajo, da poiščemo vse grupe do reda 15.

## 5.1 Grupe reda največ 15

::trditev 5.1
Za vsako praštevilo $p$ je do izomorfizma ena sama grupa reda $p$, namreč $\mathbb Z_p$.
::

::dokaz
Red elementa $g\ne e$ po [[izreku 1.3]] deli $p$, zato je enak $p$ in $g$ generira grupo.
::

**Center** grupe je $Z(G)=\{z\in G: zg=gz\text{ za vse }g\in G\}$. Vedno je edinka.

::izrek 5.2
Grupa reda $p^n$, kjer je $p$ praštevilo in $n\ge1$, ima netrivialen center.
::

::dokaz
Naj $G$ deluje na sebi s konjugiranjem $g\bullet x=gxg^{-1}$. Fiksne točke so natanko elementi centra. Po [[trditvi 4.1]] je $|Z(G)|\equiv|G|\equiv0\pmod p$. Ker je $e\in Z(G)$, je $|Z(G)|\ge p$.
::

::trditev 5.3
Končna grupa $G$ je komutativna natanko tedaj, ko je kvocientna grupa $G/Z(G)$ ciklična.
::

::dokaz
Če je $G$ komutativna, je $G/Z(G)$ trivialna. Obratno naj bo $G/Z(G)=\langle aZ(G)\rangle$. Poljubna elementa imata obliko $g_1=a^iz_1$ in $g_2=a^jz_2$, kjer sta $z_1,z_2\in Z(G)$. Tedaj je $g_1g_2=a^{i+j}z_1z_2=g_2g_1$.
::

::posledica 5.4
Vsaka grupa reda $p^2$ je komutativna, torej izomorfna $\mathbb Z_{p^2}$ ali $\mathbb Z_p\times\mathbb Z_p$.
::

::dokaz
Po [[izreku 5.2]] je $|Z(G)|$ enak $p$ ali $p^2$. Če bi bil $p$, bi bila $G/Z(G)$ reda $p$, torej ciklična, in po [[trditvi 5.3]] bi bila $G$ komutativna, torej $Z(G)=G$, kar je protislovje. Ostane $Z(G)=G$. Uporabimo še [[izrek 2.6]].
::

::trditev 5.5
Naj bo $p$ liho praštevilo. Do izomorfizma sta natanko dve grupi reda $2p$: $\mathbb Z_{2p}$ in $D_p$.
::

::dokaz
Po [[izreku 4.2]] obstajata $a$ reda $p$ in $b$ reda 2. Podgrupa $\langle a\rangle$ je indeksa 2, torej edinka, zato je $bab^{-1}=a^k$. Iz $b^2=e$ sledi $a=b^2ab^{-2}=a^{k^2}$, torej $p\mid(k-1)(k+1)$ in $k\equiv\pm1$.

Pri $k=1$ elementa komutirata, $ab$ je reda $2p$ in $G\cong\mathbb Z_{2p}$. Pri $k=-1$ velja $bab=a^{-1}$ in $G\cong D_p$.
::

::domace
Zadnji dokaz je vzorec za skoraj vse klasifikacije: najdi dva elementa, ki generirata grupo, in ugotovi, **kako gre eden mimo drugega**. Če gre $b$ mimo $a$ brez posledic ($ba=ab$), dobiš ciklično grupo. Če ga obrne ($ba=a^{-1}b$), dobiš diedrsko.

Primer: grupi reda 6 sta $\mathbb Z_6$ in $D_3\cong S_3$, grupi reda 14 pa $\mathbb Z_{14}$ in $D_7$.
::

::trditev 5.6
Do izomorfizma je natanko 5 grup reda 8: $\mathbb Z_8$, $\mathbb Z_4\times\mathbb Z_2$, $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_2$, $D_4$ in $Q_8$.
::

::dokaz
Komutativne da [[izrek 2.6]]. Naj bo $G$ nekomutativna. Elementa reda 8 nima. Če bi bili vsi $g\neq e$ reda 2, bi iz $(ab)^2=e$ sledilo $ab=ba$. Zato obstaja $a$ reda 4. Podgrupa $\langle a\rangle$ je indeksa 2, torej edinka. Za $b\notin\langle a\rangle$ velja $bab^{-1}\ne a$, sicer bi bila $G$ komutativna, zato je $bab^{-1}=a^{-1}$.

Če je kateri tak $b$ reda 2, je $G\cong D_4$. Sicer je vsak tak $b$ reda 4, $a^2$ je edini element reda 2, torej $b^2=a^2$ in $G\cong Q_8$.
::

Tu je $Q_8=\langle a,b\mid a^4=e,\ a^2=b^2,\ bab^{-1}=a^{-1}\rangle$ **kvaternionska grupa**. Njeno zaporedje redov je $1,1,0,6$, zaporedje grupe $D_4$ pa $1,5,0,2$.

::trditev 5.7
Naj bosta $H$ in $K$ končni podgrupi grupe $G$ in $HK=\{hk:h\in H,k\in K\}$. Tedaj je
$$|HK|=\frac{|H|\,|K|}{|H\cap K|}.$$
::

::dokaz
Preslikava $\varphi:H\times K\to HK$, $\varphi((h,k))=hk$, je surjektivna. Velja $hk=h'k'$ natanko tedaj, ko je $h'^{-1}h=k'k^{-1}=g\in H\cap K$, torej ko je $h'=hg^{-1}$ in $k'=gk$. Vsak element množice $HK$ ima zato natanko $|H\cap K|$ praslik.
::

::domace
Parov $(h,k)$ je $|H|\cdot|K|$, vendar nekateri dajo isti produkt. Vsak produkt se ponovi natanko $|H\cap K|$-krat, zato s tem delimo.

Primer v $S_4$: $H=\langle(1\,2\,3\,4)\rangle$ in $K=\langle(1\,3)(2\,4),(1\,3)\rangle$ imata po 4 elemente in presek $\{\mathrm{id},(1\,3)(2\,4)\}$. Zato je $|HK|=4\cdot4/2=8$. **Pozor:** $HK$ v splošnem ni podgrupa.
::

::zgled | Grupa $T$ reda 12.
Naj bosta $a=(1\,2\,3)$ in $b=(2\,3)(4\,5\,6\,7)$ v $S_7$. Reda sta 3 in 4, preseka $\langle a\rangle\cap\langle b\rangle$ je trivialen, in velja $bab^{-1}=a^{-1}$. Grupa $T=\langle a,b\rangle=\langle a\rangle\langle b\rangle$ ima po [[trditvi 5.7]] 12 elementov in zaporedje redov $1,1,2,6,0,2$.

Primerjajmo: $D_6$ ima $1,7,2,0,0,2$, $A_4$ pa $1,3,8$. Grupa $T$ je torej nova.
::

::trditev 5.8
Do izomorfizma je natanko 5 grup reda 12: $\mathbb Z_{12}$, $\mathbb Z_2\times\mathbb Z_6$, $D_6$, $A_4$ in $T$.
::

::dokaz | Dokaz (glavni koraki)
Naj bo $G$ nekomutativna reda 12, $H=\langle a\rangle$ 3-Sylowka in $K$ 2-Sylowka. Presek je trivialen, zato je $G=HK$ po [[trditvi 5.7]].

**$K\cong\mathbb Z_2\times\mathbb Z_2$ in $H\trianglelefteq G$.** Neki $b\in K$ ne komutira z $a$, zato $bab=a^{-1}$. Izberemo lahko $c\in K$, $c\neq e$, ki z $a$ komutira. Element $ac$ je reda 6, $b(ac)b=(ac)^{-1}$ in $G\cong D_6$.

**$K\cong\mathbb Z_2\times\mathbb Z_2$ in $H$ ni edinka.** Tedaj je edinka $K$ (zgled v razdelku 4.2). Element $a$ s konjugiranjem ciklično premeša tri elemente reda 2, kar grupo natanko določi: $G\cong A_4$.

**$K=\langle b\rangle\cong\mathbb Z_4$.** Če bi bila $K$ edinka, bi moral $a$ fiksirati oba elementa reda 4, saj 3 ne deli 2, in $G$ bi bila komutativna. Zato je edinka $H$ in $bab^{-1}=a^{-1}$, torej $G\cong T$.
::

::izrek 5.9
Do reda 15 je do izomorfizma natanko 28 grup, 20 komutativnih in 8 nekomutativnih.
::

| Red | Komutativne | Nekomutativne |
|---|---|---|
| 1, 2, 3, 5, 7, 11, 13 | $\mathbb Z_n$ | – |
| 4 | $\mathbb Z_4,\ \mathbb Z_2\times\mathbb Z_2$ | – |
| 6 | $\mathbb Z_6$ | $S_3\cong D_3$ |
| 8 | $\mathbb Z_8,\ \mathbb Z_4\times\mathbb Z_2,\ \mathbb Z_2\times\mathbb Z_2\times\mathbb Z_2$ | $D_4,\ Q_8$ |
| 9 | $\mathbb Z_9,\ \mathbb Z_3\times\mathbb Z_3$ | – |
| 10 | $\mathbb Z_{10}$ | $D_5$ |
| 12 | $\mathbb Z_{12},\ \mathbb Z_2\times\mathbb Z_6$ | $D_6,\ A_4,\ T$ |
| 14 | $\mathbb Z_{14}$ | $D_7$ |
| 15 | $\mathbb Z_{15}$ | – |

::zgled | Edina grupa reda 255 je $\mathbb Z_{255}$.
$255=3\cdot5\cdot17$. Naj bodo $a,b,c$ elementi redov 3, 5, 17. Ker $n_{17}\mid15$ in $n_{17}\equiv1\pmod{17}$, je $n_{17}=1$ in $\langle c\rangle\trianglelefteq G$. Zato sta $\langle a\rangle\langle c\rangle$ in $\langle b\rangle\langle c\rangle$ podgrupi redov 51 in 85. Obe sta ciklični (enak račun kot pri redu 15), zato $c$ komutira z $a$ in z $b$.

Po [[trditvi 5.7]] $a,b,c$ generirajo $G$, zato je $c\in Z(G)$ in $|G/Z(G)|$ deli 15. Vsaka grupa reda 1, 3, 5 ali 15 je ciklična, zato je $G$ po [[trditvi 5.3]] komutativna in po [[izreku 2.6]] izomorfna $\mathbb Z_{255}$.
::

## 5.2 Majhne enostavne grupe

::def | enostavna grupa
Netrivialna grupa je **enostavna**, če nima nobene prave netrivialne edinke.
::

::domace
Enostavne grupe so praštevila teorije grup. Če ima grupa edinko $N$, jo lahko razstaviš na manjša kosa $N$ in $G/N$. Enostavne grupe se ne da razstaviti.

Vendar kosa grupe ne določita. Iz $N\cong\mathbb Z_4$ in $G/N\cong\mathbb Z_2$ lahko dobiš $\mathbb Z_8$, $\mathbb Z_4\times\mathbb Z_2$, $D_4$ ali $Q_8$.
::

::trditev 5.10
Končne komutativne enostavne grupe so natanko grupe $\mathbb Z_p$, kjer je $p$ praštevilo.
::

::dokaz
Grupa reda $p$ po [[izreku 1.3]] nima pravih netrivialnih podgrup. Če $n>1$ ni praštevilo, izberemo praštevilo $p\mid n$, $p<n$. Po [[izreku 4.2]] obstaja podgrupa reda $p$, ta pa je v komutativni grupi edinka.
::

::postopek | Dokaz, da grupa danega reda ni enostavna.
1. Izračunaj možne $n_p$. Če je kateri nujno 1, si končal.
2. Sicer predpostavi, da so vsi $n_p>1$, in **štej elemente** praštevilskih redov. Če jih je preveč, je to protislovje.
3. Če štetje ne pomaga, vzemi dve Sylowki $H,K$ in s [[trditvijo 5.7]] oceni presek. Pogosto je edinka prav $H\cap K$ ali njen normalizator.
::

::zgled | Red 30, štetje elementov.
Velja $n_3\in\{1,10\}$ in $n_5\in\{1,6\}$. Če bi bilo $n_3=10$ in $n_5=6$, bi imeli $10\cdot2=20$ elementov reda 3 in $6\cdot4=24$ elementov reda 5, skupaj 44. To je več kot 30. Zato je ena od Sylowk edina in je po [[izreku 4.7]] edinka.
::

::zgled | Red 24, presek Sylowk.
Velja $n_2\in\{1,3\}$. Naj bo $n_2=3$ in $H\ne K$ dve 2-Sylowki. Iz $\dfrac{8\cdot8}{|H\cap K|}\le24$ sledi $|H\cap K|=4$. Presek je indeksa 2 v $H$ in v $K$, zato je edinka v obeh. Po [[trditvi 4.4]] normalizator $N_G(H\cap K)$ vsebuje $H$ in $K$. Njegov red je deljiv z 8, večji od 8 in deli 24, torej je enak 24. Zato je $H\cap K\trianglelefteq G$.
::

::zgled | Red 36.
Naj bo $n_3=4$ in $H\neq K$ dve 3-Sylowki reda 9. Iz $\dfrac{9\cdot9}{|H\cap K|}\le36$ sledi $|H\cap K|=3$. Grupi reda 9 sta po [[posledici 5.4]] komutativni, zato je presek edinka v obeh. Normalizator preseka ima red 18 ali 36. V prvem primeru je edinka normalizator (indeks 2), v drugem pa $H\cap K$.
::

::izrek 5.11
Alternirajoča grupa $A_n$ je enostavna za vsak $n\ge5$.
::

::dokaz | Ideja dokaza
1. Vsi 3-cikli so sodi in skupaj generirajo $A_n$: $(i\,j)(i\,k)=(i\,k\,j)$ in $(i\,j)(k\,l)=(i\,k\,j)(i\,k\,l)$.
2. Edinka, ki vsebuje en 3-cikel, vsebuje vse in je zato cela $A_n$.
3. Vsaka netrivialna edinka vsebuje kak 3-cikel. To preverimo glede na zgradbo ciklov poljubnega elementa $\neq\mathrm{id}$ v edinki.
::

::izrek 5.12
Najmanjša enostavna grupa, ki ni praštevilskega reda, je $A_5$. Njen red je 60.
::

::preveri
Zakaj $A_4$ ni enostavna?
---
Podgrupa $\{\mathrm{id},(1\,2)(3\,4),(1\,3)(2\,4),(1\,4)(2\,3)\}$ je njena edinka. To je edina 2-Sylowka grupe $A_4$, zato je po [[izreku 4.7]] edinka.
::
`);

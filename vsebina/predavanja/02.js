Vsebina.predavanje(2, 'Direktni produkt in klasifikacija končnih komutativnih grup', 'Kako iz znanih grup sestavimo nove in kako najdemo vse končne komutativne grupe.', String.raw`
Osnovne družine grup pokrijejo le majhen del vseh grup. Nove grupe dobimo s konstrukcijami. Prva in najpreprostejša je direktni produkt.

## 2.1 Direktni produkt grup

::trditev 2.1
Naj bosta $G_1$ in $G_2$ grupi. Množica $G_1\times G_2$ je za operacijo po komponentah
$$(a,b)\cdot(c,d)=(ac,bd)$$
grupa.
::

::dokaz
Zaprtost in asociativnost se preneseta s komponent. Nevtralni element je $(e_1,e_2)$, inverz elementa $(a,b)$ pa $(a^{-1},b^{-1})$.
::

::def | direktni produkt
Grupo $G_1\times G_2$ z zgornjo operacijo imenujemo **direktni produkt** grup $G_1$ in $G_2$. Enako definiramo produkt $G_1\times G_2\times\cdots\times G_n$ več grup.
::

::domace
Direktni produkt sta dva stroja, ki delata vsak zase. Prvi gumb premika samo prvo komponento, drugi samo drugo.

Primer v $S_3\times\mathbb Z_4$: $\bigl((1\,2),3\bigr)\cdot\bigl((1\,3),2\bigr)=\bigl((1\,3\,2),1\bigr)$. Na prvi komponenti komponiramo permutaciji, na drugi seštejemo po modulu 4.
::

::trditev 2.2
Za poljubni grupi velja $G_1\times G_2\cong G_2\times G_1$.
::

::dokaz
Izomorfizem je $\varphi((a,b))=(b,a)$.
::

::trditev 2.3
Direktni produkt $G_1\times\cdots\times G_n$ je komutativen natanko tedaj, ko so komutativni vsi faktorji.
::

::dokaz
Če so vsi faktorji komutativni, komutirajo elementi na vsaki komponenti in zato tudi v produktu. Če $a$ in $b$ iz $G_1$ ne komutirata, ne komutirata niti $(a,e,\dots,e)$ in $(b,e,\dots,e)$. Po [[trditvi 2.2]] vrstni red faktorjev ni pomemben, zato je dokaz za druge faktorje enak.
::

::zgled
Grupa $\mathbb Z_2\times\mathbb Z_2=\{(0,0),(0,1),(1,0),(1,1)\}$ ima štiri elemente. Vsi razen nevtralnega so reda 2, zato ni izomorfna grupi $\mathbb Z_4$, ki ima element reda 4.
::

::zgled
Oglejmo si $D_5\times\mathbb Z_2$, kjer je $D_5=\langle\rho,\tau\rangle$, $|\rho|=5$, $|\tau|=2$. Naj bo $r=(\rho,1)$ in $t=(\tau,0)$. Tedaj je $r$ reda 10, $t$ reda 2 in
$$trt=(\tau\rho\tau,1)=(\rho^{-1},1)=r^{-1}.$$
Zato je $D_5\times\mathbb Z_2\cong D_{10}$. Enako deluje za vsak lih $n$: $D_n\times\mathbb Z_2\cong D_{2n}$. Za sode $n$ ne velja.
::

::izrek 2.4 | red elementa v produktu
Naj bosta $a\in G_1$ in $b\in G_2$ elementa končnega reda. Tedaj je red elementa $(a,b)$ v $G_1\times G_2$ enak
$$|(a,b)|=v(|a|,|b|),$$
kjer $v$ označuje najmanjši skupni večkratnik.
::

::dokaz
Iščemo najmanjši $k\ge1$, za katerega je $a^k=e$ in $b^k=e$. Prvo velja natanko tedaj, ko $|a|$ deli $k$, drugo natanko tedaj, ko $|b|$ deli $k$. Število $k$ mora torej biti skupni večkratnik, najmanjše tako število pa je $v(|a|,|b|)$.
::

::domace
Predstavljaj si dve utripajoči luči: prva utripne vsake 4 sekunde, druga vsakih 6. Skupaj utripneta vsakih $v(4,6)=12$ sekund, ne vsakih 24.

Primer: element $(1,1)\in\mathbb Z_4\times\mathbb Z_6$ ima red 12, čeprav ima grupa 24 elementov.
::

::postopek | Štetje elementov danega reda v produktu.
1. Zapiši zaporedji redov obeh faktorjev.
2. Poišči vse pare redov $(i,j)$, za katere je $v(i,j)$ iskani red.
3. Za vsak par zmnoži števili elementov in produkte seštej.
::

::zgled
Koliko elementov reda 2 ima $S_3\times\mathbb Z_4$? Zaporedji sta $1,3,2$ in $1,1,0,2$. Red 2 dajo pari $(1,2)$, $(2,1)$ in $(2,2)$:
$$1\cdot1+3\cdot1+3\cdot1=7.$$
Grupa $D_{12}$ je prav tako reda 24, elementov reda 2 pa ima 13. Zato $S_3\times\mathbb Z_4\not\cong D_{12}$. Ker je $\bigl((1\,2\,3),1\bigr)$ reda 12, tudi $S_3\times\mathbb Z_4\not\cong S_4$.
::

@@redi

## 2.2 Klasifikacija končnih komutativnih grup

::posledica 2.5
Grupa $\mathbb Z_m\times\mathbb Z_n$ je ciklična natanko tedaj, ko sta $m$ in $n$ tuji, to je $D(m,n)=1$. Tedaj je $\mathbb Z_m\times\mathbb Z_n\cong\mathbb Z_{mn}$.
::

::dokaz
Po [[izreku 2.4]] je red elementa $(1,1)$ enak $v(m,n)=\frac{mn}{D(m,n)}$. Če je $D(m,n)=1$, je $(1,1)$ generator. Če je $D(m,n)>1$, red vsakega elementa deli $v(m,n)<mn$, zato elementa reda $mn$ ni.
::

::zgled
Velja $\mathbb Z_{30}\cong\mathbb Z_2\times\mathbb Z_{15}\cong\mathbb Z_5\times\mathbb Z_6\cong\mathbb Z_2\times\mathbb Z_3\times\mathbb Z_5$. Grupe $\mathbb Z_{36}$, $\mathbb Z_2\times\mathbb Z_{18}$, $\mathbb Z_3\times\mathbb Z_{12}$ in $\mathbb Z_6\times\mathbb Z_6$ pa so paroma neizomorfne, saj so njihovi največji redi elementov po vrsti 36, 18, 12 in 6.
::

::izrek 2.6 | klasifikacija končnih komutativnih grup
Vsaka končna komutativna grupa $G$ reda $n$ je izomorfna direktnemu produktu cikličnih grup. Natančneje: obstajajo praštevila $p_1,\dots,p_k$, ne nujno različna, in naravna števila $i_1,\dots,i_k$, da je $n=p_1^{i_1}\cdots p_k^{i_k}$ in
$$G\cong\mathbb Z_{p_1^{i_1}}\times\mathbb Z_{p_2^{i_2}}\times\cdots\times\mathbb Z_{p_k^{i_k}}.$$
::

Dokaz je dolg in ga tudi skripta izpusti.

::domace
Vsako končno komutativno grupo lahko sestaviš iz kock $\mathbb Z_{p^i}$. Vprašanje je samo, kako razdeliš potence praštevil po kockah.

Primer: $8=2^3$. Eksponent 3 lahko razdelimo kot $3$, $2+1$ ali $1+1+1$, zato so komutativne grupe reda 8 natanko $\mathbb Z_8$, $\mathbb Z_4\times\mathbb Z_2$ in $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_2$.
::

::postopek | Vse komutativne grupe reda $n$.
1. Razcepi $n=p_1^{e_1}\cdots p_s^{e_s}$ z različnimi praštevili.
2. Za vsak eksponent $e_j$ zapiši vse razčlenitve na vsoto naravnih števil.
3. Vsaka izbira po ene razčlenitve za vsako praštevilo da eno grupo. Tuje faktorje lahko po [[posledici 2.5]] združiš.
4. Neizomorfnost potrdi z redi elementov po [[izreku 2.4]].
::

::zgled
Komutativne grupe reda $72=2^3\cdot3^2$. Eksponent 3 ima tri razčlenitve, eksponent 2 pa dve, zato je grup $3\cdot2=6$:

| Razcep | Krajši zapis | Največji red |
|---|---|---|
| $\mathbb Z_8\times\mathbb Z_9$ | $\mathbb Z_{72}$ | 72 |
| $\mathbb Z_2\times\mathbb Z_4\times\mathbb Z_9$ | $\mathbb Z_2\times\mathbb Z_{36}$ | 36 |
| $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_9$ | $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_{18}$ | 18 |
| $\mathbb Z_8\times\mathbb Z_3\times\mathbb Z_3$ | $\mathbb Z_3\times\mathbb Z_{24}$ | 24 |
| $\mathbb Z_2\times\mathbb Z_4\times\mathbb Z_3\times\mathbb Z_3$ | $\mathbb Z_6\times\mathbb Z_{12}$ | 12 |
| $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_3\times\mathbb Z_3$ | $\mathbb Z_2\times\mathbb Z_6\times\mathbb Z_6$ | 6 |

Največji redi so različni, zato so grupe paroma neizomorfne.
::

@@komutativne

::izrek 2.7
Naj bo $G$ končna **komutativna** grupa reda $n$ in $m$ delitelj števila $n$. Tedaj ima $G$ podgrupo reda $m$.
::

::dokaz
Po [[izreku 2.6]] je $G\cong\mathbb Z_{p_1^{i_1}}\times\cdots\times\mathbb Z_{p_k^{i_k}}$. Ker $m$ deli $n$, lahko zapišemo $m=p_1^{j_1}\cdots p_k^{j_k}$ za neke $0\le j_s\le i_s$. Ciklična grupa $\mathbb Z_{p_s^{i_s}}$ ima podgrupo $N_s$ reda $p_s^{j_s}$. Tedaj je $N_1\times\cdots\times N_k$ podgrupa reda $m$.
::

::zgled | V nekomutativnih grupah to ne velja.
Pokažimo, da $A_4$ nima podgrupe reda 6. Taka podgrupa $H$ bi bila izomorfna $\mathbb Z_6$ ali $S_3$. V $A_4$ ni elementa reda 6, zato ostane $S_3$. Ta ima tri elemente reda 2, zato bi $H$ vsebovala vse tri elemente reda 2 iz $A_4$:
$$(1\,2)(3\,4),\quad(1\,3)(2\,4),\quad(1\,4)(2\,3).$$
Ti skupaj z identiteto tvorijo podgrupo reda 4. Po [[izreku 1.3]] bi 4 delilo 6, kar ni res.
::

::preveri
Koliko je neizomorfnih komutativnih grup reda $16$?
---
$16=2^4$. Razčlenitve števila 4 so $4$, $3+1$, $2+2$, $2+1+1$, $1+1+1+1$. Grup je torej 5: $\mathbb Z_{16}$, $\mathbb Z_8\times\mathbb Z_2$, $\mathbb Z_4\times\mathbb Z_4$, $\mathbb Z_4\times\mathbb Z_2\times\mathbb Z_2$ in $\mathbb Z_2^4$.
::
`);

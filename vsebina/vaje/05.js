Vsebina.vaja(5, 'Orbita in stabilizator, prvi stik s Sylowom', [3, 4], String.raw`
=== 1 | $G\times G$ deluje na $G$
Naj bo $G$ grupa in $(a,b)\circ c=acb^{-1}$ za $(a,b)\in G\times G$, $c\in G$.

(a) Dokaži, da je to delovanje grupe $G\times G$ na $G$.

(b) Zapiši stabilizator elementa $x\in G$, če je $G$ komutativna.

(c) Za $G=\mathbb Z_3$ zapiši vse orbite in stabilizatorje.
--- namig
$(b_1b_2)^{-1}=b_2^{-1}b_1^{-1}$.
--- resitev
(a) Element $acb^{-1}$ je v $G$. Pogoj (i): $(e,e)\circ c=ece^{-1}=c$. Pogoj (ii):
$$(a_1,b_1)\circ\bigl((a_2,b_2)\circ c\bigr)=a_1a_2\,c\,b_2^{-1}b_1^{-1}=(a_1a_2)\,c\,(b_1b_2)^{-1}=\bigl((a_1,b_1)(a_2,b_2)\bigr)\circ c.$$

(b) $(a,b)\circ x=x$ pomeni $axb^{-1}=x$. V komutativni grupi je to $ab^{-1}x=x$, torej $a=b$. Stabilizator vsakega elementa je
$$\{(a,a):a\in G\}.$$

(c) V aditivnem zapisu je $(a,b)\circ c=a+c-b$. Iz $0$ pridemo z $(c,0)$ v poljuben $c$, zato je orbita ena sama, $\mathbb Z_3$. Stabilizator vsakega elementa je po (b) $\{(0,0),(1,1),(2,2)\}$. Preizkus z [[izrekom 3.5]]: $9=3\cdot3$.
=== 2 | $S_3$ premeša stolpce matrike
Naj bo $X=(\mathbb Z_2)^{3\times3}$. Grupa $S_3$ deluje na $X$. Velja
$$(1\,2)\bullet\begin{bmatrix}a&b&c\\d&e&f\\g&h&i\end{bmatrix}=\begin{bmatrix}b&a&c\\e&d&f\\h&g&i\end{bmatrix},\qquad(1\,2\,3)\bullet\begin{bmatrix}a&b&c\\d&e&f\\g&h&i\end{bmatrix}=\begin{bmatrix}c&a&b\\f&d&e\\i&g&h\end{bmatrix}.$$

(a) Določi delovanje elementa $(2\,3)$.

(b) Poišči orbito in stabilizator matrike $M=\begin{bmatrix}0&1&0\\1&0&1\\1&0&1\end{bmatrix}$.

(c) Poišči vse fiksne točke.
--- namig
Zapiši $(2\,3)$ kot produkt elementov $(1\,2)$ in $(1\,2\,3)$. Delovanje premika cele stolpce.
--- resitev
(a) Velja $(1\,2)(1\,2\,3)=(2\,3)$ (najprej deluje desni faktor). Po pogoju (ii) je
$$(2\,3)\bullet\begin{bmatrix}a&b&c\\d&e&f\\g&h&i\end{bmatrix}=(1\,2)\bullet\begin{bmatrix}c&a&b\\f&d&e\\i&g&h\end{bmatrix}=\begin{bmatrix}a&c&b\\d&f&e\\g&i&h\end{bmatrix}.$$
Element $(2\,3)$ zamenja drugi in tretji stolpec.

(b) Delovanje premeša stolpce. V $M$ sta prvi in tretji stolpec enaka $u=(0,1,1)^T$, drugi pa je $v=(1,0,0)^T$. Orbita je določena z mestom stolpca $v$ in ima 3 elemente:
$$\begin{bmatrix}1&0&0\\0&1&1\\0&1&1\end{bmatrix},\quad\begin{bmatrix}0&1&0\\1&0&1\\1&0&1\end{bmatrix},\quad\begin{bmatrix}0&0&1\\1&1&0\\1&1&0\end{bmatrix}.$$
Po [[izreku 3.5]] ima stabilizator $\frac63=2$ elementa. Matriko ohrani zamenjava enakih stolpcev, zato je stabilizator $\{\mathrm{id},(1\,3)\}$.

(c) Fiksne so matrike, v katerih so vsi trije stolpci enaki. Stolpec izberemo na $2^3$ načinov, zato je fiksnih točk 8:
$$\begin{bmatrix}a&a&a\\b&b&b\\c&c&c\end{bmatrix},\qquad a,b,c\in\mathbb Z_2.$$
=== 3 | $S_3\times\mathbb Z_2$ na parih
Grupa $G=S_3\times\mathbb Z_2$ deluje na $X=\{1,2,3\}\times\{1,2,3\}$ s predpisom $(\sigma,0)\bullet(a,b)=(\sigma(a),b)$ in $(\sigma,1)\bullet(a,b)=(\sigma(a),\tau(b))$, kjer je $\tau=(1\,2)$.

(a) Dokaži, da je to delovanje.

(b) Poišči orbito in stabilizator elementa $(1,2)$.

(c) Poišči orbito in stabilizator elementa $(2,3)$. Kateri znani grupi je stabilizator izomorfen? Na koliko orbit razpade $X$?
--- namig
Predpis zapiši enotno: $(\sigma,i)\bullet(a,b)=(\sigma(a),\tau^i(b))$.
--- resitev
(a) Predpis zapišemo kot $(\sigma,i)\bullet(a,b)=(\sigma(a),\tau^i(b))$. Ker je $\tau^2=\mathrm{id}$, je $\tau^i$ odvisen le od ostanka $i$ po modulu 2. Velja $(\mathrm{id},0)\bullet(a,b)=(a,b)$ in
$$\begin{aligned}(\sigma,i)\bullet\bigl((\rho,j)\bullet(a,b)\bigr)&=\bigl(\sigma(\rho(a)),\tau^{i}(\tau^{j}(b))\bigr)\\&=\bigl((\sigma\rho)(a),\tau^{i+j}(b)\bigr)\\&=(\sigma\rho,i+j)\bullet(a,b).\end{aligned}$$

(b) Prva komponenta doseže vse tri vrednosti, druga pa 2 in $\tau(2)=1$. Orbita je $\{1,2,3\}\times\{1,2\}$ in ima 6 elementov. Po [[izreku 3.5]] ima stabilizator $\frac{12}6=2$ elementa. Iz $\tau^i(2)=2$ sledi $i=0$, iz $\sigma(1)=1$ pa $\sigma\in\{\mathrm{id},(2\,3)\}$. Stabilizator je $\{(\mathrm{id},0),((2\,3),0)\}$.

(c) Ker je $\tau(3)=3$, je orbita $\{(1,3),(2,3),(3,3)\}$. Stabilizator ima $\frac{12}3=4$ elemente. Pogoj je le $\sigma(2)=2$:
$$\{(\mathrm{id},0),((1\,3),0),(\mathrm{id},1),((1\,3),1)\}.$$
Vsi elementi razen nevtralnega so reda 2, zato je stabilizator izomorfen $\mathbb Z_2\times\mathbb Z_2$.

Velikosti orbit iz (b) in (c) sta $6+3=9=|X|$, zato sta orbiti **dve**.
=== 4 | 2-Sylowke grupe $D_{14}$
Koliko je 2-Sylowk v $D_{14}$ in kateri grupi so izomorfne? Določi vsaj dve različni.
--- namig
$|D_{14}|=28=4\cdot7$. Katero vrtenje je reda 2?
--- resitev
$|D_{14}|=28=2^2\cdot7$, zato so 2-Sylowke reda 4. Po [[3. izreku Sylowa 4.8]] je $n_2\mid7$ in $n_2\equiv1\pmod2$, torej $n_2\in\{1,7\}$.

Element $r^7$ je reda 2 in komutira z vsemi elementi. Za vsak $i$ je zato
$$H_i=\{\mathrm{id},\ r^7,\ zr^i,\ zr^{i+7}\}$$
podgrupa reda 4, torej 2-Sylowka. Podgrupi $H_0=\{\mathrm{id},r^7,z,zr^7\}$ in $H_1=\{\mathrm{id},r^7,zr,zr^8\}$ sta različni, zato $n_2\ne1$ in $n_2=7$. To so natanko $H_0,\dots,H_6$.

Vsi elementi razen identitete so reda 2, zato je $H_i\cong\mathbb Z_2\times\mathbb Z_2$. Po [[2. izreku Sylowa 4.7]] so vse 2-Sylowke med seboj izomorfne.
=== 5 | Izreki Sylowa za grupe reda 24
Naj bo $G$ grupa reda 24.

(a) Za katera števila $d$ izreki Sylowa zagotovijo podgrupo reda $d$?

(b) Kaj povedo o $n_2$ in $n_3$?

(c) Utemelji, da za vsako možnost za $n_2$ iz (b) res obstaja grupa reda 24.

(d) Utemelji enako za $n_3$.
--- namig
Poglej $\mathbb Z_{24}$ in $S_4$. V $S_4$ preštej elemente, katerih red je potenca števila 2.
--- resitev
(a) $24=2^3\cdot3$. Po [[1. izreku Sylowa 4.6]] obstajajo podgrupe redov $2,4,8$ in $3$. (Trivialno obstajata še podgrupi redov 1 in 24.)

(b) Po [[3. izreku Sylowa 4.8]] je $n_2\mid3$, $n_2\equiv1\pmod2$, torej $n_2\in\{1,3\}$. Podobno $n_3\mid8$, $n_3\equiv1\pmod3$, torej $n_3\in\{1,4\}$ (delitelja 2 in 8 dasta ostanek 2).

(c) **$n_2=1$:** $\mathbb Z_{24}$ je komutativna, zato je 2-Sylowka edinka in po [[izreku 4.7]] edina.

**$n_2=3$:** $S_4$. Zaporedje redov je $1,9,8,6$, zato ima $S_4$ $1+9+6=16$ elementov, katerih red je potenca števila 2. Vsak tak element generira 2-podgrupo. Če bi bila 2-Sylowka ena sama, bi bila edinka $P$ reda 8 in kvocientna grupa $S_4/P$ bi imela red 3. Slika elementa reda $2^k$ ima v grupi reda 3 red 1, zato bi vseh 16 elementov ležalo v $P$. To ni mogoče, torej $n_2\neq1$ in $n_2=3$.

(d) **$n_3=1$:** $\mathbb Z_{24}$, enak razlog kot v (c).

**$n_3=4$:** $S_4$ ima 8 elementov reda 3. Vsaka 3-Sylowka je reda 3 in vsebuje 2 taka elementa, različne pa se sekajo trivialno. Zato je $n_3=\frac82=4$.
=== d1 | Rotacije kocke in diagonale
Naj bo $H$ grupa vseh rotacijskih simetrij kocke, ki deluje na štirih telesnih diagonalah $\{A,B,C,D\}$.

(a) Koliko orbit ima delovanje?

(b) Koliko elementov ima stabilizator diagonale $A$?

(c) Koliko elementov ima $H$?

(d) Kateri znani grupi je izomorfna $H$?
--- namig
Red grupe izračunaj iz delovanja na ogliščih. Za (d) opazuj zasuk za $180^\circ$ okoli osi skozi razpolovišči nasprotnih robov.
--- resitev
(a) Zasuk za $90^\circ$ okoli osi skozi središči nasprotnih ploskev ciklično premeša vse štiri diagonale. Orbita je **ena**.

(c) Grupa $H$ deluje tudi na 8 ogliščih, in sicer z eno orbito. Rotacija, ki fiksira oglišče, je zasuk okoli telesne diagonale skozenj za $0^\circ$, $120^\circ$ ali $240^\circ$. Po [[izreku 3.5]] je $|H|=8\cdot3=24$.

(b) Po istem izreku za delovanje na diagonalah je $|H_A|=\frac{24}4=6$.

(d) Oglejmo si homomorfizem $\phi:H\to S_4$ iz [[izreka 3.2]]. Izberimo dve diagonali. Skupaj imata natanko dva para sosednjih krajišč, torej rob $PQ$ in njemu nasprotni rob. Zasuk za $180^\circ$ okoli osi skozi razpolovišči teh robov zamenja $P$ in $Q$, zato zamenja izbrani diagonali. Preostali diagonali sta na os pravokotni, zato se vsaka preslika vase. Slika tega zasuka je transpozicija.

Tako dobimo vseh 6 transpozicij, te pa generirajo $S_4$. Torej je $\phi$ surjektiven. Ker je $|H|=24=|S_4|$, je bijektiven in $H\cong S_4$.
=== d2 | Simetrije petstrane bipiramide
Petstrano bipiramido dobimo iz dveh petstranih piramid s skupno osnovno ploskvijo, pravilnim petkotnikom $1,\dots,5$. Vrhova sta $6$ in $7$. Grupa simetrij $G$ deluje na množici oglišč.

(a) Koliko orbit ima delovanje?

(b) Koliko elementov ima stabilizator posameznega oglišča?

(c) Koliko elementov ima $G$?
--- namig
V oglišču 6 se stika pet robov, v oglišču 1 pa štirje.
--- resitev
Upoštevamo vse simetrije (vrtenja in zrcaljenja), tako kot pri petstrani prizmi v skripti.

(a) V ogliščih 6 in 7 se stika po 5 robov, v ogliščih $1,\dots,5$ po 4, zato se vrh ne more preslikati v oglišče petkotnika. Vrtenje $(1\,2\,3\,4\,5)$ poveže oglišča petkotnika, zrcaljenje $(6\,7)$ čez ravnino petkotnika pa vrhova. Orbiti sta **dve**: $\{1,2,3,4,5\}$ in $\{6,7\}$.

(c) Določimo $G_1$. Element, ki fiksira 1, preslika 2 v soseda oglišča 1 na petkotniku, torej v 2 ali 5. Možnosti sta res dve, saj je $(2\,5)(3\,4)\in G$. Element, ki fiksira 1 in 2, fiksira ves petkotnik, vrhova 6 in 7 pa lahko zamenja ali ne. Zato je $|G_1|=2\cdot2=4$ in po [[izreku 3.5]] $|G|=5\cdot4=20$.

(b) Stabilizator oglišča petkotnika ima **4** elemente, stabilizator vrha pa $\frac{20}2=10$ elementov.

Dodatek: $G\cong D_5\times\mathbb Z_2\cong D_{10}$. Če bi šteli samo vrtenja, bi dobili polovico, torej 10 simetrij.
=== d3 | Grupe reda $2p$
Naj bo $|G|=2p$, kjer je $p$ liho praštevilo. Dokaži, da je $G\cong\mathbb Z_{2p}$ ali $G\cong D_p$:

(a) pokaži, da ima $G$ element $r$ reda $p$ in element $z$ reda 2;

(b) določi število podgrup reda $p$ in vse elemente reda $p$;

(c) pokaži, da red elementa $zr$ ni $p$ niti 1;

(d) dokaži: če je $|zr|=2p$, je $G\cong\mathbb Z_{2p}$, če je $|zr|=2$, je $G\cong D_p$.
--- namig
Vsi elementi reda $p$ ležijo v isti podgrupi. Kaj bi to pomenilo za $z$?
--- resitev
(a) Praštevili 2 in $p$ delita $|G|$, zato elementa obstajata po [[Cauchyevem izreku 4.2]].

(b) Podgrupe reda $p$ so $p$-Sylowke. Po [[izreku 4.8]] $n_p\mid2$ in $n_p\equiv1\pmod p$. Ker je $p>2$, je $n_p=1$. Edina taka podgrupa je $\langle r\rangle$. Vsak element reda $p$ generira podgrupo reda $p$, zato so to natanko $r,r^2,\dots,r^{p-1}$.

(c) Če bi bil $|zr|=p$ ali $|zr|=1$, bi bilo po (b) $zr\in\langle r\rangle$, torej tudi $z=(zr)r^{-1}\in\langle r\rangle$. To ni mogoče, saj 2 ne deli $p$.

(d) Po [[izreku 1.3]] je $|zr|\in\{1,2,p,2p\}$, po (c) torej 2 ali $2p$.

Če je $|zr|=2p$, je $G=\langle zr\rangle$ ciklična in $G\cong\mathbb Z_{2p}$.

Če je $|zr|=2$, je $zrzr=e$, torej $zrz=r^{-1}$. Podgrupa $\langle r,z\rangle$ vsebuje $\langle r\rangle$ in $z\notin\langle r\rangle$, zato ima red $2p$ in je enaka $G$. Grupa je generirana z $r$ reda $p$ in $z$ reda 2 z zvezo $zrz=r^{-1}$, torej je $G\cong D_p$.
`);

Vsebina.vaja(4, 'Delovanja, orbite in stabilizatorji', [3], String.raw`
=== 1 | $S_3$ na trojicah iz $\mathbb Z_4$
Na $X=(\mathbb Z_4)^3$ je dan predpis $\sigma\bullet(x_1,x_2,x_3)=(x_{\sigma(1)},x_{\sigma(2)},x_{\sigma(3)})$ za $\sigma\in S_3$.

(a) Dokaži, da je s tem definirano delovanje grupe $S_3$ na $X$.

(b) Poišči orbite in stabilizatorje elementov $(0,1,2)$, $(2,1,1)$ in $(1,3,1)$.

(c) Poišči vse fiksne točke.
--- namig
Pri (a) natančno izračunaj $i$-to komponento izraza $\sigma\bullet(\tau\bullet x)$ in pazi na vrstni red kompozicije.
--- resitev
(a) Pogoj (i): $\mathrm{id}\bullet x=x$ očitno velja. Pogoj (ii): naj bo $y=\tau\bullet x$, torej $y_i=x_{\tau(i)}$. Tedaj je
$$\bigl(\sigma\bullet(\tau\bullet x)\bigr)_i=y_{\sigma(i)}=x_{\tau(\sigma(i))}.$$
Vsak $\sigma$ torej premeša mesta, zaporedno delovanje pa ustreza produktu, v katerem **najprej deluje $\sigma$, nato $\tau$**. Če produkt permutacij beremo z leve proti desni, je to $\sigma\tau$ in pogoj (ii) velja.

**Pozor.** Po dogovoru iz skripte beremo kompozitume z desne proti levi. Tedaj je $x_{\tau(\sigma(i))}=x_{(\tau\sigma)(i)}$, zato velja $\sigma\bullet(\tau\bullet x)=(\tau\sigma)\bullet x$ in dobesedni predpis z lista **ni** levo delovanje iz definicije. Protiprimer: $\sigma=(1\,2)$, $\tau=(2\,3)$, $x=(0,1,2)$. Dobimo $\sigma\bullet(\tau\bullet x)=(2,0,1)$, ker pa je $\sigma\tau=(1\,2\,3)$, je $(\sigma\tau)\bullet x=(1,2,0)$. Predpis popravimo v
$$\sigma\bullet(x_1,x_2,x_3)=(x_{\sigma^{-1}(1)},x_{\sigma^{-1}(2)},x_{\sigma^{-1}(3)}).$$
Tedaj je $\bigl(\sigma\bullet(\tau\bullet x)\bigr)_i=x_{\tau^{-1}(\sigma^{-1}(i))}=x_{(\sigma\tau)^{-1}(i)}$ in pogoj (ii) velja. Ker z $\sigma$ tudi $\sigma^{-1}$ preteče vso $S_3$, so **orbite, stabilizatorji in fiksne točke v obeh zapisih isti**, zato se odgovora (b) in (c) ne spremenita.

(b) Orbita vsebuje vse razporeditve istih treh vrednosti, stabilizator pa permutacije, ki zamenjujejo le mesta z enako vrednostjo.

- $(0,1,2)$: vse vrednosti so različne. Orbita ima 6 elementov: $(0,1,2),(0,2,1),(1,0,2),(1,2,0),(2,0,1),(2,1,0)$. Stabilizator je $\{\mathrm{id}\}$.
- $(2,1,1)$: orbita je $\{(2,1,1),(1,2,1),(1,1,2)\}$, stabilizator $\{\mathrm{id},(2\,3)\}$.
- $(1,3,1)$: orbita je $\{(3,1,1),(1,3,1),(1,1,3)\}$, stabilizator $\{\mathrm{id},(1\,3)\}$.

Povsod velja [[izrek 3.5]]: $6=6\cdot1=3\cdot2=3\cdot2$.

(c) Točka je fiksna natanko tedaj, ko so vse tri komponente enake: $(0,0,0),(1,1,1),(2,2,2),(3,3,3)$. Fiksne točke so 4.
=== 2 | $S_4$ na matrikah
Naj bo $X$ množica matrik $2\times2$ s koeficienti iz $\{1,2,3,4\}$ in
$$\sigma\bullet\begin{bmatrix}a&b\\c&d\end{bmatrix}=\begin{bmatrix}\sigma(a)&\sigma(b)\\\sigma(c)&\sigma(d)\end{bmatrix}.$$

(a) Dokaži, da je to delovanje grupe $S_4$ na $X$.

(b) Določi stabilizator matrike $\begin{bmatrix}1&2\\2&1\end{bmatrix}$. Koliko elementov ima njena orbita?

(c) Poišči orbito velikosti 4. Ali je takih orbit več?
--- namig
Permutacija fiksira matriko natanko tedaj, ko fiksira vsa števila, ki v njej nastopajo.
--- resitev
(a) Vrednosti $\sigma(a),\dots$ so v $\{1,2,3,4\}$, zato je rezultat v $X$. Velja $\mathrm{id}\bullet A=A$. Na vsakem mestu matrike je $(\sigma\tau)(a)=\sigma(\tau(a))$, zato je $(\sigma\tau)\bullet A=\sigma\bullet(\tau\bullet A)$.

(b) Permutacija fiksira matriko natanko tedaj, ko je $\sigma(1)=1$ in $\sigma(2)=2$. Stabilizator je $\{\mathrm{id},(3\,4)\}$. Po [[izreku 3.5]] ima orbita $\frac{24}2=12$ elementov.

(c) Naj v matriki nastopa $k$ različnih števil. Stabilizator sestavljajo permutacije preostalih $4-k$ števil, zato ima $(4-k)!$ elementov, orbita pa $\frac{24}{(4-k)!}$. Za $k=1,2,3,4$ dobimo $4,12,24,24$. Orbito velikosti 4 dobimo samo pri $k=1$:
$$\left\{\begin{bmatrix}a&a\\a&a\end{bmatrix}:a\in\{1,2,3,4\}\right\}.$$
To so vse matrike s $k=1$, zato je taka orbita ena sama.
=== 3 | Delovanje ciklične grupe $\langle g\rangle\leq S_{10}$
Naj bo $g=(1\,6\,9)(2\,10)(3\,4\,5\,7\,8)\in S_{10}$ in $G=\langle g\rangle$. Opiši orbite in stabilizatorje naravnega delovanja $h\bullet x=h(x)$ na $X=\{1,\dots,10\}$.
--- namig
Orbite so natanko cikli. Kdaj $g^k$ fiksira točko v ciklu dolžine $\ell$?
--- resitev
Red elementa $g$ je $v(3,2,5)=30$, zato je $|G|=30$. Orbita točke $x$ so vse točke $g^k(x)$, to je cikel, v katerem leži $x$. Potenca $g^k$ fiksira točko iz cikla dolžine $\ell$ natanko tedaj, ko $\ell\mid k$. Stabilizator je zato $\langle g^\ell\rangle$, njegov red po [[izreku 3.5]] pa $\frac{30}\ell$:

| orbita | stabilizator vsake njene točke | red stabilizatorja |
|---|---|---|
| $\{1,6,9\}$ | $\langle g^3\rangle$ | 10 |
| $\{2,10\}$ | $\langle g^2\rangle$ | 15 |
| $\{3,4,5,7,8\}$ | $\langle g^5\rangle$ | 6 |
=== 4 | $\mathbb Z_2\times\mathbb Z_2$ deluje na $D_4$
Naj bo $X=D_4=\langle r,z\mid r^4=z^2=1,\ rz=zr^{-1}\rangle$ in $G=\mathbb Z_2\times\mathbb Z_2$. Velja $(1,0)\bullet x=zx$ in $(0,1)\bullet x=xz$ za vsak $x\in X$.

(a) Določi $(1,1)\bullet x$ in $(0,0)\bullet x$.

(b) Poišči vse orbite in stabilizatorje.

(c) Ali obstaja delovanje $*$ grupe $G$ na $X$ z $(1,0)*x=rx$ in $(0,1)*x=xr$ za vsak $x$?
--- namig
Računaj z $r^iz=zr^{-i}$. Pri (c) preveri, kaj mora biti $(1,0)*((1,0)*x)$.
--- resitev
(a) Ker je $(1,1)=(1,0)+(0,1)$, po pogoju (ii) velja
$$(1,1)\bullet x=(1,0)\bullet\bigl((0,1)\bullet x\bigr)=zxz,\qquad(0,0)\bullet x=x.$$

(b) Za $x=r^i$ je $zx=zr^i$, $xz=r^iz=zr^{-i}$ in $zxz=r^{-i}$. Torej je
$$O(r^i)=\{r^i,\ r^{-i},\ zr^i,\ zr^{-i}\}.$$

- $i=0$: $O(1)=\{1,z\}$.
- $i=2$: ker je $r^{-2}=r^2$, je $O(r^2)=\{r^2,zr^2\}$.
- $i=1$: $O(r)=\{r,r^3,zr,zr^3\}$.

Skupaj $2+2+4=8$, zato so to vse orbite. Stabilizatorji točk iz prvih dveh orbit imajo po [[izreku 3.5]] red $\frac42=2$. Ker je $z\cdot1\cdot z=1$, $z\cdot z\cdot z=z$, $zr^2z=r^2$ in $z(zr^2)z=r^2z=zr^2$, je stabilizator vsake od točk $1,z,r^2,zr^2$ enak $\{(0,0),(1,1)\}$. Točke $r,r^3,zr,zr^3$ imajo stabilizator reda $\frac44=1$, torej $\{(0,0)\}$.

(c) Ne. Ker je $(1,0)+(1,0)=(0,0)$, bi moralo biti $x=(0,0)*x=(1,0)*((1,0)*x)=r^2x$ za vsak $x$, torej $r^2=1$. To v $D_4$ ne velja.
=== 5 | Pravilno ali nepravilno
Za vsako trditev ugotovi, ali je pravilna, in odgovor utemelji.

(a) Obstaja delovanje grupe $D_7$ na množici moči 5 brez fiksnih točk.

(b) Obstaja delovanje grupe $D_5$ na množici moči 13 z natanko dvema orbitama.
--- namig
Velikosti orbit delijo red grupe, njihova vsota pa je moč množice.
--- resitev
Po [[izreku 3.5]] velikost orbite deli red grupe. Orbite razbijejo množico, zato je vsota njihovih velikosti enaka $|X|$.

(a) **Nepravilna.** $|D_7|=14$, zato so možne velikosti $1,2,7,14$. Na petih točkah prideta v poštev le 1 in 2. Brez fiksnih točk bi bile vse orbite velikosti 2, vsota pa bi bila soda. Število 5 je liho.

(b) **Nepravilna.** $|D_5|=10$, zato so možne velikosti $1,2,5,10$. Vsota dveh takih števil je lahko $2,3,4,6,7,10,11,12,15$ ali $20$, nikoli 13.
=== d1 | $D_4$ na matrikah $2\times2$ nad $\mathbb Z_2$
Naj bo $X$ množica matrik $2\times2$ nad $\mathbb Z_2$. Grupa $D_4=\langle r,z\mid r^4=z^2=\mathrm{id},\ zrz=r^{-1}\rangle$ deluje s predpisoma
$$r\bullet\begin{bmatrix}a&b\\c&d\end{bmatrix}=\begin{bmatrix}b&d\\a&c\end{bmatrix},\qquad z\bullet\begin{bmatrix}a&b\\c&d\end{bmatrix}=\begin{bmatrix}b&a\\d&c\end{bmatrix}.$$

(a) Poišči vse orbite.

(b) Za vsako orbito izberi element in določi njegov stabilizator.
--- namig
$r$ zavrti matriko, $z$ zamenja stolpca. Orbite razvrsti po številu enic.
--- resitev
(a) Element $r$ zavrti mesta v matriki za $90^\circ$, $z$ jo prezrcali. Število enic se ohranja. Vseh matrik je 16:

- brez enic: $\left\{\begin{bmatrix}0&0\\0&0\end{bmatrix}\right\}$;
- ena enica: vrtenje jo prinese na vsako mesto, orbita ima 4 elemente;
- dve sosednji enici (v isti vrstici ali stolpcu): $\begin{bmatrix}1&1\\0&0\end{bmatrix},\begin{bmatrix}0&0\\1&1\end{bmatrix},\begin{bmatrix}1&0\\1&0\end{bmatrix},\begin{bmatrix}0&1\\0&1\end{bmatrix}$;
- dve enici po diagonali: $\begin{bmatrix}1&0\\0&1\end{bmatrix},\begin{bmatrix}0&1\\1&0\end{bmatrix}$;
- tri enice: ničla pride na vsako mesto, orbita ima 4 elemente;
- štiri enice: $\left\{\begin{bmatrix}1&1\\1&1\end{bmatrix}\right\}$.

Orbit je **6**, vsota velikosti je $1+4+4+2+4+1=16$.

(b) Red stabilizatorja je po [[izreku 3.5]] $8/|O|$. Pomagamo si z
$$z\bullet\begin{bmatrix}a&b\\c&d\end{bmatrix}=\begin{bmatrix}b&a\\d&c\end{bmatrix},\quad zr\bullet\begin{bmatrix}a&b\\c&d\end{bmatrix}=\begin{bmatrix}d&b\\c&a\end{bmatrix},\quad zr^3\bullet\begin{bmatrix}a&b\\c&d\end{bmatrix}=\begin{bmatrix}a&c\\b&d\end{bmatrix}.$$

| element orbite | velikost orbite | stabilizator |
|---|---|---|
| $\begin{bmatrix}0&0\\0&0\end{bmatrix}$ | 1 | $D_4$ |
| $\begin{bmatrix}1&0\\0&0\end{bmatrix}$ | 4 | $\{\mathrm{id},zr^3\}$ |
| $\begin{bmatrix}1&1\\0&0\end{bmatrix}$ | 4 | $\{\mathrm{id},z\}$ |
| $\begin{bmatrix}1&0\\0&1\end{bmatrix}$ | 2 | $\{\mathrm{id},r^2,zr,zr^3\}$ |
| $\begin{bmatrix}0&1\\1&1\end{bmatrix}$ | 4 | $\{\mathrm{id},zr^3\}$ |
| $\begin{bmatrix}1&1\\1&1\end{bmatrix}$ | 1 | $D_4$ |
=== d2 | Rotacije pravilnega tetraedra
Naj bo $G$ grupa rotacijskih simetrij pravilnega tetraedra, ki deluje na množici oglišč.

(a) Koliko orbit ima delovanje?

(b) Koliko elementov ima stabilizator oglišča?

(c) Koliko elementov ima $G$?

(d) Naj bo $\overline G\leq S_4$ podgrupa, inducirana iz tega delovanja. Dokaži, da vsak 3-cikel iz $S_4$ pripada $\overline G$.

(e) Kateri znani grupi je izomorfna $G$?
--- namig
Os skozi oglišče in središče nasprotne ploskve dopušča zasuka za $120^\circ$ in $240^\circ$.
--- resitev
(a) Zasuk okoli osi skozi eno oglišče ciklično premeša preostala tri. Z zasuki okoli različnih oglišč pridemo iz vsakega oglišča v vsako drugo. Orbita je **ena**.

(b) Rotacija, ki fiksira oglišče, je zasuk okoli osi skozi to oglišče in središče nasprotne ploskve. Dovoljeni koti so $0^\circ,120^\circ,240^\circ$, zato ima stabilizator **3** elemente.

(c) Po [[izreku 3.5]] je $|G|=4\cdot3=12$.

(d) Zasuka za $120^\circ$ in $240^\circ$ okoli osi skozi oglišče $i$ inducirata oba 3-cikla, ki fiksirata $i$. Vsak 3-cikel v $S_4$ fiksira natanko eno oglišče, zato dobimo vseh 8.

(e) Homomorfizem $G\to S_4$ iz [[izreka 3.2]] je injektiven, saj je rotacija, ki fiksira vsa oglišča, identiteta. Zato je $G\cong\overline G$ in $|\overline G|=12$. Grupa $\overline G$ po (d) vsebuje vse 3-cikle. Ti generirajo $A_4$: podgrupa z vsaj $8+1=9$ elementi, vsebovana v $A_4$, ima po [[izreku 1.3]] red 12. Torej je $A_4\le\overline G$ in zaradi enakega reda $G\cong A_4$.
=== d3 | Permutacije oglišč kocke, ki ohranjajo sosednost
Naj bo $G\leq S_8$ podgrupa vseh permutacij oglišč kocke, ki sosednja oglišča preslikajo v sosednja. Oznake: spodnja ploskev $1,2,6,5$, zgornja $4,3,7,8$, navpični robovi $1$–$4$, $2$–$3$, $6$–$7$, $5$–$8$.

(a) Koliko orbit ima delovanje na $\{1,\dots,8\}$?

(b) Določi red stabilizatorja oglišča 1.

(c) Koliko elementov ima $G$?
--- namig
Postopaj kot v zgledu s petstrano prizmo: v stabilizatorju oglišča 1 opazuj sosede $2,4,5$.
--- resitev
(a) V $G$ so zrcaljenja $(1\,2)(3\,4)(5\,6)(7\,8)$, $(1\,4)(2\,3)(5\,8)(6\,7)$ in $(1\,5)(2\,6)(3\,7)(4\,8)$. Z njimi pridemo iz oglišča 1 v vsako drugo, zato je orbita **ena**.

(b) Sosedi oglišča 1 so $2,4,5$. Element $G_1$ jih premeša med seboj. V $G_1$ sta
$$(2\,4\,5)(3\,8\,6)\quad\text{in}\quad(2\,4)(6\,8),$$
ki na $\{2,4,5\}$ inducirata 3-cikel in transpozicijo, torej vse permutacije iz $S_3$.

Če element fiksira $1,2,4,5$, fiksira tudi druga oglišča: 3 je edini skupni sosed oglišč 2 in 4 poleg 1, 6 edini poleg 1 za 2 in 5, 8 edini poleg 1 za 4 in 5, ostane še 7. Zato je $G_1$ izomorfna $S_3$ in ima **6** elementov.

(c) Po [[izreku 3.5]] je $|G|=8\cdot6=48$.
`);

Vsebina.vaja(10, 'Polinomi, evaluacija in ničle', [8], String.raw`
=== 1 | Polinomi nad $\mathbb Z_3\times\mathbb Z_5$
Naj bo $K=\mathbb Z_3\times\mathbb Z_5$.

(a) Ima $K[x]$ delitelje niča?

(b) Naj bo $f(x)=(1,2)x^2+(1,3)x+(0,1)$ in $g(x)=(1,3)x^2+(1,1)$. Izračunaj $f(x)+g(x)$ in $f(x)g(x)$ ter določi vse ničle polinomov $f(x)$ in $g(x)$ v $K$.
--- namig
Računaj po komponentah: prva v $\mathbb Z_3[x]$, druga v $\mathbb Z_5[x]$.
--- resitev
(a) **Da.** Konstantna polinoma $(1,0)$ in $(0,1)$ sta neničelna, njun produkt pa je $(0,0)$.

(b) Vsota:
$$f(x)+g(x)=(2,0)x^2+(1,3)x+(1,2).$$
Za produkt ločimo komponenti.

- V $\mathbb Z_3[x]$: $(x^2+x)(x^2+1)=x^4+x^3+x^2+x$.
- V $\mathbb Z_5[x]$: $(2x^2+3x+1)(3x^2+1)=6x^4+9x^3+(2+3)x^2+3x+1=x^4+4x^3+3x+1$.

$$f(x)g(x)=(1,1)x^4+(1,4)x^3+(1,0)x^2+(1,3)x+(0,1).$$

**Ničle.** Element $(\alpha,\beta)$ je ničla natanko tedaj, ko je $\alpha$ ničla prve in $\beta$ ničla druge komponente.

- $f$: v $\mathbb Z_3$ je $x^2+x=x(x+1)$, ničli sta 0 in 2. V $\mathbb Z_5$ je $2x^2+3x+1=(2x+1)(x+1)$, ničli sta 2 in 4. Ničle polinoma $f$ so $(0,2),(0,4),(2,2),(2,4)$.
- $g$: v $\mathbb Z_3$ ima $x^2+1$ vrednosti $1,2,2$, zato ničle nima. Polinom $g$ **nima ničel** v $K$.

Polinom $f$ stopnje 2 ima štiri ničle. To ni v nasprotju s [[posledico 8.5]], ker $K$ ni polje.
=== 2 | Največji skupni delitelj v $\mathbb Z_3[x]$
Naj bo $d(x)$ največji skupni delitelj polinomov $f(x)=x^5+x^3+x^2+1$ in $g(x)=2x^4+x^3+2x+1$ v $\mathbb Z_3[x]$. Poišči $s(x),t(x)$, za katera je $s(x)f(x)+t(x)g(x)=d(x)$.
--- namig
Evklidov algoritem deluje tudi v $F[x]$, saj imamo algoritem deljenja.
--- resitev
Ker imamo [[algoritem deljenja 8.3]], lahko uporabimo Evklidov algoritem enako kot v $\mathbb Z$.

**Deljenje $f$ z $g$.** Vodilni koeficient polinoma $g$ je 2, $2^{-1}=2$. Prvi člen kvocienta je $2x$:
$$f-2x\,g=x^5+x^3+x^2+1-(x^5+2x^4+x^2+2x)=x^4+x^3+x+1.$$
Drugi člen je 2:
$$x^4+x^3+x+1-2g=x^4+x^3+x+1-(x^4+2x^3+x+2)=2x^3+2.$$
Torej je $f=(2x+2)g+(2x^3+2)$.

**Deljenje $g$ z $2x^3+2$.** $g=(x+2)(2x^3+2)$, saj je $(x+2)(2x^3+2)=2x^4+4x^3+2x+4=2x^4+x^3+2x+1$. Ostanek je 0.

Zadnji neničelni ostanek je $2x^3+2$. Pomnožimo ga z $2^{-1}=2$, da je vodilni koeficient 1:
$$d(x)=x^3+1.$$
Iz prve vrstice je $2x^3+2=f-(2x+2)g=f+(x+1)g$. Pomnožimo z 2:
$$x^3+1=2\,f(x)+(2x+2)\,g(x).$$

**Odgovor:** $d(x)=x^3+1$, $s(x)=2$, $t(x)=2x+2$.
=== 3 | Največji skupni delitelj v $\mathbb Z_7[x]$
Poišči največji skupni delitelj $d(x)$ polinomov $f(x)=x^4+x^3+6x^2+3x+2$ in $g(x)=x^4+2x^3+4x^2+6x+3$ v $\mathbb Z_7[x]$ ter par $s(x),t(x)$, da je $d(x)=s(x)f(x)+t(x)g(x)$.
--- namig
Prvi kvocient je 1. Pri drugem deljenju potrebuješ $6^{-1}=6$ v $\mathbb Z_7$.
--- resitev
Evklidov algoritem v $\mathbb Z_7[x]$ (deljenje po [[izreku 8.3]]):

- $f=1\cdot g+r_1$, kjer je $r_1=-x^3+2x^2-3x-1=6x^3+2x^2+4x+6$.
- $g=(6x+3)\,r_1+r_2$. Prvi člen kvocienta je $6x$, ker je $6\cdot6=36=1$: $g-6x\,r_1=4x^3+x^2+5x+3$. Drugi člen je $4\cdot6^{-1}=24=3$: $4x^3+x^2+5x+3-3r_1=2x^2+6$. Torej je $r_2=2x^2+6$.
- $r_1=(3x+1)(2x^2+6)=6x^3+2x^2+18x+6=6x^3+2x^2+4x+6$. Ostanek je 0.

Zadnji neničelni ostanek je $2x^2+6$. Ker je $2^{-1}=4$, je
$$d(x)=4(2x^2+6)=x^2+3.$$
Vstavimo nazaj:
$$\begin{aligned}2x^2+6&=g-(6x+3)r_1=g-(6x+3)(f-g)\\&=-(6x+3)f+(6x+4)g\\&=(x+4)f+(6x+4)g.\end{aligned}$$
Pomnožimo s 4: $4(x+4)=4x+2$ in $4(6x+4)=3x+2$.

**Odgovor:** $d(x)=x^2+3$, $s(x)=4x+2$, $t(x)=3x+2$.
=== 4 | Polinomi z matričnimi koeficienti
Naj bo $K=\mathbb Z_3^{2\times2}$ in
$$p(x)=\begin{bmatrix}1&0\\2&1\end{bmatrix}x+\begin{bmatrix}2&0\\0&1\end{bmatrix},\qquad f(x)=\begin{bmatrix}2&1\\0&2\end{bmatrix}x^2-\begin{bmatrix}1&1\\0&2\end{bmatrix}.$$

(a) Izračunaj evaluacijo polinoma $f(x)$ v točki $p(x)$.

(b) Poišči vse ničle polinomov $p(x)$ in $f(x)$.
--- namig
Množenje matrik ni komutativno: $(Px+Q)^2=P^2x^2+(PQ+QP)x+Q^2$. Pri ničlah polinoma $f$ poglej determinanto.
--- resitev
Označimo $p(x)=Px+Q$ in $f(x)=Fx^2-B$. Koeficienti stojijo na levi, $x$ komutira z vsemi koeficienti.

(a) $f(p(x))=F(Px+Q)^2-B=FP^2x^2+F(PQ+QP)x+(FQ^2-B)$. Izračunamo v $\mathbb Z_3$:
$$P^2=\begin{bmatrix}1&0\\1&1\end{bmatrix},\quad PQ=\begin{bmatrix}2&0\\1&1\end{bmatrix},\quad QP=\begin{bmatrix}2&0\\2&1\end{bmatrix},\quad PQ+QP=\begin{bmatrix}1&0\\0&2\end{bmatrix},\quad Q^2=I.$$
Zato je
$$FP^2=\begin{bmatrix}0&1\\2&2\end{bmatrix},\quad F(PQ+QP)=\begin{bmatrix}2&2\\0&1\end{bmatrix},\quad FQ^2-B=\begin{bmatrix}1&0\\0&0\end{bmatrix}$$
in
$$f(p(x))=\begin{bmatrix}0&1\\2&2\end{bmatrix}x^2+\begin{bmatrix}2&2\\0&1\end{bmatrix}x+\begin{bmatrix}1&0\\0&0\end{bmatrix}.$$

(b) **Ničle $p$.** Iz $PX+Q=0$ sledi $X=-P^{-1}Q$. Ker je $\det P=1$, je $P^{-1}=\begin{bmatrix}1&0\\-2&1\end{bmatrix}=\begin{bmatrix}1&0\\1&1\end{bmatrix}$ in
$$X=-\begin{bmatrix}1&0\\1&1\end{bmatrix}\begin{bmatrix}2&0\\0&1\end{bmatrix}=-\begin{bmatrix}2&0\\2&1\end{bmatrix}=\begin{bmatrix}1&0\\1&2\end{bmatrix}.$$
Ker je $P$ obrnljiva, je to edina ničla.

**Ničle $f$.** Iz $FX^2=B$ sledi $\det F\cdot(\det X)^2=\det B$. Velja $\det F=4=1$ in $\det B=2$, zato bi moralo biti $(\det X)^2=2$. Kvadrati v $\mathbb Z_3$ so le 0 in 1. Polinom $f$ **nima ničel**.
=== 5 | Obrnljivi polinomi
Koliko obrnljivih elementov ima kolobar $\mathbb Z_4[x]$? Kaj pa $\mathbb Z_7[x]$?
--- namig
Izračunaj $(1+2x)^2$ v $\mathbb Z_4[x]$.
--- resitev
**$\mathbb Z_7[x]$.** $\mathbb Z_7$ je polje. Če je $f(x)g(x)=1$, je po [[trditvi 8.1]] $\deg f+\deg g=0$, zato sta oba konstantna. Obrnljivi elementi so natanko neničelne konstante, teh je **6**.

**$\mathbb Z_4[x]$.** Za vsako naravno število $n$ je
$$(1+2x^n)^2=1+4x^n+4x^{2n}=1,$$
zato je $1+2x^n$ obrnljiv. Obrnljivih elementov je **neskončno mnogo**.

Razlika nastane zato, ker je 2 v $\mathbb Z_4$ delitelj niča in stopnje se pri množenju ne seštevajo.
=== 6 | Polinom s petimi ničlami nad $\mathbb Z_5$
Poišči polinom stopnje 5 nad $\mathbb Z_5$, ki ima v $\mathbb Z_5$ pet različnih ničel. Znaš poiskati prav vse take polinome?
--- namig
Ničle so torej vsi elementi $\mathbb Z_5$. Uporabi zvezo med ničlami in linearnimi faktorji.
--- resitev
Pet različnih ničel v $\mathbb Z_5$ pomeni, da so ničle vsi elementi $0,1,2,3,4$. Po [[posledici 8.4]] iz polinoma zaporedoma izpostavimo faktorje $x,x-1,x-2,x-3,x-4$. Ker je stopnja 5, je preostali faktor neničelna konstanta $c$:
$$f(x)=c\,x(x-1)(x-2)(x-3)(x-4).$$
Po [[izreku 7.14]] je $a^5=a$ za vsak $a\in\mathbb Z_5$, zato ima $x^5-x$ iste ničle in vodilni koeficient 1. Torej je $x(x-1)(x-2)(x-3)(x-4)=x^5-x$.

**Odgovor:** vsi taki polinomi so $c(x^5-x)=cx^5+4cx$ za $c\in\{1,2,3,4\}$. Natanko štirje so:
$$x^5+4x,\quad2x^5+3x,\quad3x^5+2x,\quad4x^5+x.$$
=== d1 | $R[x]$ je cel natanko tedaj, ko je cel $R$
Naj bo $R$ komutativen kolobar.

(a) Dokaži, da je $R[x]$ cel kolobar natanko tedaj, ko je $R$ cel kolobar. Pokaži, da tedaj za neničelna polinoma velja $\deg(fg)=\deg f+\deg g$.

(b) Naj bo $R$ cel kolobar. Dokaži, da so obrnljivi elementi kolobarja $R[x]$ natanko konstante $a$, kjer je $a$ obrnljiv v $R$.

(c) S primerom v $\mathbb Z_4[x]$ pokaži, da brez predpostavke o celem kolobarju trditvi ne veljata.
--- namig
Poglej vodilni koeficient produkta.
--- resitev
(a) Naj bo $R$ cel. Tedaj je $R[x]$ komutativen kolobar z isto enico. Naj bosta $a_n,b_m$ vodilna koeficienta neničelnih $f,g$. Koeficient produkta pri $x^{n+m}$ je $a_nb_m\ne0$, koeficienti pri višjih potencah pa so 0. Zato je $\deg(fg)=n+m$ in $fg\ne0$ (to je [[trditev 8.1]]). $R[x]$ nima deliteljev niča, torej je cel.

Obratno naj bo $R[x]$ cel. Konstantni polinomi tvorijo podkolobar, izomorfen $R$, zato $R$ nima deliteljev niča. Enica kolobarja $R[x]$ je konstanta: naj bo $u(x)$ enica s konstantnim členom $u_0$. Za $a\in R$ je $a=u(x)a$, s primerjavo konstantnih členov $a=u_0a$. Zato je $u_0$ enica kolobarja $R$. Torej je $R$ cel.

(b) Če je $ab=1$ v $R$, je konstanta $a$ obrnljiva tudi v $R[x]$. Obratno naj bo $f(x)g(x)=1$. Po (a) je $\deg f+\deg g=0$, torej sta $f=a$ in $g=b$ konstanti z $ab=1$ in $a$ je obrnljiv v $R$.

(c) V $\mathbb Z_4[x]$ je $(2x+1)(2x+1)=4x^2+4x+1=1$. Stopnja produkta je 0 in ne 2, polinom $2x+1$ pa je obrnljiv, čeprav ni konstanten.
=== d2 | Evaluacija v matriki
Naj bo $R=\mathbb Z_2^{2\times2}$. V $R[x]$ spremenljivka $x$ komutira z vsemi koeficienti.

(a) Poišči $A\in R$ in $f(x),g(x)\in R[x]$, za katera je $(fg)(A)\ne f(A)g(A)$.

(b) Dokaži $(fg)(A)=f(A)g(A)$, če $A$ komutira z vsemi koeficienti polinoma $g(x)$.

(c) Poišči vse ničle polinoma $x^2\in R[x]$ v $R$. Zakaj to ni v protislovju z omejitvijo števila ničel?
--- namig
Pri (a) vzemi $f(x)=x$ in konstantni polinom $g(x)=B$.
--- resitev
(a) Naj bo $f(x)=x$ in $g(x)=B$. Ker $x$ komutira s koeficienti, je $(fg)(x)=xB=Bx$ in $(fg)(A)=BA$. Po drugi strani je $f(A)g(A)=AB$. Vzemimo
$$A=\begin{bmatrix}1&0\\0&0\end{bmatrix},\ B=\begin{bmatrix}0&1\\0&0\end{bmatrix}:\qquad AB=\begin{bmatrix}0&1\\0&0\end{bmatrix}\ne\begin{bmatrix}0&0\\0&0\end{bmatrix}=BA.$$

(b) Naj bo $f(x)=\sum_ia_ix^i$ in $g(x)=\sum_jb_jx^j$. Tedaj je $(fg)(x)=\sum_{i,j}a_ib_jx^{i+j}$. Ker $A$ komutira z vsakim $b_j$, je $b_jA^i=A^ib_j$ in
$$(fg)(A)=\sum_{i,j}a_ib_jA^{i}A^{j}=\sum_{i,j}a_iA^i\,b_jA^j=f(A)g(A).$$

(c) Naj bo $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$ in $A^2=0$. Tedaj je $(\det A)^2=0$, torej $\det A=0$. Iz $A^2=\mathrm{sl}(A)A-\det(A)I=\mathrm{sl}(A)A$ sledi $\mathrm{sl}(A)=0$ ali $A=0$. V obeh primerih je $a+d=0$ in $ad=bc$, torej $d=a$ in $bc=a^2=a$.

- $a=0$: $bc=0$, dobimo $\begin{bmatrix}0&0\\0&0\end{bmatrix},\begin{bmatrix}0&1\\0&0\end{bmatrix},\begin{bmatrix}0&0\\1&0\end{bmatrix}$.
- $a=1$: $b=c=1$, dobimo $\begin{bmatrix}1&1\\1&1\end{bmatrix}$.

Polinom $x^2$ stopnje 2 ima **štiri** ničle. [[Posledica 8.5]] o največ $\deg f$ ničlah velja za polinome nad poljem. Kolobar $R$ ni komutativen in ima delitelje niča, zato zanj ne velja. (Na listu je sklic na nalogo pokvarjen, zapisano je »??(c)«. Razumemo ga kot vprašanje o številu ničel.)
=== d3 | Kdaj je $\mathbb Z_n^*$ ciklična
Za praštevilo $p$ je $\mathbb Z_p^*$ ciklična. Je lahko $\mathbb Z_n^*$ ciklična tudi, če $n$ ni praštevilo? Se lahko zgodi, da ni ciklična? Ali obstaja $n$, za katero je $\mathbb Z_n^*$ ciklična praštevilskega reda $p>2$?
--- namig
Preizkusi $n=4,8,9$. Za zadnje vprašanje poišči element reda 2 v $\mathbb Z_n^*$.
--- resitev
**Lahko je ciklična.** $\mathbb Z_4^*=\{1,3\}=\langle3\rangle$. Tudi $\mathbb Z_9^*=\{1,2,4,5,7,8\}=\langle2\rangle$, saj so potence števila 2 po vrsti $2,4,8,7,5,1$.

**Lahko ni ciklična.** $\mathbb Z_8^*=\{1,3,5,7\}$. Vsi elementi imajo kvadrat 1, zato elementa reda 4 ni in $\mathbb Z_8^*\cong\mathbb Z_2\times\mathbb Z_2$.

**Praštevilski red $p>2$ ni mogoč.** Za $n\le2$ je $|\mathbb Z_n^*|=1$. Za $n>2$ je $-1\in\mathbb Z_n^*$, $-1\ne1$ in $(-1)^2=1$, torej je $-1$ element reda 2. Po [[izreku 1.3]] je $|\mathbb Z_n^*|$ sodo število, zato ni liho praštevilo.

**Odgovor:** da, da, ne.
`);

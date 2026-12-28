Vsebina.vaja(7, 'Kolobarji, podkolobarji in obrnljivi elementi', [6], String.raw`
=== 1 | Katere množice so kolobarji?
Katere od naslednjih množic so kolobarji za običajno seštevanje in množenje?

(a) $\left\{\frac m{2n+1}:m,n\in\mathbb Z\right\}\subseteq\mathbb Q$

(b) $\left\{\frac{2n+1}m:m,n\in\mathbb Z,\ m\ne0\right\}\subseteq\mathbb Q$

(c) $\{m+2ni:m,n\in\mathbb Z\}\subseteq\mathbb C$

(d) $\{2m+ni:m,n\in\mathbb Z\}\subseteq\mathbb C$

(e) $\{m+n\sqrt2:m,n\in\mathbb Z\}\subseteq\mathbb R$

(f) $\{p+q\sqrt2:p,q\in\mathbb Q\}\subseteq\mathbb R$
--- namig
Vse množice ležijo v znanem kolobarju, zato zadošča kriterij za podkolobar: zaprtost za razliko in produkt.
--- resitev
Uporabimo [[trditev 6.3]]: neprazna podmnožica je podkolobar natanko tedaj, ko je zaprta za razliko in produkt.

(a) **Je kolobar.** Produkt lihih števil je lih, zato imata
$$\frac m{2n+1}-\frac{m'}{2n'+1}=\frac{m(2n'+1)-m'(2n+1)}{(2n+1)(2n'+1)},\qquad\frac m{2n+1}\cdot\frac{m'}{2n'+1}=\frac{mm'}{(2n+1)(2n'+1)}$$
spet lih imenovalec.

(b) **Ni kolobar.** Ne vsebuje ničle, saj je števec $2n+1$ vedno lih in zato različen od 0.

(c) **Je kolobar.** Razlika je očitno v množici, produkt pa je $(a+2bi)(c+2di)=(ac-4bd)+2(ad+bc)i$.

(d) **Ni kolobar.** Element $i$ je v množici ($m=0$, $n=1$), $i\cdot i=-1$ pa ni, ker $-1$ ni sodo število.

(e) **Je kolobar.** Razlika je v množici, produkt je $(a+b\sqrt2)(c+d\sqrt2)=(ac+2bd)+(ad+bc)\sqrt2$.

(f) **Je kolobar.** Račun je isti kot v (e), le da so koeficienti racionalni.
=== 2 | Enačba $x^2=1$
Pokaži, da v kolobarju z enico brez deliteljev niča iz $x^2=1$ sledi $x=1$ ali $x=-1$. S primerom pokaži, da to ne velja v vseh kolobarjih.
--- namig
Razstavi $x^2-1$.
--- resitev
Enica komutira z vsemi elementi, zato po distributivnosti v vsakem kolobarju z enico velja
$$(x-1)(x+1)=x^2+x-x-1=x^2-1.$$
Če je $x^2=1$, je $(x-1)(x+1)=0$. Ker deliteljev niča ni, je $x-1=0$ ali $x+1=0$, torej $x=1$ ali $x=-1$.

**Primer.** V $\mathbb Z_8$ je $3^2=9=1$, vendar $3\ne1$ in $3\ne-1=7$. Rešitve enačbe $x^2=1$ v $\mathbb Z_8$ so štiri: $1,3,5,7$.
=== 3 | Obrnljivi elementi in delitelji niča
Naj bosta $x,y$ elementa kolobarja $K$. Katere trditve so pravilne?

(a) Če sta $x$ in $y$ obrnljiva, je obrnljiv tudi $x+y$.

(b) Če sta $x$ in $y$ delitelja niča, je delitelj niča tudi $x+y$.

(c) Če je $x$ obrnljiv in $y$ delitelj niča, je $xy$ delitelj niča.

(d) Če sta $x$ in $y$ delitelja niča, je delitelj niča tudi $xy$.
--- namig
Protiprimere poišči v $\mathbb Z_6$. Spomni se, da je delitelj niča po definiciji neničelen.
--- resitev
(a) **Nepravilna.** V $\mathbb Z$ sta $1$ in $-1$ obrnljiva, $1+(-1)=0$ pa ni.

(b) **Nepravilna.** V $\mathbb Z_6$ sta 2 in 3 delitelja niča ($2\cdot3=0$), $2+3=5$ pa je obrnljiv ($5\cdot5=25=1$) in po [[trditvi 7.11]] ni delitelj niča.

(c) **Pravilna.** Najprej $xy\ne0$, sicer bi bilo $y=x^{-1}(xy)=0$. Naj bo $b\neq0$ tak, da je $yb=0$ ali $by=0$.

- Če je $yb=0$, je $(xy)b=x(yb)=0$.
- Če je $by=0$, vzamemo $b'=bx^{-1}$. Ta je neničelen, saj je $b'x=b\neq0$, in $b'(xy)=bx^{-1}xy=by=0$.

V obeh primerih je $xy$ delitelj niča.

(d) **Nepravilna.** V $\mathbb Z_6$ sta 2 in 3 delitelja niča, $2\cdot3=0$ pa po definiciji ni delitelj niča.
=== 4 | Komutativnost seštevanja sledi iz distributivnosti
Pokaži, da v kolobarju z enico komutativnost seštevanja sledi že iz distributivnostnih zakonov.
--- namig
Izračunaj $(1+1)(a+b)$ na dva načina.
--- resitev
Naj bosta $a,b\in K$. Najprej razstavimo levi, nato desni faktor:
$$(1+1)(a+b)=1(a+b)+1(a+b)=a+b+a+b,$$
$$(1+1)(a+b)=(1+1)a+(1+1)b=a+a+b+b.$$
Torej je $a+b+a+b=a+a+b+b$. Ker je $(K,+)$ grupa, lahko po [[trditvi 1.1]] krajšamo: z leve $a$, z desne $b$. Ostane $b+a=a+b$.
=== 5 | Kolobar $\mathbb Z_2\times\mathbb Z_8$
Naj bo $K=\mathbb Z_2\times\mathbb Z_8$. Kakšnega reda je? Pokaži, da ima enico. Koliko elementov ima $K^*$ in kateri znani grupi je izomorfna?
--- namig
Par je obrnljiv natanko tedaj, ko sta obrnljivi obe komponenti.
--- resitev
Red kolobarja je $2\cdot8=16$. Enica je $(1,1)$, saj je $(1,1)(a,b)=(a,b)=(a,b)(1,1)$.

Element $(a,b)$ je obrnljiv natanko tedaj, ko obstaja $(c,d)$ z $(ac,bd)=(1,1)$, torej ko sta $a$ in $b$ obrnljiva. Po [[trditvi 7.11]] je $\mathbb Z_2^*=\{1\}$ in $\mathbb Z_8^*=\{1,3,5,7\}$. Zato je
$$K^*=\{(1,1),(1,3),(1,5),(1,7)\},\qquad|K^*|=4.$$
Velja $3^2=9=1$, $5^2=25=1$, $7^2=49=1$ v $\mathbb Z_8$. Vsi elementi razen enice so reda 2, zato je $K^*\cong\mathbb Z_2\times\mathbb Z_2$.
=== 6 | Glavni ideal v komutativnem kolobarju z enico
Naj bo $K$ komutativen kolobar z enico in $a\in K$. Pokaži $(a)=\{ka:k\in K\}$.
--- namig
$(a)$ je najmanjši ideal, ki vsebuje $a$. Pokaži, da je množica na desni ideal, ki vsebuje $a$, in da je v vsakem takem idealu.
--- resitev
Označimo $I=\{ka:k\in K\}$.

**$I$ je ideal, ki vsebuje $a$.** Ker ima $K$ enico, je $a=1a\in I$. Za $ka,la\in I$ je $ka-la=(k-l)a\in I$. Za $b\in K$ je $b(ka)=(bk)a\in I$ in zaradi komutativnosti $(ka)b=(kb)a\in I$. Po [[trditvi 6.3]] je $I$ ideal. Zato je $(a)\subseteq I$, ker je $(a)$ najmanjši ideal, ki vsebuje $a$.

**$I\subseteq(a)$.** Ideal $(a)$ vsebuje $a$, zato po definiciji ideala vsebuje $ka$ za vsak $k\in K$.

Torej je $(a)=I$.
=== 7 | Podkolobarji in ideali kolobarja $\mathbb Z_{12}$
Poišči vse podkolobarje in vse ideale kolobarja $\mathbb Z_{12}$. Utemelji, da si našel vse.
--- namig
Podkolobar je najprej podgrupa grupe $(\mathbb Z_{12},+)$.
--- resitev
Podkolobar je podgrupa grupe $(\mathbb Z_{12},+)$. Ta je ciklična, zato ima za vsak delitelj $d\mid12$ natanko eno podgrupo reda $d$. Kandidatov je torej 6:
$$\{0\},\quad\{0,6\},\quad\{0,4,8\},\quad\{0,3,6,9\},\quad\{0,2,4,6,8,10\},\quad\mathbb Z_{12}.$$
To so po vrsti $(0),(6),(4),(3),(2),(1)$. Vsaka je oblike $\{ka:k\in\mathbb Z_{12}\}$, kar je po nalogi 6 ideal $(a)$. Vsak ideal je tudi podkolobar.

**Odgovor:** podkolobarjev je natanko 6, vsi so tudi ideali.
=== d1 | Kolobar podmnožic
Na potenčni množici $\mathcal P(X)$ definiramo $A+B=(A\setminus B)\cup(B\setminus A)$ in $A\cdot B=A\cap B$. Pokaži, da je $(\mathcal P(X),+,\cdot)$ kolobar z enico.
--- namig
Podmnožici $A$ priredi funkcijo $\chi_A:X\to\mathbb Z_2$, ki je 1 na $A$ in 0 drugje.
--- resitev
Če je $X=\emptyset$, ima $\mathcal P(X)$ en sam element in je trivialen kolobar. Naj bo $X\neq\emptyset$. Podmnožici $A\subseteq X$ priredimo funkcijo $\chi_A:X\to\mathbb Z_2$, $\chi_A(x)=1$ natanko tedaj, ko je $x\in A$. Prirejanje $A\mapsto\chi_A$ je bijekcija $\mathcal P(X)\to\mathrm{Fun}(X,\mathbb Z_2)$.

**Seštevanje.** Vsota $\chi_A(x)+\chi_B(x)$ je v $\mathbb Z_2$ enaka 1 natanko tedaj, ko $x$ leži v natanko eni od množic, torej v $A+B$. Zato je $\chi_{A+B}=\chi_A+\chi_B$.

**Množenje.** $\chi_A(x)\chi_B(x)=1$ natanko tedaj, ko je $x\in A\cap B$. Zato je $\chi_{A\cdot B}=\chi_A\chi_B$.

Operaciji na $\mathcal P(X)$ se torej pri bijekciji ujemata z operacijama v kolobarju funkcij $\mathrm{Fun}(X,\mathbb Z_2)$. Vse lastnosti (K1)–(K3) se prenesejo in $\mathcal P(X)$ je komutativen kolobar. Ničla je $\emptyset$, nasprotni element množice $A$ je $A$ sama, **enica** je $X$, saj je $A\cap X=A$.
=== d2 | Množica $aK$
Naj bo $K$ kolobar in $a\in K$.

(a) Dokaži, da je $aK=\{ax:x\in K\}$ ideal, če je $K$ komutativen.

(b) Poišči nekomutativen kolobar $K$, v katerem $aK$ ni ideal.
--- namig
Za (b) poglej matrike $2\times2$ in $a$ z eno samo enico.
--- resitev
(a) Velja $0=a0\in aK$. Za $ax,ay\in aK$ je $ax-ay=a(x-y)\in aK$. Za $k\in K$ je $(ax)k=a(xk)\in aK$ in zaradi komutativnosti $k(ax)=a(kx)\in aK$. Po [[trditvi 6.3]] je $aK$ ideal.

(b) Naj bo $K=\mathbb Z_2^{2\times2}$ in $a=\begin{bmatrix}1&0\\0&0\end{bmatrix}$. Tedaj je
$$aK=\left\{\begin{bmatrix}1&0\\0&0\end{bmatrix}\begin{bmatrix}p&q\\r&s\end{bmatrix}\right\}=\left\{\begin{bmatrix}p&q\\0&0\end{bmatrix}:p,q\in\mathbb Z_2\right\}.$$
Vendar je $a\in aK$ in
$$\begin{bmatrix}0&0\\1&0\end{bmatrix}\begin{bmatrix}1&0\\0&0\end{bmatrix}=\begin{bmatrix}0&0\\1&0\end{bmatrix}\notin aK.$$
Množica ni zaprta za množenje z leve, zato ni ideal.
=== d3 | Podkolobarji reda 4 v $\mathbb Z_2^{2\times2}$
Naj bo $K=\mathbb Z_2^{2\times2}$.

(a) Poišči vse podkolobarje reda 4. Je kateri od njih ideal?

(b) Naj bo $a=\begin{bmatrix}0&1\\0&1\end{bmatrix}$. Določi ideal $(a)$. Ali velja $(a)=\{ka:k\in K\}$?
--- namig
Loči podkolobarje, ki vsebujejo identiteto $I$, in tiste, ki je ne. Če vsebuje obrnljivo matriko, vsebuje tudi $I$.
--- resitev
(a) V $K$ je $A+A=0$, zato ima podkolobar reda 4 obliko $L=\{0,A,B,A+B\}$.

**$I\in L$.** Tedaj je $L=\{0,I,A,A+I\}$. Za vsako matriko $2\times2$ velja $A^2=\mathrm{sl}(A)A-\det(A)I$, kjer je $\mathrm{sl}(A)$ sled, zato je $A^2\in L$ in $L$ je vedno zaprta za množenje. Matriko $A$ izberemo med $16-2=14$ matrikami, $A$ in $A+I$ pa data isti $L$. Takih podkolobarjev je $\frac{14}2=7$:

| $A$ | $A+I$ |
|---|---|
| $\begin{bmatrix}1&0\\0&0\end{bmatrix}$ | $\begin{bmatrix}0&0\\0&1\end{bmatrix}$ |
| $\begin{bmatrix}0&1\\0&0\end{bmatrix}$ | $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ |
| $\begin{bmatrix}0&0\\1&0\end{bmatrix}$ | $\begin{bmatrix}1&0\\1&1\end{bmatrix}$ |
| $\begin{bmatrix}0&1\\0&1\end{bmatrix}$ | $\begin{bmatrix}1&1\\0&0\end{bmatrix}$ |
| $\begin{bmatrix}1&0\\1&0\end{bmatrix}$ | $\begin{bmatrix}0&0\\1&1\end{bmatrix}$ |
| $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ | $\begin{bmatrix}1&1\\1&1\end{bmatrix}$ |
| $\begin{bmatrix}0&1\\1&1\end{bmatrix}$ | $\begin{bmatrix}1&1\\1&0\end{bmatrix}$ |

Zadnji je polje s 4 elementi.

**$I\notin L$.** Če bi $L$ vsebovala obrnljivo matriko $A$, bi bila neka njena potenca enaka $I$, ker je grupa $K^*$ končna. Zato so vse neničelne matrike v $L$ ranga 1. Matrika ranga 1 je $uv^T$ z neničelnima $u,v\in\mathbb Z_2^2$. Vsota $uv^T+u'v'^T$ dveh različnih je ranga 1 natanko tedaj, ko je $u=u'$ ali $v=v'$. Dobimo dve družini, vsako s tremi podkolobarji (za $u$ oziroma $v$ iz $\{(1,0),(0,1),(1,1)\}$). To so matrike, v katerih so

- vsi stolpci večkratniki istega $u$: $\left\{\begin{bmatrix}p&q\\0&0\end{bmatrix}\right\}$, $\left\{\begin{bmatrix}0&0\\p&q\end{bmatrix}\right\}$, $\left\{\begin{bmatrix}p&q\\p&q\end{bmatrix}\right\}$;
- vse vrstice večkratniki istega $v^T$: $\left\{\begin{bmatrix}p&0\\q&0\end{bmatrix}\right\}$, $\left\{\begin{bmatrix}0&p\\0&q\end{bmatrix}\right\}$, $\left\{\begin{bmatrix}p&p\\q&q\end{bmatrix}\right\}$.

Zaprte so za množenje, ker je $(uv^T)(uw^T)=(v^Tu)\,uw^T$, za vrstice pa podobno.

Podkolobarjev reda 4 je skupaj $7+6=13$.

**Ideali.** Noben ni ideal. Če ideal vsebuje $A\ne0$ z neničelnim koeficientom na mestu $(j,k)$, vsebuje tudi $E_{ij}AE_{kl}=E_{il}$ za vse $i,l$, kjer je $E_{ij}$ matrika z eno samo enico na mestu $(i,j)$. Te matrike razpenjajo $K$, zato je ideal cel $K$, ki ima red 16.

(b) Ker je $a\ne0$, je po pravkar dokazanem $(a)=K$. Po drugi strani je
$$\begin{bmatrix}p&q\\r&s\end{bmatrix}\begin{bmatrix}0&1\\0&1\end{bmatrix}=\begin{bmatrix}0&p+q\\0&r+s\end{bmatrix},$$
zato ima $\{ka:k\in K\}$ le 4 elemente. Enakost **ne velja**. Naloga 6 zahteva komutativnost, ki je tukaj ni.
`);

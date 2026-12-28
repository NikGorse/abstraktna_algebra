Vsebina.vaja(8, 'Evklidov algoritem in kolobar ostankov', [7], String.raw`
=== 1 | Evklidov algoritem in inverz
(a) Poišči največji skupni delitelj $d$ števil $a=561$ in $b=1017$ ter $x,y\in\mathbb Z$, za katera je $xa+yb=d$.

(b) Poišči obrat elementa $347\in\mathbb Z_{1001}$.
--- namig
Inverz dobiš iz zapisa $1=s\cdot347+t\cdot1001$.
--- resitev
(a) Uporabimo [[Evklidov algoritem 7.6]].
$$\begin{aligned}1017&=1\cdot561+456\\561&=1\cdot456+105\\456&=4\cdot105+36\\105&=2\cdot36+33\\36&=1\cdot33+3\\33&=11\cdot3\end{aligned}$$
Zadnji neničelni ostanek je $d=3$. Vstavljamo od spodaj navzgor:
$$\begin{aligned}3&=1\cdot36-1\cdot33\\&=-1\cdot105+3\cdot36\\&=3\cdot456-13\cdot105\\&=-13\cdot561+16\cdot456\\&=16\cdot1017-29\cdot561.\end{aligned}$$
Torej je $d=3$, $x=-29$, $y=16$. Preizkus: $-29\cdot561+16\cdot1017=-16269+16272=3$.

(b)
$$\begin{aligned}1001&=2\cdot347+307\\347&=1\cdot307+40\\307&=7\cdot40+27\\40&=1\cdot27+13\\27&=2\cdot13+1\end{aligned}$$
Torej je $D(1001,347)=1$ in po [[trditvi 7.11]] je 347 obrnljiv. Nazaj:
$$\begin{aligned}1&=1\cdot27-2\cdot13\\&=-2\cdot40+3\cdot27\\&=3\cdot307-23\cdot40\\&=-23\cdot347+26\cdot307\\&=26\cdot1001-75\cdot347.\end{aligned}$$
V $\mathbb Z_{1001}$ je $347\cdot(-75)=1$, zato je obrat $-75=926$.
=== 2 | $D(12327,2409)$
Z Evklidovim algoritmom določi $D(12327,2409)$ in poišči $s,t\in\mathbb Z$, za katera je $D(12327,2409)=s\cdot12327+t\cdot2409$.
--- namig
Deljenj je osem. Vstavljaj skrbno od spodaj navzgor.
--- resitev
$$\begin{aligned}12327&=5\cdot2409+282\\2409&=8\cdot282+153\\282&=1\cdot153+129\\153&=1\cdot129+24\\129&=5\cdot24+9\\24&=2\cdot9+6\\9&=1\cdot6+3\\6&=2\cdot3\end{aligned}$$
Torej je $D(12327,2409)=3$. Nazaj:
$$\begin{aligned}3&=1\cdot9-1\cdot6\\&=-1\cdot24+3\cdot9\\&=3\cdot129-16\cdot24\\&=-16\cdot153+19\cdot129\\&=19\cdot282-35\cdot153\\&=-35\cdot2409+299\cdot282\\&=299\cdot12327-1530\cdot2409.\end{aligned}$$
Dobimo $s=299$ in $t=-1530$. Preizkus: $299\cdot12327=3\,685\,773$ in $1530\cdot2409=3\,685\,770$, razlika je 3.
=== 3 | Ideal $(20,56,76)$
Poišči ideal $(20,56,76)$ kolobarja $\mathbb Z$.
--- namig
Vsak ideal v $\mathbb Z$ je glavni. Generator je največji skupni delitelj.
--- resitev
Po [[izreku 7.3]] je $(20,56,76)=(d)$ za neki $d\geq0$. Ker so $20,56,76\in(d)$, je $d$ njihov skupni delitelj. Ker je $d$ v idealu, je $d=20x+56y+76w$, zato ga deli vsak skupni delitelj. Torej je $d=D(20,56,76)$.

Izračunamo $D(20,56)=4$ ($56=2\cdot20+16$, $20=1\cdot16+4$, $16=4\cdot4$) in $D(4,76)=4$, saj je $76=4\cdot19$.

**Odgovor:** $(20,56,76)=(4)=\{4k:k\in\mathbb Z\}$. Neposredno: $4=3\cdot20-56$.
=== 4 | Obrnljivi elementi v $\mathbb Z_{2026}$
Za elemente $331,725,1513,1836$ kolobarja $\mathbb Z_{2026}$ presodi, ali so obrnljivi. Če so, poišči inverz.
--- namig
Eden od njih je sod.
--- resitev
Po [[trditvi 7.11]] je $a$ obrnljiv natanko tedaj, ko je $D(2026,a)=1$. Inverz preberemo iz Evklidovega algoritma.

**331.**
$$\begin{aligned}2026&=6\cdot331+40\\331&=8\cdot40+11\\40&=3\cdot11+7\\11&=1\cdot7+4\\7&=1\cdot4+3\\4&=1\cdot3+1\end{aligned}\qquad\begin{aligned}1&=1\cdot4-1\cdot3\\&=-1\cdot7+2\cdot4\\&=2\cdot11-3\cdot7\\&=-3\cdot40+11\cdot11\\&=11\cdot331-91\cdot40\\&=-91\cdot2026+557\cdot331\end{aligned}$$
Inverz je $331^{-1}=557$.

**725.**
$$\begin{aligned}2026&=2\cdot725+576\\725&=1\cdot576+149\\576&=3\cdot149+129\\149&=1\cdot129+20\\129&=6\cdot20+9\\20&=2\cdot9+2\\9&=4\cdot2+1\end{aligned}\qquad\begin{aligned}1&=1\cdot9-4\cdot2\\&=-4\cdot20+9\cdot9\\&=9\cdot129-58\cdot20\\&=-58\cdot149+67\cdot129\\&=67\cdot576-259\cdot149\\&=-259\cdot725+326\cdot576\\&=326\cdot2026-911\cdot725\end{aligned}$$
Inverz je $725^{-1}=-911=1115$.

**1513.**
$$\begin{aligned}2026&=1\cdot1513+513\\1513&=2\cdot513+487\\513&=1\cdot487+26\\487&=18\cdot26+19\\26&=1\cdot19+7\\19&=2\cdot7+5\\7&=1\cdot5+2\\5&=2\cdot2+1\end{aligned}\qquad\begin{aligned}1&=1\cdot5-2\cdot2\\&=-2\cdot7+3\cdot5\\&=3\cdot19-8\cdot7\\&=-8\cdot26+11\cdot19\\&=11\cdot487-206\cdot26\\&=-206\cdot513+217\cdot487\\&=217\cdot1513-640\cdot513\\&=-640\cdot2026+857\cdot1513\end{aligned}$$
Inverz je $1513^{-1}=857$.

**1836.** Števili 1836 in 2026 sta sodi, zato $D(2026,1836)\ge2$ in 1836 **ni obrnljiv**. (Je delitelj niča: $1836\cdot1013=918\cdot2026=0$.)
=== 5 | Kriteriji deljivosti
Naj bo $n$ naravno število s števkami $n_0$ (enice), $n_1$ (desetice), $n_2$ (stotice), … Dokaži oziroma določi:

(a) $2\mid n$ natanko tedaj, ko $2\mid n_0$;

(b) $5\mid n$ natanko tedaj, ko $5\mid n_0$;

(c) kdaj je $n$ deljivo z 10;

(d) $3\mid n$ natanko tedaj, ko $3\mid n_0+n_1+n_2+\cdots$;

(e) $9\mid n$ natanko tedaj, ko $9\mid n_0+n_1+n_2+\cdots$;

(f) $11\mid n$ natanko tedaj, ko $11\mid n_0-n_1+n_2-n_3+\cdots$.
--- namig
Zapiši $n=n_0+10n_1+10^2n_2+\cdots$ in poglej, čemu je 10 kongruentno po danem modulu.
--- resitev
Naj bo $n=n_0+10n_1+10^2n_2+\cdots+10^kn_k$. Število $m$ deli $n$ natanko tedaj, ko je $n\equiv0\pmod m$. Po [[trditvi 7.9]] smemo v izrazu 10 nadomestiti s kongruentnim številom.

(a), (b) Velja $10\equiv0\pmod2$ in $10\equiv0\pmod5$, zato je $n\equiv n_0$ po obeh modulih. Torej $2\mid n\iff2\mid n_0$ in $5\mid n\iff5\mid n_0$.

(c) $10\equiv0\pmod{10}$, zato je $n\equiv n_0\pmod{10}$. Ker je $0\le n_0\le9$, je $n$ deljivo z 10 natanko tedaj, ko je $n_0=0$.

(d), (e) $10\equiv1\pmod3$ in $10\equiv1\pmod9$, zato je $10^i\equiv1$ in $n\equiv n_0+n_1+n_2+\cdots+n_k$ po obeh modulih.

(f) $10\equiv-1\pmod{11}$, zato je $10^i\equiv(-1)^i$ in $n\equiv n_0-n_1+n_2-n_3+\cdots\pmod{11}$.
=== 6 | Kongruenca $135x\equiv531\pmod{1908}$
Ali ima kongruenca $135x\equiv531\pmod{1908}$ rešitev? Koliko rešitev leži med 0 in 1908?
--- namig
Najprej izračunaj $D(135,1908)$.
--- resitev
$135=3^3\cdot5$ in $1908=2^2\cdot3^2\cdot53$, zato je $d=D(135,1908)=9$. Ker je $531=9\cdot59$, $d$ deli 531 in po [[izreku 7.16]] rešitev **obstaja**, po modulu 1908 pa jih je natanko **9**.

Poiščimo jih. Delimo z 9: $15x\equiv59\pmod{212}$. Iz $212=14\cdot15+2$ in $15=7\cdot2+1$ dobimo $1=15-7\cdot2=99\cdot15-7\cdot212$, zato je $15^{-1}=99$. Sledi
$$x\equiv99\cdot59=5841\equiv117\pmod{212}.$$
Rešitve med 0 in 1908 so $117,329,541,753,965,1177,1389,1601,1813$.
=== 7 | $x^2\equiv1\pmod{35}$
Poišči vsa cela števila $x$, za katera je $x^2\equiv1\pmod{35}$.
--- namig
$35=5\cdot7$. Reši posebej po modulu 5 in 7, nato uporabi kitajski izrek.
--- resitev
$35=5\cdot7$, zato je $x^2\equiv1\pmod{35}$ natanko tedaj, ko $x^2\equiv1$ velja po modulu 5 in po modulu 7. $\mathbb Z_5$ in $\mathbb Z_7$ sta polji. Iz $(x-1)(x+1)=0$ sledi $x\equiv\pm1\pmod5$ in $x\equiv\pm1\pmod7$. Po [[kitajskem izreku 7.17]] vsaka od štirih kombinacij da natanko eno rešitev po modulu 35:

| $x$ mod 5 | $x$ mod 7 | $x$ mod 35 |
|---|---|---|
| 1 | 1 | 1 |
| 1 | 6 | 6 |
| 4 | 1 | 29 |
| 4 | 6 | 34 |

**Odgovor:** $x\equiv1,6,29,34\pmod{35}$.
=== 8 | Zadnji števki števila $7^{(7^{2026})}$
Določi zadnji dve števki števila $7^{(7^{2026})}$.
--- namig
Izračunaj $7^4$. Eksponent potrebuješ samo po modulu 4.
--- resitev
Iščemo ostanek po modulu 100. Velja $7^2=49$ in $7^4=2401\equiv1\pmod{100}$. Zato je $7^k$ po modulu 100 odvisen samo od ostanka $k$ po modulu 4.

Eksponent je $k=7^{2026}$. Ker je $7\equiv-1\pmod4$, je $7^{2026}\equiv(-1)^{2026}=1\pmod4$. Torej je $k=4m+1$ in
$$7^k=(7^4)^m\cdot7\equiv7\pmod{100}.$$

**Odgovor:** zadnji dve števki sta **07**.

Opomba: Eulerjev [[izrek 7.15]] z $\varphi(100)=40$ da $7^{40}\equiv1$, kar bi prav tako zadoščalo. Krajša perioda 4 pa račun poenostavi.
=== d1 | Wilsonov izrek
Naj bo $p$ praštevilo.

(a) Dokaži (za $p\nmid a$): $a\equiv a^{-1}\pmod p$ natanko tedaj, ko je $a\equiv1$ ali $a\equiv-1\pmod p$.

(b) Dokaži $1\cdot2\cdots(p-1)\equiv-1\pmod p$.
--- namig
V produktu združi vsak element z njegovim inverzom.
--- resitev
(a) $a\equiv a^{-1}$ je enakovredno $a^2\equiv1$, torej $p\mid(a-1)(a+1)$. Po [[Evklidovi lemi 7.4]] je to natanko tedaj, ko $p\mid a-1$ ali $p\mid a+1$.

(b) Za $p=2$ je $1\equiv-1\pmod2$. Naj bo $p>2$. Elementi $1,2,\dots,p-1$ so natanko elementi grupe $\mathbb Z_p^*$. Po (a) sta sama sebi inverzna le $1$ in $p-1$. Preostali razpadejo na pare $\{a,a^{-1}\}$ različnih elementov, produkt vsakega para je 1. Zato je
$$1\cdot2\cdots(p-1)\equiv1\cdot(p-1)\equiv-1\pmod p.$$
=== d2 | Kriterij za praštevila
Naj bo $n>1$ naravno število.

(a) Dokaži $(n-1)!\equiv0\pmod n$ za vsak sestavljen $n>4$. Kaj pa $n=4$?

(b) Sklepaj, da je $n$ praštevilo natanko tedaj, ko je $(n-1)!\equiv-1\pmod n$.

(c) Določi ostanek števila $2024!$ pri deljenju z 2027.
--- namig
Pri (a) loči $n=ab$ z $a\ne b$ in $n=p^2$. Pri (c) je 2027 praštevilo.
--- resitev
(a) Naj bo $n>4$ sestavljen, $n=ab$ z $1<a\le b<n$.

- Če je $a\ne b$, sta $a$ in $b$ različna faktorja v $(n-1)!$, zato $n=ab\mid(n-1)!$.
- Če je $a=b$, je $n=a^2$ in $a>2$. Tedaj je $2a<a^2=n$, zato sta $a$ in $2a$ različna faktorja v $(n-1)!$ in $a^2$ deli produkt.

Za $n=4$ je $3!=6\equiv2\pmod4$, trditev torej ne velja.

(b) Če je $n$ praštevilo, je to naloga 1(b). Če je $n>4$ sestavljen, je $(n-1)!\equiv0\not\equiv-1\pmod n$. Za $n=4$ je $3!\equiv2\not\equiv-1=3$.

(c) Število 2027 je praštevilo (ni deljivo z nobenim praštevilom do $\sqrt{2027}<46$). Po (b) je $2026!\equiv-1$. Ker je $2026\equiv-1$ in $2025\equiv-2$, je
$$-1\equiv2026!=2024!\cdot2025\cdot2026\equiv2\cdot2024!\pmod{2027}.$$
Inverz števila 2 je 1014, saj je $2\cdot1014=2028\equiv1$. Zato je $2024!\equiv-1014\equiv1013\pmod{2027}$.

**Odgovor:** ostanek je 1013.
=== d3 | Iracionalnost števila $\sqrt n$
Naj bo $n>1$ naravno število, ki ni deljivo s kvadratom nobenega praštevila. Pokaži, da je $\sqrt n$ iracionalno. Kaj pa, če vemo le, da za neko praštevilo $p$ največja potenca $p^k\mid n$ nastopa z lihim $k$?
--- namig
Primerjaj eksponent praštevila $p$ na obeh straneh enačbe $a^2=nb^2$.
--- resitev
Predpostavka $n>1$ je potrebna, saj 1 izpolnjuje pogoj, $\sqrt1=1$ pa je racionalno število.

Dokažimo splošnejšo trditev. Naj bo $p$ praštevilo in $k$ liho število, za katero $p^k\mid n$ in $p^{k+1}\nmid n$. Denimo, da je $\sqrt n=\frac ab$ za naravni števili $a,b$. Tedaj je
$$a^2=n\,b^2.$$
Po [[osnovnem izreku aritmetike 7.8]] je eksponent praštevila $p$ v razcepu enolično določen. V $a^2$ in $b^2$ je sod, na desni strani je zato enak $k+\text{sodo}$, torej lih. Leva in desna stran imata različna eksponenta, kar je protislovje. Torej je $\sqrt n$ iracionalno.

Če $n>1$ ni deljivo s kvadratom nobenega praštevila, vzamemo poljubno praštevilo $p\mid n$. Tedaj je $k=1$ lih in prva trditev sledi.

**Odgovor:** da, tudi v drugem primeru je $\sqrt n$ iracionalno.
`);

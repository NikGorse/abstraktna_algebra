Vsebina.vaja(6, 'Uporaba izrekov Sylowa', [4, 5], String.raw`
=== 1 | Sylowke grupe $\mathbb Z_{24}\times A_4$
Naj bo $G=\mathbb Z_{24}\times A_4$.

(a) Kaj pove prvi izrek Sylowa o podgrupah grupe $G$?

(b) Poišči vse 3-Sylowke v $G$.
--- namig
$|G|=2^5\cdot3^2$. Katere elemente reda 1 ali 3 ima vsaka komponenta?
--- resitev
(a) $|G|=24\cdot12=288=2^5\cdot3^2$. Po [[1. izreku Sylowa 4.6]] ima $G$ podgrupe redov $2,4,8,16,32$ in $3,9$. Vsaka podgrupa reda $2^k$, $1\le k<5$, je edinka v neki podgrupi reda $2^{k+1}$, vsaka podgrupa reda 3 pa je edinka v neki podgrupi reda 9.

(b) 3-Sylowke so reda 9. Naj bo $S$ ena od njih. Njeni elementi imajo red $1$, $3$ ali $9$.

Prva komponenta elementa iz $S$ ima v $\mathbb Z_{24}$ red, ki je potenca števila 3, torej leži v $\langle8\rangle=\{0,8,16\}$. Projekcija grupe $S$ na $A_4$ je 3-podgrupa grupe reda 12, zato ima največ 3 elemente. Imenujmo jo $Q$. Torej je $S\subseteq\langle8\rangle\times Q$ in zaradi $|S|=9$ velja enakost z $|Q|=3$.

V $A_4$ so podgrupe reda 3 štiri, saj je 8 elementov reda 3, po 2 v vsaki. 3-Sylowke grupe $G$ so torej natanko štiri:
$$\langle8\rangle\times\langle(1\,2\,3)\rangle,\ \langle8\rangle\times\langle(1\,2\,4)\rangle,\ \langle8\rangle\times\langle(1\,3\,4)\rangle,\ \langle8\rangle\times\langle(2\,3\,4)\rangle.$$
To se ujema z [[izrekom 4.8]]: $4\mid32$ in $4\equiv1\pmod3$.
=== 2 | $A_4\times\mathbb Z_4$ in $D_4\times S_3$
Dani sta grupi $G_1=A_4\times\mathbb Z_4$ in $G_2=D_4\times S_3$.

(a) Ali sta izomorfni?

(b) Za vsako poišči eno 2-Sylowko in ugotovi, koliko jih ima. Kako je s številom 3-Sylowk?
--- namig
Preštej elemente reda 2. Pri (b) vzemi produkte 2-Sylowk posameznih faktorjev.
--- resitev
Obe grupi sta reda $48=2^4\cdot3$.

(a) Preštejmo elemente reda 2 po [[izreku 2.4]]. Element ima red 1 ali 2 natanko tedaj, ko to velja za obe komponenti.

- $G_1$: v $A_4$ so taki 4, v $\mathbb Z_4$ dva, skupaj $4\cdot2-1=7$ elementov reda 2.
- $G_2$: v $D_4$ jih je 6, v $S_3$ štirje, skupaj $6\cdot4-1=23$ elementov reda 2.

Izomorfizem ohranja rede elementov, zato $G_1\not\cong G_2$.

(b) Po [[izreku 4.8]] je $n_2\in\{1,3\}$ in $n_3\in\{1,4,16\}$.

**$G_1$, 2-Sylowka.** Naj bo $V=\{\mathrm{id},(1\,2)(3\,4),(1\,3)(2\,4),(1\,4)(2\,3)\}$. Podgrupa $V\times\mathbb Z_4$ ima red 16, torej je 2-Sylowka. $V$ je edinka v $A_4$, zato je $V\times\mathbb Z_4$ edinka v $G_1$ in po [[izreku 4.7]] je $n_2(G_1)=1$.

**$G_2$, 2-Sylowka.** $D_4\times\langle(1\,2)\rangle$ ima red 16. Prav tako sta 2-Sylowki $D_4\times\langle(1\,3)\rangle$ in $D_4\times\langle(2\,3)\rangle$. Ker je $n_2\le3$, je $n_2(G_2)=3$.

**3-Sylowke** so reda 3, zato preštejemo elemente reda 3 in delimo z 2.

- $G_1$: elementi reda 3 so $(a,0)$ z $|a|=3$, teh je 8, zato $n_3(G_1)=4$. Ena je $\langle((1\,2\,3),0)\rangle$.
- $G_2$: elementa reda 3 sta $(\mathrm{id},(1\,2\,3))$ in $(\mathrm{id},(1\,3\,2))$, zato $n_3(G_2)=1$.
=== 3 | Grupe reda 30 in $2pq$ niso enostavne
Naj bo $G$ grupa.

(a) Dokaži, da $G$ ni enostavna, če je $|G|=30$.

(b) Dokaži, da $G$ ni enostavna, če je $|G|=2pq$, kjer sta $p,q$ praštevili in $2<p<q$.
--- namig
Predpostavi, da so vse $n_p>1$, in štej elemente praštevilskih redov.
--- resitev
(a) $30=2\cdot3\cdot5$. Po [[izreku 4.8]] je $n_3\in\{1,10\}$ in $n_5\in\{1,6\}$. Denimo, da je $n_3=10$ in $n_5=6$. Sylowke praštevilskega reda se po [[izreku 1.3]] sekajo trivialno, zato dobimo $10\cdot2=20$ elementov reda 3 in $6\cdot4=24$ elementov reda 5. Skupaj 44, kar je več kot 30. Protislovje. Torej je $n_3=1$ ali $n_5=1$ in ustrezna Sylowka je po [[izreku 4.7]] prava netrivialna edinka.

(b) Po [[izreku 4.8]] $n_q\mid2p$, torej $n_q\in\{1,2,p,2p\}$, in $n_q\equiv1\pmod q$. Ker je $1<2<p<q$, števili 2 in $p$ odpadeta, zato je $n_q\in\{1,2p\}$. Podobno $n_p\in\{1,2,q,2q\}$, pri čemer 2 odpade, ker je $p>2$. Torej je $n_p=1$ ali $n_p\ge q$.

Denimo, da je $n_q=2p$ in $n_p\ge q$. Tedaj imamo $2p(q-1)$ elementov reda $q$ in vsaj $q(p-1)$ elementov reda $p$, skupaj vsaj
$$2p(q-1)+q(p-1)=2pq+(pq-2p-q).$$
Ker je $p\ge3$ in $q\ge5$, je $pq-2p-q=p(q-2)-q\ge3(q-2)-q=2q-6>0$. Elementov bi bilo več kot $2pq$, kar ni mogoče. Zato je $n_q=1$ ali $n_p=1$ in $G$ ima pravo netrivialno edinko.
=== 4 | Pravilno ali nepravilno
Za vsako trditev ugotovi, ali je pravilna, in odgovor utemelji.

(a) Obstajata dve neizomorfni komutativni grupi reda 30.

(b) Obstajata dve grupi reda 60, katerih 2-Sylowki nista izomorfni.

(c) Obstaja delovanje grupe $\mathbb Z_8$ na množici velikosti 8 brez fiksnih točk.

(d) Vsaka grupa reda 80 ima podgrupo reda 4.

(e) Normalizator podgrupe $\langle(1\,2\,4)\rangle$ v $S_4$ je podgrupa reda 6.
--- namig
Pri (e) uporabi zvezo $n_p=[G:N_G(H)]$.
--- resitev
(a) **Nepravilna.** $30=2\cdot3\cdot5$, vsi eksponenti so 1. Po [[izreku 2.6]] je edina komutativna grupa $\mathbb Z_2\times\mathbb Z_3\times\mathbb Z_5\cong\mathbb Z_{30}$.

(b) **Pravilna.** $60=2^2\cdot15$, 2-Sylowke so reda 4. V $\mathbb Z_{60}$ je 2-Sylowka $\langle15\rangle\cong\mathbb Z_4$. V $\mathbb Z_2\times\mathbb Z_{30}$ elementa reda 4 ni, zato je 2-Sylowka izomorfna $\mathbb Z_2\times\mathbb Z_2$.

(c) **Pravilna.** Levo regularno delovanje $g\bullet x=g+x$ na $X=\mathbb Z_8$. Element 1 premakne vsako točko, zato fiksnih točk ni.

(d) **Pravilna.** $80=2^4\cdot5$, zato po [[1. izreku Sylowa 4.6]] obstaja podgrupa reda $2^2=4$.

(e) **Pravilna.** $H=\langle(1\,2\,4)\rangle$ je 3-Sylowka grupe $S_4$, ker je $24=8\cdot3$. V $S_4$ je 8 elementov reda 3, zato je $n_3=4$. Po [[izreku 4.8]] je $4=[S_4:N_{S_4}(H)]$, torej $|N_{S_4}(H)|=\frac{24}4=6$.
=== d1 | Sylowke direktnega produkta
Naj bosta $H,K$ končni grupi, $G=H\times K$ in $p$ praštevilo. Naj bosta $\pi_H,\pi_K$ projekciji.

(a) Dokaži: če je $P$ $p$-Sylowka grupe $H$ in $Q$ $p$-Sylowka grupe $K$, je $P\times Q$ $p$-Sylowka grupe $G$.

(b) Naj bo $S$ poljubna $p$-Sylowka grupe $G$. Pokaži, da je $S=\pi_H(S)\times\pi_K(S)$ in da sta projekciji $p$-Sylowki.

(c) Dokaži $n_p(G)=n_p(H)\cdot n_p(K)$.

(d) Določi $n_2,n_3,n_5$ za $S_3\times S_3$ in $D_5\times A_4$.
--- namig
Primerjaj rede: $|H|=p^am$, $|K|=p^bm'$. Kako velika je lahko $p$-podgrupa?
--- resitev
Pišimo $|H|=p^am$ in $|K|=p^bm'$, kjer $p\nmid m,m'$. Če $p$ ne deli reda grupe, za njeno $p$-Sylowko štejemo trivialno podgrupo in $n_p=1$.

(a) $P\times Q$ je podgrupa reda $p^ap^b=p^{a+b}$. Ker je $|G|=p^{a+b}mm'$ in $p\nmid mm'$, je to $p$-Sylowka.

(b) Projekciji sta homomorfizma, zato sta $\pi_H(S)$ in $\pi_K(S)$ podgrupi. Po [[izreku 1.5]] njun red deli $|S|=p^{a+b}$, zato sta $p$-podgrupi in imata največ $p^a$ oziroma $p^b$ elementov. Za $(h,k)\in S$ je $h\in\pi_H(S)$ in $k\in\pi_K(S)$, zato je $S\le\pi_H(S)\times\pi_K(S)$. Sledi
$$p^{a+b}=|S|\le|\pi_H(S)|\cdot|\pi_K(S)|\le p^ap^b.$$
Povsod velja enakost, zato je $S=\pi_H(S)\times\pi_K(S)$, projekciji pa imata red $p^a$ in $p^b$, torej sta $p$-Sylowki.

(c) Po (a) in (b) je $(P,Q)\mapsto P\times Q$ bijekcija med pari $p$-Sylowk grup $H,K$ in $p$-Sylowkami grupe $G$.

(d) **$S_3\times S_3$** (red 36). $n_2(S_3)=3$ in $n_3(S_3)=1$, zato je $n_2=9$, $n_3=1$. Število 5 ne deli 36, zato netrivialnih 5-Sylowk ni (po dogovoru $n_5=1$).

**$D_5\times A_4$** (red 120).

- $n_2(D_5)=5$ (pet zrcaljenj), $n_2(A_4)=1$, zato $n_2=5$.
- $3\nmid|D_5|$, $n_3(A_4)=4$, zato $n_3=1\cdot4=4$.
- $n_5(D_5)=1$, $5\nmid|A_4|$, zato $n_5=1$.
=== d2 | Grupa reda $pqr$ ni enostavna
Naj bodo $p<q<r$ praštevila in $|G|=pqr$. Predpostavi, da je $G$ enostavna.

(a) Pokaži $n_r=pq$.

(b) Pokaži $n_q\ge r$ in $n_p\ge q$.

(c) Preštej elemente redov $p,q,r$ in pridi v protislovje.

(d) Sklepaj, da nobena grupa reda 105 ali 1001 ni enostavna.
--- namig
V enostavni grupi nobeno od števil $n_p,n_q,n_r$ ne more biti 1.
--- resitev
Če bi bilo katero od števil $n_p,n_q,n_r$ enako 1, bi bila ustrezna Sylowka po [[izreku 4.7]] prava netrivialna edinka. V enostavni grupi so torej vsa večja od 1. Uporabimo [[izrek 4.8]].

(a) $n_r\in\{p,q,pq\}$ in $n_r\equiv1\pmod r$. Ker je $1<p<q<r$, $p$ in $q$ ne dasta ostanka 1. Zato je $n_r=pq$.

(b) $n_q\in\{p,r,pr\}$ in $n_q\equiv1\pmod q$. Ker je $1<p<q$, $p$ odpade in $n_q\ge r$. Število $n_p$ je delitelj števila $qr$, večji od 1, zato je $n_p\ge q$.

(c) Sylowke so praštevilskih redov in se sekajo trivialno. Elementov reda $r$ je $pq(r-1)$, reda $q$ vsaj $r(q-1)$, reda $p$ vsaj $q(p-1)$. Skupaj z nevtralnim:
$$pqr\ge1+pq(r-1)+r(q-1)+q(p-1)=pqr+(r-1)(q-1).$$
Sledi $(r-1)(q-1)\le0$, kar ni res. Torej $G$ ni enostavna.

(d) $105=3\cdot5\cdot7$ in $1001=7\cdot11\cdot13$ sta produkta treh različnih praštevil, zato po dokazanem nobena grupa teh redov ni enostavna.
=== d3 | Normalizator Sylowke
Naj bo $G$ končna grupa in $P$ njena $p$-Sylowka.

(a) Pokaži, da je $P$ edina $p$-Sylowka grupe $N_G(P)$.

(b) Dokaži $n_p(G)=[G:N_G(P)]$.

(c) Pokaži $N_G(N_G(P))=N_G(P)$.

(d) Določi $n_5(A_5)$ in s (b) izračunaj red normalizatorja $N_{A_5}(\langle(1\,2\,3\,4\,5)\rangle)$. Poišči vse njegove elemente. Kateri znani grupi je izomorfen?
--- namig
Pri (c) je $gPg^{-1}$ spet $p$-Sylowka grupe $N_G(P)$, nato uporabi (a).
--- resitev
(a) Po [[trditvi 4.4]] je $P\trianglelefteq N_G(P)\le G$. Največja potenca števila $p$, ki deli $|N_G(P)|$, je $|P|$, zato je $P$ $p$-Sylowka grupe $N_G(P)$. Ker je v njej edinka, je po [[izreku 4.7]] edina.

(b) $G$ deluje s konjugiranjem na množici vseh $p$-Sylowk. Po [[izreku 4.7]] je orbita ena sama in ima $n_p(G)$ elementov. Stabilizator točke $P$ je $\{g:gPg^{-1}=P\}=N_G(P)$. Po [[izreku 3.5]] je $n_p(G)=\frac{|G|}{|N_G(P)|}=[G:N_G(P)]$.

(c) Označimo $N=N_G(P)$. Vsebovanost $N\le N_G(N)$ je jasna. Naj bo $g\in N_G(N)$. Tedaj je $gPg^{-1}\le gNg^{-1}=N$ in $|gPg^{-1}|=|P|$, zato je $gPg^{-1}$ $p$-Sylowka grupe $N$. Po (a) je $gPg^{-1}=P$, torej $g\in N$.

(d) V $A_5$ je 24 elementov reda 5. Vsaka 5-Sylowka ima 5 elementov, od tega 4 reda 5, različne pa se sekajo trivialno. Zato je $n_5(A_5)=\frac{24}4=6$ in po (b) $|N|=\frac{60}6=10$.

Naj bo $\rho=(1\,2\,3\,4\,5)$. Normalizator vsebuje $\langle\rho\rangle$. Za $\tau=(2\,5)(3\,4)\in A_5$ je $\tau\rho\tau=(1\,5\,4\,3\,2)=\rho^{-1}$, zato je tudi $\tau\in N$. Deset elementov je:
$$\begin{gathered}\mathrm{id},\ (1\,2\,3\,4\,5),\ (1\,3\,5\,2\,4),\ (1\,4\,2\,5\,3),\ (1\,5\,4\,3\,2),\\(2\,5)(3\,4),\ (1\,3)(4\,5),\ (1\,5)(2\,4),\ (1\,2)(3\,5),\ (1\,4)(2\,3).\end{gathered}$$
Ker je $N=\langle\rho,\tau\rangle$ z $|\rho|=5$, $|\tau|=2$ in $\tau\rho\tau=\rho^{-1}$, je $N\cong D_5$.
`);

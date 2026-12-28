Vsebina.predavanje(4, 'Cauchyev izrek in izreki Sylowa', 'Kdaj podgrupe danega reda zagotovo obstajajo in koliko jih je.', String.raw`
V nekomutativni grupi podgrupa danega reda ne obstaja nujno. Za praštevilske potence pa obstoj lahko zagotovimo. Ključ so delovanja.

## 4.1 Cauchyev izrek

Množico fiksnih točk delovanja označimo z $\mathrm{Fix}_G(X)=\{x\in X: gx=x\text{ za vse }g\in G\}$. To so natanko orbite velikosti 1. Če so $x_1,\dots,x_t$ predstavniki preostalih orbit, je
$$|X|=|\mathrm{Fix}_G(X)|+|O(x_1)|+\cdots+|O(x_t)|.$$

::trditev 4.1
Naj bo $|G|=p^k$, kjer je $p$ praštevilo in $k\ge1$. Če $G$ deluje na končni neprazni množici $X$, je
$$|X|\equiv|\mathrm{Fix}_G(X)|\pmod p.$$
::

::dokaz
Po [[izreku 3.5]] velikost vsake orbite deli $p^k$, zato je potenca števila $p$. Orbite, ki niso fiksne točke, imajo velikost deljivo s $p$. V zgornji vsoti zato po modulu $p$ ostanejo samo fiksne točke.
::

::izrek 4.2 | Cauchy
Naj bo $G$ končna grupa in $p$ praštevilo, ki deli $|G|$. Tedaj $G$ vsebuje element reda $p$ in zato tudi podgrupo reda $p$.
::

::dokaz
Naj bo $X$ množica vseh $p$-teric $(g_1,\dots,g_p)$ s produktom $g_1g_2\cdots g_p=e$. Prvih $p-1$ elementov izberemo poljubno, zadnji je določen, zato je $|X|=|G|^{p-1}$ in $p$ deli $|X|$.

Grupa reda $p$ deluje na $X$ s cikličnim zamikom. Zamik ostane v $X$: če je $g_1(g_2\cdots g_p)=e$, je tudi $(g_2\cdots g_p)g_1=e$. Fiksne točke so $p$-terice $(g,g,\dots,g)$ z $g^p=e$.

Po [[trditvi 4.1]] je njihovo število deljivo s $p$. Ker je ena od njih $(e,\dots,e)$, obstaja vsaj še ena, torej $g\ne e$ z $g^p=e$. Ta ima red $p$.
::

::zgled
Grupa reda 60 ima elemente redov 2, 3 in 5. Izrek ne velja za sestavljene delitelje: v $A_5$, ki je reda 60, so edini redi elementov 1, 2, 3 in 5.
::

::def | $p$-grupa
Grupa je **$p$-grupa**, če je red vsakega njenega elementa potenca praštevila $p$.
::

::posledica 4.3
Končna grupa $G$ je $p$-grupa natanko tedaj, ko je $|G|=p^k$ za neki $k\ge0$.
::

::dokaz
Če je $|G|=p^k$, red elementa po [[izreku 1.3]] deli $p^k$. Obratno: če praštevilo $q$ deli $|G|$, po [[izreku 4.2]] obstaja element reda $q$, zato je $q$ potenca števila $p$, torej $q=p$.
::

## 4.2 Izreki Sylowa

::def | normalizator
**Normalizator** podgrupe $H$ v grupi $G$ je
$$N_G(H)=\{g\in G: gHg^{-1}=H\}.$$
::

::trditev 4.4
Normalizator $N_G(H)$ je podgrupa grupe $G$ in $H\trianglelefteq N_G(H)$. Če je $H\trianglelefteq K\le G$, je $K\le N_G(H)$. Zato je $H\trianglelefteq G$ natanko tedaj, ko je $N_G(H)=G$.
::

::dokaz
Velja $e\in N_G(H)$. Za $g_1,g_2\in N_G(H)$ je $(g_1g_2)H(g_1g_2)^{-1}=g_1Hg_1^{-1}=H$, iz $g_1Hg_1^{-1}=H$ pa sledi $H=g_1^{-1}Hg_1$. Preostalo je neposredno iz definicije edinke.
::

::domace
Normalizator je **največja podgrupa, v kateri je $H$ še edinka**.

Primer v $D_6$: za $H=\langle zr\rangle=\{\mathrm{id},zr\}$ je normalizator $\{\mathrm{id},zr,r^3,zr^4\}$. Podgrupa $H$ je v njem indeksa 2 in zato edinka, v celi $D_6$ pa ni, saj je $r\cdot zr\cdot r^{-1}=zr^{-1}\notin H$.
::

::zgled
Določimo normalizator podgrupe $H=\langle(1\,2\,3)\rangle$ v $A_4$. Velja
$$(1\,2)(3\,4)\,(1\,2\,3)\,(1\,2)(3\,4)=(1\,4\,2)\notin H,$$
zato $N_{A_4}(H)\ne A_4$. Ker je $H\le N_{A_4}(H)$, je red normalizatorja 3 ali 6. Podgrupe reda 6 v $A_4$ ni, zato je $N_{A_4}(H)=H$.
::

::lema 4.5
Naj bo $G$ končna grupa in $H\le G$ $p$-grupa. Tedaj je
$$[N_G(H):H]\equiv[G:H]\pmod p.$$
::

::dokaz
Naj $H$ deluje na množici $X=G/H$ z $h\bullet gH=hgH$. Odsek $gH$ je fiksna točka natanko tedaj, ko je $g^{-1}hg\in H$ za vse $h\in H$, kar pomeni $g\in N_G(H)$. Fiksnih točk je torej $[N_G(H):H]$, točk pa $[G:H]$. Uporabimo [[trditev 4.1]].
::

V nadaljevanju naj bo $|G|=mp^n$, kjer je $p$ praštevilo, $n\ge1$ in $p\nmid m$.

::izrek 4.6 | 1. izrek Sylowa
Grupa $G$ reda $mp^n$ ima za vsak $1\le k\le n$ podgrupo reda $p^k$. Vsaka podgrupa reda $p^k$ s $k<n$ je edinka v neki podgrupi reda $p^{k+1}$.
::

::dokaz
Za $k=1$ je to [[izrek 4.2]]. Naj bo $|H|=p^k$ in $k<n$. Tedaj $p$ deli $[G:H]$ in po [[lemi 4.5]] tudi $[N_G(H):H]$. Po Cauchyevem izreku ima $N_G(H)/H$ podgrupo $K$ reda $p$. Njena praslika v $N_G(H)$ je podgrupa reda $p^{k+1}$, ki vsebuje $H$ kot edinko.
::

::def | $p$-Sylowka
Podgrupa reda $p^n$ grupe $G$ reda $mp^n$ (kjer $p\nmid m$) se imenuje **$p$-Sylowka**. Število vseh $p$-Sylowk označimo z $n_p(G)$ ali $n_p$.
::

::izrek 4.7 | 2. izrek Sylowa
Poljubni $p$-Sylowki $H_1$ in $H_2$ grupe $G$ sta konjugirani: obstaja $g\in G$, da je $H_2=gH_1g^{-1}$. Zato je $p$-Sylowka edinka natanko tedaj, ko je edina, torej ko je $n_p=1$.
::

::dokaz
Naj $H_2$ deluje na $X=G/H_1$ z množenjem z leve. Ker $p$ ne deli $|X|=m$, po [[trditvi 4.1]] obstaja fiksna točka $gH_1$. Tedaj je $g^{-1}H_2g\subseteq H_1$, zaradi enake moči pa $H_2=gH_1g^{-1}$.

Če je $H$ edinka, je vsaka druga $p$-Sylowka $gHg^{-1}=H$. Če je $H$ edina, je $gHg^{-1}$ podgrupa istega reda, torej $gHg^{-1}=H$ za vsak $g$.
::

::izrek 4.8 | 3. izrek Sylowa
Za število $p$-Sylowk velja
$$n_p\equiv1\pmod p\qquad\text{in}\qquad n_p=[G:N_G(H)],$$
kjer je $H$ poljubna $p$-Sylowka. Zato $n_p$ deli $[G:H]=m$.
::

::dokaz
Naj $H$ deluje s konjugiranjem na množici $X$ vseh $p$-Sylowk. Če je $K$ fiksna točka, je $H\le N_G(K)$. Tedaj sta $H$ in $K$ $p$-Sylowki grupe $N_G(K)$, v kateri je $K$ edinka, zato je po [[izreku 4.7]] $H=K$. Fiksna točka je ena sama in po [[trditvi 4.1]] je $n_p\equiv1\pmod p$.

Če na $X$ s konjugiranjem deluje cela $G$, je po [[izreku 4.7]] orbita ena, stabilizator točke $H$ pa je $N_G(H)$. Po [[izreku 3.5]] je $n_p=[G:N_G(H)]$, ta indeks pa deli $[G:H]$.
::

::domace
Trije izreki odgovorijo na tri vprašanja. **Ali obstaja?** Da, za vsako praštevilsko potenco, ki deli red. **Kako so si podobne?** Največje so si med seboj konjugirane, torej izomorfne. **Koliko jih je?** Število mora deliti $m$ in dati ostanek 1 pri deljenju s $p$.

Primer: $|G|=20=4\cdot5$. Za $n_5$ so delitelji števila 4 enaki $1,2,4$, ostanek 1 pri deljenju s 5 pa da samo 1. Zato ima **vsaka** grupa reda 20 natanko eno podgrupo reda 5 in ta je edinka.
::

::postopek | Sylowov račun.
1. Razcepi $|G|$ na praštevilske potence.
2. Za vsak $p$ zapiši delitelje števila $m=|G|/p^n$ in obdrži tiste, ki so $\equiv1\pmod p$.
3. Če ostane samo 1, je $p$-Sylowka edinka.
4. Sicer štej elemente. Različni Sylowki **praštevilskega** reda $p$ se sekata samo v $e$, zato dajo $n_p\cdot(p-1)$ elementov reda $p$.
::

@@sylow

::zgled | Edina grupa reda 15 je $\mathbb Z_{15}$.
$15=3\cdot5$. Velja $n_3\mid5$ in $n_3\equiv1\pmod3$, zato $n_3=1$. Podobno $n_5\mid3$ in $n_5\equiv1\pmod5$, zato $n_5=1$. Elementa reda 3 sta torej dva, elementi reda 5 štirje, nevtralni je eden. Ostane $15-1-2-4=8$ elementov, ki so po [[izreku 1.3]] lahko le še reda 15. Grupa je ciklična.
::

::zgled | Vsaka grupa reda 12 ima pravo netrivialno edinko.
Velja $n_2\in\{1,3\}$ in $n_3\in\{1,4\}$. Če je $n_3=1$, je 3-Sylowka edinka. Naj bo $n_3=4$. Štiri 3-Sylowke dajo $4\cdot2=8$ elementov reda 3. Ostanejo štirje elementi, ki sestavljajo edino 2-Sylowko, zato je edinka ta.
::

::opomba | Pogosta napaka.
Pri 2-Sylowkah reda 4 ne smeš sklepati, da se sekajo trivialno. Presek je lahko reda 2, saj 2 deli 4. Štetje deluje samo za Sylowke praštevilskega reda.
::

::preveri
Kaj povedo izreki Sylowa o številu 7-Sylowk v grupi reda 56?
---
$56=8\cdot7$. $n_7$ deli 8 in je $\equiv1\pmod7$. Delitelja 2 in 4 odpadeta, zato je $n_7\in\{1,8\}$.
::
`);

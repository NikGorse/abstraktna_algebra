Vsebina.predavanje(10, 'Razširitve polj in konstrukcije z ravnilom in šestilom', 'Algebraični elementi, stopnja razširitve in trije klasični nerešljivi problemi.', String.raw`
## 10.1 Razširitve polj

::def | razširitev polja
Polje $E$ je **razširitev** polja $F$, če je $F\subseteq E$ in sta operaciji v $F$ podedovani iz $E$.
::

::izrek 10.1 | Kronecker
Naj bo $F$ polje in $f(x)\in F[x]$ nekonstanten. Obstajata razširitev $E$ polja $F$ in $\alpha\in E$, da je $f(\alpha)=0$.
::

::dokaz
Naj bo $g(x)$ nerazcepen faktor polinoma $f(x)$ ([[izrek 9.11]]). Po [[izreku 9.8]] in [[izreku 9.3]] je $E=F[x]/(g(x))$ polje. Konstante se vanj vložijo injektivno, zato $F$ obravnavamo kot podpolje. Za $\alpha=x+(g(x))$ je $g(\alpha)=g(x)+(g(x))=0$.
::

::domace
Če enačba nima rešitve, si jo **izmislimo** in preverimo, da se nič ne podre.

Primer: $x^2+1=0$ v $\mathbb R$ nima rešitve. V $\mathbb R[x]/(x^2+1)$ jo ima, namreč razred polinoma $x$. Imenujemo ga $i$ in dobimo $\mathbb C$.
::

::izrek 10.2 | osnovni izrek algebre
Vsak nekonstanten polinom iz $\mathbb C[x]$ ima ničlo v $\mathbb C$. Zato se nad $\mathbb C$ razcepi na linearne faktorje.
::

Dokaz potrebuje orodja analize, zato ga izpustimo (izpusti ga tudi skripta).

::def | algebraičen in transcendenten element
Naj bo $E$ razširitev polja $F$. Element $\alpha\in E$ je **algebraičen nad $F$**, če je ničla kakega nekonstantnega polinoma iz $F[x]$. Sicer je **transcendenten nad $F$**.
::

::zgled
Število $\alpha=\sqrt{1+\sqrt{1+\sqrt2}}$ je algebraično nad $\mathbb Q$. Iz $\alpha^2-1=\sqrt{1+\sqrt2}$ sledi $(\alpha^2-1)^2-1=\sqrt2$, torej $\alpha^4-2\alpha^2=\sqrt2$. Kvadriramo in dobimo $\alpha^8-4\alpha^6+4\alpha^4-2=0$.

Števili $\pi$ in $e$ sta transcendentni nad $\mathbb Q$. Nad $\mathbb R$ sta algebraični, saj je $\pi$ ničla polinoma $x-\pi\in\mathbb R[x]$.
::

::izrek 10.3
Naj bo $E$ razširitev polja $F$ in $\alpha\in E$. Element $\alpha$ je transcendenten nad $F$ natanko tedaj, ko je evaluacija $\phi_\alpha:F[x]\to E$ injektivna.
::

::dokaz
$\phi_\alpha$ je injektivna natanko tedaj, ko je njeno jedro $\{0\}$, to je, ko je $f(\alpha)\ne0$ za vsak neničelni $f\in F[x]$.
::

::izrek 10.4
Naj bo $\alpha\in E$ algebraičen nad $F$. Obstaja polinom $f(x)\in F[x]$, ki je nerazcepen nad $F$ in $f(\alpha)=0$. Do množenja s konstanto je enolično določen in deli vsak polinom $g(x)\in F[x]$, za katerega je $g(\alpha)=0$.
::

::dokaz
Jedro $\mathrm{Ker}(\phi_\alpha)$ je neničelen pravi ideal, po [[izreku 9.7]] je enak $(q(x))$. Naj bo $h(\alpha)=0$ za nekonstanten $h$. V faktorizaciji polinoma $h$ na nerazcepne faktorje je vsaj eden, $f$, z $f(\alpha)=0$. Ker $q\mid f$ in je $f$ nerazcepen, sta asociirana, zato je $\mathrm{Ker}(\phi_\alpha)=(f)$.
::

::def | minimalni polinom
Polinom iz [[izreka 10.4]] z vodilnim koeficientom 1 je **minimalni polinom** elementa $\alpha$ nad $F$. Najmanjše podpolje polja $E$, ki vsebuje $F$ in $\alpha$, označimo z $F(\alpha)$. Razširitev oblike $E=F(\alpha)$ je **enostavna**.
::

Za algebraičen $\alpha$ z minimalnim polinomom $f$ velja $F(\alpha)\cong F[x]/(f(x))$.

::izrek 10.5
Naj bo $\alpha\in E$ algebraičen nad $F$ in $n$ stopnja njegovega minimalnega polinoma. Vsak element polja $F(\alpha)$ ima enoličen zapis
$$a_0+a_1\alpha+\cdots+a_{n-1}\alpha^{n-1},\qquad a_i\in F.$$
::

::dokaz
Vsak element je $g(\alpha)$ za neki $g\in F[x]$. Delimo $g=qf+r$ in dobimo $g(\alpha)=r(\alpha)$, $r=0$ ali $\deg r<n$. Če bi bila zapisa dva, bi bila njuna razlika neničelen polinom stopnje manj kot $n$ z ničlo $\alpha$, kar nasprotuje [[izreku 10.4]].
::

::posledica 10.6
Naj bo $n$ stopnja minimalnega polinoma elementa $\alpha$ nad $F$. Tedaj je $F(\alpha)$ $n$-razsežen vektorski prostor nad $F$ z bazo $1,\alpha,\dots,\alpha^{n-1}$. Če je $|F|=m$, je $|F(\alpha)|=m^n$. Vsak $\beta\in F(\alpha)$ je algebraičen nad $F$ s stopnjo največ $n$.
::

::dokaz
Prvo je [[izrek 10.5]] v jeziku linearne algebre. Za $\beta\in F(\alpha)$ je $n+1$ vektorjev $1,\beta,\dots,\beta^n$ linearno odvisnih, zato je $\beta$ ničla neničelnega polinoma stopnje največ $n$.
::

::def | stopnja razširitve
Razsežnost polja $E$ kot vektorskega prostora nad $F$ je **stopnja razširitve** $[E:F]$. Če je končna, je $E$ **končna razširitev**. Razširitev je **algebraična**, če je vsak njen element algebraičen nad $F$.
::

::trditev 10.7
Za končno razširitev $E$ polja $F$ je $E=F$ natanko tedaj, ko je $[E:F]=1$.
::

::dokaz
Enorazsežen prostor, ki vsebuje $F$, je enak $F$.
::

::izrek 10.8
Vsaka končna razširitev je algebraična.
::

::dokaz
Pri $[E:F]=n$ so za vsak $\beta\in E$ elementi $1,\beta,\dots,\beta^n$ linearno odvisni nad $F$. To da polinom z ničlo $\beta$.
::

::izrek 10.9
Naj bo $E$ končna razširitev polja $F$ in $K$ končna razširitev polja $E$. Tedaj je
$$[K:F]=[K:E]\cdot[E:F].$$
::

::dokaz
Naj bo $\{\alpha_i\}$ baza za $K$ nad $E$ in $\{\beta_j\}$ baza za $E$ nad $F$. Pokažemo, da je $\{\alpha_i\beta_j\}$ baza za $K$ nad $F$. Vsak $k\in K$ je $\sum a_i\alpha_i$ z $a_i\in E$, vsak $a_i$ pa $\sum_j b_{ij}\beta_j$ z $b_{ij}\in F$, zato produkti razpenjajo $K$. Če je $\sum_{i,j}b_{ij}\alpha_i\beta_j=0$, je po neodvisnosti $\alpha_i$ $\sum_jb_{ij}\beta_j=0$ za vsak $i$ in nato $b_{ij}=0$.
::

::posledica 10.10
Naj bo $\alpha$ algebraičen nad $F$ in $\beta\in F(\alpha)$. Tedaj stopnja minimalnega polinoma za $\beta$ deli stopnjo minimalnega polinoma za $\alpha$.
::

::dokaz
$F\subseteq F(\beta)\subseteq F(\alpha)$, zato je po [[izreku 10.9]] $[F(\alpha):F]=[F(\alpha):F(\beta)]\cdot[F(\beta):F]$.
::

::domace
Stopnja pove, koliko »koordinat« potrebuješ za zapis elementa. Pri razširitvah v nadstropjih se koordinate **množijo**.

Primer: $\mathbb Q(\sqrt2)$ ima nad $\mathbb Q$ bazo $1,\sqrt2$, torej stopnjo 2. Ker 3 ne deli 2, v $\mathbb Q(\sqrt2)$ zagotovo ni števila $\sqrt[3]2$, ki ima stopnjo 3. Računati ni treba nič.
::

::zgled
Določimo $d=[\mathbb Q(\sqrt3,\sqrt[3]3):\mathbb Q]$. Polinoma $x^2-3$ in $x^3-3$ sta po [[izreku 8.10]] ($p=3$) nerazcepna, zato je $[\mathbb Q(\sqrt3):\mathbb Q]=2$ in $[\mathbb Q(\sqrt[3]3):\mathbb Q]=3$. Po [[izreku 10.9]] $2\mid d$ in $3\mid d$. Hkrati je $d\le2\cdot3$, zato je $d=6$.
::

::zgled
Pokažimo $\mathbb Q(\sqrt2,\sqrt3)=\mathbb Q(\sqrt2+\sqrt3)$. Vsebovanost $\supseteq$ je jasna. Naj bo $\alpha=\sqrt2+\sqrt3$. Tedaj je $\alpha^3=11\sqrt2+9\sqrt3$, zato je $\frac12(\alpha^3-9\alpha)=\sqrt2\in\mathbb Q(\alpha)$ in $\sqrt3=\alpha-\sqrt2\in\mathbb Q(\alpha)$.

Ker $\sqrt3\notin\mathbb Q(\sqrt2)$, je stopnja razširitve $2\cdot2=4$. Minimalni polinom števila $\alpha$ je $x^4-10x^2+1$.
::

::izrek 10.11
Algebraična razširitev $E$ polja $F$ je končna natanko tedaj, ko je $E=F(\alpha_1,\dots,\alpha_n)$ za neke $\alpha_1,\dots,\alpha_n\in E$.
::

::dokaz
Če je $E$ končna in $E\ne F$, dodamo $\alpha_1\in E\setminus F$. Stopnja $[E:F(\alpha_1)]$ je manjša od $[E:F]$, zato se postopek konča. Obratno: vsak algebraičen $\alpha_i$ prispeva končno stopnjo, te se po [[izreku 10.9]] množijo.
::

## 10.2 Konstrukcije z ravnilom in šestilom

::def | konstruktibilno število
Dana je enotska daljica. Realno število $\alpha$ je **konstruktibilno**, če lahko z ravnilom (brez merila) in šestilom konstruiramo daljico dolžine $|\alpha|$. Množico vseh konstruktibilnih števil označimo z $\mathcal F$.
::

::lema 10.12
Množica $\mathcal F$ vsebuje vsa cela števila.
::

::dokaz
Enoto s šestilom zaporedoma nanašamo na poltrak. Predznak na konstruktibilnost ne vpliva.
::

::izrek 10.13
Če sta $\alpha,\beta\in\mathcal F$, so v $\mathcal F$ tudi $\alpha+\beta$, $\alpha-\beta$, $\alpha\beta$ in (za $\beta\ne0$) $\alpha/\beta$.
::

::dokaz
Vsoto in razliko dobimo z nanašanjem na poltrak. Za produkt vzamemo poltraka iz $A$, na prvem točki $B,C$ z $|AB|=1$, $|AC|=\alpha$, na drugem $D$ z $|AD|=\beta$. Vzporednica premici $BD$ skozi $C$ seka drugi poltrak v $E$. Iz podobnosti sledi $|AE|=\alpha\beta$. Za količnik zamenjamo vlogi: $|AC|=\beta$, $|AD|=\alpha$, vzporednica premici $CD$ skozi $B$ da $|AE|=\alpha/\beta$.
::

::posledica 10.14
$\mathcal F$ je podpolje polja $\mathbb R$ in vsebuje $\mathbb Q$.
::

::dokaz
Sledi iz [[izreka 10.13]] in [[leme 10.12]].
::

::izrek 10.15
$\mathcal F$ sestavljajo natanko realna števila, ki jih iz racionalnih dobimo s končno mnogo seštevanji, odštevanji, množenji, deljenji in kvadratnimi korenjenji (nenegativnih števil).
::

::dokaz
Nove točke dobimo kot presečišča premic in krožnic. Njihove enačbe so linearne ali oblike $x^2+y^2+ax+by+c=0$, zato so koordinate presečišč rešitve linearnih ali kvadratnih enačb.

Obratno znamo konstruirati $\sqrt\alpha$ za $\alpha>0$: narišemo daljico $AB$ s točko $O$, $|OA|=\alpha$, $|OB|=1$, in polkrog s premerom $AB$. Pravokotnica v $O$ seka polkrog v $C$. Po Talesovem izreku sta trikotnika $OAC$ in $OCB$ podobna, zato je $|OC|^2=\alpha$.
::

::posledica 10.16
Če je $\beta$ konstruktibilno, je $[\mathbb Q(\beta):\mathbb Q]=2^k$ za neki $k\ge0$.
::

::dokaz
Po [[izreku 10.15]] do $\beta$ pridemo z verigo razširitev, vsaka je stopnje 1 ali 2. Celotna stopnja je po [[izreku 10.9]] potenca števila 2, $[\mathbb Q(\beta):\mathbb Q]$ pa jo deli.
::

::domace
Ravnilo in šestilo znata samo $+,-,\cdot,:$ in $\sqrt{\ }$. Vsak kvadratni koren lahko stopnjo podvoji. S podvajanjem nikoli ne prideš do 3.

**Pozor na smer:** iz stopnje $2^k$ ne sledi, da je število konstruktibilno. Posledica služi samo za dokaz, da nekaj **ni** konstruktibilno.
::

::posledica 10.17 | podvojitev kocke
Z ravnilom in šestilom v splošnem ni mogoče konstruirati roba kocke z dvakratno prostornino.
::

::dokaz
Pri robu 1 potrebujemo $b$ z $b^3=2$. Polinom $x^3-2$ je po [[izreku 8.10]] ($p=2$) nerazcepen nad $\mathbb Q$, zato je $[\mathbb Q(b):\mathbb Q]=3$, kar ni potenca števila 2. Po [[posledici 10.16]] $b$ ni konstruktibilen.
::

::posledica 10.18 | tretjinjenje kota
Z ravnilom in šestilom v splošnem ni mogoče kota razdeliti na tri enake dele.
::

::dokaz
Kot $\beta$ je konstruktibilen natanko tedaj, ko je konstruktibilno število $|\cos\beta|$. Vzemimo kot $\frac\pi3$. Njegova tretjina bi dala $\beta=\cos\frac\pi9$. Iz $\cos3\gamma=4\cos^3\gamma-3\cos\gamma$ sledi $\frac12=4\beta^3-3\beta$, torej je $\beta$ ničla polinoma $8x^3-6x-1$.

Po [[posledici 8.9]] so kandidati za racionalne ničle $\pm1,\pm\frac12,\pm\frac14,\pm\frac18$. Nobeden ni ničla, zato je polinom po [[izreku 8.7]] nerazcepen in $[\mathbb Q(\beta):\mathbb Q]=3$.
::

::posledica 10.19 | kvadratura kroga
Z ravnilom in šestilom v splošnem ni mogoče konstruirati kvadrata z enako ploščino kot dani krog.
::

::dokaz
Za krog s polmerom 1 bi potrebovali stranico $\sqrt\pi$, s tem pa bi bilo konstruktibilno tudi $\pi$. Ker je $\pi$ transcendentno, $\mathbb Q(\pi)$ ni končna razširitev, kar nasprotuje [[posledici 10.16]].
::

::preveri
Ali je število $\sqrt[4]2$ konstruktibilno?
---
Da. $\sqrt[4]2=\sqrt{\sqrt2}$, torej ga dobimo z dvema kvadratnima korenjenjema in po [[izreku 10.15]] je konstruktibilno.
::
`);

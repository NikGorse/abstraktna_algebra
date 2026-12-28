Vsebina.predavanje(1, 'Ponovitev osnovnih pojmov', 'Grupe, podgrupe, edinke, kvocientne grupe in izomorfizmi.', String.raw`
## 1.1 Pojem grupe in nekatere družine

::def | grupa
Naj bo $G$ neprazna množica in $\cdot$ dvočlena operacija na $G$. Par $(G,\cdot)$ je **grupa**, če velja:

- operacija je asociativna: $(ab)c=a(bc)$ za vse $a,b,c\in G$;
- obstaja **nevtralni element** $e\in G$, za katerega je $ea=ae=a$ za vsak $a\in G$;
- vsak $a\in G$ ima **inverz**: obstaja $b\in G$, za katerega je $ab=ba=e$.

Če je še $ab=ba$ za vsaka $a,b\in G$, je grupa **komutativna**.
::

::domace
Grupa je sistem potez, v katerem lahko poteze **sestavljaš**, imaš potezo **ne naredi nič** in lahko vsako potezo **razveljaviš**.

Primer: vrtenje kvadrata za $90^\circ$. Dva zasuka dasta zasuk za $180^\circ$ (sestavljanje), zasuk za $0^\circ$ ne naredi nič, zasuk za $90^\circ$ pa razveljaviš z zasukom za $270^\circ$. Z računom: $1+3=0$ v $\mathbb Z_4$.
::

@@aksiomi

::trditev 1.1
Naj bo $G$ grupa. Tedaj velja:

- V $G$ obstaja natanko en nevtralni element. To je hkrati edini element z lastnostjo $x^2=x$.
- Vsak $g\in G$ ima natanko en inverz, zato ga lahko označimo z $g^{-1}$.
- Veljata pravili krajšanja: iz $ab=ac$ sledi $b=c$ in iz $ba=ca$ sledi $b=c$.
::

::dokaz
Če sta $e$ in $f$ nevtralna elementa, je $e=ef=f$. Če je $x^2=x$, enakost pomnožimo z inverzom elementa $x$ in dobimo $x=e$.

Če sta $h$ in $k$ inverza elementa $g$, je $h=he=h(gk)=(hg)k=ek=k$.

Iz $ab=ac$ z množenjem z $a^{-1}$ z leve dobimo $b=c$. Krajšanje z desne je podobno.
::

::def | red
**Red grupe** $|G|$ je število njenih elementov. **Red elementa** $g$, oznaka $|g|$, je najmanjše naravno število $n$, za katero je $g^n=e$. Če takega števila ni, ima $g$ neskončen red.
::

::zgled
V $\mathbb Z_{12}$ (operacija je seštevanje) ima element $8$ red $3$: $8\ne0$, $8+8=4\neq0$ in $8+8+8=24=0$. Splošno je red elementa $k$ v $\mathbb Z_n$ enak $\dfrac{n}{D(n,k)}$; tukaj $\dfrac{12}{D(12,8)}=\dfrac{12}{4}=3$.
::

::def | zaporedje redov
**Zaporedje redov** končne grupe $G$ je $m_1,m_2,m_3,\dots$, kjer je $m_i$ število elementov reda $i$. Zapišemo ga do zadnjega neničelnega člena.
::

::domace
Zaporedje redov je osebna izkaznica grupe. Izomorfni grupi imata vedno enako izkaznico, zato različni izkaznici takoj dokažeta, da grupi **nista** izomorfni.

Primer: $\mathbb Z_4$ ima zaporedje $1,1,0,2$, $\mathbb Z_2\times\mathbb Z_2$ pa $1,3$. Pozor: obratno ne velja. Pri redu 16 obstajata neizomorfni grupi z enakim zaporedjem.
::

### Znane družine grup

| Grupa | Elementi in operacija | Red |
|---|---|---|
| $\mathbb Z_n$ | ostanki pri deljenju z $n$, seštevanje po modulu $n$ | $n$ |
| $S_n$ | vse permutacije množice $\{1,\dots,n\}$, kompozicija | $n!$ |
| $A_n$ | sode permutacije, kompozicija ($n\ge2$) | $n!/2$ |
| $D_n$ | simetrije pravilnega $n$-kotnika ($n\ge3$) | $2n$ |
| $GL(n,\mathbb F)$ | obrnljive matrike $n\times n$, množenje | $(q^n-1)(q^n-q)\cdots(q^n-q^{n-1})$ za $\lvert\mathbb F\rvert=q$ |
| $SL(n,\mathbb F)$ | matrike z determinanto 1 | $\lvert GL(n,\mathbb F)\rvert/(q-1)$ |
| $AGL_1(\mathbb F)$ | preslikave $t_{a,b}(x)=ax+b$, $a\ne0$, kompozicija | $q^2-q$ |

V diedrski grupi je $r$ zasuk reda $n$, $z$ pa zrcaljenje:
$$D_n=\langle r,z\mid r^n=z^2=\mathrm{id},\ zrz=r^{-1}\rangle=\{\mathrm{id},r,\dots,r^{n-1},z,zr,\dots,zr^{n-1}\}.$$

::opomba | Vrstni red množenja permutacij.
Kompozitume beremo **z desne proti levi**. Tako je $(1\,2\,3)(2\,3\,4)=(1\,2)(3\,4)$. Preverimo za 3: desna permutacija pošlje $3\mapsto4$, leva pusti $4$ pri miru, torej $3\mapsto4$.
::

@@permutacije

::preveri
Kakšen je red permutacije $(1\,2\,3)(4\,5)$ in ali je ta permutacija soda?
---
Red produkta disjunktnih ciklov je najmanjši skupni večkratnik dolžin: $v(3,2)=6$. Cikel dolžine 3 je soda, cikel dolžine 2 pa liha permutacija, zato je produkt lih.
::

## 1.2 Podgrupe, edinke, kvocienti in izomorfizmi

::def | podgrupa
Neprazna podmnožica $H$ grupe $G$ je **podgrupa**, oznaka $H\le G$, če je za isto operacijo tudi sama grupa.
::

::trditev 1.2
Neprazna podmnožica $H$ grupe $G$ je podgrupa natanko tedaj, ko velja:

- za vsaka $h_1,h_2\in H$ je $h_1h_2\in H$;
- za vsak $h\in H$ je $h^{-1}\in H$.

Pogoja lahko nadomestimo z enim: za vsaka $h_1,h_2\in H$ je $h_1h_2^{-1}\in H$.
::

::dokaz
Podgrupa očitno zadošča obema pogojema. Obratno: asociativnost se podeduje iz $G$, $H$ je zaprta za operacijo in inverze, zaradi $H\neq\emptyset$ pa za neki $h\in H$ velja $hh^{-1}=e\in H$.

Če velja en sam pogoj, z $h_1=h_2$ dobimo $e\in H$, z $h_1=e$ dobimo $h_2^{-1}\in H$, nato pa je $h_1h_2=h_1(h_2^{-1})^{-1}\in H$.
::

::def | generiranje
Najmanjšo podgrupo grupe $G$, ki vsebuje množico $M\subseteq G$, označimo z $\langle M\rangle$. Če je $G=\langle g\rangle$ za neki $g$, je $G$ **ciklična**, $g$ pa njen **generator**. Velja $|\langle g\rangle|=|g|$.
::

::opomba | Podgrupe ciklične grupe.
Podgrupa ciklične grupe je ciklična. Grupa $\mathbb Z_n$ ima za vsak delitelj $d$ števila $n$ natanko eno podgrupo reda $d$, namreč $\langle n/d\rangle$. Element $k$ generira $\mathbb Z_n$ natanko tedaj, ko je $D(n,k)=1$, zato je generatorjev $\varphi(n)$.
::

::def | odsek in indeks
Za $H\le G$ in $g\in G$ je $gH=\{gh: h\in H\}$ **levi odsek**, $Hg=\{hg:h\in H\}$ pa **desni odsek**. Množico vseh levih odsekov označimo z $G/H$. Število odsekov $[G:H]$ je **indeks** podgrupe $H$.
::

Velja $g_1H=g_2H$ natanko tedaj, ko je $g_1^{-1}g_2\in H$. Različna leva odseka sta disjunktna, vsi pa imajo $|H|$ elementov.

::izrek 1.3 | Lagrange
Naj bo $G$ končna grupa in $H\le G$. Tedaj je $[G:H]=\dfrac{|G|}{|H|}$. Torej red podgrupe deli red grupe.
::

::dokaz
Levi odseki razdelijo $G$ na $[G:H]$ paroma disjunktnih delov. Preslikava $h\mapsto gh$ je bijekcija $H\to gH$, zato ima vsak del $|H|$ elementov. Sledi $|G|=[G:H]\cdot|H|$.
::

Ker je $|g|=|\langle g\rangle|$, sledi tudi, da **red elementa deli red grupe**. Za element reda $r$ velja $g^j=e$ natanko tedaj, ko $r\mid j$.

::domace
Podgrupa razreže grupo na enako velike kose, kot čokolado na enake vrstice. Zato mora velikost kosa deliti velikost celote.

Primer: grupa reda 12 ne more imeti podgrupe reda 5 niti elementa reda 8. **Obratno pa ni zagotovljeno**: število 6 deli 12, vendar $A_4$ nima podgrupe reda 6.
::

::def | edinka
Podgrupa $H\le G$ je **edinka**, oznaka $H\trianglelefteq G$, če za vsak $g\in G$ velja $gHg^{-1}=H$.
::

::trditev 1.4
Za $H\le G$ so enakovredni pogoji:

- $H$ je edinka v $G$;
- za vsak $g\in G$ je $gH=Hg$;
- vsak levi odsek je enak kakemu desnemu odseku.
::

::dokaz
Iz $gHg^{-1}=H$ z množenjem z $g$ z desne dobimo $gH=Hg$ in obratno. Druga točka očitno da tretjo. Če je $g_1H=Hg_2$, je $g_1\in Hg_2$, zato je $Hg_2=Hg_1$ in $g_1H=Hg_1$.
::

V komutativni grupi je vsaka podgrupa edinka. V vsaki grupi je edinka tudi vsaka podgrupa **indeksa 2**: poleg $H$ obstaja le en levi in le en desni odsek, oba sta enaka $G\setminus H$.

Če je $H\trianglelefteq G$, je predpis $g_1H\cdot g_2H=g_1g_2H$ dobro definiran in $G/H$ postane grupa. Imenujemo jo **kvocientna grupa**.

::domace
Kvocientna grupa pomeni, da prenehaš ločevati elemente znotraj istega kosa. Ura je tak primer: 15. ura in 3. ura sta na številčnici isto, ker ju loči 12.

V $\mathbb Z_{12}$ vzemi $H=\{0,4,8\}$. Odseki so $H$, $1+H$, $2+H$, $3+H$ in računamo $(2+H)+(3+H)=5+H=1+H$. Dobimo grupo, ki deluje enako kot $\mathbb Z_4$.
::

@@odseki

::def | homomorfizem in izomorfizem
Preslikava $\varphi:G_1\to G_2$ med grupama je **homomorfizem**, če je $\varphi(gh)=\varphi(g)\varphi(h)$ za vsaka $g,h\in G_1$. Bijektiven homomorfizem je **izomorfizem**. Če obstaja, sta grupi **izomorfni**, $G_1\cong G_2$. Jedro in slika sta
$$\mathrm{Ker}(\varphi)=\{g\in G_1:\varphi(g)=e\},\qquad \mathrm{Im}(\varphi)=\{\varphi(g):g\in G_1\}.$$
::

Izomorfizem ohranja vse, kar se da povedati samo z operacijo: red elementov, komutativnost, cikličnost, število podgrup posameznega reda.

::izrek 1.5 | izrek o izomorfizmu
Naj bo $\varphi:G\to H$ homomorfizem grup. Tedaj je $\mathrm{Ker}(\varphi)\trianglelefteq G$, $\mathrm{Im}(\varphi)\le H$ in velja
$$G/\mathrm{Ker}(\varphi)\cong \mathrm{Im}(\varphi).$$
::

::dokaz
Označimo $K=\mathrm{Ker}(\varphi)$. Da sta $K$ in $\mathrm{Im}(\varphi)$ podgrupi, sledi iz [[trditve 1.2]]. Za $k\in K$ in $g\in G$ je $\varphi(gkg^{-1})=\varphi(g)\,e\,\varphi(g)^{-1}=e$, zato je $K$ edinka.

Definirajmo $\psi(gK)=\varphi(g)$. Velja $gK=g'K$ natanko tedaj, ko je $g^{-1}g'\in K$, to je, ko je $\varphi(g)=\varphi(g')$. Zato je $\psi$ dobro definirana in injektivna. Na $\mathrm{Im}(\varphi)$ je surjektivna, homomorfizem pa je, ker je tak $\varphi$.
::

::zgled | Uporaba izreka.
Naj bo $\varphi:\mathbb Z_{12}\to\mathbb Z_{8}$, $\varphi(x)=2x$. Predpis je dober, saj je $2\cdot12=24$ deljivo z 8. Jedro je $\{0,4,8\}$, slika $\{0,2,4,6\}$. Izrek pove $\mathbb Z_{12}/\{0,4,8\}\cong\{0,2,4,6\}\cong\mathbb Z_4$.
::

@@homomorfizmi

::preveri
Ali je lahko $S_3\cong\mathbb Z_6$? Obe grupi imata 6 elementov.
---
Ne. $\mathbb Z_6$ je komutativna, $S_3$ pa ne: $(1\,2)(1\,3)=(1\,3\,2)$ in $(1\,3)(1\,2)=(1\,2\,3)$.
::
`);

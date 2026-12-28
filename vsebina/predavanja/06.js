Vsebina.predavanje(6, 'Kolobarji: ponovitev osnovnih pojmov', 'Kolobar, podkolobar, ideal, kvocientni kolobar in delitelji niča.', String.raw`
## 6.1 Pojem kolobarja in nekatere družine

::def | kolobar
Neprazna množica $K$ z operacijama $+$ in $\cdot$ je **kolobar**, če velja:

- (K1) $(K,+)$ je komutativna grupa;
- (K2) operacija $\cdot$ je asociativna;
- (K3) veljata oba distributivnostna zakona: $a(b+c)=ab+ac$ in $(b+c)a=ba+ca$.

Če je tudi množenje komutativno, je kolobar **komutativen**. Nevtralni element za seštevanje je **ničla** $0$. Če obstaja nevtralni element za množenje, je to **enica** $1$ in govorimo o **kolobarju z enico**.
::

::domace
Kolobar je množica, v kateri lahko seštevaš, odštevaš in množiš po običajnih pravilih. **Deliti** morda ne moreš.

Primer: v $\mathbb Z$ gre $3+5$, $3-5$ in $3\cdot5$, deljenje $3:5$ pa nas vrže iz množice. V $\mathbb Q$ gre vse štiri, zato je $\mathbb Q$ polje.
::

::def | obrnljiv element, obseg, polje
Naj bo $K$ kolobar z enico. Element $a$ je **obrnljiv**, če obstaja $b\in K$, da je $ab=ba=1$. Množico obrnljivih elementov označimo s $K^*$. Netrivialen kolobar z enico, v katerem je $K^*=K\setminus\{0\}$, je **obseg**. Komutativen obseg je **polje**.
::

::trditev 6.1
Če je $K$ kolobar z enico, je $(K^*,\cdot)$ grupa.
::

::dokaz
Enica je obrnljiva, inverz obrnljivega elementa je obrnljiv, za $a,b\in K^*$ pa je $(ab)(b^{-1}a^{-1})=1=(b^{-1}a^{-1})(ab)$.
::

::trditev 6.2
V kolobarju $K$ za vsaka $a,b\in K$ velja:

- $0a=a0=0$;
- $(-a)b=a(-b)=-(ab)$;
- $(-a)(-b)=ab$.
::

::dokaz
Iz $0a=(0+0)a=0a+0a$ s krajšanjem v grupi $(K,+)$ sledi $0a=0$, podobno $a0=0$. Ker je $ab+(-a)b=(a-a)b=0$, je $(-a)b=-(ab)$, enako na drugi strani. Tretja točka: $(-a)(-b)=-(a(-b))=-(-(ab))=ab$.
::

### Znane družine kolobarjev

- $\mathbb Z_n$: seštevanje in množenje po modulu $n$. Komutativen kolobar z enico reda $n$.
- $K^{n\times n}$: matrike s koeficienti iz $K$. Za $n\ge2$ in kolobar $K\ne\{0\}$ z enico ni komutativen.
- $\mathrm{Fun}(X,K)$: funkcije $X\to K$ z operacijama po točkah.
- $\mathbb Z,\mathbb Q,\mathbb R,\mathbb C$: zadnji trije so polja.
- $K_1\times K_2$: direktni produkt z operacijama po komponentah.

## 6.2 Podkolobar, ideal in kvocientni kolobar

::def | podkolobar in ideal
Neprazna podmnožica $L$ kolobarja $K$ je **podkolobar**, če je za podedovani operaciji sama kolobar. Podkolobar $L$ je **ideal**, če za vsak $a\in K$ velja še $aL\subseteq L$ in $La\subseteq L$.
::

::trditev 6.3
Neprazna podmnožica $L$ kolobarja $K$ je podkolobar natanko tedaj, ko velja:

- (i) za vsaka $a,b\in L$ je $a-b\in L$;
- (ii) za vsaka $a,b\in L$ je $ab\in L$.

Če namesto (ii) velja močnejši pogoj

- (iii) za vsaka $a\in L$ in $b\in K$ sta $ab\in L$ in $ba\in L$,

je $L$ ideal.
::

::dokaz
Pogoj (i) po [[trditvi 1.2]] pove, da je $L$ podgrupa grupe $(K,+)$. Pogoj (ii) pove, da je $L$ zaprta za množenje. Asociativnost in distributivnost se podedujeta. Pogoj (iii) je definicija ideala.
::

::domace
Ideal **posrka** vse, kar množiš z njim. Podkolobar mora ostati zaprt le sam zase, ideal pa tudi, ko od zunaj pride poljuben element.

Primer: soda števila so ideal v $\mathbb Z$, saj je sodo krat karkoli spet sodo. $\mathbb Z$ je podkolobar v $\mathbb Q$, ni pa ideal: $1\in\mathbb Z$, vendar $1\cdot\tfrac12\notin\mathbb Z$.
::

Najmanjši ideal, ki vsebuje $a\in K$, označimo z $(a)$. V **komutativnem kolobarju z enico** je $(a)=\{ka:k\in K\}$.

::def | kvocientni kolobar
Naj bo $I$ ideal kolobarja $K$. Množica $K/I=\{a+I:a\in K\}$ je kolobar za operaciji
$$(a+I)+(b+I)=(a+b)+I,\qquad(a+I)(b+I)=ab+I.$$
::

::def | delitelj niča, cel kolobar
Neničelni element $a\in K$ je **delitelj niča**, če obstaja neničelni $b\in K$, da je $ab=0$ ali $ba=0$. Netrivialen komutativen kolobar z enico in brez deliteljev niča je **cel kolobar**.
::

::zgled
V $\mathbb Z_{15}$ so delitelji niča $3,5,6,9,10,12$, na primer $9\cdot5=45=0$. Kolobarja $\mathbb Z$ in $\mathbb Z_7$ sta cela.
::

@@kolobar

::def | homomorfizem kolobarjev
Preslikava $\varphi:K_1\to K_2$ je **homomorfizem kolobarjev**, če je $\varphi(a+b)=\varphi(a)+\varphi(b)$ in $\varphi(ab)=\varphi(a)\varphi(b)$ za vse $a,b$. Bijektiven homomorfizem je **izomorfizem**.
::

::zgled | Ista grupa, različna kolobarja.
Na $\mathbb Z_3$ vzemimo običajno seštevanje, enkrat z običajnim množenjem, drugič s trivialnim množenjem $ab=0$. Aditivni grupi sta enaki, kolobarja pa nista izomorfna. Izomorfizem iz prvega v drugega bi dal $\varphi(1)=\varphi(1)\varphi(1)=0=\varphi(0)$, kar nasprotuje injektivnosti.
::

::preveri
Ali je $\{0,3\}\subseteq\mathbb Z_6$ ideal? Ali ima ta podkolobar enico?
---
Da, to je $(3)=\{3k:k\in\mathbb Z_6\}$. Enico ima: $3\cdot3=9=3$, zato je $3$ enica tega podkolobarja, čeprav ni enica kolobarja $\mathbb Z_6$.
::
`);

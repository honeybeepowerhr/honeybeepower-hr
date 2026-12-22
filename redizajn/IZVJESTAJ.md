# Dopuna: paketi 1–6, whey 2 kg i 33 g, premium izgled i naručivanje (15. 12. 2026.)

## Paketi (vlasnikov popis od 15. 12. 2026.)

| Paket | Sadržaj | Cijena | Pojedinačno po cjeniku | Poklon |
|---|---|---|---|---|
| Paket 1 | 20 gelova (sort), izotonik 500 g, whey 700 g (sort), šejker | 82,00 € | 96,00 € | majica ili vrećica-ruksak |
| Paket 2 | izotonik 500 g, whey 700 g, šejker | 52,00 € | 56,00 € | — |
| Paket 3 | 2 izotonika 500 g, 2 šejkera | 30,00 € | 34,00 € | — |
| Paket 4 | 30 gelova, 2 izotonika, whey 700 g, šejker | 104,00 € | 124,00 € | majica ili vrećica-ruksak |
| Paket 5 | 2 × whey 2 kg (banana ili čokolada), šejker | 176,00 € | 183,00 € | majica + ruksak ili 2 ruksaka |
| Paket 6 | 3 × whey 2 kg (sort), šejker | 260,00 € | 270,00 € | šejker + ruksak |

- Cijena paketa = zbroj akcijskih cijena stavki (gel 1,50, izotonik 7,00, whey 700 g 37,00, whey 2 kg 84,00, šejker 8,00 €); test to provjerava.
- „Pojedinačno po cjeniku” računa se iz službenog cjenika (gel 2,00, izotonik 8,00, whey 39,00, whey 2 kg 87,00, šejker 9,00 €), pa je ušteda stvarna i točno izračunata. Bez postotaka, odbrojavanja i „ograničeno vrijeme”.
- Kupac bira okuse (gel u kutijama po 10) i poklon; izbor ide u upit.
- Stari paketi (mali, protein, srednji, gel 30, veliki, iznenađenja) uklonjeni; njihove adrese trajno (301) vode na najsličniji novi paket. Stare naslovne slike paketa obrisane, nove generira `redizajn/og/make_bundle_covers.mjs`.

**Pitanje za vlasnika:** vrijede li akcijske cijene (gel 1,50, izotonik 7,00 …) i za pojedinačnu kupnju ili samo u paketima? Zasad su samo u paketima; cjenik pojedinačnih proizvoda nije mijenjan.

## Cjenik: whey 2 kg i 33 g

Dodano 6 stavki (r. b. 11–16; šejker je sada 17): whey 2 kg čokolada, banana, jagoda po 87,00 € i whey 33 g čokolada, banana, jagoda po 3,35 €.

**Barkodovi koje treba provjeriti** (EAN-13 kontrolna znamenka):

| Proizvod | Poslani kod | Problem |
|---|---|---|
| Whey 2 kg čokolada | 5908312873479 | kontrolna znamenka ne odgovara (ispravno bi završavao na …1) |
| Whey 2 kg banana | 5908312873469 | kontrolna znamenka ne odgovara (…4) |
| Whey 2 kg jagoda | 5908312873489 | kontrolna znamenka ne odgovara (…8) |
| Whey 33 g čokolada | 5908312873471 | ispravan |
| Whey 33 g banana | 59083128764 | samo 11 znamenki: na stranici „—” |
| Whey 33 g jagoda | 5908312873471 | isti kod kao čokolada 33 g: na stranici „—” |

Kodovi 2 kg upisani su kako ih je vlasnik poslao. Još nedostaju: fotografija pakiranja od 2 kg (na paketima stoji natpis „Whey 2 kg”) i deklaracija za 2 kg i 33 g (zato nemaju svoje stranice proizvoda). Pitanje: jesu li okusi „čokolada, banana, jagoda” isti kao lješnjak-čokolada, banana-vanilija i jagoda-šlag kod 700 g?

## Naručivanje: isključivo preko kontakta (odluka vlasnika)

Nema plaćanja na stranici (kartice, Stripe, PayPal, checkout). Košarica služi samo za pripremu upita.
- Poruka za WhatsApp i e-mail sada sadrži naziv, okuse, količinu, pojedinačnu cijenu, iznos stavke i ukupan iznos proizvoda te rečenicu „Molim potvrdu narudžbe, dostave i načina plaćanja.” (prije je slala samo količine).
- Gumbi: „Naruči putem WhatsAppa” i „Pošalji upit e-mailom”; „Ukupno proizvodi”; jasna napomena da se narudžba, dostava i plaćanje dogovaraju izravno.

## Izgled: „Med i ugljen” (zamjenjuje žarku krem paletu)

Novi brief traži ozbiljan europski izgled, gotovo crnu za kontrast, toplu bijelu podlogu i med samo kao naglasak. Promjena je napravljena preko tokena (`src/app/globals.css`), pa je prešla na sve stranice:
- podloga `#f6f5f2`, plohe `#ffffff` / `#ebe8e2`, slova i tamne ploče `#16140f`, med `#f5a800` za gumbe i naglaske; navy `#1d2048` i krem `#fff2cf` uklonjeni;
- uklonjeni crtani obrubi i sjene na gumbima, karticama i naljepnicama, prijelazi boja na poljima okusa, svjetlo koje prati miš na karticama; naslovi bez proširenog reza (Archivo 100 %);
- naslovnica: uvod „Energija od meda.” s gumbima „Pogledaj proizvode” i „Pronađi proizvod za svoj trening”; uklonjene nakošene naljepnice s brojkama (podatak o medu prešao je u uvodni tekst) i žuta traka sastojaka; tri ploče „Trči. Bori se. Igraj.” zamijenjene sekcijom „Pronađi proizvod za svoj sport” sa šest sportova (vode na postojeće stranice /sport/…); paketi na mobitelu u stupcu umjesto vodoravnog klizanja; kartica paketa je cijela poveznica;
- traka kolačića je kompaktna kartica u kutu (prije je na mobitelu prekrivala četvrtinu zaslona i gumb za slanje upita u košarici).

**Prijevodi** novih tekstova (paketi, košarica, uvod, sportovi) na en, de, sl, pl čekaju provjeru izvornih govornika.

Dodatno: cjenik na mobitelu prikazuje kartice umjesto široke tablice (tablica ostaje za računalo i ispis); naslovi proizvoda manji (whey se lomio u tri retka); stranica paketa ima kratak opis ispod naslova; na mobitelu je tamni šesterokut u uvodu skriven (prekrivao je naslov).

## Provjereno (15. 12. 2026., lokalno, `next start`)

- `pnpm test`: 147/147 (novi testovi: paketi 1–6, ušteda, pokloni, cjenik 2 kg i 33 g, poruka za WhatsApp s cijenama i zbrojem); `tsc`, `pnpm lint` i `pnpm build:next` prolaze.
- Skripta u pregledniku na 32 stranice × 320, 375 i 430 px: nigdje vodoravnog pomicanja, točno jedan H1, sve slike imaju alt, ništa ne izlazi preko desnog ruba, nema engleskih izraza (Add to cart, Checkout …) u sučelju.
- Ručno: Paket 5 (odabir okusa i poklona, dodavanje u upit, sadržaj košarice), snimke naslovnice, cjenika i paketa na 375 px i 1440 px.
- Inspektor design-taste-frontend: naslovnica s 9 FAIL na 1 FAIL. Preostali FAIL-ovi na naslovnici, popisu proizvoda, paketima i proizvodima su „covered-text”: tekst koji pri skrolanju prođe ispod **kartice kolačića** (vidi se samo dok posjetitelj ne odabere) ili **ljepljive trake „Dodaj u upit”** na stranici proizvoda. Obje su namjerne (privola je zakonska, traka je glavni poziv na narudžbu). Kontakt: „premalo fotografija” (nema slike na stranici kontakta). Upozorenja koja nisu ispravljena: animirani kadar „Sve piše na poleđini” traje 3 zaslona, odabrani fontovi su Archivo i Figtree (ne oni koje predlaže inspektor).
- **Nije napravljeno:** Lighthouse nije ponovljen nakon ovih promjena; WhatsApp i e-mail nisu stvarno poslani (provjereni su testom poruke, bez otvaranja wa.me); promjene nisu poslane na GitHub ni objavljene.

# Dopuna: uklonjeni Facebook i TikTok (2. 11. 2026.)

Na zahtjev vlasnika (profili više ne postoje) uklonjene su veze na Facebook i TikTok iz podnožja, sa stranice Kontakt i iz strukturiranih podataka organizacije (`sameAs` u `src/lib/seo/schemas.ts`); ostaju Instagram @planet__bio i WhatsApp. `PRODUCT.md` je ažuriran. **Nije mijenjano:** (1) Meta Pixel u `ConsentGatedScripts.tsx` učitava se samo ako je postavljena varijabla okoline `NEXT_PUBLIC_META_PIXEL_ID` i uz pristanak posjetitelja; ako Facebook profil više ne postoji, tu varijablu treba ukloniti u postavkama Cloudflarea (nisam je gledao ni mijenjao). (2) PDF prezentacije u `public/presentations/` (HR, EN, DE, SI) još sadrže stare veze na te mreže, jer su to izvorne datoteke proizvođača.

# Dopuna: slike se nisu prikazivale na Cloudflareu (ispravljeno) i najnoviji cjenici (2. 11. 2026.)

**Uzrok nestanka slika:** u prethodnoj izmjeni dodao sam `quality={90}` na fotografije proizvoda (naslovnica, kategorije, stranice proizvoda). Cloudflare (OpenNext) prihvaća samo kvalitete s popisa `images.qualities` u `next.config.ts`, a on je bio prazan (dopuštena samo 75). Zahtjev `/_next/image?…&q=90` vraćao je grešku 400, pa se slike nisu prikazivale. Na lokalnom razvojnom poslužitelju to se nije vidjelo, jer ondje ne postoji to ograničenje. **Ispravak:** `images: { qualities: [75, 90] }` u `next.config.ts`. **Provjera:** izrađen je Cloudflare paket (`pnpm run build`) i pokrenut lokalno kao radnik (`opennextjs-cloudflare preview`, lokalno, bez objave): `q=75` i `q=90` vraćaju 200, a nedopuštena kvaliteta (npr. 80) vraća 400. U pregledniku su na tom radniku učitane sve slike na 13 stranica (naslovnica, proizvodi, kategorije, paketi, galerija, cjenik, en, de) bez ijedne neispravne. Dodan je test `src/__tests__/unit/image-quality.test.ts` koji pada ako se u kodu upotrijebi kvaliteta koja nije na popisu.

**Najnoviji cjenici** (`cjenik_sa_sidrenim_cijenama.docx` i `cjenik_sa_aktualnim_cijenama.docx`, datum 1. 10. 2026., sidrena cijena na dan 10. 9. 2026.): usporedio sam ih sa stranicom. **Svih 11 proizvoda na stranici ima iste bar-kodove i iste cijene** kao u cjenicima (gel 2,00 €, izotonik 500 g 8,00 €, izotonik 15 g 1,40 €, whey 700 g 39,00 €, šejker 9,00 €; sidrena cijena jednaka aktualnoj). Promijenjen je samo datum izdanja cjenika u XML-u i CSV-u (`datumCjenikaBase`: 10. 9. 2026. → 1. 10. 2026.); datum sidrenja ostaje 10. 9. 2026.

**Namjerno nije dodano na stranicu** (po nalogu vlasnika: „ostaju proizvodi što su na ovoj stranici, ništa ne dodaj iz cjenika”): whey protein 2 kg (3 okusa, 64,00 €), whey protein 5 kg (3 okusa, 159,00 €) i usluge (trgovačko posredovanje i savjetovanje 1000,00 €, prezentacijsko sudjelovanje na sajmovima 450,00 €, marketinške aktivnosti 400,00 €). Kontakt u cjenicima (osobna e-adresa) također nije prenesen.

# Dopuna: nove fotografije proizvoda, galerija i vodiči bez slika (2. 11. 2026.)

**Nove fotografije proteina i izotonika (druga, veća serija).** Vlasnik je poslao 5 fotografija u većoj razlučivosti (1376 × 768 px, proizvod oko 330 × 630 px za whey i 450 × 660 px za izotonik, prozirna pozadina) umjesto prve serije (proizvod oko 160 × 300 px) i one su zamijenile staru verziju: whey banana-vanilija, lješnjak-čokolada, jagoda-šlag te izotonik limun i naranča. Obrada: izrez po rubu proizvoda, povećanje 2 × (Lanczos u premultiplied prostoru, bez tamnih rubova), blago izoštravanje (UnsharpMask 1,4 / 70 %), WebP kvalitete 92 (`public/images/products-web/*-v3.webp`, 90 do 170 KB) i PNG za izvornike (`public/images/products/*.png`). Na stranicama proizvoda, naslovnici i kategorijama slike se prikazuju s kvalitetom 90 (`quality={90}` na `next/image`) umjesto zadanih 75. Nastavak `-v3` u nazivu datoteke zaobilazi stare spremljene inačice u preglednicima i na Cloudflareu; mapiranje je u `src/lib/images.ts`. Omjeri slika (`src/lib/image-ratios.ts`) generiraju se skriptom `redizajn/og/make_image_ratios.mjs`, a slike paketa ponovno su izrađene (`redizajn/og/make_bundle_covers.mjs`). Whey više nema bijelo polje nego boju okusa. Obrisane su datoteke prve serije (`*-v2.webp`).

**Napomena o oštrini:** originali su još uvijek ograničeni na oko 650 px visine proizvoda; povećanje 2 × daje čistu sliku na zaslonima do oko 700 px visine proizvoda (provjereno na 1440 px s gustoćom 2 ×), a veći prikazi bili bi još oštriji tek s izvornicima od 1500 px po visini. Ako takvi postoje, mogu se zamijeniti istim imenima.

**Uklonjene dekorativne fotografije** (na zahtjev vlasnika: „svugdje si bezveze dodavao slike”). Ostale su samo slike koje nešto pokazuju (proizvodi, poleđine s deklaracijama, košarica, paketi, logotip):
- naslovnica: fotografija meda iza naslova, fotografije u odjeljcima Sastojci, Cjenik i Priča (s opisom fotografije iz 1939.), pločice sporta, traka fotografija „Događaji”
- stranice: Događaji, Gdje kupiti, O nama, Sport (pojedinačne stranice), fotografije sastojaka i „orbovi” na stranici proizvoda
- podnožje: traka fotografija i popis autora fotografija (impresum i dalje navodi izvore)
- vodiči: naslovne slike na popisu i na članku
Obrisani su i nekorišteni stilovi (`.inline-thumb`, `.honeycomb-text`, `.stage-orb*`) te 17 nekorištenih tekstova sučelja u svih 5 jezika. **Nijedna datoteka fotografije nije obrisana s diska** (osim zamijenjenih starih verzija proteina i izotonika).

**Nova stranica Galerija (`/galerija`, u izborniku „Više”, u podnožju i sitemapu).** Dvije kartice: **Događaji** (25 fotografija s promo pultova, utrka i treninga) i **Proizvodi** (14: tri gela, izotonici, whey, šejker i poleđine s deklaracijama). Klik otvara povećani prikaz: strelice na tipkovnici, Esc, povlačenje prstom na mobitelu, fokus se vraća na pločicu. Tekstovi uz slike u 5 jezika (`src/lib/gallery-data.ts`). Stranica Događaji sada je samo tekst s vezom na galeriju.

**Dopuštenja za fotografije:** vlasnik je potvrdio da ima sva dopuštenja za objavu fotografija (događaji, proizvodi); dodatna potvrda nije potrebna.

**Vodiči: sada 8 tekstova bez ijedne slike** (bilo 4). Novi: *Kako pročitati deklaraciju gela*, *Guarana i kofein u gelu*, *Oporavak: 4 g ugljikohidrata po kilogramu*, *Izotonik: što piše na deklaraciji*; postojeća četiri ostala su (bez slika). Popis je numerirana lista, članak ima žuto zaglavlje s naslovom, izvore i pitanja. Sve brojke dolaze s deklaracija (`redizajn/podaci-deklaracije.json`), uz izvore: Uredba (EU) 1169/2011 i 432/2012, EFSA 2015., Sawka 2007., Thomas 2016. Bez usporedbi i neodobrenih tvrdnji; ne preporučuje se gel tijekom utrke; količina kofeina i sastav izotonika navedeni su kao „potvrđujemo s proizvođačem”. Svi tekstovi imaju prijevode na en, de, sl i pl **koji čekaju provjeru izvornih govornika**, a tekstove treba pregledati nutricionist. Dodan je test `src/__tests__/unit/guides.test.ts`. Adrese starih vodiča i dalje se preusmjeravaju (301).

**Poznato, nije mijenjano:**
- Slike za dijeljenje (Open Graph, `public/images/og/*`) nisu ponovno izrađene; neke još prikazuju stare kantice i fotografije s događaja.
- Fotografije paketa (`public/images/bundles/*.webp`) ponovno su izrađene s novim proizvodima (`redizajn/og/make_bundle_covers.mjs`).

# Dopuna: ispravljen službeni cjenik (po vlasniku, 2. 11. 2026.)

Nove aktualne cijene: **gel 2,00 €** (bilo 1,80), **whey 700 g 39,00 €** (bilo 38,00), **izotonik 15 g 1,40 €** (bilo 1,60), izotonik 500 g 8,00 € i šejker 9,00 € ostaju. **Vrećice proteina od 33 g uklonjene** iz cjenika (3 stavke), s pitanjem o manjem pakiranju wheyja, tekstovima kategorije i B2B popisa; redni brojevi su ponovno uzastopni (1 do 11, šejker je sad 11). Prilagođeni su `src/lib/cjenik-data.ts`, cijene u `src/lib/products-data.ts`, opisi kategorija (5 jezika), `redizajn/podaci-deklaracije.json`, `PRODUCT.md` i testovi (cjenik, zbroj paketa). Izvoz `cjenik.xml`, `cjenik.csv` i stranica Cjenik koriste iste podatke i već pokazuju nove cijene. Fotografije malih proteina ostaju u datotekama (nisu brisane).

**Sidrene cijene (cjenik):** na zahtjev vlasnika („stavi samo cijene koje sam ti rekao”) stupac „Sidrena cijena” sada je jednak aktualnim cijenama: gel 2,00 €, whey 700 g 39,00 €, izotonik 500 g 8,00 €, izotonik 15 g 1,40 €, šejker 9,00 €. Nestali su natpisi „Povećanje (+0,50 €)” i „Povećanje (+1,00 €)”. Stupac i datum izdanja (10.9.2026.) ostaju jer ih traži obveza isticanja sidrene cijene; vrijednosti su u `sidrenaCijena` u `src/lib/cjenik-data.ts`.

# Dopuna: stranica se više ne može odzumirati pri ulasku

Uzrok: na zaslonu od 360 px telefonski broj u podnožju (i na stranici Kontakt) bio je širok 368 px, pa je raspored bio 8 px širi od zaslona i preglednik je dopuštao odzumiranje. Broj je smanjen na `min(9,4vw, …)`, a dodani su i `minimumScale: 1` (najmanje povećanje 100 %; približavanje prstima i dalje radi) i `overflow-x: clip` na `html`. Provjereno na 320, 360, 375, 390 i 430 px, na 7 stranica, 150 ms, 600 ms i 2,5 s nakon ulaska: širina rasporeda jednaka je širini zaslona.

# Dopuna: uklonjena uvodna animacija (loader)

Na zahtjev vlasnika uklonjena je uvodna animacija pri učitavanju (šesterokut koji se puni medom). Obrisano: `src/components/site/SiteIntro.tsx`, skripta u zaglavlju stranice (`sessionStorage` oznaka) i stilovi `.intro*`. Stranica se prikazuje odmah. Zadržano: tanka žuta traka napretka skrolanja na vrhu (nije loader) i animacije ulaska elemenata.

# Dopuna: uklonjen proizvod „Izotonični napitci limun i naranča, sa shakerom”

Na zahtjev vlasnika: pojedinačni proizvod (2 × 500 g izotonika + šejker) uklonjen je iz kataloga jer ga pokrivaju paketi (Mali paket: izotonik × 2 + šejker, 25,00 €). Uklonjen je zapis u `src/lib/products-data.ts`; fotografija `paketizolimunnaranca-shaker.png/.webp` ostaje u datotekama. Adresa `/proizvodi/honey-bee-power-izotonicki-napitak-paket-limun-naranca-shaker` trajno se preusmjerava (301) na `/paketi/mali-paket` na svim jezicima. Popis proizvoda sada ima 11 stavki, a sitemap više ne sadrži staru adresu. Ako je netko imao taj proizvod u košarici (spremljeno u pregledniku), redak ostaje dok ga ne ukloni.

# Dopuna: cijena paketa od 10 gelova

Paket od 10 gelova istog okusa (limun, naranča, malina) prikazuje **20,00 €** (odluka vlasnika, PRODAJNI_PAKETI.docx; nije u službenom cjeniku). Cijena je u `OWNER_PRICES` u `src/lib/prices.ts`; na stranici, u popisu, kategoriji, košarici i strukturiranim podacima. Jednako je 10 × 2,00 € (cijena gela iz ispravljenog cjenika). Paket izotonika sa shakerom kasnije je uklonjen (vidi dolje).

# Dopuna: prodajni paketi (iz PRODAJNI_PAKETI.docx)

Napravljeno: nova stranica **/paketi** (popis) i **/paketi/[slug]** (odabir okusa i dodavanje u upit), 6 paketa, traka s paketima na vrhu popisa proizvoda, odjeljak „Gotovi paketi” na naslovnici, „Paketi” u izborniku i podnožju, sitemap, strukturirani podaci (Product + Offer, za paket iznenađenja AggregateOffer), 5 jezika (prijevodi čekaju provjeru). Kupnja je i dalje **na upit** (WhatsApp ili e-mail); u košarici i u poruci upita navode se točno odabrani okusi.

| Paket | Sadržaj | Cijena |
|---|---|---|
| Mali paket | izotonik × 2 (bilo koji okusi), šejker | 25,00 € |
| Protein paket | whey protein, šejker | 48,00 € |
| Srednji paket | izotonik, whey protein, šejker | 56,00 € |
| Gel paket 30 | 3 kutije po 10 gelova (okus po kutiji) | 60,00 € |
| Veliki paket | 1 kutija od 10 gelova (jedan okus), izotonik, whey protein, šejker | 76,00 € |
| Paket iznenađenja | whey protein, šejker, majica + 20 gelova **ili** 2 izotonika | 88,00 € / 64,00 € |

Okusi: gel (limun, naranča, malina), izotonik (limun, naranča), whey 700 g (lješnjak-čokolada, banana-vanilija, jagoda-šlag). **Gelovi dolaze isključivo u kutijama od 10 komada istog okusa** (10, 20 ili 30 jednog okusa je moguće; 15 ili 4 + 3 + 3 nije): Veliki paket ima jednu kutiju (bira se okus), Gel paket 30 tri kutije, paket iznenađenja s gelovima dvije. Izotonik × 2 u Malom paketu bira se po komadu, a gumb „Asortiman” dijeli kutije (ili komade) ravnomjerno. Zbroj mora odgovarati paketu, inače se „Dodaj” ne otključava.

**Što u dokumentu nije bilo jasno i kako je riješeno (potvrditi):**
1. „SREDNJI 2” u dokumentu ima „Šejker – 48,00”, a 39 + 9 = 48. Shvaćeno kao paket **whey + šejker za 48,00 €** (48 je zbroj, ne cijena šejkera).
2. Imena „VELIKI 2”, „SREDNJI 2”, „MALI 1” su brojevi iz dokumenta; na stranici su nazvani po sadržaju (Gel paket 30, Protein paket, Mali paket). Mogu se preimenovati u `src/lib/bundles-data.ts`.
3. **Majica** (paket iznenađenja): nema fotografije ni veličina, prikazana je ikonom i bez odabira veličine. Treba odluka: biraju li se veličine i kako.
4. **Cijene paketa** jednake su zbroju cijena stavki iz ispravljenog službenog cjenika (gel 2,00 €, izotonik 500 g 8,00 €, whey 700 g 39,00 €, šejker 9,00 €; majica je uključena), što čuva test. Stranica ne navodi uštedu ni popust jer ih nema.
5. Paketi **nisu u službenom cjeniku** (`cjenik.xml`/`.csv`/stranica Cjenik) i nisu dodani. To je odluka vlasnika (cjenik je pravni dokument obrta).
6. „Shop” je shvaćen kao katalog na ovoj stranici (Proizvodi). Shopify trgovina nije dirana.

Uz paket se prikazuju upozorenje za kofein (gelovi) i napomena da whey sadrži mlijeko i steviju.

Usput: košarica i upit sada podržavaju opis sadržaja stavke (`details`), e-mail upita izbjegava posebne znakove (prije se tekst ubacivao u HTML), a oznaka „Međuzbroj po cjeniku” je postala „Međuzbroj” jer su u košarici i cijene paketa.

# Dopuna: svijetla, žarka paleta (zamjenjuje tamnu temu)

Klijent je tamnu temu odbacio kao pretamnu i generičku. Paleta je okrenuta: topla krem podloga `#fff2cf`, tamnoplava s logotipa `#1d2048` kao boja slova i tamnih ploča, žuti med `#ffb800`, boje okusa (limun, naranča, malina) kao velike ploče. Umjesto sjaja i prozirnosti: tvrdi obrubi i sjene (gumbi, kartice, naljepnice), veliki šesterokut meda iza košnice u uvodu, obrisi ćelija, naljepnice s podacima s deklaracije, boje po sekcijama (krem, med, navy, malina) i pčelica koja lebdi za pokazivačem (samo uz miš, ne uz „smanji pokrete”).

Tamni opseg (`.on-ink`, `.theme-dark`) lokalno mijenja tokene boja pa se kalkulator, podnožje, izbornik na mobitelu i dijelovi stranica proizvoda automatski prikazuju na navy ploči. Provjereno na snimkama: naslovnica, proizvod, popis, cjenik, B2B, kontakt, sport, FAQ, košarica, mobitel.

# Dopuna: oznake [UPIŠI] uklonjene sa stranice (odluka vlasnika)

Vlasnik nema podatke i traži da se oznake ne prikazuju. Uklonjeno je sve što je ovisilo o nepoznatim podacima, bez izmišljanja zamjena:
- cijene paketa od 10 i paketa izotonika sa shakerom: „Cijena na upit”
- količina kofeina po gelu: izostavljena rečenica (upozorenje za kofein ostaje)
- puni sastav izotonika i način pripreme izotonika: izostavljeni (prikazuju se samo nutritivne vrijednosti s deklaracije)
- B2B: uklonjena kartica „popusti i minimalna narudžba”
- pravne stranice: izostavljeni status PDV-a, tijelo za izvansudsko rješavanje sporova, rok čuvanja upita i pravilo o cijeni dostave („trošak dostave navodimo u ponudi prije potvrde narudžbe”)
- česta pitanja: odgovori o kofeinu bez količine

**Što valja znati prije objave:** pravne stranice (uvjeti, privatnost) sada ne navode status PDV-a, tijelo za izvansudsko rješavanje sporova ni rok čuvanja podataka; Zakon o zaštiti potrošača i GDPR te podatke mogu tražiti, pa ih je dobro dodati kad ih vlasnik dobije. Provjereno na 5 jezika i 23 stranice: nijedna više ne sadrži oznaku.

Ispravljen je i razmak slova i visina redaka u naslovima i velikim brojkama (slova su se dodirivala i preklapala u višeretčanim naslovima s dijakriticima).

# Dopuna: drugi smjer „Noćni med” (zamjenjuje izgled opisan niže)

Klijent je odbacio prvi izgled (krem podloga, Bodoni, brutalne crne ploče). Izgled je u cijelosti zamijenjen; **funkcionalnost nije mijenjana** (košarica, upit preko WhatsAppa i e-maila, B2B, kalkulator, filtri, cjenik, prijevodi, SEO, preusmjeravanja). Opis smjera u odjeljku 1 niže vrijedi samo za povijest.

- **Smjer:** tamna topla crna podloga (`#0a0806`), krem tekst, jedan naglasak (jantar meda `#ffb71b`), boje okusa s pakiranja (limun, naranča, malina) i šesterokut s vrećice kao motiv. Fontovi: **Archivo** (varijabilna težina i širina) za naslove i **Figtree** za tekst, oba preko `next/font/google` s `latin-ext`. Zaobljene kartice (24 px), gumbi u obliku pilule.
- **Naslovnica:** uvod „Gel od meda.” u kojem je riječ „meda.” ispunjena fotografijom saća, tri vrećice gela s pravim fotografijama (poveznice na proizvode) i tri brojke s deklaracije; traka sastojaka koja klizi; sastav po okusu u karticama; kadar poleđine (nepromijenjen); proizvodi u tri kartice; tri ploče sporta; kalkulator oporavka u ploči; priča; „Na stazi” kao mozaik; cjenik; jantarna ploča za klubove; česta pitanja; podnožje s telefonom kao naslovom.
- **Dijeli se sve ostalo preko tokena** (`src/app/globals.css`): sve stranice (proizvodi, kategorije, cjenik, B2B, sport, vodiči, kontakt, košarica) dobile su novi izgled bez izmjene logike. Redovi proizvoda su zaobljene kartice u boji okusa.
- **Dodani tekstovi** (na svih 5 jezika, **čekaju provjeru izvornih govornika**): `home.hero.statHoney*`, `statCarbs*`, `statIngredients*`, `pouchesLabel`.
- **Performanse:** ulaz uvoda i glavne fotografije proizvoda prebačen na čisti CSS (prije ih je skrivao GSAP do hidracije); GSAP sloj učitava se tek nakon prvog iscrtavanja (`SectionMotion` je tanki wrapper, kod je u `SectionMotionImpl`); uklonjeni blur filteri.
- **Izmjereno (lokalno, `next start`, Lighthouse 12, mobilni profil sa simuliranim usporavanjem):** gel naranča **91** performanse / 100 / 100 / 92; naslovnica **67 do 71** (cilj 90 nije dostignut), pristupačnost 100, najbolje prakse 100, SEO 92 (canonical pokazuje na produkcijsku domenu). Bez usporavanja naslovnica ima **100** (LCP 1,3 s, TBT 40 ms), pa je razlika u simuliranom procesoru; sljedeći korak je smanjiti hidraciju naslovnice (kalkulator i podaci proizvoda su klijentski kod). Ponoviti na Cloudflare previewu.
- **Nije ponovljeno:** inspektor design-taste-frontend (skill nije dostupan u ovoj sesiji) i mjerenje na stranicama izvan naslovnice i proizvoda. Provjereno ručno snimkama zaslona na 1440 i 390 px (naslovnica, proizvod, kategorija, cjenik, B2B, sport, košarica, izbornik) i testom dodavanja u upit.
- **Uklonjeno:** stari ukrasi i polaroidi na „Na stazi” (zamijenjeni mozaikom); font Bodoni Moda i Jost.

# Izvještaj: redizajn honeybeepowerhr.com

Grana `redizajn` (od `hitni-popravci`). Ništa nije objavljeno ni poslano na GitHub. `main` nije diran: lokalni merge `hitni-popravci` → `main` blokirao je sustav dopuštenja, pa ga treba napraviti vlasnik.

## 1. Smjer i ideja

- **Smjer:** „The sentence is the layout” (design-taste-frontend, seed **1725151227**, sektor physical-product, ton bold). Fontovi Bodoni Moda (naslovi, težina 800–900, „brutalno” velika) i Jost (tekst), oba preko `next/font/google` s `latin-ext`.
- **Boje:** proporcije s lista (jedna podloga, crna slova, jedan naglasak), boje uzete iz proizvoda: neutralna svijetla podloga `#e6e3dd`, crna `#0b0b0a`, **boja meda `#eaa221` samo na glavnom gumbu**, boje okusa (limun `#f2d21b`, naranča `#f08a1c`, malina `#c3203f`) kao polja na stranicama proizvoda. Na zahtjev za „brutalniji” izgled: crna obrnuta polja, plakatne veličine, kvadratni rubovi, bez sjena i gradijenata.
- **Ideja:** „Na ovoj stranici deklaracija s tri ili četiri sastojka postaje rečenica u kojoj fotografije sastojaka stoje umjesto riječi.” (uvod „Gel od [saće] meda.”, izjava o sastavu sa sličicama meda, voća, guarane i soli, trake od 100 % po okusu).
- **Živi element:** kalkulator oporavka, **varijanta B** (4 g ugljikohidrata po kg, četiri doze u prva 4 sata, udio jednog gela, puni tekst odobrene tvrdnje i napomena da nije medicinski savjet; bez JavaScripta prikazuje tablicu smjernica). Varijanta A nije rađena dok proizvođač ne potvrdi upotrebu gela tijekom napora.
- **Odstupanja od lista smjera:** fotografije „Na stazi” stoje uz naslov, ne preko njega (kućno pravilo: ništa ne smije prekrivati naslov); traka u uvodu je kvadratna (nema zaobljenja, jedan radijus 0 na cijeloj stranici).

## 2. Stanje prije i poslije (inspektor design-taste-frontend)

| Stranica | Prije (FAIL / WARN) | Poslije, produkcijski build |
|---|---|---|
| Naslovnica | 15 / 5 | **0 FAIL**, 2 WARN (prikvačeni kadar poleđine i ploče s glagolima: namjerno, smjer ih traži) |
| Proizvod (gel naranča) | 15 / 6 | 1 FAIL „still-page” (vidi niže), 2 WARN |
| Vodič | 13 / 6 (stara adresa je davala 404) | 1 FAIL „still-page”, 1 WARN |

**FAIL „still-page” na uslužnim stranicama je artefakt ovog računala:** Windows ima isključene animacije, pa preglednik inspektora javlja `prefers-reduced-motion: reduce` i GSAP sloj (ispravno) ne radi. Uz izričito emuliran `no-preference` vlastita provjera izbroji 8–92 pomaknutih elemenata po stranici (naslovnica 92, proizvod 62, kategorija 29, sport 26, vodič 23, FAQ 24, cjenik 22, događaji 35; najmanje B2B 8 i kontakt 9). Inspektor treba ponoviti na računalu s uključenim animacijama.

Ostala mjerenja: `pnpm build:next` prolazi, `pnpm test` prolazi (21 datoteka, 112 testova), `pnpm lint` bez grešaka.

**Lighthouse (lokalno, `next start`, simulirani spori 4G):**

| | Performanse | Pristupačnost | Najbolje prakse | SEO |
|---|---|---|---|---|
| Naslovnica | 73 | 100 | 100 | 92 |
| Gel naranča | 87 | 100 | 100 | 92 |

Nije dostignuto 90+ za performanse: LCP je fotografija u uvodu (oko 4,7 s u simulaciji, lokalni poslužitelj optimizira sliku na prvi zahtjev). CLS je spušten s 0,19 na 0. SEO 92 je zbog `canonical` koji pokazuje na produkcijsku domenu dok se mjeri na localhostu. **Ponoviti Lighthouse na Cloudflare preview okruženju** (`pnpm preview`).

## 3. Što je napravljeno

**Faza 1 (grana `hitni-popravci`, commit 11089bb):** uklonjene lažne ocjene (podaci, tipovi, AggregateRating, zvjezdice, ReviewsTab; `/api/reviews` vraća 410); pravni podaci obrta iz `LEGAL_ENTITY` umjesto „d.o.o.” i lažnog OIB-a i MBS-a; uklonjeno „hrvatski brend”, „domaći med” i prijevodi; uklonjen osobni Gmail (primatelj obavijesti sada iz `INQUIRY_RECIPIENT_EMAIL`, zadano info@planetbio.hr); uklonjena usporedna tablica i brojevi uz Instagram; FAQ o steviji; sastav i upozorenje na gelovima; cijene gelova i izotonika iz cjenika; `inquiries-backup.json` izbačen iz praćenja.

**Redizajn (grana `redizajn`):** nova naslovnica; predložak proizvoda (glavna brojka, sastav, nutritivna tablica, poleđina, kofein i upozorenje, način primjene i tvrdnja s deklaracije, sportovi, FAQ, povezani proizvodi); kategorije s usporedbom okusa; popis proizvoda s filtrom po vrsti i sportu; 6 stranica po sportu; `/oporavak-nakon-treninga`; 4 vodiča (3 stara prerađena, 1 novi); naša priča; B2B s proizvodima i količinama; događaji; gdje kupiti; kontakt; FAQ (20 pitanja); pravne stranice; cjenik (iste funkcije, novi izgled); impressum s autorima fotografija; košarica i upit na novom dijalogu; GSAP animacije; slike za dijeljenje 1200 × 630; JSON-LD Organization, Product + Offer (bez ocjena), BreadcrumbList, FAQPage, Article; sitemap; 301 preusmjeravanja; README za Cloudflare.

**Preusmjeravanja 301:** `/aktivnosti` → `/dogadaji`, `/sportasi` → `/dogadaji` (bila je samo privremeno preusmjeravanje na aktivnosti), `/koliko-gelova-trebam` → `/oporavak-nakon-treninga`, tri stara vodiča → nove adrese; sve i s prefiksima `/en`, `/de`, `/sl`, `/pl`.

## 4. Uklonjene funkcije i datoteke

| Što | Zašto |
|---|---|
| Lažne ocjene, `ReviewsTab`, upis recenzija (`/api/reviews` → 410) | izmišljeni dokazi; čeka sustav provjerenih recenzija |
| `ComparisonTable` | napadala maltodekstrin i sadržavala netočne tvrdnje |
| `HeroSection`, `ProductLineSection`, `WhyHBPSection`, `SocialProofSection`, `InstagramFeed`, `ActivitiesGallery`, `B2BBlock` | zamijenjeni sekcijama iz smjera |
| `QuizSection` (kviz) | nije bio dovršen (20 % prije prvog odgovora); logika `features/quiz` i testovi ostaju. Prijedlog: ne vraćati, kalkulator ga zamjenjuje |
| `NewsletterSection` | nije imao polje za e-mail; `/api/newsletter` ostaje. Prijedlog: vratiti tek s pravim obrascem i privolom |
| Exit-intent prozor | nije imao komponentu, samo logiku (ostaje); prijedlog: ne uvoditi |
| `PartnerLogos` (logotipi klubova) | nema potvrđenog dopuštenja |
| `PresentationDownload` i poveznice na PDF prezentacije | PDF-ovi imaju pogrešne vrijednosti za malinu i osobni Gmail; datoteke ostaju u `public/presentations` |
| Ukrasi: `HexagonGrid`, `HexDivider`, `AmbientBackground`, `Spotlight`, `TiltCard`, `Marquee`, `CountUp`, `ScrollProgress`, `Reveal`, `useTilt`, `useMagnetic` | stari izgled, zamijenjen smjerom |
| Stare kartice i galerije proizvoda (`ProductCard`, `CatalogueGrid`, `CatalogueFilters`, `ProductInfo`, `ProductTabs`, `ProductGallery`, `VariantSwitcher` …), `GelDeclaration`, `ProductImageGallery` | zamijenjeni novim predloškom |
| shadcn `ui/*` (button, input, dialog, sheet, select, tabs …), `SocialIcons`, `ErrorBoundary` | nekorišteni nakon redizajna; dijalozi su na Radix Dialogu |
| `faq-data.ts`, `FAQClient`, `ShippingPaymentClient`, rute `/aktivnosti`, `/sportasi` | zamijenjeni (FAQ, pravni predložak, `/dogadaji` s 301) |

Izvorne fotografije nisu brisane; dodane su lagane kopije `public/images/events-web` (43 MB → 8,8 MB) i `public/images/products-web` (60 MB → 4 MB).

## 5. Popis [UPIŠI] (podaci koje treba dati klijent)

| Gdje | Što nedostaje |
|---|---|
| Stranice gelova, FAQ, vodič „Kada uzeti gel” | **količina kofeina po gelu (mg)** |
| Stranice izotonika, FAQ, kategorija | **puni sastav izotonika**, **način pripreme** |
| Izotonik naranča | porcija 15 g je izračunata iz vrijednosti na 100 g (stupac na fotografiji nečitljiv) |
| Whey (sve stranice) | podaci su iz prezentacije; **deklaracija wheyja** nije pregledana |
| Paketi od 10 gelova, paket izotonika sa shakerom | **cijena** (nisu u službenom cjeniku; u kodu 29,99 € i 31,99 € nisu prikazane) |
| B2B | **popusti i minimalna narudžba** |
| Uvjeti | **status PDV-a**, **tijelo za izvansudsko rješavanje sporova** |
| Dostava i plaćanje | **cijena dostave ili pravilo za besplatnu dostavu** |
| Privatnost | **rok čuvanja upita** |
| Događaji | **popis događaja s datumima** (sad je iskreno prazno stanje) |
| Vodiči | stvarni autor (sad „Honey Bee Power”) |

**Cijene (zastarjelo, vidi dopunu o ispravljenom cjeniku na vrhu):** prikazane su samo cijene iz službenog cjenika (gel 1,80 €, izotonik 500 g 8,00 €, 15 g 1,60 €, whey 700 g 38,00 €, 33 g 3,00 €, shaker 9,00 €). Kod je imao gel 2,49 € i izotonik 11,99 €; to je usklađeno s cjenikom.

## 6. Tuđe fotografije (izvor i licenca)

| Datoteka | Naslov | Autor | Licenca | Izvor |
|---|---|---|---|---|
| sace.jpg | Pangetkon, Shan Hills, Myanmar, Fresh organic honey in honeycombs | Vyacheslav Argenberg | CC BY 4.0 | commons.wikimedia.org/wiki/File:Pangetkon,_Shan_Hills,_Myanmar,_Fresh_organic_honey_in_honeycombs.jpg |
| med-zlica.jpg | Honey dripper load | Matankic | CC0 | commons.wikimedia.org/wiki/File:Honey_dripper_load.jpg |
| malina.jpg | Framboise Margy 3 | Vassil | javno vlasništvo | commons.wikimedia.org/wiki/File:Framboise_Margy_3.jpg |
| naranca.jpg | Ambersweet oranges | (USDA) | javno vlasništvo | commons.wikimedia.org/wiki/File:Ambersweet_oranges.jpg |
| limun.jpg | Lemon, Lemon tree, Florence, Italy | Vyacheslav Argenberg | CC BY 4.0 | commons.wikimedia.org/wiki/File:Lemon,_Lemon_tree,_Florence,_Italy.jpg |
| guarana.jpg | Flickr - ggallice - Guarana (1) | Geoff Gallice | CC BY 2.0 | commons.wikimedia.org/wiki/File:Flickr_-_ggallice_-_Guarana_(1).jpg |
| sol.jpg | Sea-salt-minemaio | nepoznat | javno vlasništvo | commons.wikimedia.org/wiki/File:Sea-salt-minemaio.jpg |
| pcelinjak-1939.jpg | Pasieka Stanisława Brzósko (1939) | nepoznat | CC0 | commons.wikimedia.org/wiki/File:Pasieka_Stanisława_Brzósko.jpg |
| na-pcelinjaku-1905.jpg | Na pasici (1905) | Aleksander Augustynowicz | javno vlasništvo | commons.wikimedia.org/wiki/File:Aleksander-augustynowicz-na-pasici-1905.jpg |
| triatlon.jpg | DHL Triathlon Mission Bay 2008 | Ingolfson | javno vlasništvo | commons.wikimedia.org/wiki/File:DHL_Triathlon_Mission_Bay_2008.jpg |
| velebit.jpg | Velebit 20250915 133901 HDR | Harald Hetzner | CC0 | commons.wikimedia.org/wiki/File:Velebit_20250915_133901_HDR.jpg |

Zapisi su u `public/images/found/credits.json`; zasluge su u podnožju („Autori fotografija”) i u impressumu. Nijedna se ne predstavlja kao proizvod ili ljudi klijenta (pčelinjaci su opisani kao arhivske slike). Stranica biciklizma koristi fotografiju proizvoda jer nema poštene slobodne fotografije biciklizma; zamijeniti vlastitom. Fontovi za slike za dijeljenje (Bodoni Moda, Jost) su OFL.

Vlastite fotografije (proizvodi, 25 s događaja, video) su klijentove; na njima su prepoznatljive osobe i klubovi: **potvrditi dopuštenje za objavu**.

## 7. Prije objave provjeriti

1. Spojiti `hitni-popravci` u `main` (vlasnik) i odlučiti o objavi hitnih popravaka.
2. **`inquiries-backup.json` je u povijesti gita** (commit 7bb5321): ako je repozitorij javan, podaci kupaca su izloženi; čišćenje povijesti je zaseban korak.
3. Postaviti `INQUIRY_RECIPIENT_EMAIL` (i po želji `B2B_RECIPIENT_EMAIL`) u Cloudflareu, inače upiti idu na info@planetbio.hr.
4. Pravni pregled: uvjeti, privatnost, povrat, zdravstvene tvrdnje i tekstovi vodiča i sportova (nutricionist).
5. Prijevodi EN, DE, SL, PL: pregled izvornih govornika (sav tekst označen u `redizajn/prijevodi/*.py`). Pravne stranice za DE, SL i PL prikazuju engleski tekst uz napomenu.
6. Proizvođač: upotreba gela tijekom napora (varijanta A kalkulatora), kofein, sastav izotonika, deklaracija wheyja.
7. Lighthouse i inspektor ponoviti na Cloudflare previewu, s uključenim animacijama.
8. Cjenik: arhiva od 30 dana i dalje samo nudi izbor datuma (kao i prije), ne prikazuje povijesne cijene.
9. Klijentova odluka o modelu kupnje (A, B ili C); sada je B (upit), jasno tako nazvan.

## 8. Alati

Tekstovi: `redizajn/prijevodi/*.py` → `python redizajn/prijevodi/merge.py`. Slike za dijeljenje: `redizajn/og/make_og.py`. Copy deck naslovnice: `redizajn/copy-deck-naslovnica.md`.

## Novi izgled: klasična trgovina s blagdanskim ukrasima (22. 12. 2026.)

- Nov izgled svih stranica i svih pet jezika: bijela podloga, crveno zaglavlje, zeleno podnožje, medeni gumbi, naslovi Saira Extra Condensed, tekst Figtree. Stilovi su u `src/app/globals.css`, zajedničke komponente u `src/components/shop/`.
- Blagdanski ukrasi (snijeg, lampice, grana, brežuljci, crveno-zelene pozadine, traka „Paket 1 kao poklon”) vide se samo u razdoblju iz `src/lib/season.ts`. Nakon toga ostaje isti raspored s krem pozadinama.
- Nova stranica `/kosarica` (noindex). U kupnji „Upit” zamijenjen je s „Košarica”; model je isti: košarica se šalje kao upit WhatsAppom ili e-mailom, na stranici se ništa ne plaća, i to na stranici košarice piše.
- U uvjetima prodaje (hr, en) „dodaje u upit” promijenjeno je u „dodaje u košaricu i šalje je kao upit”. Smisao je isti.
- Izotonik 15 g, whey 33 g i whey 2 kg sada se biraju kao pakiranje na stranici proizvoda, po cijenama iz službenog cjenika.
- Naslovnica ima sedam sekcija. Uklonjeni su: vrteći krug proizvoda, video, sastojci, poleđina, sportovi, kalkulator, priča, galerija, cjenik i pitanja. Sadržaj ostaje na vlastitim stranicama; video više nije nigdje prikazan.
- B2B obrazac ima četiri polja za količine umjesto šesnaest.
- Uklonjene su animacije pri skrolanju, svjetlo iza miša i glatko skrolanje (GSAP, Lenis). Paketi `gsap`, `@gsap/react` i `lenis` više se ne koriste.
- Paketi s wheyjem od 2 kg prikazani su posudom od 700 g, uz oznaku „2 kg” i napomenu. Treba fotografija pakiranja od 2 kg.
- Prijevodi novih tekstova (en, de, sl, pl) čekaju provjeru.
- Datoteke koje se više ne koriste i smiju se obrisati:
  - `src/components/bundles/BundleVisual.tsx`
  - `src/components/bundles/BundlesStrip.tsx`
  - `src/components/home/BackLabelShowcase.tsx`
  - `src/components/home/BundlesSection.tsx`
  - `src/components/home/ChapterNav.tsx`
  - `src/components/home/ClubsCta.tsx`
  - `src/components/home/HexField.tsx`
  - `src/components/home/HexFieldLoader.tsx`
  - `src/components/home/HolidayBaubles.tsx`
  - `src/components/home/HolidayGifts.tsx`
  - `src/components/home/HomeHero.tsx`
  - `src/components/home/HoneyParticles.tsx`
  - `src/components/home/HoneyParticlesLoader.tsx`
  - `src/components/home/IngredientTicker.tsx`
  - `src/components/home/IngredientsSection.tsx`
  - `src/components/home/PriceListSection.tsx`
  - `src/components/home/ProductCarousel.tsx`
  - `src/components/home/ProductLinesSection.tsx`
  - `src/components/home/ProductRingSection.tsx`
  - `src/components/home/SportPanels.tsx`
  - `src/components/home/StorySection.tsx`
  - `src/components/home/TrackGallery.tsx`
  - `src/components/product/CompositionDonut.tsx`
  - `src/components/product/LabelZoom.tsx`
  - `src/components/product/ProductStage.tsx`
  - `src/components/product/ProductStickyBuy.tsx`
  - `src/components/site/Experience.tsx`
  - `src/components/site/ExperienceImpl.tsx`
  - `src/components/site/HiveTop.tsx`
  - `src/components/site/HolidayGarland.tsx`
  - `src/components/site/LoopVideo.tsx`
  - `src/components/site/SectionMotion.tsx`
  - `src/components/site/SectionMotionImpl.tsx`

### Dorada 22. 12. 2026. navečer

- Snijeg je sada u svim crvenim i zelenim kućicama (proizvodi, paketi, kategorije, vodiči, priča), ne samo na stranici proizvoda i paketa.
- Jelova grana manja je i uvijek iza proizvoda.

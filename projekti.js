// Svi projekti na stranici. Novi projekat = novi objekat u ovoj listi.
// size: "big" (duplo visoka pločica), "normal", "small" (bez slike)
// links: url null = link još nije spreman, prikazuje se kao "uskoro"
//        kind: open | play | download = može odmah da se proba; view = samo da se pogleda (opis na sajtu)
// cover: putanja do slike u images/, null = obojena pločica sa ikonicom

window.KATEGORIJE = {
  "Kuća i prostor":   { tint: "#DCEBD8", ink: "#2B6236" },
  "Igre i zabava":    { tint: "#FADCCF", ink: "#9C3A1A" },
  "Korisni alati":    { tint: "#D9E5FA", ink: "#2049B5" },
  "Posao i karijera": { tint: "#D3EDE8", ink: "#1C5C55" },
  "AI asistenti":     { tint: "#E6DDF8", ink: "#5A30AE" },
  "Zajednica":        { tint: "#F6E7C4", ink: "#714F07" },
  "Marketing":        { tint: "#F8DCE6", ink: "#9B2453" }
};

window.PROJEKTI = [
  {
    slug: "jg271",
    title: "Portal stambene zajednice",
    cat: "Zajednica",
    status: "Radi",
    size: "big",
    icon: "building",
    thumb: "images/plocice/jg271.jpg",
    cover: "images/jg271.jpg",
    gallery: ["images/portal/forum.jpg","images/portal/kvarovi.jpg","images/portal/registracija.jpg","images/portal/telefon.jpg"],
    short: "Kompletan portal za stanare naše zgrade: obaveštenja, forum, prijave kvarova i glasanja.",
    story: [
      "Jedan od mojih najvećih projekata: kompletan portal za stanare naše zgrade. Ima obaveštenja, forum, prijavu kvarova, profile stanara i glasanje u kome jedan stan ima jedan glas, uz odobravanje novih korisnika.",
      "Portal je napravljen kao WordPress sajt, postavljen na server i testiran uživo, ali ga zgrada nikad zvanično nije pustila u rad. Javni deo je dostupan svima, pa slobodno pogledaj, a sve što je za stanare ostaje zaključano."
    ],
    links: [{ label: "Pogledaj portal", url: "https://271.blok45.org/", kind: "open" }]
  },
  {
    slug: "olujni-let",
    title: "Orlovi ponovo lete",
    cat: "Igre i zabava",
    status: "Radi",
    size: "big",
    icon: "game",
    thumb: "images/orlovi/kartica.jpg",
    cover: "images/orlovi/cd-prednja.jpg",
    gallery: ["images/orlovi/cd-poledjina.jpg","images/orlovi/steam-kapsula.jpg","images/orlovi/steam-zaglavlje.jpg","images/orlovi/igra-orao.jpg","images/orlovi/igra-mig21.jpg","images/orlovi/igra-gazela.jpg"],
    short: "Pucačina u stilu starih arkada: biraš domaću letelicu i obaraš neprijatelje.",
    story: [
      "Napravljena kao proba, da vidim da li AI može da napravi jednostavnu igru kakve smo nekad igrali na automatima. Biraš J-22 Orao, MiG-21 ili helikopter Gazelu i pucaš na neprijatelje koji ti dolaze u susret.",
      "Celu igru je napravio Claude AI. Igra se u browseru, bez instaliranja. Na računaru tastaturom (strelice za kretanje, SPACE za pucanje), a na telefonu prstom: vučeš prst po ekranu i letelica ga prati, a puca dok držiš prst. Telefon drži uspravno."
    ],
    links: [{ label: "Igraj u browseru", url: "igra/", kind: "play" }]
  },
  {
    slug: "vikendica",
    title: "3D vikendica",
    cat: "Kuća i prostor",
    status: "Radi",
    size: "big",
    icon: "house",
    thumb: "images/plocice/vikendica.jpg",
    cover: "images/vikendica.jpg",
    gallery: ["images/vikendica/10-godina-jesen.jpg","images/vikendica/20-godina-leto.jpg","images/vikendica/20-godina-odozgo.jpg"],
    short: "Vikendica kao 3D model koji možeš da okrećeš, zumiraš i gledaš iz vazduha.",
    story: [
      "Kad sam bio na vikendici u selu, slikao sam kuću i dvorište i palo mi je na pamet da slike ubacim u AI i vidim da li od njih može da „sklopi“ 3D model. Na kraju je AI uradio mnogo više nego što sam zamišljao. Ceo model može da se okreće, zumira i gleda iz vazduha.",
      "Na njemu su ucrtana postojeća stabla i voćke koje tek planiram da posadim, pa se vidi kako će imanje izgledati za 10 i za 20 godina, i kako izgleda u različito doba godine.",
      "Upravljanje: levi klik okreće model, a desni pomera fokus. Na telefonu jednim prstom okrećeš model, a sa dva pomeraš fokus.",
      "Obavezno probaj:\n- kako će imanje izgledati sada, za 10 i za 20 godina\n- kako imanje izgleda u proleće, leto, jesen i zimu"
    ],
    links: [{ label: "Otvori model", url: "https://hejtazzman.github.io/vikendica/", kind: "open" }]
  },
  {
    slug: "travel-advisor",
    title: "Travel Advisor",
    cat: "AI asistenti",
    status: "Radi lokalno",
    size: "big",
    icon: "compass",
    thumb: "images/plocice/travel-advisor.jpg",
    cover: "images/travel-advisor.jpg",
    gallery: ["images/travel/izbor.jpg","images/travel/destinacija.jpg","images/travel/racunica.jpg"],
    short: "Kažeš kakav odmor želiš, a on pretraži aranžmane, hotele i letove i predloži gde da ideš.",
    story: [
      "Mala aplikacija iza koje stoji mnogo pretrage. Pomaže tebi i partneru, ili celoj porodici, da odlučite gde da putujete. Zadaš datume i kakav odmor želiš: more, city break, avantura, mir ili bilo šta drugo.",
      "AI onda prođe kroz aranžmane domaćih agencija, ali i kroz varijantu „sam svoj organizator“: hoteli, prevoz i avio karte po najboljoj ceni. Na kraju dobiješ lepo složenu stranicu sa predlozima: gde da ideš i zašto, koji hoteli, kolika je cena i od čega se sastoji, uz mogućnost da promeniš datume ili let."
    ],
    links: []
  },
  {
    slug: "plan-stana",
    title: "Plan stana u 3D",
    cat: "Kuća i prostor",
    status: "Radi",
    size: "normal",
    icon: "building",
    thumb: "images/plocice/plan-stana.jpg",
    cover: "images/stan/plan-u-3d.jpg",
    gallery: ["images/stan/odozgo.jpg","images/stan/setnja.jpg","images/stan/biblioteka.jpg","images/stan/stilovi.jpg","images/stan/pogledi.jpg","images/stan/render.jpg"],
    short: "Pošalješ mi plan ili skicu stana, a dobiješ link na 3D model kroz koji možeš da se šetaš i u kome sam pomeraš nameštaj.",
    story: [
      "Od običnog plana stana, kakav stoji u oglasu, nastaje uređen 3D model po merama. Gledaš ga odozgo kao kuću za lutke ili prošetaš kroz njega kao da si unutra, iz sobe u sobu.",
      "! Hoćeš model svog stana? Pošalji mi plan ili skicu, najbolje sa merama. Ja to ubacim u svoj Claude sistem, on napravi model, a ti od mene dobiješ link. Na ovoj stranici ne možeš sam da ubaciš plan, sve ide preko mene.",
      "Obavezno probaj:\n- stil: isti stan u osam stilova, od skandinavskog do rustičnog\n- pomeranje nameštaja: vučeš, okrećeš i menjaš mere, a crveno znači da komad ne staje\n- biblioteku: 33 komada, od ormana i stolova do biljaka i lampi\n- šetnju: strelicama na računaru, a prstom na telefonu",
      "Kad ti se neki ugao dopadne, zapamtiš ga i pošalješ mi zahtev, a ja ti vratim realističnu sliku tog pogleda. Tvoj raspored ostaje sačuvan u tvom pregledaču.",
      "Link vodi na primer, stan na Voždovcu. Otvara se u pregledaču, bez instaliranja i bez naloga. Model služi za isprobavanje rasporeda i ideja, a pre kupovine nameštaja izmeri stan i uživo."
    ],
    links: [{ label: "Prošetaj kroz stan", url: "https://claude.ai/artifact/Cnd6v9aRoPyU5Vcz13UFiC", kind: "open" }]
  },
  {
    slug: "plan-kuce",
    title: "Plan kuće u 3D",
    cat: "Kuća i prostor",
    status: "Radi",
    size: "normal",
    icon: "house",
    thumb: "images/plocice/plan-kuce.jpg",
    cover: "images/kuca/plan-u-3d.jpg",
    gallery: ["images/kuca/prizemlje.jpg","images/kuca/setnja.jpg","images/kuca/konstrukcija.jpg","images/kuca/gradnja.jpg","images/kuca/crtezi.jpg"],
    short: "Od plana male kuće do 3D modela: spolja, iznutra, kostur, instalacije i gradnja korak po korak.",
    story: [
      "Jasmin je mala kuća sa galerijom, čiji sam plan kupio dok razmišljam o vikendici. Plan ima samo osnove i dve slike, a ja sam hteo da vidim kako se takva kuća zaista gradi. Zato je AI od njega napravio ceo 3D model, u dve varijante: drvenoj i zidanoj.",
      "Obavezno probaj:\n- prizemlje i galeriju, sa skinutim krovom\n- konstrukciju: šta drži kuću u drvenoj, a šta u zidanoj varijanti\n- gradnju: 16 faza, od temelja do useljenja, sa ljudima i mašinama\n- instalacije: gde idu voda, kanalizacija i struja\n- šetnju kroz sobe",
      "Iz istog modela izlaze i crteži sa merama, preseci i spisak materijala, pa izvođaču mogu da pošaljem jasan zahtev za ponudu.",
      "Isto može i za kuću koja već postoji. Tako sam po planovima i fotografijama dobio model naše vikendice.",
      "! Imaš plan ili skicu kuće? Pošalji mi, pa ja to ubacim u svoj Claude sistem i vratim ti link na model. Na ovoj stranici ne možeš sam da ubaciš plan, sve ide preko mene.",
      "Ovo je idejni model, za razmišljanje i prve ponude. Za dozvolu i gradnju i dalje treba projektant."
    ],
    links: [{ label: "Otvori model kuće", url: "https://claude.ai/artifact/9MtqgEmtyXHrktdej2MWqA", kind: "open" }]
  },
  {
    slug: "gde-je-dobro-ziveti",
    title: "Gde je dobro živeti",
    cat: "Kuća i prostor",
    status: "Radi",
    size: "normal",
    icon: "compass",
    thumb: "images/plocice/gde-ziveti.jpg",
    cover: "images/gde-ziveti/ocene.jpg",
    gallery: ["images/gde-ziveti/adresa.jpg"],
    short: "Mapa koja ocenjuje delove Beograda po onome što je tebi važno i pokazuje koliko je od neke adrese peške do škole, prevoza ili parka.",
    story: [
      "Beograd je podeljen na oko 3.000 polja sa ocenom do 100. Zelena su bolja, crvena lošija, siva nemaju dovoljno podataka, a klikom na polje vidiš od čega se ocena sastoji.",
      "Obavezno probaj:\n- Šta ti je važno: izaberi šta ti je ključno, a šta ne gledaš, i mapa se odmah prebojava\n- Proveri adresu: upiši ulicu i broj i vidi puteve do najbližeg stajališta, vrtića, škole, prodavnice, parka i ostalog, sa minutima hoda",
      "Sve se računa u tvom pregledaču, pa se adresa koju upišeš nigde ne šalje. Prva provera adrese preuzme oko 3 MB.",
      "Ocene su okvirne, a pojedina mesta mogu da nedostaju. Ako vidiš nešto što nije tačno, javi mi."
    ],
    links: [{ label: "Otvori mapu", url: "https://hejtazzman.github.io/gde-je-dobro-ziveti/", kind: "open" }]
  },
  {
    slug: "sta-radimo",
    title: "Šta radimo?",
    cat: "Igre i zabava",
    status: "Radi",
    size: "normal",
    icon: "wheel",
    thumb: "images/plocice/sta-radimo.jpg",
    cover: "images/sta-radimo/pocetna.jpg",
    gallery: ["images/sta-radimo/ideje.jpg","images/sta-radimo/kuhinje.jpg","images/sta-radimo/tocak.jpg"],
    short: "Katalog ideja za druženje u Beogradu: filtriraš po društvu i budžetu, a kad niko ne može da odluči, zavrtiš točak.",
    story: [
      "Svako društvo zna za ono „šta radimo za vikend?“ posle kog niko ništa ne predloži. Zato sam uz pomoć AI-ja napravio katalog sa preko 90 ideja: od kuglanja, escape rooma i izleta do večeri kod nekoga kući, restorana i radionica.",
      "Kažeš koliko vas je, koje je doba godine, gde biste i koliko biste da potrošite, a stranica pokaže samo ono što odgovara. Većina ideja ima i konkretne predloge sa slikama: filmove, igre, mesta u gradu ili restorane po kuhinjama, sa adresom i linkom ka Google mapi.",
      "Obavezno probaj:\n- točak koji bira umesto vas, i na početku i u karticama sa više opcija\n- uži izbor: srcem označiš ideje, pa kopiraš poruku u grupu i glasate\n- turnir parova, koji pamti ko je koga pobedio",
      "Radi na telefonu i na računaru, bez instaliranja i bez naloga. Cene su okvirne, pa pre polaska proveri kod samog mesta."
    ],
    links: [{ label: "Otvori katalog ideja", url: "https://claude.ai/artifact/JGXVw16WceLnHpN5pt5FfK", kind: "open" }]
  },
  {
    // Namerno 8. po redu: na računaru (4 kolone) pada tačno ispod Travel Advisora
    slug: "hoteli-na-mapi",
    title: "Koji hotel da odaberem?",
    cat: "AI asistenti",
    status: "Radi",
    size: "normal",
    icon: "bed",
    thumb: "images/plocice/hoteli-na-mapi.jpg",
    cover: "images/hoteli/mapa.jpg",
    gallery: ["images/hoteli/hotel.jpg","images/hoteli/sami.jpg","images/hoteli/vreme.jpg"],
    short: "Kad već znaš gde i kada putuješ: svi hoteli na jednoj mapi, sa cenama za tvoje datume i upozorenjima iz recenzija.",
    story: [
      "Kad su destinacija i datumi već odlučeni, ostaje najteži deo: koji hotel. Kažem AI-ju koju agenciju gledam ili mu pošaljem linkove sa Bookinga, a on skupi sve hotele i složi ih na interaktivnu mapu.",
      "Za svaki hotel dobijem cenu za svaki termin polaska, broj noćenja i vrstu usluge (samo noćenje, doručak, polupansion, pun pansion), ocenu sa Bookinga po kategorijama i šta piše u stvarnim recenzijama gostiju: šta hvale, na šta se žale i šta je dobro da znam pre rezervacije. Tu su i linkovi ka hotelu kod agencije i na Bookingu.",
      "Može i poređenje sa varijantom „sami organizujemo“: AI nađe direktan let, cenu predatog prtljaga i prevoz od aerodroma, pa se pored cene aranžmana vidi i koliko bi koštali let i hotel kupljeni odvojeno. Hoteli iz agencije i oni koje bukiramo sami su na mapi u različitim bojama.",
      "Hotele koji nam ne odgovaraju sakrijem jednim klikom, a ostale filtriram po zvezdicama i usluzi i ređam po ceni ili oceni. Tu je i vremenska prognoza sa temperaturom mora za te dane. Na kraju dobijem link koji mogu da pošaljem onome s kim putujem, bez instaliranja i bez naloga."
    ],
    links: [{ label: "Otvori mapu", url: "https://claude.ai/artifact/LfAWLUQ8uXwFmmx45aoV1A", kind: "open" }]
  },
  {
    slug: "marketing-os",
    title: "Marketing OS",
    cat: "Marketing",
    status: "Radi",
    size: "normal",
    icon: "network",
    thumb: "images/plocice/marketing-os.jpg",
    cover: "images/marketing/marketing-os-mapa.jpg",
    gallery: ["images/marketing/marketing-os-uvod.jpg"],
    short: "Moj AI sistem koji vodi marketing od početka do kraja: devet AI agenata, a čovek odobrava.",
    story: [
      "Sistem koji sam napravio da vodi ceo marketinški posao: istraživanje, strategiju, sadržaj, SEO i izveštaje. Devet specijalizovanih AI agenata deli posao, a pre pisanja svaki prvo pročita profil brenda klijenta, pa sve zvuči kao taj brend.",
      "Zahtev stigne preko Slacka, glavni agent ga dodeli pravom specijalisti, nacrt prođe proveru kvaliteta i činjenica, a onda ga pregleda čovek. Ništa se ne objavljuje samo.",
      "Ovo je sistem koji koristim u svom poslu. Na sajtu je opisan sa animiranom mapom koja pokazuje kako se delovi povezuju, pa ga ne možeš isprobati, ali možeš da vidiš kako radi."
    ],
    links: [{ label: "Pogledaj na mom sajtu", url: "https://markotanaskovic.net/marketing-os-system/", kind: "view" }]
  },
  {
    slug: "content-factory",
    title: "Content Factory",
    cat: "Marketing",
    status: "Radi",
    size: "normal",
    icon: "layers",
    thumb: "images/plocice/content-factory.jpg",
    cover: "images/marketing/content-factory-mapa.jpg",
    gallery: ["images/marketing/content-factory-uvod.jpg"],
    short: "Deo Marketing OS-a za sadržaj: prvo istraživanje, pa strategija, pa tekstovi.",
    story: [
      "Sistem za pravljenje sadržaja koji ne počinje pisanjem, nego istraživanjem: šta već postoji, šta radi konkurencija i šta publika zaista pita. Tek onda dolaze teme, ključne reči i plan kampanje.",
      "Na osnovu toga nastaju dugi članci, objave za LinkedIn i Instagram i email sekvence. Pre nego što bilo šta stigne do klijenta, prolazi proveru gramatike, stila i marketinški pregled, a rezultati se vraćaju u sistem kao lekcije za sledeći krug.",
      "Na sajtu možeš da vidiš animiranu mapu celog procesa."
    ],
    links: [{ label: "Pogledaj na mom sajtu", url: "https://markotanaskovic.net/content-factory/", kind: "view" }]
  },
  {
    slug: "seo-geo",
    title: "SEO/GEO sistem",
    cat: "Marketing",
    status: "Radi",
    size: "normal",
    icon: "search",
    thumb: "images/plocice/seo-geo.jpg",
    cover: "images/marketing/seo-geo-mapa.jpg",
    gallery: ["images/marketing/seo-geo-uvod.jpg"],
    short: "Da te nađu i na Google-u i u odgovorima AI alata kao što su ChatGPT i Perplexity.",
    story: [
      "Ljudi danas ne traže samo na Google-u, nego pitaju i ChatGPT, Perplexity i Google AI Overviews. Ovaj sistem jednim procesom radi za oba: da se sajt dobro rangira na Google-u i da ga AI alati citiraju kao izvor.",
      "Ide u krug: provera sajta i poređenje sa konkurencijom, istraživanje šta kupci stvarno traže, strategija, pisanje sadržaja, poboljšanje stranica i mesečni izveštaj. Onda sve iz početka, na osnovu novih podataka.",
      "Na sajtu je opisan sa animiranom mapom ciklusa."
    ],
    links: [{ label: "Pogledaj na mom sajtu", url: "https://markotanaskovic.net/seo-geo-optimisation/", kind: "view" }]
  },
  {
    slug: "clone-any-website",
    title: "Clone Any Website",
    cat: "Korisni alati",
    status: "Radi lokalno",
    size: "normal",
    icon: "copy",
    thumb: "images/plocice/clone-any-website.jpg",
    cover: "images/clone/racunar.jpg",
    gallery: ["images/clone/telefon.jpg"],
    short: "Daš mu adresu sajta, a dobiješ kopiju koja izgleda isto, ali je obična i brza HTML stranica.",
    story: [
      "Claude može da pogleda postojeći sajt i napravi njegovu kopiju u čistom HTML-u: isti raspored, boje, fontovi i tekstovi, i sve radi i na računaru i na telefonu. Kopija je obična stranica bez ikakve platforme iza, pa je brza i može da se postavi bilo gde.",
      "Prvi put sam to uradio za prijatelja čiji je sajt napravljen kao Flutter aplikacija. Na slikama su original i kopija jedan pored drugog, a ime i logo firme su zamućeni. Na telefonu je kopija čak urednija od originala.",
      "Korisno je kad hoćeš da preseliš sajt, da ga ubrzaš ili da na kopiji probaš novi izgled, a da ne diraš pravi sajt. Radim to samo za sajtove čiji vlasnik to traži."
    ],
    links: []
  },
  {
    slug: "novogradnja",
    title: "Mapa novogradnje",
    cat: "Kuća i prostor",
    status: "Radi",
    size: "normal",
    icon: "pin",
    thumb: "images/plocice/novogradnja.jpg",
    cover: "images/novogradnja.jpg",
    gallery: [],
    short: "Mapa Beograda sa novim zgradama i aktuelnim oglasima za stanove.",
    story: [
      "Mapa ima dva dela. Prvi pokazuje novogradnju u Beogradu, a drugi oglase za stanove sa različitih sajtova za nekretnine, pa se na jednom mestu vidi šta se trenutno prodaje."
    ],
    links: [{ label: "Otvori mapu", url: "https://hejtazzman.github.io/novogradnja-beograd/", kind: "open" }]
  },
  {
    slug: "rainmeter",
    title: "Rainmeter Custom Desktop",
    cat: "Igre i zabava",
    status: "Radi",
    size: "normal",
    icon: "screen",
    thumb: "images/plocice/rainmeter.jpg",
    cover: "images/rainmeter.jpg",
    gallery: [],
    short: "Gotov paket za Rainmeter: napravi desktop tačno po svom ukusu. Možeš da ga preuzmeš.",
    story: [
      "Rainmeter je jedan od najpopularnijih programa za uređivanje Windows desktopa. Ovaj projekat daje Claude-u sve što mu treba da ti napravi desktop tačno po meri: biraš koje widgete hoćeš, koje informacije prikazuju, kako izgledaju i kako rade.",
      "U projektu je već dosta toga spremno, pa možeš da promeniš boje, prepraviš postojeće ili napraviš potpuno svoj izgled od nule. Preuzmi ceo projekat i igraj se.",
      "Na internetu sigurno možeš da nađeš slike kako su ljudi sredili svoje desktope. Sada, uz Claude, i ti možeš da središ svoj desktop da izgleda tačno onako kako želiš."
    ],
    links: [
      { label: "Preuzmi projekat", url: null, kind: "download" },
      { label: "Preuzmi Rainmeter", url: "https://www.rainmeter.net/", kind: "open" },
      { label: "Pogledaj tuđe desktope", url: "https://www.reddit.com/r/Rainmeter/top/?t=all", kind: "open" }
    ]
  },
  {
    slug: "youtube-mp3",
    title: "YouTube u MP3",
    cat: "Korisni alati",
    status: "Radi",
    size: "normal",
    icon: "music",
    thumb: "images/plocice/youtube-mp3.jpg",
    cover: "images/youtube-mp3.jpg",
    gallery: [],
    short: "Pretvara YouTube Music plejliste u MP3 za tvoju ličnu muzičku biblioteku.",
    story: [
      "Koristi postojeći alat koji prebacuje YouTube video u druge formate. Meni je trebao za nešto konkretno: da YouTube Music plejliste izvezem u MP3 i tako napravim svoju biblioteku za ličnu upotrebu i istraživanje muzike."
    ],
    links: [{ label: "Preuzmi aplikaciju", url: null, kind: "download" }]
  },
  {
    slug: "price-tracker",
    title: "PriceTracker",
    cat: "Korisni alati",
    status: "Radi",
    size: "normal",
    icon: "tag",
    thumb: "images/plocice/price-tracker.jpg",
    cover: null,
    gallery: ["images/price-tracker.jpg"],
    short: "Prati cene proizvoda koje izabereš i javi ti kad poskupe ili pojeftine.",
    story: [
      "Mali web crawler za praćenje cena. Prvo potraži proizvod i pronađe koji sajtovi ga prodaju, a onda prati cenu i javi ti kad se promeni, onako kako si mu zadao: kad padne, kad poraste ili oba. Radi online, pa ništa ne mora da ti bude uključeno na računaru. Ti samo izabereš kako želiš da dobijaš obaveštenja: mejlom ili preko Telegrama. Može da se podesi i za WhatsApp, ali je Telegram besplatan."
    ],
    links: []
  },
  {
    slug: "nadji-mi-posao",
    title: "Nađi mi posao",
    cat: "Posao i karijera",
    status: "Radi lokalno",
    size: "normal",
    icon: "search",
    cover: null,
    gallery: [],
    short: "Pretražuje sajtove za posao, poredi oglase sa tvojim planovima i CV-jem i spremi prijavu.",
    story: [
      "Sistem koji sam napravio dok sam tražio posao. Pretražuje sve sajtove za zapošljavanje u Srbiji, LinkedIn i sajtove za rad na daljinu (remote). Zatim svaki oglas poredi sa tvojim karijernim planom, CV-jem i kriterijumima koje mu zadaš. Prati koji su oglasi novi, a koji stariji.",
      "Kad ti se neki posao dopadne, prepravi CV baš za to mesto i napiše propratno pismo, pa ti ostaje samo da pošalješ prijavu. Štedi ogromnu količinu vremena."
    ],
    links: []
  },
  {
    slug: "job-vetting",
    title: "Job Offer Vetting Agent",
    cat: "Posao i karijera",
    status: "Radi",
    size: "normal",
    icon: "check",
    cover: null,
    gallery: [],
    short: "Nalepiš oglas, a za minut dobiješ odgovor: da li da se prijaviš ili ne, i zašto.",
    story: [
      "Ovo sam koristio skoro svaki dan dok sam tražio posao. Nalepiš oglas sa LinkedIna ili bilo kog drugog sajta, a agent proveri firmu, način na koji je oglas napisan i koliko odgovara tvom CV-ju i onome što želiš u karijeri.",
      "Na kraju dobiješ jasnu odluku, prijavi se ili preskoči, sa objašnjenjem zašto. Sve to za oko minut."
    ],
    links: [{ label: "Otvori gem", url: null, kind: "open" }]
  },
  {
    slug: "cv-tailor",
    title: "CV Tailor AI",
    cat: "Posao i karijera",
    status: "Radi",
    size: "normal",
    icon: "doc",
    cover: null,
    gallery: [],
    short: "Ubaciš CV i oglas, a on ti predloži šta da promeniš da bi bio što bolji kandidat za tu poziciju.",
    story: [
      "Jedan od mojih prvih AI projekata, iz kog je kasnije nastao Nađi mi posao. Ubaciš svoj CV i oglas koji te zanima, a aplikacija ih uporedi i da ti konkretne savete šta da promeniš ili dopuniš u CV-ju da bi bio konkurentniji i bolje odgovarao oglasu."
    ],
    links: [{ label: "Isprobaj", url: null, kind: "open" }]
  },
  {
    slug: "360-corporate",
    title: "360 Corporate View",
    cat: "Posao i karijera",
    status: "Radi",
    size: "normal",
    icon: "bank",
    cover: null,
    gallery: [],
    short: "Kompletna provera bilo koje firme: osnovne informacije, finansije, kultura, crvene zastavice i konačna ocena.",
    story: [
      "Jedan od gemova koje sam najviše koristio dok sam tražio posao. Pošto je napravljen kao Gemini gem, radi veoma brzo. Postoji i kao aplikacija u Google AI Studiju.",
      "Ukucaš ime firme, a on istraži sve što je bitno: osnovne podatke, finansijsku stabilnost i javno objavljene finansije, kulturu u firmi, šta zaposleni i drugi pričaju o njoj i da li postoje crvene zastavice, kao što su istrage, problemi sa likvidnošću ili skandali. Svaku oblast oceni posebno, a na kraju ti da i ukupnu ocenu.",
      "Preporučujem svima kao jednostavan alat koji brzo analizira bilo koju firmu."
    ],
    links: [
      { label: "Otvori gem", url: null, kind: "open" },
      { label: "Otvori aplikaciju", url: null, kind: "open" }
    ]
  },
  {
    slug: "action-figure",
    title: "AI Action Figure Generator",
    cat: "AI asistenti",
    status: "Radi",
    size: "normal",
    icon: "figure",
    cover: null,
    gallery: [],
    short: "Ubaciš svoju fotku i postaneš akciona figurica, u stilu crtaća, stripa ili bilo čega što poželiš.",
    story: [
      "Napravio sam je pre nekoliko meseci, kad je ovaj trend bio na vrhuncu. Ubaciš svoj portret ili fotografiju celog tela, a aplikacija od tebe napravi akcionu figuricu. Ima gotove stilove, kao što su crtani filmovi i poznati stripovi, ali možeš da tražiš i bilo šta drugo.",
      "Neki od vas su je već probali: par ljudi se oduševilo, a za većinu je bila zabava za jedno veče. Probaj ponovo, možda te sad iznenadi."
    ],
    links: [{ label: "Napravi svoju figuricu", url: null, kind: "open" }]
  },
  {
    slug: "jarvis",
    title: "Jarvis",
    cat: "AI asistenti",
    status: "Radi lokalno",
    size: "normal",
    icon: "mic",
    cover: null,
    gallery: [],
    short: "Glasovni asistent po uzoru na Jarvisa iz Marvelovih filmova, sa britanskim naglaskom.",
    story: [
      "AI asistent inspirisan Jarvisom iz Marvelovih filmova. Moja verzija je zasnovana na javnom open-source projektu Open Jarvis. Ti mu nešto kažeš, on to prosledi AI-ju, a odgovor ti izgovori onim prepoznatljivim britanskim naglaskom.",
      "Napravljen je i testiran, ali radi samo na mom računaru, pa ne može da se isproba preko interneta. Ako hoćeš svog, kreni od javnog Open Jarvis projekta, a ja ga rado pokazujem uživo."
    ],
    links: [{ label: "Open Jarvis na GitHubu", url: null, kind: "open" }]
  },
  {
    slug: "business-idea",
    title: "Business Idea Guide",
    cat: "AI asistenti",
    status: "Radi",
    size: "normal",
    icon: "bulb",
    cover: null,
    gallery: [],
    short: "Imaš poslovnu ideju? Ovaj gem je proveri: tržište, konkurenciju, izvodljivost, prednosti i mane.",
    story: [
      "Gem za svakog ko ima neku poslovnu ideju, bilo koje vrste. Provede te kroz ceo proces provere: samu ideju, poslovni plan, nišu i konkurenciju.",
      "Na kraju dobiješ jasnu sliku koliko je ideja izvodljiva i koje su joj prednosti i mane, pre nego što uložiš vreme i novac."
    ],
    links: [{ label: "Otvori gem", url: null, kind: "open" }]
  },
  {
    slug: "pdf-extractor",
    title: "PDF Data Extractor",
    cat: "Korisni alati",
    status: "Prototip",
    size: "normal",
    icon: "table",
    cover: null,
    gallery: [],
    short: "Kažeš koji podaci ti trebaju, a on ih sam izvuče iz PDF dokumenata i složi u tabelu.",
    story: [
      "Prototip koji pokazuje šta AI može da uradi sa dokumentima, zamišljen kao osnova za neku buduću aplikaciju. Ubaciš PDF i kažeš koja polja su ti bitna, a aplikacija ih izvuče i složi u tabelu. To radi i sa svakim sledećim dokumentom ili sa celom gomilom odjednom.",
      "Ideja je jednostavna: ako moraš da prođeš kroz mnogo dokumenata i iz svakog prepišeš iste podatke, podesiš to jednom, a posle sistem izvlači podatke i popunjava tabelu umesto tebe."
    ],
    links: [{ label: "Isprobaj", url: null, kind: "open" }]
  },
  {
    slug: "investment-kalkulator",
    title: "Investment kalkulator",
    cat: "Korisni alati",
    status: "Radi",
    size: "small",
    icon: "chart",
    cover: null,
    gallery: [],
    short: "Pokazuje kako ulaganje raste kroz godine. Koristan za svakog ko tek razmišlja o ulaganju.",
    story: [
      "Ovaj kalkulator nisam pravio ja, već je jedan od gotovih primera u Google AI Studiju, ali mi se toliko svideo da sam hteo da ga stavim ovde.",
      "Grafički pokazuje kako ulaganje raste kroz vreme, pa je zgodan za svakog ko se tek upoznaje sa ulaganjem."
    ],
    links: [{ label: "Otvori kalkulator", url: null, kind: "open" }]
  }
];

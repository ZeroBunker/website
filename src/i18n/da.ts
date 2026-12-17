/* Danish copy. Same shape as src/i18n/ro.ts. */
import { NB, plural, type P } from "./shared";
import type { Content } from "./ro";

/** "1 til 3" when the limit is known, otherwise a phrase without a number ("virksomhed" and "udbyder" are both common gender). */
const range = (p: P) => (p.maxProviders ? `1 til ${p.maxProviders}` : "en eller flere");

export const da: Content = {
  meta: {
    title: "ZeroBunker — et åbent projekt for kold lagring på LTO, med uafhængige virksomheder",
    description:
      "ZeroBunker er ikke en lagringsvirksomhed, men et open source-projekt med et katalog over uafhængige virksomheder. Du krypterer på din egen enhed, vælger virksomhederne, og hver af dem opbevarer en kopi offline på LTO-bånd.",
    ogLocale: "da_DK",
  },
  skip: "Gå til indholdet",
  nav: {
    label: "Sektioner",
    menu: "Menu",
    how: "Sådan virker det",
    roles: "Hvem gør hvad",
    providers: "Udbydere & priser",
    become: "Bliv udbyder",
    downloads: "Download",
    faq: "FAQ",
  },
  theme: { label: "Tema", system: "Som systemet", light: "Lyst", dark: "Mørkt" },
  langSwitch: { label: "Sprog", menu: "Vælg sprog" },
  ids: {
    how: "saadan-virker-det",
    roles: "hvem-goer-hvad",
    zk: "zero-knowledge",
    providers: "udbydere",
    transparency: "gennemsigtighed",
    become: "bliv-udbyder",
    openSource: "open-source",
    downloads: "download",
    faq: "faq",
  },

  hero: {
    eyebrow: "Et åbent, distribueret projekt · Zero Knowledge Cold Storage",
    title: "Kold lagring på LTO-bånd, hos uafhængige virksomheder, du selv vælger.",
    lead:
      "ZeroBunker er ikke en lagringsvirksomhed. Det er et åbent projekt: open source-software og et katalog, hvor uafhængige virksomheder – hver med sit eget udstyr, sit eget land, sine egne priser og betalingskonti – opbevarer kopier af dine arkiver, krypteret på din egen enhed.",
    lead2: (p: P) =>
      `Du vælger ${range(p)} virksomheder, og hver af dem opbevarer en komplet kopi. Der er ingen central virksomhed, der har alle arkiverne eller pengene: hver kopi og hver betaling går direkte til den virksomhed, du har valgt. Intet månedligt abonnement.`,
    status: (p: P) =>
      p.listState === "list"
        ? `I kataloget lige nu: ${p.providerCount} ${plural(p.providerCount, "godkendt virksomhed", "godkendte virksomheder")} i ${p.countryCount} ${plural(p.countryCount, "land", "lande")}.`
        : p.listState === "empty"
          ? "Kataloget har endnu ingen godkendte virksomheder; det åbner, efterhånden som virksomheder bliver godkendt."
          : null,
    statusLink: "Se kataloget",
    ctaDownload: "Download appen",
    ctaProviders: "Se udbydere og priser",
    card: {
      title: "Sådan betaler du",
      inLabel: "På vej ind",
      inNote: "midlertidig plads + arkivering, én gang",
      storeLabel: "Mens det ligger på bånd",
      storeNote: "intet månedligt eller årligt gebyr",
      outLabel: "På vej ud",
      outNote: "gendannelse, kun når du har brug for det",
      perTb: `/${NB}TB`,
      perMonth: "/ måned",
      from: "fra",
      fromArchive: "arkivering",
      fromRestore: "gendannelse",
      foot: (p: P) =>
        p.from
          ? `Priserne fastsættes af hver virksomhed; her vises de laveste i det aktuelle katalog. Hertil kommer midlertidig plads, mens du uploader, fra ${p.from.staging}${NB}/${NB}TB${NB}/${NB}dag.`
          : p.listState === "empty"
            ? "Hver virksomhed fastsætter sine egne priser; der er endnu ingen virksomhed i kataloget."
            : "Hver virksomhed fastsætter sine egne priser. Det aktuelle katalog med priser vises i appen.",
      noFee: "Projektet tager intet gebyr.",
    },
  },

  roles: {
    title: "Hvem gør hvad",
    intro: "ZeroBunker har tre parter. Ingen af dem har alene alles arkiver og penge.",
    cards: (p: P) => [
      {
        title: "ZeroBunker-projektet",
        sub: "softwaren og kataloget",
        does: [
          p.license
            ? `Udgiver open source-softwaren under ${p.license}-licensen: serveren og desktopappen.`
            : "Udgiver open source-softwaren: serveren og desktopappen.",
          "Driver det offentlige katalog over virksomheder og godkender hver virksomhed, før den vises der.",
          "Håndhæver reglen om månedlig verifikation og offentliggør hver virksomheds historik, inklusive hændelser.",
          "Hoster din konto og oplysningerne om dine bokse uden at kunne læse indholdet.",
        ],
        not: "Opbevarer ingen bånd, modtager ingen betalinger og tager intet gebyr.",
      },
      {
        title: "De deltagende virksomheder",
        sub: "lagringsudbyderne",
        does: [
          "Uafhængige virksomheder, hver med sit eget LTO-udstyr, sit eget land, sin egen lagring, sine egne priser og betalingskonti (kort via Stripe og/eller Bitcoin).",
          "Hver af dem opbevarer en komplet kopi af de bokse, der vælger den: den modtager de krypterede data, skriver dem til bånd og opbevarer dem offline.",
          "Modtager betalinger direkte og udfører gendannelser.",
          "Bekræfter hver måned, at alle bånd er tilgængelige; ellers ryger den ud af kataloget.",
        ],
        not: "Kan ikke læse dataene og modtager ikke dit navn eller boksens navn via platformen.",
      },
      {
        title: "Dig, kunden",
        sub: "nøglen bliver hos dig",
        does: [
          "Du krypterer dataene på din computer, i appen.",
          `Du vælger ${range(p)} virksomheder, helst i forskellige lande.`,
          "Du betaler hver virksomhed direkte, én gang ved oprettelsen; en gendannelse kun til den virksomhed, du gendanner fra.",
          "Du opbevarer boksens adgangssætning og arkivkoden.",
        ],
        not: "Uden din adgangssætning og din kode kan ingen åbne dataene.",
      },
    ],
    join: "Driver du en virksomhed med LTO-udstyr? Bliv udbyder",
  },

  benefitsTitle: "Hvorfor et distribueret projekt",
  facts: (p: P) => [
    {
      title: "Ingen enkelt virksomhed i midten",
      text: `Vælg ${range(p)} virksomheder; hver opbevarer en komplet kopi, i sit eget land, på sine egne kassetter. Hvis én falder fra, påvirkes kopierne hos de andre ikke.`,
    },
    { title: "Krypteret på din enhed", text: "Appen krypterer dine filer med age, før de forlader din computer. Hverken virksomhederne eller projektet kan læse dem." },
    { title: "LTO-bånd, offline", text: "Hver kopi skrives til LTO-kassetter, der opbevares afkoblet fra ethvert netværk." },
    { title: "Ingen løbende omkostninger, intet gebyr", text: "Du betaler én gang, ved oprettelsen, direkte til hver virksomhed. Intet månedligt gebyr; projektet tager intet af betalingen." },
    { title: "Offentlig historik", text: "Hver virksomhed har en offentlig historik: siden hvornår den arkiverer, hvor meget den har forseglet, månedlige verifikationer og hændelser, med rapport." },
    {
      title: "Open source",
      text: p.license
        ? `Serveren og desktopappen er open source (${p.license}). Du kan tjekke præcis, hvad hver af dem gør.`
        : "Serveren og desktopappen er open source. Du kan tjekke præcis, hvad hver af dem gør.",
    },
  ],

  how: {
    title: "Sådan virker det",
    intro: "Alt foregår i desktopappen – den samme for kunder og udbydere.",
    steps: (p: P) => [
      {
        title: "Vælg plads og nøgle",
        text: "Vælg, hvor meget midlertidig plads du har brug for, og hvor mange dage du vil have til upload, og derefter boksens nøgle: en adgangssætning eller din egen age-nøgle. Adgangssætningen forlader aldrig din computer.",
      },
      {
        title: "Vælg virksomhederne",
        text: `Vælg ${range(p)} udbydere fra det offentlige katalog – uafhængige virksomheder: du kan se hver enkelts land, priser, betalingsmetoder og historik. Hver af dem opbevarer en komplet kopi.`,
      },
      {
        title: "Betal hver udbyder",
        text: "Én betaling pr. valgt udbyder, direkte til dens konto, med kort eller i Bitcoin: midlertidig plads og arkivering, beregnet ud fra den valgte størrelse. Boksen åbnes, når alle er betalt.",
      },
      {
        title: "Appen krypterer og uploader",
        text: "Hver fil krypteres én gang, på din computer, og det samme krypterede indhold uploades til hver udbyders midlertidige plads.",
      },
      {
        title: "Forsegl og få koden",
        text: "Forseglingen er gratis. Du får en arkivkode som ZB-XXXX-XXXX-XXXX-XXXX, og hver udbyder skriver sin kopi til LTO-bånd, der opbevares offline.",
      },
      {
        title: "Gendan, når du har brug for det",
        text: "Indtast koden, vælg den udbyder, du vil gendanne fra, og betal den udbyders gebyr for gendannelse. Du downloader dataene i appen, som dekrypterer dem på din computer.",
      },
    ],
  },

  zk: {
    title: "Kun du har nøglen",
    intro:
      "Zero knowledge betyder, at dit arkiv opbevares, uden at nogen andre kan læse det. Krypteringen sker på din computer, og nøglen og arkivkoden bliver hos dig.",
    cols: [
      {
        title: "Hvad platformen ser",
        items: ["Din e-mailadresse og dit kontonavn", "Boksens navn, størrelse og status", "De udbydere, du har valgt, og betalingerne (beløb, status)"],
      },
      {
        title: "Hvad en udbyder ser",
        items: [
          "Identifikatorerne for boksen og dens kopi",
          "Størrelser og kontrolsummer for de krypterede data",
          "Betalinger for dens kopi – ikke dit navn, din e-mail eller boksens navn",
        ],
      },
      {
        title: "Hvad ingen andre end du ser",
        items: ["Indholdet af dine filer", "Filnavne og mappestruktur", "Boksens adgangssætning eller din hemmelige age-nøgle", "Arkivkoden, når du har bekræftet, at du har gemt den"],
      },
    ],
    keyTitle: "Nøglen er i din varetægt",
    key:
      "Fordi ingen andre har nøglen, kan ingen genskabe den: uden boksens adgangssætning (eller age-nøglefilen) og arkivkoden kan dataene ikke åbnes. Opbevar dem et sikkert sted, adskilt fra hinanden. Adgangskoden til din konto kan nulstilles når som helst.",
  },

  market: {
    title: "Udbydere og priser",
    intro:
      "Hver udbyder fastsætter sine egne priser. Du betaler én gang, ved oprettelsen, til hver valgt udbyder: midlertidig plads i uploadperioden og arkivering, begge beregnet ud fra den valgte størrelse. For en gendannelse betaler du kun den udbyder, du gendanner fra. Intet derimellem: intet lagringsgebyr og intet platformsgebyr.",
    summary: (n: number, c: number) => `${n} ${n === 1 ? "godkendt udbyder" : "godkendte udbydere"} i ${c} ${c === 1 ? "land" : "lande"}`,
    fromArchive: "Arkivering",
    fromStaging: "Midlertidig plads",
    fromRestore: "Gendannelse",
    from: "fra",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}dag`,
    unavailableTitle: "Den aktuelle udbyderliste vises i appen",
    unavailable:
      "Vi kunne ikke indlæse den offentlige udbyderliste lige nu. Hver udbyder fastsætter sine egne priser; appen viser den opdaterede liste med hver udbyders priser, land, betalingsmetoder og historik.",
    emptyTitle: "Ingen udbydere på listen endnu",
    empty: "Kataloget åbner, efterhånden som virksomheder bliver godkendt. Deres priser, lande og historik vises her, direkte fra kataloget.",
    emptyCta: "Driver du en virksomhed med LTO-udstyr? Bliv udbyder",
    live: {
      updated: (time: string) => `Opdateret kl. ${time}`,
      stale: (time: string) => `Listen kunne ikke opdateres; viser data fra ${time}.`,
      label: "Live-data fra kataloget",
    },
    sortLabel: "Sortér efter",
    sort: { price: "pris", name: "navn", country: "land" },
    cols: {
      provider: "Udbyder",
      country: "Land",
      archive: "Arkivering",
      staging: "Midlertidig plads",
      restore: "Gendannelse",
      methods: "Betaling",
      history: "Historik",
    },
    method: { card: "Kort", bitcoin: "Bitcoin" },
    tier: { h24: "24 t", d7: "7 dage", d30: "30 dage" },
    tierLong: { h24: "inden for 24 timer", d7: "inden for 7 dage", d30: "inden for 30 dage" },
    since: (d: string) => `siden ${d}`,
    newProvider: "ingen bokse endnu",
    sealed: (s: string) => `${s} forseglet`,
    verifications: (done: number, exp: number) => `månedlige verifikationer: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "ingen hændelser" : n === 1 ? "1 hændelse" : `${n} hændelser`),
    details: "Detaljer",
    languages: "Sprog",
    contact: "Kontakt",
    downloadDays: (d: number) => `Gendannede data kan downloades i ${d} ${plural(d, "dag", "dage")}.`,
    incidentsTitle: "Offentliggjorte hændelser",
    copiesAffected: (n: number) => (n === 1 ? "1 kopi berørt" : `${n} kopier berørt`),
    adminNote: "Bemærkning fra platformen",
    showAll: (n: number) => `Vis alle udbydere (${n})`,
    showLess: "Vis færre",
    rules: (p: P) => [
      "Hver valgt udbyder opbevarer en komplet kopi; du betaler hver af dem for midlertidig plads og arkivering, til deres egne priser.",
      "Arkivering afregnes efter den plads, du har valgt, ikke efter hvad du faktisk uploader. Ubrugt plads refunderes ikke.",
      "Forseglingen er gratis. Har du brug for flere uploaddage, forlænger du den midlertidige plads med én betaling til hver udbyder.",
      "En gendannelse afregnes efter, hvad du har forseglet, og betales til den udbyder, du gendanner fra.",
      p.min ? `Priser i euro. Hver betaling har et minimum på ${p.min}. 1 TB = 1000 GB.` : "Priser i euro. 1 TB = 1000 GB.",
    ],
    sameAsApp: "De samme priser som i appen, der viser dig det nøjagtige beløb for hver udbyder, før du betaler.",
  },

  calc: {
    title: "Beregner",
    intro: (p: P) => `Vælg størrelse, uploaddage og ${range(p)} udbydere.`,
    size: "Hvor meget plads?",
    sizeCustom: "Anden størrelse, i GB",
    days: "Hvor mange uploaddage?",
    daysCustom: "Andet antal dage",
    daysUnit: (n: number) => (n === 1 ? "1 dag" : `${n} dage`),
    providers: "Udbydere",
    providerN: (n: number) => `Udbyder ${n}`,
    add: "Tilføj en udbyder",
    remove: "Fjern",
    dropped: (names: string) => `${names} er ikke længere i kataloget og er fjernet fra beregningen.`,
    nowTitle: "Ved oprettelsen: én betaling til hver udbyder",
    stagingLine: (size: string, days: string) => `Midlertidig plads, ${size} × ${days}`,
    archiveLine: (size: string) => `Arkivering, ${size}`,
    payTo: (name: string) => `Betaling til ${name}`,
    total: "I alt ved oprettelsen",
    minApplied: (min: string) => `inkl. minimum på ${min} pr. betaling`,
    storeTitle: "Mens det ligger på bånd",
    storeLine: "Opbevaring, uanset hvor længe",
    laterTitle: "Senere, kun hvis du gendanner – fra én udbyder efter eget valg",
    restoreLine: (name: string) => `Gendannelse fra ${name}`,
    laterNote: "Gendannelser afregnes efter, hvad du faktisk har forseglet. Her antager vi, at du har fyldt hele pladsen ud.",
    gb: "GB",
  },

  transparency: {
    title: "Gennemsigtighed",
    paras: [
      "ZeroBunker lover ikke »for evigt« – det kan ingen ærligt love. Projektet lover en gennemsigtig proces og zero-knowledge-kryptering, og de deltagende virksomheder træffer alle rimelige foranstaltninger, så dit arkiv kan gendannes, så længe tjenesten findes.",
      "Til uerstattelige data anbefaler vi altid 3-2-1-reglen: tre kopier på mindst to typer medier, hvoraf én et andet sted. Kopier hos udbydere i forskellige lande hjælper; ZeroBunker er fortsat en ekstra kopi, ikke den eneste.",
    ],
    doTitle: "Hvad projektet konkret gør",
    do: [
      "Godkender hver udbyder, før den kommer på listen, når dens lagring og betalingsmetode har bestået de automatiske kontroller.",
      "Kræver, at hver udbyder hver måned bekræfter, at alle bånd er tilgængelige; en udbyder, der ikke bekræfter i tide, ryger af listen, indtil den gør det.",
      "Offentliggør hver udbyders historik, inklusive hændelser med datatab og en offentlig rapport, som udbyderen ikke kan redigere eller slette.",
      "Har ingens penge og tager intet gebyr: hver betaling går direkte til udbyderen.",
    ],
    termsLink: "Læs vilkår og betingelser",
  },

  become: {
    title: "Bliv udbyder",
    intro:
      "Har du LTO-udstyr og lyst til at opbevare arkiver for andre? På ZeroBunker fastsætter du selv dine priser, modtager betalinger direkte på din egen konto og betaler intet gebyr til platformen.",
    needTitle: "Det skal du bruge",
    needs: [
      "Mulighed for at skrive og læse LTO-kassetter og et sted at opbevare dem offline.",
      "S3-kompatibel lagring til midlertidigt uploadede data – for eksempel Hetzner Object Storage eller en anden S3-kompatibel tjeneste.",
      "Mindst én betalingsmetode: en Stripe-konto (til kort) og/eller en Bitcoin-wallet (en udvidet offentlig nøgle eller en adresse).",
      "Vilje til hver måned at bekræfte, at alle bånd er tilgængelige, og til åbent at oplyse om enhver kopi, der går tabt.",
    ],
    howTitle: "Sådan ansøger du",
    steps: [
      "Download appen, og opret en udbyderkonto.",
      "Udfyld din offentlige profil: navn, land, sprog, kontakt og dine priser.",
      "Forbind din lagring og din betalingsmetode; appen tjekker dem automatisk.",
      "Indsend din ansøgning; platformen gennemgår den og godkender dig eller fortæller dig, hvad der mangler.",
    ],
    note: "Adgangsnøgler til lagringen, Stripe-nøglen og Bitcoin-nøglen gemmes krypteret og vises ikke for nogen, heller ikke for platformens administratorer.",
    cta: "Download appen",
  },

  openSource: {
    title: "Open source",
    text: "Koden til serveren og desktopappen er åben: du kan selv tjekke, hvordan data krypteres, hvad der når frem til platformen, og hvad der når frem til udbyderne.",
    server: "Serverkode",
    desktop: "Desktopappens kode",
    license: (l: string) => `Licens: ${l}`,
  },

  downloads: {
    title: "Download appen",
    intro: "Én desktopapp til kunder og udbydere: kryptering, upload, forsegling og gendannelse.",
    desktopTitle: "Desktop",
    storesTitle: "App-butikker",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon og Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Download",
    open: "Åbn",
    soon: "Kommer snart",
    note: "Installationsfilerne udgives på GitHub Releases, i appens repository. De er i øjeblikket ikke kodesignerede, så dit styresystem viser en advarsel, når du installerer.",
  },

  faq: {
    title: "Spørgsmål",
    termsLink: "vilkår og betingelser",
    items: (p: P) => [
      {
        q: "Hvem har mine penge?",
        a: "Ingen andre end den udbyder, du betaler. Hver betaling går direkte til udbyderen: med kort via dens egen Stripe-konto eller i Bitcoin til dens egen wallet. Platformen hverken modtager, opbevarer eller flytter penge og tager intet gebyr. Eventuelle refusioner foretages af udbyderen.",
      },
      {
        q: "Kan udbyderne læse mine data?",
        a: "Nej. De modtager kun data, der er krypteret på din computer. Via platformen ser en udbyder identifikatorerne for boksen og dens kopi samt størrelser og kontrolsummer for de krypterede data – ikke dit navn, din e-mail eller boksens navn. Hvis du betaler med kort, ser udbyderen i sin egen Stripe-konto, hvad du indtaster ved betalingen.",
      },
      {
        q: "Hvad hvis en udbyder mister et bånd eller forsvinder?",
        a: "En udbyder, der mister en kopi, skal oplyse det ved den månedlige verifikation: kopien markeres som tabt, du får en e-mail, og hændelsen vises i udbyderens offentlige historik. En udbyder, der ikke bekræfter i tide, ryger af listen og får ingen nye bokse. Kopierne hos dine andre valgte udbydere påvirkes ikke – derfor kan det betale sig at vælge to eller tre i forskellige lande.",
      },
      {
        q: "Hvordan bliver udbyderne kontrolleret?",
        a: "Før godkendelsen tjekker appen automatisk, at udbyderens lagring virker, og at dens betalingsmetode er gyldig, og en administrator på platformen godkender eller afviser ansøgningen. Efter godkendelsen skal udbyderen hver måned bekræfte, at alle bånd er tilgængelige; den bekræftelse er udbyderens egen erklæring – platformen inspicerer ikke båndene fysisk. Historikken – udførte verifikationer og hændelser – er offentlig og kan ikke slettes af udbyderen.",
        terms: true,
      },
      {
        q: "Hvordan fungerer betaling i Bitcoin?",
        a: [
          p.bitcoinEnabled === false ? "Betaling i Bitcoin er ikke aktiveret på platformen lige nu; udbydere, der tager imod kort, kan du betale med kort." : null,
          p.quoteMinutes
            ? `Hvis udbyderen tager imod Bitcoin, viser appen dig en af udbyderens adresser og det nøjagtige beløb, gyldigt i ${p.quoteMinutes} minutter.`
            : "Hvis udbyderen tager imod Bitcoin, viser appen dig en af udbyderens adresser og det nøjagtige beløb, gyldigt i et begrænset tidsrum.",
          p.confirmations ? `Betalingen bekræftes efter ${p.confirmations} netværksbekræftelser.` : null,
          "Et for lille beløb eller en betaling, der ankommer efter udløb, bekræftes ikke automatisk: udbyderen gennemgår den. Bitcoin-transaktioner er af natur offentlige.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Hvorfor LTO-bånd?",
        a: "Magnetbånd er lavet til arkivering: kassetterne står på en hylde, afkoblet fra ethvert netværk, og egner sig til data, du skriver én gang og sjældent læser. Derfor betaler du ikke månedligt for det.",
      },
      {
        q: "Kan jeg tilføje filer efter forseglingen?",
        a: "Nej. En forseglet boks ændrer sig aldrig. Til nye data opretter du en ny boks.",
      },
      {
        q: "Hvad hvis jeg ikke bliver færdig med at uploade i tide?",
        a: "Du kan forlænge den midlertidige plads fra appen med én betaling til hver udbyder. Hvis den udløber, viser appen dig, indtil hvornår du stadig kan forlænge den; derefter slettes de uforseglede data.",
      },
      {
        q: "Hvor lang tid tager en gendannelse?",
        a: "Hver udbyder tilbyder et eller flere tidsmål (for eksempel 24 timer, 7 eller 30 dage) til forskellige priser. Appen viser tidsmålet og prisen, før du betaler, og klargjorte data kan downloades i et antal dage, som udbyderen fastsætter.",
      },
      {
        q: "Kan I gendanne mine data, hvis jeg mister boksens adgangssætning?",
        a: "Nej. Hverken platformen eller udbyderne har boksens adgangssætning eller din nøgle, og uden dem kan dataene ikke dekrypteres. Det samme gælder, hvis du mister arkivkoden.",
      },
      {
        q: "Kan jeg give en boks til en anden?",
        a: "Ja. En forseglet boks kan overføres fra appen til en anden ZeroBunker-konto; nøglen og koden giver du selv videre.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Kontakt",
    legal: "Juridisk",
    terms: "Vilkår og betingelser",
    privacy: "Privatlivspolitik",
    operator: "Platformens operatør",
    legalNote: "De juridiske tekster (vilkår og betingelser, privatlivspolitik) findes på rumænsk og engelsk.",
    openSource: "Kildekode",
    repoServer: "Server",
    repoDesktop: "Desktopapp",
    repoWebsite: "Denne hjemmeside",
    license: (l: string) => `${l}-licens`,
  },

  termsPage: {
    title: "Vilkår og betingelser — ZeroBunker",
    description: "ZeroBunkers vilkår og betingelser: platformen, uafhængige udbydere og kunder, betalinger, arkivering og gendannelse.",
    back: "Tilbage til forsiden",
  },

  privacyPage: {
    title: "Privatlivspolitik — ZeroBunker",
    description:
      "Hvilke data ZeroBunker og de udbydere, du vælger, behandler, hvorfor og hvor længe – og hvad ingen kan se: dine filer krypteres på din egen enhed.",
  },

  legalLinks: { terms: "Vilkår og betingelser", privacy: "Privatlivspolitik" },
};

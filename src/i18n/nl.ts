/* Dutch copy. Same shape as src/i18n/ro.ts. */
import { NB, plural, type P } from "./shared";
import type { Content } from "./ro";

/** "1 tot 3" when the limit is known, otherwise a phrase without a number. */
const range = (p: P) => (p.maxProviders ? `1 tot ${p.maxProviders}` : "een of meer");

export const nl: Content = {
  meta: {
    title: "ZeroBunker — een open project voor cold storage op LTO, met onafhankelijke bedrijven",
    description:
      "ZeroBunker is geen opslagbedrijf, maar een opensourceproject met een register van onafhankelijke bedrijven. Je versleutelt op je eigen apparaat, kiest de bedrijven en elk bedrijf bewaart een kopie offline op LTO-tape.",
    ogLocale: "nl_NL",
  },
  skip: "Naar de inhoud",
  nav: {
    label: "Secties",
    menu: "Menu",
    how: "Zo werkt het",
    roles: "Wie doet wat",
    providers: "Aanbieders & prijzen",
    become: "Aanbieder worden",
    downloads: "Downloaden",
    faq: "FAQ",
  },
  theme: { label: "Thema", system: "Zoals het systeem", light: "Licht", dark: "Donker" },
  langSwitch: { label: "Taal", menu: "Kies een taal" },
  ids: {
    how: "zo-werkt-het",
    roles: "wie-doet-wat",
    zk: "zero-knowledge",
    providers: "aanbieders",
    transparency: "transparantie",
    become: "aanbieder-worden",
    openSource: "open-source",
    downloads: "downloaden",
    faq: "faq",
  },

  hero: {
    eyebrow: "Een open, gedistribueerd project · Zero Knowledge Cold Storage",
    title: "Cold storage op LTO-tape, bij onafhankelijke bedrijven die jij kiest.",
    lead:
      "ZeroBunker is geen opslagbedrijf. Het is een open project: opensourcesoftware en een register waarin onafhankelijke bedrijven — elk met eigen apparatuur, een eigen land, eigen prijzen en eigen betaalrekeningen — kopieën van je archieven bewaren, versleuteld op je eigen apparaat.",
    lead2: (p: P) =>
      `Je kiest ${range(p)} bedrijven en elk daarvan bewaart een volledige kopie. Er is geen centraal bedrijf dat alle archieven of het geld beheert: elke kopie en elke betaling gaat rechtstreeks naar het bedrijf dat jij hebt gekozen. Geen maandabonnement.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Nu in het register: ${p.providerCount} ${plural(p.providerCount, "goedgekeurd bedrijf", "goedgekeurde bedrijven")} in ${p.countryCount} ${plural(p.countryCount, "land", "landen")}.`
        : p.listState === "empty"
          ? "Het register heeft nog geen goedgekeurde bedrijven; het gaat open zodra er bedrijven worden goedgekeurd."
          : null,
    statusLink: "Bekijk het register",
    ctaDownload: "Download de app",
    ctaProviders: "Bekijk aanbieders en prijzen",
    card: {
      title: "Zo betaal je",
      inLabel: "Bij het opslaan",
      inNote: "tijdelijke ruimte + archivering, eenmalig",
      storeLabel: "Zolang het op tape staat",
      storeNote: "geen maand- of jaarkosten",
      outLabel: "Bij het terughalen",
      outNote: "herstel, alleen als je het nodig hebt",
      perTb: `/${NB}TB`,
      perMonth: "/ maand",
      from: "vanaf",
      fromArchive: "archivering",
      fromRestore: "herstel",
      foot: (p: P) =>
        p.from
          ? `Prijzen bepaald door elk bedrijf; de laagste in het huidige register. Plus tijdelijke ruimte tijdens het uploaden, vanaf ${p.from.staging}${NB}/${NB}TB${NB}/${NB}dag.`
          : p.listState === "empty"
            ? "Elk bedrijf bepaalt zijn eigen prijzen; er staat nog geen bedrijf in het register."
            : "Elk bedrijf bepaalt zijn eigen prijzen. Het actuele register, met prijzen, zie je in de app.",
      noFee: "Het project rekent geen vergoeding.",
    },
  },

  roles: {
    title: "Wie doet wat",
    intro: "ZeroBunker kent drie partijen. Geen van hen beheert in zijn eentje de archieven en het geld van iedereen.",
    cards: (p: P) => [
      {
        title: "Het ZeroBunker-project",
        sub: "de software en het register",
        does: [
          p.license
            ? `Publiceert de opensourcesoftware, onder de ${p.license}-licentie: de server en de desktop-app.`
            : "Publiceert de opensourcesoftware: de server en de desktop-app.",
          "Beheert het openbare register van bedrijven en keurt elk bedrijf goed voordat het daarin verschijnt.",
          "Handhaaft de regel van de maandelijkse verificatie en publiceert de geschiedenis van elk bedrijf, incidenten inbegrepen.",
          "Host je account en de gegevens over je kluizen, zonder de inhoud ervan te kunnen lezen.",
        ],
        not: "Bewaart geen tapes, ontvangt geen betalingen en rekent geen vergoeding.",
      },
      {
        title: "De deelnemende bedrijven",
        sub: "de opslagaanbieders",
        does: [
          "Onafhankelijke bedrijven, elk met eigen LTO-apparatuur, een eigen land, eigen opslag, eigen prijzen en eigen betaalrekeningen (kaarten via Stripe en/of Bitcoin).",
          "Elk bedrijf bewaart een volledige kopie van de kluizen die ervoor kiezen: het ontvangt de versleutelde data, schrijft die naar tape en bewaart ze offline.",
          "Ontvangt betalingen rechtstreeks en voert herstelopdrachten uit.",
          "Bevestigt maandelijks dat alle tapes beschikbaar zijn; anders verdwijnt het uit het register.",
        ],
        not: "Kan de data niet lezen en ontvangt via het platform niet je naam of de naam van de kluis.",
      },
      {
        title: "Jij, de klant",
        sub: "de sleutel blijft bij jou",
        does: [
          "Je versleutelt de data op je computer, in de app.",
          `Je kiest ${range(p)} bedrijven, bij voorkeur in verschillende landen.`,
          "Je betaalt elk bedrijf rechtstreeks, eenmalig bij het aanmaken; een herstel alleen aan het bedrijf waarvandaan je herstelt.",
          "Je bewaart de wachtwoordzin van de kluis en de archiefcode.",
        ],
        not: "Zonder jouw wachtwoordzin en code kan niemand de data openen.",
      },
    ],
    join: "Heb je een bedrijf met LTO-apparatuur? Word aanbieder",
  },

  benefitsTitle: "Waarom een gedistribueerd project",
  facts: (p: P) => [
    {
      title: "Geen enkel bedrijf in het midden",
      text: `Kies ${range(p)} bedrijven; elk bewaart een volledige kopie, in zijn eigen land, op zijn eigen cartridges. Valt er één weg, dan blijven de kopieën bij de andere onaangetast.`,
    },
    { title: "Versleuteld op je apparaat", text: "De app versleutelt je bestanden met age voordat ze je computer verlaten. Noch de bedrijven, noch het project kunnen ze lezen." },
    { title: "LTO-tape, offline", text: "Elke kopie wordt geschreven op LTO-cartridges die losgekoppeld van elk netwerk worden bewaard." },
    { title: "Geen terugkerende kosten, geen vergoeding", text: "Je betaalt eenmalig, bij het aanmaken, rechtstreeks aan elk bedrijf. Geen maandelijkse kosten; het project houdt niets in van de betaling." },
    { title: "Openbare geschiedenis", text: "Elk bedrijf heeft een openbare geschiedenis: sinds wanneer het archiveert, hoeveel het heeft verzegeld, maandelijkse verificaties en incidenten, met een rapport." },
    {
      title: "Open source",
      text: p.license
        ? `De server en de desktop-app zijn open source (${p.license}). Je kunt precies nagaan wat elk ervan doet.`
        : "De server en de desktop-app zijn open source. Je kunt precies nagaan wat elk ervan doet.",
    },
  ],

  how: {
    title: "Zo werkt het",
    intro: "Alles gebeurt in de desktop-app, dezelfde voor klanten en aanbieders.",
    steps: (p: P) => [
      {
        title: "Kies de ruimte en de sleutel",
        text: "Kies hoeveel tijdelijke ruimte je nodig hebt en hoeveel dagen je wilt om te uploaden, en daarna de sleutel van de kluis: een wachtwoordzin of een eigen age-sleutel. De wachtwoordzin verlaat nooit je computer.",
      },
      {
        title: "Kies de bedrijven",
        text: `Kies uit het openbare register ${range(p)} aanbieders — onafhankelijke bedrijven: je ziet van elk het land, de prijzen, de betaalmethoden en de geschiedenis. Elk bewaart een volledige kopie.`,
      },
      {
        title: "Betaal elke aanbieder",
        text: "Eén betaling per gekozen aanbieder, rechtstreeks op diens rekening, per kaart of in Bitcoin: tijdelijke ruimte en archivering, berekend op de gekozen grootte. De kluis gaat open zodra alle aanbieders zijn betaald.",
      },
      {
        title: "De app versleutelt en uploadt",
        text: "Elk bestand wordt één keer versleuteld, op je computer, en dezelfde versleutelde inhoud wordt geüpload naar de tijdelijke ruimte van elke aanbieder.",
      },
      {
        title: "Verzegel en ontvang de code",
        text: "Verzegelen is gratis. Je krijgt een archiefcode zoals ZB-XXXX-XXXX-XXXX-XXXX, en elke aanbieder schrijft zijn kopie naar LTO-tape, die offline wordt bewaard.",
      },
      {
        title: "Herstel wanneer je het nodig hebt",
        text: "Voer de code in, kies de aanbieder waarvandaan je wilt herstellen en betaal diens herstelkosten. Je downloadt de data in de app, die ze op je computer ontsleutelt.",
      },
    ],
  },

  zk: {
    title: "Alleen jij hebt de sleutel",
    intro:
      "Zero knowledge betekent dat je archief wordt bewaard zonder dat iemand anders het kan lezen. De versleuteling gebeurt op je computer, en de sleutel en de archiefcode blijven bij jou.",
    cols: [
      {
        title: "Wat het platform ziet",
        items: ["Je e-mailadres en accountnaam", "De naam, grootte en status van de kluis", "De aanbieders die je hebt gekozen en de betalingen (bedragen, status)"],
      },
      {
        title: "Wat een aanbieder ziet",
        items: [
          "De ID’s van de kluis en van zijn kopie",
          "Groottes en checksums van de versleutelde data",
          "Betalingen voor zijn kopie — niet je naam, je e-mailadres of de naam van de kluis",
        ],
      },
      {
        title: "Wat niemand behalve jij ziet",
        items: ["De inhoud van je bestanden", "Bestandsnamen en mappenstructuur", "De wachtwoordzin van je kluis of je geheime age-sleutel", "De archiefcode, zodra je bevestigt dat je hem hebt bewaard"],
      },
    ],
    keyTitle: "De sleutel blijft in jouw handen",
    key:
      "Omdat niemand anders de sleutel heeft, kan ook niemand hem opnieuw aanmaken: zonder de wachtwoordzin van de kluis (of het age-sleutelbestand) en de archiefcode kan de data niet worden geopend. Bewaar ze op een veilige plek, apart van elkaar. Het wachtwoord van je account kun je altijd opnieuw instellen.",
  },

  market: {
    title: "Aanbieders en prijzen",
    intro:
      "Elke aanbieder bepaalt zijn eigen prijzen. Je betaalt eenmalig, bij het aanmaken, aan elke gekozen aanbieder: tijdelijke ruimte voor de uploadperiode en archivering, allebei op basis van de gekozen grootte. Voor een herstel betaal je alleen de aanbieder waarvandaan je herstelt. Niets daartussenin: geen opslagkosten en geen platformvergoeding.",
    summary: (n: number, c: number) => `${n} ${n === 1 ? "goedgekeurde aanbieder" : "goedgekeurde aanbieders"} in ${c} ${c === 1 ? "land" : "landen"}`,
    fromArchive: "Archivering",
    fromStaging: "Tijdelijke ruimte",
    fromRestore: "Herstel",
    from: "vanaf",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}dag`,
    unavailableTitle: "De actuele lijst met aanbieders zie je in de app",
    unavailable:
      "We konden de openbare lijst met aanbieders nu niet laden. Elke aanbieder bepaalt zijn eigen prijzen; de app toont de actuele lijst met de prijzen, het land, de betaalmethoden en de geschiedenis van elke aanbieder.",
    emptyTitle: "Nog geen aanbieders vermeld",
    empty: "Het register gaat open zodra er bedrijven worden goedgekeurd. Hun prijzen, landen en geschiedenis verschijnen dan hier, rechtstreeks uit het register.",
    emptyCta: "Heb je een bedrijf met LTO-apparatuur? Word aanbieder",
    live: {
      updated: (time: string) => `Bijgewerkt om ${time}`,
      stale: (time: string) => `De lijst kon niet worden vernieuwd; we tonen gegevens van ${time}.`,
      label: "Live gegevens uit het register",
    },
    sortLabel: "Sorteren op",
    sort: { price: "prijs", name: "naam", country: "land" },
    cols: {
      provider: "Aanbieder",
      country: "Land",
      archive: "Archivering",
      staging: "Tijdelijke ruimte",
      restore: "Herstel",
      methods: "Betaling",
      history: "Geschiedenis",
    },
    method: { card: "Kaart", bitcoin: "Bitcoin" },
    tier: { h24: "24 u", d7: "7 dagen", d30: "30 dagen" },
    tierLong: { h24: "binnen 24 uur", d7: "binnen 7 dagen", d30: "binnen 30 dagen" },
    since: (d: string) => `sinds ${d}`,
    newProvider: "nog geen kluizen",
    sealed: (s: string) => `${s} verzegeld`,
    verifications: (done: number, exp: number) => `maandelijkse verificaties: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "geen incidenten" : n === 1 ? "1 incident" : `${n} incidenten`),
    details: "Details",
    languages: "Talen",
    contact: "Contact",
    downloadDays: (d: number) => `Herstelde data kan ${d} ${plural(d, "dag", "dagen")} lang worden gedownload.`,
    incidentsTitle: "Gepubliceerde incidenten",
    copiesAffected: (n: number) => (n === 1 ? "1 kopie getroffen" : `${n} kopieën getroffen`),
    adminNote: "Opmerking van het platform",
    showAll: (n: number) => `Alle aanbieders tonen (${n})`,
    showLess: "Minder tonen",
    rules: (p: P) => [
      "Elke gekozen aanbieder bewaart een volledige kopie; je betaalt elk van hen voor tijdelijke ruimte en archivering, tegen hun eigen prijzen.",
      "Archivering wordt berekend op de ruimte die je hebt gekozen, niet op wat je daadwerkelijk uploadt. Ongebruikte ruimte wordt niet terugbetaald.",
      "Verzegelen is gratis. Heb je meer uploaddagen nodig, dan verleng je de tijdelijke ruimte, met één betaling aan elke aanbieder.",
      "Een herstel wordt berekend op wat je hebt verzegeld en betaald aan de aanbieder waarvandaan je herstelt.",
      p.min ? `Prijzen in euro. Voor elke betaling geldt een minimum van ${p.min}. 1 TB = 1000 GB.` : "Prijzen in euro. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Dezelfde prijzen als in de app, die je vóór het betalen het exacte bedrag per aanbieder toont.",
  },

  calc: {
    title: "Rekenhulp",
    intro: (p: P) => `Kies de grootte, het aantal uploaddagen en ${range(p)} aanbieders.`,
    size: "Hoeveel ruimte?",
    sizeCustom: "Andere grootte, in GB",
    days: "Hoeveel uploaddagen?",
    daysCustom: "Ander aantal dagen",
    daysUnit: (n: number) => (n === 1 ? "1 dag" : `${n} dagen`),
    providers: "Aanbieders",
    providerN: (n: number) => `Aanbieder ${n}`,
    add: "Aanbieder toevoegen",
    remove: "Verwijderen",
    dropped: (names: string) => `${names} staat niet meer in het register en is uit de berekening verwijderd.`,
    nowTitle: "Bij het aanmaken: één betaling aan elke aanbieder",
    stagingLine: (size: string, days: string) => `Tijdelijke ruimte, ${size} × ${days}`,
    archiveLine: (size: string) => `Archivering, ${size}`,
    payTo: (name: string) => `Betaling aan ${name}`,
    total: "Totaal bij het aanmaken",
    minApplied: (min: string) => `inclusief het minimum van ${min} per betaling`,
    storeTitle: "Zolang het op tape staat",
    storeLine: "Opslag, zo lang als je wilt",
    laterTitle: "Later, alleen als je herstelt — bij één aanbieder naar keuze",
    restoreLine: (name: string) => `Herstel bij ${name}`,
    laterNote: "Herstel wordt berekend op wat je daadwerkelijk hebt verzegeld. Hier gaan we ervan uit dat je de hele ruimte hebt gevuld.",
    gb: "GB",
  },

  transparency: {
    title: "Transparantie",
    paras: [
      "ZeroBunker belooft geen “voor altijd” — dat kan niemand eerlijk beloven. Het project belooft een transparant proces en zero-knowledge-versleuteling, en de deelnemende bedrijven nemen alle redelijke maatregelen zodat je archief kan worden teruggehaald zolang de dienst bestaat.",
      "Voor onvervangbare data raden we altijd de 3-2-1-regel aan: drie kopieën, op ten minste twee soorten media, waarvan één op een andere locatie. Kopieën bij aanbieders in verschillende landen helpen; ZeroBunker blijft een extra kopie, niet de enige.",
    ],
    doTitle: "Wat het project concreet doet",
    do: [
      "Keurt elke aanbieder goed voordat die wordt vermeld, zodra de opslag en de betaalmethode de automatische controles hebben doorstaan.",
      "Verplicht elke aanbieder om maandelijks te bevestigen dat alle tapes beschikbaar zijn; een aanbieder die niet op tijd bevestigt, verdwijnt van de lijst tot hij dat wel doet.",
      "Publiceert de geschiedenis van elke aanbieder, inclusief incidenten met gegevensverlies met een openbaar rapport, dat de aanbieder niet kan bewerken of verwijderen.",
      "Beheert niemands geld en rekent geen vergoeding: elke betaling gaat rechtstreeks naar de aanbieder.",
    ],
    termsLink: "Lees de algemene voorwaarden",
  },

  become: {
    title: "Aanbieder worden",
    intro:
      "Heb je LTO-apparatuur en wil je archieven voor anderen bewaren? Bij ZeroBunker bepaal je zelf je prijzen, ontvang je betalingen rechtstreeks op je eigen rekening en betaal je het platform geen vergoeding.",
    needTitle: "Wat je nodig hebt",
    needs: [
      "De mogelijkheid om LTO-cartridges te schrijven en te lezen, en een plek om ze offline te bewaren.",
      "S3-compatibele opslag voor tijdelijk geüploade data — bijvoorbeeld Hetzner Object Storage of een andere S3-compatibele dienst.",
      "Minstens één betaalmethode: een Stripe-account (voor kaarten) en/of een Bitcoin-wallet (een uitgebreide publieke sleutel of een adres).",
      "De bereidheid om maandelijks te bevestigen dat alle tapes beschikbaar zijn en elke verloren kopie openlijk te melden.",
    ],
    howTitle: "Zo meld je je aan",
    steps: [
      "Download de app en maak een aanbiedersaccount aan.",
      "Vul je openbare profiel in: naam, land, talen, contactgegevens en je prijzen.",
      "Koppel je opslag en betaalmethode; de app controleert ze automatisch.",
      "Dien je aanvraag in; het platform beoordeelt die en keurt je goed of laat je weten wat er nog ontbreekt.",
    ],
    note: "Toegangssleutels voor de opslag, de Stripe-sleutel en de Bitcoin-sleutel worden versleuteld opgeslagen en aan niemand getoond, ook niet aan de beheerders van het platform.",
    cta: "Download de app",
  },

  openSource: {
    title: "Open source",
    text: "De code van de server en van de desktop-app is open: je kunt zelf nagaan hoe data wordt versleuteld, wat het platform bereikt en wat de aanbieders bereikt.",
    server: "Servercode",
    desktop: "Code van de desktop-app",
    license: (l: string) => `Licentie: ${l}`,
  },

  downloads: {
    title: "Download de app",
    intro: "Eén desktop-app voor klanten en aanbieders: versleutelen, uploaden, verzegelen en herstellen.",
    desktopTitle: "Desktop",
    storesTitle: "Appwinkels",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon en Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Downloaden",
    open: "Openen",
    soon: "Binnenkort",
    note: "De installatiebestanden worden gepubliceerd op GitHub Releases, in de repository van de app. Ze zijn momenteel niet digitaal ondertekend, dus je besturingssysteem toont een waarschuwing bij de installatie.",
  },

  faq: {
    title: "Vragen",
    termsLink: "algemene voorwaarden",
    items: (p: P) => [
      {
        q: "Wie beheert mijn geld?",
        a: "Niemand behalve de aanbieder die je betaalt. Elke betaling gaat rechtstreeks naar de aanbieder: per kaart via diens eigen Stripe-account, of in Bitcoin naar diens eigen wallet. Het platform ontvangt, beheert of verplaatst geen geld en rekent geen vergoeding. Terugbetalingen worden, waar van toepassing, door de aanbieder gedaan.",
      },
      {
        q: "Kunnen aanbieders mijn data lezen?",
        a: "Nee. Ze ontvangen alleen data die op je computer is versleuteld. Via het platform ziet een aanbieder de ID’s van de kluis en van zijn kopie, en de groottes en checksums van de versleutelde data — niet je naam, je e-mailadres of de naam van de kluis. Betaal je per kaart, dan ziet de aanbieder in zijn eigen Stripe-account wat je bij het afrekenen invult.",
      },
      {
        q: "Wat als een aanbieder een tape kwijtraakt of verdwijnt?",
        a: "Een aanbieder die een kopie kwijtraakt, moet dat melden bij de maandelijkse verificatie: de kopie wordt als verloren gemarkeerd, je krijgt een e-mail en het incident verschijnt in de openbare geschiedenis van de aanbieder. Een aanbieder die niet op tijd bevestigt, verdwijnt van de lijst en krijgt geen nieuwe kluizen. Kopieën bij je andere gekozen aanbieders blijven onaangetast — daarom loont het om er twee of drie te kiezen, in verschillende landen.",
      },
      {
        q: "Hoe worden aanbieders gecontroleerd?",
        a: "Vóór de goedkeuring controleert de app automatisch of de opslag van de aanbieder werkt en of de betaalmethode geldig is, en een beheerder van het platform keurt de aanvraag goed of af. Na goedkeuring moet de aanbieder maandelijks bevestigen dat alle tapes beschikbaar zijn; die bevestiging is een eigen verklaring van de aanbieder — het platform inspecteert de tapes niet fysiek. De geschiedenis — uitgevoerde verificaties en incidenten — is openbaar en kan niet door de aanbieder worden verwijderd.",
        terms: true,
      },
      {
        q: "Hoe werkt betalen in Bitcoin?",
        a: [
          p.bitcoinEnabled === false ? "Betalen in Bitcoin is op dit moment niet ingeschakeld op het platform; aanbieders die kaarten accepteren, kun je per kaart betalen." : null,
          p.quoteMinutes
            ? `Als de aanbieder Bitcoin accepteert, toont de app je een van de adressen van de aanbieder en het exacte bedrag, ${p.quoteMinutes} minuten geldig.`
            : "Als de aanbieder Bitcoin accepteert, toont de app je een van de adressen van de aanbieder en het exacte bedrag, een beperkte tijd geldig.",
          p.confirmations ? `De betaling is bevestigd na ${p.confirmations} netwerkbevestigingen.` : null,
          "Een te laag bedrag, of een betaling die na het verlopen binnenkomt, wordt niet automatisch bevestigd: de aanbieder beoordeelt die. Bitcointransacties zijn van nature openbaar.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Waarom LTO-tape?",
        a: "Magneetband is gemaakt om te archiveren: de cartridges staan op een plank, losgekoppeld van elk netwerk, en zijn geschikt voor data die je één keer schrijft en zelden leest. Daarom betaal je er niet maandelijks voor.",
      },
      {
        q: "Kan ik na het verzegelen bestanden toevoegen?",
        a: "Nee. Een verzegelde kluis verandert nooit. Voor nieuwe data maak je een nieuwe kluis aan.",
      },
      {
        q: "Wat als ik niet op tijd klaar ben met uploaden?",
        a: "Je kunt de tijdelijke ruimte vanuit de app verlengen, met één betaling aan elke aanbieder. Verloopt die, dan toont de app tot wanneer je hem nog kunt verlengen; daarna wordt de niet-verzegelde data verwijderd.",
      },
      {
        q: "Hoe lang duurt een herstel?",
        a: "Elke aanbieder biedt een of meer streeftijden (bijvoorbeeld 24 uur, 7 of 30 dagen) tegen verschillende prijzen. De app toont de streeftijd en de prijs voordat je betaalt, en voorbereide data kan worden gedownload gedurende een door de aanbieder bepaald aantal dagen.",
      },
      {
        q: "Kunnen jullie mijn data herstellen als ik de wachtwoordzin van de kluis kwijtraak?",
        a: "Nee. Noch het platform, noch de aanbieders hebben de wachtwoordzin van de kluis of je sleutel, en zonder die kan de data niet worden ontsleuteld. Hetzelfde geldt als je de archiefcode kwijtraakt.",
      },
      {
        q: "Kan ik een kluis aan iemand anders geven?",
        a: "Ja. Een verzegelde kluis kan vanuit de app worden overgedragen naar een ander ZeroBunker-account; de sleutel en de code geef je zelf door.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Contact",
    legal: "Juridisch",
    terms: "Algemene voorwaarden",
    privacy: "Privacybeleid",
    operator: "Exploitant van het platform",
    legalNote: "De juridische teksten (algemene voorwaarden, privacybeleid) zijn beschikbaar in het Roemeens en het Engels.",
    openSource: "Broncode",
    repoServer: "Server",
    repoDesktop: "Desktop-app",
    repoWebsite: "Deze website",
    license: (l: string) => `${l}-licentie`,
  },

  termsPage: {
    title: "Algemene voorwaarden — ZeroBunker",
    description: "Algemene voorwaarden van ZeroBunker: het platform, onafhankelijke aanbieders en klanten, betalingen, archivering en herstel.",
    back: "Terug naar de startpagina",
  },

  privacyPage: {
    title: "Privacybeleid — ZeroBunker",
    description:
      "Welke gegevens ZeroBunker en de aanbieders die je kiest verwerken, waarom en hoe lang — en wat niemand kan zien: je bestanden worden versleuteld op je eigen apparaat.",
  },

  legalLinks: { terms: "Algemene voorwaarden", privacy: "Privacybeleid" },
};

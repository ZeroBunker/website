/* Norwegian Bokmål copy. Same shape as src/i18n/ro.ts. */
import { NB, plural, type P } from "./shared";
import type { Content } from "./ro";

/**
 * "1 til 3" when the limit is known, otherwise a phrase without a number.
 * Without a number the word must agree with the noun that follows:
 * "ett eller flere selskaper" (neuter, default), "én eller flere leverandører" (common gender, common = true).
 */
const range = (p: P, common = false) =>
  p.maxProviders ? `1 til ${p.maxProviders}` : common ? "én eller flere" : "ett eller flere";

export const nb: Content = {
  meta: {
    title: "ZeroBunker — et åpent prosjekt for kald lagring på LTO, med uavhengige selskaper",
    description:
      "ZeroBunker er ikke et lagringsselskap: det er et prosjekt med åpen kildekode og en katalog over uavhengige selskaper. Du krypterer på din egen enhet, velger selskapene, og hvert av dem oppbevarer en kopi offline på LTO-bånd.",
    ogLocale: "nb_NO",
  },
  skip: "Hopp til innholdet",
  nav: {
    label: "Seksjoner",
    menu: "Meny",
    how: "Slik fungerer det",
    roles: "Hvem gjør hva",
    providers: "Leverandører og priser",
    become: "Bli leverandør",
    downloads: "Last ned",
    faq: "FAQ",
  },
  theme: { label: "Tema", system: "Som systemet", light: "Lyst", dark: "Mørkt" },
  langSwitch: { label: "Språk", menu: "Velg språk" },
  ids: {
    how: "slik-fungerer-det",
    roles: "hvem-gjor-hva",
    zk: "zero-knowledge",
    providers: "leverandorer",
    transparency: "apenhet",
    become: "bli-leverandor",
    openSource: "open-source",
    downloads: "last-ned",
    faq: "faq",
  },

  hero: {
    eyebrow: "Et åpent, distribuert prosjekt · Zero Knowledge Cold Storage",
    title: "Kald lagring på LTO-bånd, hos uavhengige selskaper du velger selv.",
    lead:
      "ZeroBunker er ikke et lagringsselskap. Det er et åpent prosjekt: programvare med åpen kildekode og en katalog der uavhengige selskaper – hvert med eget utstyr, eget land, egne priser og egne betalingskontoer – oppbevarer kopier av arkivene dine, kryptert på din egen enhet.",
    lead2: (p: P) =>
      `Du velger ${range(p)} selskaper, og hvert av dem oppbevarer en fullstendig kopi. Det finnes ikke noe sentralt selskap som sitter på alle arkivene eller pengene: hver kopi og hver betaling går rett til selskapet du har valgt. Ikke noe månedsabonnement.`,
    status: (p: P) =>
      p.listState === "list"
        ? `I katalogen nå: ${p.providerCount} ${plural(p.providerCount, "godkjent selskap", "godkjente selskaper")} i ${p.countryCount} land.`
        : p.listState === "empty"
          ? "Katalogen har ingen godkjente selskaper ennå; den åpnes etter hvert som selskaper blir godkjent."
          : null,
    statusLink: "Se katalogen",
    ctaDownload: "Last ned appen",
    ctaProviders: "Se leverandører og priser",
    card: {
      title: "Slik betaler du",
      inLabel: "På vei inn",
      inNote: "midlertidig plass + arkivering, én gang",
      storeLabel: "Mens det ligger på bånd",
      storeNote: "ingen månedlig eller årlig avgift",
      outLabel: "På vei ut",
      outNote: "gjenoppretting, bare når du trenger det",
      perTb: `/${NB}TB`,
      perMonth: "/ måned",
      from: "fra",
      fromArchive: "arkivering",
      fromRestore: "gjenoppretting",
      foot: (p: P) =>
        p.from
          ? `Prisene settes av hvert selskap; her vises de laveste i den nåværende katalogen. I tillegg kommer midlertidig plass mens du laster opp, fra ${p.from.staging}${NB}/${NB}TB${NB}/${NB}dag.`
          : p.listState === "empty"
            ? "Hvert selskap setter sine egne priser; ingen selskaper står i katalogen ennå."
            : "Hvert selskap setter sine egne priser. Den nåværende katalogen, med priser, vises i appen.",
      noFee: "Prosjektet tar ingen avgift.",
    },
  },

  roles: {
    title: "Hvem gjør hva",
    intro: "ZeroBunker har tre parter. Ingen av dem sitter alene på alles arkiver og penger.",
    cards: (p: P) => [
      {
        title: "ZeroBunker-prosjektet",
        sub: "programvaren og katalogen",
        does: [
          p.license
            ? `Publiserer programvaren med åpen kildekode, under lisensen ${p.license}: serveren og skrivebordsappen.`
            : "Publiserer programvaren med åpen kildekode: serveren og skrivebordsappen.",
          "Driver den offentlige katalogen over selskaper og godkjenner hvert selskap før det dukker opp der.",
          "Håndhever regelen om månedlig verifisering og publiserer hvert selskaps historikk, hendelser inkludert.",
          "Huser kontoen din og registreringene av hvelvene dine, uten å kunne lese innholdet i dem.",
        ],
        not: "Har ingen bånd, mottar ingen betalinger og tar ingen avgift.",
      },
      {
        title: "De deltakende selskapene",
        sub: "lagringsleverandørene",
        does: [
          "Uavhengige firmaer, hvert med eget LTO-utstyr, eget land, egen lagring, egne priser og egne betalingskontoer (kort via Stripe og/eller Bitcoin).",
          "Hvert av dem oppbevarer en fullstendig kopi av hvelvene som velger det: det mottar de krypterte dataene, skriver dem til bånd og oppbevarer dem offline.",
          "Mottar betalinger direkte og utfører gjenopprettinger.",
          "Bekrefter hver måned at alle bånd er tilgjengelige; ellers faller det ut av katalogen.",
        ],
        not: "Kan ikke lese dataene og får verken navnet ditt eller navnet på hvelvet gjennom plattformen.",
      },
      {
        title: "Du, kunden",
        sub: "nøkkelen blir hos deg",
        does: [
          "Du krypterer dataene på datamaskinen din, i appen.",
          `Du velger ${range(p)} selskaper, helst i forskjellige land.`,
          "Du betaler hvert selskap direkte, én gang ved opprettelse; en gjenoppretting betaler du bare til selskapet du gjenoppretter fra.",
          "Du tar vare på passordfrasen til hvelvet og arkivkoden.",
        ],
        not: "Uten passordfrasen og koden din kan ingen åpne dataene.",
      },
    ],
    join: "Driver du et selskap med LTO-utstyr? Bli leverandør",
  },

  benefitsTitle: "Hvorfor et distribuert prosjekt",
  facts: (p: P) => [
    {
      title: "Ikke ett enkelt selskap i midten",
      text: `Velg ${range(p)} selskaper; hvert av dem oppbevarer en fullstendig kopi, i sitt eget land, på sine egne kassetter. Hvis ett faller fra, påvirkes ikke kopiene hos de andre.`,
    },
    { title: "Kryptert på enheten din", text: "Appen krypterer filene dine med age før de forlater datamaskinen din. Verken selskapene eller prosjektet kan lese dem." },
    { title: "LTO-bånd, offline", text: "Hver kopi skrives til LTO-kassetter som oppbevares frakoblet fra alle nettverk." },
    { title: "Ingen løpende kostnader, ingen avgift", text: "Du betaler én gang, ved opprettelse, direkte til hvert selskap. Ingen månedlig avgift; prosjektet tar ingenting av betalingen." },
    { title: "Offentlig historikk", text: "Hvert selskap har en offentlig historikk: siden når det arkiverer, hvor mye det har forseglet, månedlige verifiseringer og hendelser, med rapport." },
    {
      title: "Åpen kildekode",
      text: p.license
        ? `Serveren og skrivebordsappen har åpen kildekode (${p.license}). Du kan sjekke nøyaktig hva hver av dem gjør.`
        : "Serveren og skrivebordsappen har åpen kildekode. Du kan sjekke nøyaktig hva hver av dem gjør.",
    },
  ],

  how: {
    title: "Slik fungerer det",
    intro: "Alt skjer i skrivebordsappen – den samme for kunder og leverandører.",
    steps: (p: P) => [
      {
        title: "Velg plass og nøkkel",
        text: "Velg hvor mye midlertidig plass du trenger og hvor mange dager du vil ha til opplastingen, og deretter nøkkelen til hvelvet: en passordfrase eller en egen age-nøkkel. Passordfrasen forlater aldri datamaskinen din.",
      },
      {
        title: "Velg selskapene",
        text: `Velg ${range(p, true)} leverandører fra den offentlige katalogen – uavhengige selskaper: du ser hver enkelts land, priser, betalingsmåter og historikk. Hver av dem oppbevarer en fullstendig kopi.`,
      },
      {
        title: "Betal hver leverandør",
        text: "Én betaling per valgt leverandør, rett inn på leverandørens konto, med kort eller i Bitcoin: midlertidig plass og arkivering, beregnet ut fra størrelsen du har valgt. Hvelvet åpnes når alle er betalt.",
      },
      {
        title: "Appen krypterer og laster opp",
        text: "Hver fil krypteres én gang, på datamaskinen din, og det samme krypterte innholdet lastes opp til hver leverandørs midlertidige plass.",
      },
      {
        title: "Forsegl og få koden",
        text: "Forseglingen er gratis. Du får en arkivkode som ZB-XXXX-XXXX-XXXX-XXXX, og hver leverandør skriver sin kopi til LTO-bånd som oppbevares offline.",
      },
      {
        title: "Gjenopprett når du trenger det",
        text: "Skriv inn koden, velg leverandøren du vil gjenopprette fra, og betal den leverandørens pris for gjenoppretting. Du laster ned dataene i appen, som dekrypterer dem på datamaskinen din.",
      },
    ],
  },

  zk: {
    title: "Bare du har nøkkelen",
    intro:
      "Zero knowledge betyr at arkivet ditt oppbevares uten at noen andre kan lese det. Krypteringen skjer på datamaskinen din, og nøkkelen og arkivkoden blir hos deg.",
    cols: [
      {
        title: "Hva plattformen ser",
        items: ["E-postadressen og kontonavnet ditt", "Hvelvets navn, størrelse og status", "Leverandørene du har valgt, og betalingene (beløp, status)"],
      },
      {
        title: "Hva en leverandør ser",
        items: [
          "Identifikatorene til hvelvet og til kopien",
          "Størrelser og sjekksummer for de krypterte dataene",
          "Betalinger for sin egen kopi – ikke navnet ditt, e-postadressen din eller navnet på hvelvet",
        ],
      },
      {
        title: "Hva ingen andre enn du ser",
        items: ["Innholdet i filene dine", "Filnavn og mappestruktur", "Passordfrasen til hvelvet ditt eller den hemmelige age-nøkkelen din", "Arkivkoden, når du har bekreftet at du har tatt vare på den"],
      },
    ],
    keyTitle: "Nøkkelen er ditt ansvar",
    key:
      "Fordi ingen andre har nøkkelen, kan heller ingen gjenskape den: uten passordfrasen til hvelvet (eller age-nøkkelfilen) og arkivkoden kan dataene ikke åpnes. Oppbevar dem på et trygt sted, atskilt fra hverandre. Passordet til kontoen din kan tilbakestilles når som helst.",
  },

  market: {
    title: "Leverandører og priser",
    intro:
      "Hver leverandør setter sine egne priser. Du betaler én gang, ved opprettelse, til hver valgt leverandør: midlertidig plass for opplastingsperioden og arkivering, begge beregnet ut fra størrelsen du har valgt. For en gjenoppretting betaler du bare leverandøren du gjenoppretter fra. Ingenting imellom: ingen lagringsavgift og ingen plattformavgift.",
    summary: (n: number, c: number) => `${n} ${n === 1 ? "godkjent leverandør" : "godkjente leverandører"} i ${c} land`,
    fromArchive: "Arkivering",
    fromStaging: "Midlertidig plass",
    fromRestore: "Gjenoppretting",
    from: "fra",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}dag`,
    unavailableTitle: "Den oppdaterte leverandørlisten vises i appen",
    unavailable:
      "Vi fikk ikke lastet inn den offentlige leverandørlisten akkurat nå. Hver leverandør setter sine egne priser; appen viser den oppdaterte listen med hver leverandørs priser, land, betalingsmåter og historikk.",
    emptyTitle: "Ingen leverandører er oppført ennå",
    empty: "Katalogen åpnes etter hvert som selskaper blir godkjent. Prisene, landene og historikken deres vises her, rett fra katalogen.",
    emptyCta: "Driver du et selskap med LTO-utstyr? Bli leverandør",
    live: {
      updated: (time: string) => `Oppdatert kl. ${time}`,
      stale: (time: string) => `Kunne ikke oppdatere listen; viser data fra kl. ${time}.`,
      label: "Sanntidsdata fra katalogen",
    },
    sortLabel: "Sorter etter",
    sort: { price: "pris", name: "navn", country: "land" },
    cols: {
      provider: "Leverandør",
      country: "Land",
      archive: "Arkivering",
      staging: "Midlertidig plass",
      restore: "Gjenoppretting",
      methods: "Betaling",
      history: "Historikk",
    },
    method: { card: "Kort", bitcoin: "Bitcoin" },
    tier: { h24: "24 t", d7: "7 dager", d30: "30 dager" },
    tierLong: { h24: "innen 24 timer", d7: "innen 7 dager", d30: "innen 30 dager" },
    since: (d: string) => `siden ${d}`,
    newProvider: "ingen hvelv ennå",
    sealed: (s: string) => `${s} forseglet`,
    verifications: (done: number, exp: number) => `månedlige verifiseringer: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "ingen hendelser" : n === 1 ? "1 hendelse" : `${n} hendelser`),
    details: "Detaljer",
    languages: "Språk",
    contact: "Kontakt",
    downloadDays: (d: number) => `Gjenopprettede data kan lastes ned i ${d} ${plural(d, "dag", "dager")}.`,
    incidentsTitle: "Publiserte hendelser",
    copiesAffected: (n: number) => (n === 1 ? "1 kopi berørt" : `${n} kopier berørt`),
    adminNote: "Merknad fra plattformen",
    showAll: (n: number) => `Vis alle leverandører (${n})`,
    showLess: "Vis færre",
    rules: (p: P) => [
      "Hver valgt leverandør oppbevarer en fullstendig kopi; du betaler hver av dem for midlertidig plass og arkivering, etter deres egne priser.",
      "Arkivering beregnes ut fra plassen du har valgt, ikke ut fra hvor mye du faktisk laster opp. Ubrukt plass refunderes ikke.",
      "Forseglingen er gratis. Trenger du flere opplastingsdager, forlenger du den midlertidige plassen, med én betaling til hver leverandør.",
      "En gjenoppretting beregnes ut fra hvor mye du har forseglet, og betales til leverandøren du gjenoppretter fra.",
      p.min ? `Priser i euro. Hver betaling har et minstebeløp på ${p.min}. 1 TB = 1000 GB.` : "Priser i euro. 1 TB = 1000 GB.",
    ],
    sameAsApp: "De samme prisene som i appen, som viser deg det nøyaktige beløpet for hver leverandør før du betaler.",
  },

  calc: {
    title: "Kalkulator",
    intro: (p: P) => `Velg størrelse, opplastingsdager og ${range(p, true)} leverandører.`,
    size: "Hvor mye plass?",
    sizeCustom: "Annen størrelse, i GB",
    days: "Hvor mange opplastingsdager?",
    daysCustom: "Annet antall dager",
    daysUnit: (n: number) => (n === 1 ? "1 dag" : `${n} dager`),
    providers: "Leverandører",
    providerN: (n: number) => `Leverandør ${n}`,
    add: "Legg til en leverandør",
    remove: "Fjern",
    dropped: (names: string) => `${names} er ikke lenger i katalogen og er fjernet fra beregningen.`,
    nowTitle: "Ved opprettelse: én betaling til hver leverandør",
    stagingLine: (size: string, days: string) => `Midlertidig plass, ${size} × ${days}`,
    archiveLine: (size: string) => `Arkivering, ${size}`,
    payTo: (name: string) => `Betaling til ${name}`,
    total: "Totalt ved opprettelse",
    minApplied: (min: string) => `inkluderer minstebeløpet på ${min} per betaling`,
    storeTitle: "Mens det ligger på bånd",
    storeLine: "Lagring, uansett hvor lenge",
    laterTitle: "Senere, bare hvis du gjenoppretter – fra én leverandør du velger",
    restoreLine: (name: string) => `Gjenoppretting fra ${name}`,
    laterNote: "Gjenopprettinger beregnes ut fra hvor mye du faktisk har forseglet. Her antar vi at du har fylt hele plassen.",
    gb: "GB",
  },

  transparency: {
    title: "Åpenhet",
    paras: [
      "ZeroBunker lover ikke «for alltid» – ingen kan ærlig love det. Prosjektet lover en åpen prosess og zero knowledge-kryptering, og de deltakende selskapene gjør alt som med rimelighet kan forventes, slik at arkivet ditt kan gjenopprettes så lenge tjenesten finnes.",
      "For uerstattelige data anbefaler vi alltid 3-2-1-regelen: tre kopier, på minst to typer lagringsmedier, én av dem et annet sted. Kopier hos leverandører i forskjellige land hjelper; ZeroBunker er fortsatt en ekstra kopi, ikke den eneste.",
    ],
    doTitle: "Hva prosjektet konkret gjør",
    do: [
      "Godkjenner hver leverandør før den blir oppført, når lagringen og betalingsmåten har bestått de automatiske kontrollene.",
      "Krever at hver leverandør bekrefter hver måned at alle bånd er tilgjengelige; en leverandør som ikke bekrefter i tide, faller ut av listen til den gjør det.",
      "Publiserer hver leverandørs historikk, inkludert hendelser med datatap og en offentlig rapport, som leverandøren ikke kan redigere eller slette.",
      "Holder ingens penger og tar ingen avgift: hver betaling går rett til leverandøren.",
    ],
    termsLink: "Les vilkårene",
  },

  become: {
    title: "Bli leverandør",
    intro:
      "Har du LTO-utstyr og vil oppbevare arkiver for andre? På ZeroBunker setter du dine egne priser, mottar betalinger rett inn på din egen konto og betaler ingen avgift til plattformen.",
    needTitle: "Dette trenger du",
    needs: [
      "Mulighet til å skrive og lese LTO-kassetter, og et sted å oppbevare dem offline.",
      "S3-kompatibel lagring for midlertidig opplastede data – for eksempel Hetzner Object Storage eller en hvilken som helst annen S3-kompatibel tjeneste.",
      "Minst én betalingsmåte: en Stripe-konto (for kort) og/eller en Bitcoin-lommebok (en utvidet offentlig nøkkel eller en adresse).",
      "Vilje til å bekrefte hver måned at alle bånd er tilgjengelige, og til å melde åpent fra om enhver kopi som går tapt.",
    ],
    howTitle: "Slik søker du",
    steps: [
      "Last ned appen og opprett en leverandørkonto.",
      "Fyll ut den offentlige profilen din: navn, land, språk, kontaktinformasjon og prisene dine.",
      "Koble til lagringen og betalingsmåten din; appen sjekker dem automatisk.",
      "Send inn søknaden; plattformen vurderer den og godkjenner deg eller forteller deg hva som mangler.",
    ],
    note: "Tilgangsnøkler til lagringen, Stripe-nøkkelen og Bitcoin-nøkkelen lagres kryptert og vises ikke til noen, heller ikke til plattformens administratorer.",
    cta: "Last ned appen",
  },

  openSource: {
    title: "Åpen kildekode",
    text: "Koden til serveren og skrivebordsappen er åpen: du kan selv sjekke hvordan dataene krypteres, hva som når plattformen og hva som når leverandørene.",
    server: "Serverkode",
    desktop: "Kode for skrivebordsappen",
    license: (l: string) => `Lisens: ${l}`,
  },

  downloads: {
    title: "Last ned appen",
    intro: "Én skrivebordsapp, for kunder og leverandører: kryptering, opplasting, forsegling og gjenoppretting.",
    desktopTitle: "Skrivebord",
    storesTitle: "Appbutikker",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon og Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Last ned",
    open: "Åpne",
    soon: "Kommer snart",
    note: "Installasjonsfilene publiseres på GitHub Releases, i appens repository. De er foreløpig ikke kodesignert, så operativsystemet ditt vil vise en advarsel når du installerer.",
  },

  faq: {
    title: "Spørsmål",
    termsLink: "Vilkår og betingelser",
    items: (p: P) => [
      {
        q: "Hvem har pengene mine?",
        a: "Ingen andre enn leverandøren du betaler. Hver betaling går rett til leverandøren: med kort, via leverandørens egen Stripe-konto, eller i Bitcoin, til leverandørens egen lommebok. Plattformen mottar, oppbevarer eller flytter ingen penger og tar ingen avgift. Refusjoner, der det er aktuelt, gjøres av leverandøren.",
      },
      {
        q: "Kan leverandørene lese dataene mine?",
        a: "Nei. De mottar bare data som er kryptert på datamaskinen din. Gjennom plattformen ser en leverandør identifikatorene til hvelvet og til sin egen kopi, og størrelser og sjekksummer for de krypterte dataene – ikke navnet ditt, e-postadressen din eller navnet på hvelvet. Hvis du betaler med kort, ser leverandøren i sin egen Stripe-konto det du fyller inn ved betalingen.",
      },
      {
        q: "Hva skjer hvis en leverandør mister et bånd eller forsvinner?",
        a: "En leverandør som mister en kopi, må melde fra om det ved den månedlige verifiseringen: kopien merkes som tapt, du får en e-post, og hendelsen vises i leverandørens offentlige historikk. En leverandør som ikke bekrefter i tide, faller ut av listen og får ingen nye hvelv. Kopiene hos de andre leverandørene du har valgt, påvirkes ikke – derfor lønner det seg å velge to eller tre, i forskjellige land.",
      },
      {
        q: "Hvordan blir leverandørene kontrollert?",
        a: "Før godkjenning sjekker appen automatisk at leverandørens lagring fungerer og at betalingsmåten er gyldig, og en administrator på plattformen godkjenner eller avslår søknaden. Etter godkjenning må leverandøren bekrefte hver måned at alle bånd er tilgjengelige; denne bekreftelsen er leverandørens egen erklæring – plattformen inspiserer ikke båndene fysisk. Historikken – gjennomførte verifiseringer og hendelser – er offentlig og kan ikke slettes av leverandøren.",
        terms: true,
      },
      {
        q: "Hvordan fungerer betaling i Bitcoin?",
        a: [
          p.bitcoinEnabled === false ? "Betaling i Bitcoin er ikke aktivert på plattformen akkurat nå; leverandører som tar imot kort, kan du betale med kort." : null,
          p.quoteMinutes
            ? `Hvis leverandøren tar imot Bitcoin, viser appen deg en av leverandørens adresser og det nøyaktige beløpet, gyldig i ${p.quoteMinutes} ${plural(p.quoteMinutes, "minutt", "minutter")}.`
            : "Hvis leverandøren tar imot Bitcoin, viser appen deg en av leverandørens adresser og det nøyaktige beløpet, gyldig i en begrenset tid.",
          p.confirmations ? `Betalingen bekreftes etter ${p.confirmations} ${plural(p.confirmations, "bekreftelse", "bekreftelser")} i nettverket.` : null,
          "Et for lite beløp, eller en betaling som kommer etter utløpstiden, bekreftes ikke automatisk: leverandøren går gjennom den. Bitcoin-transaksjoner er offentlige av natur.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Hvorfor LTO-bånd?",
        a: "Magnetbånd er laget for arkivering: kassettene står på en hylle, frakoblet fra alle nettverk, og passer for data du skriver én gang og leser sjelden. Derfor betaler du ikke månedlig for det.",
      },
      {
        q: "Kan jeg legge til filer etter forseglingen?",
        a: "Nei. Et forseglet hvelv endres aldri. For nye data oppretter du et nytt hvelv.",
      },
      {
        q: "Hva om jeg ikke blir ferdig med opplastingen i tide?",
        a: "Du kan forlenge den midlertidige plassen fra appen, med én betaling til hver leverandør. Hvis den utløper, viser appen deg hvor lenge du fortsatt kan forlenge den; etter det slettes de uforseglede dataene.",
      },
      {
        q: "Hvor lang tid tar en gjenoppretting?",
        a: "Hver leverandør tilbyr ett eller flere tidsmål (for eksempel 24 timer, 7 eller 30 dager) til ulike priser. Appen viser tidsmålet og prisen før du betaler, og klargjorte data kan lastes ned i et antall dager som leverandøren bestemmer.",
      },
      {
        q: "Kan dere gjenopprette dataene mine hvis jeg mister passordfrasen til hvelvet?",
        a: "Nei. Verken plattformen eller leverandørene har passordfrasen til hvelvet eller nøkkelen din, og uten dem kan dataene ikke dekrypteres. Det samme gjelder hvis du mister arkivkoden.",
      },
      {
        q: "Kan jeg gi et hvelv til noen andre?",
        a: "Ja. Et forseglet hvelv kan overføres fra appen til en annen ZeroBunker-konto; nøkkelen og koden gir du videre selv.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Kontakt",
    legal: "Juridisk",
    terms: "Vilkår og betingelser",
    privacy: "Personvernerklæring",
    operator: "Plattformoperatør",
    legalNote: "De juridiske tekstene (vilkår og betingelser, personvernerklæring) er tilgjengelige på rumensk og engelsk.",
    openSource: "Kildekode",
    repoServer: "Server",
    repoDesktop: "Skrivebordsapp",
    repoWebsite: "Dette nettstedet",
    license: (l: string) => `${l}-lisens`,
  },

  termsPage: {
    title: "Vilkår og betingelser — ZeroBunker",
    description: "Vilkår og betingelser for ZeroBunker: plattformen, uavhengige leverandører og kunder, betalinger, arkivering og gjenoppretting.",
    back: "Tilbake til forsiden",
  },

  privacyPage: {
    title: "Personvernerklæring — ZeroBunker",
    description:
      "Hvilke data ZeroBunker og leverandørene du velger behandler, hvorfor og hvor lenge – og hva ingen kan se: filene dine krypteres på din egen enhet.",
  },

  legalLinks: { terms: "Vilkår og betingelser", privacy: "Personvernerklæring" },
};

/* Swedish copy. Same shape as src/i18n/ro.ts. */
import { NB, plural, type P } from "./shared";
import type { Content } from "./ro";

/**
 * "1 till 3" when the limit is known, otherwise a phrase without a number.
 * Without a number the article must agree with the noun that follows:
 * "ett eller flera företag" (neuter, default), "en eller flera leverantörer" (common gender, common = true).
 */
const range = (p: P, common = false) =>
  p.maxProviders ? `1 till ${p.maxProviders}` : common ? "en eller flera" : "ett eller flera";

export const sv: Content = {
  meta: {
    title: "ZeroBunker — ett öppet projekt för kall lagring på LTO, med oberoende företag",
    description:
      "ZeroBunker är inte ett lagringsföretag, utan ett projekt med öppen källkod och en katalog över oberoende företag. Du krypterar på din enhet, väljer företagen och vart och ett förvarar en kopia offline på LTO-band.",
    ogLocale: "sv_SE",
  },
  skip: "Hoppa till innehållet",
  nav: {
    label: "Avsnitt",
    menu: "Meny",
    how: "Så fungerar det",
    roles: "Vem gör vad",
    providers: "Leverantörer & priser",
    become: "Bli leverantör",
    downloads: "Ladda ner",
    faq: "FAQ",
  },
  theme: { label: "Tema", system: "Som systemet", light: "Ljust", dark: "Mörkt" },
  langSwitch: { label: "Språk", menu: "Välj språk" },
  ids: {
    how: "sa-fungerar-det",
    roles: "vem-gor-vad",
    zk: "zero-knowledge",
    providers: "leverantorer",
    transparency: "transparens",
    become: "bli-leverantor",
    openSource: "oppen-kallkod",
    downloads: "ladda-ner",
    faq: "faq",
  },

  hero: {
    eyebrow: "Ett öppet, distribuerat projekt · Zero Knowledge Cold Storage",
    title: "Kall lagring på LTO-band, hos oberoende företag som du väljer.",
    lead:
      "ZeroBunker är inte ett lagringsföretag. Det är ett öppet projekt: programvara med öppen källkod och en katalog där oberoende företag – vart och ett med egen utrustning, eget land, egna priser och egna betalkonton – förvarar kopior av dina arkiv, krypterade på din egen enhet.",
    lead2: (p: P) =>
      `Du väljer ${range(p)} företag och vart och ett förvarar en fullständig kopia. Det finns inget centralt företag som håller alla arkiv eller pengarna: varje kopia och varje betalning går direkt till det företag du har valt. Ingen månadsprenumeration.`,
    status: (p: P) =>
      p.listState === "list"
        ? `I katalogen just nu: ${p.providerCount} ${plural(p.providerCount, "godkänt företag", "godkända företag")} i ${p.countryCount} ${plural(p.countryCount, "land", "länder")}.`
        : p.listState === "empty"
          ? "Katalogen har inga godkända företag ännu; den öppnar i takt med att företag godkänns."
          : null,
    statusLink: "Se katalogen",
    ctaDownload: "Ladda ner appen",
    ctaProviders: "Se leverantörer och priser",
    card: {
      title: "Så betalar du",
      inLabel: "På vägen in",
      inNote: "tillfälligt utrymme + arkivering, en gång",
      storeLabel: "Medan det ligger på band",
      storeNote: "ingen månads- eller årsavgift",
      outLabel: "På vägen ut",
      outNote: "återställning, bara när du behöver det",
      perTb: `/${NB}TB`,
      perMonth: "/ månad",
      from: "från",
      fromArchive: "arkivering",
      fromRestore: "återställning",
      foot: (p: P) =>
        p.from
          ? `Priserna sätts av varje företag; här visas de lägsta i den aktuella katalogen. Dessutom tillkommer tillfälligt utrymme medan du laddar upp, från ${p.from.staging}${NB}/${NB}TB${NB}/${NB}dag.`
          : p.listState === "empty"
            ? "Varje företag sätter sina egna priser; inget företag finns i katalogen ännu."
            : "Varje företag sätter sina egna priser. Den aktuella katalogen, med priser, visas i appen.",
      noFee: "Projektet tar ingen avgift.",
    },
  },

  roles: {
    title: "Vem gör vad",
    intro: "ZeroBunker har tre parter. Ingen av dem håller ensam allas arkiv och pengar.",
    cards: (p: P) => [
      {
        title: "Projektet ZeroBunker",
        sub: "programvaran och katalogen",
        does: [
          p.license
            ? `Publicerar programvaran med öppen källkod, under licensen ${p.license}: servern och skrivbordsappen.`
            : "Publicerar programvaran med öppen källkod: servern och skrivbordsappen.",
          "Driver den offentliga katalogen över företag och godkänner varje företag innan det syns där.",
          "Upprätthåller regeln om månatlig verifiering och publicerar varje företags historik, inklusive incidenter.",
          "Lagrar ditt konto och uppgifterna om dina valv, utan att kunna läsa innehållet.",
        ],
        not: "Förvarar inga band, tar inte emot några betalningar och tar ingen avgift.",
      },
      {
        title: "De deltagande företagen",
        sub: "lagringsleverantörerna",
        does: [
          "Oberoende företag, vart och ett med egen LTO-utrustning, eget land, egen lagring, egna priser och egna betalkonton (kort via Stripe och/eller Bitcoin).",
          "Vart och ett förvarar en fullständig kopia av de valv som väljer det: det tar emot krypterade data, skriver dem till band och förvarar dem offline.",
          "Tar emot betalningar direkt och utför återställningar.",
          "Bekräftar varje månad att alla band är tillgängliga; annars faller det ur katalogen.",
        ],
        not: "Kan inte läsa dina data och får inte ditt namn eller valvets namn via plattformen.",
      },
      {
        title: "Du, kunden",
        sub: "nyckeln stannar hos dig",
        does: [
          "Du krypterar dina data på din dator, i appen.",
          `Du väljer ${range(p)} företag, helst i olika länder.`,
          "Du betalar varje företag direkt, en gång när valvet skapas; en återställning bara till det företag du återställer från.",
          "Du förvarar valvets lösenfras och arkivkoden.",
        ],
        not: "Utan din lösenfras och din kod kan ingen öppna dina data.",
      },
    ],
    join: "Driver du ett företag med LTO-utrustning? Bli leverantör",
  },

  benefitsTitle: "Varför ett distribuerat projekt",
  facts: (p: P) => [
    {
      title: "Inget enskilt företag i mitten",
      text: `Välj ${range(p)} företag; vart och ett förvarar en fullständig kopia, i sitt eget land, på sina egna kassetter. Om ett faller bort påverkas inte kopiorna hos de andra.`,
    },
    { title: "Krypterat på din enhet", text: "Appen krypterar dina filer med age innan de lämnar din dator. Varken företagen eller projektet kan läsa dem." },
    { title: "LTO-band, offline", text: "Varje kopia skrivs till LTO-kassetter som förvaras bortkopplade från alla nätverk." },
    { title: "Inga återkommande kostnader, ingen avgift", text: "Du betalar en gång, när valvet skapas, direkt till varje företag. Ingen månadsavgift; projektet tar ingenting av betalningen." },
    { title: "Offentlig historik", text: "Varje företag har en offentlig historik: sedan när det arkiverar, hur mycket det har förseglat, månatliga verifieringar och incidenter, med rapport." },
    {
      title: "Öppen källkod",
      text: p.license
        ? `Servern och skrivbordsappen har öppen källkod (${p.license}). Du kan kontrollera exakt vad var och en gör.`
        : "Servern och skrivbordsappen har öppen källkod. Du kan kontrollera exakt vad var och en gör.",
    },
  ],

  how: {
    title: "Så fungerar det",
    intro: "Allt sker i skrivbordsappen – samma app för kunder och leverantörer.",
    steps: (p: P) => [
      {
        title: "Välj utrymme och nyckel",
        text: "Välj hur mycket tillfälligt utrymme du behöver och hur många dagar du vill ha för uppladdningen, sedan valvets nyckel: en lösenfras eller en egen age-nyckel. Lösenfrasen lämnar aldrig din dator.",
      },
      {
        title: "Välj företagen",
        text: `Välj ${range(p, true)} leverantörer ur den offentliga katalogen – oberoende företag: du ser varje leverantörs land, priser, betalningsmetoder och historik. Var och en förvarar en fullständig kopia.`,
      },
      {
        title: "Betala varje leverantör",
        text: "En betalning per vald leverantör, direkt till dess konto, med kort eller i Bitcoin: tillfälligt utrymme och arkivering, beräknat på den valda storleken. Valvet öppnas när alla är betalda.",
      },
      {
        title: "Appen krypterar och laddar upp",
        text: "Varje fil krypteras en gång, på din dator, och samma krypterade innehåll laddas upp till varje leverantörs tillfälliga utrymme.",
      },
      {
        title: "Försegla och få koden",
        text: "Förseglingen är gratis. Du får en arkivkod som ZB-XXXX-XXXX-XXXX-XXXX, och varje leverantör skriver sin kopia till LTO-band som förvaras offline.",
      },
      {
        title: "Återställ när du behöver",
        text: "Ange koden, välj leverantören du vill återställa från och betala den leverantörens återställningsavgift. Du laddar ner dina data i appen, som dekrypterar dem på din dator.",
      },
    ],
  },

  zk: {
    title: "Bara du har nyckeln",
    intro:
      "Zero knowledge innebär att ditt arkiv förvaras utan att någon annan kan läsa det. Krypteringen sker på din dator, och nyckeln och arkivkoden stannar hos dig.",
    cols: [
      {
        title: "Vad plattformen ser",
        items: ["Din e-postadress och ditt kontonamn", "Valvets namn, storlek och status", "Leverantörerna du har valt och betalningarna (belopp, status)"],
      },
      {
        title: "Vad en leverantör ser",
        items: [
          "Identifierarna för valvet och dess kopia",
          "Storlekar och kontrollsummor för krypterade data",
          "Betalningar för dess kopia – inte ditt namn, din e-post eller valvets namn",
        ],
      },
      {
        title: "Vad ingen utom du ser",
        items: ["Innehållet i dina filer", "Filnamn och mappstruktur", "Valvets lösenfras eller din hemliga age-nyckel", "Arkivkoden, när du har bekräftat att du har sparat den"],
      },
    ],
    keyTitle: "Nyckeln är ditt ansvar",
    key:
      "Eftersom ingen annan har nyckeln kan ingen heller återskapa den: utan valvets lösenfras (eller age-nyckelfilen) och arkivkoden går det inte att öppna dina data. Förvara dem säkert, åtskilda från varandra. Lösenordet till ditt konto kan du återställa när som helst.",
  },

  market: {
    title: "Leverantörer och priser",
    intro:
      "Varje leverantör sätter sina egna priser. Du betalar en gång, när valvet skapas, till varje vald leverantör: tillfälligt utrymme för uppladdningsperioden och arkivering, båda beräknade på den valda storleken. För en återställning betalar du bara leverantören du återställer från. Inget däremellan: ingen lagringsavgift och ingen plattformsavgift.",
    summary: (n: number, c: number) => `${n} ${n === 1 ? "godkänd leverantör" : "godkända leverantörer"} i ${c} ${c === 1 ? "land" : "länder"}`,
    fromArchive: "Arkivering",
    fromStaging: "Tillfälligt utrymme",
    fromRestore: "Återställning",
    from: "från",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}dag`,
    unavailableTitle: "Den aktuella leverantörslistan visas i appen",
    unavailable:
      "Vi kunde inte läsa in den offentliga leverantörslistan just nu. Varje leverantör sätter sina egna priser; appen visar den aktuella listan med varje leverantörs priser, land, betalningsmetoder och historik.",
    emptyTitle: "Inga leverantörer listade ännu",
    empty: "Katalogen öppnar i takt med att företag godkänns. Deras priser, länder och historik visas här, direkt från katalogen.",
    emptyCta: "Driver du ett företag med LTO-utrustning? Bli leverantör",
    live: {
      updated: (time: string) => `Uppdaterad kl. ${time}`,
      stale: (time: string) => `Listan kunde inte uppdateras; visar data från ${time}.`,
      label: "Livedata från katalogen",
    },
    sortLabel: "Sortera efter",
    sort: { price: "pris", name: "namn", country: "land" },
    cols: {
      provider: "Leverantör",
      country: "Land",
      archive: "Arkivering",
      staging: "Tillfälligt utrymme",
      restore: "Återställning",
      methods: "Betalning",
      history: "Historik",
    },
    method: { card: "Kort", bitcoin: "Bitcoin" },
    tier: { h24: "24 h", d7: "7 dagar", d30: "30 dagar" },
    tierLong: { h24: "inom 24 timmar", d7: "inom 7 dagar", d30: "inom 30 dagar" },
    since: (d: string) => `sedan ${d}`,
    newProvider: "inga valv ännu",
    sealed: (s: string) => `${s} förseglat`,
    verifications: (done: number, exp: number) => `månatliga verifieringar: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "inga incidenter" : n === 1 ? "1 incident" : `${n} incidenter`),
    details: "Detaljer",
    languages: "Språk",
    contact: "Kontakt",
    downloadDays: (d: number) => `Återställda data kan laddas ner i ${d} ${plural(d, "dag", "dagar")}.`,
    incidentsTitle: "Publicerade incidenter",
    copiesAffected: (n: number) => (n === 1 ? "1 kopia påverkad" : `${n} kopior påverkade`),
    adminNote: "Plattformens kommentar",
    showAll: (n: number) => `Visa alla leverantörer (${n})`,
    showLess: "Visa färre",
    rules: (p: P) => [
      "Varje vald leverantör förvarar en fullständig kopia; du betalar var och en för tillfälligt utrymme och arkivering, till dess egna priser.",
      "Arkivering debiteras för det utrymme du har valt, inte för det du faktiskt laddar upp. Outnyttjat utrymme återbetalas inte.",
      "Förseglingen är gratis. Behöver du fler uppladdningsdagar förlänger du det tillfälliga utrymmet, med en betalning till varje leverantör.",
      "En återställning debiteras för det du har förseglat och betalas till leverantören du återställer från.",
      p.min ? `Priser i euro. Varje betalning har ett minimibelopp på ${p.min}. 1 TB = 1000 GB.` : "Priser i euro. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Samma priser som i appen, som visar dig det exakta beloppet för varje leverantör innan du betalar.",
  },

  calc: {
    title: "Kalkylator",
    intro: (p: P) => `Välj storlek, uppladdningsdagar och ${range(p, true)} leverantörer.`,
    size: "Hur mycket utrymme?",
    sizeCustom: "Annan storlek, i GB",
    days: "Hur många uppladdningsdagar?",
    daysCustom: "Annat antal dagar",
    daysUnit: (n: number) => (n === 1 ? "1 dag" : `${n} dagar`),
    providers: "Leverantörer",
    providerN: (n: number) => `Leverantör ${n}`,
    add: "Lägg till en leverantör",
    remove: "Ta bort",
    dropped: (names: string) => `${names} finns inte längre i katalogen och har tagits bort från beräkningen.`,
    nowTitle: "När valvet skapas: en betalning till varje leverantör",
    stagingLine: (size: string, days: string) => `Tillfälligt utrymme, ${size} × ${days}`,
    archiveLine: (size: string) => `Arkivering, ${size}`,
    payTo: (name: string) => `Betalning till ${name}`,
    total: "Totalt när valvet skapas",
    minApplied: (min: string) => `inklusive minimibeloppet ${min} per betalning`,
    storeTitle: "Medan det ligger på band",
    storeLine: "Lagring, hur länge som helst",
    laterTitle: "Senare, bara om du återställer – från en leverantör du väljer",
    restoreLine: (name: string) => `Återställning från ${name}`,
    laterNote: "Återställningar debiteras för det du faktiskt har förseglat. Här utgår vi från att du har fyllt hela utrymmet.",
    gb: "GB",
  },

  transparency: {
    title: "Transparens",
    paras: [
      "ZeroBunker lovar inte ”för alltid” – ingen kan ärligt lova det. Projektet lovar en transparent process och zero-knowledge-kryptering, och de deltagande företagen vidtar alla rimliga åtgärder för att ditt arkiv ska kunna återställas så länge tjänsten finns.",
      "För oersättliga data rekommenderar vi alltid 3-2-1-regeln: tre kopior, på minst två typer av lagringsmedier, varav en på en annan plats. Kopior hos leverantörer i olika länder hjälper; ZeroBunker förblir en extra kopia, inte den enda.",
    ],
    doTitle: "Vad projektet konkret gör",
    do: [
      "Godkänner varje leverantör innan den listas, när dess lagring och betalningsmetod har klarat de automatiska kontrollerna.",
      "Kräver att varje leverantör varje månad bekräftar att alla band är tillgängliga; en leverantör som inte bekräftar i tid faller ur listan tills den gör det.",
      "Publicerar varje leverantörs historik, inklusive incidenter med dataförlust och en offentlig rapport, som leverantören inte kan redigera eller radera.",
      "Håller ingens pengar och tar ingen avgift: varje betalning går direkt till leverantören.",
    ],
    termsLink: "Läs de allmänna villkoren",
  },

  become: {
    title: "Bli leverantör",
    intro:
      "Har du LTO-utrustning och vill förvara arkiv åt andra? På ZeroBunker sätter du dina egna priser, får betalningar direkt till ditt eget konto och betalar ingen avgift till plattformen.",
    needTitle: "Det här behöver du",
    needs: [
      "Möjlighet att skriva och läsa LTO-kassetter, och en plats där de kan förvaras offline.",
      "S3-kompatibel lagring för tillfälligt uppladdade data – till exempel Hetzner Object Storage eller någon annan S3-kompatibel tjänst.",
      "Minst en betalningsmetod: ett Stripe-konto (för kort) och/eller en Bitcoin-plånbok (en utökad publik nyckel eller en adress).",
      "Beredskap att varje månad bekräfta att alla band är tillgängliga och att öppet redovisa varje kopia som går förlorad.",
    ],
    howTitle: "Så ansöker du",
    steps: [
      "Ladda ner appen och skapa ett leverantörskonto.",
      "Fyll i din offentliga profil: namn, land, språk, kontaktuppgifter och dina priser.",
      "Anslut din lagring och din betalningsmetod; appen kontrollerar dem automatiskt.",
      "Skicka in din ansökan; plattformen granskar den och godkänner dig eller berättar vad som saknas.",
    ],
    note: "Åtkomstnycklar till lagringen, Stripe-nyckeln och Bitcoin-nyckeln lagras krypterade och visas inte för någon, inte ens för plattformens administratörer.",
    cta: "Ladda ner appen",
  },

  openSource: {
    title: "Öppen källkod",
    text: "Koden för servern och skrivbordsappen är öppen: du kan själv kontrollera hur data krypteras, vad som når plattformen och vad som når leverantörerna.",
    server: "Serverkod",
    desktop: "Skrivbordsappens kod",
    license: (l: string) => `Licens: ${l}`,
  },

  downloads: {
    title: "Ladda ner appen",
    intro: "En skrivbordsapp för kunder och leverantörer: kryptering, uppladdning, försegling och återställning.",
    desktopTitle: "Dator",
    storesTitle: "Appbutiker",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon och Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Ladda ner",
    open: "Öppna",
    soon: "Kommer snart",
    note: "Installationsfilerna publiceras på GitHub Releases, i appens repository. De är för närvarande inte kodsignerade, så ditt operativsystem visar en varning när du installerar.",
  },

  faq: {
    title: "Frågor",
    termsLink: "allmänna villkor",
    items: (p: P) => [
      {
        q: "Vem håller mina pengar?",
        a: "Ingen utom leverantören du betalar. Varje betalning går direkt till leverantören: med kort via dess eget Stripe-konto, eller i Bitcoin till dess egen plånbok. Plattformen varken tar emot, håller eller flyttar pengar och tar ingen avgift. Eventuella återbetalningar görs av leverantören.",
      },
      {
        q: "Kan leverantörerna läsa mina data?",
        a: "Nej. De får bara data som har krypterats på din dator. Via plattformen ser en leverantör identifierarna för valvet och dess kopia samt storlekar och kontrollsummor för krypterade data – inte ditt namn, din e-post eller valvets namn. Betalar du med kort ser leverantören i sitt eget Stripe-konto det du anger i kassan.",
      },
      {
        q: "Vad händer om en leverantör förlorar ett band eller försvinner?",
        a: "En leverantör som förlorar en kopia måste redovisa det vid den månatliga verifieringen: kopian markeras som förlorad, du får ett mejl och incidenten syns i leverantörens offentliga historik. En leverantör som inte bekräftar i tid faller ur listan och får inga nya valv. Kopiorna hos dina andra valda leverantörer påverkas inte – därför lönar det sig att välja två eller tre, i olika länder.",
      },
      {
        q: "Hur granskas leverantörerna?",
        a: "Före godkännandet kontrollerar appen automatiskt att leverantörens lagring fungerar och att dess betalningsmetod är giltig, och en administratör på plattformen godkänner eller avslår ansökan. Efter godkännandet måste leverantören varje månad bekräfta att alla band är tillgängliga; den bekräftelsen är leverantörens egen försäkran – plattformen inspekterar inte banden fysiskt. Historiken – genomförda verifieringar och incidenter – är offentlig och kan inte raderas av leverantören.",
        terms: true,
      },
      {
        q: "Hur fungerar betalning i Bitcoin?",
        a: [
          p.bitcoinEnabled === false ? "Betalning i Bitcoin är inte aktiverad på plattformen just nu; leverantörer som tar kort kan du betala med kort." : null,
          p.quoteMinutes
            ? `Om leverantören tar emot Bitcoin visar appen en av leverantörens adresser och det exakta beloppet, giltigt i ${p.quoteMinutes} minuter.`
            : "Om leverantören tar emot Bitcoin visar appen en av leverantörens adresser och det exakta beloppet, giltigt under en begränsad tid.",
          p.confirmations ? `Betalningen bekräftas efter ${p.confirmations} bekräftelser i nätverket.` : null,
          "Ett för litet belopp, eller en betalning som kommer in efter att giltighetstiden har gått ut, bekräftas inte automatiskt: leverantören granskar den. Bitcointransaktioner är till sin natur offentliga.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Varför LTO-band?",
        a: "Magnetband är gjort för arkivering: kassetterna står på en hylla, bortkopplade från alla nätverk, och passar data som du skriver en gång och sällan läser. Därför betalar du inte varje månad för det.",
      },
      {
        q: "Kan jag lägga till filer efter förseglingen?",
        a: "Nej. Ett förseglat valv ändras aldrig. För nya data skapar du ett nytt valv.",
      },
      {
        q: "Vad händer om jag inte hinner ladda upp i tid?",
        a: "Du kan förlänga det tillfälliga utrymmet i appen, med en betalning till varje leverantör. Om det löper ut visar appen hur länge du fortfarande kan förlänga det; därefter raderas de data som inte har förseglats.",
      },
      {
        q: "Hur lång tid tar en återställning?",
        a: "Varje leverantör erbjuder ett eller flera tidsmål (till exempel 24 timmar, 7 eller 30 dagar) till olika priser. Appen visar tidsmålet och priset innan du betalar, och förberedda data kan laddas ner under ett antal dagar som leverantören bestämmer.",
      },
      {
        q: "Kan ni återställa mina data om jag tappar bort valvets lösenfras?",
        a: "Nej. Varken plattformen eller leverantörerna har valvets lösenfras eller din nyckel, och utan dem kan dina data inte dekrypteras. Detsamma gäller om du tappar bort arkivkoden.",
      },
      {
        q: "Kan jag ge ett valv till någon annan?",
        a: "Ja. Ett förseglat valv kan överföras från appen till ett annat ZeroBunker-konto; nyckeln och koden lämnar du över själv.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Kontakt",
    legal: "Juridiskt",
    terms: "Allmänna villkor",
    privacy: "Integritetspolicy",
    operator: "Plattformens operatör",
    legalNote: "De juridiska texterna (allmänna villkor, integritetspolicy) finns på rumänska och engelska.",
    openSource: "Källkod",
    repoServer: "Server",
    repoDesktop: "Skrivbordsapp",
    repoWebsite: "Den här webbplatsen",
    license: (l: string) => `${l}-licens`,
  },

  termsPage: {
    title: "Allmänna villkor — ZeroBunker",
    description: "ZeroBunkers allmänna villkor: plattformen, oberoende leverantörer och kunder, betalningar, arkivering och återställning.",
    back: "Tillbaka till startsidan",
  },

  privacyPage: {
    title: "Integritetspolicy — ZeroBunker",
    description:
      "Vilka data ZeroBunker och de leverantörer du väljer behandlar, varför och hur länge – och vad ingen kan se: dina filer krypteras på din egen enhet.",
  },

  legalLinks: { terms: "Allmänna villkor", privacy: "Integritetspolicy" },
};

/*
 * All website copy, Romanian (default) and English. Same shape in both languages.
 * Prices and provider facts are never written here: they arrive in `P`, computed from the live
 * provider list (src/lib/market.ts). Tone: benefits first; limits stated once, calmly, in the
 * Transparency section and in the Terms. No invented guarantees, durability figures, SLAs,
 * certifications, testimonials or company facts — and no promises the other way ("forever", "100%").
 * Describe only what server/docs/ARCHITECTURE.md actually enforces (e.g. provider vetting).
 */
import type { RestoreTier } from "./lib/market";

export type Lang = "ro" | "en";
export const LANGS: Lang[] = ["ro", "en"];

export type Page = "home" | "terms" | "privacy";
export const PAGES: Page[] = ["home", "terms", "privacy"];

/** URL path of each page in each language. Romanian is the default, at the root. */
export const ROUTES: Record<Page, Record<Lang, string>> = {
  home: { ro: "/", en: "/en/" },
  terms: { ro: "/termeni/", en: "/en/terms/" },
  privacy: { ro: "/confidentialitate/", en: "/en/privacy/" },
};
export const PATHS: Record<Lang, string> = ROUTES.home;

const NB = " ";

/** Live facts handed to copy that mentions them (formatted for the page language). */
export interface P {
  /** "list" = live list with providers; "empty" = live list, no approved providers yet; "unavailable" = not readable. */
  listState: "list" | "empty" | "unavailable";
  /** Lowest rates across the live list; null when the list is unavailable or empty. */
  from: { archive: string; staging: string; restore: string } | null;
  providerCount: number;
  countryCount: number;
  /** From /v1/platform; null when it could not be read (then the copy names no number). */
  maxProviders: number | null;
  min: string | null;
  zero: string;
  bitcoinEnabled: boolean | null;
  quoteMinutes: number | null;
  confirmations: number | null;
  /** Licence from src/config/site.ts, e.g. "AGPL-3.0"; null when unset. */
  license: string | null;
}

/** "între 1 și 3" / "1 to 3" when the limit is known, otherwise a phrase without a number. */
const rangeRo = (p: P) => (p.maxProviders ? `între 1 și ${p.maxProviders}` : "unul sau mai mulți");
const rangeEn = (p: P) => (p.maxProviders ? `1 to ${p.maxProviders}` : "one or more");
const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

const ro = {
  meta: {
    title: "ZeroBunker — proiect deschis de arhivare rece pe bandă LTO, la companii independente",
    description:
      "ZeroBunker nu este o firmă de stocare: e un proiect open source cu un director de companii independente. Criptezi pe dispozitivul tău, alegi companiile, fiecare păstrează o copie pe bandă LTO offline.",
    ogLocale: "ro_RO",
  },
  skip: "Sari la conținut",
  nav: {
    label: "Secțiuni",
    menu: "Meniu",
    how: "Cum funcționează",
    roles: "Cine face ce",
    providers: "Furnizori și prețuri",
    become: "Devino furnizor",
    downloads: "Descărcare",
    faq: "Întrebări",
  },
  theme: { label: "Temă", system: "Ca sistemul", light: "Luminoasă", dark: "Întunecată" },
  langSwitch: { label: "Limba", ro: "Română", en: "English" },
  ids: {
    how: "cum-functioneaza",
    roles: "cine-face-ce",
    zk: "zero-knowledge",
    providers: "furnizori",
    transparency: "transparenta",
    become: "devino-furnizor",
    openSource: "open-source",
    downloads: "descarcare",
    faq: "intrebari",
  },

  hero: {
    eyebrow: "Proiect deschis și distribuit · Zero Knowledge Cold Storage",
    title: "Arhivare rece pe bandă LTO, la companii independente pe care le alegi tu.",
    lead:
      "ZeroBunker nu este o firmă de stocare. Este un proiect deschis: software open source și un director în care companii independente — fiecare cu echipamentul, țara, prețurile și conturile ei de plată — păstrează copii ale arhivelor tale, criptate pe dispozitivul tău.",
    lead2: (p: P) =>
      `Alegi ${rangeRo(p)} companii și fiecare păstrează o copie completă. Nu există o firmă centrală care să țină toate arhivele sau banii: fiecare copie și fiecare plată merg direct la compania aleasă. Fără abonament lunar.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Acum în director: ${p.providerCount} ${plural(p.providerCount, "companie aprobată", "companii aprobate")}, în ${p.countryCount} ${plural(p.countryCount, "țară", "țări")}.`
        : p.listState === "empty"
          ? "Directorul nu are încă nicio companie aprobată; se deschide pe măsură ce companiile sunt aprobate."
          : null,
    statusLink: "Vezi directorul",
    ctaDownload: "Descarcă aplicația",
    ctaProviders: "Vezi furnizorii și prețurile",
    card: {
      title: "Cum plătești",
      inLabel: "La intrare",
      inNote: "spațiu temporar + arhivare, o dată",
      storeLabel: "Cât stă pe bandă",
      storeNote: "fără taxă lunară sau anuală",
      outLabel: "La ieșire",
      outNote: "recuperare, doar când ai nevoie",
      perTb: `/${NB}TB`,
      perMonth: "/ lună",
      from: "de la",
      fromArchive: "arhivare",
      fromRestore: "recuperare",
      foot: (p: P) =>
        p.from
          ? `Prețuri stabilite de fiecare companie; cele mai mici din directorul actual. Plus spațiul temporar cât încarci, de la ${p.from.staging}${NB}/${NB}TB${NB}/${NB}zi.`
          : p.listState === "empty"
            ? "Fiecare companie își stabilește prețurile; încă nu e nicio companie listată în director."
            : "Fiecare companie își stabilește prețurile. Directorul actual, cu prețuri, e afișat în aplicație.",
      noFee: "Proiectul nu ia comision.",
    },
  },

  roles: {
    title: "Cine face ce",
    intro: "ZeroBunker are trei părți. Niciuna nu ține singură arhivele și banii tuturor.",
    cards: (p: P) => [
      {
        title: "Proiectul ZeroBunker",
        sub: "software-ul și directorul",
        does: [
          p.license
            ? `Publică software-ul open source, sub licența ${p.license}: serverul și aplicația desktop.`
            : "Publică software-ul open source: serverul și aplicația desktop.",
          "Ține directorul public de companii și aprobă fiecare companie înainte să apară în el.",
          "Aplică regula verificării lunare și publică istoricul fiecărei companii, inclusiv incidentele.",
          "Găzduiește contul tău și evidența seifurilor, fără să le poată citi conținutul.",
        ],
        not: "Nu deține casete, nu primește plăți și nu ia comision.",
      },
      {
        title: "Companiile participante",
        sub: "furnizorii de stocare",
        does: [
          "Firme independente, fiecare cu echipamentul LTO, țara, spațiul de stocare, prețurile și conturile ei de plată (card prin Stripe și/sau Bitcoin).",
          "Fiecare păstrează o copie completă a seifurilor care o aleg: primește datele criptate, le scrie pe bandă și le ține offline.",
          "Primește plățile direct și face recuperările.",
          "Confirmă lunar că toate casetele sunt disponibile; altfel iese din director.",
        ],
        not: "Nu poate citi datele și nu primește prin platformă numele tău sau numele seifului.",
      },
      {
        title: "Tu, clientul",
        sub: "cheia rămâne la tine",
        does: [
          "Criptezi datele pe calculatorul tău, în aplicație.",
          `Alegi ${rangeRo(p)} companii, de preferat în țări diferite.`,
          "Plătești fiecărei companii direct, o singură dată la creare; recuperarea, doar companiei de la care recuperezi.",
          "Păstrezi parola seifului și codul de arhivare.",
        ],
        not: "Fără parola și codul tău, nimeni nu poate deschide datele.",
      },
    ],
    join: "Ai o companie cu echipament LTO? Devino furnizor",
  },

  benefitsTitle: "De ce un proiect distribuit",
  facts: (p: P) => [
    {
      title: "Fără o singură firmă la mijloc",
      text: `Alegi ${rangeRo(p)} companii; fiecare păstrează o copie completă, în țara ei, pe casetele ei. Dacă una iese din joc, copiile de la celelalte nu sunt afectate.`,
    },
    { title: "Criptat pe dispozitivul tău", text: "Aplicația criptează fișierele cu age înainte să plece de pe calculatorul tău. Nici companiile, nici proiectul nu le pot citi." },
    { title: "Bandă LTO, offline", text: "Fiecare copie e scrisă pe casete LTO păstrate deconectate de orice rețea." },
    { title: "Fără cost recurent, fără comision", text: "Plătești o dată, la creare, direct fiecărei companii. Fără taxă lunară; proiectul nu ia nimic din plată." },
    { title: "Istoric public", text: "Fiecare companie are un istoric public: de când arhivează, cât a sigilat, verificările lunare și incidentele, cu raport." },
    {
      title: "Software deschis",
      text: p.license
        ? `Serverul și aplicația desktop sunt open source (${p.license}). Poți verifica exact ce face fiecare.`
        : "Serverul și aplicația desktop sunt open source. Poți verifica exact ce face fiecare.",
    },
  ],

  how: {
    title: "Cum funcționează",
    intro: "Totul se face din aplicația desktop, aceeași pentru clienți și pentru furnizori.",
    steps: (p: P) => [
      {
        title: "Alegi spațiul și cheia",
        text: "Alegi cât spațiu temporar îți trebuie și câte zile vrei să încarci, apoi cheia seifului: o parolă sau o cheie age a ta. Parola nu pleacă de pe calculatorul tău.",
      },
      {
        title: "Alegi companiile",
        text: `Din directorul public alegi ${rangeRo(p)} furnizori — companii independente: vezi țara, prețurile, metodele de plată și istoricul fiecăruia. Fiecare va păstra o copie completă.`,
      },
      {
        title: "Plătești fiecare furnizor",
        text: "O plată pentru fiecare furnizor ales, direct în contul lui, cu cardul sau în Bitcoin: spațiul temporar și arhivarea, calculate pe mărimea aleasă. Seiful se deschide când sunt achitate toate.",
      },
      {
        title: "Aplicația criptează și încarcă",
        text: "Fiecare fișier e criptat o singură dată, pe calculatorul tău, iar același conținut criptat e urcat în spațiul temporar al fiecărui furnizor.",
      },
      {
        title: "Sigilezi și primești codul",
        text: "Sigilarea e gratuită. Primești un cod de arhivare de forma ZB-XXXX-XXXX-XXXX-XXXX, iar fiecare furnizor își scrie copia pe bandă LTO, păstrată offline.",
      },
      {
        title: "Recuperezi când ai nevoie",
        text: "Introduci codul, alegi furnizorul de la care recuperezi și plătești recuperarea acelui furnizor. Descarci datele în aplicație, care le decriptează pe calculatorul tău.",
      },
    ],
  },

  zk: {
    title: "Doar tu ții cheia",
    intro:
      "Zero knowledge înseamnă că arhiva ta e păstrată fără să poată fi citită de altcineva. Criptarea se face pe calculatorul tău, iar cheia și codul de arhivare rămân la tine.",
    cols: [
      {
        title: "Ce vede platforma",
        items: ["Adresa de e-mail și numele contului", "Numele seifului, mărimea și starea lui", "Furnizorii aleși și plățile (sume, stare)"],
      },
      {
        title: "Ce vede un furnizor",
        items: [
          "Identificatorii seifului și ai copiei lui",
          "Mărimi și sumele de control ale datelor criptate",
          "Plățile pentru copia lui — nu numele tău, e-mailul tău sau numele seifului",
        ],
      },
      {
        title: "Ce nu vede nimeni în afară de tine",
        items: [
          "Conținutul fișierelor",
          "Numele fișierelor și structura folderelor",
          "Parola seifului sau cheia ta secretă age",
          "Codul de arhivare, după ce confirmi că l-ai salvat",
        ],
      },
    ],
    keyTitle: "Cheia rămâne în grija ta",
    key:
      "Pentru că nimeni altcineva nu are cheia, nimeni nu o poate reface: fără parola seifului (sau fișierul cheii age) și fără codul de arhivare, datele nu pot fi deschise. Păstrează-le în locuri sigure, separat. Parola contului se poate reseta oricând.",
  },

  market: {
    title: "Furnizori și prețuri",
    intro:
      "Fiecare furnizor își stabilește singur prețurile. Plătești o dată, la creare, fiecărui furnizor ales: spațiul temporar pentru perioada de încărcare și arhivarea, ambele pe mărimea aleasă. Recuperarea o plătești doar furnizorului de la care recuperezi. Între ele, nimic: nicio taxă de stocare și niciun comision al platformei.",
    summary: (n: number, c: number) =>
      `${n} ${n === 1 ? "furnizor aprobat" : "furnizori aprobați"}, în ${c} ${c === 1 ? "țară" : "țări"}`,
    fromArchive: "Arhivare",
    fromStaging: "Spațiu temporar",
    fromRestore: "Recuperare",
    from: "de la",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}zi`,
    unavailableTitle: "Lista actuală de furnizori e afișată în aplicație",
    unavailable:
      "Nu am putut încărca acum lista publică de furnizori. Fiecare furnizor își stabilește prețurile; în aplicație vezi lista la zi, cu prețurile, țara, metodele de plată și istoricul fiecăruia.",
    emptyTitle: "Niciun furnizor listat încă",
    empty: "Directorul se deschide pe măsură ce companiile sunt aprobate. Prețurile, țările și istoricul lor vor apărea aici, direct din director.",
    emptyCta: "Ai o companie cu echipament LTO? Devino furnizor",
    sortLabel: "Ordonează după",
    sort: { price: "preț", name: "nume", country: "țară" },
    cols: {
      provider: "Furnizor",
      country: "Țară",
      archive: "Arhivare",
      staging: "Spațiu temporar",
      restore: "Recuperare",
      methods: "Plată",
      history: "Istoric",
    },
    method: { card: "Card", bitcoin: "Bitcoin" },
    tier: { h24: "24 h", d7: "7 zile", d30: "30 zile" } satisfies Record<RestoreTier, string>,
    tierLong: { h24: "în 24 de ore", d7: "în 7 zile", d30: "în 30 de zile" } satisfies Record<RestoreTier, string>,
    since: (d: string) => `din ${d}`,
    newProvider: "fără seifuri încă",
    sealed: (s: string) => `${s} sigilat`,
    verifications: (done: number, exp: number) => `verificări lunare: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "niciun incident" : n === 1 ? "1 incident" : `${n} incidente`),
    details: "Detalii",
    languages: "Limbi",
    contact: "Contact",
    downloadDays: (d: number) => `Datele recuperate se pot descărca ${d} zile.`,
    incidentsTitle: "Incidente publicate",
    copiesAffected: (n: number) => (n === 1 ? "1 copie afectată" : `${n} copii afectate`),
    adminNote: "Notă a platformei",
    showAll: (n: number) => `Arată toți furnizorii (${n})`,
    showLess: "Arată mai puțini",
    rules: (p: P) => [
      "Fiecare furnizor ales păstrează o copie completă; plătești fiecăruia spațiul temporar și arhivarea, la prețurile lui.",
      "Arhivarea se calculează pe spațiul ales, nu pe cât încarci efectiv. Spațiul nefolosit nu se rambursează.",
      "Sigilarea e gratuită. Dacă ai nevoie de mai multe zile de încărcare, prelungești spațiul temporar, cu o plată către fiecare furnizor.",
      "Recuperarea se calculează pe cât ai sigilat și o plătești furnizorului de la care recuperezi.",
      p.min ? `Prețuri în euro. Orice plată are un minim de ${p.min}. 1 TB = 1000 GB.` : "Prețuri în euro. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Aceleași prețuri ca în aplicație, care îți arată suma exactă pentru fiecare furnizor înainte să plătești.",
  },

  calc: {
    title: "Calculator",
    intro: (p: P) => `Alege mărimea, zilele de încărcare și ${rangeRo(p)} furnizori.`,
    size: "Cât spațiu?",
    sizeCustom: "Altă mărime, în GB",
    days: "Câte zile de încărcare?",
    daysCustom: "Alt număr de zile",
    daysUnit: (n: number) => (n === 1 ? "1 zi" : `${n} zile`),
    providers: "Furnizori",
    providerN: (n: number) => `Furnizorul ${n}`,
    add: "Adaugă un furnizor",
    remove: "Elimină",
    nowTitle: "La creare, câte o plată fiecărui furnizor",
    stagingLine: (size: string, days: string) => `Spațiu temporar, ${size} × ${days}`,
    archiveLine: (size: string) => `Arhivare, ${size}`,
    payTo: (name: string) => `Plată către ${name}`,
    total: "Total la creare",
    minApplied: (min: string) => `include minimul de ${min} pe plată`,
    storeTitle: "Cât stă pe bandă",
    storeLine: "Stocare, oricât timp",
    laterTitle: "Mai târziu, doar dacă recuperezi — de la un singur furnizor, la alegere",
    restoreLine: (name: string) => `Recuperare de la ${name}`,
    laterNote: "Recuperarea se calculează pe cât ai sigilat efectiv. Aici presupunem că ai umplut tot spațiul.",
    gb: "GB",
  },

  transparency: {
    title: "Transparență",
    paras: [
      "ZeroBunker nu promite „pentru totdeauna” — nimeni nu poate face asta onest. Proiectul promite un proces transparent și criptare zero-knowledge, iar companiile participante iau toate măsurile rezonabile pentru ca arhiva ta să poată fi recuperată cât timp serviciul există.",
      "Pentru date de neînlocuit, recomandăm mereu regula 3-2-1: trei copii, pe cel puțin două tipuri de suport, dintre care una în altă locație. Copiile la furnizori din țări diferite ajută; ZeroBunker rămâne o copie suplimentară, nu singura.",
    ],
    doTitle: "Ce face proiectul concret",
    do: [
      "Aprobă fiecare furnizor înainte să apară în listă, după ce spațiul lui de stocare și metoda de plată trec verificările automate.",
      "Îi cere fiecărui furnizor să confirme lunar că toate casetele sunt disponibile; cine nu confirmă la timp iese din listă până confirmă.",
      "Publică istoricul fiecărui furnizor, inclusiv incidentele de pierdere a datelor, cu raport public, pe care furnizorul nu le poate modifica sau șterge.",
      "Nu ține banii nimănui și nu ia comision: fiecare plată merge direct la furnizor.",
    ],
    termsLink: "Citește termenii și condițiile",
  },

  become: {
    title: "Devino furnizor",
    intro:
      "Ai echipament LTO și vrei să păstrezi arhive pentru alții? Pe ZeroBunker îți stabilești singur prețurile, primești plățile direct în contul tău și nu plătești comision platformei.",
    needTitle: "Ce îți trebuie",
    needs: [
      "Capacitatea de a scrie și de a citi casete LTO și un loc în care să le păstrezi offline.",
      "Un spațiu de stocare compatibil S3 pentru datele încărcate temporar — de exemplu Hetzner Object Storage sau orice alt serviciu compatibil S3.",
      "Cel puțin o metodă de plată: un cont Stripe (pentru card) și/sau un portofel Bitcoin (o cheie publică extinsă sau o adresă).",
      "Disponibilitatea de a confirma lunar că toate casetele sunt disponibile și de a declara deschis orice copie pierdută.",
    ],
    howTitle: "Cum aplici",
    steps: [
      "Descarci aplicația și îți faci cont ca furnizor.",
      "Completezi profilul public: nume, țară, limbi, contact și prețurile tale.",
      "Conectezi spațiul de stocare și metoda de plată; aplicația le verifică automat.",
      "Trimiți cererea; platforma o analizează și te aprobă sau îți spune ce lipsește.",
    ],
    note: "Cheile de acces la stocare, cheia Stripe și cheia Bitcoin sunt păstrate criptat și nu sunt afișate nimănui, nici administratorilor platformei.",
    cta: "Descarcă aplicația",
  },

  openSource: {
    title: "Open source",
    text: "Codul serverului și al aplicației desktop este deschis: poți verifica singur cum sunt criptate datele, ce ajunge la platformă și ce ajunge la furnizori.",
    server: "Codul serverului",
    desktop: "Codul aplicației desktop",
    license: (l: string) => `Licență: ${l}`,
  },

  downloads: {
    title: "Descarcă aplicația",
    intro: "O singură aplicație desktop, pentru clienți și pentru furnizori: criptare, încărcare, sigilare și recuperare.",
    desktopTitle: "Desktop",
    storesTitle: "Magazine de aplicații",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon și Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Descarcă",
    open: "Deschide",
    soon: "În curând",
    note: "Instalatoarele sunt publicate pe GitHub Releases, în depozitul aplicației. Momentan nu sunt semnate digital, așa că sistemul de operare va afișa un avertisment la instalare.",
  },

  faq: {
    title: "Întrebări",
    termsLink: "termeni și condiții",
    items: (p: P): { q: string; a: string; terms?: boolean }[] => [
      {
        q: "Cine îmi ține banii?",
        a: "Nimeni în afară de furnizorul pe care îl plătești. Fiecare plată merge direct la furnizor: cu cardul, prin contul lui Stripe, sau în Bitcoin, în portofelul lui. Platforma nu primește, nu ține și nu mută bani și nu ia comision. Rambursările, dacă e cazul, le face furnizorul.",
      },
      {
        q: "Pot furnizorii să-mi citească datele?",
        a: "Nu. Primesc doar date criptate pe calculatorul tău. Prin platformă, un furnizor vede identificatorii seifului și ai copiei, mărimile și sumele de control ale datelor criptate — nu numele tău, e-mailul tău sau numele seifului. Dacă plătești cu cardul, furnizorul vede în contul lui Stripe ce introduci la plată.",
      },
      {
        q: "Ce se întâmplă dacă un furnizor pierde o casetă sau dispare?",
        a: "Un furnizor care pierde o copie trebuie să o declare la verificarea lunară: copia e marcată pierdută, primești un e-mail, iar incidentul apare în istoricul public al furnizorului. Un furnizor care nu confirmă la timp iese din listă și nu mai primește seifuri noi. Copiile de la ceilalți furnizori aleși nu sunt afectate — de aceea merită să alegi doi sau trei, în țări diferite.",
      },
      {
        q: "Cum sunt verificați furnizorii?",
        a: "Înainte de aprobare, aplicația verifică automat că spațiul de stocare al furnizorului funcționează și că metoda lui de plată e validă, iar un administrator al platformei aprobă sau respinge cererea. După aprobare, furnizorul trebuie să confirme lunar că toate casetele sunt disponibile; confirmarea este declarația furnizorului, platforma nu inspectează fizic casetele. Istoricul — verificările făcute și incidentele — este public și nu poate fi șters de furnizor.",
        terms: true,
      },
      {
        q: "Cum funcționează plata în Bitcoin?",
        a: [
          p.bitcoinEnabled === false ? "Plata în Bitcoin nu este activată acum pe platformă; poți plăti cu cardul furnizorilor care acceptă card." : null,
          p.quoteMinutes
            ? `Dacă furnizorul acceptă Bitcoin, aplicația îți arată o adresă a furnizorului și suma exactă, valabilă ${p.quoteMinutes} de minute.`
            : "Dacă furnizorul acceptă Bitcoin, aplicația îți arată o adresă a furnizorului și suma exactă, valabilă un timp limitat.",
          p.confirmations ? `Plata e confirmată după ${p.confirmations} confirmări în rețea.` : null,
          "O sumă mai mică sau o plată sosită după expirare nu se confirmă automat: o analizează furnizorul. Tranzacțiile Bitcoin sunt publice prin natura lor.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "De ce bandă LTO?",
        a: "Banda magnetică e făcută pentru arhivare: casetele stau pe raft, deconectate de orice rețea, și sunt potrivite pentru date pe care le scrii o dată și le citești rar. De aceea nu plătești lunar pentru ele.",
      },
      {
        q: "Pot adăuga fișiere după ce am sigilat?",
        a: "Nu. Un seif sigilat nu se mai schimbă. Pentru date noi creezi un seif nou.",
      },
      {
        q: "Ce se întâmplă dacă nu termin de încărcat la timp?",
        a: "Poți prelungi spațiul temporar din aplicație, cu câte o plată către fiecare furnizor. Dacă expiră, aplicația îți arată până când îl mai poți prelungi; după aceea, datele nesigilate se șterg.",
      },
      {
        q: "Cât durează o recuperare?",
        a: "Fiecare furnizor oferă unul sau mai multe termene țintă (de exemplu 24 de ore, 7 sau 30 de zile), cu prețuri diferite. Aplicația îți arată termenul și prețul înainte să plătești, iar datele pregătite se pot descărca un număr de zile stabilit de furnizor.",
      },
      {
        q: "Puteți să-mi recuperați datele dacă pierd parola seifului?",
        a: "Nu. Nici platforma, nici furnizorii nu au parola seifului sau cheia ta, iar fără ele datele nu pot fi decriptate. La fel dacă pierzi codul de arhivare.",
      },
      {
        q: "Pot da un seif altcuiva?",
        a: "Da. Un seif sigilat poate fi transferat din aplicație către alt cont ZeroBunker; cheia și codul i le dai tu.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Contact",
    legal: "Legal",
    terms: "Termeni și condiții",
    privacy: "Politica de confidențialitate",
    operator: "Operatorul platformei",
    openSource: "Cod sursă",
    repoServer: "Server",
    repoDesktop: "Aplicația desktop",
    repoWebsite: "Acest site",
    license: (l: string) => `Licență ${l}`,
  },

  termsPage: {
    title: "Termeni și condiții — ZeroBunker",
    description: "Termenii și condițiile ZeroBunker: platforma, furnizorii independenți și clienții, plăți, arhivare și recuperare.",
    back: "Înapoi la pagina principală",
  },

  privacyPage: {
    title: "Politica de confidențialitate — ZeroBunker",
    description:
      "Ce date prelucrează ZeroBunker și furnizorii aleși, de ce și cât timp — și ce nu poate vedea nimeni: fișierele tale sunt criptate pe dispozitivul tău.",
  },

  legalLinks: { terms: "Termenii și condițiile", privacy: "Politica de confidențialitate" },
};

export type Content = typeof ro;

const en: Content = {
  meta: {
    title: "ZeroBunker — an open project for LTO cold storage, with independent companies",
    description:
      "ZeroBunker is not a storage company: it is an open-source project with a directory of independent companies. You encrypt on your device, choose the companies, and each keeps a copy on offline LTO tape.",
    ogLocale: "en_GB",
  },
  skip: "Skip to content",
  nav: {
    label: "Sections",
    menu: "Menu",
    how: "How it works",
    roles: "Who does what",
    providers: "Providers & pricing",
    become: "Become a provider",
    downloads: "Download",
    faq: "FAQ",
  },
  theme: { label: "Theme", system: "Match system", light: "Light", dark: "Dark" },
  langSwitch: { label: "Language", ro: "Română", en: "English" },
  ids: {
    how: "how-it-works",
    roles: "who-does-what",
    zk: "zero-knowledge",
    providers: "providers",
    transparency: "transparency",
    become: "become-a-provider",
    openSource: "open-source",
    downloads: "download",
    faq: "faq",
  },

  hero: {
    eyebrow: "An open, distributed project · Zero Knowledge Cold Storage",
    title: "Cold storage on LTO tape, with independent companies you choose.",
    lead:
      "ZeroBunker is not a storage company. It is an open project: open-source software and a directory where independent companies — each with its own equipment, country, prices and payment accounts — keep copies of your archives, encrypted on your own device.",
    lead2: (p: P) =>
      `You choose ${rangeEn(p)} companies and each keeps a full copy. There is no central company holding all the archives or the money: every copy and every payment goes straight to the company you chose. No monthly subscription.`,
    status: (p: P) =>
      p.listState === "list"
        ? `In the directory now: ${p.providerCount} approved ${plural(p.providerCount, "company", "companies")} in ${p.countryCount} ${plural(p.countryCount, "country", "countries")}.`
        : p.listState === "empty"
          ? "The directory has no approved companies yet; it opens as companies are approved."
          : null,
    statusLink: "See the directory",
    ctaDownload: "Download the app",
    ctaProviders: "See providers and pricing",
    card: {
      title: "How you pay",
      inLabel: "Going in",
      inNote: "temporary space + archiving, once",
      storeLabel: "While it sits on tape",
      storeNote: "no monthly or yearly fee",
      outLabel: "Coming out",
      outNote: "restore, only when you need it",
      perTb: `/${NB}TB`,
      perMonth: "/ month",
      from: "from",
      fromArchive: "archiving",
      fromRestore: "restore",
      foot: (p: P) =>
        p.from
          ? `Prices set by each company; the lowest in the current directory. Plus temporary space while you upload, from ${p.from.staging}${NB}/${NB}TB${NB}/${NB}day.`
          : p.listState === "empty"
            ? "Each company sets its own prices; no company is listed in the directory yet."
            : "Each company sets its own prices. The current directory, with prices, is shown in the app.",
      noFee: "The project takes no fee.",
    },
  },

  roles: {
    title: "Who does what",
    intro: "ZeroBunker has three parties. None of them holds everyone’s archives and money on its own.",
    cards: (p: P) => [
      {
        title: "The ZeroBunker project",
        sub: "the software and the directory",
        does: [
          p.license
            ? `Publishes the open-source software, under the ${p.license} licence: the server and the desktop app.`
            : "Publishes the open-source software: the server and the desktop app.",
          "Runs the public directory of companies and approves each company before it appears there.",
          "Enforces the monthly verification rule and publishes each company’s history, incidents included.",
          "Hosts your account and the records of your vaults, without being able to read their contents.",
        ],
        not: "Holds no tapes, receives no payments and takes no fee.",
      },
      {
        title: "The participating companies",
        sub: "the storage providers",
        does: [
          "Independent firms, each with its own LTO equipment, country, storage, prices and payment accounts (cards through Stripe and/or Bitcoin).",
          "Each keeps a full copy of the vaults that choose it: it receives the encrypted data, writes it to tape and keeps it offline.",
          "Receives payments directly and performs restores.",
          "Confirms monthly that all tapes are available; otherwise it drops out of the directory.",
        ],
        not: "Cannot read the data and does not receive your name or the vault name through the platform.",
      },
      {
        title: "You, the customer",
        sub: "the key stays with you",
        does: [
          "You encrypt the data on your computer, in the app.",
          `You choose ${rangeEn(p)} companies, ideally in different countries.`,
          "You pay each company directly, once at creation; a restore only to the company you restore from.",
          "You keep the vault passphrase and the archive code.",
        ],
        not: "Without your passphrase and code, nobody can open the data.",
      },
    ],
    join: "Run a company with LTO equipment? Become a provider",
  },

  benefitsTitle: "Why a distributed project",
  facts: (p: P) => [
    {
      title: "No single company in the middle",
      text: `Choose ${rangeEn(p)} companies; each keeps a full copy, in its own country, on its own cartridges. If one drops out, the copies with the others are not affected.`,
    },
    { title: "Encrypted on your device", text: "The app encrypts your files with age before they leave your computer. Neither the companies nor the project can read them." },
    { title: "LTO tape, offline", text: "Every copy is written to LTO cartridges kept disconnected from any network." },
    { title: "No recurring cost, no fee", text: "You pay once, at creation, directly to each company. No monthly fee; the project takes nothing from the payment." },
    { title: "Public history", text: "Every company has a public history: since when it archives, how much it sealed, monthly verifications and incidents, with a report." },
    {
      title: "Open source",
      text: p.license
        ? `The server and the desktop app are open source (${p.license}). You can check exactly what each one does.`
        : "The server and the desktop app are open source. You can check exactly what each one does.",
    },
  ],

  how: {
    title: "How it works",
    intro: "Everything happens in the desktop app, the same one for customers and providers.",
    steps: (p: P) => [
      {
        title: "Choose the space and the key",
        text: "Choose how much temporary space you need and how many days you want for uploading, then the vault key: a passphrase or an age key of your own. The passphrase never leaves your computer.",
      },
      {
        title: "Choose the companies",
        text: `From the public directory, pick ${rangeEn(p)} providers — independent companies: you see each one’s country, prices, payment methods and history. Each will keep a full copy.`,
      },
      {
        title: "Pay each provider",
        text: "One payment per chosen provider, straight into its account, by card or in Bitcoin: temporary space and archiving, calculated on the chosen size. The vault opens once all are paid.",
      },
      {
        title: "The app encrypts and uploads",
        text: "Each file is encrypted once, on your computer, and the same encrypted content is uploaded to each provider’s temporary space.",
      },
      {
        title: "Seal and get the code",
        text: "Sealing is free. You receive an archive code like ZB-XXXX-XXXX-XXXX-XXXX, and each provider writes its copy to LTO tape, kept offline.",
      },
      {
        title: "Restore when you need it",
        text: "Enter the code, choose the provider to restore from and pay that provider’s restore fee. You download the data in the app, which decrypts it on your computer.",
      },
    ],
  },

  zk: {
    title: "Only you hold the key",
    intro:
      "Zero knowledge means your archive is kept without anyone else being able to read it. Encryption happens on your computer, and the key and the archive code stay with you.",
    cols: [
      {
        title: "What the platform sees",
        items: ["Your e-mail address and account name", "The vault’s name, size and status", "The providers you chose and the payments (amounts, status)"],
      },
      {
        title: "What a provider sees",
        items: [
          "The identifiers of the vault and of its copy",
          "Sizes and checksums of the encrypted data",
          "Payments for its copy — not your name, your e-mail or the vault name",
        ],
      },
      {
        title: "What nobody but you sees",
        items: ["The contents of your files", "File names and folder structure", "Your vault passphrase or secret age key", "The archive code, once you confirm you saved it"],
      },
    ],
    keyTitle: "The key stays in your care",
    key:
      "Because nobody else has the key, nobody can recreate it: without the vault passphrase (or the age key file) and the archive code, the data cannot be opened. Keep them somewhere safe, apart from each other. Your account password can be reset at any time.",
  },

  market: {
    title: "Providers and pricing",
    intro:
      "Each provider sets its own prices. You pay once, at creation, to each chosen provider: temporary space for the upload period and archiving, both on the chosen size. You pay for a restore only to the provider you restore from. Nothing in between: no storage fee and no platform fee.",
    summary: (n: number, c: number) => `${n} approved ${n === 1 ? "provider" : "providers"} in ${c} ${c === 1 ? "country" : "countries"}`,
    fromArchive: "Archiving",
    fromStaging: "Temporary space",
    fromRestore: "Restore",
    from: "from",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}day`,
    unavailableTitle: "The current provider list is shown in the app",
    unavailable:
      "We could not load the public provider list right now. Each provider sets its own prices; the app shows the up-to-date list with each provider’s prices, country, payment methods and history.",
    emptyTitle: "No providers listed yet",
    empty: "The directory opens as companies are approved. Their prices, countries and history will appear here, straight from the directory.",
    emptyCta: "Run a company with LTO equipment? Become a provider",
    sortLabel: "Sort by",
    sort: { price: "price", name: "name", country: "country" },
    cols: {
      provider: "Provider",
      country: "Country",
      archive: "Archiving",
      staging: "Temporary space",
      restore: "Restore",
      methods: "Payment",
      history: "History",
    },
    method: { card: "Card", bitcoin: "Bitcoin" },
    tier: { h24: "24 h", d7: "7 days", d30: "30 days" },
    tierLong: { h24: "within 24 hours", d7: "within 7 days", d30: "within 30 days" },
    since: (d: string) => `since ${d}`,
    newProvider: "no vaults yet",
    sealed: (s: string) => `${s} sealed`,
    verifications: (done: number, exp: number) => `monthly verifications: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "no incidents" : n === 1 ? "1 incident" : `${n} incidents`),
    details: "Details",
    languages: "Languages",
    contact: "Contact",
    downloadDays: (d: number) => `Restored data can be downloaded for ${d} days.`,
    incidentsTitle: "Published incidents",
    copiesAffected: (n: number) => (n === 1 ? "1 copy affected" : `${n} copies affected`),
    adminNote: "Platform note",
    showAll: (n: number) => `Show all providers (${n})`,
    showLess: "Show fewer",
    rules: (p: P) => [
      "Each chosen provider keeps a full copy; you pay each one temporary space and archiving, at its own prices.",
      "Archiving is charged on the space you chose, not on what you actually upload. Unused space is not refunded.",
      "Sealing is free. If you need more upload days, you extend the temporary space, with one payment to each provider.",
      "A restore is charged on what you sealed and paid to the provider you restore from.",
      p.min ? `Prices in euro. Every payment has a minimum of ${p.min}. 1 TB = 1000 GB.` : "Prices in euro. 1 TB = 1000 GB.",
    ],
    sameAsApp: "The same prices as in the app, which shows you the exact amount for each provider before you pay.",
  },

  calc: {
    title: "Calculator",
    intro: (p: P) => `Pick the size, the upload days and ${rangeEn(p)} providers.`,
    size: "How much space?",
    sizeCustom: "Other size, in GB",
    days: "How many upload days?",
    daysCustom: "Other number of days",
    daysUnit: (n: number) => (n === 1 ? "1 day" : `${n} days`),
    providers: "Providers",
    providerN: (n: number) => `Provider ${n}`,
    add: "Add a provider",
    remove: "Remove",
    nowTitle: "At creation, one payment to each provider",
    stagingLine: (size: string, days: string) => `Temporary space, ${size} × ${days}`,
    archiveLine: (size: string) => `Archiving, ${size}`,
    payTo: (name: string) => `Payment to ${name}`,
    total: "Total at creation",
    minApplied: (min: string) => `includes the ${min} minimum per payment`,
    storeTitle: "While it sits on tape",
    storeLine: "Storage, any length of time",
    laterTitle: "Later, only if you restore — from one provider of your choice",
    restoreLine: (name: string) => `Restore from ${name}`,
    laterNote: "Restores are charged on what you actually sealed. Here we assume you filled the whole space.",
    gb: "GB",
  },

  transparency: {
    title: "Transparency",
    paras: [
      "ZeroBunker does not promise “forever” — nobody can honestly promise that. The project promises a transparent process and zero-knowledge encryption, and the participating companies take every reasonable measure so that your archive can be recovered for as long as the service exists.",
      "For irreplaceable data we always recommend the 3-2-1 rule: three copies, on at least two kinds of media, one of them in another location. Copies with providers in different countries help; ZeroBunker remains an additional copy, not the only one.",
    ],
    doTitle: "What the project does, concretely",
    do: [
      "Approves every provider before it is listed, once its storage and payment method pass the automatic checks.",
      "Requires every provider to confirm monthly that all tapes are available; a provider that does not confirm in time drops off the list until it does.",
      "Publishes every provider’s history, including data-loss incidents with a public report, which the provider cannot edit or delete.",
      "Holds nobody’s money and takes no fee: every payment goes straight to the provider.",
    ],
    termsLink: "Read the terms and conditions",
  },

  become: {
    title: "Become a provider",
    intro:
      "Have LTO equipment and want to keep archives for others? On ZeroBunker you set your own prices, receive payments straight into your own account and pay the platform no fee.",
    needTitle: "What you need",
    needs: [
      "The ability to write and read LTO cartridges, and a place to keep them offline.",
      "S3-compatible storage for temporarily uploaded data — for example Hetzner Object Storage, or any other S3-compatible service.",
      "At least one payment method: a Stripe account (for cards) and/or a Bitcoin wallet (an extended public key or an address).",
      "Willingness to confirm monthly that all tapes are available, and to declare openly any copy that is lost.",
    ],
    howTitle: "How to apply",
    steps: [
      "Download the app and create a provider account.",
      "Fill in your public profile: name, country, languages, contact and your prices.",
      "Connect your storage and payment method; the app checks them automatically.",
      "Submit your application; the platform reviews it and approves you or tells you what is missing.",
    ],
    note: "Storage access keys, the Stripe key and the Bitcoin key are stored encrypted and shown to nobody, platform administrators included.",
    cta: "Download the app",
  },

  openSource: {
    title: "Open source",
    text: "The code of the server and of the desktop app is open: you can check for yourself how data is encrypted, what reaches the platform and what reaches providers.",
    server: "Server code",
    desktop: "Desktop app code",
    license: (l: string) => `Licence: ${l}`,
  },

  downloads: {
    title: "Download the app",
    intro: "One desktop app, for customers and providers: encryption, upload, sealing and restore.",
    desktopTitle: "Desktop",
    storesTitle: "App stores",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon and Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Download",
    open: "Open",
    soon: "Coming soon",
    note: "Installers are published on GitHub Releases, in the app’s repository. They are currently not code-signed, so your operating system will show a warning when you install.",
  },

  faq: {
    title: "Questions",
    termsLink: "terms and conditions",
    items: (p: P) => [
      {
        q: "Who holds my money?",
        a: "Nobody but the provider you pay. Every payment goes straight to the provider: by card, through its own Stripe account, or in Bitcoin, to its own wallet. The platform does not receive, hold or move money and takes no fee. Refunds, where due, are made by the provider.",
      },
      {
        q: "Can providers read my data?",
        a: "No. They only receive data encrypted on your computer. Through the platform, a provider sees the identifiers of the vault and of its copy, and the sizes and checksums of the encrypted data — not your name, your e-mail or the vault name. If you pay by card, the provider sees in its own Stripe account what you enter at checkout.",
      },
      {
        q: "What if a provider loses a tape or disappears?",
        a: "A provider that loses a copy must declare it at the monthly verification: the copy is marked lost, you get an e-mail, and the incident appears in the provider’s public history. A provider that does not confirm in time drops off the list and receives no new vaults. Copies with your other chosen providers are not affected — which is why choosing two or three, in different countries, is worth it.",
      },
      {
        q: "How are providers vetted?",
        a: "Before approval, the app automatically checks that the provider’s storage works and that its payment method is valid, and a platform administrator approves or rejects the application. Once approved, the provider must confirm monthly that all tapes are available; that confirmation is the provider’s own declaration — the platform does not physically inspect tapes. The history — verifications done and incidents — is public and cannot be deleted by the provider.",
        terms: true,
      },
      {
        q: "How does paying in Bitcoin work?",
        a: [
          p.bitcoinEnabled === false ? "Bitcoin payment is not enabled on the platform right now; you can pay by card the providers that accept cards." : null,
          p.quoteMinutes
            ? `If the provider accepts Bitcoin, the app shows you one of the provider’s addresses and the exact amount, valid for ${p.quoteMinutes} minutes.`
            : "If the provider accepts Bitcoin, the app shows you one of the provider’s addresses and the exact amount, valid for a limited time.",
          p.confirmations ? `The payment is confirmed after ${p.confirmations} network confirmations.` : null,
          "A smaller amount, or a payment arriving after expiry, is not confirmed automatically: the provider reviews it. Bitcoin transactions are public by nature.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Why LTO tape?",
        a: "Magnetic tape is made for archiving: cartridges sit on a shelf, disconnected from any network, and suit data you write once and read rarely. That is why you do not pay monthly for it.",
      },
      {
        q: "Can I add files after sealing?",
        a: "No. A sealed vault never changes. For new data you create a new vault.",
      },
      {
        q: "What if I do not finish uploading in time?",
        a: "You can extend the temporary space from the app, with one payment to each provider. If it expires, the app shows you until when you can still extend it; after that, the unsealed data is deleted.",
      },
      {
        q: "How long does a restore take?",
        a: "Each provider offers one or more target times (for example 24 hours, 7 or 30 days) at different prices. The app shows the target and the price before you pay, and prepared data can be downloaded for a number of days set by the provider.",
      },
      {
        q: "Can you recover my data if I lose the vault passphrase?",
        a: "No. Neither the platform nor the providers have the vault passphrase or your key, and without them the data cannot be decrypted. The same applies if you lose the archive code.",
      },
      {
        q: "Can I give a vault to someone else?",
        a: "Yes. A sealed vault can be transferred from the app to another ZeroBunker account; you hand over the key and the code yourself.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Contact",
    legal: "Legal",
    terms: "Terms and conditions",
    privacy: "Privacy policy",
    operator: "Platform operator",
    openSource: "Source code",
    repoServer: "Server",
    repoDesktop: "Desktop app",
    repoWebsite: "This website",
    license: (l: string) => `${l} licence`,
  },

  termsPage: {
    title: "Terms and conditions — ZeroBunker",
    description: "ZeroBunker terms and conditions: the platform, independent providers and customers, payments, archiving and restore.",
    back: "Back to the home page",
  },

  privacyPage: {
    title: "Privacy policy — ZeroBunker",
    description:
      "What data ZeroBunker and the providers you choose process, why and for how long — and what nobody can see: your files are encrypted on your own device.",
  },

  legalLinks: { terms: "Terms and conditions", privacy: "Privacy policy" },
};

export const content: Record<Lang, Content> = { ro, en };

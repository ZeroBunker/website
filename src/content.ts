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
  /** Lowest rates across the live list; null when the list is unavailable or empty. */
  from: { archive: string; staging: string; restore: string } | null;
  providerCount: number;
  countryCount: number;
  maxProviders: number;
  min: string;
  zero: string;
  bitcoinEnabled: boolean;
  quoteMinutes: number;
  confirmations: number;
}

const ro = {
  meta: {
    title: "ZeroBunker — arhivare rece pe bandă LTO, la furnizori independenți",
    description:
      "Arhivare rece, criptată pe dispozitivul tău, cu copii la furnizori independenți din țări diferite. Bandă LTO offline, fără abonament lunar, plătești direct furnizorilor.",
    ogLocale: "ro_RO",
  },
  skip: "Sari la conținut",
  nav: {
    label: "Secțiuni",
    menu: "Meniu",
    how: "Cum funcționează",
    providers: "Furnizori și prețuri",
    become: "Devino furnizor",
    downloads: "Descărcare",
    faq: "Întrebări",
  },
  theme: { label: "Temă", system: "Ca sistemul", light: "Luminoasă", dark: "Întunecată" },
  langSwitch: { label: "Limba", ro: "Română", en: "English" },
  ids: {
    how: "cum-functioneaza",
    zk: "zero-knowledge",
    providers: "furnizori",
    transparency: "transparenta",
    become: "devino-furnizor",
    openSource: "open-source",
    downloads: "descarcare",
    faq: "intrebari",
  },

  hero: {
    eyebrow: "Zero Knowledge Cold Storage",
    title: "Arhivare rece, criptată local, pentru date pe care vrei să le păstrezi ani de zile.",
    lead: (p: P) =>
      `Copii la furnizori independenți, în țări diferite — tu alegi. Fiecare dintre cei până la ${p.maxProviders} furnizori aleși păstrează o copie completă pe bandă LTO offline.`,
    lead2: "Fără abonament lunar: plătești arhivarea o singură dată, direct fiecărui furnizor, și recuperarea doar când ai nevoie.",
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
          ? `Prețuri stabilite de fiecare furnizor; cele mai mici din lista actuală. Plus spațiul temporar cât încarci, de la ${p.from.staging}${NB}/${NB}TB${NB}/${NB}zi.`
          : "Fiecare furnizor își stabilește prețurile. Lista actuală, cu prețuri, e afișată în aplicație.",
      noFee: "Platforma nu ia comision.",
    },
  },

  benefitsTitle: "De ce ZeroBunker",
  facts: (p: P) => [
    {
      title: "Furnizori independenți, țări diferite",
      text: `Alegi între 1 și ${p.maxProviders} furnizori. Fiecare păstrează o copie completă, în țara lui, pe casetele lui.`,
    },
    { title: "Criptat pe dispozitivul tău", text: "Aplicația criptează fișierele cu age înainte să plece de pe calculatorul tău. Nici furnizorii, nici platforma nu le pot citi." },
    { title: "Bandă LTO, offline", text: "Fiecare copie e scrisă pe casete LTO păstrate deconectate de orice rețea." },
    { title: "Fără cost recurent, fără comision", text: "Plătești o dată, la creare, direct fiecărui furnizor. Fără taxă lunară; platforma nu ia nimic din plată." },
    { title: "Istoric public", text: "Fiecare furnizor are un istoric public: de când arhivează, cât a sigilat, verificările lunare și incidentele, cu raport." },
    { title: "Software deschis", text: "Serverul și aplicația desktop sunt open source. Poți vedea exact ce face fiecare." },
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
        title: "Alegi furnizorii",
        text: `Din lista publică alegi între 1 și ${p.maxProviders} furnizori: vezi țara, prețurile, metodele de plată și istoricul fiecăruia. Fiecare va păstra o copie completă.`,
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
    empty: "Momentan nu există furnizori aprobați în listă.",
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
      `Prețuri în euro. Orice plată are un minim de ${p.min}. 1 TB = 1000 GB.`,
    ],
    sameAsApp: "Aceleași prețuri ca în aplicație, care îți arată suma exactă pentru fiecare furnizor înainte să plătești.",
  },

  calc: {
    title: "Calculator",
    intro: (p: P) => `Alege mărimea, zilele de încărcare și între 1 și ${p.maxProviders} furnizori.`,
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
      "Nu promitem „pentru totdeauna” — nimeni nu poate face asta onest. Promitem proces transparent, criptare zero-knowledge și toate măsurile rezonabile pentru ca arhiva ta să poată fi recuperată cât timp serviciul există.",
      "Pentru date de neînlocuit, recomandăm mereu regula 3-2-1: trei copii, pe cel puțin două tipuri de suport, dintre care una în altă locație. Copiile la furnizori din țări diferite ajută; ZeroBunker rămâne o copie suplimentară, nu singura.",
    ],
    doTitle: "Ce face platforma concret",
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
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Descarcă",
    open: "Deschide",
    soon: "În curând",
    note: "Linkurile apar aici pe măsură ce aplicațiile sunt publicate.",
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
        a: p.bitcoinEnabled
          ? `Dacă furnizorul acceptă Bitcoin, aplicația îți arată o adresă a furnizorului și suma exactă, valabilă ${p.quoteMinutes} de minute. Plata e confirmată după ${p.confirmations} confirmări în rețea. O sumă mai mică sau o plată sosită după expirare nu se confirmă automat: o analizează furnizorul. Tranzacțiile Bitcoin sunt publice prin natura lor.`
          : "Dacă furnizorul acceptă Bitcoin, aplicația îți arată o adresă a furnizorului și suma exactă, valabilă un timp limitat. O sumă mai mică sau o plată sosită după expirare nu se confirmă automat: o analizează furnizorul. Tranzacțiile Bitcoin sunt publice prin natura lor.",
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
        a: "Poți prelungi spațiul temporar din aplicație, cu câte o plată către fiecare furnizor. Dacă expiră, mai ai 48 de ore să-l prelungești; după aceea, datele nesigilate se șterg.",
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
    openSource: "Open source",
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
    title: "ZeroBunker — cold storage on LTO tape, with independent providers",
    description:
      "Cold storage encrypted on your own device, with copies at independent providers in different countries. Offline LTO tape, no monthly subscription, you pay the providers directly.",
    ogLocale: "en_GB",
  },
  skip: "Skip to content",
  nav: {
    label: "Sections",
    menu: "Menu",
    how: "How it works",
    providers: "Providers & pricing",
    become: "Become a provider",
    downloads: "Download",
    faq: "FAQ",
  },
  theme: { label: "Theme", system: "Match system", light: "Light", dark: "Dark" },
  langSwitch: { label: "Language", ro: "Română", en: "English" },
  ids: {
    how: "how-it-works",
    zk: "zero-knowledge",
    providers: "providers",
    transparency: "transparency",
    become: "become-a-provider",
    openSource: "open-source",
    downloads: "download",
    faq: "faq",
  },

  hero: {
    eyebrow: "Zero Knowledge Cold Storage",
    title: "Cold storage, encrypted on your own device, for data you want to keep for years.",
    lead: (p: P) =>
      `Copies with independent providers in different countries — you choose. Each of the up to ${p.maxProviders} providers you pick keeps a full copy on offline LTO tape.`,
    lead2: "No monthly subscription: you pay for archiving once, directly to each provider, and for a restore only when you need one.",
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
          ? `Prices set by each provider; the lowest in the current list. Plus temporary space while you upload, from ${p.from.staging}${NB}/${NB}TB${NB}/${NB}day.`
          : "Each provider sets its own prices. The current list, with prices, is shown in the app.",
      noFee: "The platform takes no fee.",
    },
  },

  benefitsTitle: "Why ZeroBunker",
  facts: (p: P) => [
    {
      title: "Independent providers, different countries",
      text: `Choose 1 to ${p.maxProviders} providers. Each keeps a full copy, in its own country, on its own cartridges.`,
    },
    { title: "Encrypted on your device", text: "The app encrypts your files with age before they leave your computer. Neither providers nor the platform can read them." },
    { title: "LTO tape, offline", text: "Every copy is written to LTO cartridges kept disconnected from any network." },
    { title: "No recurring cost, no fee", text: "You pay once, at creation, directly to each provider. No monthly fee; the platform takes nothing from the payment." },
    { title: "Public history", text: "Every provider has a public history: since when it archives, how much it sealed, monthly verifications and incidents, with a report." },
    { title: "Open source", text: "The server and the desktop app are open source. You can see exactly what each one does." },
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
        title: "Choose the providers",
        text: `From the public list, pick 1 to ${p.maxProviders} providers: you see each one’s country, prices, payment methods and history. Each will keep a full copy.`,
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
    empty: "There are no approved providers in the list at the moment.",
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
      `Prices in euro. Every payment has a minimum of ${p.min}. 1 TB = 1000 GB.`,
    ],
    sameAsApp: "The same prices as in the app, which shows you the exact amount for each provider before you pay.",
  },

  calc: {
    title: "Calculator",
    intro: (p: P) => `Pick the size, the upload days and 1 to ${p.maxProviders} providers.`,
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
      "We do not promise “forever” — nobody can honestly promise that. We promise a transparent process, zero-knowledge encryption and every reasonable measure so that your archive can be recovered for as long as the service exists.",
      "For irreplaceable data we always recommend the 3-2-1 rule: three copies, on at least two kinds of media, one of them in another location. Copies with providers in different countries help; ZeroBunker remains an additional copy, not the only one.",
    ],
    doTitle: "What the platform does, concretely",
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
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Download",
    open: "Open",
    soon: "Coming soon",
    note: "Links appear here as the apps are published.",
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
        a: p.bitcoinEnabled
          ? `If the provider accepts Bitcoin, the app shows you one of the provider’s addresses and the exact amount, valid for ${p.quoteMinutes} minutes. The payment is confirmed after ${p.confirmations} network confirmations. A smaller amount, or a payment arriving after expiry, is not confirmed automatically: the provider reviews it. Bitcoin transactions are public by nature.`
          : "If the provider accepts Bitcoin, the app shows you one of the provider’s addresses and the exact amount, valid for a limited time. A smaller amount, or a payment arriving after expiry, is not confirmed automatically: the provider reviews it. Bitcoin transactions are public by nature.",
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
        a: "You can extend the temporary space from the app, with one payment to each provider. If it expires, you still have 48 hours to extend it; after that, the unsealed data is deleted.",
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
    openSource: "Open source",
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

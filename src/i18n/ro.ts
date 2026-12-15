/*
 * Romanian copy (default language). This file defines the shape every other language follows
 * (`Content`); each language is one file in src/i18n/ and one entry in src/i18n/index.ts.
 * Prices and provider facts are never written here: they arrive in `P`, computed from the live
 * provider list (src/lib/market.ts). Tone: benefits first; limits stated once, calmly, in the
 * Transparency section and in the Terms. No invented guarantees, durability figures, SLAs,
 * certifications, testimonials or company facts — and no promises the other way ("forever", "100%").
 * Describe only what server/docs/ARCHITECTURE.md actually enforces (e.g. provider vetting).
 */
import type { RestoreTier } from "../lib/market";
import { NB, plural, type P } from "./shared";

/** "între 1 și 3" when the limit is known, otherwise a phrase without a number. */
const range = (p: P) => (p.maxProviders ? `între 1 și ${p.maxProviders}` : "unul sau mai mulți");

export const ro = {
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
  langSwitch: { label: "Limba", menu: "Alege limba" },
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
      `Alegi ${range(p)} companii și fiecare păstrează o copie completă. Nu există o firmă centrală care să țină toate arhivele sau banii: fiecare copie și fiecare plată merg direct la compania aleasă. Fără abonament lunar.`,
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
          `Alegi ${range(p)} companii, de preferat în țări diferite.`,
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
      text: `Alegi ${range(p)} companii; fiecare păstrează o copie completă, în țara ei, pe casetele ei. Dacă una iese din joc, copiile de la celelalte nu sunt afectate.`,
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
        text: `Din directorul public alegi ${range(p)} furnizori — companii independente: vezi țara, prețurile, metodele de plată și istoricul fiecăruia. Fiecare va păstra o copie completă.`,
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
    live: {
      /** Discreet indicator near the list; `time` is formatted for the page locale. */
      updated: (time: string) => `Actualizat la ${time}`,
      stale: (time: string) => `Nu am putut reîmprospăta lista; afișăm datele de la ${time}.`,
      label: "Date în timp real din director",
    },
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
    intro: (p: P) => `Alege mărimea, zilele de încărcare și ${range(p)} furnizori.`,
    size: "Cât spațiu?",
    sizeCustom: "Altă mărime, în GB",
    days: "Câte zile de încărcare?",
    daysCustom: "Alt număr de zile",
    daysUnit: (n: number) => (n === 1 ? "1 zi" : `${n} zile`),
    providers: "Furnizori",
    providerN: (n: number) => `Furnizorul ${n}`,
    add: "Adaugă un furnizor",
    remove: "Elimină",
    dropped: (names: string) => `${names} nu mai apare în director și a fost scos din calcul.`,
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
    /** Shown only in languages without their own legal pages (they link to the English ones). */
    legalNote: "",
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

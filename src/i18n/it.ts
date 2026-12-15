/* Italian copy. Same shape as src/i18n/ro.ts. */
import { NB, plural, type P } from "./shared";
import type { Content } from "./ro";

/** "da 1 a 3" when the limit is known, otherwise a phrase without a number. Always followed by a feminine plural noun ("aziende"). */
const range = (p: P) => (p.maxProviders ? `da 1 a ${p.maxProviders}` : "una o più");

export const it: Content = {
  meta: {
    title: "ZeroBunker — un progetto aperto per l’archiviazione a freddo su LTO, con aziende indipendenti",
    description:
      "ZeroBunker non è un’azienda di archiviazione: è un progetto open source con un elenco di aziende indipendenti. Cifri i dati sul tuo dispositivo, scegli le aziende e ognuna conserva una copia su nastro LTO offline.",
    ogLocale: "it_IT",
  },
  skip: "Vai al contenuto",
  nav: {
    label: "Sezioni",
    menu: "Menu",
    how: "Come funziona",
    roles: "Chi fa cosa",
    providers: "Fornitori e prezzi",
    become: "Diventa fornitore",
    downloads: "Scarica",
    faq: "FAQ",
  },
  theme: { label: "Tema", system: "Come il sistema", light: "Chiaro", dark: "Scuro" },
  langSwitch: { label: "Lingua", menu: "Scegli la lingua" },
  ids: {
    how: "come-funziona",
    roles: "chi-fa-cosa",
    zk: "zero-knowledge",
    providers: "fornitori",
    transparency: "trasparenza",
    become: "diventa-fornitore",
    openSource: "open-source",
    downloads: "scarica",
    faq: "faq",
  },

  hero: {
    eyebrow: "Un progetto aperto e distribuito · Zero Knowledge Cold Storage",
    title: "Archiviazione a freddo su nastro LTO, con aziende indipendenti scelte da te.",
    lead:
      "ZeroBunker non è un’azienda di archiviazione. È un progetto aperto: software open source e un elenco in cui aziende indipendenti — ognuna con le proprie apparecchiature, il proprio paese, i propri prezzi e i propri conti di pagamento — conservano copie dei tuoi archivi, cifrati sul tuo dispositivo.",
    lead2: (p: P) =>
      `Scegli ${range(p)} aziende e ognuna conserva una copia completa. Non esiste un’azienda centrale che detenga tutti gli archivi o il denaro: ogni copia e ogni pagamento vanno direttamente all’azienda che hai scelto. Nessun abbonamento mensile.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Ora nell’elenco: ${p.providerCount} ${plural(p.providerCount, "azienda approvata", "aziende approvate")} in ${p.countryCount} ${plural(p.countryCount, "paese", "paesi")}.`
        : p.listState === "empty"
          ? "L’elenco non contiene ancora aziende approvate; si aprirà man mano che verranno approvate."
          : null,
    statusLink: "Vedi l’elenco",
    ctaDownload: "Scarica l’app",
    ctaProviders: "Vedi fornitori e prezzi",
    card: {
      title: "Come paghi",
      inLabel: "All’ingresso",
      inNote: "spazio temporaneo + archiviazione, una sola volta",
      storeLabel: "Mentre resta su nastro",
      storeNote: "nessun canone mensile o annuale",
      outLabel: "All’uscita",
      outNote: "ripristino, solo quando ti serve",
      perTb: `/${NB}TB`,
      perMonth: "/ mese",
      from: "da",
      fromArchive: "archiviazione",
      fromRestore: "ripristino",
      foot: (p: P) =>
        p.from
          ? `Prezzi fissati da ciascuna azienda; i più bassi nell’elenco attuale. In più lo spazio temporaneo durante il caricamento, da ${p.from.staging}${NB}/${NB}TB${NB}/${NB}giorno.`
          : p.listState === "empty"
            ? "Ogni azienda fissa i propri prezzi; nessuna azienda è ancora presente nell’elenco."
            : "Ogni azienda fissa i propri prezzi. L’elenco attuale, con i prezzi, è visibile nell’app.",
      noFee: "Il progetto non trattiene alcuna commissione.",
    },
  },

  roles: {
    title: "Chi fa cosa",
    intro: "ZeroBunker coinvolge tre parti. Nessuna di esse detiene da sola gli archivi e il denaro di tutti.",
    cards: (p: P) => [
      {
        title: "Il progetto ZeroBunker",
        sub: "il software e l’elenco",
        does: [
          p.license
            ? `Pubblica il software open source, con licenza ${p.license}: il server e l’app desktop.`
            : "Pubblica il software open source: il server e l’app desktop.",
          "Gestisce l’elenco pubblico delle aziende e approva ciascuna azienda prima che vi compaia.",
          "Applica la regola della verifica mensile e pubblica lo storico di ogni azienda, incidenti compresi.",
          "Ospita il tuo account e le informazioni sulle tue casseforti, senza poterne leggere il contenuto.",
        ],
        not: "Non custodisce nastri, non riceve pagamenti e non trattiene commissioni.",
      },
      {
        title: "Le aziende partecipanti",
        sub: "i fornitori di archiviazione",
        does: [
          "Imprese indipendenti, ognuna con le proprie apparecchiature LTO, il proprio paese, il proprio storage, i propri prezzi e i propri conti di pagamento (carte tramite Stripe e/o Bitcoin).",
          "Ognuna conserva una copia completa delle casseforti che la scelgono: riceve i dati cifrati, li scrive su nastro e li conserva offline.",
          "Riceve i pagamenti direttamente ed esegue i ripristini.",
          "Conferma ogni mese che tutti i nastri sono disponibili; in caso contrario esce dall’elenco.",
        ],
        not: "Non può leggere i dati e, tramite la piattaforma, non riceve il tuo nome né il nome della cassaforte.",
      },
      {
        title: "Tu, il cliente",
        sub: "la chiave resta a te",
        does: [
          "Cifri i dati sul tuo computer, nell’app.",
          `Scegli ${range(p)} aziende, idealmente in paesi diversi.`,
          "Paghi direttamente ogni azienda, una sola volta alla creazione; un ripristino lo paghi solo all’azienda da cui ripristini.",
          "Conservi la passphrase della cassaforte e il codice d’archivio.",
        ],
        not: "Senza la tua passphrase e il codice, nessuno può aprire i dati.",
      },
    ],
    join: "Hai un’azienda con apparecchiature LTO? Diventa fornitore",
  },

  benefitsTitle: "Perché un progetto distribuito",
  facts: (p: P) => [
    {
      title: "Nessuna singola azienda nel mezzo",
      text: `Scegli ${range(p)} aziende; ognuna conserva una copia completa, nel proprio paese, sulle proprie cartucce. Se una esce, le copie presso le altre non ne risentono.`,
    },
    { title: "Cifrato sul tuo dispositivo", text: "L’app cifra i tuoi file con age prima che lascino il tuo computer. Né le aziende né il progetto possono leggerli." },
    { title: "Nastro LTO, offline", text: "Ogni copia viene scritta su cartucce LTO tenute scollegate da qualsiasi rete." },
    { title: "Nessun costo ricorrente, nessuna commissione", text: "Paghi una sola volta, alla creazione, direttamente a ogni azienda. Nessun canone mensile; il progetto non trattiene nulla dal pagamento." },
    { title: "Storico pubblico", text: "Ogni azienda ha uno storico pubblico: da quando archivia, quanto ha sigillato, verifiche mensili e incidenti, con relativo resoconto." },
    {
      title: "Open source",
      text: p.license
        ? `Il server e l’app desktop sono open source (${p.license}). Puoi verificare esattamente cosa fa ciascuno dei due.`
        : "Il server e l’app desktop sono open source. Puoi verificare esattamente cosa fa ciascuno dei due.",
    },
  ],

  how: {
    title: "Come funziona",
    intro: "Tutto avviene nell’app desktop, la stessa per clienti e fornitori.",
    steps: (p: P) => [
      {
        title: "Scegli lo spazio e la chiave",
        text: "Scegli quanto spazio temporaneo ti serve e quanti giorni vuoi per il caricamento, poi la chiave della cassaforte: una passphrase o una tua chiave age. La passphrase non lascia mai il tuo computer.",
      },
      {
        title: "Scegli le aziende",
        text: `Dall’elenco pubblico, scegli ${range(p)} aziende fornitrici indipendenti: di ognuna vedi paese, prezzi, metodi di pagamento e storico. Ognuna conserverà una copia completa.`,
      },
      {
        title: "Paga ogni fornitore",
        text: "Un pagamento per ogni fornitore scelto, direttamente sul suo conto, con carta o in Bitcoin: spazio temporaneo e archiviazione, calcolati sulla dimensione scelta. La cassaforte si apre quando sono stati pagati tutti.",
      },
      {
        title: "L’app cifra e carica",
        text: "Ogni file viene cifrato una sola volta, sul tuo computer, e lo stesso contenuto cifrato viene caricato nello spazio temporaneo di ciascun fornitore.",
      },
      {
        title: "Sigilla e ricevi il codice",
        text: "La sigillatura è gratuita. Ricevi un codice d’archivio come ZB-XXXX-XXXX-XXXX-XXXX e ogni fornitore scrive la propria copia su nastro LTO, conservato offline.",
      },
      {
        title: "Ripristina quando ti serve",
        text: "Inserisci il codice, scegli il fornitore da cui ripristinare e paga la sua tariffa di ripristino. Scarichi i dati nell’app, che li decifra sul tuo computer.",
      },
    ],
  },

  zk: {
    title: "Solo tu hai la chiave",
    intro:
      "Zero-knowledge significa che il tuo archivio viene conservato senza che nessun altro possa leggerlo. La cifratura avviene sul tuo computer, e la chiave e il codice d’archivio restano a te.",
    cols: [
      {
        title: "Cosa vede la piattaforma",
        items: ["Il tuo indirizzo e-mail e il nome dell’account", "Nome, dimensione e stato della cassaforte", "I fornitori che hai scelto e i pagamenti (importi, stato)"],
      },
      {
        title: "Cosa vede un fornitore",
        items: [
          "Gli identificativi della cassaforte e della sua copia",
          "Dimensioni e checksum dei dati cifrati",
          "I pagamenti per la sua copia — non il tuo nome, la tua e-mail o il nome della cassaforte",
        ],
      },
      {
        title: "Cosa non vede nessuno tranne te",
        items: ["Il contenuto dei tuoi file", "I nomi dei file e la struttura delle cartelle", "La passphrase della cassaforte o la chiave segreta age", "Il codice d’archivio, dopo che hai confermato di averlo salvato"],
      },
    ],
    keyTitle: "La chiave è affidata a te",
    key:
      "Poiché nessun altro ha la chiave, nessuno può ricrearla: senza la passphrase della cassaforte (o il file della chiave age) e il codice d’archivio, i dati non possono essere aperti. Conservali in un luogo sicuro, separati l’uno dall’altro. La password del tuo account può essere reimpostata in qualsiasi momento.",
  },

  market: {
    title: "Fornitori e prezzi",
    intro:
      "Ogni fornitore fissa i propri prezzi. Paghi una sola volta, alla creazione, a ciascun fornitore scelto: lo spazio temporaneo per il periodo di caricamento e l’archiviazione, entrambi sulla dimensione scelta. Il ripristino lo paghi solo al fornitore da cui ripristini. Nient’altro nel frattempo: nessun costo di conservazione e nessuna commissione della piattaforma.",
    summary: (n: number, c: number) => `${n} ${n === 1 ? "fornitore approvato" : "fornitori approvati"} in ${c} ${c === 1 ? "paese" : "paesi"}`,
    fromArchive: "Archiviazione",
    fromStaging: "Spazio temporaneo",
    fromRestore: "Ripristino",
    from: "da",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}giorno`,
    unavailableTitle: "L’elenco aggiornato dei fornitori è nell’app",
    unavailable:
      "Al momento non siamo riusciti a caricare l’elenco pubblico dei fornitori. Ogni fornitore fissa i propri prezzi; l’app mostra l’elenco aggiornato con prezzi, paese, metodi di pagamento e storico di ciascun fornitore.",
    emptyTitle: "Ancora nessun fornitore in elenco",
    empty: "L’elenco si aprirà man mano che le aziende verranno approvate. I loro prezzi, paesi e storico compariranno qui, direttamente dall’elenco.",
    emptyCta: "Hai un’azienda con apparecchiature LTO? Diventa fornitore",
    live: {
      updated: (time: string) => `Aggiornato alle ${time}`,
      stale: (time: string) => `Impossibile aggiornare l’elenco; vengono mostrati i dati delle ${time}.`,
      label: "Dati in tempo reale dall’elenco",
    },
    sortLabel: "Ordina per",
    sort: { price: "prezzo", name: "nome", country: "paese" },
    cols: {
      provider: "Fornitore",
      country: "Paese",
      archive: "Archiviazione",
      staging: "Spazio temporaneo",
      restore: "Ripristino",
      methods: "Pagamento",
      history: "Storico",
    },
    method: { card: "Carta", bitcoin: "Bitcoin" },
    tier: { h24: "24 h", d7: "7 giorni", d30: "30 giorni" },
    tierLong: { h24: "entro 24 ore", d7: "entro 7 giorni", d30: "entro 30 giorni" },
    since: (d: string) => `dal ${d}`,
    newProvider: "ancora nessuna cassaforte",
    sealed: (s: string) => `${s} sigillati`,
    verifications: (done: number, exp: number) => `verifiche mensili: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "nessun incidente" : n === 1 ? "1 incidente" : `${n} incidenti`),
    details: "Dettagli",
    languages: "Lingue",
    contact: "Contatti",
    downloadDays: (d: number) => `I dati ripristinati possono essere scaricati per ${d} giorni.`,
    incidentsTitle: "Incidenti pubblicati",
    copiesAffected: (n: number) => (n === 1 ? "1 copia interessata" : `${n} copie interessate`),
    adminNote: "Nota della piattaforma",
    showAll: (n: number) => `Mostra tutti i fornitori (${n})`,
    showLess: "Mostra meno",
    rules: (p: P) => [
      "Ogni fornitore scelto conserva una copia completa; a ciascuno paghi spazio temporaneo e archiviazione, ai suoi prezzi.",
      "L’archiviazione è calcolata sullo spazio scelto, non su quanto carichi effettivamente. Lo spazio non utilizzato non viene rimborsato.",
      "La sigillatura è gratuita. Se ti servono più giorni di caricamento, estendi lo spazio temporaneo, con un pagamento a ciascun fornitore.",
      "Un ripristino è calcolato su quanto hai sigillato e si paga al fornitore da cui ripristini.",
      p.min ? `Prezzi in euro. Ogni pagamento prevede un minimo di ${p.min}. 1 TB = 1000 GB.` : "Prezzi in euro. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Gli stessi prezzi dell’app, che ti mostra l’importo esatto per ciascun fornitore prima che tu paghi.",
  },

  calc: {
    title: "Calcolatore",
    intro: (p: P) => `Scegli la dimensione, i giorni di caricamento e ${range(p)} aziende fornitrici.`,
    size: "Quanto spazio?",
    sizeCustom: "Altra dimensione, in GB",
    days: "Quanti giorni di caricamento?",
    daysCustom: "Altro numero di giorni",
    daysUnit: (n: number) => (n === 1 ? "1 giorno" : `${n} giorni`),
    providers: "Fornitori",
    providerN: (n: number) => `Fornitore ${n}`,
    add: "Aggiungi un fornitore",
    remove: "Rimuovi",
    dropped: (names: string) => `${names} non è più nell’elenco ed è stato rimosso dal calcolo.`,
    nowTitle: "Alla creazione, un pagamento a ciascun fornitore",
    stagingLine: (size: string, days: string) => `Spazio temporaneo, ${size} × ${days}`,
    archiveLine: (size: string) => `Archiviazione, ${size}`,
    payTo: (name: string) => `Pagamento a ${name}`,
    total: "Totale alla creazione",
    minApplied: (min: string) => `include il minimo di ${min} per pagamento`,
    storeTitle: "Mentre resta su nastro",
    storeLine: "Conservazione, per qualsiasi durata",
    laterTitle: "In seguito, solo se ripristini — da un fornitore a tua scelta",
    restoreLine: (name: string) => `Ripristino da ${name}`,
    laterNote: "I ripristini sono calcolati su quanto hai effettivamente sigillato. Qui ipotizziamo che tu abbia riempito tutto lo spazio.",
    gb: "GB",
  },

  transparency: {
    title: "Trasparenza",
    paras: [
      "ZeroBunker non promette “per sempre” — nessuno può prometterlo onestamente. Il progetto promette un processo trasparente e una cifratura zero-knowledge, e le aziende partecipanti adottano ogni misura ragionevole affinché il tuo archivio possa essere recuperato finché il servizio esiste.",
      "Per i dati insostituibili raccomandiamo sempre la regola 3-2-1: tre copie, su almeno due tipi di supporto, di cui una in un altro luogo. Le copie presso fornitori in paesi diversi aiutano; ZeroBunker resta una copia aggiuntiva, non l’unica.",
    ],
    doTitle: "Cosa fa il progetto, in concreto",
    do: [
      "Approva ogni fornitore prima che compaia nell’elenco, dopo che il suo storage e il suo metodo di pagamento hanno superato i controlli automatici.",
      "Richiede a ogni fornitore di confermare ogni mese che tutti i nastri sono disponibili; un fornitore che non conferma in tempo esce dall’elenco finché non lo fa.",
      "Pubblica lo storico di ogni fornitore, compresi gli incidenti di perdita di dati con un resoconto pubblico, che il fornitore non può modificare né eliminare.",
      "Non custodisce il denaro di nessuno e non trattiene commissioni: ogni pagamento va direttamente al fornitore.",
    ],
    termsLink: "Leggi i termini e le condizioni",
  },

  become: {
    title: "Diventa fornitore",
    intro:
      "Hai apparecchiature LTO e vuoi conservare archivi per altri? Su ZeroBunker fissi i tuoi prezzi, ricevi i pagamenti direttamente sul tuo conto e non paghi alcuna commissione alla piattaforma.",
    needTitle: "Cosa ti serve",
    needs: [
      "La capacità di scrivere e leggere cartucce LTO e un luogo in cui conservarle offline.",
      "Uno storage compatibile S3 per i dati caricati temporaneamente — ad esempio Hetzner Object Storage o qualsiasi altro servizio compatibile S3.",
      "Almeno un metodo di pagamento: un account Stripe (per le carte) e/o un wallet Bitcoin (una chiave pubblica estesa o un indirizzo).",
      "L’impegno a confermare ogni mese che tutti i nastri sono disponibili e a dichiarare apertamente ogni copia persa.",
    ],
    howTitle: "Come candidarsi",
    steps: [
      "Scarica l’app e crea un account fornitore.",
      "Compila il tuo profilo pubblico: nome, paese, lingue, contatti e prezzi.",
      "Collega il tuo storage e il metodo di pagamento; l’app li verifica automaticamente.",
      "Invia la candidatura; la piattaforma la esamina e ti approva oppure ti indica cosa manca.",
    ],
    note: "Le chiavi di accesso allo storage, la chiave Stripe e la chiave Bitcoin sono conservate cifrate e non vengono mostrate a nessuno, amministratori della piattaforma compresi.",
    cta: "Scarica l’app",
  },

  openSource: {
    title: "Open source",
    text: "Il codice del server e dell’app desktop è aperto: puoi verificare di persona come vengono cifrati i dati, cosa arriva alla piattaforma e cosa arriva ai fornitori.",
    server: "Codice del server",
    desktop: "Codice dell’app desktop",
    license: (l: string) => `Licenza: ${l}`,
  },

  downloads: {
    title: "Scarica l’app",
    intro: "Un’unica app desktop, per clienti e fornitori: cifratura, caricamento, sigillatura e ripristino.",
    desktopTitle: "Desktop",
    storesTitle: "App store",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon e Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Scarica",
    open: "Apri",
    soon: "Prossimamente",
    note: "I pacchetti di installazione sono pubblicati su GitHub Releases, nel repository dell’app. Al momento non sono firmati digitalmente, quindi il sistema operativo mostrerà un avviso durante l’installazione.",
  },

  faq: {
    title: "Domande",
    termsLink: "termini e condizioni",
    items: (p: P) => [
      {
        q: "Chi detiene il mio denaro?",
        a: "Nessuno, tranne il fornitore che paghi. Ogni pagamento va direttamente al fornitore: con carta, tramite il suo account Stripe, oppure in Bitcoin, sul suo wallet. La piattaforma non riceve, non custodisce e non movimenta denaro e non trattiene commissioni. Gli eventuali rimborsi, quando dovuti, li effettua il fornitore.",
      },
      {
        q: "I fornitori possono leggere i miei dati?",
        a: "No. Ricevono solo dati cifrati sul tuo computer. Tramite la piattaforma, un fornitore vede gli identificativi della cassaforte e della sua copia, e le dimensioni e i checksum dei dati cifrati — non il tuo nome, la tua e-mail o il nome della cassaforte. Se paghi con carta, il fornitore vede nel proprio account Stripe ciò che inserisci al momento del pagamento.",
      },
      {
        q: "E se un fornitore perde un nastro o scompare?",
        a: "Un fornitore che perde una copia deve dichiararlo alla verifica mensile: la copia viene segnata come persa, ricevi un’e-mail e l’incidente compare nello storico pubblico del fornitore. Un fornitore che non conferma in tempo esce dall’elenco e non riceve nuove casseforti. Le copie presso gli altri fornitori che hai scelto non ne risentono — ed è per questo che conviene sceglierne due o tre, in paesi diversi.",
      },
      {
        q: "Come vengono verificati i fornitori?",
        a: "Prima dell’approvazione, l’app verifica automaticamente che lo storage del fornitore funzioni e che il suo metodo di pagamento sia valido, e un amministratore della piattaforma approva o respinge la candidatura. Una volta approvato, il fornitore deve confermare ogni mese che tutti i nastri sono disponibili; questa conferma è una dichiarazione del fornitore stesso — la piattaforma non ispeziona fisicamente i nastri. Lo storico — verifiche effettuate e incidenti — è pubblico e non può essere cancellato dal fornitore.",
        terms: true,
      },
      {
        q: "Come funziona il pagamento in Bitcoin?",
        a: [
          p.bitcoinEnabled === false ? "Al momento il pagamento in Bitcoin non è attivo sulla piattaforma; puoi pagare con carta i fornitori che accettano le carte." : null,
          p.quoteMinutes
            ? `Se il fornitore accetta Bitcoin, l’app ti mostra uno degli indirizzi del fornitore e l’importo esatto, valido per ${p.quoteMinutes} minuti.`
            : "Se il fornitore accetta Bitcoin, l’app ti mostra uno degli indirizzi del fornitore e l’importo esatto, valido per un tempo limitato.",
          p.confirmations ? `Il pagamento viene confermato dopo ${p.confirmations} conferme della rete.` : null,
          "Un importo inferiore, o un pagamento che arriva dopo la scadenza, non viene confermato automaticamente: lo esamina il fornitore. Le transazioni Bitcoin sono pubbliche per loro natura.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Perché il nastro LTO?",
        a: "Il nastro magnetico è fatto per l’archiviazione: le cartucce restano su uno scaffale, scollegate da qualsiasi rete, e sono adatte a dati che si scrivono una volta e si leggono di rado. Ecco perché non lo paghi ogni mese.",
      },
      {
        q: "Posso aggiungere file dopo la sigillatura?",
        a: "No. Una cassaforte sigillata non cambia più. Per nuovi dati crei una nuova cassaforte.",
      },
      {
        q: "E se non finisco il caricamento in tempo?",
        a: "Puoi estendere lo spazio temporaneo dall’app, con un pagamento a ciascun fornitore. Se scade, l’app ti mostra fino a quando puoi ancora estenderlo; dopo, i dati non sigillati vengono eliminati.",
      },
      {
        q: "Quanto tempo richiede un ripristino?",
        a: "Ogni fornitore offre uno o più tempi obiettivo (ad esempio 24 ore, 7 o 30 giorni) a prezzi diversi. L’app mostra il tempo obiettivo e il prezzo prima che tu paghi, e i dati preparati possono essere scaricati per un numero di giorni stabilito dal fornitore.",
      },
      {
        q: "Potete recuperare i miei dati se perdo la passphrase della cassaforte?",
        a: "No. Né la piattaforma né i fornitori hanno la passphrase della cassaforte o la tua chiave, e senza di esse i dati non possono essere decifrati. Lo stesso vale se perdi il codice d’archivio.",
      },
      {
        q: "Posso cedere una cassaforte a qualcun altro?",
        a: "Sì. Una cassaforte sigillata può essere trasferita dall’app a un altro account ZeroBunker; la chiave e il codice li consegni tu.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Contatti",
    legal: "Note legali",
    terms: "Termini e condizioni",
    privacy: "Informativa sulla privacy",
    operator: "Gestore della piattaforma",
    legalNote: "I testi legali (termini e condizioni, informativa sulla privacy) sono disponibili in rumeno e in inglese.",
    openSource: "Codice sorgente",
    repoServer: "Server",
    repoDesktop: "App desktop",
    repoWebsite: "Questo sito",
    license: (l: string) => `Licenza ${l}`,
  },

  termsPage: {
    title: "Termini e condizioni — ZeroBunker",
    description: "Termini e condizioni di ZeroBunker: la piattaforma, i fornitori indipendenti e i clienti, pagamenti, archiviazione e ripristino.",
    back: "Torna alla home page",
  },

  privacyPage: {
    title: "Informativa sulla privacy — ZeroBunker",
    description:
      "Quali dati trattano ZeroBunker e i fornitori che scegli, perché e per quanto tempo — e cosa nessuno può vedere: i tuoi file sono cifrati sul tuo dispositivo.",
  },

  legalLinks: { terms: "Termini e condizioni", privacy: "Informativa sulla privacy" },
};

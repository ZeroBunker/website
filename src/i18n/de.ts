/* German copy. Same shape as src/i18n/ro.ts. */
import { NB, plural, type P } from "./shared";
import type { Content } from "./ro";

/**
 * "1 bis 3" when the limit is known, otherwise a phrase without a number.
 * Without a number the article must agree with the noun that follows (accusative):
 * "ein oder mehrere Unternehmen" (neuter, default), "einen oder mehrere Anbieter" (masculine, masc = true).
 */
const range = (p: P, masc = false) =>
  p.maxProviders ? `1 bis ${p.maxProviders}` : masc ? "einen oder mehrere" : "ein oder mehrere";

export const de: Content = {
  meta: {
    title: "ZeroBunker — ein offenes Projekt für LTO-Cold-Storage mit unabhängigen Unternehmen",
    description:
      "ZeroBunker ist kein Speicherunternehmen, sondern ein Open-Source-Projekt mit einem Verzeichnis unabhängiger Unternehmen. Du verschlüsselst auf deinem Gerät, wählst die Unternehmen aus, und jedes bewahrt eine Kopie offline auf LTO-Band auf.",
    ogLocale: "de_DE",
  },
  skip: "Zum Inhalt springen",
  nav: {
    label: "Bereiche",
    menu: "Menü",
    how: "So funktioniert’s",
    roles: "Wer macht was",
    providers: "Anbieter & Preise",
    become: "Anbieter werden",
    downloads: "Download",
    faq: "FAQ",
  },
  theme: { label: "Design", system: "Wie im System", light: "Hell", dark: "Dunkel" },
  langSwitch: { label: "Sprache", menu: "Sprache wählen" },
  ids: {
    how: "so-funktionierts",
    roles: "wer-macht-was",
    zk: "zero-knowledge",
    providers: "anbieter",
    transparency: "transparenz",
    become: "anbieter-werden",
    openSource: "open-source",
    downloads: "download",
    faq: "faq",
  },

  hero: {
    eyebrow: "Ein offenes, verteiltes Projekt · Zero Knowledge Cold Storage",
    title: "Cold Storage auf LTO-Band – bei unabhängigen Unternehmen, die du auswählst.",
    lead:
      "ZeroBunker ist kein Speicherunternehmen. Es ist ein offenes Projekt: Open-Source-Software und ein Verzeichnis, in dem unabhängige Unternehmen – jedes in seinem eigenen Land, mit eigener Technik, eigenen Preisen und eigenen Zahlungskonten – Kopien deiner Archive aufbewahren, verschlüsselt auf deinem eigenen Gerät.",
    lead2: (p: P) =>
      `Du wählst ${range(p)} Unternehmen, und jedes bewahrt eine vollständige Kopie auf. Es gibt kein zentrales Unternehmen, das alle Archive oder das Geld verwahrt: Jede Kopie und jede Zahlung geht direkt an das Unternehmen, das du gewählt hast. Kein monatliches Abo.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Derzeit im Verzeichnis: ${p.providerCount} ${plural(p.providerCount, "freigegebenes Unternehmen", "freigegebene Unternehmen")} in ${p.countryCount} ${plural(p.countryCount, "Land", "Ländern")}.`
        : p.listState === "empty"
          ? "Im Verzeichnis gibt es noch keine freigegebenen Unternehmen; es öffnet sich, sobald Unternehmen freigegeben werden."
          : null,
    statusLink: "Zum Verzeichnis",
    ctaDownload: "App herunterladen",
    ctaProviders: "Anbieter und Preise ansehen",
    card: {
      title: "So zahlst du",
      inLabel: "Beim Einlagern",
      inNote: "Zwischenspeicher + Archivierung, einmalig",
      storeLabel: "Solange es auf Band liegt",
      storeNote: "keine monatliche oder jährliche Gebühr",
      outLabel: "Beim Abrufen",
      outNote: "Wiederherstellung, nur wenn du sie brauchst",
      perTb: `/${NB}TB`,
      perMonth: "/ Monat",
      from: "ab",
      fromArchive: "Archivierung",
      fromRestore: "Wiederherstellung",
      foot: (p: P) =>
        p.from
          ? `Preise legt jedes Unternehmen selbst fest; angezeigt werden die niedrigsten im aktuellen Verzeichnis. Dazu kommt der Zwischenspeicher während des Uploads, ab ${p.from.staging}${NB}/${NB}TB${NB}/${NB}Tag.`
          : p.listState === "empty"
            ? "Jedes Unternehmen legt seine Preise selbst fest; im Verzeichnis ist noch kein Unternehmen gelistet."
            : "Jedes Unternehmen legt seine Preise selbst fest. Das aktuelle Verzeichnis mit Preisen siehst du in der App.",
      noFee: "Das Projekt erhebt keine Gebühr.",
    },
  },

  roles: {
    title: "Wer macht was",
    intro: "Bei ZeroBunker gibt es drei Beteiligte. Keiner von ihnen verwahrt allein die Archive und das Geld aller.",
    cards: (p: P) => [
      {
        title: "Das Projekt ZeroBunker",
        sub: "die Software und das Verzeichnis",
        does: [
          p.license
            ? `Veröffentlicht die Open-Source-Software unter der Lizenz ${p.license}: den Server und die Desktop-App.`
            : "Veröffentlicht die Open-Source-Software: den Server und die Desktop-App.",
          "Betreibt das öffentliche Verzeichnis der Unternehmen und gibt jedes Unternehmen frei, bevor es dort erscheint.",
          "Setzt die Regel der monatlichen Überprüfung durch und veröffentlicht die Historie jedes Unternehmens, einschließlich der Vorfälle.",
          "Hostet dein Konto und die Einträge zu deinen Tresoren, ohne deren Inhalt lesen zu können.",
        ],
        not: "Verwahrt keine Bänder, nimmt keine Zahlungen entgegen und erhebt keine Gebühr.",
      },
      {
        title: "Die teilnehmenden Unternehmen",
        sub: "die Speicheranbieter",
        does: [
          "Unabhängige Unternehmen, jeweils in ihrem eigenen Land und mit eigener LTO-Technik, eigenem Speicher, eigenen Preisen und eigenen Zahlungskonten (Karten über Stripe und/oder Bitcoin).",
          "Jedes bewahrt eine vollständige Kopie der Tresore auf, für die es gewählt wurde: Es empfängt die verschlüsselten Daten, schreibt sie auf Band und lagert sie offline.",
          "Erhält Zahlungen direkt und führt Wiederherstellungen durch.",
          "Bestätigt monatlich, dass alle Bänder verfügbar sind; andernfalls fällt es aus dem Verzeichnis.",
        ],
        not: "Kann die Daten nicht lesen und erhält über die Plattform weder deinen Namen noch den Namen des Tresors.",
      },
      {
        title: "Du als Kunde",
        sub: "der Schlüssel bleibt bei dir",
        does: [
          "Du verschlüsselst die Daten auf deinem Computer, in der App.",
          `Du wählst ${range(p)} Unternehmen, idealerweise in verschiedenen Ländern.`,
          "Du bezahlst jedes Unternehmen direkt, einmalig bei der Erstellung; eine Wiederherstellung nur bei dem Unternehmen, von dem du wiederherstellst.",
          "Du verwahrst die Passphrase des Tresors und den Archivcode.",
        ],
        not: "Ohne deine Passphrase und deinen Code kann niemand die Daten öffnen.",
      },
    ],
    join: "Du betreibst ein Unternehmen mit LTO-Technik? Werde Anbieter",
  },

  benefitsTitle: "Warum ein verteiltes Projekt",
  facts: (p: P) => [
    {
      title: "Kein einzelnes Unternehmen dazwischen",
      text: `Wähle ${range(p)} Unternehmen; jedes bewahrt eine vollständige Kopie auf, in seinem eigenen Land, auf seinen eigenen Kassetten. Fällt eines weg, sind die Kopien bei den anderen nicht betroffen.`,
    },
    { title: "Verschlüsselt auf deinem Gerät", text: "Die App verschlüsselt deine Dateien mit age, bevor sie deinen Computer verlassen. Weder die Unternehmen noch das Projekt können sie lesen." },
    { title: "LTO-Band, offline", text: "Jede Kopie wird auf LTO-Kassetten geschrieben, die getrennt von jedem Netzwerk aufbewahrt werden." },
    { title: "Keine laufenden Kosten, keine Gebühr", text: "Du zahlst einmalig bei der Erstellung, direkt an jedes Unternehmen. Keine monatliche Gebühr; das Projekt behält nichts von der Zahlung ein." },
    { title: "Öffentliche Historie", text: "Jedes Unternehmen hat eine öffentliche Historie: seit wann es archiviert, wie viel es versiegelt hat, monatliche Überprüfungen und Vorfälle, mit Bericht." },
    {
      title: "Open Source",
      text: p.license
        ? `Der Server und die Desktop-App sind Open Source (${p.license}). Du kannst genau nachprüfen, was beide tun.`
        : "Der Server und die Desktop-App sind Open Source. Du kannst genau nachprüfen, was beide tun.",
    },
  ],

  how: {
    title: "So funktioniert’s",
    intro: "Alles läuft in der Desktop-App ab – derselben für Kunden und Anbieter.",
    steps: (p: P) => [
      {
        title: "Speicherplatz und Schlüssel wählen",
        text: "Wähle, wie viel Zwischenspeicher du brauchst und wie viele Tage du für den Upload haben möchtest, dann den Schlüssel des Tresors: eine Passphrase oder einen eigenen age-Schlüssel. Die Passphrase verlässt nie deinen Computer.",
      },
      {
        title: "Unternehmen wählen",
        text: `Wähle aus dem öffentlichen Verzeichnis ${range(p, true)} Anbieter – unabhängige Unternehmen: Du siehst jeweils Land, Preise, Zahlungsmethoden und Historie. Jeder bewahrt eine vollständige Kopie auf.`,
      },
      {
        title: "Jeden Anbieter bezahlen",
        text: "Eine Zahlung pro gewähltem Anbieter, direkt auf sein Konto, per Karte oder in Bitcoin: Zwischenspeicher und Archivierung, berechnet nach der gewählten Größe. Der Tresor wird geöffnet, sobald alle bezahlt sind.",
      },
      {
        title: "Die App verschlüsselt und lädt hoch",
        text: "Jede Datei wird einmal auf deinem Computer verschlüsselt, und derselbe verschlüsselte Inhalt wird in den Zwischenspeicher jedes Anbieters hochgeladen.",
      },
      {
        title: "Versiegeln und Code erhalten",
        text: "Das Versiegeln ist kostenlos. Du erhältst einen Archivcode wie ZB-XXXX-XXXX-XXXX-XXXX, und jeder Anbieter schreibt seine Kopie auf LTO-Band, das offline aufbewahrt wird.",
      },
      {
        title: "Wiederherstellen, wenn du es brauchst",
        text: "Gib den Code ein, wähle den Anbieter, von dem du wiederherstellen willst, und zahle seine Gebühr für die Wiederherstellung. Du lädst die Daten in der App herunter, die sie auf deinem Computer entschlüsselt.",
      },
    ],
  },

  zk: {
    title: "Nur du hast den Schlüssel",
    intro:
      "Zero Knowledge bedeutet, dass dein Archiv aufbewahrt wird, ohne dass jemand anderes es lesen kann. Die Verschlüsselung findet auf deinem Computer statt, und Schlüssel und Archivcode bleiben bei dir.",
    cols: [
      {
        title: "Was die Plattform sieht",
        items: ["Deine E-Mail-Adresse und deinen Kontonamen", "Den Namen, die Größe und den Status des Tresors", "Die von dir gewählten Anbieter und die Zahlungen (Beträge, Status)"],
      },
      {
        title: "Was ein Anbieter sieht",
        items: [
          "Die Kennungen des Tresors und seiner Kopie",
          "Größen und Prüfsummen der verschlüsselten Daten",
          "Zahlungen für seine Kopie – nicht deinen Namen, deine E-Mail-Adresse oder den Namen des Tresors",
        ],
      },
      {
        title: "Was außer dir niemand sieht",
        items: ["Den Inhalt deiner Dateien", "Dateinamen und Ordnerstruktur", "Die Passphrase deines Tresors oder deinen geheimen age-Schlüssel", "Den Archivcode, sobald du bestätigst, dass du ihn gesichert hast"],
      },
    ],
    keyTitle: "Der Schlüssel bleibt in deiner Obhut",
    key:
      "Weil niemand sonst den Schlüssel hat, kann ihn auch niemand neu erzeugen: Ohne die Passphrase des Tresors (oder die age-Schlüsseldatei) und den Archivcode lassen sich die Daten nicht öffnen. Bewahre beides sicher und getrennt voneinander auf. Dein Kontopasswort kannst du jederzeit zurücksetzen.",
  },

  market: {
    title: "Anbieter und Preise",
    intro:
      "Jeder Anbieter legt seine Preise selbst fest. Du zahlst einmalig bei der Erstellung an jeden gewählten Anbieter: Zwischenspeicher für den Upload-Zeitraum und Archivierung, beides nach der gewählten Größe. Für eine Wiederherstellung zahlst du nur an den Anbieter, von dem du wiederherstellst. Dazwischen fällt nichts an: keine Speichergebühr und keine Plattformgebühr.",
    summary: (n: number, c: number) => `${n} ${n === 1 ? "freigegebener Anbieter" : "freigegebene Anbieter"} in ${c} ${c === 1 ? "Land" : "Ländern"}`,
    fromArchive: "Archivierung",
    fromStaging: "Zwischenspeicher",
    fromRestore: "Wiederherstellung",
    from: "ab",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}Tag`,
    unavailableTitle: "Die aktuelle Anbieterliste findest du in der App",
    unavailable:
      "Die öffentliche Anbieterliste konnte gerade nicht geladen werden. Jeder Anbieter legt seine Preise selbst fest; die App zeigt die aktuelle Liste mit Preisen, Land, Zahlungsmethoden und Historie jedes Anbieters.",
    emptyTitle: "Noch keine Anbieter gelistet",
    empty: "Das Verzeichnis öffnet sich, sobald Unternehmen freigegeben werden. Ihre Preise, Länder und Historie erscheinen dann hier, direkt aus dem Verzeichnis.",
    emptyCta: "Du betreibst ein Unternehmen mit LTO-Technik? Werde Anbieter",
    live: {
      updated: (time: string) => `Aktualisiert um ${time}`,
      stale: (time: string) => `Die Liste konnte nicht aktualisiert werden; angezeigt wird der Stand von ${time}.`,
      label: "Live-Daten aus dem Verzeichnis",
    },
    sortLabel: "Sortieren nach",
    sort: { price: "Preis", name: "Name", country: "Land" },
    cols: {
      provider: "Anbieter",
      country: "Land",
      archive: "Archivierung",
      staging: "Zwischenspeicher",
      restore: "Wiederherstellung",
      methods: "Zahlung",
      history: "Historie",
    },
    method: { card: "Karte", bitcoin: "Bitcoin" },
    tier: { h24: "24 h", d7: "7 Tage", d30: "30 Tage" },
    tierLong: { h24: "innerhalb von 24 Stunden", d7: "innerhalb von 7 Tagen", d30: "innerhalb von 30 Tagen" },
    since: (d: string) => `seit ${d}`,
    newProvider: "noch keine Tresore",
    sealed: (s: string) => `${s} versiegelt`,
    verifications: (done: number, exp: number) => `monatliche Überprüfungen: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "keine Vorfälle" : n === 1 ? "1 Vorfall" : `${n} Vorfälle`),
    details: "Details",
    languages: "Sprachen",
    contact: "Kontakt",
    downloadDays: (d: number) => `Wiederhergestellte Daten können ${d} Tage lang heruntergeladen werden.`,
    incidentsTitle: "Veröffentlichte Vorfälle",
    copiesAffected: (n: number) => (n === 1 ? "1 Kopie betroffen" : `${n} Kopien betroffen`),
    adminNote: "Hinweis der Plattform",
    showAll: (n: number) => `Alle Anbieter anzeigen (${n})`,
    showLess: "Weniger anzeigen",
    rules: (p: P) => [
      "Jeder gewählte Anbieter bewahrt eine vollständige Kopie auf; du zahlst jedem von ihnen Zwischenspeicher und Archivierung zu seinen eigenen Preisen.",
      "Die Archivierung wird nach dem gewählten Speicherplatz berechnet, nicht nach der tatsächlich hochgeladenen Menge. Ungenutzter Speicherplatz wird nicht erstattet.",
      "Das Versiegeln ist kostenlos. Brauchst du mehr Tage für den Upload, verlängerst du den Zwischenspeicher, mit einer Zahlung an jeden Anbieter.",
      "Eine Wiederherstellung wird nach der versiegelten Menge berechnet und an den Anbieter gezahlt, von dem du wiederherstellst.",
      p.min ? `Preise in Euro. Für jede Zahlung gilt ein Mindestbetrag von ${p.min}. 1 TB = 1000 GB.` : "Preise in Euro. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Dieselben Preise wie in der App, die dir vor dem Bezahlen den genauen Betrag für jeden Anbieter anzeigt.",
  },

  calc: {
    title: "Rechner",
    intro: (p: P) => `Wähle die Größe, die Upload-Tage und ${range(p, true)} Anbieter.`,
    size: "Wie viel Speicherplatz?",
    sizeCustom: "Andere Größe, in GB",
    days: "Wie viele Tage für den Upload?",
    daysCustom: "Andere Anzahl an Tagen",
    daysUnit: (n: number) => (n === 1 ? "1 Tag" : `${n} Tage`),
    providers: "Anbieter",
    providerN: (n: number) => `Anbieter ${n}`,
    add: "Anbieter hinzufügen",
    remove: "Entfernen",
    dropped: (names: string) => `${names} ist nicht mehr im Verzeichnis und wurde aus der Berechnung entfernt.`,
    nowTitle: "Bei der Erstellung: eine Zahlung an jeden Anbieter",
    stagingLine: (size: string, days: string) => `Zwischenspeicher, ${size} × ${days}`,
    archiveLine: (size: string) => `Archivierung, ${size}`,
    payTo: (name: string) => `Zahlung an ${name}`,
    total: "Summe bei der Erstellung",
    minApplied: (min: string) => `inklusive Mindestbetrag von ${min} pro Zahlung`,
    storeTitle: "Solange es auf Band liegt",
    storeLine: "Lagerung, beliebig lange",
    laterTitle: "Später, nur bei einer Wiederherstellung – bei einem Anbieter deiner Wahl",
    restoreLine: (name: string) => `Wiederherstellung bei ${name}`,
    laterNote: "Wiederherstellungen werden nach der tatsächlich versiegelten Menge berechnet. Hier gehen wir davon aus, dass du den gesamten Speicherplatz gefüllt hast.",
    gb: "GB",
  },

  transparency: {
    title: "Transparenz",
    paras: [
      "ZeroBunker verspricht nicht „für immer“ – das kann niemand ehrlich versprechen. Das Projekt verspricht einen transparenten Ablauf und Zero-Knowledge-Verschlüsselung, und die teilnehmenden Unternehmen ergreifen alle zumutbaren Maßnahmen, damit dein Archiv wiederhergestellt werden kann, solange es den Dienst gibt.",
      "Für unersetzliche Daten empfehlen wir immer die 3-2-1-Regel: drei Kopien auf mindestens zwei Arten von Datenträgern, eine davon an einem anderen Ort. Kopien bei Anbietern in verschiedenen Ländern helfen dabei; ZeroBunker bleibt eine zusätzliche Kopie, nicht die einzige.",
    ],
    doTitle: "Was das Projekt konkret tut",
    do: [
      "Gibt jeden Anbieter frei, bevor er gelistet wird, sobald sein Speicher und seine Zahlungsmethode die automatischen Prüfungen bestanden haben.",
      "Verlangt von jedem Anbieter, monatlich zu bestätigen, dass alle Bänder verfügbar sind; ein Anbieter, der nicht rechtzeitig bestätigt, fällt aus der Liste, bis er es nachholt.",
      "Veröffentlicht die Historie jedes Anbieters, einschließlich Vorfällen mit Datenverlust samt öffentlichem Bericht, den der Anbieter weder bearbeiten noch löschen kann.",
      "Verwahrt kein Geld und erhebt keine Gebühr: Jede Zahlung geht direkt an den Anbieter.",
    ],
    termsLink: "Nutzungsbedingungen lesen",
  },

  become: {
    title: "Anbieter werden",
    intro:
      "Du hast LTO-Technik und möchtest Archive für andere aufbewahren? Bei ZeroBunker legst du deine Preise selbst fest, erhältst Zahlungen direkt auf dein eigenes Konto und zahlst der Plattform keine Gebühr.",
    needTitle: "Was du brauchst",
    needs: [
      "Die Möglichkeit, LTO-Kassetten zu beschreiben und zu lesen, und einen Ort, um sie offline aufzubewahren.",
      "S3-kompatiblen Speicher für vorübergehend hochgeladene Daten – zum Beispiel Hetzner Object Storage oder einen anderen S3-kompatiblen Dienst.",
      "Mindestens eine Zahlungsmethode: ein Stripe-Konto (für Karten) und/oder eine Bitcoin-Wallet (einen erweiterten öffentlichen Schlüssel oder eine Adresse).",
      "Die Bereitschaft, monatlich zu bestätigen, dass alle Bänder verfügbar sind, und jede verlorene Kopie offen zu melden.",
    ],
    howTitle: "So bewirbst du dich",
    steps: [
      "Lade die App herunter und erstelle ein Anbieterkonto.",
      "Fülle dein öffentliches Profil aus: Name, Land, Sprachen, Kontakt und deine Preise.",
      "Verbinde deinen Speicher und deine Zahlungsmethode; die App prüft beides automatisch.",
      "Reiche deine Bewerbung ein; die Plattform prüft sie und gibt dich frei oder teilt dir mit, was noch fehlt.",
    ],
    note: "Zugangsschlüssel zum Speicher, der Stripe-Schlüssel und der Bitcoin-Schlüssel werden verschlüsselt gespeichert und niemandem angezeigt, auch nicht den Administratoren der Plattform.",
    cta: "App herunterladen",
  },

  openSource: {
    title: "Open Source",
    text: "Der Code des Servers und der Desktop-App ist offen: Du kannst selbst prüfen, wie die Daten verschlüsselt werden, was bei der Plattform ankommt und was bei den Anbietern.",
    server: "Server-Code",
    desktop: "Code der Desktop-App",
    license: (l: string) => `Lizenz: ${l}`,
  },

  downloads: {
    title: "App herunterladen",
    intro: "Eine Desktop-App für Kunden und Anbieter: Verschlüsselung, Upload, Versiegeln und Wiederherstellung.",
    desktopTitle: "Desktop",
    storesTitle: "App-Stores",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon und Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Herunterladen",
    open: "Öffnen",
    soon: "Demnächst verfügbar",
    note: "Die Installationsprogramme werden über GitHub Releases im Repository der App veröffentlicht. Sie sind derzeit nicht code-signiert, daher zeigt dein Betriebssystem bei der Installation eine Warnung an.",
  },

  faq: {
    title: "Fragen",
    termsLink: "Nutzungsbedingungen",
    items: (p: P) => [
      {
        q: "Wer verwahrt mein Geld?",
        a: "Niemand außer dem Anbieter, den du bezahlst. Jede Zahlung geht direkt an den Anbieter: per Karte über sein eigenes Stripe-Konto oder in Bitcoin an seine eigene Wallet. Die Plattform nimmt kein Geld entgegen, verwahrt oder bewegt keines und erhebt keine Gebühr. Erstattungen nimmt, sofern sie fällig sind, der Anbieter vor.",
      },
      {
        q: "Können Anbieter meine Daten lesen?",
        a: "Nein. Sie erhalten nur Daten, die auf deinem Computer verschlüsselt wurden. Über die Plattform sieht ein Anbieter die Kennungen des Tresors und seiner Kopie sowie Größen und Prüfsummen der verschlüsselten Daten – nicht deinen Namen, deine E-Mail-Adresse oder den Namen des Tresors. Wenn du per Karte zahlst, sieht der Anbieter in seinem eigenen Stripe-Konto, was du beim Bezahlvorgang eingibst.",
      },
      {
        q: "Was passiert, wenn ein Anbieter ein Band verliert oder verschwindet?",
        a: "Ein Anbieter, der eine Kopie verliert, muss das bei der monatlichen Überprüfung melden: Die Kopie wird als verloren markiert, du erhältst eine E-Mail, und der Vorfall erscheint in der öffentlichen Historie des Anbieters. Ein Anbieter, der nicht rechtzeitig bestätigt, fällt aus der Liste und erhält keine neuen Tresore. Kopien bei deinen anderen gewählten Anbietern sind nicht betroffen – deshalb lohnt es sich, zwei oder drei in verschiedenen Ländern zu wählen.",
      },
      {
        q: "Wie werden Anbieter geprüft?",
        a: "Vor der Freigabe prüft die App automatisch, ob der Speicher des Anbieters funktioniert und seine Zahlungsmethode gültig ist, und ein Administrator der Plattform nimmt die Bewerbung an oder lehnt sie ab. Nach der Freigabe muss der Anbieter monatlich bestätigen, dass alle Bänder verfügbar sind; diese Bestätigung ist eine Erklärung des Anbieters selbst – die Plattform kontrolliert die Bänder nicht physisch. Die Historie – durchgeführte Überprüfungen und Vorfälle – ist öffentlich und kann vom Anbieter nicht gelöscht werden.",
        terms: true,
      },
      {
        q: "Wie funktioniert die Zahlung in Bitcoin?",
        a: [
          p.bitcoinEnabled === false ? "Die Zahlung in Bitcoin ist auf der Plattform derzeit nicht aktiviert; Anbieter, die Karten akzeptieren, kannst du per Karte bezahlen." : null,
          p.quoteMinutes
            ? `Akzeptiert der Anbieter Bitcoin, zeigt dir die App eine seiner Adressen und den genauen Betrag an, gültig für ${p.quoteMinutes} Minuten.`
            : "Akzeptiert der Anbieter Bitcoin, zeigt dir die App eine seiner Adressen und den genauen Betrag an, gültig für begrenzte Zeit.",
          p.confirmations ? `Die Zahlung gilt nach ${p.confirmations} Netzwerkbestätigungen als bestätigt.` : null,
          "Ein zu geringer Betrag oder eine Zahlung, die nach Ablauf eingeht, wird nicht automatisch bestätigt: Der Anbieter prüft sie. Bitcoin-Transaktionen sind naturgemäß öffentlich.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Warum LTO-Band?",
        a: "Magnetband ist für die Archivierung gemacht: Die Kassetten stehen im Regal, getrennt von jedem Netzwerk, und eignen sich für Daten, die du einmal schreibst und selten liest. Deshalb zahlst du dafür nicht monatlich.",
      },
      {
        q: "Kann ich nach dem Versiegeln Dateien hinzufügen?",
        a: "Nein. Ein versiegelter Tresor ändert sich nie. Für neue Daten erstellst du einen neuen Tresor.",
      },
      {
        q: "Was, wenn ich den Upload nicht rechtzeitig abschließe?",
        a: "Du kannst den Zwischenspeicher in der App verlängern, mit einer Zahlung an jeden Anbieter. Läuft er ab, zeigt dir die App, bis wann du ihn noch verlängern kannst; danach werden die nicht versiegelten Daten gelöscht.",
      },
      {
        q: "Wie lange dauert eine Wiederherstellung?",
        a: "Jeder Anbieter bietet eine oder mehrere Zielzeiten (zum Beispiel 24 Stunden, 7 oder 30 Tage) zu unterschiedlichen Preisen an. Die App zeigt dir Zielzeit und Preis, bevor du bezahlst, und vorbereitete Daten können eine vom Anbieter festgelegte Anzahl von Tagen lang heruntergeladen werden.",
      },
      {
        q: "Könnt ihr meine Daten wiederherstellen, wenn ich die Passphrase des Tresors verliere?",
        a: "Nein. Weder die Plattform noch die Anbieter haben die Passphrase des Tresors oder deinen Schlüssel, und ohne sie lassen sich die Daten nicht entschlüsseln. Dasselbe gilt, wenn du den Archivcode verlierst.",
      },
      {
        q: "Kann ich einen Tresor an jemand anderen weitergeben?",
        a: "Ja. Ein versiegelter Tresor kann in der App auf ein anderes ZeroBunker-Konto übertragen werden; Schlüssel und Code übergibst du selbst.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Kontakt",
    legal: "Rechtliches",
    terms: "Nutzungsbedingungen",
    privacy: "Datenschutzerklärung",
    operator: "Betreiber der Plattform",
    legalNote: "Die rechtlichen Texte (Nutzungsbedingungen, Datenschutzerklärung) sind auf Rumänisch und Englisch verfügbar.",
    openSource: "Quellcode",
    repoServer: "Server",
    repoDesktop: "Desktop-App",
    repoWebsite: "Diese Website",
    license: (l: string) => `${l}-Lizenz`,
  },

  termsPage: {
    title: "Nutzungsbedingungen — ZeroBunker",
    description: "Nutzungsbedingungen von ZeroBunker: die Plattform, unabhängige Anbieter und Kunden, Zahlungen, Archivierung und Wiederherstellung.",
    back: "Zurück zur Startseite",
  },

  privacyPage: {
    title: "Datenschutzerklärung — ZeroBunker",
    description:
      "Welche Daten ZeroBunker und die von dir gewählten Anbieter verarbeiten, warum und wie lange – und was niemand sehen kann: Deine Dateien werden auf deinem eigenen Gerät verschlüsselt.",
  },

  legalLinks: { terms: "Nutzungsbedingungen", privacy: "Datenschutzerklärung" },
};

/* Czech copy. Same shape as src/i18n/ro.ts. */
import { NB, plural, type P } from "./shared";
import type { Content } from "./ro";

const pluralRules = new Intl.PluralRules("cs");

/** Czech integer plural forms: 1 → one, 2–4 → few, 0 and 5+ → many (genitive plural). */
const pick = (n: number, one: string, few: string, many: string) => {
  const r = pluralRules.select(n);
  return r === "one" ? one : r === "few" ? few : many;
};

/** Preposition "v" / "ve" before a number, by how the number is read out ("ve dvou", "ve dvanácti", "v pěti"). */
const vIn = (n: number) => (/^[234]/.test(String(n)) || (n >= 12 && n <= 14) || (n >= 100 && n < 200) ? "ve" : "v");

/**
 * "1 až 3 firmy" when the limit is known, otherwise a phrase without a number.
 * The phrase includes the noun, which agrees with the last number (accusative):
 * "1 až 3 firmy" / "1 až 5 firem"; without a number "jednu nebo více firem" / "jednoho nebo více poskytovatelů".
 */
const range = (p: P, provider = false) => {
  const m = p.maxProviders;
  if (m) return `1 až ${m} ${provider ? pick(m, "poskytovatele", "poskytovatele", "poskytovatelů") : pick(m, "firmu", "firmy", "firem")}`;
  return provider ? "jednoho nebo více poskytovatelů" : "jednu nebo více firem";
};

export const cs: Content = {
  meta: {
    title: "ZeroBunker — otevřený projekt pro studené úložiště na páskách LTO s nezávislými firmami",
    description:
      "ZeroBunker není firma poskytující úložiště: je to open-source projekt s katalogem nezávislých firem. Šifrujete na svém zařízení, vybíráte si firmy a každá z nich uchovává kopii offline na pásce LTO.",
    ogLocale: "cs_CZ",
  },
  skip: "Přejít na obsah",
  nav: {
    label: "Sekce",
    menu: "Menu",
    how: "Jak to funguje",
    roles: "Kdo co dělá",
    providers: "Poskytovatelé a ceny",
    become: "Staňte se poskytovatelem",
    downloads: "Stáhnout",
    faq: "Časté dotazy",
  },
  theme: { label: "Motiv", system: "Podle systému", light: "Světlý", dark: "Tmavý" },
  langSwitch: { label: "Jazyk", menu: "Vyberte jazyk" },
  ids: {
    how: "jak-to-funguje",
    roles: "kdo-co-dela",
    zk: "zero-knowledge",
    providers: "poskytovatele",
    transparency: "transparentnost",
    become: "stante-se-poskytovatelem",
    openSource: "open-source",
    downloads: "stazeni",
    faq: "faq",
  },

  hero: {
    eyebrow: "Otevřený, distribuovaný projekt · Zero Knowledge Cold Storage",
    title: "Studené úložiště na páskách LTO u nezávislých firem, které si vyberete.",
    lead:
      "ZeroBunker není firma poskytující úložiště. Je to otevřený projekt: open-source software a katalog, v němž nezávislé firmy – každá s vlastním vybavením, zemí, cenami a platebními účty – uchovávají kopie vašich archivů, zašifrované přímo na vašem zařízení.",
    lead2: (p: P) =>
      `Vyberete si ${range(p)} a každá z nich uchovává úplnou kopii. Neexistuje žádná centrální firma, která by držela všechny archivy nebo peníze: každá kopie i každá platba jde přímo firmě, kterou si zvolíte. Žádné měsíční předplatné.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Aktuálně v katalogu: ${p.providerCount} ${pick(p.providerCount, "schválená firma", "schválené firmy", "schválených firem")} ${vIn(p.countryCount)} ${p.countryCount} ${plural(p.countryCount, "zemi", "zemích")}.`
        : p.listState === "empty"
          ? "V katalogu zatím nejsou žádné schválené firmy; bude se plnit postupně, jak budou firmy schvalovány."
          : null,
    statusLink: "Zobrazit katalog",
    ctaDownload: "Stáhnout aplikaci",
    ctaProviders: "Zobrazit poskytovatele a ceny",
    card: {
      title: "Jak platíte",
      inLabel: "Při uložení",
      inNote: "dočasný prostor + archivace, jednorázově",
      storeLabel: "Po dobu uložení na pásce",
      storeNote: "žádný měsíční ani roční poplatek",
      outLabel: "Při vyzvednutí",
      outNote: "obnova, jen když ji potřebujete",
      perTb: `/${NB}TB`,
      perMonth: "/ měsíc",
      from: "od",
      fromArchive: "archivace",
      fromRestore: "obnova",
      foot: (p: P) =>
        p.from
          ? `Ceny stanovuje každá firma sama; uvádíme nejnižší v aktuálním katalogu. K tomu dočasný prostor po dobu nahrávání, od ${p.from.staging}${NB}/${NB}TB${NB}/${NB}den.`
          : p.listState === "empty"
            ? "Každá firma si stanovuje vlastní ceny; v katalogu zatím není uvedena žádná firma."
            : "Každá firma si stanovuje vlastní ceny. Aktuální katalog s cenami najdete v aplikaci.",
      noFee: "Projekt si nebere žádný poplatek.",
    },
  },

  roles: {
    title: "Kdo co dělá",
    intro: "ZeroBunker má tři strany. Žádná z nich sama nedrží archivy a peníze všech.",
    cards: (p: P) => [
      {
        title: "Projekt ZeroBunker",
        sub: "software a katalog",
        does: [
          p.license
            ? `Zveřejňuje open-source software pod licencí ${p.license}: server a desktopovou aplikaci.`
            : "Zveřejňuje open-source software: server a desktopovou aplikaci.",
          "Provozuje veřejný katalog firem a každou firmu schvaluje dřív, než se v něm objeví.",
          "Vymáhá pravidlo měsíčního ověření a zveřejňuje historii každé firmy včetně incidentů.",
          "Hostuje váš účet a záznamy o vašich trezorech, aniž by mohl číst jejich obsah.",
        ],
        not: "Nedrží žádné pásky, nepřijímá platby a nebere si žádný poplatek.",
      },
      {
        title: "Zúčastněné firmy",
        sub: "poskytovatelé úložiště",
        does: [
          "Nezávislé firmy, každá s vlastním vybavením LTO, zemí, úložištěm, cenami a platebními účty (karty přes Stripe a/nebo Bitcoin).",
          "Každá uchovává úplnou kopii trezorů, které si ji vybraly: přijme zašifrovaná data, zapíše je na pásku a uchovává je offline.",
          "Přijímá platby přímo a provádí obnovy.",
          "Každý měsíc potvrzuje, že jsou všechny pásky dostupné; jinak z katalogu vypadne.",
        ],
        not: "Nemůže data číst a přes platformu nedostává vaše jméno ani název trezoru.",
      },
      {
        title: "Vy, zákazník",
        sub: "klíč zůstává u vás",
        does: [
          "Data šifrujete na svém počítači, v aplikaci.",
          `Vybíráte si ${range(p)}, ideálně v různých zemích.`,
          "Každé firmě platíte přímo, jednorázově při vytvoření; za obnovu platíte jen firmě, ze které obnovujete.",
          "Uchováváte heslovou frázi trezoru a kód archivu.",
        ],
        not: "Bez vaší heslové fráze a kódu nikdo data neotevře.",
      },
    ],
    join: "Provozujete firmu s vybavením LTO? Staňte se poskytovatelem",
  },

  benefitsTitle: "Proč distribuovaný projekt",
  facts: (p: P) => [
    {
      title: "Žádná jediná firma uprostřed",
      text: `Vyberte si ${range(p)}; každá uchovává úplnou kopii ve své zemi, na vlastních kazetách. Pokud jedna skončí, kopií u ostatních se to nijak nedotkne.`,
    },
    { title: "Šifrováno na vašem zařízení", text: "Aplikace zašifruje vaše soubory nástrojem age dřív, než opustí váš počítač. Nemohou je číst firmy ani projekt." },
    { title: "Páska LTO, offline", text: "Každá kopie se zapisuje na kazety LTO uchovávané odpojené od jakékoli sítě." },
    { title: "Žádné průběžné náklady, žádný poplatek", text: "Platíte jednou, při vytvoření, přímo každé firmě. Žádný měsíční poplatek; projekt si z platby nic nebere." },
    { title: "Veřejná historie", text: "Každá firma má veřejnou historii: od kdy archivuje, kolik zapečetila, měsíční ověření a incidenty s hlášením." },
    {
      title: "Open source",
      text: p.license
        ? `Server i desktopová aplikace jsou open source (${p.license}). Můžete si přesně ověřit, co každý z nich dělá.`
        : "Server i desktopová aplikace jsou open source. Můžete si přesně ověřit, co každý z nich dělá.",
    },
  ],

  how: {
    title: "Jak to funguje",
    intro: "Vše probíhá v desktopové aplikaci – stejné pro zákazníky i poskytovatele.",
    steps: (p: P) => [
      {
        title: "Zvolte prostor a klíč",
        text: "Zvolte, kolik dočasného prostoru potřebujete a kolik dní chcete na nahrávání, a pak klíč trezoru: heslovou frázi, nebo vlastní klíč age. Heslová fráze nikdy neopustí váš počítač.",
      },
      {
        title: "Vyberte firmy",
        text: `Z veřejného katalogu vyberte ${range(p, true)} – nezávislé firmy: u každého vidíte zemi, ceny, platební metody a historii. Každý z nich bude uchovávat úplnou kopii.`,
      },
      {
        title: "Zaplaťte každému poskytovateli",
        text: "Jedna platba za každého zvoleného poskytovatele, přímo na jeho účet, kartou nebo v Bitcoinu: dočasný prostor a archivace, vypočtené podle zvolené velikosti. Trezor se otevře, jakmile jsou zaplaceni všichni.",
      },
      {
        title: "Aplikace šifruje a nahrává",
        text: "Každý soubor se zašifruje jednou, na vašem počítači, a tentýž zašifrovaný obsah se nahraje do dočasného prostoru každého poskytovatele.",
      },
      {
        title: "Zapečeťte a získejte kód",
        text: "Zapečetění je zdarma. Dostanete kód archivu ve tvaru ZB-XXXX-XXXX-XXXX-XXXX a každý poskytovatel zapíše svou kopii na pásku LTO uchovávanou offline.",
      },
      {
        title: "Obnovte, když potřebujete",
        text: "Zadejte kód, vyberte poskytovatele, ze kterého chcete obnovit, a zaplaťte mu poplatek za obnovu. Data stáhnete v aplikaci, která je dešifruje na vašem počítači.",
      },
    ],
  },

  zk: {
    title: "Klíč máte jen vy",
    intro:
      "Zero knowledge znamená, že je váš archiv uchováván, aniž by ho mohl kdokoli jiný číst. Šifrování probíhá na vašem počítači a klíč i kód archivu zůstávají u vás.",
    cols: [
      {
        title: "Co vidí platforma",
        items: ["Vaše e-mailová adresa a název účtu", "Název, velikost a stav trezoru", "Vámi zvolení poskytovatelé a platby (částky, stav)"],
      },
      {
        title: "Co vidí poskytovatel",
        items: [
          "Identifikátory trezoru a jeho kopie",
          "Velikosti a kontrolní součty zašifrovaných dat",
          "Platby za svou kopii – ne vaše jméno, e-mail ani název trezoru",
        ],
      },
      {
        title: "Co nevidí nikdo kromě vás",
        items: ["Obsah vašich souborů", "Názvy souborů a struktura složek", "Heslová fráze vašeho trezoru nebo váš tajný klíč age", "Kód archivu, jakmile potvrdíte jeho uložení"],
      },
    ],
    keyTitle: "Klíč je ve vaší péči",
    key:
      "Protože klíč nemá nikdo jiný, nikdo ho ani nemůže znovu vytvořit: bez heslové fráze trezoru (nebo souboru s klíčem age) a kódu archivu data otevřít nelze. Uchovávejte je na bezpečném místě, odděleně od sebe. Heslo k účtu si můžete kdykoli resetovat.",
  },

  market: {
    title: "Poskytovatelé a ceny",
    intro:
      "Každý poskytovatel si stanovuje vlastní ceny. Platíte jednou, při vytvoření, každému zvolenému poskytovateli: dočasný prostor po dobu nahrávání a archivaci, obojí podle zvolené velikosti. Za obnovu platíte jen poskytovateli, ze kterého obnovujete. Nic mezitím: žádný poplatek za uložení ani poplatek platformě.",
    summary: (n: number, c: number) =>
      `${n} ${pick(n, "schválený poskytovatel", "schválení poskytovatelé", "schválených poskytovatelů")} ${vIn(c)} ${c} ${c === 1 ? "zemi" : "zemích"}`,
    fromArchive: "Archivace",
    fromStaging: "Dočasný prostor",
    fromRestore: "Obnova",
    from: "od",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}den`,
    unavailableTitle: "Aktuální seznam poskytovatelů najdete v aplikaci",
    unavailable:
      "Veřejný seznam poskytovatelů se teď nepodařilo načíst. Každý poskytovatel si stanovuje vlastní ceny; aplikace zobrazuje aktuální seznam s cenami, zemí, platebními metodami a historií každého poskytovatele.",
    emptyTitle: "Zatím nejsou uvedeni žádní poskytovatelé",
    empty: "Katalog se bude plnit postupně, jak budou firmy schvalovány. Jejich ceny, země a historie se zobrazí zde, přímo z katalogu.",
    emptyCta: "Provozujete firmu s vybavením LTO? Staňte se poskytovatelem",
    live: {
      updated: (time: string) => `Aktualizováno: ${time}`,
      stale: (time: string) => `Seznam se nepodařilo obnovit; zobrazen je stav k ${time}.`,
      label: "Živá data z katalogu",
    },
    sortLabel: "Řadit podle",
    sort: { price: "ceny", name: "názvu", country: "země" },
    cols: {
      provider: "Poskytovatel",
      country: "Země",
      archive: "Archivace",
      staging: "Dočasný prostor",
      restore: "Obnova",
      methods: "Platba",
      history: "Historie",
    },
    method: { card: "Karta", bitcoin: "Bitcoin" },
    tier: { h24: "24 h", d7: "7 dní", d30: "30 dní" },
    tierLong: { h24: "do 24 hodin", d7: "do 7 dní", d30: "do 30 dní" },
    since: (d: string) => `v katalogu od: ${d}`,
    newProvider: "zatím žádné trezory",
    sealed: (s: string) => `zapečetěno ${s}`,
    verifications: (done: number, exp: number) => `měsíční ověření: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "žádné incidenty" : `${n} ${pick(n, "incident", "incidenty", "incidentů")}`),
    details: "Podrobnosti",
    languages: "Jazyky",
    contact: "Kontakt",
    downloadDays: (d: number) => `Obnovená data lze stahovat po dobu ${d} ${plural(d, "dne", "dnů")}.`,
    incidentsTitle: "Zveřejněné incidenty",
    copiesAffected: (n: number) => (n === 1 ? "týká se 1 kopie" : `týká se ${n} kopií`),
    adminNote: "Poznámka platformy",
    showAll: (n: number) => `Zobrazit všechny poskytovatele (${n})`,
    showLess: "Zobrazit méně",
    rules: (p: P) => [
      "Každý zvolený poskytovatel uchovává úplnou kopii; každému platíte dočasný prostor a archivaci za jeho vlastní ceny.",
      "Archivace se účtuje podle zvoleného prostoru, ne podle toho, co skutečně nahrajete. Za nevyužitý prostor se peníze nevracejí.",
      "Zapečetění je zdarma. Pokud potřebujete víc dní na nahrávání, prodloužíte dočasný prostor jednou platbou každému poskytovateli.",
      "Obnova se účtuje podle zapečetěného objemu a platí se poskytovateli, ze kterého obnovujete.",
      p.min ? `Ceny v eurech. Každá platba má minimální výši ${p.min}. 1 TB = 1000 GB.` : "Ceny v eurech. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Stejné ceny jako v aplikaci, která vám před zaplacením ukáže přesnou částku pro každého poskytovatele.",
  },

  calc: {
    title: "Kalkulačka",
    intro: (p: P) => `Zvolte velikost, počet dní na nahrávání a ${range(p, true)}.`,
    size: "Kolik prostoru?",
    sizeCustom: "Jiná velikost v GB",
    days: "Kolik dní na nahrávání?",
    daysCustom: "Jiný počet dní",
    daysUnit: (n: number) => `${n} ${pick(n, "den", "dny", "dní")}`,
    providers: "Poskytovatelé",
    providerN: (n: number) => `Poskytovatel ${n}`,
    add: "Přidat poskytovatele",
    remove: "Odebrat",
    dropped: (names: string) => `${names} – už v katalogu není, proto bylo odebráno z výpočtu.`,
    nowTitle: "Při vytvoření jedna platba každému poskytovateli",
    stagingLine: (size: string, days: string) => `Dočasný prostor, ${size} × ${days}`,
    archiveLine: (size: string) => `Archivace, ${size}`,
    payTo: (name: string) => `Platba: ${name}`,
    total: "Celkem při vytvoření",
    minApplied: (min: string) => `včetně minima ${min} na platbu`,
    storeTitle: "Po dobu uložení na pásce",
    storeLine: "Uložení, libovolně dlouho",
    laterTitle: "Později, jen při obnově – od jednoho poskytovatele podle vašeho výběru",
    restoreLine: (name: string) => `Obnova: ${name}`,
    laterNote: "Obnova se účtuje podle skutečně zapečetěného objemu. Zde předpokládáme, že je zaplněn celý prostor.",
    gb: "GB",
  },

  transparency: {
    title: "Transparentnost",
    paras: [
      "ZeroBunker neslibuje „navždy“ – to nikdo nemůže poctivě slíbit. Projekt slibuje transparentní proces a šifrování zero knowledge a zúčastněné firmy dělají vše rozumné pro to, aby šel váš archiv obnovit po celou dobu, kdy služba existuje.",
      "U nenahraditelných dat vždy doporučujeme pravidlo 3-2-1: tři kopie, nejméně na dvou typech médií, z toho jedna na jiném místě. Kopie u poskytovatelů v různých zemích pomáhají; ZeroBunker zůstává další kopií, ne jedinou.",
    ],
    doTitle: "Co projekt konkrétně dělá",
    do: [
      "Schvaluje každého poskytovatele před zařazením do seznamu, jakmile jeho úložiště a platební metoda projdou automatickými kontrolami.",
      "Vyžaduje od každého poskytovatele, aby každý měsíc potvrdil, že jsou všechny pásky dostupné; poskytovatel, který nepotvrdí včas, ze seznamu vypadne, dokud to neudělá.",
      "Zveřejňuje historii každého poskytovatele včetně incidentů se ztrátou dat a veřejného hlášení, které poskytovatel nemůže upravit ani smazat.",
      "Nedrží ničí peníze a nebere si žádný poplatek: každá platba jde přímo poskytovateli.",
    ],
    termsLink: "Přečtěte si obchodní podmínky",
  },

  become: {
    title: "Staňte se poskytovatelem",
    intro:
      "Máte vybavení LTO a chcete uchovávat archivy pro ostatní? V ZeroBunkeru si stanovujete vlastní ceny, platby dostáváte přímo na svůj účet a platformě neplatíte žádný poplatek.",
    needTitle: "Co potřebujete",
    needs: [
      "Možnost zapisovat a číst kazety LTO a místo, kde je budete uchovávat offline.",
      "Úložiště kompatibilní s S3 pro dočasně nahraná data – například Hetzner Object Storage nebo jakákoli jiná služba kompatibilní s S3.",
      "Alespoň jedna platební metoda: účet Stripe (pro karty) a/nebo peněženka pro Bitcoin (rozšířený veřejný klíč nebo adresa).",
      "Ochota každý měsíc potvrzovat, že jsou všechny pásky dostupné, a otevřeně ohlásit každou ztracenou kopii.",
    ],
    howTitle: "Jak se přihlásit",
    steps: [
      "Stáhněte si aplikaci a vytvořte si účet poskytovatele.",
      "Vyplňte svůj veřejný profil: název, zemi, jazyky, kontakt a své ceny.",
      "Připojte své úložiště a platební metodu; aplikace je automaticky ověří.",
      "Odešlete přihlášku; platforma ji posoudí a schválí vás, nebo vám sdělí, co chybí.",
    ],
    note: "Přístupové klíče k úložišti, klíč Stripe a klíč pro Bitcoin se ukládají zašifrované a nikomu se nezobrazují, ani administrátorům platformy.",
    cta: "Stáhnout aplikaci",
  },

  openSource: {
    title: "Open source",
    text: "Kód serveru i desktopové aplikace je otevřený: můžete si sami ověřit, jak se data šifrují, co se dostane k platformě a co k poskytovatelům.",
    server: "Kód serveru",
    desktop: "Kód desktopové aplikace",
    license: (l: string) => `Licence: ${l}`,
  },

  downloads: {
    title: "Stáhnout aplikaci",
    intro: "Jedna desktopová aplikace pro zákazníky i poskytovatele: šifrování, nahrávání, zapečetění a obnova.",
    desktopTitle: "Počítač",
    storesTitle: "Obchody s aplikacemi",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon a Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Stáhnout",
    open: "Otevřít",
    soon: "Již brzy",
    note: "Instalátory se zveřejňují na GitHub Releases, v repozitáři aplikace. Zatím nejsou digitálně podepsané, takže váš operační systém při instalaci zobrazí varování.",
  },

  faq: {
    title: "Otázky",
    termsLink: "Obchodní podmínky",
    items: (p: P) => [
      {
        q: "Kdo drží moje peníze?",
        a: "Nikdo kromě poskytovatele, kterému platíte. Každá platba jde přímo poskytovateli: kartou přes jeho vlastní účet Stripe, nebo v Bitcoinu do jeho vlastní peněženky. Platforma peníze nepřijímá, nedrží ani nepřevádí a nebere si žádný poplatek. Případné refundace provádí poskytovatel.",
      },
      {
        q: "Mohou poskytovatelé číst moje data?",
        a: "Ne. Dostávají jen data zašifrovaná na vašem počítači. Přes platformu poskytovatel vidí identifikátory trezoru a své kopie a velikosti a kontrolní součty zašifrovaných dat – ne vaše jméno, e-mail ani název trezoru. Pokud platíte kartou, poskytovatel ve svém účtu Stripe vidí to, co zadáte při platbě.",
      },
      {
        q: "Co když poskytovatel ztratí pásku nebo zmizí?",
        a: "Poskytovatel, který ztratí kopii, to musí nahlásit při měsíčním ověření: kopie se označí jako ztracená, dostanete e-mail a incident se objeví ve veřejné historii poskytovatele. Poskytovatel, který nepotvrdí včas, vypadne ze seznamu a nedostává nové trezory. Kopií u ostatních zvolených poskytovatelů se to nedotkne – proto se vyplatí zvolit dva nebo tři v různých zemích.",
      },
      {
        q: "Jak se poskytovatelé prověřují?",
        a: "Před schválením aplikace automaticky ověří, že úložiště poskytovatele funguje a jeho platební metoda je platná, a administrátor platformy přihlášku schválí, nebo zamítne. Po schválení musí poskytovatel každý měsíc potvrdit, že jsou všechny pásky dostupné; toto potvrzení je vlastním prohlášením poskytovatele – platforma pásky fyzicky nekontroluje. Historie – provedená ověření a incidenty – je veřejná a poskytovatel ji nemůže smazat.",
        terms: true,
      },
      {
        q: "Jak funguje platba v Bitcoinu?",
        a: [
          p.bitcoinEnabled === false ? "Platba v Bitcoinu teď na platformě není zapnutá; poskytovatelům, kteří přijímají karty, můžete zaplatit kartou." : null,
          p.quoteMinutes
            ? `Pokud poskytovatel přijímá Bitcoin, aplikace vám ukáže jednu z jeho adres a přesnou částku, platnou po dobu ${p.quoteMinutes} ${plural(p.quoteMinutes, "minuty", "minut")}.`
            : "Pokud poskytovatel přijímá Bitcoin, aplikace vám ukáže jednu z jeho adres a přesnou částku, platnou po omezenou dobu.",
          p.confirmations ? `Platba je potvrzena po ${p.confirmations} ${plural(p.confirmations, "potvrzení", "potvrzeních")} v síti.` : null,
          "Nižší částka nebo platba, která dorazí po vypršení platnosti, se automaticky nepotvrdí: poskytovatel ji posoudí. Transakce v Bitcoinu jsou ze své podstaty veřejné.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Proč páska LTO?",
        a: "Magnetická páska je určená k archivaci: kazety leží v regálu, odpojené od jakékoli sítě, a hodí se pro data, která jednou zapíšete a čtete jen zřídka. Proto za ni neplatíte měsíčně.",
      },
      {
        q: "Mohu po zapečetění přidat soubory?",
        a: "Ne. Zapečetěný trezor se už nikdy nemění. Pro nová data vytvoříte nový trezor.",
      },
      {
        q: "Co když nestihnu nahrávání dokončit včas?",
        a: "Dočasný prostor můžete v aplikaci prodloužit jednou platbou každému poskytovateli. Pokud vyprší, aplikace vám ukáže, do kdy ho ještě můžete prodloužit; poté se nezapečetěná data smažou.",
      },
      {
        q: "Jak dlouho trvá obnova?",
        a: "Každý poskytovatel nabízí jednu nebo více cílových dob (například 24 hodin, 7 nebo 30 dní) za různé ceny. Aplikace vám ukáže cílovou dobu a cenu dřív, než zaplatíte, a připravená data lze stahovat po počet dní, který stanoví poskytovatel.",
      },
      {
        q: "Můžete obnovit moje data, když ztratím heslovou frázi trezoru?",
        a: "Ne. Platforma ani poskytovatelé heslovou frázi trezoru ani váš klíč nemají a bez nich data dešifrovat nelze. Totéž platí, pokud ztratíte kód archivu.",
      },
      {
        q: "Mohu trezor předat někomu jinému?",
        a: "Ano. Zapečetěný trezor lze z aplikace převést na jiný účet ZeroBunker; klíč a kód mu předáte vy.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Kontakt",
    legal: "Právní informace",
    terms: "Obchodní podmínky",
    privacy: "Zásady ochrany osobních údajů",
    operator: "Provozovatel platformy",
    legalNote: "Právní texty (obchodní podmínky, zásady ochrany osobních údajů) jsou k dispozici v rumunštině a angličtině.",
    openSource: "Zdrojový kód",
    repoServer: "Server",
    repoDesktop: "Desktopová aplikace",
    repoWebsite: "Tento web",
    license: (l: string) => `Licence ${l}`,
  },

  termsPage: {
    title: "Obchodní podmínky — ZeroBunker",
    description: "Obchodní podmínky ZeroBunker: platforma, nezávislí poskytovatelé a zákazníci, platby, archivace a obnova.",
    back: "Zpět na úvodní stránku",
  },

  privacyPage: {
    title: "Zásady ochrany osobních údajů — ZeroBunker",
    description:
      "Jaké údaje zpracovávají ZeroBunker a poskytovatelé, které si zvolíte, proč a jak dlouho – a co nikdo nevidí: vaše soubory se šifrují přímo na vašem zařízení.",
  },

  legalLinks: { terms: "Obchodní podmínky", privacy: "Zásady ochrany osobních údajů" },
};

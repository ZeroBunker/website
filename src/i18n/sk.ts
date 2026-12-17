/* Slovak copy. Same shape as src/i18n/ro.ts. */
import { NB, type P } from "./shared";
import type { Content } from "./ro";

/** Slovak has three integer plural forms: 1 (one), 2–4 (few), 0 and 5+ (other). */
const pr = new Intl.PluralRules("sk");
const pl = (n: number, one: string, few: string, other: string) => {
  const r = pr.select(n);
  return r === "one" ? one : r === "few" ? few : other;
};

/**
 * "1 až 3 …" when the limit is known, otherwise a phrase without a number.
 * Returns the noun too, so it agrees with the number (accusative):
 * companies (feminine) by default, providers (masculine animate) with provider = true.
 */
const range = (p: P, provider = false) => {
  const m = p.maxProviders;
  if (provider) return m ? `1 až ${m} poskytovateľov` : "jedného alebo viacerých poskytovateľov";
  return m ? `1 až ${m} ${pl(m, "spoločnosť", "spoločnosti", "spoločností")}` : "jednu alebo viac spoločností";
};

export const sk: Content = {
  meta: {
    title: "ZeroBunker — otvorený projekt pre archiváciu na páskach LTO s nezávislými spoločnosťami",
    description:
      "ZeroBunker nie je úložná spoločnosť: je to open-source projekt s katalógom nezávislých spoločností. Šifrujete na svojom zariadení, vyberáte si spoločnosti a každá uchováva jednu kópiu na offline páske LTO.",
    ogLocale: "sk_SK",
  },
  skip: "Preskočiť na obsah",
  nav: {
    label: "Sekcie",
    menu: "Menu",
    how: "Ako to funguje",
    roles: "Kto čo robí",
    providers: "Poskytovatelia a ceny",
    become: "Staňte sa poskytovateľom",
    downloads: "Stiahnuť",
    faq: "Otázky",
  },
  theme: { label: "Vzhľad", system: "Podľa systému", light: "Svetlý", dark: "Tmavý" },
  langSwitch: { label: "Jazyk", menu: "Vyberte jazyk" },
  ids: {
    how: "ako-to-funguje",
    roles: "kto-co-robi",
    zk: "zero-knowledge",
    providers: "poskytovatelia",
    transparency: "transparentnost",
    become: "stante-sa-poskytovatelom",
    openSource: "open-source",
    downloads: "stiahnutie",
    faq: "faq",
  },

  hero: {
    eyebrow: "Otvorený, distribuovaný projekt · Zero Knowledge Cold Storage",
    title: "Archivácia na páskach LTO u nezávislých spoločností, ktoré si sami vyberiete.",
    lead:
      "ZeroBunker nie je úložná spoločnosť. Je to otvorený projekt: open-source softvér a katalóg, v ktorom nezávislé spoločnosti — každá s vlastným vybavením, krajinou, cenami a platobnými účtami — uchovávajú kópie vašich archívov, zašifrované priamo na vašom zariadení.",
    lead2: (p: P) =>
      `Vyberiete si ${range(p)} a každá uchováva úplnú kópiu. Neexistuje žiadna centrálna spoločnosť, ktorá by držala všetky archívy alebo peniaze: každá kópia a každá platba ide priamo spoločnosti, ktorú ste si vybrali. Žiadne mesačné predplatné.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Aktuálne v katalógu: ${p.providerCount} ${pl(p.providerCount, "schválená spoločnosť", "schválené spoločnosti", "schválených spoločností")} v ${p.countryCount} ${pl(p.countryCount, "krajine", "krajinách", "krajinách")}.`
        : p.listState === "empty"
          ? "V katalógu zatiaľ nie sú žiadne schválené spoločnosti; bude sa napĺňať, ako budú spoločnosti schvaľované."
          : null,
    statusLink: "Pozrieť katalóg",
    ctaDownload: "Stiahnuť aplikáciu",
    ctaProviders: "Pozrieť poskytovateľov a ceny",
    card: {
      title: "Ako platíte",
      inLabel: "Pri uložení",
      inNote: "dočasný priestor + archivácia, jednorazovo",
      storeLabel: "Kým je na páske",
      storeNote: "žiadny mesačný ani ročný poplatok",
      outLabel: "Pri vybratí",
      outNote: "obnova, len keď ju potrebujete",
      perTb: `/${NB}TB`,
      perMonth: "/ mesiac",
      from: "od",
      fromArchive: "archivácia",
      fromRestore: "obnova",
      foot: (p: P) =>
        p.from
          ? `Ceny si určuje každá spoločnosť; uvádzame najnižšie v aktuálnom katalógu. K tomu dočasný priestor počas nahrávania, od ${p.from.staging}${NB}/${NB}TB${NB}/${NB}deň.`
          : p.listState === "empty"
            ? "Každá spoločnosť si určuje vlastné ceny; v katalógu zatiaľ nie je žiadna spoločnosť."
            : "Každá spoločnosť si určuje vlastné ceny. Aktuálny katalóg s cenami nájdete v aplikácii.",
      noFee: "Projekt si neúčtuje žiadny poplatok.",
    },
  },

  roles: {
    title: "Kto čo robí",
    intro: "ZeroBunker má tri strany. Žiadna z nich sama nedrží archívy a peniaze všetkých.",
    cards: (p: P) => [
      {
        title: "Projekt ZeroBunker",
        sub: "softvér a katalóg",
        does: [
          p.license
            ? `Zverejňuje open-source softvér pod licenciou ${p.license}: server a desktopovú aplikáciu.`
            : "Zverejňuje open-source softvér: server a desktopovú aplikáciu.",
          "Prevádzkuje verejný katalóg spoločností a každú spoločnosť schváli skôr, než sa v ňom objaví.",
          "Dohliada na pravidlo mesačného overovania a zverejňuje históriu každej spoločnosti vrátane incidentov.",
          "Spravuje váš účet a záznamy o vašich trezoroch bez toho, aby mohol čítať ich obsah.",
        ],
        not: "Nedrží žiadne pásky, neprijíma žiadne platby a neúčtuje si žiadny poplatok.",
      },
      {
        title: "Zapojené spoločnosti",
        sub: "poskytovatelia úložiska",
        does: [
          "Nezávislé firmy, každá s vlastným vybavením LTO, krajinou, úložiskom, cenami a platobnými účtami (karty cez Stripe a/alebo Bitcoin).",
          "Každá uchováva úplnú kópiu trezorov, ktoré si ju vyberú: prijme zašifrované dáta, zapíše ich na pásku a uchováva ich offline.",
          "Prijíma platby priamo a vykonáva obnovy.",
          "Každý mesiac potvrdzuje, že všetky pásky sú dostupné; inak z katalógu vypadne.",
        ],
        not: "Nemôže čítať dáta a cez platformu nedostane vaše meno ani názov trezoru.",
      },
      {
        title: "Vy, zákazník",
        sub: "kľúč zostáva u vás",
        does: [
          "Dáta šifrujete na svojom počítači, v aplikácii.",
          `Vyberiete si ${range(p)}, ideálne v rôznych krajinách.`,
          "Každej spoločnosti platíte priamo, jednorazovo pri vytvorení; za obnovu platíte len spoločnosti, z ktorej obnovujete.",
          "Prístupovú frázu trezoru a archívny kód si uchovávate vy.",
        ],
        not: "Bez vašej prístupovej frázy a kódu nikto nemôže dáta otvoriť.",
      },
    ],
    join: "Máte spoločnosť s vybavením LTO? Staňte sa poskytovateľom",
  },

  benefitsTitle: "Prečo distribuovaný projekt",
  facts: (p: P) => [
    {
      title: "Žiadna jediná spoločnosť uprostred",
      text: `Vyberte si ${range(p)}; každá uchováva úplnú kópiu, vo svojej krajine, na vlastných kazetách. Ak jedna vypadne, kópie u ostatných to neovplyvní.`,
    },
    { title: "Šifrované na vašom zariadení", text: "Aplikácia zašifruje vaše súbory nástrojom age ešte predtým, než opustia váš počítač. Nemôžu ich čítať ani spoločnosti, ani projekt." },
    { title: "Páska LTO, offline", text: "Každá kópia sa zapisuje na kazety LTO, ktoré sú odpojené od akejkoľvek siete." },
    { title: "Žiadne opakované náklady, žiadny poplatok", text: "Platíte raz, pri vytvorení, priamo každej spoločnosti. Žiadny mesačný poplatok; projekt si z platby nič neberie." },
    { title: "Verejná história", text: "Každá spoločnosť má verejnú históriu: odkedy archivuje, koľko zapečatila, mesačné overenia a incidenty s hlásením." },
    {
      title: "Open source",
      text: p.license
        ? `Server aj desktopová aplikácia sú open source (${p.license}). Môžete si presne overiť, čo každý z nich robí.`
        : "Server aj desktopová aplikácia sú open source. Môžete si presne overiť, čo každý z nich robí.",
    },
  ],

  how: {
    title: "Ako to funguje",
    intro: "Všetko prebieha v desktopovej aplikácii, rovnakej pre zákazníkov aj poskytovateľov.",
    steps: (p: P) => [
      {
        title: "Vyberte priestor a kľúč",
        text: "Zvoľte, koľko dočasného priestoru potrebujete a koľko dní chcete na nahrávanie, potom kľúč trezoru: prístupovú frázu alebo vlastný kľúč age. Prístupová fráza nikdy neopustí váš počítač.",
      },
      {
        title: "Vyberte spoločnosti",
        text: `Z verejného katalógu si vyberte ${range(p, true)} — nezávislé spoločnosti: pri každej vidíte krajinu, ceny, platobné metódy a históriu. Každá bude uchovávať úplnú kópiu.`,
      },
      {
        title: "Zaplaťte každému poskytovateľovi",
        text: "Jedna platba za každého vybraného poskytovateľa, priamo na jeho účet, kartou alebo v Bitcoine: dočasný priestor a archivácia, vypočítané podľa zvolenej veľkosti. Trezor sa otvorí, keď sú zaplatení všetci.",
      },
      {
        title: "Aplikácia šifruje a nahráva",
        text: "Každý súbor sa zašifruje raz, na vašom počítači, a ten istý zašifrovaný obsah sa nahrá do dočasného priestoru každého poskytovateľa.",
      },
      {
        title: "Zapečaťte a získajte kód",
        text: "Zapečatenie je zadarmo. Dostanete archívny kód v tvare ZB-XXXX-XXXX-XXXX-XXXX a každý poskytovateľ zapíše svoju kópiu na pásku LTO uchovávanú offline.",
      },
      {
        title: "Obnovte, keď potrebujete",
        text: "Zadajte kód, vyberte poskytovateľa, z ktorého chcete obnoviť, a zaplaťte jeho poplatok za obnovu. Dáta si stiahnete v aplikácii, ktorá ich dešifruje na vašom počítači.",
      },
    ],
  },

  zk: {
    title: "Kľúč máte iba vy",
    intro:
      "Zero knowledge znamená, že váš archív je uložený bez toho, aby ho mohol čítať ktokoľvek iný. Šifrovanie prebieha na vašom počítači a kľúč aj archívny kód zostávajú u vás.",
    cols: [
      {
        title: "Čo vidí platforma",
        items: ["Vašu e-mailovú adresu a názov účtu", "Názov, veľkosť a stav trezoru", "Poskytovateľov, ktorých ste si vybrali, a platby (sumy, stav)"],
      },
      {
        title: "Čo vidí poskytovateľ",
        items: [
          "Identifikátory trezoru a jeho kópie",
          "Veľkosti a kontrolné súčty zašifrovaných dát",
          "Platby za svoju kópiu — nie vaše meno, váš e-mail ani názov trezoru",
        ],
      },
      {
        title: "Čo nevidí nikto okrem vás",
        items: ["Obsah vašich súborov", "Názvy súborov a štruktúru priečinkov", "Prístupovú frázu trezoru alebo tajný kľúč age", "Archívny kód, keď potvrdíte, že ste si ho uložili"],
      },
    ],
    keyTitle: "Kľúč je vo vašej starostlivosti",
    key:
      "Keďže kľúč nemá nikto iný, nikto ho ani nemôže obnoviť: bez prístupovej frázy trezoru (alebo súboru s kľúčom age) a archívneho kódu sa dáta nedajú otvoriť. Uložte ich na bezpečné miesto, oddelene od seba. Heslo k účtu si môžete kedykoľvek obnoviť.",
  },

  market: {
    title: "Poskytovatelia a ceny",
    intro:
      "Každý poskytovateľ si určuje vlastné ceny. Platíte raz, pri vytvorení, každému vybranému poskytovateľovi: dočasný priestor na obdobie nahrávania a archiváciu, oboje podľa zvolenej veľkosti. Za obnovu platíte len poskytovateľovi, z ktorého obnovujete. Medzi tým nič: žiadny poplatok za uloženie ani poplatok platforme.",
    summary: (n: number, c: number) =>
      `${n} ${pl(n, "schválený poskytovateľ", "schválení poskytovatelia", "schválených poskytovateľov")} v ${c} ${pl(c, "krajine", "krajinách", "krajinách")}`,
    fromArchive: "Archivácia",
    fromStaging: "Dočasný priestor",
    fromRestore: "Obnova",
    from: "od",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}deň`,
    unavailableTitle: "Aktuálny zoznam poskytovateľov nájdete v aplikácii",
    unavailable:
      "Verejný zoznam poskytovateľov sa teraz nepodarilo načítať. Každý poskytovateľ si určuje vlastné ceny; aplikácia zobrazuje aktuálny zoznam s cenami, krajinou, platobnými metódami a históriou každého poskytovateľa.",
    emptyTitle: "Zatiaľ nie sú uvedení žiadni poskytovatelia",
    empty: "Katalóg sa bude napĺňať, ako budú spoločnosti schvaľované. Ich ceny, krajiny a história sa zobrazia tu, priamo z katalógu.",
    emptyCta: "Máte spoločnosť s vybavením LTO? Staňte sa poskytovateľom",
    live: {
      updated: (time: string) => `Aktualizované o ${time}`,
      stale: (time: string) => `Zoznam sa nepodarilo obnoviť; zobrazujú sa údaje z ${time}.`,
      label: "Živé údaje z katalógu",
    },
    sortLabel: "Zoradiť podľa",
    sort: { price: "ceny", name: "názvu", country: "krajiny" },
    cols: {
      provider: "Poskytovateľ",
      country: "Krajina",
      archive: "Archivácia",
      staging: "Dočasný priestor",
      restore: "Obnova",
      methods: "Platba",
      history: "História",
    },
    method: { card: "Karta", bitcoin: "Bitcoin" },
    tier: { h24: "24 h", d7: "7 dní", d30: "30 dní" },
    tierLong: { h24: "do 24 hodín", d7: "do 7 dní", d30: "do 30 dní" },
    since: (d: string) => `od ${d}`,
    newProvider: "zatiaľ žiadne trezory",
    sealed: (s: string) => `zapečatené: ${s}`,
    verifications: (done: number, exp: number) => `mesačné overenia: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "žiadne incidenty" : `${n} ${pl(n, "incident", "incidenty", "incidentov")}`),
    details: "Podrobnosti",
    languages: "Jazyky",
    contact: "Kontakt",
    downloadDays: (d: number) => `Obnovené dáta si môžete stiahnuť počas ${d} ${pl(d, "dňa", "dní", "dní")}.`,
    incidentsTitle: "Zverejnené incidenty",
    copiesAffected: (n: number) => `${n} ${pl(n, "dotknutá kópia", "dotknuté kópie", "dotknutých kópií")}`,
    adminNote: "Poznámka platformy",
    showAll: (n: number) => `Zobraziť všetkých poskytovateľov (${n})`,
    showLess: "Zobraziť menej",
    rules: (p: P) => [
      "Každý vybraný poskytovateľ uchováva úplnú kópiu; každému platíte dočasný priestor a archiváciu podľa jeho vlastných cien.",
      "Archivácia sa účtuje podľa zvoleného priestoru, nie podľa toho, čo skutočne nahráte. Nevyužitý priestor sa nevracia.",
      "Zapečatenie je zadarmo. Ak potrebujete viac dní na nahrávanie, predĺžite dočasný priestor jednou platbou každému poskytovateľovi.",
      "Obnova sa účtuje podľa toho, čo ste zapečatili, a platí sa poskytovateľovi, z ktorého obnovujete.",
      p.min ? `Ceny v eurách. Každá platba má minimum ${p.min}. 1 TB = 1000 GB.` : "Ceny v eurách. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Rovnaké ceny ako v aplikácii, ktorá vám pred zaplatením ukáže presnú sumu pre každého poskytovateľa.",
  },

  calc: {
    title: "Kalkulačka",
    intro: (p: P) => `Zvoľte veľkosť, počet dní na nahrávanie a ${range(p, true)}.`,
    size: "Koľko priestoru?",
    sizeCustom: "Iná veľkosť, v GB",
    days: "Koľko dní na nahrávanie?",
    daysCustom: "Iný počet dní",
    daysUnit: (n: number) => `${n} ${pl(n, "deň", "dni", "dní")}`,
    providers: "Poskytovatelia",
    providerN: (n: number) => `Poskytovateľ ${n}`,
    add: "Pridať poskytovateľa",
    remove: "Odstrániť",
    dropped: (names: string) => `Poskytovateľ ${names} už nie je v katalógu, a preto bol odstránený z výpočtu.`,
    nowTitle: "Pri vytvorení jedna platba každému poskytovateľovi",
    stagingLine: (size: string, days: string) => `Dočasný priestor, ${size} × ${days}`,
    archiveLine: (size: string) => `Archivácia, ${size}`,
    payTo: (name: string) => `Platba poskytovateľovi ${name}`,
    total: "Spolu pri vytvorení",
    minApplied: (min: string) => `vrátane minima ${min} na platbu`,
    storeTitle: "Kým je na páske",
    storeLine: "Uloženie, ľubovoľne dlho",
    laterTitle: "Neskôr, len ak obnovujete — od jedného poskytovateľa podľa vášho výberu",
    restoreLine: (name: string) => `Obnova od poskytovateľa ${name}`,
    laterNote: "Obnova sa účtuje podľa toho, čo ste skutočne zapečatili. Tu predpokladáme, že ste zaplnili celý priestor.",
    gb: "GB",
  },

  transparency: {
    title: "Transparentnosť",
    paras: [
      "ZeroBunker nesľubuje „navždy“ — to nikto nemôže úprimne sľúbiť. Projekt sľubuje transparentný proces a šifrovanie zero knowledge a zapojené spoločnosti robia všetky primerané opatrenia, aby sa váš archív dal obnoviť, kým služba existuje.",
      "Pre nenahraditeľné dáta vždy odporúčame pravidlo 3-2-1: tri kópie, aspoň na dvoch typoch médií, z toho jedna na inom mieste. Kópie u poskytovateľov v rôznych krajinách pomáhajú; ZeroBunker zostáva doplnkovou kópiou, nie jedinou.",
    ],
    doTitle: "Čo projekt konkrétne robí",
    do: [
      "Schvaľuje každého poskytovateľa pred zaradením do zoznamu, keď jeho úložisko a platobná metóda prejdú automatickými kontrolami.",
      "Vyžaduje od každého poskytovateľa, aby každý mesiac potvrdil, že všetky pásky sú dostupné; poskytovateľ, ktorý to nepotvrdí včas, vypadne zo zoznamu, kým tak neurobí.",
      "Zverejňuje históriu každého poskytovateľa vrátane incidentov so stratou dát s verejným hlásením, ktoré poskytovateľ nemôže upraviť ani vymazať.",
      "Nedrží ničie peniaze a neúčtuje si žiadny poplatok: každá platba ide priamo poskytovateľovi.",
    ],
    termsLink: "Prečítať si obchodné podmienky",
  },

  become: {
    title: "Staňte sa poskytovateľom",
    intro:
      "Máte vybavenie LTO a chcete uchovávať archívy pre iných? V ZeroBunker si sami určujete ceny, platby dostávate priamo na vlastný účet a platforme neplatíte žiadny poplatok.",
    needTitle: "Čo potrebujete",
    needs: [
      "Možnosť zapisovať a čítať kazety LTO a miesto, kde ich uchováte offline.",
      "Úložisko kompatibilné s S3 pre dočasne nahrané dáta — napríklad Hetzner Object Storage alebo akúkoľvek inú službu kompatibilnú s S3.",
      "Aspoň jednu platobnú metódu: účet Stripe (pre karty) a/alebo bitcoinovú peňaženku (rozšírený verejný kľúč alebo adresu).",
      "Ochotu každý mesiac potvrdzovať, že všetky pásky sú dostupné, a otvorene priznať každú stratenú kópiu.",
    ],
    howTitle: "Ako sa prihlásiť",
    steps: [
      "Stiahnite si aplikáciu a vytvorte si účet poskytovateľa.",
      "Vyplňte svoj verejný profil: názov, krajinu, jazyky, kontakt a svoje ceny.",
      "Pripojte svoje úložisko a platobnú metódu; aplikácia ich automaticky overí.",
      "Odošlite žiadosť; platforma ju posúdi a buď vás schváli, alebo vám povie, čo chýba.",
    ],
    note: "Prístupové kľúče k úložisku, kľúč Stripe a kľúč Bitcoin sa ukladajú zašifrované a nezobrazujú sa nikomu, ani administrátorom platformy.",
    cta: "Stiahnuť aplikáciu",
  },

  openSource: {
    title: "Open source",
    text: "Kód servera aj desktopovej aplikácie je otvorený: sami si môžete overiť, ako sa dáta šifrujú, čo sa dostane k platforme a čo k poskytovateľom.",
    server: "Kód servera",
    desktop: "Kód desktopovej aplikácie",
    license: (l: string) => `Licencia: ${l}`,
  },

  downloads: {
    title: "Stiahnite si aplikáciu",
    intro: "Jedna desktopová aplikácia pre zákazníkov aj poskytovateľov: šifrovanie, nahrávanie, zapečatenie a obnova.",
    desktopTitle: "Desktop",
    storesTitle: "Obchody s aplikáciami",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon a Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Stiahnuť",
    open: "Otvoriť",
    soon: "Už čoskoro",
    note: "Inštalátory sa zverejňujú na GitHub Releases, v repozitári aplikácie. Zatiaľ nie sú podpísané certifikátom, takže váš operačný systém pri inštalácii zobrazí upozornenie.",
  },

  faq: {
    title: "Otázky",
    termsLink: "obchodné podmienky",
    items: (p: P) => [
      {
        q: "Kto drží moje peniaze?",
        a: "Nikto okrem poskytovateľa, ktorému platíte. Každá platba ide priamo poskytovateľovi: kartou cez jeho vlastný účet Stripe alebo v Bitcoine do jeho vlastnej peňaženky. Platforma peniaze neprijíma, nedrží ani nepresúva a neúčtuje si žiadny poplatok. Prípadné vrátenie peňazí robí poskytovateľ.",
      },
      {
        q: "Môžu poskytovatelia čítať moje dáta?",
        a: "Nie. Dostávajú iba dáta zašifrované na vašom počítači. Cez platformu poskytovateľ vidí identifikátory trezoru a jeho kópie a veľkosti a kontrolné súčty zašifrovaných dát — nie vaše meno, váš e-mail ani názov trezoru. Ak platíte kartou, poskytovateľ vo svojom účte Stripe vidí to, čo zadáte pri platbe.",
      },
      {
        q: "Čo ak poskytovateľ stratí pásku alebo zmizne?",
        a: "Poskytovateľ, ktorý stratí kópiu, ju musí priznať pri mesačnom overení: kópia sa označí ako stratená, dostanete e-mail a incident sa objaví vo verejnej histórii poskytovateľa. Poskytovateľ, ktorý nepotvrdí včas, vypadne zo zoznamu a nedostáva nové trezory. Kópie u ďalších vybraných poskytovateľov to neovplyvní — preto sa oplatí vybrať si dvoch alebo troch v rôznych krajinách.",
      },
      {
        q: "Ako sa poskytovatelia preverujú?",
        a: "Pred schválením aplikácia automaticky overí, že úložisko poskytovateľa funguje a jeho platobná metóda je platná, a administrátor platformy žiadosť schváli alebo zamietne. Po schválení musí poskytovateľ každý mesiac potvrdiť, že všetky pásky sú dostupné; toto potvrdenie je vlastným vyhlásením poskytovateľa — platforma pásky fyzicky nekontroluje. História — vykonané overenia a incidenty — je verejná a poskytovateľ ju nemôže vymazať.",
        terms: true,
      },
      {
        q: "Ako funguje platba v Bitcoine?",
        a: [
          p.bitcoinEnabled === false ? "Platba v Bitcoine na platforme momentálne nie je zapnutá; poskytovateľom, ktorí prijímajú karty, môžete zaplatiť kartou." : null,
          p.quoteMinutes
            ? `Ak poskytovateľ prijíma Bitcoin, aplikácia vám ukáže jednu z jeho adries a presnú sumu, platnú ${p.quoteMinutes} ${pl(p.quoteMinutes, "minútu", "minúty", "minút")}.`
            : "Ak poskytovateľ prijíma Bitcoin, aplikácia vám ukáže jednu z jeho adries a presnú sumu, platnú obmedzený čas.",
          p.confirmations
            ? `Platba sa potvrdí po ${p.confirmations} ${pl(p.confirmations, "potvrdení", "potvrdeniach", "potvrdeniach")} v sieti.`
            : null,
          "Nižšia suma alebo platba, ktorá príde po vypršaní platnosti, sa automaticky nepotvrdí: posúdi ju poskytovateľ. Transakcie v Bitcoine sú zo svojej podstaty verejné.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Prečo páska LTO?",
        a: "Magnetická páska je určená na archiváciu: kazety ležia na polici, odpojené od akejkoľvek siete, a hodia sa pre dáta, ktoré raz zapíšete a čítate zriedka. Preto za ňu neplatíte mesačne.",
      },
      {
        q: "Môžem po zapečatení pridať súbory?",
        a: "Nie. Zapečatený trezor sa už nikdy nemení. Pre nové dáta vytvoríte nový trezor.",
      },
      {
        q: "Čo ak nestihnem nahrávanie včas dokončiť?",
        a: "Dočasný priestor môžete v aplikácii predĺžiť jednou platbou každému poskytovateľovi. Ak vyprší, aplikácia vám ukáže, dokedy ho ešte môžete predĺžiť; potom sa nezapečatené dáta vymažú.",
      },
      {
        q: "Ako dlho trvá obnova?",
        a: "Každý poskytovateľ ponúka jeden alebo viac cieľových časov (napríklad 24 hodín, 7 alebo 30 dní) za rôzne ceny. Aplikácia vám pred zaplatením ukáže cieľový čas a cenu a pripravené dáta si môžete stiahnuť počas počtu dní, ktorý určí poskytovateľ.",
      },
      {
        q: "Dokážete obnoviť moje dáta, ak stratím prístupovú frázu trezoru?",
        a: "Nie. Prístupovú frázu trezoru ani váš kľúč nemá platforma ani poskytovatelia a bez nich sa dáta nedajú dešifrovať. To isté platí, ak stratíte archívny kód.",
      },
      {
        q: "Môžem trezor odovzdať niekomu inému?",
        a: "Áno. Zapečatený trezor sa dá v aplikácii previesť na iný účet ZeroBunker; kľúč a kód odovzdáte sami.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Kontakt",
    legal: "Právne informácie",
    terms: "Obchodné podmienky",
    privacy: "Zásady ochrany osobných údajov",
    operator: "Prevádzkovateľ platformy",
    legalNote: "Právne texty (obchodné podmienky, zásady ochrany osobných údajov) sú k dispozícii v rumunčine a angličtine.",
    openSource: "Zdrojový kód",
    repoServer: "Server",
    repoDesktop: "Desktopová aplikácia",
    repoWebsite: "Tento web",
    license: (l: string) => `Licencia ${l}`,
  },

  termsPage: {
    title: "Obchodné podmienky — ZeroBunker",
    description: "Obchodné podmienky ZeroBunker: platforma, nezávislí poskytovatelia a zákazníci, platby, archivácia a obnova.",
    back: "Späť na úvodnú stránku",
  },

  privacyPage: {
    title: "Zásady ochrany osobných údajov — ZeroBunker",
    description:
      "Aké údaje spracúva ZeroBunker a poskytovatelia, ktorých si vyberiete, prečo a ako dlho — a čo nevidí nikto: vaše súbory sa šifrujú priamo na vašom zariadení.",
  },

  legalLinks: { terms: "Obchodné podmienky", privacy: "Zásady ochrany osobných údajov" },
};

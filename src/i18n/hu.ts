/* Hungarian copy. Same shape as src/i18n/ro.ts. */
import { NB, type P } from "./shared";
import type { Content } from "./ro";

/** "1–3" when the limit is known, otherwise "egy vagy több" (the noun after it stays singular in Hungarian). */
const range = (p: P) => (p.maxProviders ? `1–${p.maxProviders}` : "egy vagy több");

export const hu: Content = {
  meta: {
    title: "ZeroBunker — nyílt projekt LTO-alapú hideg tároláshoz, független cégekkel",
    description:
      "A ZeroBunker nem tárolószolgáltató cég, hanem egy nyílt forráskódú projekt, független cégek jegyzékével. Te titkosítasz a saját eszközödön, te választod ki a cégeket, és mindegyik egy-egy másolatot őriz offline LTO-szalagon.",
    ogLocale: "hu_HU",
  },
  skip: "Ugrás a tartalomhoz",
  nav: {
    label: "Szakaszok",
    menu: "Menü",
    how: "Hogyan működik?",
    roles: "Ki mit csinál?",
    providers: "Szolgáltatók és árak",
    become: "Legyél szolgáltató",
    downloads: "Letöltés",
    faq: "GYIK",
  },
  theme: { label: "Téma", system: "Rendszerbeállítás szerint", light: "Világos", dark: "Sötét" },
  langSwitch: { label: "Nyelv", menu: "Nyelv kiválasztása" },
  ids: {
    how: "hogyan-mukodik",
    roles: "ki-mit-csinal",
    zk: "zero-knowledge",
    providers: "szolgaltatok",
    transparency: "atlathatosag",
    become: "legyel-szolgaltato",
    openSource: "open-source",
    downloads: "letoltes",
    faq: "gyik",
  },

  hero: {
    eyebrow: "Nyílt, elosztott projekt · Zero Knowledge Cold Storage",
    title: "Hideg tárolás LTO-szalagon, általad választott független cégeknél.",
    lead:
      "A ZeroBunker nem tárolószolgáltató cég. Ez egy nyílt projekt: nyílt forráskódú szoftver és egy jegyzék, amelyben független cégek — mindegyik saját eszközökkel, országgal, árakkal és fizetési számlákkal — őrzik az archívumaid másolatait, a saját eszközödön titkosítva.",
    lead2: (p: P) =>
      `Kiválasztasz ${range(p)} céget, és mindegyik teljes másolatot őriz. Nincs központi cég, amely az összes archívumot vagy a pénzt kezelné: minden másolat és minden fizetés közvetlenül az általad választott céghez kerül. Nincs havi előfizetés.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Jelenleg a jegyzékben: ${p.providerCount} jóváhagyott cég ${p.countryCount} országban.`
        : p.listState === "empty"
          ? "A jegyzékben még nincs jóváhagyott cég; ahogy a cégeket jóváhagyják, úgy bővül."
          : null,
    statusLink: "A jegyzék megtekintése",
    ctaDownload: "Az alkalmazás letöltése",
    ctaProviders: "Szolgáltatók és árak",
    card: {
      title: "Hogyan fizetsz?",
      inLabel: "Betároláskor",
      inNote: "ideiglenes tárhely + archiválás, egyszer",
      storeLabel: "Amíg a szalagon van",
      storeNote: "nincs havi vagy éves díj",
      outLabel: "Kivételkor",
      outNote: "visszaállítás, csak ha szükséged van rá",
      perTb: `/${NB}TB`,
      perMonth: "/ hónap",
      from: "min.",
      fromArchive: "archiválás",
      fromRestore: "visszaállítás",
      foot: (p: P) =>
        p.from
          ? `Az árakat minden cég maga határozza meg; ezek a jelenlegi jegyzék legalacsonyabb árai. Ehhez jön a feltöltés idejére az ideiglenes tárhely, már ${p.from.staging}${NB}/${NB}TB${NB}/${NB}nap ártól.`
          : p.listState === "empty"
            ? "Minden cég maga határozza meg az árait; a jegyzékben még nem szerepel egy cég sem."
            : "Minden cég maga határozza meg az árait. Az aktuális jegyzéket az árakkal együtt az alkalmazásban látod.",
      noFee: "A projekt nem számol fel díjat.",
    },
  },

  roles: {
    title: "Ki mit csinál?",
    intro: "A ZeroBunkerben három szereplő van. Egyikük sem kezeli egymaga mindenki archívumát és pénzét.",
    cards: (p: P) => [
      {
        title: "A ZeroBunker projekt",
        sub: "a szoftver és a jegyzék",
        does: [
          p.license
            ? `Közzéteszi a nyílt forráskódú szoftvert ${p.license} licenc alatt: a szervert és az asztali alkalmazást.`
            : "Közzéteszi a nyílt forráskódú szoftvert: a szervert és az asztali alkalmazást.",
          "Működteti a cégek nyilvános jegyzékét, és minden céget jóváhagy, mielőtt az megjelenne benne.",
          "Betartatja a havi ellenőrzés szabályát, és közzéteszi minden cég előzményeit, az incidenseket is beleértve.",
          "Tárolja a fiókodat és a széfjeid nyilvántartását anélkül, hogy a tartalmukat el tudná olvasni.",
        ],
        not: "Nem őriz szalagokat, nem fogad fizetéseket, és nem számol fel díjat.",
      },
      {
        title: "A részt vevő cégek",
        sub: "a tárolószolgáltatók",
        does: [
          "Független vállalkozások, mindegyik saját LTO-eszközökkel, országgal, tárhellyel, árakkal és fizetési számlákkal (kártya a Stripe-on keresztül és/vagy Bitcoin).",
          "Mindegyik teljes másolatot őriz az őt választó széfekről: fogadja a titkosított adatokat, szalagra írja és offline tárolja őket.",
          "Közvetlenül fogadja a fizetéseket, és elvégzi a visszaállításokat.",
          "Havonta megerősíti, hogy minden szalag elérhető; ellenkező esetben kikerül a jegyzékből.",
        ],
        not: "Nem tudja elolvasni az adatokat, és a platformon keresztül nem kapja meg sem a nevedet, sem a széf nevét.",
      },
      {
        title: "Te, az ügyfél",
        sub: "a kulcs nálad marad",
        does: [
          "Az adatokat a saját számítógépeden titkosítod, az alkalmazásban.",
          `Kiválasztasz ${range(p)} céget, ideális esetben különböző országokban.`,
          "Minden cégnek közvetlenül fizetsz, egyszer, a létrehozáskor; visszaállításért csak annak a cégnek, amelyiktől visszaállítasz.",
          "Te őrzöd a széf jelmondatát és az archívumkódot.",
        ],
        not: "A jelmondatod és a kódod nélkül senki sem tudja megnyitni az adatokat.",
      },
    ],
    join: "LTO-eszközökkel rendelkező céged van? Legyél szolgáltató",
  },

  benefitsTitle: "Miért elosztott projekt?",
  facts: (p: P) => [
    {
      title: "Nincs egyetlen cég középen",
      text: `Válassz ${range(p)} céget; mindegyik teljes másolatot őriz, a saját országában, a saját kazettáin. Ha az egyik kiesik, a többieknél lévő másolatokat ez nem érinti.`,
    },
    { title: "Titkosítás a saját eszközödön", text: "Az alkalmazás az age eszközzel titkosítja a fájljaidat, mielőtt azok elhagynák a számítógépedet. Sem a cégek, sem a projekt nem tudja elolvasni őket." },
    { title: "LTO-szalag, offline", text: "Minden másolat LTO-kazettákra kerül, amelyeket minden hálózattól leválasztva tárolnak." },
    { title: "Nincs ismétlődő költség, nincs díj", text: "Egyszer fizetsz, a létrehozáskor, közvetlenül minden cégnek. Nincs havidíj; a projekt semmit sem von le a fizetésből." },
    { title: "Nyilvános előzmények", text: "Minden cégnek nyilvános előzményei vannak: mióta archivál, mennyit zárt le, a havi ellenőrzések és az incidensek, jelentéssel együtt." },
    {
      title: "Nyílt forráskód",
      text: p.license
        ? `A szerver és az asztali alkalmazás nyílt forráskódú (${p.license}). Pontosan ellenőrizheted, mit csinál mindkettő.`
        : "A szerver és az asztali alkalmazás nyílt forráskódú. Pontosan ellenőrizheted, mit csinál mindkettő.",
    },
  ],

  how: {
    title: "Hogyan működik?",
    intro: "Minden az asztali alkalmazásban történik, amely ugyanaz az ügyfeleknek és a szolgáltatóknak.",
    steps: (p: P) => [
      {
        title: "Válaszd ki a tárhelyet és a kulcsot",
        text: "Add meg, mennyi ideiglenes tárhelyre van szükséged és hány napot szeretnél a feltöltésre, majd a széf kulcsát: egy jelmondatot vagy egy saját age-kulcsot. A jelmondat soha nem hagyja el a számítógépedet.",
      },
      {
        title: "Válaszd ki a cégeket",
        text: `A nyilvános jegyzékből válassz ${range(p)} szolgáltatót — független cégeket: mindegyiknél látod az országot, az árakat, a fizetési módokat és az előzményeket. Mindegyik teljes másolatot fog őrizni.`,
      },
      {
        title: "Fizess minden szolgáltatónak",
        text: "Minden kiválasztott szolgáltatónak egy fizetés, közvetlenül a számlájára, kártyával vagy Bitcoinban: ideiglenes tárhely és archiválás, a választott méret alapján számolva. A széf akkor nyílik meg, amikor mindegyik ki van fizetve.",
      },
      {
        title: "Az alkalmazás titkosít és feltölt",
        text: "Minden fájl egyszer, a számítógépeden titkosítódik, és ugyanaz a titkosított tartalom kerül fel minden szolgáltató ideiglenes tárhelyére.",
      },
      {
        title: "Zárd le, és megkapod a kódot",
        text: "A lezárás ingyenes. Kapsz egy ZB-XXXX-XXXX-XXXX-XXXX formátumú archívumkódot, és minden szolgáltató LTO-szalagra írja a saját másolatát, amelyet offline tárol.",
      },
      {
        title: "Állítsd vissza, amikor szükséged van rá",
        text: "Add meg a kódot, válaszd ki a szolgáltatót, amelyiktől vissza szeretnél állítani, és fizesd ki a visszaállítási díját. Az adatokat az alkalmazásban töltöd le, amely a számítógépeden visszafejti őket.",
      },
    ],
  },

  zk: {
    title: "Csak nálad van a kulcs",
    intro:
      "A zero knowledge azt jelenti, hogy az archívumodat úgy tárolják, hogy rajtad kívül senki sem tudja elolvasni. A titkosítás a számítógépeden történik, a kulcs és az archívumkód pedig nálad marad.",
    cols: [
      {
        title: "Amit a platform lát",
        items: ["Az e-mail-címedet és a fiókod nevét", "A széf nevét, méretét és állapotát", "Az általad választott szolgáltatókat és a fizetéseket (összegek, állapot)"],
      },
      {
        title: "Amit egy szolgáltató lát",
        items: [
          "A széf és a nála lévő másolat azonosítóit",
          "A titkosított adatok méretét és ellenőrzőösszegeit",
          "A saját másolatáért kapott fizetéseket — a nevedet, az e-mail-címedet és a széf nevét nem",
        ],
      },
      {
        title: "Amit rajtad kívül senki sem lát",
        items: ["A fájljaid tartalmát", "A fájlneveket és a mappaszerkezetet", "A széf jelmondatát vagy a titkos age-kulcsodat", "Az archívumkódot, miután megerősítetted, hogy elmentetted"],
      },
    ],
    keyTitle: "A kulcsra te vigyázol",
    key:
      "Mivel senki másnál nincs meg a kulcs, senki sem tudja újra előállítani: a széf jelmondata (vagy az age-kulcsfájl) és az archívumkód nélkül az adatok nem nyithatók meg. Tartsd őket biztonságos helyen, egymástól külön. A fiókod jelszavát bármikor visszaállíthatod.",
  },

  market: {
    title: "Szolgáltatók és árak",
    intro:
      "Minden szolgáltató maga határozza meg az árait. Egyszer fizetsz, a létrehozáskor, minden kiválasztott szolgáltatónak: az ideiglenes tárhelyért a feltöltés idejére és az archiválásért, mindkettőt a választott méret alapján. Visszaállításért csak annak a szolgáltatónak fizetsz, amelyiktől visszaállítasz. Közben semmit: se tárolási díj, se platformdíj.",
    summary: (n: number, c: number) => `${n} jóváhagyott szolgáltató ${c} országban`,
    fromArchive: "Archiválás",
    fromStaging: "Ideiglenes tárhely",
    fromRestore: "Visszaállítás",
    from: "min.",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}nap`,
    unavailableTitle: "A szolgáltatók aktuális listáját az alkalmazásban látod",
    unavailable:
      "A szolgáltatók nyilvános listáját most nem sikerült betölteni. Minden szolgáltató maga határozza meg az árait; az alkalmazás a naprakész listát mutatja, minden szolgáltató áraival, országával, fizetési módjaival és előzményeivel.",
    emptyTitle: "Még nincs szolgáltató a listán",
    empty: "A jegyzék a cégek jóváhagyásával bővül. Áraik, országaik és előzményeik itt jelennek majd meg, közvetlenül a jegyzékből.",
    emptyCta: "LTO-eszközökkel rendelkező céged van? Legyél szolgáltató",
    live: {
      updated: (time: string) => `Frissítve: ${time}`,
      stale: (time: string) => `Nem sikerült frissíteni a listát; a megjelenített adatok időpontja: ${time}.`,
      label: "Élő adatok a jegyzékből",
    },
    sortLabel: "Rendezés",
    sort: { price: "ár szerint", name: "név szerint", country: "ország szerint" },
    cols: {
      provider: "Szolgáltató",
      country: "Ország",
      archive: "Archiválás",
      staging: "Ideiglenes tárhely",
      restore: "Visszaállítás",
      methods: "Fizetés",
      history: "Előzmények",
    },
    method: { card: "Kártya", bitcoin: "Bitcoin" },
    tier: { h24: "24 óra", d7: "7 nap", d30: "30 nap" },
    tierLong: { h24: "24 órán belül", d7: "7 napon belül", d30: "30 napon belül" },
    since: (d: string) => `${d} óta`,
    newProvider: "még nincs széfje",
    sealed: (s: string) => `${s} lezárva`,
    verifications: (done: number, exp: number) => `havi ellenőrzések: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "nincs incidens" : `${n} incidens`),
    details: "Részletek",
    languages: "Nyelvek",
    contact: "Kapcsolat",
    downloadDays: (d: number) => `A visszaállított adatok ${d} napig tölthetők le.`,
    incidentsTitle: "Közzétett incidensek",
    copiesAffected: (n: number) => `${n} érintett másolat`,
    adminNote: "A platform megjegyzése",
    showAll: (n: number) => `Az összes szolgáltató megjelenítése (${n})`,
    showLess: "Kevesebb megjelenítése",
    rules: (p: P) => [
      "Minden kiválasztott szolgáltató teljes másolatot őriz; mindegyiknek a saját árain fizeted az ideiglenes tárhelyet és az archiválást.",
      "Az archiválás díja a választott tárhely alapján számolódik, nem a ténylegesen feltöltött mennyiség alapján. A ki nem használt tárhely árát nem térítik vissza.",
      "A lezárás ingyenes. Ha több napra van szükséged a feltöltéshez, meghosszabbítod az ideiglenes tárhelyet, minden szolgáltatónak egy-egy fizetéssel.",
      "A visszaállítás díja a lezárt mennyiség alapján számolódik, és annak a szolgáltatónak fizeted, amelyiktől visszaállítasz.",
      p.min ? `Az árak euróban értendők. Minden fizetés minimális összege ${p.min}. 1 TB = 1000 GB.` : "Az árak euróban értendők. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Ugyanazok az árak, mint az alkalmazásban, amely fizetés előtt minden szolgáltatónál megmutatja a pontos összeget.",
  },

  calc: {
    title: "Kalkulátor",
    intro: (p: P) => `Válaszd ki a méretet, a feltöltési napok számát és ${range(p)} szolgáltatót.`,
    size: "Mennyi tárhely kell?",
    sizeCustom: "Egyéb méret, GB-ban",
    days: "Hány nap kell a feltöltéshez?",
    daysCustom: "Egyéb napszám",
    daysUnit: (n: number) => `${n} nap`,
    providers: "Szolgáltatók",
    providerN: (n: number) => `${n}. szolgáltató`,
    add: "Szolgáltató hozzáadása",
    remove: "Eltávolítás",
    dropped: (names: string) => `${names} már nem szerepel a jegyzékben, ezért kikerült a számításból.`,
    nowTitle: "Létrehozáskor minden szolgáltatónak egy fizetés",
    stagingLine: (size: string, days: string) => `Ideiglenes tárhely, ${size} × ${days}`,
    archiveLine: (size: string) => `Archiválás, ${size}`,
    payTo: (name: string) => `Fizetés – ${name}`,
    total: "Összesen a létrehozáskor",
    minApplied: (min: string) => `tartalmazza a fizetésenkénti ${min} minimumot`,
    storeTitle: "Amíg a szalagon van",
    storeLine: "Tárolás, bármeddig",
    laterTitle: "Később, csak ha visszaállítasz — egy általad választott szolgáltatótól",
    restoreLine: (name: string) => `Visszaállítás – ${name}`,
    laterNote: "A visszaállítás díja a ténylegesen lezárt mennyiség alapján számolódik. Itt azzal számolunk, hogy a teljes tárhelyet kitöltötted.",
    gb: "GB",
  },

  transparency: {
    title: "Átláthatóság",
    paras: [
      "A ZeroBunker nem ígér „örökkévalóságot” — ezt senki sem ígérheti meg őszintén. A projekt átlátható folyamatot és zero knowledge titkosítást ígér, a részt vevő cégek pedig minden észszerű intézkedést megtesznek azért, hogy az archívumod visszaállítható legyen, amíg a szolgáltatás létezik.",
      "Pótolhatatlan adatokhoz mindig a 3-2-1 szabályt javasoljuk: három másolat, legalább kétféle adathordozón, ebből egy másik helyszínen. A különböző országokban működő szolgáltatóknál lévő másolatok segítenek; a ZeroBunker egy további másolat marad, nem az egyetlen.",
    ],
    doTitle: "Mit tesz a projekt konkrétan?",
    do: [
      "Minden szolgáltatót jóváhagy, mielőtt felkerülne a listára, miután a tárhelye és a fizetési módja átment az automatikus ellenőrzéseken.",
      "Minden szolgáltatótól megköveteli, hogy havonta megerősítse: minden szalag elérhető; az a szolgáltató, amely ezt nem teszi meg időben, lekerül a listáról, amíg meg nem teszi.",
      "Közzéteszi minden szolgáltató előzményeit, beleértve az adatvesztési incidenseket is nyilvános jelentéssel, amelyet a szolgáltató nem szerkeszthet és nem törölhet.",
      "Senki pénzét nem kezeli, és nem számol fel díjat: minden fizetés közvetlenül a szolgáltatóhoz kerül.",
    ],
    termsLink: "Az általános szerződési feltételek elolvasása",
  },

  become: {
    title: "Legyél szolgáltató",
    intro:
      "Van LTO-eszközöd, és szívesen őriznél archívumokat másoknak? A ZeroBunkerben magad határozod meg az áraidat, a fizetések közvetlenül a saját számládra érkeznek, és a platformnak nem fizetsz díjat.",
    needTitle: "Mire van szükséged?",
    needs: [
      "LTO-kazetták írására és olvasására való képességre, valamint egy helyre, ahol offline tárolhatod őket.",
      "S3-kompatibilis tárhelyre az ideiglenesen feltöltött adatokhoz — például Hetzner Object Storage vagy bármely más S3-kompatibilis szolgáltatás.",
      "Legalább egy fizetési módra: egy Stripe-fiókra (kártyákhoz) és/vagy egy Bitcoin-tárcára (kiterjesztett nyilvános kulcs vagy cím).",
      "Hajlandóságra, hogy havonta megerősítsd, hogy minden szalag elérhető, és nyíltan bejelents minden elveszett másolatot.",
    ],
    howTitle: "Hogyan jelentkezhetsz?",
    steps: [
      "Töltsd le az alkalmazást, és hozz létre egy szolgáltatói fiókot.",
      "Töltsd ki a nyilvános profilodat: név, ország, nyelvek, elérhetőség és az áraid.",
      "Csatlakoztasd a tárhelyedet és a fizetési módodat; az alkalmazás automatikusan ellenőrzi őket.",
      "Küldd be a jelentkezésedet; a platform elbírálja, és jóváhagy, vagy jelzi, mi hiányzik.",
    ],
    note: "A tárhely-hozzáférési kulcsokat, a Stripe-kulcsot és a Bitcoin-kulcsot titkosítva tároljuk, és senkinek sem jelenítjük meg, a platform adminisztrátorainak sem.",
    cta: "Az alkalmazás letöltése",
  },

  openSource: {
    title: "Nyílt forráskód",
    text: "A szerver és az asztali alkalmazás kódja nyílt: magad ellenőrizheted, hogyan titkosítódnak az adatok, mi jut el a platformhoz és mi a szolgáltatókhoz.",
    server: "A szerver kódja",
    desktop: "Az asztali alkalmazás kódja",
    license: (l: string) => `Licenc: ${l}`,
  },

  downloads: {
    title: "Az alkalmazás letöltése",
    intro: "Egyetlen asztali alkalmazás ügyfeleknek és szolgáltatóknak: titkosítás, feltöltés, lezárás és visszaállítás.",
    desktopTitle: "Asztali gép",
    storesTitle: "Alkalmazásboltok",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon és Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Letöltés",
    open: "Megnyitás",
    soon: "Hamarosan",
    note: "A telepítőket a GitHub Releases oldalon tesszük közzé, az alkalmazás tárolójában. Jelenleg nincsenek kódaláírással ellátva, ezért az operációs rendszered figyelmeztetést jelenít meg a telepítéskor.",
  },

  faq: {
    title: "Kérdések",
    termsLink: "általános szerződési feltételek",
    items: (p: P) => [
      {
        q: "Kinél van a pénzem?",
        a: "Senkinél, csak annál a szolgáltatónál, amelyiknek fizetsz. Minden fizetés közvetlenül a szolgáltatóhoz kerül: kártyával a saját Stripe-fiókján keresztül, vagy Bitcoinban a saját tárcájába. A platform nem fogad, nem tart és nem mozgat pénzt, és nem számol fel díjat. Az esetleges visszatérítéseket a szolgáltató intézi.",
      },
      {
        q: "Elolvashatják a szolgáltatók az adataimat?",
        a: "Nem. Csak a számítógépeden titkosított adatokat kapják meg. A platformon keresztül a szolgáltató a széf és a nála lévő másolat azonosítóit, valamint a titkosított adatok méretét és ellenőrzőösszegeit látja — a nevedet, az e-mail-címedet és a széf nevét nem. Ha kártyával fizetsz, a szolgáltató a saját Stripe-fiókjában látja azt, amit fizetéskor megadsz.",
      },
      {
        q: "Mi történik, ha egy szolgáltató elveszít egy szalagot vagy eltűnik?",
        a: "Ha egy szolgáltató elveszít egy másolatot, ezt a havi ellenőrzéskor be kell jelentenie: a másolat elveszettként lesz megjelölve, te e-mailt kapsz, az incidens pedig megjelenik a szolgáltató nyilvános előzményei között. Az a szolgáltató, amely nem erősít meg időben, lekerül a listáról, és nem kap új széfeket. A többi kiválasztott szolgáltatódnál lévő másolatokat ez nem érinti — ezért érdemes kettőt vagy hármat választani, különböző országokban.",
      },
      {
        q: "Hogyan ellenőrzik a szolgáltatókat?",
        a: "A jóváhagyás előtt az alkalmazás automatikusan ellenőrzi, hogy a szolgáltató tárhelye működik-e és a fizetési módja érvényes-e, a platform egyik adminisztrátora pedig jóváhagyja vagy elutasítja a jelentkezést. A jóváhagyás után a szolgáltatónak havonta meg kell erősítenie, hogy minden szalag elérhető; ez a megerősítés a szolgáltató saját nyilatkozata — a platform fizikailag nem vizsgálja meg a szalagokat. Az előzmények — az elvégzett ellenőrzések és az incidensek — nyilvánosak, és a szolgáltató nem törölheti őket.",
        terms: true,
      },
      {
        q: "Hogyan működik a Bitcoinnal való fizetés?",
        a: [
          p.bitcoinEnabled === false ? "A Bitcoinnal való fizetés jelenleg nincs engedélyezve a platformon; a kártyát elfogadó szolgáltatóknak kártyával fizethetsz." : null,
          p.quoteMinutes
            ? `Ha a szolgáltató elfogad Bitcoint, az alkalmazás megmutatja a szolgáltató egyik címét és a pontos összeget, amely ${p.quoteMinutes} percig érvényes.`
            : "Ha a szolgáltató elfogad Bitcoint, az alkalmazás megmutatja a szolgáltató egyik címét és a pontos összeget, amely korlátozott ideig érvényes.",
          p.confirmations ? `A fizetés ${p.confirmations} hálózati megerősítés után számít jóváhagyottnak.` : null,
          "A kisebb összeg vagy a lejárat után érkező fizetés nem hagyódik jóvá automatikusan: a szolgáltató vizsgálja meg. A Bitcoin-tranzakciók természetüknél fogva nyilvánosak.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Miért LTO-szalag?",
        a: "A mágnesszalagot archiválásra tervezték: a kazetták polcon állnak, minden hálózattól leválasztva, és olyan adatokhoz illenek, amelyeket egyszer írsz meg és ritkán olvasol. Ezért nem kell érte havonta fizetned.",
      },
      {
        q: "Hozzáadhatok fájlokat a lezárás után?",
        a: "Nem. Egy lezárt széf soha többé nem változik. Az új adatokhoz új széfet hozol létre.",
      },
      {
        q: "Mi van, ha nem fejezem be időben a feltöltést?",
        a: "Az ideiglenes tárhelyet meghosszabbíthatod az alkalmazásból, minden szolgáltatónak egy-egy fizetéssel. Ha lejár, az alkalmazás megmutatja, meddig hosszabbíthatod még meg; ezután a le nem zárt adatok törlődnek.",
      },
      {
        q: "Mennyi ideig tart egy visszaállítás?",
        a: "Minden szolgáltató egy vagy több célidőt kínál (például 24 óra, 7 vagy 30 nap), eltérő árakon. Az alkalmazás fizetés előtt megmutatja a célidőt és az árat, az előkészített adatok pedig a szolgáltató által meghatározott számú napig tölthetők le.",
      },
      {
        q: "Vissza tudjátok állítani az adataimat, ha elvesztem a széf jelmondatát?",
        a: "Nem. Sem a platformnál, sem a szolgáltatóknál nincs meg a széf jelmondata vagy a kulcsod, és ezek nélkül az adatok nem fejthetők vissza. Ugyanez érvényes, ha az archívumkódot veszíted el.",
      },
      {
        q: "Átadhatok egy széfet valaki másnak?",
        a: "Igen. Egy lezárt széf az alkalmazásból átruházható egy másik ZeroBunker-fiókra; a kulcsot és a kódot magad adod át.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Kapcsolat",
    legal: "Jogi információk",
    terms: "Általános szerződési feltételek",
    privacy: "Adatvédelmi szabályzat",
    operator: "A platform üzemeltetője",
    legalNote: "A jogi szövegek (általános szerződési feltételek, adatvédelmi szabályzat) román és angol nyelven érhetők el.",
    openSource: "Forráskód",
    repoServer: "Szerver",
    repoDesktop: "Asztali alkalmazás",
    repoWebsite: "Ez a weboldal",
    license: (l: string) => `${l} licenc`,
  },

  termsPage: {
    title: "Általános szerződési feltételek — ZeroBunker",
    description: "A ZeroBunker általános szerződési feltételei: a platform, a független szolgáltatók és az ügyfelek, fizetések, archiválás és visszaállítás.",
    back: "Vissza a kezdőlapra",
  },

  privacyPage: {
    title: "Adatvédelmi szabályzat — ZeroBunker",
    description:
      "Milyen adatokat kezel a ZeroBunker és az általad választott szolgáltatók, miért és mennyi ideig — és mit nem lát senki: a fájljaid a saját eszközödön titkosítódnak.",
  },

  legalLinks: { terms: "Általános szerződési feltételek", privacy: "Adatvédelmi szabályzat" },
};

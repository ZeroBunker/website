/* Polish copy. Same shape as src/i18n/ro.ts. */
import { NB, plural, type P } from "./shared";
import type { Content } from "./ro";

const pluralRules = new Intl.PluralRules("pl");

/** Polish has three integer plural forms: 1 → one, 2–4 / 22–24… → few, everything else → many. */
const pick = (n: number, one: string, few: string, many: string) => {
  const r = pluralRules.select(n);
  return r === "one" ? one : r === "few" ? few : many;
};

/**
 * "od 1 do 3 firm" when the limit is known, otherwise a phrase without a number.
 * The phrase includes the noun (genitive plural): "jedną lub więcej firm" (company, default),
 * "jednego lub więcej dostawców" (provider, provider = true).
 */
const range = (p: P, provider = false) =>
  p.maxProviders
    ? `od 1 do ${p.maxProviders} ${provider ? "dostawców" : "firm"}`
    : provider
      ? "jednego lub więcej dostawców"
      : "jedną lub więcej firm";

export const pl: Content = {
  meta: {
    title: "ZeroBunker — otwarty projekt zimnego przechowywania danych na taśmach LTO, z niezależnymi firmami",
    description:
      "ZeroBunker nie jest firmą zajmującą się przechowywaniem danych: to projekt open source z katalogiem niezależnych firm. Szyfrujesz dane na swoim urządzeniu, wybierasz firmy, a każda z nich przechowuje kopię offline na taśmie LTO.",
    ogLocale: "pl_PL",
  },
  skip: "Przejdź do treści",
  nav: {
    label: "Sekcje",
    menu: "Menu",
    how: "Jak to działa",
    roles: "Kto co robi",
    providers: "Dostawcy i ceny",
    become: "Zostań dostawcą",
    downloads: "Pobierz",
    faq: "FAQ",
  },
  theme: { label: "Motyw", system: "Jak w systemie", light: "Jasny", dark: "Ciemny" },
  langSwitch: { label: "Język", menu: "Wybierz język" },
  ids: {
    how: "jak-to-dziala",
    roles: "kto-co-robi",
    zk: "zero-knowledge",
    providers: "dostawcy",
    transparency: "przejrzystosc",
    become: "zostan-dostawca",
    openSource: "open-source",
    downloads: "pobierz",
    faq: "faq",
  },

  hero: {
    eyebrow: "Otwarty, rozproszony projekt · Zero Knowledge Cold Storage",
    title: "Zimne przechowywanie danych na taśmach LTO, u niezależnych firm, które wybierasz.",
    lead:
      "ZeroBunker nie jest firmą zajmującą się przechowywaniem danych. To otwarty projekt: oprogramowanie open source i katalog, w którym niezależne firmy – każda z własnym sprzętem, krajem, cenami i kontami płatniczymi – przechowują kopie Twoich archiwów, zaszyfrowanych na Twoim własnym urządzeniu.",
    lead2: (p: P) =>
      `Wybierasz ${range(p)}, a każda z nich przechowuje pełną kopię. Nie ma centralnej firmy, która trzymałaby wszystkie archiwa czy pieniądze: każda kopia i każda płatność trafia bezpośrednio do wybranej przez Ciebie firmy. Bez miesięcznego abonamentu.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Obecnie w katalogu: ${p.providerCount} ${pick(p.providerCount, "zatwierdzona firma", "zatwierdzone firmy", "zatwierdzonych firm")} w ${p.countryCount} ${plural(p.countryCount, "kraju", "krajach")}.`
        : p.listState === "empty"
          ? "W katalogu nie ma jeszcze zatwierdzonych firm; będzie się zapełniał w miarę ich zatwierdzania."
          : null,
    statusLink: "Zobacz katalog",
    ctaDownload: "Pobierz aplikację",
    ctaProviders: "Zobacz dostawców i ceny",
    card: {
      title: "Jak płacisz",
      inLabel: "Na wejściu",
      inNote: "przestrzeń tymczasowa + archiwizacja, jednorazowo",
      storeLabel: "Gdy dane leżą na taśmie",
      storeNote: "bez opłat miesięcznych i rocznych",
      outLabel: "Na wyjściu",
      outNote: "przywrócenie danych, tylko gdy jest potrzebne",
      perTb: `/${NB}TB`,
      perMonth: "/ miesiąc",
      from: "od",
      fromArchive: "archiwizacja",
      fromRestore: "przywracanie",
      foot: (p: P) =>
        p.from
          ? `Ceny ustala każda firma; podajemy najniższe w obecnym katalogu. Do tego przestrzeń tymczasowa na czas wysyłania, od ${p.from.staging}${NB}/${NB}TB${NB}/${NB}dzień.`
          : p.listState === "empty"
            ? "Każda firma ustala własne ceny; w katalogu nie ma jeszcze żadnej firmy."
            : "Każda firma ustala własne ceny. Aktualny katalog z cenami jest dostępny w aplikacji.",
      noFee: "Projekt nie pobiera żadnej prowizji.",
    },
  },

  roles: {
    title: "Kto co robi",
    intro: "ZeroBunker ma trzy strony. Żadna z nich nie trzyma sama archiwów i pieniędzy wszystkich.",
    cards: (p: P) => [
      {
        title: "Projekt ZeroBunker",
        sub: "oprogramowanie i katalog",
        does: [
          p.license
            ? `Publikuje oprogramowanie open source na licencji ${p.license}: serwer i aplikację desktopową.`
            : "Publikuje oprogramowanie open source: serwer i aplikację desktopową.",
          "Prowadzi publiczny katalog firm i zatwierdza każdą firmę, zanim się w nim pojawi.",
          "Pilnuje zasady comiesięcznej weryfikacji i publikuje historię każdej firmy, łącznie z incydentami.",
          "Utrzymuje Twoje konto i wpisy dotyczące Twoich sejfów, bez możliwości odczytania ich zawartości.",
        ],
        not: "Nie przechowuje taśm, nie przyjmuje płatności i nie pobiera prowizji.",
      },
      {
        title: "Firmy uczestniczące",
        sub: "dostawcy przechowywania",
        does: [
          "Niezależne firmy, każda z własnym sprzętem LTO, krajem, przestrzenią dyskową, cenami i kontami płatniczymi (karty przez Stripe i/lub Bitcoin).",
          "Każda przechowuje pełną kopię sejfów, które ją wybrały: odbiera zaszyfrowane dane, zapisuje je na taśmie i przechowuje offline.",
          "Otrzymuje płatności bezpośrednio i wykonuje przywracanie danych.",
          "Co miesiąc potwierdza, że wszystkie taśmy są dostępne; w przeciwnym razie wypada z katalogu.",
        ],
        not: "Nie może odczytać danych i nie otrzymuje przez platformę Twojego imienia i nazwiska ani nazwy sejfu.",
      },
      {
        title: "Ty, klient",
        sub: "klucz zostaje u Ciebie",
        does: [
          "Szyfrujesz dane na swoim komputerze, w aplikacji.",
          `Wybierasz ${range(p)}, najlepiej w różnych krajach.`,
          "Płacisz każdej firmie bezpośrednio, jednorazowo przy tworzeniu sejfu; za przywrócenie – tylko firmie, z której przywracasz dane.",
          "Przechowujesz frazę hasła sejfu i kod archiwum.",
        ],
        not: "Bez Twojej frazy hasła i kodu nikt nie otworzy danych.",
      },
    ],
    join: "Prowadzisz firmę ze sprzętem LTO? Zostań dostawcą",
  },

  benefitsTitle: "Dlaczego projekt rozproszony",
  facts: (p: P) => [
    {
      title: "Żadnej pojedynczej firmy pośrodku",
      text: `Wybierz ${range(p)}; każda przechowuje pełną kopię we własnym kraju, na własnych kasetach. Jeśli jedna się wycofa, nie ma to wpływu na kopie u pozostałych.`,
    },
    { title: "Szyfrowane na Twoim urządzeniu", text: "Aplikacja szyfruje Twoje pliki narzędziem age, zanim opuszczą Twój komputer. Ani firmy, ani projekt nie mogą ich odczytać." },
    { title: "Taśma LTO, offline", text: "Każda kopia jest zapisywana na kasetach LTO przechowywanych bez połączenia z jakąkolwiek siecią." },
    { title: "Bez kosztów cyklicznych, bez prowizji", text: "Płacisz raz, przy tworzeniu sejfu, bezpośrednio każdej firmie. Bez opłaty miesięcznej; projekt nie bierze nic z płatności." },
    { title: "Publiczna historia", text: "Każda firma ma publiczną historię: od kiedy archiwizuje, ile zapieczętowała, comiesięczne weryfikacje i incydenty, wraz z raportem." },
    {
      title: "Open source",
      text: p.license
        ? `Serwer i aplikacja desktopowa są open source (${p.license}). Możesz dokładnie sprawdzić, co robi każde z nich.`
        : "Serwer i aplikacja desktopowa są open source. Możesz dokładnie sprawdzić, co robi każde z nich.",
    },
  ],

  how: {
    title: "Jak to działa",
    intro: "Wszystko dzieje się w aplikacji desktopowej – tej samej dla klientów i dostawców.",
    steps: (p: P) => [
      {
        title: "Wybierz przestrzeń i klucz",
        text: "Wybierz, ile przestrzeni tymczasowej potrzebujesz i ile dni chcesz mieć na wysyłanie danych, a potem klucz sejfu: frazę hasła lub własny klucz age. Fraza hasła nigdy nie opuszcza Twojego komputera.",
      },
      {
        title: "Wybierz firmy",
        text: `Z publicznego katalogu wybierz ${range(p, true)} – niezależne firmy: widzisz kraj, ceny, metody płatności i historię każdego z nich. Każdy przechowa pełną kopię.`,
      },
      {
        title: "Zapłać każdemu dostawcy",
        text: "Jedna płatność na każdego wybranego dostawcę, prosto na jego konto, kartą lub w Bitcoinie: przestrzeń tymczasowa i archiwizacja, wyliczone według wybranego rozmiaru. Sejf zostaje otwarty, gdy wszyscy dostawcy otrzymają zapłatę.",
      },
      {
        title: "Aplikacja szyfruje i wysyła",
        text: "Każdy plik jest szyfrowany raz, na Twoim komputerze, a ta sama zaszyfrowana treść trafia do przestrzeni tymczasowej każdego dostawcy.",
      },
      {
        title: "Zapieczętuj i odbierz kod",
        text: "Zapieczętowanie jest bezpłatne. Otrzymujesz kod archiwum w postaci ZB-XXXX-XXXX-XXXX-XXXX, a każdy dostawca zapisuje swoją kopię na taśmie LTO przechowywanej offline.",
      },
      {
        title: "Przywróć, gdy potrzebujesz",
        text: "Wpisz kod, wybierz dostawcę, od którego chcesz przywrócić dane, i zapłać jego opłatę za przywrócenie. Pobierasz dane w aplikacji, która odszyfrowuje je na Twoim komputerze.",
      },
    ],
  },

  zk: {
    title: "Tylko Ty masz klucz",
    intro:
      "Zero knowledge oznacza, że Twoje archiwum jest przechowywane bez możliwości odczytania go przez kogokolwiek innego. Szyfrowanie odbywa się na Twoim komputerze, a klucz i kod archiwum zostają u Ciebie.",
    cols: [
      {
        title: "Co widzi platforma",
        items: ["Twój adres e-mail i nazwa konta", "Nazwa, rozmiar i status sejfu", "Wybrani przez Ciebie dostawcy i płatności (kwoty, status)"],
      },
      {
        title: "Co widzi dostawca",
        items: [
          "Identyfikatory sejfu i jego kopii",
          "Rozmiary i sumy kontrolne zaszyfrowanych danych",
          "Płatności za swoją kopię – bez Twojego imienia i nazwiska, adresu e-mail czy nazwy sejfu",
        ],
      },
      {
        title: "Czego nie widzi nikt poza Tobą",
        items: ["Zawartość Twoich plików", "Nazwy plików i struktura folderów", "Fraza hasła Twojego sejfu lub Twój tajny klucz age", "Kod archiwum, gdy potwierdzisz, że jest bezpiecznie zapisany"],
      },
    ],
    keyTitle: "Klucz pozostaje pod Twoją opieką",
    key:
      "Ponieważ nikt inny nie ma klucza, nikt nie może go też odtworzyć: bez frazy hasła sejfu (lub pliku z kluczem age) i kodu archiwum danych nie da się otworzyć. Przechowuj je w bezpiecznym miejscu, oddzielnie od siebie. Hasło do konta możesz zresetować w każdej chwili.",
  },

  market: {
    title: "Dostawcy i ceny",
    intro:
      "Każdy dostawca ustala własne ceny. Płacisz raz, przy tworzeniu sejfu, każdemu wybranemu dostawcy: za przestrzeń tymczasową na czas wysyłania i za archiwizację, w obu przypadkach według wybranego rozmiaru. Za przywrócenie płacisz tylko dostawcy, od którego przywracasz dane. Nic pomiędzy: żadnej opłaty za przechowywanie ani opłaty za platformę.",
    summary: (n: number, c: number) =>
      `${n} ${pick(n, "zatwierdzony dostawca", "zatwierdzonych dostawców", "zatwierdzonych dostawców")} w ${c} ${c === 1 ? "kraju" : "krajach"}`,
    fromArchive: "Archiwizacja",
    fromStaging: "Przestrzeń tymczasowa",
    fromRestore: "Przywracanie",
    from: "od",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}dzień`,
    unavailableTitle: "Aktualna lista dostawców jest dostępna w aplikacji",
    unavailable:
      "Nie udało się teraz wczytać publicznej listy dostawców. Każdy dostawca ustala własne ceny; aplikacja pokazuje aktualną listę z cenami, krajem, metodami płatności i historią każdego dostawcy.",
    emptyTitle: "Brak dostawców na liście",
    empty: "Katalog będzie się zapełniał w miarę zatwierdzania firm. Ich ceny, kraje i historia pojawią się tutaj, prosto z katalogu.",
    emptyCta: "Prowadzisz firmę ze sprzętem LTO? Zostań dostawcą",
    live: {
      updated: (time: string) => `Zaktualizowano o ${time}`,
      stale: (time: string) => `Nie udało się odświeżyć listy; wyświetlane są dane z godz. ${time}.`,
      label: "Dane na żywo z katalogu",
    },
    sortLabel: "Sortuj według",
    sort: { price: "ceny", name: "nazwy", country: "kraju" },
    cols: {
      provider: "Dostawca",
      country: "Kraj",
      archive: "Archiwizacja",
      staging: "Przestrzeń tymczasowa",
      restore: "Przywracanie",
      methods: "Płatność",
      history: "Historia",
    },
    method: { card: "Karta", bitcoin: "Bitcoin" },
    tier: { h24: "24 h", d7: "7 dni", d30: "30 dni" },
    tierLong: { h24: "w ciągu 24 godzin", d7: "w ciągu 7 dni", d30: "w ciągu 30 dni" },
    since: (d: string) => `w katalogu od: ${d}`,
    newProvider: "brak sejfów",
    sealed: (s: string) => `zapieczętowano ${s}`,
    verifications: (done: number, exp: number) => `comiesięczne weryfikacje: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "brak incydentów" : `${n} ${pick(n, "incydent", "incydenty", "incydentów")}`),
    details: "Szczegóły",
    languages: "Języki",
    contact: "Kontakt",
    downloadDays: (d: number) => `Przywrócone dane można pobierać przez ${d} ${plural(d, "dzień", "dni")}.`,
    incidentsTitle: "Opublikowane incydenty",
    copiesAffected: (n: number) => `dotyczy ${n} kopii`,
    adminNote: "Uwaga platformy",
    showAll: (n: number) => `Pokaż wszystkich dostawców (${n})`,
    showLess: "Pokaż mniej",
    rules: (p: P) => [
      "Każdy wybrany dostawca przechowuje pełną kopię; każdemu płacisz za przestrzeń tymczasową i archiwizację według jego własnych cen.",
      "Archiwizacja jest naliczana od wybranej przestrzeni, a nie od tego, co faktycznie wyślesz. Niewykorzystana przestrzeń nie podlega zwrotowi.",
      "Zapieczętowanie jest bezpłatne. Jeśli potrzebujesz więcej dni na wysyłanie, przedłużasz przestrzeń tymczasową jedną płatnością dla każdego dostawcy.",
      "Przywrócenie jest naliczane od tego, co zapieczętowano, i opłacane dostawcy, od którego przywracasz dane.",
      p.min ? `Ceny w euro. Każda płatność ma minimalną kwotę ${p.min}. 1 TB = 1000 GB.` : "Ceny w euro. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Te same ceny co w aplikacji, która przed płatnością pokazuje dokładną kwotę dla każdego dostawcy.",
  },

  calc: {
    title: "Kalkulator",
    intro: (p: P) => `Wybierz rozmiar, liczbę dni na wysyłanie i ${range(p, true)}.`,
    size: "Ile przestrzeni?",
    sizeCustom: "Inny rozmiar, w GB",
    days: "Ile dni na wysyłanie?",
    daysCustom: "Inna liczba dni",
    daysUnit: (n: number) => (n === 1 ? "1 dzień" : `${n} dni`),
    providers: "Dostawcy",
    providerN: (n: number) => `Dostawca ${n}`,
    add: "Dodaj dostawcę",
    remove: "Usuń",
    dropped: (names: string) => `${names} – nie ma już w katalogu; usunięto z kalkulacji.`,
    nowTitle: "Przy tworzeniu sejfu: jedna płatność dla każdego dostawcy",
    stagingLine: (size: string, days: string) => `Przestrzeń tymczasowa, ${size} × ${days}`,
    archiveLine: (size: string) => `Archiwizacja, ${size}`,
    payTo: (name: string) => `Płatność: ${name}`,
    total: "Łącznie przy tworzeniu",
    minApplied: (min: string) => `obejmuje minimum ${min} na płatność`,
    storeTitle: "Gdy dane leżą na taśmie",
    storeLine: "Przechowywanie, dowolnie długo",
    laterTitle: "Później, tylko przy przywracaniu – od jednego wybranego dostawcy",
    restoreLine: (name: string) => `Przywrócenie od: ${name}`,
    laterNote: "Przywracanie jest naliczane od tego, co faktycznie zapieczętowano. Tutaj zakładamy, że cała przestrzeń została zapełniona.",
    gb: "GB",
  },

  transparency: {
    title: "Przejrzystość",
    paras: [
      "ZeroBunker nie obiecuje „na zawsze” – nikt nie może uczciwie tego obiecać. Projekt obiecuje przejrzysty proces i szyfrowanie zero knowledge, a firmy uczestniczące podejmują wszelkie rozsądne kroki, by Twoje archiwum dało się odzyskać, dopóki usługa istnieje.",
      "Dla niezastąpionych danych zawsze zalecamy zasadę 3-2-1: trzy kopie, na co najmniej dwóch rodzajach nośników, w tym jedna w innej lokalizacji. Kopie u dostawców w różnych krajach pomagają; ZeroBunker pozostaje dodatkową kopią, a nie jedyną.",
    ],
    doTitle: "Co konkretnie robi projekt",
    do: [
      "Zatwierdza każdego dostawcę przed umieszczeniem go na liście, gdy jego przestrzeń dyskowa i metoda płatności przejdą automatyczne kontrole.",
      "Wymaga od każdego dostawcy comiesięcznego potwierdzenia, że wszystkie taśmy są dostępne; dostawca, który nie potwierdzi na czas, znika z listy, dopóki tego nie zrobi.",
      "Publikuje historię każdego dostawcy, w tym incydenty utraty danych z publicznym raportem, którego dostawca nie może edytować ani usunąć.",
      "Nie trzyma niczyich pieniędzy i nie pobiera prowizji: każda płatność trafia bezpośrednio do dostawcy.",
    ],
    termsLink: "Przeczytaj regulamin",
  },

  become: {
    title: "Zostań dostawcą",
    intro:
      "Masz sprzęt LTO i chcesz przechowywać archiwa dla innych? W ZeroBunker ustalasz własne ceny, otrzymujesz płatności bezpośrednio na własne konto i nie płacisz platformie żadnej prowizji.",
    needTitle: "Czego potrzebujesz",
    needs: [
      "Możliwość zapisu i odczytu kaset LTO oraz miejsce do przechowywania ich offline.",
      "Przestrzeń dyskowa zgodna z S3 na tymczasowo wysyłane dane – na przykład Hetzner Object Storage lub dowolna inna usługa zgodna z S3.",
      "Co najmniej jedna metoda płatności: konto Stripe (dla kart) i/lub portfel Bitcoin (rozszerzony klucz publiczny lub adres).",
      "Gotowość do comiesięcznego potwierdzania, że wszystkie taśmy są dostępne, oraz do otwartego zgłaszania każdej utraconej kopii.",
    ],
    howTitle: "Jak się zgłosić",
    steps: [
      "Pobierz aplikację i utwórz konto dostawcy.",
      "Uzupełnij profil publiczny: nazwa, kraj, języki, kontakt i Twoje ceny.",
      "Podłącz przestrzeń dyskową i metodę płatności; aplikacja sprawdzi je automatycznie.",
      "Wyślij zgłoszenie; platforma je rozpatrzy i zatwierdzi Cię albo poinformuje, czego brakuje.",
    ],
    note: "Klucze dostępu do przestrzeni dyskowej, klucz Stripe i klucz Bitcoin są przechowywane w postaci zaszyfrowanej i nie są nikomu pokazywane, także administratorom platformy.",
    cta: "Pobierz aplikację",
  },

  openSource: {
    title: "Open source",
    text: "Kod serwera i aplikacji desktopowej jest otwarty: możesz samodzielnie sprawdzić, jak szyfrowane są dane, co trafia do platformy, a co do dostawców.",
    server: "Kod serwera",
    desktop: "Kod aplikacji desktopowej",
    license: (l: string) => `Licencja: ${l}`,
  },

  downloads: {
    title: "Pobierz aplikację",
    intro: "Jedna aplikacja desktopowa dla klientów i dostawców: szyfrowanie, wysyłanie, pieczętowanie i przywracanie.",
    desktopTitle: "Komputer",
    storesTitle: "Sklepy z aplikacjami",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon i Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Pobierz",
    open: "Otwórz",
    soon: "Wkrótce",
    note: "Instalatory są publikowane w GitHub Releases, w repozytorium aplikacji. Obecnie nie mają cyfrowego podpisu kodu, więc system operacyjny wyświetli ostrzeżenie podczas instalacji.",
  },

  faq: {
    title: "Pytania",
    termsLink: "Regulamin",
    items: (p: P) => [
      {
        q: "Kto trzyma moje pieniądze?",
        a: "Nikt poza dostawcą, któremu płacisz. Każda płatność trafia bezpośrednio do dostawcy: kartą – przez jego własne konto Stripe – lub w Bitcoinie, do jego własnego portfela. Platforma nie przyjmuje, nie przechowuje ani nie przekazuje pieniędzy i nie pobiera prowizji. Ewentualne zwroty realizuje dostawca.",
      },
      {
        q: "Czy dostawcy mogą odczytać moje dane?",
        a: "Nie. Otrzymują wyłącznie dane zaszyfrowane na Twoim komputerze. Przez platformę dostawca widzi identyfikatory sejfu i swojej kopii oraz rozmiary i sumy kontrolne zaszyfrowanych danych – nie Twoje imię i nazwisko, adres e-mail ani nazwę sejfu. Jeśli płacisz kartą, dostawca widzi na swoim koncie Stripe to, co wpiszesz przy płatności.",
      },
      {
        q: "Co jeśli dostawca zgubi taśmę lub zniknie?",
        a: "Dostawca, który utraci kopię, musi to zgłosić przy comiesięcznej weryfikacji: kopia zostaje oznaczona jako utracona, dostajesz e-mail, a incydent pojawia się w publicznej historii dostawcy. Dostawca, który nie potwierdzi na czas, znika z listy i nie otrzymuje nowych sejfów. Nie ma to wpływu na kopie u pozostałych wybranych przez Ciebie dostawców – dlatego warto wybrać dwóch lub trzech, w różnych krajach.",
      },
      {
        q: "Jak weryfikowani są dostawcy?",
        a: "Przed zatwierdzeniem aplikacja automatycznie sprawdza, czy przestrzeń dyskowa dostawcy działa i czy jego metoda płatności jest prawidłowa, a administrator platformy zatwierdza lub odrzuca zgłoszenie. Po zatwierdzeniu dostawca musi co miesiąc potwierdzać, że wszystkie taśmy są dostępne; to potwierdzenie jest oświadczeniem samego dostawcy – platforma nie sprawdza taśm fizycznie. Historia – przeprowadzone weryfikacje i incydenty – jest publiczna i dostawca nie może jej usunąć.",
        terms: true,
      },
      {
        q: "Jak działa płatność w Bitcoinie?",
        a: [
          p.bitcoinEnabled === false ? "Płatność w Bitcoinie nie jest obecnie włączona na platformie; dostawcom, którzy akceptują karty, możesz zapłacić kartą." : null,
          p.quoteMinutes
            ? `Jeśli dostawca akceptuje Bitcoin, aplikacja pokaże Ci jeden z jego adresów i dokładną kwotę, ważną przez ${p.quoteMinutes} ${pick(p.quoteMinutes, "minutę", "minuty", "minut")}.`
            : "Jeśli dostawca akceptuje Bitcoin, aplikacja pokaże Ci jeden z jego adresów i dokładną kwotę, ważną przez ograniczony czas.",
          p.confirmations ? `Płatność zostaje potwierdzona po ${p.confirmations} ${plural(p.confirmations, "potwierdzeniu", "potwierdzeniach")} w sieci.` : null,
          "Mniejsza kwota lub płatność, która dotrze po upływie terminu, nie jest potwierdzana automatycznie: dostawca ją weryfikuje. Transakcje w Bitcoinie są z natury publiczne.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Dlaczego taśma LTO?",
        a: "Taśma magnetyczna jest stworzona do archiwizacji: kasety leżą na półce, odłączone od jakiejkolwiek sieci, i nadają się do danych zapisywanych raz i rzadko odczytywanych. Dlatego nie płacisz za nią co miesiąc.",
      },
      {
        q: "Czy mogę dodać pliki po zapieczętowaniu?",
        a: "Nie. Zapieczętowany sejf nigdy się nie zmienia. Na nowe dane tworzysz nowy sejf.",
      },
      {
        q: "Co jeśli nie zdążę wysłać danych na czas?",
        a: "Możesz przedłużyć przestrzeń tymczasową w aplikacji, jedną płatnością dla każdego dostawcy. Jeśli wygaśnie, aplikacja pokaże, do kiedy możesz ją jeszcze przedłużyć; potem niezapieczętowane dane są usuwane.",
      },
      {
        q: "Ile trwa przywrócenie danych?",
        a: "Każdy dostawca oferuje jeden lub więcej docelowych czasów (na przykład 24 godziny, 7 lub 30 dni) w różnych cenach. Aplikacja pokazuje docelowy czas i cenę przed płatnością, a przygotowane dane można pobierać przez liczbę dni ustaloną przez dostawcę.",
      },
      {
        q: "Czy możecie odzyskać moje dane, jeśli zgubię frazę hasła sejfu?",
        a: "Nie. Ani platforma, ani dostawcy nie mają frazy hasła sejfu ani Twojego klucza, a bez nich danych nie da się odszyfrować. To samo dotyczy utraty kodu archiwum.",
      },
      {
        q: "Czy mogę przekazać sejf komuś innemu?",
        a: "Tak. Zapieczętowany sejf można przenieść z poziomu aplikacji na inne konto ZeroBunker; klucz i kod przekazujesz samodzielnie.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Kontakt",
    legal: "Informacje prawne",
    terms: "Regulamin",
    privacy: "Polityka prywatności",
    operator: "Operator platformy",
    legalNote: "Teksty prawne (regulamin, polityka prywatności) są dostępne w języku rumuńskim i angielskim.",
    openSource: "Kod źródłowy",
    repoServer: "Serwer",
    repoDesktop: "Aplikacja desktopowa",
    repoWebsite: "Ta strona",
    license: (l: string) => `Licencja ${l}`,
  },

  termsPage: {
    title: "Regulamin — ZeroBunker",
    description: "Regulamin ZeroBunker: platforma, niezależni dostawcy i klienci, płatności, archiwizacja i przywracanie.",
    back: "Powrót do strony głównej",
  },

  privacyPage: {
    title: "Polityka prywatności — ZeroBunker",
    description:
      "Jakie dane przetwarzają ZeroBunker i wybrani przez Ciebie dostawcy, w jakim celu i jak długo – oraz czego nikt nie widzi: Twoje pliki są szyfrowane na Twoim własnym urządzeniu.",
  },

  legalLinks: { terms: "Regulamin", privacy: "Polityka prywatności" },
};

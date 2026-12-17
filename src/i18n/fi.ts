/* Finnish copy. Same shape as src/i18n/ro.ts. */
import { NB, plural, type P } from "./shared";
import type { Content } from "./ro";

/**
 * "1–3 yritystä" when the limit is known, otherwise a phrase without a number.
 * Finnish needs the noun inside the phrase, because its case depends on the wording:
 * numeral → partitive ("1–3 yritystä"); "one or more" as an object → genitive-accusative
 * ("yhden tai useamman yrityksen"), or nominative after an imperative ("yksi tai useampi yritys").
 */
const range = (p: P, provider = false, imperative = false) => {
  if (p.maxProviders) return `1–${p.maxProviders} ${provider ? "palveluntarjoajaa" : "yritystä"}`;
  if (imperative) return `yksi tai useampi ${provider ? "palveluntarjoaja" : "yritys"}`;
  return `yhden tai useamman ${provider ? "palveluntarjoajan" : "yrityksen"}`;
};

export const fi: Content = {
  meta: {
    title: "ZeroBunker — avoin projekti LTO-kylmäsäilytykseen itsenäisten yritysten kanssa",
    description:
      "ZeroBunker ei ole tallennuspalveluyritys, vaan avoimen lähdekoodin projekti, jossa on hakemisto itsenäisistä yrityksistä. Salaat tiedot omalla laitteellasi, valitset yritykset, ja kukin niistä säilyttää kopion offline-tilassa LTO-nauhalla.",
    ogLocale: "fi_FI",
  },
  skip: "Siirry sisältöön",
  nav: {
    label: "Osiot",
    menu: "Valikko",
    how: "Näin se toimii",
    roles: "Kuka tekee mitä",
    providers: "Palveluntarjoajat ja hinnat",
    become: "Ryhdy palveluntarjoajaksi",
    downloads: "Lataa",
    faq: "UKK",
  },
  theme: { label: "Teema", system: "Järjestelmän mukaan", light: "Vaalea", dark: "Tumma" },
  langSwitch: { label: "Kieli", menu: "Valitse kieli" },
  ids: {
    how: "nain-se-toimii",
    roles: "kuka-tekee-mita",
    zk: "zero-knowledge",
    providers: "palveluntarjoajat",
    transparency: "lapinakyvyys",
    become: "ryhdy-palveluntarjoajaksi",
    openSource: "open-source",
    downloads: "lataa",
    faq: "ukk",
  },

  hero: {
    eyebrow: "Avoin, hajautettu projekti · Zero Knowledge Cold Storage",
    title: "Kylmäsäilytys LTO-nauhalla itsenäisissä yrityksissä, jotka valitset itse.",
    lead:
      "ZeroBunker ei ole tallennuspalveluyritys. Se on avoin projekti: avoimen lähdekoodin ohjelmisto ja hakemisto, jossa itsenäiset yritykset – kullakin omat laitteet, oma maa, omat hinnat ja omat maksutilit – säilyttävät kopioita arkistoistasi, jotka on salattu omalla laitteellasi.",
    lead2: (p: P) =>
      `Valitset ${range(p)}, ja kukin niistä säilyttää täydellisen kopion. Mikään keskitetty yritys ei hallitse kaikkia arkistoja tai rahoja: jokainen kopio ja jokainen maksu menee suoraan valitsemallesi yritykselle. Ei kuukausitilausta.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Hakemistossa nyt: ${p.providerCount} ${plural(p.providerCount, "hyväksytty yritys", "hyväksyttyä yritystä")} ${p.countryCount} maassa.`
        : p.listState === "empty"
          ? "Hakemistossa ei ole vielä hyväksyttyjä yrityksiä; se avautuu sitä mukaa kuin yrityksiä hyväksytään."
          : null,
    statusLink: "Katso hakemisto",
    ctaDownload: "Lataa sovellus",
    ctaProviders: "Katso palveluntarjoajat ja hinnat",
    card: {
      title: "Näin maksat",
      inLabel: "Sisään",
      inNote: "väliaikainen tila + arkistointi, kerran",
      storeLabel: "Kun tiedot ovat nauhalla",
      storeNote: "ei kuukausi- eikä vuosimaksua",
      outLabel: "Ulos",
      outNote: "palautus, vain kun tarvitset sitä",
      perTb: `/${NB}TB`,
      perMonth: "/ kk",
      from: "alk.",
      fromArchive: "arkistointi",
      fromRestore: "palautus",
      foot: (p: P) =>
        p.from
          ? `Kukin yritys asettaa hintansa itse; tässä ovat nykyisen hakemiston edullisimmat. Lisäksi väliaikainen tila latauksen ajaksi, alkaen ${p.from.staging}${NB}/${NB}TB${NB}/${NB}päivä.`
          : p.listState === "empty"
            ? "Kukin yritys asettaa hintansa itse; hakemistossa ei ole vielä yhtään yritystä."
            : "Kukin yritys asettaa hintansa itse. Ajantasainen hakemisto hintoineen näkyy sovelluksessa.",
      noFee: "Projekti ei peri palkkiota.",
    },
  },

  roles: {
    title: "Kuka tekee mitä",
    intro: "ZeroBunkerissa on kolme osapuolta. Yksikään niistä ei yksin hallitse kaikkien arkistoja ja rahoja.",
    cards: (p: P) => [
      {
        title: "ZeroBunker-projekti",
        sub: "ohjelmisto ja hakemisto",
        does: [
          p.license
            ? `Julkaisee avoimen lähdekoodin ohjelmiston ${p.license}-lisenssillä: palvelimen ja työpöytäsovelluksen.`
            : "Julkaisee avoimen lähdekoodin ohjelmiston: palvelimen ja työpöytäsovelluksen.",
          "Ylläpitää julkista yrityshakemistoa ja hyväksyy jokaisen yrityksen ennen kuin se näkyy siellä.",
          "Valvoo kuukausittaisen tarkistuksen sääntöä ja julkaisee jokaisen yrityksen historian poikkeamineen.",
          "Säilyttää tilisi ja holviesi tietueet pystymättä lukemaan holvien sisältöä.",
        ],
        not: "Ei säilytä nauhoja, ei vastaanota maksuja eikä peri palkkiota.",
      },
      {
        title: "Osallistuvat yritykset",
        sub: "tallennuspalvelujen tarjoajat",
        does: [
          "Itsenäisiä yrityksiä, joilla kullakin on omat LTO-laitteet, oma maa, oma tallennustila, omat hinnat ja omat maksutilit (kortit Stripen kautta ja/tai Bitcoin).",
          "Kukin säilyttää täydellisen kopion holveista, jotka valitsevat sen: se vastaanottaa salatut tiedot, kirjoittaa ne nauhalle ja säilyttää ne offline-tilassa.",
          "Vastaanottaa maksut suoraan ja tekee palautukset.",
          "Vahvistaa kuukausittain, että kaikki nauhat ovat saatavilla; muuten se putoaa hakemistosta.",
        ],
        not: "Ei pysty lukemaan tietoja eikä saa alustan kautta nimeäsi tai holvin nimeä.",
      },
      {
        title: "Sinä, asiakas",
        sub: "avain pysyy sinulla",
        does: [
          "Salaat tiedot tietokoneellasi, sovelluksessa.",
          `Valitset ${range(p)}, mieluiten eri maista.`,
          "Maksat jokaiselle yritykselle suoraan, kerran luonnin yhteydessä; palautuksesta maksat vain sille yritykselle, jolta palautat.",
          "Säilytät holvin salalauseen ja arkistokoodin.",
        ],
        not: "Ilman salalausettasi ja koodiasi kukaan ei voi avata tietoja.",
      },
    ],
    join: "Pyöritätkö yritystä, jolla on LTO-laitteisto? Ryhdy palveluntarjoajaksi",
  },

  benefitsTitle: "Miksi hajautettu projekti",
  facts: (p: P) => [
    {
      title: "Ei yhtä yritystä välissä",
      text: `Valitse ${range(p, false, true)}; kukin säilyttää täydellisen kopion omassa maassaan, omilla kaseteillaan. Jos yksi lopettaa, muiden luona olevat kopiot eivät vaarannu.`,
    },
    { title: "Salattu laitteellasi", text: "Sovellus salaa tiedostosi age-työkalulla ennen kuin ne lähtevät tietokoneeltasi. Sen enempää yritykset kuin projektikaan eivät pysty lukemaan niitä." },
    { title: "LTO-nauha, offline", text: "Jokainen kopio kirjoitetaan LTO-kaseteille, joita säilytetään irti kaikista verkoista." },
    { title: "Ei toistuvia kuluja, ei palkkiota", text: "Maksat kerran, luonnin yhteydessä, suoraan jokaiselle yritykselle. Ei kuukausimaksua; projekti ei ota maksusta mitään." },
    { title: "Julkinen historia", text: "Jokaisella yrityksellä on julkinen historia: mistä lähtien se on arkistoinut, kuinka paljon se on sinetöinyt, kuukausittaiset tarkistukset ja poikkeamat raportteineen." },
    {
      title: "Avoin lähdekoodi",
      text: p.license
        ? `Palvelin ja työpöytäsovellus ovat avointa lähdekoodia (${p.license}). Voit tarkistaa tarkalleen, mitä kumpikin tekee.`
        : "Palvelin ja työpöytäsovellus ovat avointa lähdekoodia. Voit tarkistaa tarkalleen, mitä kumpikin tekee.",
    },
  ],

  how: {
    title: "Näin se toimii",
    intro: "Kaikki tapahtuu työpöytäsovelluksessa, joka on sama asiakkaille ja palveluntarjoajille.",
    steps: (p: P) => [
      {
        title: "Valitse tila ja avain",
        text: "Valitse, kuinka paljon väliaikaista tilaa tarvitset ja kuinka monta päivää haluat lataamiseen, ja sitten holvin avain: salalause tai oma age-avain. Salalause ei koskaan poistu tietokoneeltasi.",
      },
      {
        title: "Valitse yritykset",
        text: `Valitse julkisesta hakemistosta ${range(p, true, true)} – itsenäisiä yrityksiä: näet kunkin maan, hinnat, maksutavat ja historian. Kukin säilyttää täydellisen kopion.`,
      },
      {
        title: "Maksa jokaiselle palveluntarjoajalle",
        text: "Yksi maksu kullekin valitulle palveluntarjoajalle, suoraan sen tilille, kortilla tai Bitcoineina: väliaikainen tila ja arkistointi valitun koon mukaan laskettuina. Holvi avautuu, kun kaikki on maksettu.",
      },
      {
        title: "Sovellus salaa ja lataa",
        text: "Jokainen tiedosto salataan kerran, tietokoneellasi, ja sama salattu sisältö ladataan kunkin palveluntarjoajan väliaikaiseen tilaan.",
      },
      {
        title: "Sinetöi ja vastaanota koodi",
        text: "Sinetöinti on maksutonta. Saat arkistokoodin, joka on muotoa ZB-XXXX-XXXX-XXXX-XXXX, ja kukin palveluntarjoaja kirjoittaa kopionsa LTO-nauhalle, jota säilytetään offline-tilassa.",
      },
      {
        title: "Palauta, kun tarvitset",
        text: "Syötä koodi, valitse palveluntarjoaja, jolta palautat, ja maksa sen palautusmaksu. Lataat tiedot sovelluksessa, joka purkaa niiden salauksen tietokoneellasi.",
      },
    ],
  },

  zk: {
    title: "Avain on vain sinulla",
    intro:
      "Zero knowledge tarkoittaa, että arkistoasi säilytetään ilman, että kukaan muu pystyy lukemaan sitä. Salaus tapahtuu tietokoneellasi, ja avain sekä arkistokoodi pysyvät sinulla.",
    cols: [
      {
        title: "Mitä alusta näkee",
        items: ["Sähköpostiosoitteesi ja tilisi nimi", "Holvin nimi, koko ja tila", "Valitsemasi palveluntarjoajat ja maksut (summat, tila)"],
      },
      {
        title: "Mitä palveluntarjoaja näkee",
        items: [
          "Holvin ja sen kopion tunnisteet",
          "Salattujen tietojen koot ja tarkistussummat",
          "Omaa kopiotaan koskevat maksut – ei nimeäsi, sähköpostiasi eikä holvin nimeä",
        ],
      },
      {
        title: "Mitä kukaan muu kuin sinä ei näe",
        items: ["Tiedostojesi sisältö", "Tiedostonimet ja kansiorakenne", "Holvisi salalause tai salainen age-avaimesi", "Arkistokoodi, kun olet vahvistanut tallentaneesi sen"],
      },
    ],
    keyTitle: "Avain on sinun vastuullasi",
    key:
      "Koska kenelläkään muulla ei ole avainta, kukaan ei myöskään voi luoda sitä uudelleen: ilman holvin salalausetta (tai age-avaintiedostoa) ja arkistokoodia tietoja ei voi avata. Säilytä ne turvallisessa paikassa, erillään toisistaan. Tilisi salasanan voi nollata milloin tahansa.",
  },

  market: {
    title: "Palveluntarjoajat ja hinnat",
    intro:
      "Kukin palveluntarjoaja asettaa hintansa itse. Maksat kerran, luonnin yhteydessä, jokaiselle valitulle palveluntarjoajalle: väliaikaisesta tilasta latausjakson ajaksi ja arkistoinnista, molemmat valitun koon mukaan. Palautuksesta maksat vain sille palveluntarjoajalle, jolta palautat. Siinä välissä ei mitään: ei säilytysmaksua eikä alustamaksua.",
    summary: (n: number, c: number) => `${n} ${n === 1 ? "hyväksytty palveluntarjoaja" : "hyväksyttyä palveluntarjoajaa"} ${c} maassa`,
    fromArchive: "Arkistointi",
    fromStaging: "Väliaikainen tila",
    fromRestore: "Palautus",
    from: "alk.",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}päivä`,
    unavailableTitle: "Ajantasainen palveluntarjoajalista näkyy sovelluksessa",
    unavailable:
      "Emme pystyneet juuri nyt lataamaan julkista palveluntarjoajalistaa. Kukin palveluntarjoaja asettaa hintansa itse; sovellus näyttää ajantasaisen listan, jossa näkyvät kunkin palveluntarjoajan hinnat, maa, maksutavat ja historia.",
    emptyTitle: "Palveluntarjoajia ei ole vielä listattu",
    empty: "Hakemisto avautuu sitä mukaa kuin yrityksiä hyväksytään. Niiden hinnat, maat ja historia näkyvät täällä suoraan hakemistosta.",
    emptyCta: "Pyöritätkö yritystä, jolla on LTO-laitteisto? Ryhdy palveluntarjoajaksi",
    live: {
      updated: (time: string) => `Päivitetty klo ${time}`,
      stale: (time: string) => `Listaa ei voitu päivittää; näytetään tiedot klo ${time} tilanteen mukaan.`,
      label: "Reaaliaikaiset tiedot hakemistosta",
    },
    sortLabel: "Järjestä",
    sort: { price: "hinnan mukaan", name: "nimen mukaan", country: "maan mukaan" },
    cols: {
      provider: "Palveluntarjoaja",
      country: "Maa",
      archive: "Arkistointi",
      staging: "Väliaikainen tila",
      restore: "Palautus",
      methods: "Maksu",
      history: "Historia",
    },
    method: { card: "Kortti", bitcoin: "Bitcoin" },
    tier: { h24: "24 h", d7: "7 päivää", d30: "30 päivää" },
    tierLong: { h24: "24 tunnin kuluessa", d7: "7 päivän kuluessa", d30: "30 päivän kuluessa" },
    since: (d: string) => `liittynyt: ${d}`,
    newProvider: "ei vielä holveja",
    sealed: (s: string) => `${s} sinetöity`,
    verifications: (done: number, exp: number) => `kuukausittaiset tarkistukset: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "ei poikkeamia" : n === 1 ? "1 poikkeama" : `${n} poikkeamaa`),
    details: "Lisätiedot",
    languages: "Kielet",
    contact: "Yhteystiedot",
    downloadDays: (d: number) => `Palautetut tiedot ovat ladattavissa ${d} päivän ajan.`,
    incidentsTitle: "Julkaistut poikkeamat",
    copiesAffected: (n: number) => (n === 1 ? "koskee 1 kopiota" : `koskee ${n} kopiota`),
    adminNote: "Alustan huomautus",
    showAll: (n: number) => `Näytä kaikki palveluntarjoajat (${n})`,
    showLess: "Näytä vähemmän",
    rules: (p: P) => [
      "Jokainen valittu palveluntarjoaja säilyttää täydellisen kopion; maksat kullekin väliaikaisesta tilasta ja arkistoinnista sen omien hintojen mukaan.",
      "Arkistointi laskutetaan valitsemasi tilan mukaan, ei sen mukaan, mitä todellisuudessa lataat. Käyttämätöntä tilaa ei hyvitetä.",
      "Sinetöinti on maksutonta. Jos tarvitset lisää latauspäiviä, jatkat väliaikaista tilaa yhdellä maksulla kullekin palveluntarjoajalle.",
      "Palautus laskutetaan sinetöimäsi määrän mukaan, ja se maksetaan sille palveluntarjoajalle, jolta palautat.",
      p.min ? `Hinnat euroina. Jokaisen maksun vähimmäismäärä on ${p.min}. 1 TB = 1000 GB.` : "Hinnat euroina. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Samat hinnat kuin sovelluksessa, joka näyttää sinulle tarkan summan kullekin palveluntarjoajalle ennen kuin maksat.",
  },

  calc: {
    title: "Laskuri",
    intro: (p: P) => `Valitse koko, latauspäivät ja ${range(p, true, true)}.`,
    size: "Kuinka paljon tilaa?",
    sizeCustom: "Muu koko, GB",
    days: "Kuinka monta latauspäivää?",
    daysCustom: "Muu päivien määrä",
    daysUnit: (n: number) => (n === 1 ? "1 päivä" : `${n} päivää`),
    providers: "Palveluntarjoajat",
    providerN: (n: number) => `Palveluntarjoaja ${n}`,
    add: "Lisää palveluntarjoaja",
    remove: "Poista",
    dropped: (names: string) => `${names} ei ole enää hakemistossa, joten se poistettiin laskelmasta.`,
    nowTitle: "Luonnin yhteydessä yksi maksu kullekin palveluntarjoajalle",
    stagingLine: (size: string, days: string) => `Väliaikainen tila, ${size} × ${days}`,
    archiveLine: (size: string) => `Arkistointi, ${size}`,
    payTo: (name: string) => `Maksu palveluntarjoajalle ${name}`,
    total: "Yhteensä luonnin yhteydessä",
    minApplied: (min: string) => `sisältää vähimmäismäärän ${min} maksua kohden`,
    storeTitle: "Kun tiedot ovat nauhalla",
    storeLine: "Säilytys, ajasta riippumatta",
    laterTitle: "Myöhemmin, vain jos palautat – yhdeltä valitsemaltasi palveluntarjoajalta",
    restoreLine: (name: string) => `Palautus palveluntarjoajalta ${name}`,
    laterNote: "Palautukset laskutetaan todellisuudessa sinetöimäsi määrän mukaan. Tässä oletetaan, että täytit koko tilan.",
    gb: "GB",
  },

  transparency: {
    title: "Läpinäkyvyys",
    paras: [
      "ZeroBunker ei lupaa ”ikuisesti” – kukaan ei voi rehellisesti luvata sitä. Projekti lupaa läpinäkyvän prosessin ja zero knowledge -salauksen, ja osallistuvat yritykset tekevät kaiken kohtuullisen, jotta arkistosi voidaan palauttaa niin kauan kuin palvelu on olemassa.",
      "Korvaamattomille tiedoille suosittelemme aina 3-2-1-sääntöä: kolme kopiota vähintään kahdella eri tallennusmedialla, joista yksi toisessa paikassa. Kopiot eri maissa toimivilla palveluntarjoajilla auttavat; ZeroBunker on silti lisäkopio, ei ainoa.",
    ],
    doTitle: "Mitä projekti konkreettisesti tekee",
    do: [
      "Hyväksyy jokaisen palveluntarjoajan ennen listaamista, kun sen tallennustila ja maksutapa ovat läpäisseet automaattiset tarkistukset.",
      "Vaatii jokaista palveluntarjoajaa vahvistamaan kuukausittain, että kaikki nauhat ovat saatavilla; palveluntarjoaja, joka ei vahvista ajoissa, putoaa listalta, kunnes se vahvistaa.",
      "Julkaisee jokaisen palveluntarjoajan historian, mukaan lukien tietojen menetykseen johtaneet poikkeamat julkisine raportteineen, joita palveluntarjoaja ei voi muokata eikä poistaa.",
      "Ei säilytä kenenkään rahoja eikä peri palkkiota: jokainen maksu menee suoraan palveluntarjoajalle.",
    ],
    termsLink: "Lue käyttöehdot",
  },

  become: {
    title: "Ryhdy palveluntarjoajaksi",
    intro:
      "Onko sinulla LTO-laitteisto ja haluaisitko säilyttää arkistoja muille? ZeroBunkerissa asetat hintasi itse, saat maksut suoraan omalle tilillesi etkä maksa alustalle palkkiota.",
    needTitle: "Mitä tarvitset",
    needs: [
      "Valmiudet kirjoittaa ja lukea LTO-kasetteja sekä paikka, jossa säilyttää niitä offline-tilassa.",
      "S3-yhteensopiva tallennustila väliaikaisesti ladatuille tiedoille – esimerkiksi Hetzner Object Storage tai mikä tahansa muu S3-yhteensopiva palvelu.",
      "Vähintään yksi maksutapa: Stripe-tili (kortteja varten) ja/tai Bitcoin-lompakko (laajennettu julkinen avain tai osoite).",
      "Valmius vahvistaa kuukausittain, että kaikki nauhat ovat saatavilla, ja ilmoittaa avoimesti jokaisesta menetetystä kopiosta.",
    ],
    howTitle: "Näin haet",
    steps: [
      "Lataa sovellus ja luo palveluntarjoajan tili.",
      "Täytä julkinen profiilisi: nimi, maa, kielet, yhteystiedot ja hintasi.",
      "Yhdistä tallennustilasi ja maksutapasi; sovellus tarkistaa ne automaattisesti.",
      "Lähetä hakemuksesi; alusta käsittelee sen ja hyväksyy sinut tai kertoo, mitä puuttuu.",
    ],
    note: "Tallennustilan käyttöavaimet, Stripe-avain ja Bitcoin-avain tallennetaan salattuina, eikä niitä näytetä kenellekään, ei edes alustan pääkäyttäjille.",
    cta: "Lataa sovellus",
  },

  openSource: {
    title: "Avoin lähdekoodi",
    text: "Palvelimen ja työpöytäsovelluksen koodi on avointa: voit itse tarkistaa, miten tiedot salataan, mitä alustalle päätyy ja mitä palveluntarjoajille.",
    server: "Palvelimen koodi",
    desktop: "Työpöytäsovelluksen koodi",
    license: (l: string) => `Lisenssi: ${l}`,
  },

  downloads: {
    title: "Lataa sovellus",
    intro: "Yksi työpöytäsovellus asiakkaille ja palveluntarjoajille: salaus, lataus, sinetöinti ja palautus.",
    desktopTitle: "Työpöytä",
    storesTitle: "Sovelluskaupat",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon ja Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Lataa",
    open: "Avaa",
    soon: "Tulossa pian",
    note: "Asennusohjelmat julkaistaan GitHub Releases -palvelussa sovelluksen repositoriossa. Niitä ei toistaiseksi ole allekirjoitettu koodinallekirjoitusvarmenteella, joten käyttöjärjestelmäsi näyttää asennuksen yhteydessä varoituksen.",
  },

  faq: {
    title: "Kysymyksiä",
    termsLink: "Käyttöehdot",
    items: (p: P) => [
      {
        q: "Kenellä rahani ovat?",
        a: "Ei kenelläkään muulla kuin palveluntarjoajalla, jolle maksat. Jokainen maksu menee suoraan palveluntarjoajalle: kortilla sen omalle Stripe-tilille tai Bitcoineina sen omaan lompakkoon. Alusta ei vastaanota, säilytä eikä siirrä rahaa eikä peri palkkiota. Mahdolliset hyvitykset tekee palveluntarjoaja.",
      },
      {
        q: "Voivatko palveluntarjoajat lukea tietojani?",
        a: "Eivät. Ne saavat vain tietokoneellasi salattuja tietoja. Alustan kautta palveluntarjoaja näkee holvin ja oman kopionsa tunnisteet sekä salattujen tietojen koot ja tarkistussummat – ei nimeäsi, sähköpostiasi eikä holvin nimeä. Jos maksat kortilla, palveluntarjoaja näkee omalla Stripe-tilillään sen, mitä syötät maksaessasi.",
      },
      {
        q: "Entä jos palveluntarjoaja kadottaa nauhan tai katoaa?",
        a: "Palveluntarjoajan, joka menettää kopion, on ilmoitettava siitä kuukausittaisessa tarkistuksessa: kopio merkitään menetetyksi, saat sähköpostin, ja poikkeama näkyy palveluntarjoajan julkisessa historiassa. Palveluntarjoaja, joka ei vahvista ajoissa, putoaa listalta eikä saa uusia holveja. Muiden valitsemiesi palveluntarjoajien kopiot eivät vaarannu – siksi kannattaa valita kaksi tai kolme eri maista.",
      },
      {
        q: "Miten palveluntarjoajat tarkastetaan?",
        a: "Ennen hyväksyntää sovellus tarkistaa automaattisesti, että palveluntarjoajan tallennustila toimii ja että sen maksutapa on kelvollinen, ja alustan pääkäyttäjä hyväksyy tai hylkää hakemuksen. Hyväksynnän jälkeen palveluntarjoajan on vahvistettava kuukausittain, että kaikki nauhat ovat saatavilla; tämä vahvistus on palveluntarjoajan oma ilmoitus – alusta ei tarkasta nauhoja fyysisesti. Historia – tehdyt tarkistukset ja poikkeamat – on julkinen, eikä palveluntarjoaja voi poistaa sitä.",
        terms: true,
      },
      {
        q: "Miten Bitcoin-maksu toimii?",
        a: [
          p.bitcoinEnabled === false ? "Bitcoin-maksu ei ole tällä hetkellä käytössä alustalla; voit maksaa kortilla niille palveluntarjoajille, jotka hyväksyvät kortit." : null,
          p.quoteMinutes
            ? `Jos palveluntarjoaja hyväksyy Bitcoinin, sovellus näyttää sinulle yhden palveluntarjoajan osoitteista ja tarkan summan, joka on voimassa ${p.quoteMinutes} minuutin ajan.`
            : "Jos palveluntarjoaja hyväksyy Bitcoinin, sovellus näyttää sinulle yhden palveluntarjoajan osoitteista ja tarkan summan, joka on voimassa rajoitetun ajan.",
          p.confirmations ? `Maksu vahvistetaan ${p.confirmations} verkkovahvistuksen jälkeen.` : null,
          "Pienempää summaa tai voimassaolon päättymisen jälkeen saapuvaa maksua ei vahvisteta automaattisesti: palveluntarjoaja tarkistaa sen. Bitcoin-transaktiot ovat luonteeltaan julkisia.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Miksi LTO-nauha?",
        a: "Magneettinauha on tehty arkistointiin: kasetit ovat hyllyssä irti kaikista verkoista ja sopivat tiedoille, jotka kirjoitetaan kerran ja luetaan harvoin. Siksi et maksa siitä kuukausittain.",
      },
      {
        q: "Voinko lisätä tiedostoja sinetöinnin jälkeen?",
        a: "Et. Sinetöity holvi ei muutu koskaan. Uusia tietoja varten luot uuden holvin.",
      },
      {
        q: "Entä jos en saa latausta valmiiksi ajoissa?",
        a: "Voit jatkaa väliaikaista tilaa sovelluksesta yhdellä maksulla kullekin palveluntarjoajalle. Jos tila vanhenee, sovellus näyttää, mihin asti voit vielä jatkaa sitä; sen jälkeen sinetöimättömät tiedot poistetaan.",
      },
      {
        q: "Kuinka kauan palautus kestää?",
        a: "Kukin palveluntarjoaja tarjoaa yhden tai useamman tavoiteajan (esimerkiksi 24 tuntia, 7 tai 30 päivää) eri hinnoin. Sovellus näyttää tavoiteajan ja hinnan ennen kuin maksat, ja valmistellut tiedot ovat ladattavissa palveluntarjoajan määrittämän määrän päiviä.",
      },
      {
        q: "Voitteko palauttaa tietoni, jos kadotan holvin salalauseen?",
        a: "Emme. Sen enempää alustalla kuin palveluntarjoajillakaan ei ole holvin salalausetta eikä avaintasi, eikä tietojen salausta voi purkaa ilman niitä. Sama pätee, jos kadotat arkistokoodin.",
      },
      {
        q: "Voinko antaa holvin jollekulle toiselle?",
        a: "Voit. Sinetöity holvi voidaan siirtää sovelluksesta toiselle ZeroBunker-tilille; avaimen ja koodin luovutat itse.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Yhteystiedot",
    legal: "Oikeudelliset tiedot",
    terms: "Käyttöehdot",
    privacy: "Tietosuojaseloste",
    operator: "Alustan ylläpitäjä",
    legalNote: "Oikeudelliset tekstit (käyttöehdot, tietosuojaseloste) ovat saatavilla romaniaksi ja englanniksi.",
    openSource: "Lähdekoodi",
    repoServer: "Palvelin",
    repoDesktop: "Työpöytäsovellus",
    repoWebsite: "Tämä verkkosivusto",
    license: (l: string) => `${l}-lisenssi`,
  },

  termsPage: {
    title: "Käyttöehdot — ZeroBunker",
    description: "ZeroBunkerin käyttöehdot: alusta, itsenäiset palveluntarjoajat ja asiakkaat, maksut, arkistointi ja palautus.",
    back: "Takaisin etusivulle",
  },

  privacyPage: {
    title: "Tietosuojaseloste — ZeroBunker",
    description:
      "Mitä tietoja ZeroBunker ja valitsemasi palveluntarjoajat käsittelevät, miksi ja kuinka kauan – ja mitä kukaan ei näe: tiedostosi salataan omalla laitteellasi.",
  },

  legalLinks: { terms: "Käyttöehdot", privacy: "Tietosuojaseloste" },
};

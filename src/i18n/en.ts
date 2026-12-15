/* English copy. Same shape as src/i18n/ro.ts. */
import { NB, plural, type P } from "./shared";
import type { Content } from "./ro";

/** "1 to 3" when the limit is known, otherwise a phrase without a number. */
const range = (p: P) => (p.maxProviders ? `1 to ${p.maxProviders}` : "one or more");

export const en: Content = {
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
  langSwitch: { label: "Language", menu: "Choose language" },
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
      `You choose ${range(p)} companies and each keeps a full copy. There is no central company holding all the archives or the money: every copy and every payment goes straight to the company you chose. No monthly subscription.`,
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
          `You choose ${range(p)} companies, ideally in different countries.`,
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
      text: `Choose ${range(p)} companies; each keeps a full copy, in its own country, on its own cartridges. If one drops out, the copies with the others are not affected.`,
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
        text: `From the public directory, pick ${range(p)} providers — independent companies: you see each one’s country, prices, payment methods and history. Each will keep a full copy.`,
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
    live: {
      updated: (time: string) => `Updated at ${time}`,
      stale: (time: string) => `Could not refresh the list; showing data from ${time}.`,
      label: "Live data from the directory",
    },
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
    intro: (p: P) => `Pick the size, the upload days and ${range(p)} providers.`,
    size: "How much space?",
    sizeCustom: "Other size, in GB",
    days: "How many upload days?",
    daysCustom: "Other number of days",
    daysUnit: (n: number) => (n === 1 ? "1 day" : `${n} days`),
    providers: "Providers",
    providerN: (n: number) => `Provider ${n}`,
    add: "Add a provider",
    remove: "Remove",
    dropped: (names: string) => `${names} is no longer in the directory and was removed from the calculation.`,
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
    legalNote: "",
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

/* French copy. Same shape as src/i18n/ro.ts. */
import { NB, plural, type P } from "./shared";
import type { Content } from "./ro";

/**
 * "de 1 à 3" when the limit is known, otherwise a phrase without a number.
 * `fem` = the noun that follows is feminine ("entreprises"), for "une ou plusieurs".
 */
const range = (p: P, fem = false) =>
  p.maxProviders ? `de 1 à ${p.maxProviders}` : fem ? "une ou plusieurs" : "un ou plusieurs";

export const fr: Content = {
  meta: {
    title: "ZeroBunker — un projet ouvert de stockage à froid sur bande LTO, avec des entreprises indépendantes",
    description:
      "ZeroBunker n’est pas une entreprise de stockage : c’est un projet open source doté d’un annuaire d’entreprises indépendantes. Vous chiffrez sur votre appareil, vous choisissez les entreprises, et chacune conserve une copie sur bande LTO hors ligne.",
    ogLocale: "fr_FR",
  },
  skip: "Aller au contenu",
  nav: {
    label: "Sections",
    menu: "Menu",
    how: "Comment ça marche",
    roles: "Qui fait quoi",
    providers: "Prestataires et tarifs",
    become: "Devenir prestataire",
    downloads: "Télécharger",
    faq: "FAQ",
  },
  theme: { label: "Thème", system: "Selon le système", light: "Clair", dark: "Sombre" },
  langSwitch: { label: "Langue", menu: "Choisir la langue" },
  ids: {
    how: "comment-ca-marche",
    roles: "qui-fait-quoi",
    zk: "zero-knowledge",
    providers: "prestataires",
    transparency: "transparence",
    become: "devenir-prestataire",
    openSource: "open-source",
    downloads: "telecharger",
    faq: "faq",
  },

  hero: {
    eyebrow: "Un projet ouvert et distribué · Zero Knowledge Cold Storage",
    title: "Le stockage à froid sur bande LTO, auprès d’entreprises indépendantes que vous choisissez.",
    lead:
      "ZeroBunker n’est pas une entreprise de stockage. C’est un projet ouvert : un logiciel open source et un annuaire où des entreprises indépendantes — chacune avec son propre matériel, son pays, ses tarifs et ses comptes de paiement — conservent des copies de vos archives, chiffrées sur votre propre appareil.",
    lead2: (p: P) =>
      `Vous choisissez ${range(p, true)} entreprises et chacune conserve une copie complète. Aucune entreprise centrale ne détient toutes les archives ni l’argent${NB}: chaque copie et chaque paiement vont directement à l’entreprise que vous avez choisie. Sans abonnement mensuel.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Dans l’annuaire aujourd’hui${NB}: ${p.providerCount} ${plural(p.providerCount, "entreprise approuvée", "entreprises approuvées")} dans ${p.countryCount} ${plural(p.countryCount, "pays", "pays")}.`
        : p.listState === "empty"
          ? "L’annuaire ne compte encore aucune entreprise approuvée ; il s’ouvre au fil des approbations."
          : null,
    statusLink: "Voir l’annuaire",
    ctaDownload: "Télécharger l’application",
    ctaProviders: "Voir les prestataires et les tarifs",
    card: {
      title: "Comment vous payez",
      inLabel: "À l’entrée",
      inNote: "espace temporaire + archivage, une seule fois",
      storeLabel: "Pendant le stockage sur bande",
      storeNote: "sans frais mensuels ni annuels",
      outLabel: "À la sortie",
      outNote: "restauration, uniquement si vous en avez besoin",
      perTb: `/${NB}TB`,
      perMonth: "/ mois",
      from: "à partir de",
      fromArchive: "archivage",
      fromRestore: "restauration",
      foot: (p: P) =>
        p.from
          ? `Tarifs fixés par chaque entreprise${NB}; les plus bas de l’annuaire actuel. S’y ajoute l’espace temporaire pendant l’envoi, à partir de ${p.from.staging}${NB}/${NB}TB${NB}/${NB}jour.`
          : p.listState === "empty"
            ? "Chaque entreprise fixe ses propres tarifs ; aucune entreprise ne figure encore dans l’annuaire."
            : "Chaque entreprise fixe ses propres tarifs. L’annuaire actuel, avec les tarifs, est affiché dans l’application.",
      noFee: "Le projet ne prélève aucune commission.",
    },
  },

  roles: {
    title: "Qui fait quoi",
    intro: "ZeroBunker réunit trois parties. Aucune ne détient à elle seule les archives et l’argent de tous.",
    cards: (p: P) => [
      {
        title: "Le projet ZeroBunker",
        sub: "le logiciel et l’annuaire",
        does: [
          p.license
            ? `Publie le logiciel open source, sous licence ${p.license}${NB}: le serveur et l’application de bureau.`
            : "Publie le logiciel open source : le serveur et l’application de bureau.",
          "Gère l’annuaire public des entreprises et approuve chacune d’elles avant qu’elle n’y apparaisse.",
          "Fait respecter la règle de vérification mensuelle et publie l’historique de chaque entreprise, incidents compris.",
          "Héberge votre compte et les fiches de vos coffres, sans pouvoir en lire le contenu.",
        ],
        not: "Ne détient aucune bande, ne reçoit aucun paiement et ne prélève aucune commission.",
      },
      {
        title: "Les entreprises participantes",
        sub: "les prestataires de stockage",
        does: [
          "Des entreprises indépendantes, chacune avec son propre matériel LTO, son pays, son stockage, ses tarifs et ses comptes de paiement (cartes via Stripe et/ou Bitcoin).",
          "Chacune conserve une copie complète des coffres qui la choisissent : elle reçoit les données chiffrées, les écrit sur bande et les conserve hors ligne.",
          "Reçoit les paiements directement et effectue les restaurations.",
          "Confirme chaque mois que toutes les bandes sont disponibles ; sinon, elle sort de l’annuaire.",
        ],
        not: "Ne peut pas lire les données et ne reçoit, via la plateforme, ni votre nom ni celui du coffre.",
      },
      {
        title: "Vous, le client",
        sub: "la clé reste chez vous",
        does: [
          "Vous chiffrez les données sur votre ordinateur, dans l’application.",
          `Vous choisissez ${range(p, true)} entreprises, idéalement dans des pays différents.`,
          "Vous payez chaque entreprise directement, une seule fois à la création ; une restauration, uniquement à l’entreprise auprès de laquelle vous restaurez.",
          "Vous conservez la phrase secrète du coffre et le code d’archive.",
        ],
        not: "Sans votre phrase secrète et votre code, personne ne peut ouvrir les données.",
      },
    ],
    join: "Vous dirigez une entreprise équipée en LTO ? Devenez prestataire",
  },

  benefitsTitle: "Pourquoi un projet distribué",
  facts: (p: P) => [
    {
      title: "Pas d’entreprise unique au centre",
      text: `Choisissez ${range(p, true)} entreprises${NB}; chacune conserve une copie complète, dans son propre pays, sur ses propres cartouches. Si l’une d’elles se retire, les copies conservées par les autres ne sont pas affectées.`,
    },
    { title: "Chiffré sur votre appareil", text: "L’application chiffre vos fichiers avec age avant qu’ils ne quittent votre ordinateur. Ni les entreprises ni le projet ne peuvent les lire." },
    { title: "Bande LTO, hors ligne", text: "Chaque copie est écrite sur des cartouches LTO conservées à l’écart de tout réseau." },
    { title: "Ni coût récurrent, ni commission", text: "Vous payez une seule fois, à la création, directement à chaque entreprise. Pas de frais mensuels ; le projet ne prélève rien sur le paiement." },
    { title: "Historique public", text: "Chaque entreprise dispose d’un historique public : depuis quand elle archive, le volume qu’elle a scellé, les vérifications mensuelles et les incidents, avec rapport." },
    {
      title: "Open source",
      text: p.license
        ? `Le serveur et l’application de bureau sont open source (${p.license}). Vous pouvez vérifier exactement ce que fait chacun d’eux.`
        : "Le serveur et l’application de bureau sont open source. Vous pouvez vérifier exactement ce que fait chacun d’eux.",
    },
  ],

  how: {
    title: "Comment ça marche",
    intro: "Tout se passe dans l’application de bureau, la même pour les clients et pour les prestataires.",
    steps: (p: P) => [
      {
        title: "Choisissez l’espace et la clé",
        text: "Choisissez la quantité d’espace temporaire nécessaire et le nombre de jours souhaité pour l’envoi, puis la clé du coffre : une phrase secrète ou votre propre clé age. La phrase secrète ne quitte jamais votre ordinateur.",
      },
      {
        title: "Choisissez les entreprises",
        text: `Dans l’annuaire public, sélectionnez ${range(p)} prestataires — des entreprises indépendantes${NB}: vous voyez le pays, les tarifs, les moyens de paiement et l’historique de chacun. Chacun conservera une copie complète.`,
      },
      {
        title: "Payez chaque prestataire",
        text: "Un paiement par prestataire choisi, directement sur son compte, par carte ou en Bitcoin : espace temporaire et archivage, calculés sur la taille choisie. Le coffre s’ouvre une fois tous les paiements effectués.",
      },
      {
        title: "L’application chiffre et envoie",
        text: "Chaque fichier est chiffré une seule fois, sur votre ordinateur, et le même contenu chiffré est envoyé dans l’espace temporaire de chaque prestataire.",
      },
      {
        title: "Scellez et recevez le code",
        text: "Le scellement est gratuit. Vous recevez un code d’archive du type ZB-XXXX-XXXX-XXXX-XXXX, et chaque prestataire écrit sa copie sur bande LTO, conservée hors ligne.",
      },
      {
        title: "Restaurez quand vous en avez besoin",
        text: "Saisissez le code, choisissez le prestataire auprès duquel restaurer et réglez ses frais de restauration. Vous téléchargez les données dans l’application, qui les déchiffre sur votre ordinateur.",
      },
    ],
  },

  zk: {
    title: "Vous seul détenez la clé",
    intro:
      "« Zero knowledge » signifie que votre archive est conservée sans que personne d’autre puisse la lire. Le chiffrement a lieu sur votre ordinateur, et la clé comme le code d’archive restent chez vous.",
    cols: [
      {
        title: "Ce que voit la plateforme",
        items: ["Votre adresse e-mail et le nom de votre compte", "Le nom, la taille et le statut du coffre", "Les prestataires choisis et les paiements (montants, statut)"],
      },
      {
        title: "Ce que voit un prestataire",
        items: [
          "Les identifiants du coffre et de sa copie",
          "Les tailles et les sommes de contrôle des données chiffrées",
          "Les paiements liés à sa copie — ni votre nom, ni votre e-mail, ni le nom du coffre",
        ],
      },
      {
        title: "Ce que personne d’autre que vous ne voit",
        items: [
          "Le contenu de vos fichiers",
          "Les noms des fichiers et l’arborescence des dossiers",
          "La phrase secrète du coffre ou votre clé age secrète",
          "Le code d’archive, une fois que vous avez confirmé l’avoir sauvegardé",
        ],
      },
    ],
    keyTitle: "La clé reste sous votre responsabilité",
    key:
      "Comme personne d’autre ne possède la clé, personne ne peut la recréer : sans la phrase secrète du coffre (ou le fichier de clé age) et le code d’archive, les données ne peuvent pas être ouvertes. Conservez-les en lieu sûr, séparément l’un de l’autre. Le mot de passe de votre compte peut être réinitialisé à tout moment.",
  },

  market: {
    title: "Prestataires et tarifs",
    intro:
      "Chaque prestataire fixe ses propres tarifs. Vous payez une seule fois, à la création, chaque prestataire choisi : l’espace temporaire pour la période d’envoi et l’archivage, tous deux calculés sur la taille choisie. Vous ne payez une restauration qu’au prestataire auprès duquel vous restaurez. Rien entre les deux : ni frais de stockage, ni frais de plateforme.",
    summary: (n: number, c: number) => `${n} ${n === 1 ? "prestataire approuvé" : "prestataires approuvés"} dans ${c} pays`,
    fromArchive: "Archivage",
    fromStaging: "Espace temporaire",
    fromRestore: "Restauration",
    from: "à partir de",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}jour`,
    unavailableTitle: "La liste actuelle des prestataires est affichée dans l’application",
    unavailable:
      "Nous n’avons pas pu charger la liste publique des prestataires pour le moment. Chaque prestataire fixe ses propres tarifs ; l’application affiche la liste à jour avec les tarifs, le pays, les moyens de paiement et l’historique de chacun.",
    emptyTitle: "Aucun prestataire référencé pour l’instant",
    empty: "L’annuaire s’ouvre au fil de l’approbation des entreprises. Leurs tarifs, leurs pays et leur historique apparaîtront ici, directement depuis l’annuaire.",
    emptyCta: "Vous dirigez une entreprise équipée en LTO ? Devenez prestataire",
    live: {
      updated: (time: string) => `Mis à jour à ${time}`,
      stale: (time: string) => `Impossible d’actualiser la liste${NB}; affichage des données de ${time}.`,
      label: "Données en direct de l’annuaire",
    },
    sortLabel: "Trier par",
    sort: { price: "prix", name: "nom", country: "pays" },
    cols: {
      provider: "Prestataire",
      country: "Pays",
      archive: "Archivage",
      staging: "Espace temporaire",
      restore: "Restauration",
      methods: "Paiement",
      history: "Historique",
    },
    method: { card: "Carte", bitcoin: "Bitcoin" },
    tier: { h24: "24 h", d7: "7 jours", d30: "30 jours" },
    tierLong: { h24: "sous 24 heures", d7: "sous 7 jours", d30: "sous 30 jours" },
    since: (d: string) => `depuis ${d}`,
    newProvider: "aucun coffre pour l’instant",
    sealed: (s: string) => `${s} scellés`,
    verifications: (done: number, exp: number) => `vérifications mensuelles${NB}: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "aucun incident" : n === 1 ? "1 incident" : `${n} incidents`),
    details: "Détails",
    languages: "Langues",
    contact: "Contact",
    downloadDays: (d: number) => `Les données restaurées peuvent être téléchargées pendant ${d} jours.`,
    incidentsTitle: "Incidents publiés",
    copiesAffected: (n: number) => (n === 1 ? "1 copie concernée" : `${n} copies concernées`),
    adminNote: "Note de la plateforme",
    showAll: (n: number) => `Afficher tous les prestataires (${n})`,
    showLess: "Afficher moins",
    rules: (p: P) => [
      "Chaque prestataire choisi conserve une copie complète ; vous payez à chacun l’espace temporaire et l’archivage, à ses propres tarifs.",
      "L’archivage est facturé sur l’espace choisi, et non sur ce que vous envoyez réellement. L’espace inutilisé n’est pas remboursé.",
      "Le scellement est gratuit. S’il vous faut plus de jours d’envoi, vous prolongez l’espace temporaire, avec un paiement à chaque prestataire.",
      "Une restauration est facturée sur le volume scellé et payée au prestataire auprès duquel vous restaurez.",
      p.min ? `Tarifs en euros. Chaque paiement est soumis à un minimum de ${p.min}. 1 TB = 1000 GB.` : "Tarifs en euros. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Les mêmes tarifs que dans l’application, qui vous indique le montant exact pour chaque prestataire avant le paiement.",
  },

  calc: {
    title: "Calculateur",
    intro: (p: P) => `Choisissez la taille, les jours d’envoi et ${range(p)} prestataires.`,
    size: "Combien d’espace ?",
    sizeCustom: "Autre taille, en GB",
    days: "Combien de jours d’envoi ?",
    daysCustom: "Autre nombre de jours",
    daysUnit: (n: number) => (n === 1 ? "1 jour" : `${n} jours`),
    providers: "Prestataires",
    providerN: (n: number) => `Prestataire ${n}`,
    add: "Ajouter un prestataire",
    remove: "Retirer",
    dropped: (names: string) => `${names} ne figure plus dans l’annuaire et a été retiré du calcul.`,
    nowTitle: "À la création, un paiement à chaque prestataire",
    stagingLine: (size: string, days: string) => `Espace temporaire, ${size} × ${days}`,
    archiveLine: (size: string) => `Archivage, ${size}`,
    payTo: (name: string) => `Paiement à ${name}`,
    total: "Total à la création",
    minApplied: (min: string) => `inclut le minimum de ${min} par paiement`,
    storeTitle: "Pendant le stockage sur bande",
    storeLine: "Stockage, quelle qu’en soit la durée",
    laterTitle: "Plus tard, seulement si vous restaurez — auprès d’un prestataire de votre choix",
    restoreLine: (name: string) => `Restauration auprès de ${name}`,
    laterNote: "Les restaurations sont facturées sur le volume réellement scellé. Ici, nous supposons que vous avez rempli tout l’espace.",
    gb: "GB",
  },

  transparency: {
    title: "Transparence",
    paras: [
      "ZeroBunker ne promet pas « pour toujours » — personne ne peut honnêtement le promettre. Le projet promet un processus transparent et un chiffrement zero-knowledge, et les entreprises participantes prennent toutes les mesures raisonnables pour que votre archive puisse être récupérée tant que le service existe.",
      "Pour des données irremplaçables, nous recommandons toujours la règle 3-2-1 : trois copies, sur au moins deux types de supports, dont une dans un autre lieu. Des copies chez des prestataires situés dans des pays différents y contribuent ; ZeroBunker reste une copie supplémentaire, pas la seule.",
    ],
    doTitle: "Ce que fait concrètement le projet",
    do: [
      "Approuve chaque prestataire avant son référencement, une fois que son stockage et son moyen de paiement ont passé les contrôles automatiques.",
      "Exige de chaque prestataire qu’il confirme chaque mois que toutes les bandes sont disponibles ; un prestataire qui ne confirme pas à temps est retiré de la liste jusqu’à ce qu’il le fasse.",
      "Publie l’historique de chaque prestataire, y compris les incidents de perte de données, avec un rapport public que le prestataire ne peut ni modifier ni supprimer.",
      "Ne détient l’argent de personne et ne prélève aucune commission : chaque paiement va directement au prestataire.",
    ],
    termsLink: "Lire les conditions générales",
  },

  become: {
    title: "Devenir prestataire",
    intro:
      "Vous disposez d’un équipement LTO et souhaitez conserver des archives pour d’autres ? Sur ZeroBunker, vous fixez vos propres tarifs, recevez les paiements directement sur votre propre compte et ne versez aucune commission à la plateforme.",
    needTitle: "Ce qu’il vous faut",
    needs: [
      "La capacité d’écrire et de lire des cartouches LTO, et un lieu pour les conserver hors ligne.",
      "Un stockage compatible S3 pour les données envoyées temporairement — par exemple Hetzner Object Storage, ou tout autre service compatible S3.",
      "Au moins un moyen de paiement : un compte Stripe (pour les cartes) et/ou un portefeuille Bitcoin (une clé publique étendue ou une adresse).",
      "L’engagement de confirmer chaque mois que toutes les bandes sont disponibles, et de déclarer ouvertement toute copie perdue.",
    ],
    howTitle: "Comment candidater",
    steps: [
      "Téléchargez l’application et créez un compte prestataire.",
      "Complétez votre profil public : nom, pays, langues, contact et tarifs.",
      "Connectez votre stockage et votre moyen de paiement ; l’application les vérifie automatiquement.",
      "Envoyez votre candidature ; la plateforme l’examine, puis vous approuve ou vous indique ce qui manque.",
    ],
    note: "Les clés d’accès au stockage, la clé Stripe et la clé Bitcoin sont conservées chiffrées et ne sont montrées à personne, administrateurs de la plateforme compris.",
    cta: "Télécharger l’application",
  },

  openSource: {
    title: "Open source",
    text: "Le code du serveur et celui de l’application de bureau sont ouverts : vous pouvez vérifier par vous-même comment les données sont chiffrées, ce qui parvient à la plateforme et ce qui parvient aux prestataires.",
    server: "Code du serveur",
    desktop: "Code de l’application de bureau",
    license: (l: string) => `Licence${NB}: ${l}`,
  },

  downloads: {
    title: "Télécharger l’application",
    intro: "Une seule application de bureau, pour les clients et les prestataires : chiffrement, envoi, scellement et restauration.",
    desktopTitle: "Ordinateur",
    storesTitle: "Boutiques d’applications",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon et Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Télécharger",
    open: "Ouvrir",
    soon: "Bientôt disponible",
    note: "Les programmes d’installation sont publiés sur GitHub Releases, dans le dépôt de l’application. Pour l’instant, ils ne sont pas signés numériquement : votre système d’exploitation affichera donc un avertissement lors de l’installation.",
  },

  faq: {
    title: "Questions",
    termsLink: "conditions générales",
    items: (p: P) => [
      {
        q: "Qui détient mon argent ?",
        a: "Personne d’autre que le prestataire que vous payez. Chaque paiement va directement au prestataire : par carte, via son propre compte Stripe, ou en Bitcoin, sur son propre portefeuille. La plateforme ne reçoit, ne détient ni ne transfère d’argent, et ne prélève aucune commission. Les remboursements, lorsqu’ils sont dus, sont effectués par le prestataire.",
      },
      {
        q: "Les prestataires peuvent-ils lire mes données ?",
        a: "Non. Ils ne reçoivent que des données chiffrées sur votre ordinateur. Via la plateforme, un prestataire voit les identifiants du coffre et de sa copie, ainsi que les tailles et les sommes de contrôle des données chiffrées — ni votre nom, ni votre e-mail, ni le nom du coffre. Si vous payez par carte, le prestataire voit dans son propre compte Stripe ce que vous saisissez lors du paiement.",
      },
      {
        q: "Et si un prestataire perd une bande ou disparaît ?",
        a: "Un prestataire qui perd une copie doit le déclarer lors de la vérification mensuelle : la copie est marquée comme perdue, vous recevez un e-mail et l’incident apparaît dans l’historique public du prestataire. Un prestataire qui ne confirme pas à temps est retiré de la liste et ne reçoit plus de nouveaux coffres. Les copies conservées par les autres prestataires que vous avez choisis ne sont pas affectées — c’est pourquoi il vaut la peine d’en choisir deux ou trois, dans des pays différents.",
      },
      {
        q: "Comment les prestataires sont-ils contrôlés ?",
        a: "Avant l’approbation, l’application vérifie automatiquement que le stockage du prestataire fonctionne et que son moyen de paiement est valide, et un administrateur de la plateforme approuve ou rejette la candidature. Une fois approuvé, le prestataire doit confirmer chaque mois que toutes les bandes sont disponibles ; cette confirmation est une déclaration du prestataire lui-même — la plateforme n’inspecte pas physiquement les bandes. L’historique — vérifications effectuées et incidents — est public et ne peut pas être supprimé par le prestataire.",
        terms: true,
      },
      {
        q: "Comment fonctionne le paiement en Bitcoin ?",
        a: [
          p.bitcoinEnabled === false
            ? "Le paiement en Bitcoin n’est pas activé sur la plateforme pour le moment ; vous pouvez payer par carte les prestataires qui acceptent les cartes."
            : null,
          p.quoteMinutes
            ? `Si le prestataire accepte le Bitcoin, l’application vous affiche l’une de ses adresses et le montant exact, valable ${p.quoteMinutes} minutes.`
            : "Si le prestataire accepte le Bitcoin, l’application vous affiche l’une de ses adresses et le montant exact, valable pendant une durée limitée.",
          p.confirmations ? `Le paiement est confirmé après ${p.confirmations} confirmations du réseau.` : null,
          "Un montant inférieur, ou un paiement arrivé après l’expiration, n’est pas confirmé automatiquement : le prestataire l’examine. Les transactions Bitcoin sont publiques par nature.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Pourquoi la bande LTO ?",
        a: "La bande magnétique est conçue pour l’archivage : les cartouches restent sur une étagère, déconnectées de tout réseau, et conviennent aux données que l’on écrit une fois et que l’on lit rarement. C’est pourquoi vous ne payez pas de mensualité pour ce stockage.",
      },
      {
        q: "Puis-je ajouter des fichiers après le scellement ?",
        a: "Non. Un coffre scellé ne change plus jamais. Pour de nouvelles données, vous créez un nouveau coffre.",
      },
      {
        q: "Et si je ne termine pas l’envoi à temps ?",
        a: "Vous pouvez prolonger l’espace temporaire depuis l’application, avec un paiement à chaque prestataire. S’il expire, l’application vous indique jusqu’à quand vous pouvez encore le prolonger ; passé ce délai, les données non scellées sont supprimées.",
      },
      {
        q: "Combien de temps prend une restauration ?",
        a: "Chaque prestataire propose un ou plusieurs délais cibles (par exemple 24 heures, 7 ou 30 jours) à des prix différents. L’application affiche le délai et le prix avant le paiement, et les données préparées peuvent être téléchargées pendant un nombre de jours fixé par le prestataire.",
      },
      {
        q: "Pouvez-vous récupérer mes données si je perds la phrase secrète du coffre ?",
        a: "Non. Ni la plateforme ni les prestataires ne possèdent la phrase secrète du coffre ou votre clé, et sans elles les données ne peuvent pas être déchiffrées. Il en va de même si vous perdez le code d’archive.",
      },
      {
        q: "Puis-je céder un coffre à quelqu’un d’autre ?",
        a: "Oui. Un coffre scellé peut être transféré depuis l’application vers un autre compte ZeroBunker ; c’est à vous de transmettre la clé et le code.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Contact",
    legal: "Informations légales",
    terms: "Conditions générales",
    privacy: "Politique de confidentialité",
    operator: "Opérateur de la plateforme",
    legalNote: "Les textes juridiques (conditions générales, politique de confidentialité) sont disponibles en roumain et en anglais.",
    openSource: "Code source",
    repoServer: "Serveur",
    repoDesktop: "Application de bureau",
    repoWebsite: "Ce site web",
    license: (l: string) => `Licence ${l}`,
  },

  termsPage: {
    title: "Conditions générales — ZeroBunker",
    description: "Conditions générales de ZeroBunker : la plateforme, les prestataires indépendants et les clients, les paiements, l’archivage et la restauration.",
    back: "Retour à l’accueil",
  },

  privacyPage: {
    title: "Politique de confidentialité — ZeroBunker",
    description:
      "Quelles données ZeroBunker et les prestataires que vous choisissez traitent, pourquoi et pendant combien de temps — et ce que personne ne peut voir : vos fichiers sont chiffrés sur votre propre appareil.",
  },

  legalLinks: { terms: "Conditions générales", privacy: "Politique de confidentialité" },
};

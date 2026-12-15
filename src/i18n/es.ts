/* Spanish copy. Same shape as src/i18n/ro.ts. */
import { NB, plural, type P } from "./shared";
import type { Content } from "./ro";

/** "de 1 a 3" when the limit is known, otherwise a phrase without a number. Always followed by a feminine plural noun ("empresas"). */
const range = (p: P) => (p.maxProviders ? `de 1 a ${p.maxProviders}` : "una o varias");

export const es: Content = {
  meta: {
    title: "ZeroBunker — un proyecto abierto de almacenamiento en frío en LTO, con empresas independientes",
    description:
      "ZeroBunker no es una empresa de almacenamiento: es un proyecto de código abierto con un directorio de empresas independientes. Cifras en tu dispositivo, eliges las empresas y cada una guarda una copia en cinta LTO, sin conexión.",
    ogLocale: "es_ES",
  },
  skip: "Saltar al contenido",
  nav: {
    label: "Secciones",
    menu: "Menú",
    how: "Cómo funciona",
    roles: "Quién hace qué",
    providers: "Proveedores y precios",
    become: "Hazte proveedor",
    downloads: "Descargar",
    faq: "Preguntas frecuentes",
  },
  theme: { label: "Tema", system: "Igual que el sistema", light: "Claro", dark: "Oscuro" },
  langSwitch: { label: "Idioma", menu: "Elegir idioma" },
  ids: {
    how: "como-funciona",
    roles: "quien-hace-que",
    zk: "zero-knowledge",
    providers: "proveedores",
    transparency: "transparencia",
    become: "hazte-proveedor",
    openSource: "codigo-abierto",
    downloads: "descargar",
    faq: "preguntas",
  },

  hero: {
    eyebrow: "Un proyecto abierto y distribuido · Zero Knowledge Cold Storage",
    title: "Almacenamiento en frío en cinta LTO, con empresas independientes que eliges tú.",
    lead:
      "ZeroBunker no es una empresa de almacenamiento. Es un proyecto abierto: software de código abierto y un directorio en el que empresas independientes —cada una con su propio equipo, país, precios y cuentas de cobro— guardan copias de tus archivos, cifrados en tu propio dispositivo.",
    lead2: (p: P) =>
      `Eliges ${range(p)} empresas y cada una guarda una copia completa. No hay ninguna empresa central que tenga todos los archivos ni el dinero: cada copia y cada pago van directamente a la empresa que has elegido. Sin suscripción mensual.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Ahora en el directorio: ${p.providerCount} ${plural(p.providerCount, "empresa aprobada", "empresas aprobadas")} en ${p.countryCount} ${plural(p.countryCount, "país", "países")}.`
        : p.listState === "empty"
          ? "El directorio aún no tiene empresas aprobadas; se irá abriendo a medida que se aprueben."
          : null,
    statusLink: "Ver el directorio",
    ctaDownload: "Descargar la aplicación",
    ctaProviders: "Ver proveedores y precios",
    card: {
      title: "Cómo pagas",
      inLabel: "Al entrar",
      inNote: "espacio temporal + archivado, una sola vez",
      storeLabel: "Mientras está en cinta",
      storeNote: "sin cuota mensual ni anual",
      outLabel: "Al salir",
      outNote: "restauración, solo cuando la necesites",
      perTb: `/${NB}TB`,
      perMonth: "/ mes",
      from: "desde",
      fromArchive: "archivado",
      fromRestore: "restauración",
      foot: (p: P) =>
        p.from
          ? `Precios fijados por cada empresa; los más bajos del directorio actual. Más el espacio temporal mientras subes los datos, desde ${p.from.staging}${NB}/${NB}TB${NB}/${NB}día.`
          : p.listState === "empty"
            ? "Cada empresa fija sus propios precios; todavía no hay ninguna empresa en el directorio."
            : "Cada empresa fija sus propios precios. El directorio actual, con los precios, aparece en la aplicación.",
      noFee: "El proyecto no cobra ninguna comisión.",
    },
  },

  roles: {
    title: "Quién hace qué",
    intro: "En ZeroBunker hay tres partes. Ninguna de ellas tiene por sí sola los archivos y el dinero de todos.",
    cards: (p: P) => [
      {
        title: "El proyecto ZeroBunker",
        sub: "el software y el directorio",
        does: [
          p.license
            ? `Publica el software de código abierto, con licencia ${p.license}: el servidor y la aplicación de escritorio.`
            : "Publica el software de código abierto: el servidor y la aplicación de escritorio.",
          "Mantiene el directorio público de empresas y aprueba cada empresa antes de que aparezca en él.",
          "Hace cumplir la regla de verificación mensual y publica el historial de cada empresa, incidentes incluidos.",
          "Aloja tu cuenta y los registros de tus bóvedas, sin poder leer su contenido.",
        ],
        not: "No guarda cintas, no recibe pagos y no cobra ninguna comisión.",
      },
      {
        title: "Las empresas participantes",
        sub: "los proveedores de almacenamiento",
        does: [
          "Empresas independientes, cada una con su propio equipo LTO, país, almacenamiento, precios y cuentas de cobro (tarjetas a través de Stripe y/o Bitcoin).",
          "Cada una guarda una copia completa de las bóvedas que la eligen: recibe los datos cifrados, los escribe en cinta y los guarda sin conexión.",
          "Recibe los pagos directamente y realiza las restauraciones.",
          "Confirma cada mes que todas las cintas están disponibles; si no lo hace, sale del directorio.",
        ],
        not: "No puede leer los datos y no recibe tu nombre ni el nombre de la bóveda a través de la plataforma.",
      },
      {
        title: "Tú, el cliente",
        sub: "la clave se queda contigo",
        does: [
          "Cifras los datos en tu ordenador, en la aplicación.",
          `Eliges ${range(p)} empresas, a ser posible en países distintos.`,
          "Pagas directamente a cada empresa, una sola vez, al crear la bóveda; una restauración, solo a la empresa desde la que restauras.",
          "Guardas la frase de contraseña de la bóveda y el código de archivo.",
        ],
        not: "Sin tu frase de contraseña y tu código, nadie puede abrir los datos.",
      },
    ],
    join: "¿Tienes una empresa con equipo LTO? Hazte proveedor",
  },

  benefitsTitle: "Por qué un proyecto distribuido",
  facts: (p: P) => [
    {
      title: "Ninguna empresa única en medio",
      text: `Elige ${range(p)} empresas; cada una guarda una copia completa, en su propio país, en sus propios cartuchos. Si una se retira, las copias que tienen las demás no se ven afectadas.`,
    },
    { title: "Cifrado en tu dispositivo", text: "La aplicación cifra tus ficheros con age antes de que salgan de tu ordenador. Ni las empresas ni el proyecto pueden leerlos." },
    { title: "Cinta LTO, sin conexión", text: "Cada copia se escribe en cartuchos LTO que se guardan desconectados de cualquier red." },
    { title: "Sin costes recurrentes ni comisiones", text: "Pagas una sola vez, al crear la bóveda, directamente a cada empresa. Sin cuota mensual; el proyecto no se queda con nada del pago." },
    { title: "Historial público", text: "Cada empresa tiene un historial público: desde cuándo archiva, cuánto ha sellado, las verificaciones mensuales y los incidentes, con un informe." },
    {
      title: "Código abierto",
      text: p.license
        ? `El servidor y la aplicación de escritorio son de código abierto (${p.license}). Puedes comprobar exactamente lo que hace cada uno.`
        : "El servidor y la aplicación de escritorio son de código abierto. Puedes comprobar exactamente lo que hace cada uno.",
    },
  ],

  how: {
    title: "Cómo funciona",
    intro: "Todo se hace en la aplicación de escritorio, la misma para clientes y proveedores.",
    steps: (p: P) => [
      {
        title: "Elige el espacio y la clave",
        text: "Elige cuánto espacio temporal necesitas y cuántos días quieres para subir los datos y, después, la clave de la bóveda: una frase de contraseña o una clave age propia. La frase de contraseña nunca sale de tu ordenador.",
      },
      {
        title: "Elige las empresas",
        text: `En el directorio público, elige ${range(p)} empresas independientes como proveedores: ves el país, los precios, los métodos de pago y el historial de cada una. Cada una guardará una copia completa.`,
      },
      {
        title: "Paga a cada proveedor",
        text: "Un pago por cada proveedor elegido, directamente a su cuenta, con tarjeta o en Bitcoin: espacio temporal y archivado, calculados sobre el tamaño elegido. La bóveda se abre cuando todos están pagados.",
      },
      {
        title: "La aplicación cifra y sube",
        text: "Cada fichero se cifra una sola vez, en tu ordenador, y el mismo contenido cifrado se sube al espacio temporal de cada proveedor.",
      },
      {
        title: "Sella y recibe el código",
        text: "El sellado es gratuito. Recibes un código de archivo del tipo ZB-XXXX-XXXX-XXXX-XXXX, y cada proveedor escribe su copia en cinta LTO, que se guarda sin conexión.",
      },
      {
        title: "Restaura cuando lo necesites",
        text: "Introduce el código, elige el proveedor desde el que quieres restaurar y paga su tarifa de restauración. Descargas los datos en la aplicación, que los descifra en tu ordenador.",
      },
    ],
  },

  zk: {
    title: "Solo tú tienes la clave",
    intro:
      "Zero-knowledge significa que tu archivo se guarda sin que nadie más pueda leerlo. El cifrado se hace en tu ordenador, y la clave y el código de archivo se quedan contigo.",
    cols: [
      {
        title: "Lo que ve la plataforma",
        items: ["Tu dirección de correo electrónico y el nombre de tu cuenta", "El nombre, el tamaño y el estado de la bóveda", "Los proveedores que has elegido y los pagos (importes, estado)"],
      },
      {
        title: "Lo que ve un proveedor",
        items: [
          "Los identificadores de la bóveda y de su copia",
          "Los tamaños y las sumas de verificación de los datos cifrados",
          "Los pagos de su copia, pero no tu nombre, tu correo electrónico ni el nombre de la bóveda",
        ],
      },
      {
        title: "Lo que nadie ve salvo tú",
        items: ["El contenido de tus ficheros", "Los nombres de los ficheros y la estructura de carpetas", "La frase de contraseña de tu bóveda o tu clave age secreta", "El código de archivo, una vez que confirmas que lo has guardado"],
      },
    ],
    keyTitle: "La clave queda a tu cargo",
    key:
      "Como nadie más tiene la clave, nadie puede volver a generarla: sin la frase de contraseña de la bóveda (o el fichero de la clave age) y el código de archivo, los datos no se pueden abrir. Guárdalos en un lugar seguro, por separado. La contraseña de tu cuenta se puede restablecer en cualquier momento.",
  },

  market: {
    title: "Proveedores y precios",
    intro:
      "Cada proveedor fija sus propios precios. Pagas una sola vez, al crear la bóveda, a cada proveedor elegido: el espacio temporal durante el periodo de subida y el archivado, ambos sobre el tamaño elegido. Una restauración la pagas solo al proveedor desde el que restauras. Nada entre medias: ni cuota de almacenamiento ni comisión de la plataforma.",
    summary: (n: number, c: number) => `${n} ${n === 1 ? "proveedor aprobado" : "proveedores aprobados"} en ${c} ${c === 1 ? "país" : "países"}`,
    fromArchive: "Archivado",
    fromStaging: "Espacio temporal",
    fromRestore: "Restauración",
    from: "desde",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}día`,
    unavailableTitle: "La lista actual de proveedores aparece en la aplicación",
    unavailable:
      "No hemos podido cargar la lista pública de proveedores en este momento. Cada proveedor fija sus propios precios; la aplicación muestra la lista al día con los precios, el país, los métodos de pago y el historial de cada proveedor.",
    emptyTitle: "Todavía no hay proveedores en la lista",
    empty: "El directorio se irá abriendo a medida que se aprueben empresas. Sus precios, países e historial aparecerán aquí, directamente desde el directorio.",
    emptyCta: "¿Tienes una empresa con equipo LTO? Hazte proveedor",
    live: {
      updated: (time: string) => `Actualizado a las ${time}`,
      stale: (time: string) => `No se ha podido actualizar la lista; se muestran los datos de las ${time}.`,
      label: "Datos en directo del directorio",
    },
    sortLabel: "Ordenar por",
    sort: { price: "precio", name: "nombre", country: "país" },
    cols: {
      provider: "Proveedor",
      country: "País",
      archive: "Archivado",
      staging: "Espacio temporal",
      restore: "Restauración",
      methods: "Pago",
      history: "Historial",
    },
    method: { card: "Tarjeta", bitcoin: "Bitcoin" },
    tier: { h24: "24 h", d7: "7 días", d30: "30 días" },
    tierLong: { h24: "en un plazo de 24 horas", d7: "en un plazo de 7 días", d30: "en un plazo de 30 días" },
    since: (d: string) => `desde ${d}`,
    newProvider: "aún sin bóvedas",
    sealed: (s: string) => `${s} sellados`,
    verifications: (done: number, exp: number) => `verificaciones mensuales: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "sin incidentes" : n === 1 ? "1 incidente" : `${n} incidentes`),
    details: "Detalles",
    languages: "Idiomas",
    contact: "Contacto",
    downloadDays: (d: number) => `Los datos restaurados se pueden descargar durante ${d} días.`,
    incidentsTitle: "Incidentes publicados",
    copiesAffected: (n: number) => (n === 1 ? "1 copia afectada" : `${n} copias afectadas`),
    adminNote: "Nota de la plataforma",
    showAll: (n: number) => `Mostrar todos los proveedores (${n})`,
    showLess: "Mostrar menos",
    rules: (p: P) => [
      "Cada proveedor elegido guarda una copia completa; a cada uno le pagas el espacio temporal y el archivado, según sus propios precios.",
      "El archivado se cobra sobre el espacio que has elegido, no sobre lo que subes realmente. El espacio no utilizado no se reembolsa.",
      "El sellado es gratuito. Si necesitas más días de subida, amplías el espacio temporal, con un pago a cada proveedor.",
      "Una restauración se cobra sobre lo que has sellado y se paga al proveedor desde el que restauras.",
      p.min ? `Precios en euros. Cada pago tiene un mínimo de ${p.min}. 1 TB = 1000 GB.` : "Precios en euros. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Los mismos precios que en la aplicación, que te muestra el importe exacto para cada proveedor antes de pagar.",
  },

  calc: {
    title: "Calculadora",
    intro: (p: P) => `Elige el tamaño, los días de subida y ${range(p)} empresas proveedoras.`,
    size: "¿Cuánto espacio?",
    sizeCustom: "Otro tamaño, en GB",
    days: "¿Cuántos días de subida?",
    daysCustom: "Otro número de días",
    daysUnit: (n: number) => (n === 1 ? "1 día" : `${n} días`),
    providers: "Proveedores",
    providerN: (n: number) => `Proveedor ${n}`,
    add: "Añadir un proveedor",
    remove: "Quitar",
    dropped: (names: string) => `${names} ya no está en el directorio y se ha quitado del cálculo.`,
    nowTitle: "Al crear la bóveda, un pago a cada proveedor",
    stagingLine: (size: string, days: string) => `Espacio temporal, ${size} × ${days}`,
    archiveLine: (size: string) => `Archivado, ${size}`,
    payTo: (name: string) => `Pago a ${name}`,
    total: "Total al crear la bóveda",
    minApplied: (min: string) => `incluye el mínimo de ${min} por pago`,
    storeTitle: "Mientras está en cinta",
    storeLine: "Almacenamiento, durante el tiempo que sea",
    laterTitle: "Más adelante, solo si restauras, desde un proveedor que elijas",
    restoreLine: (name: string) => `Restauración desde ${name}`,
    laterNote: "Las restauraciones se cobran sobre lo que has sellado realmente. Aquí suponemos que has llenado todo el espacio.",
    gb: "GB",
  },

  transparency: {
    title: "Transparencia",
    paras: [
      "ZeroBunker no promete «para siempre»: nadie puede prometerlo honestamente. El proyecto promete un proceso transparente y cifrado zero-knowledge, y las empresas participantes toman todas las medidas razonables para que tu archivo pueda recuperarse mientras exista el servicio.",
      "Para datos irreemplazables, siempre recomendamos la regla 3-2-1: tres copias, en al menos dos tipos de soporte, una de ellas en otra ubicación. Las copias con proveedores en países distintos ayudan; ZeroBunker sigue siendo una copia adicional, no la única.",
    ],
    doTitle: "Lo que hace el proyecto, en concreto",
    do: [
      "Aprueba a cada proveedor antes de incluirlo en la lista, una vez que su almacenamiento y su método de pago superan las comprobaciones automáticas.",
      "Exige a cada proveedor que confirme cada mes que todas las cintas están disponibles; un proveedor que no lo confirma a tiempo sale de la lista hasta que lo haga.",
      "Publica el historial de cada proveedor, incluidos los incidentes de pérdida de datos con un informe público, que el proveedor no puede editar ni borrar.",
      "No guarda el dinero de nadie ni cobra ninguna comisión: cada pago va directamente al proveedor.",
    ],
    termsLink: "Leer los términos y condiciones",
  },

  become: {
    title: "Hazte proveedor",
    intro:
      "¿Tienes equipo LTO y quieres guardar archivos de otras personas? En ZeroBunker fijas tus propios precios, recibes los pagos directamente en tu propia cuenta y no pagas ninguna comisión a la plataforma.",
    needTitle: "Qué necesitas",
    needs: [
      "Poder escribir y leer cartuchos LTO, y un lugar donde guardarlos sin conexión.",
      "Almacenamiento compatible con S3 para los datos subidos temporalmente; por ejemplo, Hetzner Object Storage o cualquier otro servicio compatible con S3.",
      "Al menos un método de pago: una cuenta de Stripe (para tarjetas) y/o un monedero de Bitcoin (una clave pública extendida o una dirección).",
      "Disposición a confirmar cada mes que todas las cintas están disponibles y a declarar abiertamente cualquier copia que se pierda.",
    ],
    howTitle: "Cómo presentar tu solicitud",
    steps: [
      "Descarga la aplicación y crea una cuenta de proveedor.",
      "Completa tu perfil público: nombre, país, idiomas, contacto y tus precios.",
      "Conecta tu almacenamiento y tu método de pago; la aplicación los comprueba automáticamente.",
      "Envía tu solicitud; la plataforma la revisa y te aprueba o te indica lo que falta.",
    ],
    note: "Las claves de acceso al almacenamiento, la clave de Stripe y la clave de Bitcoin se guardan cifradas y no se muestran a nadie, ni siquiera a los administradores de la plataforma.",
    cta: "Descargar la aplicación",
  },

  openSource: {
    title: "Código abierto",
    text: "El código del servidor y de la aplicación de escritorio es abierto: puedes comprobar por ti mismo cómo se cifran los datos, qué llega a la plataforma y qué llega a los proveedores.",
    server: "Código del servidor",
    desktop: "Código de la aplicación de escritorio",
    license: (l: string) => `Licencia: ${l}`,
  },

  downloads: {
    title: "Descargar la aplicación",
    intro: "Una sola aplicación de escritorio, para clientes y proveedores: cifrado, subida, sellado y restauración.",
    desktopTitle: "Escritorio",
    storesTitle: "Tiendas de aplicaciones",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon e Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Descargar",
    open: "Abrir",
    soon: "Próximamente",
    note: "Los instaladores se publican en GitHub Releases, en el repositorio de la aplicación. Por ahora no están firmados digitalmente, así que tu sistema operativo mostrará una advertencia al instalarlos.",
  },

  faq: {
    title: "Preguntas",
    termsLink: "términos y condiciones",
    items: (p: P) => [
      {
        q: "¿Quién tiene mi dinero?",
        a: "Nadie más que el proveedor al que pagas. Cada pago va directamente al proveedor: con tarjeta, a través de su propia cuenta de Stripe, o en Bitcoin, a su propio monedero. La plataforma no recibe, no guarda ni mueve dinero, y no cobra ninguna comisión. Los reembolsos, cuando correspondan, los hace el proveedor.",
      },
      {
        q: "¿Pueden los proveedores leer mis datos?",
        a: "No. Solo reciben datos cifrados en tu ordenador. A través de la plataforma, un proveedor ve los identificadores de la bóveda y de su copia, y los tamaños y las sumas de verificación de los datos cifrados, pero no tu nombre, tu correo electrónico ni el nombre de la bóveda. Si pagas con tarjeta, el proveedor ve en su propia cuenta de Stripe lo que introduces al pagar.",
      },
      {
        q: "¿Y si un proveedor pierde una cinta o desaparece?",
        a: "Un proveedor que pierde una copia debe declararlo en la verificación mensual: la copia se marca como perdida, recibes un correo electrónico y el incidente aparece en el historial público del proveedor. Un proveedor que no confirma a tiempo sale de la lista y no recibe bóvedas nuevas. Las copias que tienen los demás proveedores que elegiste no se ven afectadas; por eso vale la pena elegir dos o tres, en países distintos.",
      },
      {
        q: "¿Cómo se verifica a los proveedores?",
        a: "Antes de la aprobación, la aplicación comprueba automáticamente que el almacenamiento del proveedor funciona y que su método de pago es válido, y un administrador de la plataforma aprueba o rechaza la solicitud. Una vez aprobado, el proveedor debe confirmar cada mes que todas las cintas están disponibles; esa confirmación es una declaración del propio proveedor: la plataforma no inspecciona físicamente las cintas. El historial —verificaciones realizadas e incidentes— es público y el proveedor no puede borrarlo.",
        terms: true,
      },
      {
        q: "¿Cómo funciona el pago en Bitcoin?",
        a: [
          p.bitcoinEnabled === false ? "El pago en Bitcoin no está activado en la plataforma en este momento; puedes pagar con tarjeta a los proveedores que la aceptan." : null,
          p.quoteMinutes
            ? `Si el proveedor acepta Bitcoin, la aplicación te muestra una de sus direcciones y el importe exacto, válido durante ${p.quoteMinutes} minutos.`
            : "Si el proveedor acepta Bitcoin, la aplicación te muestra una de sus direcciones y el importe exacto, válido durante un tiempo limitado.",
          p.confirmations ? `El pago se confirma tras ${p.confirmations} confirmaciones de la red.` : null,
          "Un importe menor, o un pago que llega después del vencimiento, no se confirma automáticamente: lo revisa el proveedor. Las transacciones de Bitcoin son públicas por naturaleza.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "¿Por qué cinta LTO?",
        a: "La cinta magnética está hecha para archivar: los cartuchos se quedan en una estantería, desconectados de cualquier red, y son adecuados para datos que se escriben una vez y se leen rara vez. Por eso no pagas cada mes por ella.",
      },
      {
        q: "¿Puedo añadir ficheros después de sellar?",
        a: "No. Una bóveda sellada no cambia nunca. Para datos nuevos, creas una bóveda nueva.",
      },
      {
        q: "¿Y si no termino de subir los datos a tiempo?",
        a: "Puedes ampliar el espacio temporal desde la aplicación, con un pago a cada proveedor. Si vence, la aplicación te muestra hasta cuándo puedes todavía ampliarlo; después, los datos no sellados se borran.",
      },
      {
        q: "¿Cuánto tarda una restauración?",
        a: "Cada proveedor ofrece uno o varios plazos objetivo (por ejemplo, 24 horas, 7 o 30 días) a precios distintos. La aplicación te muestra el plazo y el precio antes de pagar, y los datos preparados se pueden descargar durante un número de días que fija el proveedor.",
      },
      {
        q: "¿Se pueden recuperar mis datos si pierdo la frase de contraseña de la bóveda?",
        a: "No. Ni la plataforma ni los proveedores tienen la frase de contraseña de la bóveda ni tu clave, y sin ellas los datos no se pueden descifrar. Lo mismo ocurre si pierdes el código de archivo.",
      },
      {
        q: "¿Puedo dar una bóveda a otra persona?",
        a: "Sí. Una bóveda sellada se puede transferir desde la aplicación a otra cuenta de ZeroBunker; la clave y el código se los entregas tú mismo.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Contacto",
    legal: "Legal",
    terms: "Términos y condiciones",
    privacy: "Política de privacidad",
    operator: "Operador de la plataforma",
    legalNote: "Los textos legales (términos y condiciones, política de privacidad) están disponibles en rumano y en inglés.",
    openSource: "Código fuente",
    repoServer: "Servidor",
    repoDesktop: "Aplicación de escritorio",
    repoWebsite: "Este sitio web",
    license: (l: string) => `Licencia ${l}`,
  },

  termsPage: {
    title: "Términos y condiciones — ZeroBunker",
    description: "Términos y condiciones de ZeroBunker: la plataforma, los proveedores independientes y los clientes, los pagos, el archivado y la restauración.",
    back: "Volver a la página de inicio",
  },

  privacyPage: {
    title: "Política de privacidad — ZeroBunker",
    description:
      "Qué datos tratan ZeroBunker y los proveedores que eliges, por qué y durante cuánto tiempo, y lo que nadie puede ver: tus ficheros se cifran en tu propio dispositivo.",
  },

  legalLinks: { terms: "Términos y condiciones", privacy: "Política de privacidad" },
};

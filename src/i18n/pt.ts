/* Portuguese copy. Same shape as src/i18n/ro.ts. */
import { NB, plural, type P } from "./shared";
import type { Content } from "./ro";

/**
 * "entre 1 e 3" when the limit is known, otherwise a phrase without a number.
 * Without a number the article must agree with the noun that follows:
 * "uma ou mais empresas" (feminine, default), "um ou mais fornecedores" (masculine, masc = true).
 */
const range = (p: P, masc = false) =>
  p.maxProviders ? `entre 1 e ${p.maxProviders}` : masc ? "um ou mais" : "uma ou mais";

export const pt: Content = {
  meta: {
    title: "ZeroBunker — um projeto aberto de armazenamento a frio em LTO, com empresas independentes",
    description:
      "O ZeroBunker não é uma empresa de armazenamento: é um projeto de código aberto com um diretório de empresas independentes. Cifra os dados no seu dispositivo, escolhe as empresas e cada uma guarda uma cópia em fita LTO offline.",
    ogLocale: "pt_PT",
  },
  skip: "Saltar para o conteúdo",
  nav: {
    label: "Secções",
    menu: "Menu",
    how: "Como funciona",
    roles: "Quem faz o quê",
    providers: "Fornecedores e preços",
    become: "Torne-se fornecedor",
    downloads: "Transferir",
    faq: "FAQ",
  },
  theme: { label: "Tema", system: "Igual ao sistema", light: "Claro", dark: "Escuro" },
  langSwitch: { label: "Idioma", menu: "Escolher idioma" },
  ids: {
    how: "como-funciona",
    roles: "quem-faz-o-que",
    zk: "zero-knowledge",
    providers: "fornecedores",
    transparency: "transparencia",
    become: "torne-se-fornecedor",
    openSource: "codigo-aberto",
    downloads: "transferir",
    faq: "faq",
  },

  hero: {
    eyebrow: "Um projeto aberto e distribuído · Zero Knowledge Cold Storage",
    title: "Armazenamento a frio em fita LTO, com empresas independentes à sua escolha.",
    lead:
      "O ZeroBunker não é uma empresa de armazenamento. É um projeto aberto: software de código aberto e um diretório onde empresas independentes — cada uma com o seu próprio equipamento, país, preços e contas de pagamento — guardam cópias dos seus arquivos, cifrados no seu próprio dispositivo.",
    lead2: (p: P) =>
      `Escolhe ${range(p)} empresas e cada uma guarda uma cópia completa. Não existe uma empresa central que detenha todos os arquivos nem o dinheiro: cada cópia e cada pagamento vão diretamente para a empresa que escolheu. Sem subscrição mensal.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Neste momento no diretório: ${p.providerCount} ${plural(p.providerCount, "empresa aprovada", "empresas aprovadas")} em ${p.countryCount} ${plural(p.countryCount, "país", "países")}.`
        : p.listState === "empty"
          ? "O diretório ainda não tem empresas aprovadas; vai abrindo à medida que as empresas forem aprovadas."
          : null,
    statusLink: "Ver o diretório",
    ctaDownload: "Transferir a aplicação",
    ctaProviders: "Ver fornecedores e preços",
    card: {
      title: "Como paga",
      inLabel: "À entrada",
      inNote: "espaço temporário + arquivamento, uma única vez",
      storeLabel: "Enquanto está em fita",
      storeNote: "sem taxa mensal nem anual",
      outLabel: "À saída",
      outNote: "restauro, só quando precisar",
      perTb: `/${NB}TB`,
      perMonth: "/ mês",
      from: "desde",
      fromArchive: "arquivamento",
      fromRestore: "restauro",
      foot: (p: P) =>
        p.from
          ? `Preços definidos por cada empresa; os mais baixos do diretório atual. A isto soma-se o espaço temporário durante o carregamento, desde ${p.from.staging}${NB}/${NB}TB${NB}/${NB}dia.`
          : p.listState === "empty"
            ? "Cada empresa define os seus próprios preços; ainda não há nenhuma empresa listada no diretório."
            : "Cada empresa define os seus próprios preços. O diretório atual, com preços, é apresentado na aplicação.",
      noFee: "O projeto não cobra qualquer comissão.",
    },
  },

  roles: {
    title: "Quem faz o quê",
    intro: "O ZeroBunker tem três partes. Nenhuma delas guarda sozinha os arquivos e o dinheiro de todos.",
    cards: (p: P) => [
      {
        title: "O projeto ZeroBunker",
        sub: "o software e o diretório",
        does: [
          p.license
            ? `Publica o software de código aberto, sob a licença ${p.license}: o servidor e a aplicação para computador.`
            : "Publica o software de código aberto: o servidor e a aplicação para computador.",
          "Gere o diretório público de empresas e aprova cada empresa antes de esta lá aparecer.",
          "Aplica a regra da verificação mensal e publica o histórico de cada empresa, incluindo os incidentes.",
          "Aloja a sua conta e os registos dos seus cofres, sem conseguir ler o respetivo conteúdo.",
        ],
        not: "Não guarda fitas, não recebe pagamentos e não cobra comissões.",
      },
      {
        title: "As empresas participantes",
        sub: "os fornecedores de armazenamento",
        does: [
          "Empresas independentes, cada uma com o seu próprio equipamento LTO, país, armazenamento, preços e contas de pagamento (cartões através do Stripe e/ou Bitcoin).",
          "Cada uma guarda uma cópia completa dos cofres que a escolhem: recebe os dados cifrados, grava-os em fita e mantém-nos offline.",
          "Recebe os pagamentos diretamente e executa os restauros.",
          "Confirma mensalmente que todas as fitas estão disponíveis; caso contrário, sai do diretório.",
        ],
        not: "Não consegue ler os dados e não recebe, através da plataforma, o seu nome nem o nome do cofre.",
      },
      {
        title: "Você, o cliente",
        sub: "a chave fica consigo",
        does: [
          "Cifra os dados no seu computador, na aplicação.",
          `Escolhe ${range(p)} empresas, de preferência em países diferentes.`,
          "Paga diretamente a cada empresa, uma única vez, na criação; um restauro, só à empresa a partir da qual restaura.",
          "Guarda a frase-passe do cofre e o código do arquivo.",
        ],
        not: "Sem a sua frase-passe e o seu código, ninguém consegue abrir os dados.",
      },
    ],
    join: "Tem uma empresa com equipamento LTO? Torne-se fornecedor",
  },

  benefitsTitle: "Porquê um projeto distribuído",
  facts: (p: P) => [
    {
      title: "Sem uma única empresa no meio",
      text: `Escolha ${range(p)} empresas; cada uma guarda uma cópia completa, no seu próprio país, nos seus próprios cartuchos. Se uma sair, as cópias guardadas pelas outras não são afetadas.`,
    },
    { title: "Cifrado no seu dispositivo", text: "A aplicação cifra os seus ficheiros com age antes de saírem do seu computador. Nem as empresas nem o projeto os conseguem ler." },
    { title: "Fita LTO, offline", text: "Cada cópia é gravada em cartuchos LTO mantidos desligados de qualquer rede." },
    { title: "Sem custos recorrentes, sem comissões", text: "Paga uma única vez, na criação, diretamente a cada empresa. Sem mensalidade; o projeto não fica com nada do pagamento." },
    { title: "Histórico público", text: "Cada empresa tem um histórico público: desde quando arquiva, quanto selou, verificações mensais e incidentes, com relatório." },
    {
      title: "Código aberto",
      text: p.license
        ? `O servidor e a aplicação para computador são de código aberto (${p.license}). Pode verificar exatamente o que cada um faz.`
        : "O servidor e a aplicação para computador são de código aberto. Pode verificar exatamente o que cada um faz.",
    },
  ],

  how: {
    title: "Como funciona",
    intro: "Tudo acontece na aplicação para computador, a mesma para clientes e fornecedores.",
    steps: (p: P) => [
      {
        title: "Escolha o espaço e a chave",
        text: "Escolha de quanto espaço temporário precisa e quantos dias quer para o carregamento; depois, a chave do cofre: uma frase-passe ou uma chave age sua. A frase-passe nunca sai do seu computador.",
      },
      {
        title: "Escolha as empresas",
        text: `No diretório público, escolha ${range(p, true)} fornecedores — empresas independentes: vê o país, os preços, os métodos de pagamento e o histórico de cada um. Cada um guardará uma cópia completa.`,
      },
      {
        title: "Pague a cada fornecedor",
        text: "Um pagamento por fornecedor escolhido, diretamente para a conta dele, com cartão ou em Bitcoin: espaço temporário e arquivamento, calculados sobre o tamanho escolhido. O cofre abre quando todos estiverem pagos.",
      },
      {
        title: "A aplicação cifra e carrega",
        text: "Cada ficheiro é cifrado uma única vez, no seu computador, e o mesmo conteúdo cifrado é carregado para o espaço temporário de cada fornecedor.",
      },
      {
        title: "Sele e receba o código",
        text: "Selar é gratuito. Recebe um código de arquivo como ZB-XXXX-XXXX-XXXX-XXXX, e cada fornecedor grava a sua cópia em fita LTO, mantida offline.",
      },
      {
        title: "Restaure quando precisar",
        text: "Introduza o código, escolha o fornecedor a partir do qual quer restaurar e pague a taxa de restauro desse fornecedor. Transfere os dados na aplicação, que os decifra no seu computador.",
      },
    ],
  },

  zk: {
    title: "Só você tem a chave",
    intro:
      "Zero knowledge (conhecimento zero) significa que o seu arquivo é guardado sem que mais ninguém o possa ler. A cifragem acontece no seu computador, e a chave e o código do arquivo ficam consigo.",
    cols: [
      {
        title: "O que a plataforma vê",
        items: ["O seu endereço de e-mail e o nome da conta", "O nome, o tamanho e o estado do cofre", "Os fornecedores que escolheu e os pagamentos (montantes, estado)"],
      },
      {
        title: "O que um fornecedor vê",
        items: [
          "Os identificadores do cofre e da sua cópia",
          "Tamanhos e somas de verificação dos dados cifrados",
          "Os pagamentos pela sua cópia — não o seu nome, o seu e-mail nem o nome do cofre",
        ],
      },
      {
        title: "O que ninguém além de si vê",
        items: ["O conteúdo dos seus ficheiros", "Os nomes dos ficheiros e a estrutura de pastas", "A frase-passe do cofre ou a sua chave age secreta", "O código do arquivo, depois de confirmar que o guardou"],
      },
    ],
    keyTitle: "A chave fica ao seu cuidado",
    key:
      "Como mais ninguém tem a chave, ninguém a pode recriar: sem a frase-passe do cofre (ou o ficheiro da chave age) e o código do arquivo, os dados não podem ser abertos. Guarde-os num local seguro, separados um do outro. A palavra-passe da sua conta pode ser reposta a qualquer momento.",
  },

  market: {
    title: "Fornecedores e preços",
    intro:
      "Cada fornecedor define os seus próprios preços. Paga uma única vez, na criação, a cada fornecedor escolhido: espaço temporário para o período de carregamento e arquivamento, ambos sobre o tamanho escolhido. Um restauro, paga-o apenas ao fornecedor a partir do qual restaura. Nada pelo meio: sem taxa de armazenamento nem taxa da plataforma.",
    summary: (n: number, c: number) => `${n} ${n === 1 ? "fornecedor aprovado" : "fornecedores aprovados"} em ${c} ${c === 1 ? "país" : "países"}`,
    fromArchive: "Arquivamento",
    fromStaging: "Espaço temporário",
    fromRestore: "Restauro",
    from: "desde",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}dia`,
    unavailableTitle: "A lista atual de fornecedores é apresentada na aplicação",
    unavailable:
      "Não foi possível carregar a lista pública de fornecedores neste momento. Cada fornecedor define os seus próprios preços; a aplicação mostra a lista atualizada com os preços, o país, os métodos de pagamento e o histórico de cada fornecedor.",
    emptyTitle: "Ainda não há fornecedores listados",
    empty: "O diretório vai abrindo à medida que as empresas são aprovadas. Os seus preços, países e histórico aparecerão aqui, diretamente do diretório.",
    emptyCta: "Tem uma empresa com equipamento LTO? Torne-se fornecedor",
    live: {
      updated: (time: string) => `Atualizado às ${time}`,
      stale: (time: string) => `Não foi possível atualizar a lista; a mostrar dados de ${time}.`,
      label: "Dados em direto do diretório",
    },
    sortLabel: "Ordenar por",
    sort: { price: "preço", name: "nome", country: "país" },
    cols: {
      provider: "Fornecedor",
      country: "País",
      archive: "Arquivamento",
      staging: "Espaço temporário",
      restore: "Restauro",
      methods: "Pagamento",
      history: "Histórico",
    },
    method: { card: "Cartão", bitcoin: "Bitcoin" },
    tier: { h24: "24 h", d7: "7 dias", d30: "30 dias" },
    tierLong: { h24: "no prazo de 24 horas", d7: "no prazo de 7 dias", d30: "no prazo de 30 dias" },
    since: (d: string) => `desde ${d}`,
    newProvider: "ainda sem cofres",
    sealed: (s: string) => `${s} selados`,
    verifications: (done: number, exp: number) => `verificações mensais: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "sem incidentes" : n === 1 ? "1 incidente" : `${n} incidentes`),
    details: "Detalhes",
    languages: "Idiomas",
    contact: "Contacto",
    downloadDays: (d: number) => `Os dados restaurados podem ser transferidos durante ${d} ${plural(d, "dia", "dias")}.`,
    incidentsTitle: "Incidentes publicados",
    copiesAffected: (n: number) => (n === 1 ? "1 cópia afetada" : `${n} cópias afetadas`),
    adminNote: "Nota da plataforma",
    showAll: (n: number) => `Mostrar todos os fornecedores (${n})`,
    showLess: "Mostrar menos",
    rules: (p: P) => [
      "Cada fornecedor escolhido guarda uma cópia completa; paga a cada um o espaço temporário e o arquivamento, aos preços dele.",
      "O arquivamento é cobrado sobre o espaço que escolheu, não sobre o que efetivamente carrega. O espaço não utilizado não é reembolsado.",
      "Selar é gratuito. Se precisar de mais dias de carregamento, prolonga o espaço temporário, com um pagamento a cada fornecedor.",
      "Um restauro é cobrado sobre o que selou e pago ao fornecedor a partir do qual restaura.",
      p.min ? `Preços em euros. Cada pagamento tem um mínimo de ${p.min}. 1 TB = 1000 GB.` : "Preços em euros. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Os mesmos preços da aplicação, que lhe mostra o montante exato para cada fornecedor antes de pagar.",
  },

  calc: {
    title: "Calculadora",
    intro: (p: P) => `Escolha o tamanho, os dias de carregamento e ${range(p, true)} fornecedores.`,
    size: "Quanto espaço?",
    sizeCustom: "Outro tamanho, em GB",
    days: "Quantos dias de carregamento?",
    daysCustom: "Outro número de dias",
    daysUnit: (n: number) => (n === 1 ? "1 dia" : `${n} dias`),
    providers: "Fornecedores",
    providerN: (n: number) => `Fornecedor ${n}`,
    add: "Adicionar um fornecedor",
    remove: "Remover",
    dropped: (names: string) => `${names} já não está no diretório e foi retirado do cálculo.`,
    nowTitle: "Na criação, um pagamento a cada fornecedor",
    stagingLine: (size: string, days: string) => `Espaço temporário, ${size} × ${days}`,
    archiveLine: (size: string) => `Arquivamento, ${size}`,
    payTo: (name: string) => `Pagamento a ${name}`,
    total: "Total na criação",
    minApplied: (min: string) => `inclui o mínimo de ${min} por pagamento`,
    storeTitle: "Enquanto está em fita",
    storeLine: "Armazenamento, por qualquer período",
    laterTitle: "Mais tarde, só se restaurar — a partir de um fornecedor à sua escolha",
    restoreLine: (name: string) => `Restauro a partir de ${name}`,
    laterNote: "Os restauros são cobrados sobre o que efetivamente selou. Aqui assumimos que preencheu todo o espaço.",
    gb: "GB",
  },

  transparency: {
    title: "Transparência",
    paras: [
      "O ZeroBunker não promete «para sempre» — ninguém o pode prometer com honestidade. O projeto promete um processo transparente e cifragem zero-knowledge, e as empresas participantes tomam todas as medidas razoáveis para que o seu arquivo possa ser recuperado enquanto o serviço existir.",
      "Para dados insubstituíveis, recomendamos sempre a regra 3-2-1: três cópias, em pelo menos dois tipos de suporte, uma delas noutro local. Cópias em fornecedores de países diferentes ajudam; o ZeroBunker continua a ser uma cópia adicional, não a única.",
    ],
    doTitle: "O que o projeto faz, em concreto",
    do: [
      "Aprova cada fornecedor antes de este ser listado, depois de o seu armazenamento e o seu método de pagamento passarem nas verificações automáticas.",
      "Exige que cada fornecedor confirme mensalmente que todas as fitas estão disponíveis; um fornecedor que não confirme a tempo sai da lista até o fazer.",
      "Publica o histórico de cada fornecedor, incluindo os incidentes de perda de dados com um relatório público, que o fornecedor não pode editar nem apagar.",
      "Não guarda o dinheiro de ninguém e não cobra comissões: cada pagamento vai diretamente para o fornecedor.",
    ],
    termsLink: "Ler os termos e condições",
  },

  become: {
    title: "Torne-se fornecedor",
    intro:
      "Tem equipamento LTO e quer guardar arquivos de outras pessoas? No ZeroBunker define os seus próprios preços, recebe os pagamentos diretamente na sua própria conta e não paga qualquer comissão à plataforma.",
    needTitle: "Do que precisa",
    needs: [
      "Capacidade para gravar e ler cartuchos LTO e um local para os guardar offline.",
      "Armazenamento compatível com S3 para os dados carregados temporariamente — por exemplo, Hetzner Object Storage ou qualquer outro serviço compatível com S3.",
      "Pelo menos um método de pagamento: uma conta Stripe (para cartões) e/ou uma carteira Bitcoin (uma chave pública estendida ou um endereço).",
      "Disponibilidade para confirmar mensalmente que todas as fitas estão disponíveis e para declarar abertamente qualquer cópia perdida.",
    ],
    howTitle: "Como se candidatar",
    steps: [
      "Transfira a aplicação e crie uma conta de fornecedor.",
      "Preencha o seu perfil público: nome, país, idiomas, contacto e os seus preços.",
      "Ligue o seu armazenamento e o seu método de pagamento; a aplicação verifica-os automaticamente.",
      "Submeta a sua candidatura; a plataforma analisa-a e aprova-o ou indica-lhe o que falta.",
    ],
    note: "As chaves de acesso ao armazenamento, a chave Stripe e a chave Bitcoin são guardadas cifradas e não são mostradas a ninguém, incluindo os administradores da plataforma.",
    cta: "Transferir a aplicação",
  },

  openSource: {
    title: "Código aberto",
    text: "O código do servidor e da aplicação para computador é aberto: pode verificar por si próprio como os dados são cifrados, o que chega à plataforma e o que chega aos fornecedores.",
    server: "Código do servidor",
    desktop: "Código da aplicação para computador",
    license: (l: string) => `Licença: ${l}`,
  },

  downloads: {
    title: "Transferir a aplicação",
    intro: "Uma única aplicação para computador, para clientes e fornecedores: cifragem, carregamento, selagem e restauro.",
    desktopTitle: "Computador",
    storesTitle: "Lojas de aplicações",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon e Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Transferir",
    open: "Abrir",
    soon: "Brevemente",
    note: "Os instaladores são publicados no GitHub Releases, no repositório da aplicação. De momento não têm assinatura de código, pelo que o sistema operativo mostrará um aviso durante a instalação.",
  },

  faq: {
    title: "Perguntas",
    termsLink: "termos e condições",
    items: (p: P) => [
      {
        q: "Quem guarda o meu dinheiro?",
        a: "Ninguém além do fornecedor a quem paga. Cada pagamento vai diretamente para o fornecedor: com cartão, através da conta Stripe do próprio fornecedor, ou em Bitcoin, para a carteira dele. A plataforma não recebe, não guarda nem movimenta dinheiro e não cobra comissões. Os reembolsos, quando devidos, são feitos pelo fornecedor.",
      },
      {
        q: "Os fornecedores podem ler os meus dados?",
        a: "Não. Recebem apenas dados cifrados no seu computador. Através da plataforma, um fornecedor vê os identificadores do cofre e da sua cópia, bem como os tamanhos e as somas de verificação dos dados cifrados — não o seu nome, o seu e-mail nem o nome do cofre. Se pagar com cartão, o fornecedor vê na sua própria conta Stripe o que introduzir no pagamento.",
      },
      {
        q: "E se um fornecedor perder uma fita ou desaparecer?",
        a: "Um fornecedor que perca uma cópia tem de o declarar na verificação mensal: a cópia é marcada como perdida, recebe um e-mail e o incidente aparece no histórico público do fornecedor. Um fornecedor que não confirme a tempo sai da lista e não recebe novos cofres. As cópias nos outros fornecedores que escolheu não são afetadas — é por isso que vale a pena escolher dois ou três, em países diferentes.",
      },
      {
        q: "Como são verificados os fornecedores?",
        a: "Antes da aprovação, a aplicação verifica automaticamente se o armazenamento do fornecedor funciona e se o seu método de pagamento é válido, e um administrador da plataforma aprova ou rejeita a candidatura. Depois de aprovado, o fornecedor tem de confirmar mensalmente que todas as fitas estão disponíveis; essa confirmação é uma declaração do próprio fornecedor — a plataforma não inspeciona fisicamente as fitas. O histórico — verificações feitas e incidentes — é público e não pode ser apagado pelo fornecedor.",
        terms: true,
      },
      {
        q: "Como funciona o pagamento em Bitcoin?",
        a: [
          p.bitcoinEnabled === false ? "O pagamento em Bitcoin não está ativado na plataforma neste momento; pode pagar com cartão aos fornecedores que aceitam cartões." : null,
          p.quoteMinutes
            ? `Se o fornecedor aceitar Bitcoin, a aplicação mostra-lhe um dos endereços do fornecedor e o montante exato, válido durante ${p.quoteMinutes} minutos.`
            : "Se o fornecedor aceitar Bitcoin, a aplicação mostra-lhe um dos endereços do fornecedor e o montante exato, válido durante um período limitado.",
          p.confirmations ? `O pagamento é confirmado após ${p.confirmations} confirmações da rede.` : null,
          "Um montante inferior, ou um pagamento que chegue depois de expirar o prazo, não é confirmado automaticamente: o fornecedor analisa-o. As transações Bitcoin são, por natureza, públicas.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Porquê fita LTO?",
        a: "A fita magnética foi feita para arquivar: os cartuchos ficam numa prateleira, desligados de qualquer rede, e são adequados para dados que grava uma vez e lê raramente. É por isso que não paga mensalmente por ela.",
      },
      {
        q: "Posso adicionar ficheiros depois de selar?",
        a: "Não. Um cofre selado nunca muda. Para dados novos, cria um novo cofre.",
      },
      {
        q: "E se não terminar o carregamento a tempo?",
        a: "Pode prolongar o espaço temporário a partir da aplicação, com um pagamento a cada fornecedor. Se expirar, a aplicação mostra-lhe até quando ainda o pode prolongar; depois disso, os dados não selados são apagados.",
      },
      {
        q: "Quanto tempo demora um restauro?",
        a: "Cada fornecedor oferece um ou mais prazos-alvo (por exemplo, 24 horas, 7 ou 30 dias) a preços diferentes. A aplicação mostra o prazo e o preço antes de pagar, e os dados preparados podem ser transferidos durante um número de dias definido pelo fornecedor.",
      },
      {
        q: "Podem recuperar os meus dados se eu perder a frase-passe do cofre?",
        a: "Não. Nem a plataforma nem os fornecedores têm a frase-passe do cofre ou a sua chave, e sem elas os dados não podem ser decifrados. O mesmo se aplica se perder o código do arquivo.",
      },
      {
        q: "Posso dar um cofre a outra pessoa?",
        a: "Sim. Um cofre selado pode ser transferido, a partir da aplicação, para outra conta ZeroBunker; a chave e o código entrega-os você mesmo.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Contacto",
    legal: "Informação legal",
    terms: "Termos e condições",
    privacy: "Política de privacidade",
    operator: "Operador da plataforma",
    legalNote: "Os textos legais (termos e condições, política de privacidade) estão disponíveis em romeno e inglês.",
    openSource: "Código-fonte",
    repoServer: "Servidor",
    repoDesktop: "Aplicação para computador",
    repoWebsite: "Este site",
    license: (l: string) => `Licença ${l}`,
  },

  termsPage: {
    title: "Termos e condições — ZeroBunker",
    description: "Termos e condições do ZeroBunker: a plataforma, os fornecedores independentes e os clientes, pagamentos, arquivamento e restauro.",
    back: "Voltar à página inicial",
  },

  privacyPage: {
    title: "Política de privacidade — ZeroBunker",
    description:
      "Que dados o ZeroBunker e os fornecedores que escolher tratam, porquê e durante quanto tempo — e o que ninguém pode ver: os seus ficheiros são cifrados no seu próprio dispositivo.",
  },

  legalLinks: { terms: "Termos e condições", privacy: "Política de privacidade" },
};

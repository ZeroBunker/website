/* Simplified Chinese copy. Same shape as src/i18n/ro.ts. */
import { NB, type P } from "./shared";
import type { Content } from "./ro";

/** "1至3家" when the limit is known, otherwise "一家或多家". Used before the noun: "选择${range(p)}公司". */
const range = (p: P) => (p.maxProviders ? `1至${p.maxProviders}家` : "一家或多家");

export const zh: Content = {
  meta: {
    title: "ZeroBunker — 与独立公司合作的 LTO 冷存储开放项目",
    description:
      "ZeroBunker 不是一家存储公司，而是一个开源项目，附带一份独立公司名录。你在自己的设备上加密数据，自行选择公司，每家公司都会在离线的 LTO 磁带上保存一份副本。",
    ogLocale: "zh_CN",
  },
  skip: "跳到正文",
  nav: {
    label: "栏目",
    menu: "菜单",
    how: "工作原理",
    roles: "各方职责",
    providers: "服务商与价格",
    become: "成为服务商",
    downloads: "下载",
    faq: "常见问题",
  },
  theme: { label: "主题", system: "跟随系统", light: "浅色", dark: "深色" },
  langSwitch: { label: "语言", menu: "选择语言" },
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
    eyebrow: "开放的分布式项目 · Zero Knowledge Cold Storage",
    title: "LTO 磁带冷存储，由你选择的独立公司保管。",
    lead:
      "ZeroBunker 不是一家存储公司，而是一个开放项目：由开源软件和一份名录组成。名录中的独立公司各有自己的设备、所在国家、价格和收款账户，为你保管在你自己设备上加密过的归档副本。",
    lead2: (p: P) =>
      `你可以选择${range(p)}公司，每家都保存一份完整副本。没有任何中心公司掌管全部归档或资金：每一份副本、每一笔付款都直接交给你选择的公司。无需按月订阅。`,
    status: (p: P) =>
      p.listState === "list"
        ? `目前名录中有来自 ${p.countryCount} 个国家的 ${p.providerCount} 家已获批公司。`
        : p.listState === "empty"
          ? "名录中暂无已获批的公司；随着公司陆续获批，名录将逐步开放。"
          : null,
    statusLink: "查看名录",
    ctaDownload: "下载应用",
    ctaProviders: "查看服务商与价格",
    card: {
      title: "如何付费",
      inLabel: "存入时",
      inNote: "临时空间 + 归档，一次性",
      storeLabel: "存放在磁带上期间",
      storeNote: "无月费或年费",
      outLabel: "取出时",
      outNote: "恢复，仅在需要时",
      perTb: `/${NB}TB`,
      perMonth: "/ 月",
      from: "低至",
      fromArchive: "归档",
      fromRestore: "恢复",
      foot: (p: P) =>
        p.from
          ? `价格由各公司自行设定，此处显示当前名录中的最低价。另外，上传期间需支付临时空间费用，低至 ${p.from.staging}${NB}/${NB}TB${NB}/${NB}天。`
          : p.listState === "empty"
            ? "价格由各公司自行设定；名录中暂未列出任何公司。"
            : "价格由各公司自行设定。当前名录及价格可在应用中查看。",
      noFee: "项目不收取任何费用。",
    },
  },

  roles: {
    title: "各方职责",
    intro: "ZeroBunker 涉及三方。任何一方都无法独自掌管所有人的归档和资金。",
    cards: (p: P) => [
      {
        title: "ZeroBunker 项目",
        sub: "软件与名录",
        does: [
          p.license
            ? `以 ${p.license} 许可证发布开源软件：服务器和桌面应用。`
            : "发布开源软件：服务器和桌面应用。",
          "运营公开的公司名录，每家公司在列入名录前都须经过审批。",
          "执行每月核验规则，并公开每家公司的历史记录，包括事故。",
          "托管你的账户和保险库记录，但无法读取其内容。",
        ],
        not: "不保管磁带，不收取付款，也不抽取任何费用。",
      },
      {
        title: "参与公司",
        sub: "存储服务商",
        does: [
          "独立企业，各自拥有 LTO 设备、所在国家、存储、价格和收款账户（通过 Stripe 收取银行卡付款，和/或 Bitcoin）。",
          "每家公司为选择它的保险库保存一份完整副本：接收加密数据，写入磁带，并离线保存。",
          "直接收取付款并执行恢复。",
          "每月确认所有磁带均可用；否则将被移出名录。",
        ],
        not: "无法读取数据，也不会通过平台获知你的姓名或保险库名称。",
      },
      {
        title: "你，客户",
        sub: "密钥始终在你手中",
        does: [
          "你在自己的电脑上、通过应用加密数据。",
          `你选择${range(p)}公司，最好分布在不同国家。`,
          "你在创建时一次性直接向每家公司付款；恢复费用只付给你从中恢复数据的那家公司。",
          "你保管保险库密码短语和归档码。",
        ],
        not: "没有你的密码短语和归档码，任何人都无法打开数据。",
      },
    ],
    join: "你经营一家拥有 LTO 设备的公司？成为服务商",
  },

  benefitsTitle: "为什么采用分布式项目",
  facts: (p: P) => [
    {
      title: "中间没有单一公司",
      text: `选择${range(p)}公司；每家都在自己的国家、用自己的磁带盒保存一份完整副本。即使其中一家退出，其他公司保存的副本也不受影响。`,
    },
    { title: "在你的设备上加密", text: "文件离开你的电脑之前，应用会先用 age 加密。无论是公司还是项目，都无法读取它们。" },
    { title: "LTO 磁带，离线保存", text: "每份副本都写入 LTO 磁带盒，并与任何网络断开保存。" },
    { title: "无持续费用，无抽成", text: "你只需在创建时付款一次，直接付给每家公司。没有月费；项目不从付款中抽取任何部分。" },
    { title: "公开的历史记录", text: "每家公司都有公开的历史记录：从何时开始提供归档、已封存多少数据、每月核验情况以及附有报告的事故。" },
    {
      title: "开源",
      text: p.license
        ? `服务器和桌面应用均为开源（${p.license}）。你可以确切核查它们各自在做什么。`
        : "服务器和桌面应用均为开源。你可以确切核查它们各自在做什么。",
    },
  ],

  how: {
    title: "工作原理",
    intro: "一切都在桌面应用中完成，客户和服务商使用同一个应用。",
    steps: (p: P) => [
      {
        title: "选择空间和密钥",
        text: "选择需要多少临时空间、需要多少天来上传，然后选择保险库密钥：密码短语，或你自己的 age 密钥。密码短语永远不会离开你的电脑。",
      },
      {
        title: "选择公司",
        text: `从公开名录中挑选${range(p)}服务商——都是独立公司：你可以看到每家的所在国家、价格、支付方式和历史记录。每家都会保存一份完整副本。`,
      },
      {
        title: "向每家服务商付款",
        text: "每选择一家服务商就付款一次，通过银行卡或 Bitcoin 直接付入其账户：包括临时空间和归档费用，按所选容量计算。全部付款完成后，保险库即会开启。",
      },
      {
        title: "应用加密并上传",
        text: "每个文件只在你的电脑上加密一次，相同的加密内容会上传到每家服务商的临时空间。",
      },
      {
        title: "封存并获取归档码",
        text: "封存是免费的。你会收到形如 ZB-XXXX-XXXX-XXXX-XXXX 的归档码，每家服务商会将自己的副本写入 LTO 磁带并离线保存。",
      },
      {
        title: "需要时再恢复",
        text: "输入归档码，选择要从哪家服务商恢复，并支付该服务商的恢复费用。你在应用中下载数据，应用会在你的电脑上将其解密。",
      },
    ],
  },

  zk: {
    title: "只有你持有密钥",
    intro:
      "零知识（zero knowledge）是指你的归档在保存时，其他任何人都无法读取。加密在你的电脑上完成，密钥和归档码始终由你保管。",
    cols: [
      {
        title: "平台能看到的",
        items: ["你的电子邮件地址和账户名", "保险库的名称、大小和状态", "你选择的服务商以及付款情况（金额、状态）"],
      },
      {
        title: "服务商能看到的",
        items: [
          "保险库及其副本的标识符",
          "加密数据的大小和校验和",
          "其副本的付款——但看不到你的姓名、电子邮件或保险库名称",
        ],
      },
      {
        title: "除你之外无人能看到的",
        items: ["文件的内容", "文件名和文件夹结构", "保险库密码短语或 age 私钥", "归档码（在你确认已保存之后）"],
      },
    ],
    keyTitle: "密钥由你妥善保管",
    key:
      "由于没有其他人持有密钥，也就没有人能重新生成它：没有保险库密码短语（或 age 密钥文件）和归档码，数据就无法打开。请将它们分开存放在安全的地方。你的账户密码可以随时重置。",
  },

  market: {
    title: "服务商与价格",
    intro:
      "每家服务商自行定价。你在创建时向每家所选服务商一次性付款：上传期间的临时空间费用和归档费用，均按所选容量计算。恢复时，只需向你从中恢复数据的服务商付款。中间没有任何其他费用：没有存储费，也没有平台费。",
    summary: (n: number, c: number) => `来自 ${c} 个国家的 ${n} 家已获批服务商`,
    fromArchive: "归档",
    fromStaging: "临时空间",
    fromRestore: "恢复",
    from: "低至",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}天`,
    unavailableTitle: "当前服务商列表可在应用中查看",
    unavailable:
      "暂时无法加载公开的服务商列表。每家服务商自行定价；应用中会显示最新列表，包括每家服务商的价格、所在国家、支付方式和历史记录。",
    emptyTitle: "暂无服务商上架",
    empty: "随着公司陆续获批，名录将逐步开放。它们的价格、所在国家和历史记录将直接从名录显示在这里。",
    emptyCta: "你经营一家拥有 LTO 设备的公司？成为服务商",
    live: {
      updated: (time: string) => `更新于 ${time}`,
      stale: (time: string) => `无法刷新列表；当前显示的是 ${time} 的数据。`,
      label: "来自名录的实时数据",
    },
    sortLabel: "排序方式",
    sort: { price: "价格", name: "名称", country: "国家" },
    cols: {
      provider: "服务商",
      country: "国家",
      archive: "归档",
      staging: "临时空间",
      restore: "恢复",
      methods: "支付方式",
      history: "历史记录",
    },
    method: { card: "银行卡", bitcoin: "Bitcoin" },
    tier: { h24: "24 小时", d7: "7 天", d30: "30 天" },
    tierLong: { h24: "24 小时内", d7: "7 天内", d30: "30 天内" },
    since: (d: string) => `自 ${d} 起`,
    newProvider: "暂无保险库",
    sealed: (s: string) => `已封存 ${s}`,
    verifications: (done: number, exp: number) => `每月核验：${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "无事故" : `${n} 起事故`),
    details: "详情",
    languages: "语言",
    contact: "联系方式",
    downloadDays: (d: number) => `恢复的数据可在 ${d} 天内下载。`,
    incidentsTitle: "已公布的事故",
    copiesAffected: (n: number) => `${n} 份副本受影响`,
    adminNote: "平台备注",
    showAll: (n: number) => `显示全部服务商（${n}）`,
    showLess: "收起",
    rules: (p: P) => [
      "每家所选服务商都保存一份完整副本；你按各家自己的价格，分别支付临时空间和归档费用。",
      "归档费用按你所选的空间计算，而不是按实际上传量计算。未使用的空间不予退款。",
      "封存是免费的。如果需要更多上传天数，可以延长临时空间，向每家服务商各付款一次。",
      "恢复费用按已封存的数据量计算，付给你从中恢复数据的服务商。",
      p.min ? `价格以欧元计。每笔付款的最低金额为 ${p.min}。1 TB = 1000 GB。` : "价格以欧元计。1 TB = 1000 GB。",
    ],
    sameAsApp: "与应用中的价格相同；应用会在你付款前显示每家服务商的确切金额。",
  },

  calc: {
    title: "费用计算器",
    intro: (p: P) => `选择容量、上传天数以及${range(p)}服务商。`,
    size: "需要多少空间？",
    sizeCustom: "其他容量（GB）",
    days: "需要多少天上传？",
    daysCustom: "其他天数",
    daysUnit: (n: number) => `${n} 天`,
    providers: "服务商",
    providerN: (n: number) => `服务商 ${n}`,
    add: "添加服务商",
    remove: "移除",
    dropped: (names: string) => `${names} 已不在名录中，已从计算中移除。`,
    nowTitle: "创建时，向每家服务商各付款一次",
    stagingLine: (size: string, days: string) => `临时空间，${size} × ${days}`,
    archiveLine: (size: string) => `归档，${size}`,
    payTo: (name: string) => `付给 ${name}`,
    total: "创建时合计",
    minApplied: (min: string) => `含每笔付款最低金额 ${min}`,
    storeTitle: "存放在磁带上期间",
    storeLine: "存储，不限时长",
    laterTitle: "以后，仅在恢复时——从你选择的一家服务商恢复",
    restoreLine: (name: string) => `从 ${name} 恢复`,
    laterNote: "恢复费用按实际封存的数据量计算。此处假设你已用满全部空间。",
    gb: "GB",
  },

  transparency: {
    title: "透明度",
    paras: [
      "ZeroBunker 不承诺“永久”——没有人能诚实地做出这种承诺。项目承诺的是透明的流程和零知识加密，参与公司会采取一切合理措施，确保在服务存续期间你的归档都能被恢复。",
      "对于无法替代的数据，我们始终建议遵循 3-2-1 原则：三份副本，至少存放在两种不同介质上，其中一份放在异地。将副本存放在不同国家的服务商处会有所帮助；ZeroBunker 始终只是一份额外的副本，而不是唯一的副本。",
    ],
    doTitle: "项目具体做了什么",
    do: [
      "每家服务商在上架前都须经过审批，且其存储和支付方式须通过自动检查。",
      "要求每家服务商每月确认所有磁带均可用；未按时确认的服务商将被移出列表，直至完成确认。",
      "公开每家服务商的历史记录，包括附有公开报告的数据丢失事故，服务商无法编辑或删除。",
      "不保管任何人的资金，不收取任何费用：每笔付款都直接交给服务商。",
    ],
    termsLink: "阅读条款和条件",
  },

  become: {
    title: "成为服务商",
    intro:
      "你拥有 LTO 设备，并愿意为他人保管归档？在 ZeroBunker 上，你自行定价，付款直接进入你自己的账户，无需向平台支付任何费用。",
    needTitle: "你需要具备",
    needs: [
      "能够写入和读取 LTO 磁带盒，并有地方将它们离线保存。",
      "用于临时存放上传数据的 S3 兼容存储——例如 Hetzner Object Storage，或任何其他 S3 兼容服务。",
      "至少一种收款方式：Stripe 账户（用于银行卡付款）和/或 Bitcoin 钱包（扩展公钥或地址）。",
      "愿意每月确认所有磁带均可用，并如实申报任何丢失的副本。",
    ],
    howTitle: "如何申请",
    steps: [
      "下载应用并创建服务商账户。",
      "填写公开资料：名称、国家、语言、联系方式和价格。",
      "连接你的存储和收款方式；应用会自动检查。",
      "提交申请；平台审核后会批准你，或告知你还缺少什么。",
    ],
    note: "存储访问密钥、Stripe 密钥和 Bitcoin 密钥均加密存储，不会向任何人显示，包括平台管理员。",
    cta: "下载应用",
  },

  openSource: {
    title: "开源",
    text: "服务器和桌面应用的代码是公开的：你可以亲自核查数据如何加密，哪些信息会到达平台，哪些会到达服务商。",
    server: "服务器代码",
    desktop: "桌面应用代码",
    license: (l: string) => `许可证：${l}`,
  },

  downloads: {
    title: "下载应用",
    intro: "一个桌面应用，客户和服务商通用：加密、上传、封存和恢复。",
    desktopTitle: "桌面版",
    storesTitle: "应用商店",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon 和 Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "下载",
    open: "打开",
    soon: "即将推出",
    note: "安装程序发布在应用代码仓库的 GitHub Releases 中。它们目前尚未进行代码签名，因此安装时操作系统会显示警告。",
  },

  faq: {
    title: "常见问题",
    termsLink: "条款和条件",
    items: (p: P) => [
      {
        q: "谁掌管我的钱？",
        a: "除了你付款的服务商，没有任何人。每笔付款都直接交给服务商：银行卡付款通过服务商自己的 Stripe 账户，Bitcoin 付款则进入服务商自己的钱包。平台不接收、不保管、不转移资金，也不收取任何费用。如需退款，由服务商办理。",
      },
      {
        q: "服务商能读取我的数据吗？",
        a: "不能。他们只会收到在你电脑上加密过的数据。通过平台，服务商只能看到保险库及其副本的标识符，以及加密数据的大小和校验和——看不到你的姓名、电子邮件或保险库名称。如果你用银行卡付款，服务商可以在自己的 Stripe 账户中看到你结账时填写的信息。",
      },
      {
        q: "如果服务商丢失了磁带或消失了怎么办？",
        a: "丢失副本的服务商必须在每月核验时申报：该副本会被标记为丢失，你会收到一封电子邮件，该事故也会出现在服务商的公开历史记录中。未按时确认的服务商会被移出列表，不再接收新的保险库。你所选的其他服务商保存的副本不受影响——这正是值得选择两到三家、分布在不同国家的服务商的原因。",
      },
      {
        q: "服务商如何审核？",
        a: "批准之前，应用会自动检查服务商的存储能否正常工作、支付方式是否有效，再由平台管理员批准或拒绝申请。获批后，服务商必须每月确认所有磁带均可用；该确认是服务商自己的声明——平台不会实地检查磁带。历史记录（已完成的核验和事故）是公开的，服务商无法删除。",
        terms: true,
      },
      {
        q: "如何用 Bitcoin 付款？",
        a: [
          p.bitcoinEnabled === false ? "平台目前未启用 Bitcoin 付款；对于接受银行卡的服务商，你可以用银行卡付款。" : null,
          p.quoteMinutes
            ? `如果服务商接受 Bitcoin，应用会向你显示该服务商的一个地址和确切金额，有效期为 ${p.quoteMinutes} 分钟。`
            : "如果服务商接受 Bitcoin，应用会向你显示该服务商的一个地址和确切金额，有效期有限。",
          p.confirmations ? `付款在获得 ${p.confirmations} 个网络确认后即被确认。` : null,
          "金额不足，或在过期后才到账的付款，不会被自动确认：将由服务商审核。Bitcoin 交易本质上是公开的。",
        ]
          .filter(Boolean)
          .join(""),
      },
      {
        q: "为什么选择 LTO 磁带？",
        a: "磁带专为归档而生：磁带盒放在架子上，与任何网络断开，适合一次写入、很少读取的数据。这就是你无需为它按月付费的原因。",
      },
      {
        q: "封存后还能添加文件吗？",
        a: "不能。已封存的保险库永远不会改变。如有新数据，请创建一个新的保险库。",
      },
      {
        q: "如果我没能按时完成上传怎么办？",
        a: "你可以在应用中延长临时空间，向每家服务商各付款一次。如果已经过期，应用会显示你最晚可以在何时延长；超过该时间后，未封存的数据将被删除。",
      },
      {
        q: "恢复需要多长时间？",
        a: "每家服务商提供一个或多个目标时间（例如 24 小时、7 天或 30 天），价格各不相同。应用会在你付款前显示目标时间和价格，准备好的数据可在服务商设定的天数内下载。",
      },
      {
        q: "如果我丢失了保险库密码短语，你们能帮我恢复数据吗？",
        a: "不能。平台和服务商都没有保险库密码短语或你的密钥，没有它们，数据就无法解密。丢失归档码也是同样的情况。",
      },
      {
        q: "我可以把保险库转让给别人吗？",
        a: "可以。已封存的保险库可以在应用中转移到另一个 ZeroBunker 账户；密钥和归档码需要你亲自交给对方。",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "联系我们",
    legal: "法律信息",
    terms: "条款和条件",
    privacy: "隐私政策",
    operator: "平台运营方",
    legalNote: "法律文本（条款和条件、隐私政策）提供罗马尼亚语和英语版本。",
    openSource: "源代码",
    repoServer: "服务器",
    repoDesktop: "桌面应用",
    repoWebsite: "本网站",
    license: (l: string) => `${l} 许可证`,
  },

  termsPage: {
    title: "条款和条件 — ZeroBunker",
    description: "ZeroBunker 条款和条件：平台、独立服务商与客户、付款、归档和恢复。",
    back: "返回首页",
  },

  privacyPage: {
    title: "隐私政策 — ZeroBunker",
    description:
      "ZeroBunker 和你选择的服务商处理哪些数据、为何处理、保存多久——以及哪些内容任何人都看不到：你的文件在你自己的设备上加密。",
  },

  legalLinks: { terms: "条款和条件", privacy: "隐私政策" },
};

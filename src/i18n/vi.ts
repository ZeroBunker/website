/* Vietnamese copy. Same shape as src/i18n/ro.ts. */
import { NB, type P } from "./shared";
import type { Content } from "./ro";

/** "từ 1 đến 3" when the limit is known, otherwise a phrase without a number. Vietnamese nouns do not inflect for number. */
const range = (p: P) => (p.maxProviders ? `từ 1 đến ${p.maxProviders}` : "một hoặc nhiều");

export const vi: Content = {
  meta: {
    title: "ZeroBunker — dự án mở về lưu trữ lạnh trên băng LTO, cùng các công ty độc lập",
    description:
      "ZeroBunker không phải là công ty lưu trữ: đây là một dự án mã nguồn mở với danh mục các công ty độc lập. Bạn mã hóa trên thiết bị của mình, chọn các công ty, và mỗi công ty giữ một bản sao trên băng LTO ngoại tuyến.",
    ogLocale: "vi_VN",
  },
  skip: "Chuyển đến nội dung",
  nav: {
    label: "Các mục",
    menu: "Menu",
    how: "Cách hoạt động",
    roles: "Ai làm gì",
    providers: "Nhà cung cấp & giá",
    become: "Trở thành nhà cung cấp",
    downloads: "Tải xuống",
    faq: "Hỏi đáp",
  },
  theme: { label: "Giao diện", system: "Theo hệ thống", light: "Sáng", dark: "Tối" },
  langSwitch: { label: "Ngôn ngữ", menu: "Chọn ngôn ngữ" },
  ids: {
    how: "cach-hoat-dong",
    roles: "ai-lam-gi",
    zk: "zero-knowledge",
    providers: "nha-cung-cap",
    transparency: "minh-bach",
    become: "tro-thanh-nha-cung-cap",
    openSource: "ma-nguon-mo",
    downloads: "tai-xuong",
    faq: "hoi-dap",
  },

  hero: {
    eyebrow: "Một dự án mở, phân tán · Zero Knowledge Cold Storage",
    title: "Lưu trữ lạnh trên băng LTO, cùng những công ty độc lập do bạn chọn.",
    lead:
      "ZeroBunker không phải là công ty lưu trữ. Đây là một dự án mở: phần mềm mã nguồn mở và một danh mục, nơi các công ty độc lập — mỗi công ty có thiết bị, quốc gia, mức giá và tài khoản thanh toán riêng — giữ các bản sao dữ liệu lưu trữ của bạn, được mã hóa ngay trên thiết bị của bạn.",
    lead2: (p: P) =>
      `Bạn chọn ${range(p)} công ty và mỗi công ty giữ một bản sao đầy đủ. Không có công ty trung tâm nào nắm giữ toàn bộ dữ liệu lưu trữ hay tiền: mỗi bản sao và mỗi khoản thanh toán đều đi thẳng đến công ty bạn đã chọn. Không có gói thuê bao hằng tháng.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Hiện có trong danh mục: ${p.providerCount} công ty đã được duyệt tại ${p.countryCount} quốc gia.`
        : p.listState === "empty"
          ? "Danh mục chưa có công ty nào được duyệt; danh mục sẽ mở dần khi các công ty được duyệt."
          : null,
    statusLink: "Xem danh mục",
    ctaDownload: "Tải ứng dụng",
    ctaProviders: "Xem nhà cung cấp và giá",
    card: {
      title: "Cách bạn thanh toán",
      inLabel: "Khi gửi vào",
      inNote: "dung lượng tạm + lưu trữ, một lần",
      storeLabel: "Trong thời gian nằm trên băng",
      storeNote: "không phí hằng tháng hay hằng năm",
      outLabel: "Khi lấy ra",
      outNote: "khôi phục, chỉ khi bạn cần",
      perTb: `/${NB}TB`,
      perMonth: "/ tháng",
      from: "từ",
      fromArchive: "lưu trữ",
      fromRestore: "khôi phục",
      foot: (p: P) =>
        p.from
          ? `Giá do từng công ty đặt; đây là mức thấp nhất trong danh mục hiện tại. Cộng thêm dung lượng tạm trong lúc tải lên, từ ${p.from.staging}${NB}/${NB}TB${NB}/${NB}ngày.`
          : p.listState === "empty"
            ? "Mỗi công ty tự đặt giá; hiện chưa có công ty nào trong danh mục."
            : "Mỗi công ty tự đặt giá. Danh mục hiện tại, kèm giá, được hiển thị trong ứng dụng.",
      noFee: "Dự án không thu bất kỳ khoản phí nào.",
    },
  },

  roles: {
    title: "Ai làm gì",
    intro: "ZeroBunker có ba bên. Không bên nào một mình nắm giữ dữ liệu lưu trữ và tiền của tất cả mọi người.",
    cards: (p: P) => [
      {
        title: "Dự án ZeroBunker",
        sub: "phần mềm và danh mục",
        does: [
          p.license
            ? `Phát hành phần mềm mã nguồn mở theo giấy phép ${p.license}: máy chủ và ứng dụng máy tính.`
            : "Phát hành phần mềm mã nguồn mở: máy chủ và ứng dụng máy tính.",
          "Vận hành danh mục công khai các công ty và duyệt từng công ty trước khi công ty đó xuất hiện trong danh mục.",
          "Áp dụng quy tắc xác minh hằng tháng và công bố lịch sử của từng công ty, kể cả các sự cố.",
          "Lưu giữ tài khoản của bạn và hồ sơ các kho của bạn, nhưng không thể đọc nội dung bên trong.",
        ],
        not: "Không giữ băng nào, không nhận khoản thanh toán nào và không thu phí.",
      },
      {
        title: "Các công ty tham gia",
        sub: "các nhà cung cấp lưu trữ",
        does: [
          "Các doanh nghiệp độc lập, mỗi nơi có thiết bị LTO, quốc gia, hạ tầng lưu trữ, mức giá và tài khoản thanh toán riêng (thẻ qua Stripe và/hoặc Bitcoin).",
          "Mỗi công ty giữ một bản sao đầy đủ của những kho chọn mình: nhận dữ liệu đã mã hóa, ghi lên băng và giữ ngoại tuyến.",
          "Nhận thanh toán trực tiếp và thực hiện khôi phục.",
          "Xác nhận hằng tháng rằng tất cả băng đều sẵn sàng; nếu không sẽ bị rút khỏi danh mục.",
        ],
        not: "Không thể đọc dữ liệu và không nhận tên của bạn hay tên kho thông qua nền tảng.",
      },
      {
        title: "Bạn, khách hàng",
        sub: "khóa luôn ở trong tay bạn",
        does: [
          "Bạn mã hóa dữ liệu trên máy tính của mình, trong ứng dụng.",
          `Bạn chọn ${range(p)} công ty, tốt nhất là ở các quốc gia khác nhau.`,
          "Bạn thanh toán trực tiếp cho từng công ty, một lần khi tạo kho; còn phí khôi phục thì chỉ trả cho công ty mà bạn khôi phục từ đó.",
          "Bạn giữ cụm mật khẩu của kho và mã lưu trữ.",
        ],
        not: "Không có cụm mật khẩu và mã của bạn, không ai có thể mở dữ liệu.",
      },
    ],
    join: "Bạn điều hành một công ty có thiết bị LTO? Trở thành nhà cung cấp",
  },

  benefitsTitle: "Vì sao là một dự án phân tán",
  facts: (p: P) => [
    {
      title: "Không có một công ty duy nhất ở giữa",
      text: `Chọn ${range(p)} công ty; mỗi công ty giữ một bản sao đầy đủ, tại quốc gia của mình, trên hộp băng của mình. Nếu một công ty rút lui, các bản sao ở những công ty khác không bị ảnh hưởng.`,
    },
    { title: "Mã hóa trên thiết bị của bạn", text: "Ứng dụng mã hóa tệp của bạn bằng age trước khi chúng rời khỏi máy tính. Cả các công ty lẫn dự án đều không thể đọc chúng." },
    { title: "Băng LTO, ngoại tuyến", text: "Mỗi bản sao được ghi lên hộp băng LTO, được giữ tách biệt khỏi mọi mạng." },
    { title: "Không chi phí định kỳ, không phí", text: "Bạn trả một lần, khi tạo kho, trực tiếp cho từng công ty. Không phí hằng tháng; dự án không lấy gì từ khoản thanh toán." },
    { title: "Lịch sử công khai", text: "Mỗi công ty có lịch sử công khai: lưu trữ từ khi nào, đã niêm phong bao nhiêu, các lần xác minh hằng tháng và sự cố, kèm báo cáo." },
    {
      title: "Mã nguồn mở",
      text: p.license
        ? `Máy chủ và ứng dụng máy tính đều là mã nguồn mở (${p.license}). Bạn có thể kiểm tra chính xác từng thành phần làm gì.`
        : "Máy chủ và ứng dụng máy tính đều là mã nguồn mở. Bạn có thể kiểm tra chính xác từng thành phần làm gì.",
    },
  ],

  how: {
    title: "Cách hoạt động",
    intro: "Mọi thứ diễn ra trong ứng dụng máy tính — cùng một ứng dụng cho khách hàng và nhà cung cấp.",
    steps: (p: P) => [
      {
        title: "Chọn dung lượng và khóa",
        text: "Chọn lượng dung lượng tạm bạn cần và số ngày bạn muốn dành cho việc tải lên, sau đó chọn khóa của kho: một cụm mật khẩu hoặc khóa age của riêng bạn. Cụm mật khẩu không bao giờ rời khỏi máy tính của bạn.",
      },
      {
        title: "Chọn các công ty",
        text: `Từ danh mục công khai, hãy chọn ${range(p)} nhà cung cấp — các công ty độc lập: bạn thấy quốc gia, mức giá, phương thức thanh toán và lịch sử của từng nơi. Mỗi nơi sẽ giữ một bản sao đầy đủ.`,
      },
      {
        title: "Thanh toán cho từng nhà cung cấp",
        text: "Một khoản thanh toán cho mỗi nhà cung cấp đã chọn, chuyển thẳng vào tài khoản của họ, bằng thẻ hoặc Bitcoin: dung lượng tạm và lưu trữ, tính theo dung lượng đã chọn. Kho được mở khi tất cả các khoản đã được thanh toán.",
      },
      {
        title: "Ứng dụng mã hóa và tải lên",
        text: "Mỗi tệp được mã hóa một lần, trên máy tính của bạn, và cùng một nội dung đã mã hóa được tải lên dung lượng tạm của từng nhà cung cấp.",
      },
      {
        title: "Niêm phong và nhận mã",
        text: "Niêm phong là miễn phí. Bạn nhận được một mã lưu trữ dạng ZB-XXXX-XXXX-XXXX-XXXX, và mỗi nhà cung cấp ghi bản sao của mình lên băng LTO, được giữ ngoại tuyến.",
      },
      {
        title: "Khôi phục khi cần",
        text: "Nhập mã, chọn nhà cung cấp để khôi phục và trả phí khôi phục của nhà cung cấp đó. Bạn tải dữ liệu xuống trong ứng dụng, và ứng dụng sẽ giải mã ngay trên máy tính của bạn.",
      },
    ],
  },

  zk: {
    title: "Chỉ bạn giữ khóa",
    intro:
      "Zero knowledge nghĩa là dữ liệu lưu trữ của bạn được cất giữ mà không ai khác có thể đọc được. Việc mã hóa diễn ra trên máy tính của bạn, còn khóa và mã lưu trữ luôn ở trong tay bạn.",
    cols: [
      {
        title: "Nền tảng thấy gì",
        items: ["Địa chỉ e-mail và tên tài khoản của bạn", "Tên, dung lượng và trạng thái của kho", "Các nhà cung cấp bạn đã chọn và các khoản thanh toán (số tiền, trạng thái)"],
      },
      {
        title: "Nhà cung cấp thấy gì",
        items: [
          "Mã định danh của kho và của bản sao",
          "Kích thước và giá trị checksum của dữ liệu đã mã hóa",
          "Các khoản thanh toán cho bản sao của họ — không phải tên, e-mail của bạn hay tên kho",
        ],
      },
      {
        title: "Những gì không ai ngoài bạn thấy",
        items: ["Nội dung tệp của bạn", "Tên tệp và cấu trúc thư mục", "Cụm mật khẩu của kho hoặc khóa age bí mật của bạn", "Mã lưu trữ, sau khi bạn xác nhận đã lưu lại"],
      },
    ],
    keyTitle: "Khóa do bạn tự giữ gìn",
    key:
      "Vì không ai khác có khóa, nên không ai có thể tạo lại nó: thiếu cụm mật khẩu của kho (hoặc tệp khóa age) và mã lưu trữ, dữ liệu không thể được mở. Hãy cất chúng ở nơi an toàn, tách riêng nhau. Mật khẩu tài khoản của bạn thì có thể được đặt lại bất cứ lúc nào.",
  },

  market: {
    title: "Nhà cung cấp và giá",
    intro:
      "Mỗi nhà cung cấp tự đặt giá. Bạn trả một lần, khi tạo kho, cho từng nhà cung cấp đã chọn: dung lượng tạm cho thời gian tải lên và lưu trữ, cả hai tính theo dung lượng đã chọn. Khi khôi phục, bạn chỉ trả cho nhà cung cấp mà bạn khôi phục từ đó. Không có gì ở giữa: không phí bảo quản và không phí nền tảng.",
    summary: (n: number, c: number) => `${n} nhà cung cấp đã được duyệt tại ${c} quốc gia`,
    fromArchive: "Lưu trữ",
    fromStaging: "Dung lượng tạm",
    fromRestore: "Khôi phục",
    from: "từ",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}ngày`,
    unavailableTitle: "Danh sách nhà cung cấp hiện tại được hiển thị trong ứng dụng",
    unavailable:
      "Hiện chúng tôi không tải được danh sách nhà cung cấp công khai. Mỗi nhà cung cấp tự đặt giá; ứng dụng hiển thị danh sách cập nhật kèm giá, quốc gia, phương thức thanh toán và lịch sử của từng nhà cung cấp.",
    emptyTitle: "Chưa có nhà cung cấp nào",
    empty: "Danh mục sẽ mở dần khi các công ty được duyệt. Giá, quốc gia và lịch sử của họ sẽ xuất hiện ở đây, lấy trực tiếp từ danh mục.",
    emptyCta: "Bạn điều hành một công ty có thiết bị LTO? Trở thành nhà cung cấp",
    live: {
      updated: (time: string) => `Cập nhật lúc ${time}`,
      stale: (time: string) => `Không thể làm mới danh sách; đang hiển thị dữ liệu từ ${time}.`,
      label: "Dữ liệu trực tiếp từ danh mục",
    },
    sortLabel: "Sắp xếp theo",
    sort: { price: "giá", name: "tên", country: "quốc gia" },
    cols: {
      provider: "Nhà cung cấp",
      country: "Quốc gia",
      archive: "Lưu trữ",
      staging: "Dung lượng tạm",
      restore: "Khôi phục",
      methods: "Thanh toán",
      history: "Lịch sử",
    },
    method: { card: "Thẻ", bitcoin: "Bitcoin" },
    tier: { h24: "24 giờ", d7: "7 ngày", d30: "30 ngày" },
    tierLong: { h24: "trong vòng 24 giờ", d7: "trong vòng 7 ngày", d30: "trong vòng 30 ngày" },
    since: (d: string) => `từ ${d}`,
    newProvider: "chưa có kho nào",
    sealed: (s: string) => `đã niêm phong ${s}`,
    verifications: (done: number, exp: number) => `xác minh hằng tháng: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "không có sự cố" : `${n} sự cố`),
    details: "Chi tiết",
    languages: "Ngôn ngữ",
    contact: "Liên hệ",
    downloadDays: (d: number) => `Dữ liệu đã khôi phục có thể được tải xuống trong ${d} ngày.`,
    incidentsTitle: "Sự cố đã công bố",
    copiesAffected: (n: number) => `${n} bản sao bị ảnh hưởng`,
    adminNote: "Ghi chú của nền tảng",
    showAll: (n: number) => `Hiện tất cả nhà cung cấp (${n})`,
    showLess: "Thu gọn",
    rules: (p: P) => [
      "Mỗi nhà cung cấp đã chọn giữ một bản sao đầy đủ; bạn trả cho từng nơi phí dung lượng tạm và lưu trữ, theo giá riêng của họ.",
      "Phí lưu trữ được tính theo dung lượng bạn đã chọn, không theo lượng dữ liệu bạn thực sự tải lên. Dung lượng không dùng đến sẽ không được hoàn tiền.",
      "Niêm phong là miễn phí. Nếu cần thêm ngày tải lên, bạn gia hạn dung lượng tạm, với một khoản thanh toán cho mỗi nhà cung cấp.",
      "Phí khôi phục được tính theo lượng dữ liệu bạn đã niêm phong và trả cho nhà cung cấp mà bạn khôi phục từ đó.",
      p.min ? `Giá tính bằng euro. Mỗi khoản thanh toán có mức tối thiểu ${p.min}. 1 TB = 1000 GB.` : "Giá tính bằng euro. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Giá giống hệt trong ứng dụng, nơi cho bạn thấy số tiền chính xác cho từng nhà cung cấp trước khi thanh toán.",
  },

  calc: {
    title: "Máy tính chi phí",
    intro: (p: P) => `Chọn dung lượng, số ngày tải lên và ${range(p)} nhà cung cấp.`,
    size: "Bạn cần bao nhiêu dung lượng?",
    sizeCustom: "Dung lượng khác, tính bằng GB",
    days: "Bao nhiêu ngày tải lên?",
    daysCustom: "Số ngày khác",
    daysUnit: (n: number) => `${n} ngày`,
    providers: "Nhà cung cấp",
    providerN: (n: number) => `Nhà cung cấp ${n}`,
    add: "Thêm nhà cung cấp",
    remove: "Xóa",
    dropped: (names: string) => `${names} không còn trong danh mục và đã bị loại khỏi phép tính.`,
    nowTitle: "Khi tạo kho, một khoản thanh toán cho mỗi nhà cung cấp",
    stagingLine: (size: string, days: string) => `Dung lượng tạm, ${size} × ${days}`,
    archiveLine: (size: string) => `Lưu trữ, ${size}`,
    payTo: (name: string) => `Thanh toán cho ${name}`,
    total: "Tổng khi tạo kho",
    minApplied: (min: string) => `đã gồm mức tối thiểu ${min} cho mỗi khoản thanh toán`,
    storeTitle: "Trong thời gian nằm trên băng",
    storeLine: "Bảo quản, trong bất kỳ thời gian nào",
    laterTitle: "Về sau, chỉ khi bạn khôi phục — từ một nhà cung cấp do bạn chọn",
    restoreLine: (name: string) => `Khôi phục từ ${name}`,
    laterNote: "Phí khôi phục được tính theo lượng dữ liệu bạn thực sự đã niêm phong. Ở đây chúng tôi giả định bạn đã dùng hết toàn bộ dung lượng.",
    gb: "GB",
  },

  transparency: {
    title: "Minh bạch",
    paras: [
      "ZeroBunker không hứa hẹn “mãi mãi” — không ai có thể trung thực hứa điều đó. Dự án cam kết một quy trình minh bạch và mã hóa zero-knowledge, còn các công ty tham gia thực hiện mọi biện pháp hợp lý để dữ liệu lưu trữ của bạn có thể được khôi phục chừng nào dịch vụ còn tồn tại.",
      "Với dữ liệu không thể thay thế, chúng tôi luôn khuyến nghị quy tắc 3-2-1: ba bản sao, trên ít nhất hai loại phương tiện, trong đó một bản ở địa điểm khác. Các bản sao ở những nhà cung cấp tại các quốc gia khác nhau sẽ giúp ích; ZeroBunker vẫn là một bản sao bổ sung, không phải bản duy nhất.",
    ],
    doTitle: "Cụ thể, dự án làm gì",
    do: [
      "Duyệt từng nhà cung cấp trước khi đưa vào danh sách, sau khi hạ tầng lưu trữ và phương thức thanh toán của họ vượt qua các bước kiểm tra tự động.",
      "Yêu cầu mọi nhà cung cấp xác nhận hằng tháng rằng tất cả băng đều sẵn sàng; nhà cung cấp không xác nhận đúng hạn sẽ bị rút khỏi danh sách cho đến khi xác nhận.",
      "Công bố lịch sử của từng nhà cung cấp, bao gồm cả các sự cố mất dữ liệu kèm báo cáo công khai, mà nhà cung cấp không thể chỉnh sửa hay xóa.",
      "Không giữ tiền của ai và không thu phí: mọi khoản thanh toán đều đi thẳng đến nhà cung cấp.",
    ],
    termsLink: "Đọc điều khoản và điều kiện",
  },

  become: {
    title: "Trở thành nhà cung cấp",
    intro:
      "Bạn có thiết bị LTO và muốn lưu giữ dữ liệu lưu trữ cho người khác? Trên ZeroBunker, bạn tự đặt giá, nhận thanh toán thẳng vào tài khoản của mình và không trả phí nào cho nền tảng.",
    needTitle: "Bạn cần gì",
    needs: [
      "Khả năng ghi và đọc hộp băng LTO, cùng một nơi để giữ chúng ngoại tuyến.",
      "Hạ tầng lưu trữ tương thích S3 cho dữ liệu được tải lên tạm thời — ví dụ Hetzner Object Storage, hoặc bất kỳ dịch vụ tương thích S3 nào khác.",
      "Ít nhất một phương thức thanh toán: tài khoản Stripe (cho thẻ) và/hoặc ví Bitcoin (khóa công khai mở rộng hoặc một địa chỉ).",
      "Sẵn sàng xác nhận hằng tháng rằng tất cả băng đều sẵn sàng, và công khai khai báo mọi bản sao bị mất.",
    ],
    howTitle: "Cách đăng ký",
    steps: [
      "Tải ứng dụng và tạo tài khoản nhà cung cấp.",
      "Điền hồ sơ công khai: tên, quốc gia, ngôn ngữ, thông tin liên hệ và mức giá của bạn.",
      "Kết nối hạ tầng lưu trữ và phương thức thanh toán; ứng dụng sẽ tự động kiểm tra.",
      "Gửi đơn đăng ký; nền tảng xem xét và duyệt bạn hoặc cho bạn biết còn thiếu gì.",
    ],
    note: "Khóa truy cập lưu trữ, khóa Stripe và khóa Bitcoin được lưu ở dạng mã hóa và không hiển thị cho bất kỳ ai, kể cả quản trị viên nền tảng.",
    cta: "Tải ứng dụng",
  },

  openSource: {
    title: "Mã nguồn mở",
    text: "Mã nguồn của máy chủ và ứng dụng máy tính đều công khai: bạn có thể tự kiểm tra cách dữ liệu được mã hóa, những gì đến được nền tảng và những gì đến được nhà cung cấp.",
    server: "Mã nguồn máy chủ",
    desktop: "Mã nguồn ứng dụng máy tính",
    license: (l: string) => `Giấy phép: ${l}`,
  },

  downloads: {
    title: "Tải ứng dụng",
    intro: "Một ứng dụng máy tính duy nhất cho khách hàng và nhà cung cấp: mã hóa, tải lên, niêm phong và khôi phục.",
    desktopTitle: "Máy tính",
    storesTitle: "Cửa hàng ứng dụng",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon và Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Tải xuống",
    open: "Mở",
    soon: "Sắp ra mắt",
    note: "Bộ cài đặt được phát hành trên GitHub Releases, trong kho mã nguồn của ứng dụng. Hiện chúng chưa được ký mã (code signing), nên hệ điều hành sẽ hiển thị cảnh báo khi bạn cài đặt.",
  },

  faq: {
    title: "Câu hỏi",
    termsLink: "điều khoản và điều kiện",
    items: (p: P) => [
      {
        q: "Ai giữ tiền của tôi?",
        a: "Không ai ngoài nhà cung cấp bạn thanh toán. Mọi khoản thanh toán đều đi thẳng đến nhà cung cấp: bằng thẻ, qua tài khoản Stripe của chính họ, hoặc bằng Bitcoin, vào ví của chính họ. Nền tảng không nhận, không giữ và không chuyển tiền, cũng không thu phí. Việc hoàn tiền, nếu có, do nhà cung cấp thực hiện.",
      },
      {
        q: "Nhà cung cấp có đọc được dữ liệu của tôi không?",
        a: "Không. Họ chỉ nhận dữ liệu đã được mã hóa trên máy tính của bạn. Thông qua nền tảng, nhà cung cấp thấy mã định danh của kho và của bản sao, cùng kích thước và checksum của dữ liệu đã mã hóa — không phải tên, e-mail của bạn hay tên kho. Nếu bạn trả bằng thẻ, nhà cung cấp sẽ thấy trong tài khoản Stripe của họ những gì bạn nhập khi thanh toán.",
      },
      {
        q: "Nếu nhà cung cấp làm mất băng hoặc biến mất thì sao?",
        a: "Nhà cung cấp làm mất một bản sao phải khai báo việc đó trong lần xác minh hằng tháng: bản sao bị đánh dấu là đã mất, bạn nhận được e-mail, và sự cố xuất hiện trong lịch sử công khai của nhà cung cấp. Nhà cung cấp không xác nhận đúng hạn sẽ bị rút khỏi danh sách và không nhận kho mới. Các bản sao ở những nhà cung cấp khác bạn đã chọn không bị ảnh hưởng — vì vậy nên chọn hai hoặc ba nhà cung cấp, ở các quốc gia khác nhau.",
      },
      {
        q: "Nhà cung cấp được thẩm định như thế nào?",
        a: "Trước khi duyệt, ứng dụng tự động kiểm tra rằng hạ tầng lưu trữ của nhà cung cấp hoạt động và phương thức thanh toán hợp lệ, rồi một quản trị viên nền tảng sẽ duyệt hoặc từ chối đơn đăng ký. Sau khi được duyệt, nhà cung cấp phải xác nhận hằng tháng rằng tất cả băng đều sẵn sàng; xác nhận đó là lời khai báo của chính nhà cung cấp — nền tảng không kiểm tra băng trực tiếp. Lịch sử — các lần xác minh đã thực hiện và sự cố — là công khai và nhà cung cấp không thể xóa.",
        terms: true,
      },
      {
        q: "Thanh toán bằng Bitcoin hoạt động thế nào?",
        a: [
          p.bitcoinEnabled === false ? "Hiện tại thanh toán bằng Bitcoin chưa được bật trên nền tảng; bạn có thể thanh toán bằng thẻ cho những nhà cung cấp chấp nhận thẻ." : null,
          p.quoteMinutes
            ? `Nếu nhà cung cấp chấp nhận Bitcoin, ứng dụng sẽ hiển thị một địa chỉ của nhà cung cấp và số tiền chính xác, có hiệu lực trong ${p.quoteMinutes} phút.`
            : "Nếu nhà cung cấp chấp nhận Bitcoin, ứng dụng sẽ hiển thị một địa chỉ của nhà cung cấp và số tiền chính xác, có hiệu lực trong một khoảng thời gian giới hạn.",
          p.confirmations ? `Khoản thanh toán được xác nhận sau ${p.confirmations} lượt xác nhận trên mạng.` : null,
          "Khoản tiền nhỏ hơn, hoặc khoản thanh toán đến sau khi hết hạn, sẽ không được xác nhận tự động: nhà cung cấp sẽ xem xét. Giao dịch Bitcoin vốn dĩ là công khai.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Vì sao là băng LTO?",
        a: "Băng từ được tạo ra để lưu trữ: các hộp băng nằm trên kệ, tách khỏi mọi mạng, và phù hợp với dữ liệu ghi một lần, hiếm khi đọc. Đó là lý do bạn không phải trả tiền hằng tháng cho nó.",
      },
      {
        q: "Tôi có thể thêm tệp sau khi niêm phong không?",
        a: "Không. Kho đã niêm phong sẽ không bao giờ thay đổi. Với dữ liệu mới, bạn tạo một kho mới.",
      },
      {
        q: "Nếu tôi không tải lên xong kịp thời thì sao?",
        a: "Bạn có thể gia hạn dung lượng tạm từ ứng dụng, với một khoản thanh toán cho mỗi nhà cung cấp. Nếu đã hết hạn, ứng dụng sẽ cho bạn biết bạn còn có thể gia hạn đến khi nào; sau thời điểm đó, dữ liệu chưa niêm phong sẽ bị xóa.",
      },
      {
        q: "Khôi phục mất bao lâu?",
        a: "Mỗi nhà cung cấp đưa ra một hoặc nhiều thời gian mục tiêu (ví dụ 24 giờ, 7 hoặc 30 ngày) với mức giá khác nhau. Ứng dụng hiển thị thời gian mục tiêu và giá trước khi bạn thanh toán, và dữ liệu đã chuẩn bị có thể được tải xuống trong một số ngày do nhà cung cấp quy định.",
      },
      {
        q: "Các bạn có thể khôi phục dữ liệu của tôi nếu tôi làm mất cụm mật khẩu của kho không?",
        a: "Không. Cả nền tảng lẫn các nhà cung cấp đều không có cụm mật khẩu của kho hay khóa của bạn, và thiếu chúng thì dữ liệu không thể được giải mã. Điều tương tự cũng áp dụng nếu bạn làm mất mã lưu trữ.",
      },
      {
        q: "Tôi có thể chuyển một kho cho người khác không?",
        a: "Có. Kho đã niêm phong có thể được chuyển từ ứng dụng sang một tài khoản ZeroBunker khác; bạn tự trao khóa và mã cho người đó.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Liên hệ",
    legal: "Pháp lý",
    terms: "Điều khoản và điều kiện",
    privacy: "Chính sách quyền riêng tư",
    operator: "Đơn vị vận hành nền tảng",
    legalNote: "Các văn bản pháp lý (điều khoản và điều kiện, chính sách quyền riêng tư) có sẵn bằng tiếng Romania và tiếng Anh.",
    openSource: "Mã nguồn",
    repoServer: "Máy chủ",
    repoDesktop: "Ứng dụng máy tính",
    repoWebsite: "Trang web này",
    license: (l: string) => `Giấy phép ${l}`,
  },

  termsPage: {
    title: "Điều khoản và điều kiện — ZeroBunker",
    description: "Điều khoản và điều kiện của ZeroBunker: nền tảng, các nhà cung cấp độc lập và khách hàng, thanh toán, lưu trữ và khôi phục.",
    back: "Quay lại trang chủ",
  },

  privacyPage: {
    title: "Chính sách quyền riêng tư — ZeroBunker",
    description:
      "ZeroBunker và các nhà cung cấp bạn chọn xử lý những dữ liệu nào, vì sao và trong bao lâu — và những gì không ai có thể thấy: tệp của bạn được mã hóa ngay trên thiết bị của bạn.",
  },

  legalLinks: { terms: "Điều khoản và điều kiện", privacy: "Chính sách quyền riêng tư" },
};

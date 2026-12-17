/* Indonesian copy. Same shape as src/i18n/ro.ts. */
import { NB, type P } from "./shared";
import type { Content } from "./ro";

/** "1 hingga 3" when the limit is known, otherwise a phrase without a number. */
const range = (p: P) => (p.maxProviders ? `1 hingga ${p.maxProviders}` : "satu atau lebih");

export const id: Content = {
  meta: {
    title: "ZeroBunker — proyek terbuka untuk penyimpanan dingin LTO, bersama perusahaan independen",
    description:
      "ZeroBunker bukan perusahaan penyimpanan: ini adalah proyek sumber terbuka dengan direktori perusahaan independen. Anda mengenkripsi di perangkat Anda sendiri, memilih perusahaannya, dan masing-masing menyimpan satu salinan di pita LTO secara offline.",
    ogLocale: "id_ID",
  },
  skip: "Langsung ke konten",
  nav: {
    label: "Bagian",
    menu: "Menu",
    how: "Cara kerja",
    roles: "Siapa melakukan apa",
    providers: "Penyedia & harga",
    become: "Jadi penyedia",
    downloads: "Unduh",
    faq: "FAQ",
  },
  theme: { label: "Tema", system: "Ikuti sistem", light: "Terang", dark: "Gelap" },
  langSwitch: { label: "Bahasa", menu: "Pilih bahasa" },
  ids: {
    how: "cara-kerja",
    roles: "siapa-melakukan-apa",
    zk: "zero-knowledge",
    providers: "penyedia",
    transparency: "transparansi",
    become: "menjadi-penyedia",
    openSource: "sumber-terbuka",
    downloads: "unduh",
    faq: "faq",
  },

  hero: {
    eyebrow: "Proyek terbuka dan terdistribusi · Zero Knowledge Cold Storage",
    title: "Penyimpanan dingin di pita LTO, bersama perusahaan independen pilihan Anda.",
    lead:
      "ZeroBunker bukan perusahaan penyimpanan. Ini adalah proyek terbuka: perangkat lunak sumber terbuka dan sebuah direktori tempat perusahaan-perusahaan independen — masing-masing dengan peralatan, negara, harga, dan rekening pembayarannya sendiri — menyimpan salinan arsip Anda, yang dienkripsi di perangkat Anda sendiri.",
    lead2: (p: P) =>
      `Anda memilih ${range(p)} perusahaan dan masing-masing menyimpan satu salinan lengkap. Tidak ada perusahaan pusat yang memegang semua arsip atau uang: setiap salinan dan setiap pembayaran langsung masuk ke perusahaan yang Anda pilih. Tanpa langganan bulanan.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Saat ini di direktori: ${p.providerCount} perusahaan yang disetujui di ${p.countryCount} negara.`
        : p.listState === "empty"
          ? "Direktori belum memiliki perusahaan yang disetujui; direktori akan terisi seiring perusahaan disetujui."
          : null,
    statusLink: "Lihat direktori",
    ctaDownload: "Unduh aplikasinya",
    ctaProviders: "Lihat penyedia dan harga",
    card: {
      title: "Cara Anda membayar",
      inLabel: "Saat masuk",
      inNote: "ruang sementara + pengarsipan, sekali bayar",
      storeLabel: "Selama tersimpan di pita",
      storeNote: "tanpa biaya bulanan atau tahunan",
      outLabel: "Saat keluar",
      outNote: "pemulihan, hanya saat Anda membutuhkannya",
      perTb: `/${NB}TB`,
      perMonth: "/ bulan",
      from: "mulai",
      fromArchive: "pengarsipan",
      fromRestore: "pemulihan",
      foot: (p: P) =>
        p.from
          ? `Harga ditetapkan oleh masing-masing perusahaan; yang ditampilkan adalah harga terendah di direktori saat ini. Ditambah ruang sementara selama Anda mengunggah, mulai ${p.from.staging}${NB}/${NB}TB${NB}/${NB}hari.`
          : p.listState === "empty"
            ? "Setiap perusahaan menetapkan harganya sendiri; belum ada perusahaan yang terdaftar di direktori."
            : "Setiap perusahaan menetapkan harganya sendiri. Direktori terkini, lengkap dengan harga, ditampilkan di aplikasi.",
      noFee: "Proyek ini tidak memungut biaya apa pun.",
    },
  },

  roles: {
    title: "Siapa melakukan apa",
    intro: "ZeroBunker melibatkan tiga pihak. Tidak satu pun dari mereka yang sendirian memegang arsip dan uang semua orang.",
    cards: (p: P) => [
      {
        title: "Proyek ZeroBunker",
        sub: "perangkat lunak dan direktori",
        does: [
          p.license
            ? `Menerbitkan perangkat lunak sumber terbuka, dengan lisensi ${p.license}: server dan aplikasi desktop.`
            : "Menerbitkan perangkat lunak sumber terbuka: server dan aplikasi desktop.",
          "Mengelola direktori publik perusahaan dan menyetujui setiap perusahaan sebelum muncul di sana.",
          "Menegakkan aturan verifikasi bulanan dan memublikasikan riwayat setiap perusahaan, termasuk insidennya.",
          "Menampung akun Anda dan catatan brankas Anda, tanpa dapat membaca isinya.",
        ],
        not: "Tidak menyimpan pita, tidak menerima pembayaran, dan tidak memungut biaya.",
      },
      {
        title: "Perusahaan peserta",
        sub: "penyedia penyimpanan",
        does: [
          "Firma independen, masing-masing dengan peralatan LTO, negara, penyimpanan, harga, dan rekening pembayarannya sendiri (kartu melalui Stripe dan/atau Bitcoin).",
          "Masing-masing menyimpan satu salinan lengkap dari brankas yang memilihnya: menerima data terenkripsi, menuliskannya ke pita, dan menyimpannya secara offline.",
          "Menerima pembayaran secara langsung dan melakukan pemulihan.",
          "Mengonfirmasi setiap bulan bahwa semua pita tersedia; jika tidak, perusahaan tersebut keluar dari direktori.",
        ],
        not: "Tidak dapat membaca data dan tidak menerima nama Anda atau nama brankas melalui platform.",
      },
      {
        title: "Anda, sang pelanggan",
        sub: "kuncinya tetap di tangan Anda",
        does: [
          "Anda mengenkripsi data di komputer Anda sendiri, di dalam aplikasi.",
          `Anda memilih ${range(p)} perusahaan, idealnya di negara yang berbeda.`,
          "Anda membayar setiap perusahaan secara langsung, sekali saat pembuatan; untuk pemulihan, hanya kepada perusahaan tempat Anda memulihkan data.",
          "Anda menyimpan frasa sandi brankas dan kode arsip.",
        ],
        not: "Tanpa frasa sandi dan kode Anda, tidak ada yang bisa membuka data tersebut.",
      },
    ],
    join: "Punya perusahaan dengan peralatan LTO? Jadilah penyedia",
  },

  benefitsTitle: "Mengapa proyek terdistribusi",
  facts: (p: P) => [
    {
      title: "Tidak ada satu perusahaan pun di tengah",
      text: `Pilih ${range(p)} perusahaan; masing-masing menyimpan satu salinan lengkap, di negaranya sendiri, di kartridnya sendiri. Jika salah satu berhenti, salinan di perusahaan lain tidak terpengaruh.`,
    },
    { title: "Dienkripsi di perangkat Anda", text: "Aplikasi mengenkripsi file Anda dengan age sebelum file meninggalkan komputer Anda. Baik perusahaan maupun proyek tidak dapat membacanya." },
    { title: "Pita LTO, offline", text: "Setiap salinan ditulis ke kartrid LTO yang disimpan terputus dari jaringan apa pun." },
    { title: "Tanpa biaya berulang, tanpa potongan", text: "Anda membayar sekali, saat pembuatan, langsung ke setiap perusahaan. Tanpa biaya bulanan; proyek tidak mengambil apa pun dari pembayaran." },
    { title: "Riwayat publik", text: "Setiap perusahaan memiliki riwayat publik: sejak kapan mengarsipkan, berapa banyak yang telah disegel, verifikasi bulanan, dan insiden beserta laporannya." },
    {
      title: "Sumber terbuka",
      text: p.license
        ? `Server dan aplikasi desktop bersifat sumber terbuka (${p.license}). Anda dapat memeriksa dengan tepat apa yang dilakukan masing-masing.`
        : "Server dan aplikasi desktop bersifat sumber terbuka. Anda dapat memeriksa dengan tepat apa yang dilakukan masing-masing.",
    },
  ],

  how: {
    title: "Cara kerja",
    intro: "Semuanya berlangsung di aplikasi desktop, yang sama untuk pelanggan dan penyedia.",
    steps: (p: P) => [
      {
        title: "Pilih ruang dan kunci",
        text: "Pilih berapa banyak ruang sementara yang Anda butuhkan dan berapa hari yang Anda inginkan untuk mengunggah, lalu kunci brankas: frasa sandi atau kunci age milik Anda sendiri. Frasa sandi tidak pernah meninggalkan komputer Anda.",
      },
      {
        title: "Pilih perusahaan",
        text: `Dari direktori publik, pilih ${range(p)} penyedia — perusahaan independen: Anda dapat melihat negara, harga, metode pembayaran, dan riwayat masing-masing. Setiap penyedia akan menyimpan satu salinan lengkap.`,
      },
      {
        title: "Bayar setiap penyedia",
        text: "Satu pembayaran untuk setiap penyedia yang dipilih, langsung ke rekeningnya, dengan kartu atau Bitcoin: ruang sementara dan pengarsipan, dihitung berdasarkan ukuran yang dipilih. Brankas terbuka setelah semuanya dibayar.",
      },
      {
        title: "Aplikasi mengenkripsi dan mengunggah",
        text: "Setiap file dienkripsi sekali, di komputer Anda, dan konten terenkripsi yang sama diunggah ke ruang sementara setiap penyedia.",
      },
      {
        title: "Segel dan dapatkan kodenya",
        text: "Penyegelan gratis. Anda menerima kode arsip seperti ZB-XXXX-XXXX-XXXX-XXXX, dan setiap penyedia menulis salinannya ke pita LTO yang disimpan secara offline.",
      },
      {
        title: "Pulihkan saat Anda membutuhkannya",
        text: "Masukkan kode, pilih penyedia tempat Anda ingin memulihkan data, lalu bayar biaya pemulihan penyedia tersebut. Anda mengunduh data di aplikasi, yang mendekripsinya di komputer Anda.",
      },
    ],
  },

  zk: {
    title: "Hanya Anda yang memegang kuncinya",
    intro:
      "Zero knowledge (tanpa pengetahuan) berarti arsip Anda disimpan tanpa ada orang lain yang dapat membacanya. Enkripsi berlangsung di komputer Anda, dan kunci serta kode arsip tetap ada pada Anda.",
    cols: [
      {
        title: "Yang dilihat platform",
        items: ["Alamat email dan nama akun Anda", "Nama, ukuran, dan status brankas", "Penyedia yang Anda pilih dan pembayarannya (jumlah, status)"],
      },
      {
        title: "Yang dilihat penyedia",
        items: [
          "Pengidentifikasi brankas dan salinannya",
          "Ukuran dan checksum data terenkripsi",
          "Pembayaran untuk salinannya — bukan nama Anda, email Anda, atau nama brankas",
        ],
      },
      {
        title: "Yang tidak dilihat siapa pun selain Anda",
        items: ["Isi file Anda", "Nama file dan struktur folder", "Frasa sandi brankas atau kunci age rahasia Anda", "Kode arsip, setelah Anda mengonfirmasi bahwa Anda sudah menyimpannya"],
      },
    ],
    keyTitle: "Kunci menjadi tanggung jawab Anda",
    key:
      "Karena tidak ada orang lain yang memiliki kuncinya, tidak ada yang bisa membuatnya ulang: tanpa frasa sandi brankas (atau file kunci age) dan kode arsip, data tidak dapat dibuka. Simpan keduanya di tempat yang aman, terpisah satu sama lain. Kata sandi akun Anda dapat diatur ulang kapan saja.",
  },

  market: {
    title: "Penyedia dan harga",
    intro:
      "Setiap penyedia menetapkan harganya sendiri. Anda membayar sekali, saat pembuatan, kepada setiap penyedia yang dipilih: ruang sementara untuk periode unggah dan pengarsipan, keduanya berdasarkan ukuran yang dipilih. Untuk pemulihan, Anda hanya membayar penyedia tempat Anda memulihkan data. Di antaranya tidak ada apa-apa: tanpa biaya penyimpanan dan tanpa biaya platform.",
    summary: (n: number, c: number) => `${n} penyedia yang disetujui di ${c} negara`,
    fromArchive: "Pengarsipan",
    fromStaging: "Ruang sementara",
    fromRestore: "Pemulihan",
    from: "mulai",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}hari`,
    unavailableTitle: "Daftar penyedia terkini ditampilkan di aplikasi",
    unavailable:
      "Kami tidak dapat memuat daftar penyedia publik saat ini. Setiap penyedia menetapkan harganya sendiri; aplikasi menampilkan daftar terbaru lengkap dengan harga, negara, metode pembayaran, dan riwayat setiap penyedia.",
    emptyTitle: "Belum ada penyedia yang terdaftar",
    empty: "Direktori akan terisi seiring perusahaan disetujui. Harga, negara, dan riwayat mereka akan muncul di sini, langsung dari direktori.",
    emptyCta: "Punya perusahaan dengan peralatan LTO? Jadilah penyedia",
    live: {
      updated: (time: string) => `Diperbarui pukul ${time}`,
      stale: (time: string) => `Daftar tidak dapat diperbarui; menampilkan data per ${time}.`,
      label: "Data langsung dari direktori",
    },
    sortLabel: "Urutkan menurut",
    sort: { price: "harga", name: "nama", country: "negara" },
    cols: {
      provider: "Penyedia",
      country: "Negara",
      archive: "Pengarsipan",
      staging: "Ruang sementara",
      restore: "Pemulihan",
      methods: "Pembayaran",
      history: "Riwayat",
    },
    method: { card: "Kartu", bitcoin: "Bitcoin" },
    tier: { h24: "24 jam", d7: "7 hari", d30: "30 hari" },
    tierLong: { h24: "dalam 24 jam", d7: "dalam 7 hari", d30: "dalam 30 hari" },
    since: (d: string) => `sejak ${d}`,
    newProvider: "belum ada brankas",
    sealed: (s: string) => `${s} disegel`,
    verifications: (done: number, exp: number) => `verifikasi bulanan: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "tidak ada insiden" : `${n} insiden`),
    details: "Detail",
    languages: "Bahasa",
    contact: "Kontak",
    downloadDays: (d: number) => `Data yang dipulihkan dapat diunduh selama ${d} hari.`,
    incidentsTitle: "Insiden yang dipublikasikan",
    copiesAffected: (n: number) => `${n} salinan terdampak`,
    adminNote: "Catatan platform",
    showAll: (n: number) => `Tampilkan semua penyedia (${n})`,
    showLess: "Tampilkan lebih sedikit",
    rules: (p: P) => [
      "Setiap penyedia yang dipilih menyimpan satu salinan lengkap; Anda membayar masing-masing untuk ruang sementara dan pengarsipan, sesuai harganya sendiri.",
      "Pengarsipan dikenakan biaya berdasarkan ruang yang Anda pilih, bukan berdasarkan yang benar-benar Anda unggah. Ruang yang tidak terpakai tidak dikembalikan.",
      "Penyegelan gratis. Jika Anda membutuhkan lebih banyak hari untuk mengunggah, Anda memperpanjang ruang sementara, dengan satu pembayaran untuk setiap penyedia.",
      "Pemulihan dikenakan biaya berdasarkan data yang Anda segel dan dibayarkan kepada penyedia tempat Anda memulihkan data.",
      p.min ? `Harga dalam euro. Setiap pembayaran memiliki minimum ${p.min}. 1 TB = 1000 GB.` : "Harga dalam euro. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Harganya sama dengan di aplikasi, yang menunjukkan jumlah pasti untuk setiap penyedia sebelum Anda membayar.",
  },

  calc: {
    title: "Kalkulator",
    intro: (p: P) => `Pilih ukuran, jumlah hari unggah, dan ${range(p)} penyedia.`,
    size: "Berapa banyak ruang?",
    sizeCustom: "Ukuran lain, dalam GB",
    days: "Berapa hari untuk mengunggah?",
    daysCustom: "Jumlah hari lain",
    daysUnit: (n: number) => `${n} hari`,
    providers: "Penyedia",
    providerN: (n: number) => `Penyedia ${n}`,
    add: "Tambah penyedia",
    remove: "Hapus",
    dropped: (names: string) => `${names} tidak lagi ada di direktori dan telah dihapus dari perhitungan.`,
    nowTitle: "Saat pembuatan, satu pembayaran untuk setiap penyedia",
    stagingLine: (size: string, days: string) => `Ruang sementara, ${size} × ${days}`,
    archiveLine: (size: string) => `Pengarsipan, ${size}`,
    payTo: (name: string) => `Pembayaran ke ${name}`,
    total: "Total saat pembuatan",
    minApplied: (min: string) => `termasuk minimum ${min} per pembayaran`,
    storeTitle: "Selama tersimpan di pita",
    storeLine: "Penyimpanan, berapa lama pun",
    laterTitle: "Nanti, hanya jika Anda memulihkan — dari satu penyedia pilihan Anda",
    restoreLine: (name: string) => `Pemulihan dari ${name}`,
    laterNote: "Pemulihan dikenakan biaya berdasarkan data yang benar-benar Anda segel. Di sini kami mengasumsikan Anda mengisi seluruh ruang.",
    gb: "GB",
  },

  transparency: {
    title: "Transparansi",
    paras: [
      "ZeroBunker tidak menjanjikan “selamanya” — tidak ada yang bisa menjanjikannya dengan jujur. Proyek ini menjanjikan proses yang transparan dan enkripsi zero knowledge, dan perusahaan-perusahaan peserta mengambil setiap langkah yang wajar agar arsip Anda dapat dipulihkan selama layanan ini masih ada.",
      "Untuk data yang tak tergantikan, kami selalu menyarankan aturan 3-2-1: tiga salinan, pada setidaknya dua jenis media, salah satunya di lokasi lain. Salinan di penyedia di negara yang berbeda membantu; ZeroBunker tetap menjadi salinan tambahan, bukan satu-satunya.",
    ],
    doTitle: "Apa yang dilakukan proyek ini secara konkret",
    do: [
      "Menyetujui setiap penyedia sebelum terdaftar, setelah penyimpanan dan metode pembayarannya lolos pemeriksaan otomatis.",
      "Mewajibkan setiap penyedia untuk mengonfirmasi setiap bulan bahwa semua pita tersedia; penyedia yang tidak mengonfirmasi tepat waktu dikeluarkan dari daftar sampai ia mengonfirmasi.",
      "Memublikasikan riwayat setiap penyedia, termasuk insiden kehilangan data beserta laporan publiknya, yang tidak dapat diubah atau dihapus oleh penyedia.",
      "Tidak memegang uang siapa pun dan tidak memungut biaya: setiap pembayaran langsung masuk ke penyedia.",
    ],
    termsLink: "Baca syarat dan ketentuan",
  },

  become: {
    title: "Jadi penyedia",
    intro:
      "Punya peralatan LTO dan ingin menyimpan arsip untuk orang lain? Di ZeroBunker Anda menetapkan harga sendiri, menerima pembayaran langsung ke rekening Anda sendiri, dan tidak membayar biaya apa pun kepada platform.",
    needTitle: "Yang Anda butuhkan",
    needs: [
      "Kemampuan menulis dan membaca kartrid LTO, serta tempat untuk menyimpannya secara offline.",
      "Penyimpanan yang kompatibel dengan S3 untuk data yang diunggah sementara — misalnya Hetzner Object Storage, atau layanan lain yang kompatibel dengan S3.",
      "Setidaknya satu metode pembayaran: akun Stripe (untuk kartu) dan/atau dompet Bitcoin (kunci publik yang diperluas atau sebuah alamat).",
      "Kesediaan untuk mengonfirmasi setiap bulan bahwa semua pita tersedia, dan untuk melaporkan secara terbuka setiap salinan yang hilang.",
    ],
    howTitle: "Cara mendaftar",
    steps: [
      "Unduh aplikasinya dan buat akun penyedia.",
      "Lengkapi profil publik Anda: nama, negara, bahasa, kontak, dan harga Anda.",
      "Hubungkan penyimpanan dan metode pembayaran Anda; aplikasi akan memeriksanya secara otomatis.",
      "Kirim pendaftaran Anda; platform akan meninjaunya dan menyetujui Anda atau memberi tahu apa yang masih kurang.",
    ],
    note: "Kunci akses penyimpanan, kunci Stripe, dan kunci Bitcoin disimpan dalam keadaan terenkripsi dan tidak ditampilkan kepada siapa pun, termasuk administrator platform.",
    cta: "Unduh aplikasinya",
  },

  openSource: {
    title: "Sumber terbuka",
    text: "Kode server dan aplikasi desktop bersifat terbuka: Anda dapat memeriksa sendiri bagaimana data dienkripsi, apa yang sampai ke platform, dan apa yang sampai ke penyedia.",
    server: "Kode server",
    desktop: "Kode aplikasi desktop",
    license: (l: string) => `Lisensi: ${l}`,
  },

  downloads: {
    title: "Unduh aplikasinya",
    intro: "Satu aplikasi desktop, untuk pelanggan dan penyedia: enkripsi, unggah, penyegelan, dan pemulihan.",
    desktopTitle: "Desktop",
    storesTitle: "Toko aplikasi",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon dan Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "Unduh",
    open: "Buka",
    soon: "Segera hadir",
    note: "Penginstal dipublikasikan di GitHub Releases, di repositori aplikasi. Saat ini penginstal belum ditandatangani secara digital (code signing), sehingga sistem operasi Anda akan menampilkan peringatan saat instalasi.",
  },

  faq: {
    title: "Pertanyaan",
    termsLink: "syarat dan ketentuan",
    items: (p: P) => [
      {
        q: "Siapa yang memegang uang saya?",
        a: "Tidak ada selain penyedia yang Anda bayar. Setiap pembayaran langsung masuk ke penyedia: dengan kartu, melalui akun Stripe miliknya sendiri, atau dalam Bitcoin, ke dompetnya sendiri. Platform tidak menerima, menyimpan, atau memindahkan uang dan tidak memungut biaya. Pengembalian dana, bila berlaku, dilakukan oleh penyedia.",
      },
      {
        q: "Apakah penyedia dapat membaca data saya?",
        a: "Tidak. Mereka hanya menerima data yang sudah dienkripsi di komputer Anda. Melalui platform, penyedia melihat pengidentifikasi brankas dan salinannya, serta ukuran dan checksum data terenkripsi — bukan nama Anda, email Anda, atau nama brankas. Jika Anda membayar dengan kartu, penyedia melihat di akun Stripe miliknya apa yang Anda masukkan saat checkout.",
      },
      {
        q: "Bagaimana jika penyedia kehilangan pita atau menghilang?",
        a: "Penyedia yang kehilangan salinan wajib melaporkannya pada verifikasi bulanan: salinan ditandai hilang, Anda menerima email, dan insidennya muncul di riwayat publik penyedia tersebut. Penyedia yang tidak mengonfirmasi tepat waktu dikeluarkan dari daftar dan tidak menerima brankas baru. Salinan di penyedia lain yang Anda pilih tidak terpengaruh — itulah sebabnya memilih dua atau tiga penyedia di negara yang berbeda sangat sepadan.",
      },
      {
        q: "Bagaimana penyedia diperiksa?",
        a: "Sebelum persetujuan, aplikasi secara otomatis memeriksa bahwa penyimpanan penyedia berfungsi dan metode pembayarannya valid, lalu administrator platform menyetujui atau menolak pendaftarannya. Setelah disetujui, penyedia wajib mengonfirmasi setiap bulan bahwa semua pita tersedia; konfirmasi itu adalah pernyataan penyedia sendiri — platform tidak memeriksa pita secara fisik. Riwayatnya — verifikasi yang dilakukan dan insiden — bersifat publik dan tidak dapat dihapus oleh penyedia.",
        terms: true,
      },
      {
        q: "Bagaimana cara membayar dengan Bitcoin?",
        a: [
          p.bitcoinEnabled === false ? "Pembayaran Bitcoin saat ini tidak diaktifkan di platform; Anda dapat membayar dengan kartu kepada penyedia yang menerima kartu." : null,
          p.quoteMinutes
            ? `Jika penyedia menerima Bitcoin, aplikasi menampilkan salah satu alamat penyedia dan jumlah pastinya, yang berlaku selama ${p.quoteMinutes} menit.`
            : "Jika penyedia menerima Bitcoin, aplikasi menampilkan salah satu alamat penyedia dan jumlah pastinya, yang berlaku untuk waktu terbatas.",
          p.confirmations ? `Pembayaran dianggap terkonfirmasi setelah ${p.confirmations} konfirmasi jaringan.` : null,
          "Jumlah yang lebih kecil, atau pembayaran yang tiba setelah kedaluwarsa, tidak dikonfirmasi secara otomatis: penyedia akan meninjaunya. Transaksi Bitcoin pada dasarnya bersifat publik.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Mengapa pita LTO?",
        a: "Pita magnetik dibuat untuk pengarsipan: kartrid disimpan di rak, terputus dari jaringan apa pun, dan cocok untuk data yang ditulis sekali dan jarang dibaca. Itulah sebabnya Anda tidak membayarnya setiap bulan.",
      },
      {
        q: "Bisakah saya menambahkan file setelah penyegelan?",
        a: "Tidak. Brankas yang sudah disegel tidak akan pernah berubah. Untuk data baru, Anda membuat brankas baru.",
      },
      {
        q: "Bagaimana jika saya tidak selesai mengunggah tepat waktu?",
        a: "Anda dapat memperpanjang ruang sementara dari aplikasi, dengan satu pembayaran untuk setiap penyedia. Jika sudah kedaluwarsa, aplikasi akan menunjukkan sampai kapan Anda masih bisa memperpanjangnya; setelah itu, data yang belum disegel akan dihapus.",
      },
      {
        q: "Berapa lama pemulihan berlangsung?",
        a: "Setiap penyedia menawarkan satu atau beberapa target waktu (misalnya 24 jam, 7 atau 30 hari) dengan harga yang berbeda. Aplikasi menunjukkan target dan harganya sebelum Anda membayar, dan data yang sudah disiapkan dapat diunduh selama sejumlah hari yang ditetapkan oleh penyedia.",
      },
      {
        q: "Bisakah Anda memulihkan data saya jika saya kehilangan frasa sandi brankas?",
        a: "Tidak. Baik platform maupun penyedia tidak memiliki frasa sandi brankas atau kunci Anda, dan tanpa keduanya data tidak dapat didekripsi. Hal yang sama berlaku jika Anda kehilangan kode arsip.",
      },
      {
        q: "Bisakah saya memberikan brankas kepada orang lain?",
        a: "Bisa. Brankas yang sudah disegel dapat dipindahkan dari aplikasi ke akun ZeroBunker lain; Anda sendiri yang menyerahkan kunci dan kodenya.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "Kontak",
    legal: "Hukum",
    terms: "Syarat dan ketentuan",
    privacy: "Kebijakan privasi",
    operator: "Operator platform",
    legalNote: "Teks hukum (syarat dan ketentuan, kebijakan privasi) tersedia dalam bahasa Rumania dan Inggris.",
    openSource: "Kode sumber",
    repoServer: "Server",
    repoDesktop: "Aplikasi desktop",
    repoWebsite: "Situs web ini",
    license: (l: string) => `Lisensi ${l}`,
  },

  termsPage: {
    title: "Syarat dan ketentuan — ZeroBunker",
    description: "Syarat dan ketentuan ZeroBunker: platform, penyedia independen dan pelanggan, pembayaran, pengarsipan, dan pemulihan.",
    back: "Kembali ke beranda",
  },

  privacyPage: {
    title: "Kebijakan privasi — ZeroBunker",
    description:
      "Data apa saja yang diproses oleh ZeroBunker dan penyedia yang Anda pilih, untuk apa dan berapa lama — serta apa yang tidak dapat dilihat siapa pun: file Anda dienkripsi di perangkat Anda sendiri.",
  },

  legalLinks: { terms: "Syarat dan ketentuan", privacy: "Kebijakan privasi" },
};

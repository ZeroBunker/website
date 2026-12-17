/* Turkish copy. Same shape as src/i18n/ro.ts. */
import { NB, type P } from "./shared";
import type { Content } from "./ro";

/** "1 ile 3 arasında" when the limit is known, otherwise a phrase without a number (Turkish nouns stay singular after it). */
const range = (p: P) => (p.maxProviders ? `1 ile ${p.maxProviders} arasında` : "bir veya daha fazla");

export const tr: Content = {
  meta: {
    title: "ZeroBunker — bağımsız şirketlerle LTO soğuk depolama için açık bir proje",
    description:
      "ZeroBunker bir depolama şirketi değildir: bağımsız şirketlerden oluşan bir dizine sahip açık kaynaklı bir projedir. Verilerinizi kendi cihazınızda şifreler, şirketleri seçersiniz; her biri bir kopyayı çevrimdışı LTO bantta saklar.",
    ogLocale: "tr_TR",
  },
  skip: "İçeriğe geç",
  nav: {
    label: "Bölümler",
    menu: "Menü",
    how: "Nasıl çalışır",
    roles: "Kim ne yapar",
    providers: "Sağlayıcılar ve fiyatlar",
    become: "Sağlayıcı olun",
    downloads: "İndir",
    faq: "SSS",
  },
  theme: { label: "Tema", system: "Sistemle aynı", light: "Açık", dark: "Koyu" },
  langSwitch: { label: "Dil", menu: "Dil seçin" },
  ids: {
    how: "nasil-calisir",
    roles: "kim-ne-yapar",
    zk: "zero-knowledge",
    providers: "saglayicilar",
    transparency: "seffaflik",
    become: "saglayici-olun",
    openSource: "acik-kaynak",
    downloads: "indir",
    faq: "sss",
  },

  hero: {
    eyebrow: "Açık, dağıtık bir proje · Zero Knowledge Cold Storage",
    title: "LTO bantta soğuk depolama, seçtiğiniz bağımsız şirketlerle.",
    lead:
      "ZeroBunker bir depolama şirketi değildir. Açık bir projedir: açık kaynaklı yazılım ve her biri kendi ekipmanına, ülkesine, fiyatlarına ve ödeme hesaplarına sahip bağımsız şirketlerin, kendi cihazınızda şifrelenmiş arşivlerinizin kopyalarını sakladığı bir dizin.",
    lead2: (p: P) =>
      `${range(p)} şirket seçersiniz ve her biri tam bir kopya saklar. Tüm arşivleri ya da parayı elinde tutan merkezi bir şirket yoktur: her kopya ve her ödeme doğrudan seçtiğiniz şirkete gider. Aylık abonelik yok.`,
    status: (p: P) =>
      p.listState === "list"
        ? `Şu anda dizinde: ${p.countryCount} ülkede ${p.providerCount} onaylı şirket.`
        : p.listState === "empty"
          ? "Dizinde henüz onaylı şirket yok; şirketler onaylandıkça dizin dolacak."
          : null,
    statusLink: "Dizini görün",
    ctaDownload: "Uygulamayı indirin",
    ctaProviders: "Sağlayıcıları ve fiyatları görün",
    card: {
      title: "Nasıl ödersiniz",
      inLabel: "Girişte",
      inNote: "geçici alan + arşivleme, tek seferlik",
      storeLabel: "Bantta beklerken",
      storeNote: "aylık veya yıllık ücret yok",
      outLabel: "Çıkışta",
      outNote: "geri yükleme, yalnızca ihtiyacınız olduğunda",
      perTb: `/${NB}TB`,
      perMonth: "/ ay",
      from: "en düşük",
      fromArchive: "arşivleme",
      fromRestore: "geri yükleme",
      foot: (p: P) =>
        p.from
          ? `Fiyatları her şirket kendisi belirler; gösterilenler güncel dizindeki en düşük fiyatlardır. Buna yükleme süresince geçici alan ücreti eklenir: en düşük ${p.from.staging}${NB}/${NB}TB${NB}/${NB}gün.`
          : p.listState === "empty"
            ? "Her şirket kendi fiyatlarını belirler; dizinde henüz hiçbir şirket listelenmiyor."
            : "Her şirket kendi fiyatlarını belirler. Fiyatlarıyla birlikte güncel dizin uygulamada gösterilir.",
      noFee: "Proje hiçbir ücret almaz.",
    },
  },

  roles: {
    title: "Kim ne yapar",
    intro: "ZeroBunker’de üç taraf vardır. Hiçbiri herkesin arşivlerini ve parasını tek başına elinde tutmaz.",
    cards: (p: P) => [
      {
        title: "ZeroBunker projesi",
        sub: "yazılım ve dizin",
        does: [
          p.license
            ? `Açık kaynaklı yazılımı ${p.license} lisansıyla yayınlar: sunucu ve masaüstü uygulaması.`
            : "Açık kaynaklı yazılımı yayınlar: sunucu ve masaüstü uygulaması.",
          "Şirketlerin herkese açık dizinini yönetir ve her şirketi dizinde görünmeden önce onaylar.",
          "Aylık doğrulama kuralını uygular ve olaylar dahil her şirketin geçmişini yayınlar.",
          "Hesabınızı ve kasalarınızın kayıtlarını, içeriklerini okuyamadan barındırır.",
        ],
        not: "Bant saklamaz, ödeme almaz ve ücret kesmez.",
      },
      {
        title: "Katılımcı şirketler",
        sub: "depolama sağlayıcıları",
        does: [
          "Her biri kendi LTO ekipmanına, ülkesine, depolamasına, fiyatlarına ve ödeme hesaplarına (Stripe üzerinden kart ve/veya Bitcoin) sahip bağımsız firmalar.",
          "Her biri, kendisini seçen kasaların tam bir kopyasını saklar: şifrelenmiş verileri alır, banda yazar ve çevrimdışı tutar.",
          "Ödemeleri doğrudan alır ve geri yüklemeleri yapar.",
          "Her ay tüm bantların erişilebilir olduğunu onaylar; aksi takdirde dizinden çıkar.",
        ],
        not: "Verileri okuyamaz ve platform üzerinden ne adınızı ne de kasanın adını alır.",
      },
      {
        title: "Siz, müşteri",
        sub: "anahtar sizde kalır",
        does: [
          "Verileri kendi bilgisayarınızda, uygulamada şifrelersiniz.",
          `Tercihen farklı ülkelerde olan ${range(p)} şirket seçersiniz.`,
          "Her şirkete doğrudan, oluşturma sırasında bir kez ödeme yaparsınız; geri yükleme ücretini ise yalnızca geri yükleme yaptığınız şirkete ödersiniz.",
          "Kasanın parola cümlesini ve arşiv kodunu siz saklarsınız.",
        ],
        not: "Parola cümleniz ve kodunuz olmadan hiç kimse verileri açamaz.",
      },
    ],
    join: "LTO ekipmanı olan bir şirketiniz mi var? Sağlayıcı olun",
  },

  benefitsTitle: "Neden dağıtık bir proje",
  facts: (p: P) => [
    {
      title: "Arada tek bir şirket yok",
      text: `${range(p)} şirket seçin; her biri kendi ülkesinde, kendi kartuşlarında tam bir kopya saklar. Biri devre dışı kalırsa diğerlerindeki kopyalar etkilenmez.`,
    },
    { title: "Cihazınızda şifrelenir", text: "Uygulama, dosyalarınızı bilgisayarınızdan çıkmadan önce age ile şifreler. Ne şirketler ne de proje onları okuyabilir." },
    { title: "LTO bant, çevrimdışı", text: "Her kopya, her türlü ağdan bağlantısı kesik tutulan LTO kartuşlarına yazılır." },
    { title: "Tekrarlayan maliyet yok, ücret yok", text: "Oluşturma sırasında bir kez, doğrudan her şirkete ödersiniz. Aylık ücret yok; proje ödemeden hiçbir pay almaz." },
    { title: "Herkese açık geçmiş", text: "Her şirketin herkese açık bir geçmişi vardır: ne zamandan beri arşivlediği, ne kadar veri mühürlediği, aylık doğrulamalar ve raporlu olaylar." },
    {
      title: "Açık kaynak",
      text: p.license
        ? `Sunucu ve masaüstü uygulaması açık kaynaklıdır (${p.license}). Her birinin tam olarak ne yaptığını kontrol edebilirsiniz.`
        : "Sunucu ve masaüstü uygulaması açık kaynaklıdır. Her birinin tam olarak ne yaptığını kontrol edebilirsiniz.",
    },
  ],

  how: {
    title: "Nasıl çalışır",
    intro: "Her şey, müşteriler ve sağlayıcılar için aynı olan masaüstü uygulamasında gerçekleşir.",
    steps: (p: P) => [
      {
        title: "Alanı ve anahtarı seçin",
        text: "Ne kadar geçici alana ihtiyacınız olduğunu ve yükleme için kaç gün istediğinizi seçin, ardından kasanın anahtarını belirleyin: bir parola cümlesi ya da size ait bir age anahtarı. Parola cümlesi bilgisayarınızdan asla çıkmaz.",
      },
      {
        title: "Şirketleri seçin",
        text: `Herkese açık dizinden ${range(p)} sağlayıcı seçin — bağımsız şirketler: her birinin ülkesini, fiyatlarını, ödeme yöntemlerini ve geçmişini görürsünüz. Her biri tam bir kopya saklayacaktır.`,
      },
      {
        title: "Her sağlayıcıya ödeme yapın",
        text: "Seçilen her sağlayıcıya, doğrudan kendi hesabına, kartla veya Bitcoin ile bir ödeme: seçilen boyuta göre hesaplanan geçici alan ve arşivleme. Tüm ödemeler yapıldığında kasa açılır.",
      },
      {
        title: "Uygulama şifreler ve yükler",
        text: "Her dosya bilgisayarınızda bir kez şifrelenir ve aynı şifreli içerik her sağlayıcının geçici alanına yüklenir.",
      },
      {
        title: "Mühürleyin ve kodu alın",
        text: "Mühürleme ücretsizdir. ZB-XXXX-XXXX-XXXX-XXXX biçiminde bir arşiv kodu alırsınız ve her sağlayıcı kendi kopyasını çevrimdışı saklanan LTO banda yazar.",
      },
      {
        title: "İhtiyacınız olduğunda geri yükleyin",
        text: "Kodu girin, geri yükleme yapacağınız sağlayıcıyı seçin ve o sağlayıcının geri yükleme ücretini ödeyin. Verileri uygulamada indirirsiniz; uygulama bunların şifresini bilgisayarınızda çözer.",
      },
    ],
  },

  zk: {
    title: "Anahtar yalnızca sizde",
    intro:
      "Zero knowledge (sıfır bilgi), arşivinizin başka hiç kimse tarafından okunamayacak şekilde saklanması demektir. Şifreleme bilgisayarınızda yapılır; anahtar ve arşiv kodu sizde kalır.",
    cols: [
      {
        title: "Platformun gördükleri",
        items: ["E-posta adresiniz ve hesap adınız", "Kasanın adı, boyutu ve durumu", "Seçtiğiniz sağlayıcılar ve ödemeler (tutarlar, durum)"],
      },
      {
        title: "Bir sağlayıcının gördükleri",
        items: [
          "Kasanın ve kendi kopyasının tanımlayıcıları",
          "Şifrelenmiş verilerin boyutları ve sağlama toplamları",
          "Kendi kopyası için yapılan ödemeler — adınız, e-postanız veya kasanın adı değil",
        ],
      },
      {
        title: "Sizden başka kimsenin görmedikleri",
        items: ["Dosyalarınızın içeriği", "Dosya adları ve klasör yapısı", "Kasanızın parola cümlesi veya gizli age anahtarınız", "Kaydettiğinizi onayladıktan sonra arşiv kodu"],
      },
    ],
    keyTitle: "Anahtar sizin sorumluluğunuzda",
    key:
      "Anahtar başka kimsede olmadığından kimse onu yeniden oluşturamaz: kasanın parola cümlesi (veya age anahtar dosyası) ve arşiv kodu olmadan veriler açılamaz. Bunları güvenli bir yerde ve birbirinden ayrı saklayın. Hesap parolanız ise her zaman sıfırlanabilir.",
  },

  market: {
    title: "Sağlayıcılar ve fiyatlar",
    intro:
      "Her sağlayıcı kendi fiyatlarını belirler. Oluşturma sırasında seçtiğiniz her sağlayıcıya bir kez ödersiniz: yükleme süresi boyunca geçici alan ve arşivleme, ikisi de seçilen boyuta göre. Geri yükleme için yalnızca geri yükleme yaptığınız sağlayıcıya ödersiniz. Arada hiçbir şey yok: depolama ücreti de platform ücreti de yok.",
    summary: (n: number, c: number) => `${c} ülkede ${n} onaylı sağlayıcı`,
    fromArchive: "Arşivleme",
    fromStaging: "Geçici alan",
    fromRestore: "Geri yükleme",
    from: "en düşük",
    perTb: `/${NB}TB`,
    perTbDay: `/${NB}TB${NB}/${NB}gün`,
    unavailableTitle: "Güncel sağlayıcı listesi uygulamada gösterilir",
    unavailable:
      "Herkese açık sağlayıcı listesi şu anda yüklenemedi. Her sağlayıcı kendi fiyatlarını belirler; uygulama, her sağlayıcının fiyatları, ülkesi, ödeme yöntemleri ve geçmişiyle güncel listeyi gösterir.",
    emptyTitle: "Henüz listelenen sağlayıcı yok",
    empty: "Şirketler onaylandıkça dizin dolacak. Fiyatları, ülkeleri ve geçmişleri doğrudan dizinden burada görünecek.",
    emptyCta: "LTO ekipmanı olan bir şirketiniz mi var? Sağlayıcı olun",
    live: {
      updated: (time: string) => `Güncellendi: ${time}`,
      stale: (time: string) => `Liste yenilenemedi; ${time} itibarıyla olan veriler gösteriliyor.`,
      label: "Dizinden canlı veriler",
    },
    sortLabel: "Sırala",
    sort: { price: "fiyat", name: "ad", country: "ülke" },
    cols: {
      provider: "Sağlayıcı",
      country: "Ülke",
      archive: "Arşivleme",
      staging: "Geçici alan",
      restore: "Geri yükleme",
      methods: "Ödeme",
      history: "Geçmiş",
    },
    method: { card: "Kart", bitcoin: "Bitcoin" },
    tier: { h24: "24 sa", d7: "7 gün", d30: "30 gün" },
    tierLong: { h24: "24 saat içinde", d7: "7 gün içinde", d30: "30 gün içinde" },
    since: (d: string) => `${d} tarihinden beri`,
    newProvider: "henüz kasa yok",
    sealed: (s: string) => `${s} mühürlendi`,
    verifications: (done: number, exp: number) => `aylık doğrulamalar: ${done}/${exp}`,
    incidents: (n: number) => (n === 0 ? "olay yok" : `${n} olay`),
    details: "Ayrıntılar",
    languages: "Diller",
    contact: "İletişim",
    downloadDays: (d: number) => `Geri yüklenen veriler ${d} gün boyunca indirilebilir.`,
    incidentsTitle: "Yayınlanan olaylar",
    copiesAffected: (n: number) => `${n} kopya etkilendi`,
    adminNote: "Platform notu",
    showAll: (n: number) => `Tüm sağlayıcıları göster (${n})`,
    showLess: "Daha az göster",
    rules: (p: P) => [
      "Seçilen her sağlayıcı tam bir kopya saklar; her birine kendi fiyatları üzerinden geçici alan ve arşivleme ücreti ödersiniz.",
      "Arşivleme, gerçekte yüklediğiniz miktara göre değil, seçtiğiniz alana göre ücretlendirilir. Kullanılmayan alan iade edilmez.",
      "Mühürleme ücretsizdir. Yükleme için daha fazla güne ihtiyacınız olursa, her sağlayıcıya birer ödeme yaparak geçici alanı uzatırsınız.",
      "Geri yükleme, mühürlediğiniz miktara göre ücretlendirilir ve geri yükleme yaptığınız sağlayıcıya ödenir.",
      p.min ? `Fiyatlar euro cinsindendir. Her ödemenin asgari tutarı: ${p.min}. 1 TB = 1000 GB.` : "Fiyatlar euro cinsindendir. 1 TB = 1000 GB.",
    ],
    sameAsApp: "Uygulamadaki fiyatların aynısı; uygulama, ödeme yapmadan önce her sağlayıcı için tam tutarı gösterir.",
  },

  calc: {
    title: "Hesaplayıcı",
    intro: (p: P) => `Boyutu, yükleme gün sayısını ve ${range(p)} sağlayıcı seçin.`,
    size: "Ne kadar alan?",
    sizeCustom: "Başka bir boyut, GB olarak",
    days: "Yükleme için kaç gün?",
    daysCustom: "Başka bir gün sayısı",
    daysUnit: (n: number) => `${n} gün`,
    providers: "Sağlayıcılar",
    providerN: (n: number) => `Sağlayıcı ${n}`,
    add: "Sağlayıcı ekle",
    remove: "Kaldır",
    dropped: (names: string) => `${names} artık dizinde yer almıyor ve hesaplamadan çıkarıldı.`,
    nowTitle: "Oluşturma sırasında her sağlayıcıya bir ödeme",
    stagingLine: (size: string, days: string) => `Geçici alan, ${size} × ${days}`,
    archiveLine: (size: string) => `Arşivleme, ${size}`,
    payTo: (name: string) => `Ödeme: ${name}`,
    total: "Oluşturma sırasında toplam",
    minApplied: (min: string) => `ödeme başına ${min} asgari tutar dahil`,
    storeTitle: "Bantta beklerken",
    storeLine: "Saklama, süre sınırı olmadan",
    laterTitle: "Daha sonra, yalnızca geri yüklerseniz — seçtiğiniz tek bir sağlayıcıdan",
    restoreLine: (name: string) => `Geri yükleme: ${name}`,
    laterNote: "Geri yüklemeler gerçekte mühürlediğiniz miktara göre ücretlendirilir. Burada alanın tamamını doldurduğunuzu varsayıyoruz.",
    gb: "GB",
  },

  transparency: {
    title: "Şeffaflık",
    paras: [
      "ZeroBunker “sonsuza dek” vaat etmez — bunu kimse dürüstçe vaat edemez. Proje şeffaf bir süreç ve zero knowledge şifreleme vaat eder; katılımcı şirketler de hizmet var olduğu sürece arşivinizin kurtarılabilmesi için makul olan her önlemi alır.",
      "Yeri doldurulamaz veriler için her zaman 3-2-1 kuralını öneriyoruz: en az iki farklı ortam türünde üç kopya, bunlardan biri başka bir konumda. Farklı ülkelerdeki sağlayıcılarda tutulan kopyalar yardımcı olur; ZeroBunker tek kopya değil, ek bir kopya olarak kalır.",
    ],
    doTitle: "Projenin somut olarak yaptıkları",
    do: [
      "Her sağlayıcıyı, depolaması ve ödeme yöntemi otomatik kontrollerden geçtikten sonra, listelenmeden önce onaylar.",
      "Her sağlayıcıdan tüm bantların erişilebilir olduğunu her ay onaylamasını ister; zamanında onaylamayan sağlayıcı, onaylayana kadar listeden çıkar.",
      "Her sağlayıcının geçmişini, veri kaybı olayları ve sağlayıcının düzenleyemediği ya da silemediği herkese açık raporlarıyla birlikte yayınlar.",
      "Kimsenin parasını tutmaz ve ücret almaz: her ödeme doğrudan sağlayıcıya gider.",
    ],
    termsLink: "Kullanım koşullarını okuyun",
  },

  become: {
    title: "Sağlayıcı olun",
    intro:
      "LTO ekipmanınız var ve başkaları için arşiv saklamak mı istiyorsunuz? ZeroBunker’de fiyatlarınızı kendiniz belirler, ödemeleri doğrudan kendi hesabınıza alır ve platforma hiçbir ücret ödemezsiniz.",
    needTitle: "Neye ihtiyacınız var",
    needs: [
      "LTO kartuşlarını yazıp okuyabilme imkânı ve onları çevrimdışı saklayacak bir yer.",
      "Geçici olarak yüklenen veriler için S3 uyumlu depolama — örneğin Hetzner Object Storage veya S3 uyumlu başka herhangi bir hizmet.",
      "En az bir ödeme yöntemi: bir Stripe hesabı (kartlar için) ve/veya bir Bitcoin cüzdanı (genişletilmiş açık anahtar veya adres).",
      "Tüm bantların erişilebilir olduğunu her ay onaylamaya ve kaybedilen her kopyayı açıkça bildirmeye hazır olmak.",
    ],
    howTitle: "Nasıl başvurulur",
    steps: [
      "Uygulamayı indirin ve bir sağlayıcı hesabı oluşturun.",
      "Herkese açık profilinizi doldurun: ad, ülke, diller, iletişim bilgileri ve fiyatlarınız.",
      "Depolamanızı ve ödeme yönteminizi bağlayın; uygulama bunları otomatik olarak kontrol eder.",
      "Başvurunuzu gönderin; platform başvurunuzu inceler ve sizi onaylar ya da neyin eksik olduğunu bildirir.",
    ],
    note: "Depolama erişim anahtarları, Stripe anahtarı ve Bitcoin anahtarı şifrelenmiş olarak saklanır ve platform yöneticileri dahil hiç kimseye gösterilmez.",
    cta: "Uygulamayı indirin",
  },

  openSource: {
    title: "Açık kaynak",
    text: "Sunucunun ve masaüstü uygulamasının kodu açıktır: verilerin nasıl şifrelendiğini, platforma ve sağlayıcılara neyin ulaştığını kendiniz kontrol edebilirsiniz.",
    server: "Sunucu kodu",
    desktop: "Masaüstü uygulamasının kodu",
    license: (l: string) => `Lisans: ${l}`,
  },

  downloads: {
    title: "Uygulamayı indirin",
    intro: "Müşteriler ve sağlayıcılar için tek bir masaüstü uygulaması: şifreleme, yükleme, mühürleme ve geri yükleme.",
    desktopTitle: "Masaüstü",
    storesTitle: "Uygulama mağazaları",
    platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
    platformNotes: { macos: "Apple Silicon ve Intel", windows: "", linux: "" },
    stores: { macAppStore: "Mac App Store", microsoftStore: "Microsoft Store", googlePlay: "Google Play", appStore: "App Store" },
    download: "İndir",
    open: "Aç",
    soon: "Çok yakında",
    note: "Kurulum dosyaları, uygulamanın deposundaki GitHub Releases sayfasında yayınlanır. Şu anda kod imzalı değillerdir; bu nedenle kurulum sırasında işletim sisteminiz bir uyarı gösterecektir.",
  },

  faq: {
    title: "Sorular",
    termsLink: "kullanım koşulları",
    items: (p: P) => [
      {
        q: "Param kimde duruyor?",
        a: "Ödeme yaptığınız sağlayıcıdan başka kimsede. Her ödeme doğrudan sağlayıcıya gider: kartla, sağlayıcının kendi Stripe hesabı üzerinden ya da Bitcoin ile, sağlayıcının kendi cüzdanına. Platform para almaz, tutmaz veya aktarmaz ve ücret kesmez. Gerekli durumlarda iadeleri sağlayıcı yapar.",
      },
      {
        q: "Sağlayıcılar verilerimi okuyabilir mi?",
        a: "Hayır. Yalnızca bilgisayarınızda şifrelenmiş verileri alırlar. Platform üzerinden bir sağlayıcı, kasanın ve kendi kopyasının tanımlayıcılarını, şifrelenmiş verilerin boyutlarını ve sağlama toplamlarını görür — adınızı, e-postanızı veya kasanın adını görmez. Kartla öderseniz sağlayıcı, ödeme sırasında girdiğiniz bilgileri kendi Stripe hesabında görür.",
      },
      {
        q: "Bir sağlayıcı bir bandı kaybederse veya ortadan kaybolursa ne olur?",
        a: "Bir kopyayı kaybeden sağlayıcı bunu aylık doğrulamada bildirmek zorundadır: kopya kayıp olarak işaretlenir, size bir e-posta gelir ve olay sağlayıcının herkese açık geçmişinde görünür. Zamanında onay vermeyen sağlayıcı listeden çıkar ve yeni kasa almaz. Seçtiğiniz diğer sağlayıcılardaki kopyalar etkilenmez — bu yüzden farklı ülkelerde iki ya da üç sağlayıcı seçmeye değer.",
      },
      {
        q: "Sağlayıcılar nasıl denetleniyor?",
        a: "Onaydan önce uygulama, sağlayıcının depolamasının çalıştığını ve ödeme yönteminin geçerli olduğunu otomatik olarak kontrol eder; ardından bir platform yöneticisi başvuruyu onaylar veya reddeder. Onaylandıktan sonra sağlayıcı, tüm bantların erişilebilir olduğunu her ay onaylamak zorundadır; bu onay sağlayıcının kendi beyanıdır — platform bantları fiziksel olarak denetlemez. Geçmiş — yapılan doğrulamalar ve olaylar — herkese açıktır ve sağlayıcı tarafından silinemez.",
        terms: true,
      },
      {
        q: "Bitcoin ile ödeme nasıl çalışır?",
        a: [
          p.bitcoinEnabled === false ? "Bitcoin ile ödeme şu anda platformda etkin değil; kart kabul eden sağlayıcılara kartla ödeme yapabilirsiniz." : null,
          p.quoteMinutes
            ? `Sağlayıcı Bitcoin kabul ediyorsa uygulama, sağlayıcının adreslerinden birini ve ${p.quoteMinutes} dakika boyunca geçerli olan tam tutarı gösterir.`
            : "Sağlayıcı Bitcoin kabul ediyorsa uygulama, sağlayıcının adreslerinden birini ve sınırlı bir süre boyunca geçerli olan tam tutarı gösterir.",
          p.confirmations ? `Ödeme, ${p.confirmations} ağ onayından sonra onaylanmış sayılır.` : null,
          "Daha düşük bir tutar veya süre dolduktan sonra gelen bir ödeme otomatik olarak onaylanmaz: sağlayıcı bunu inceler. Bitcoin işlemleri doğası gereği herkese açıktır.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      {
        q: "Neden LTO bant?",
        a: "Manyetik bant arşivleme için tasarlanmıştır: kartuşlar her türlü ağdan bağlantısı kesik olarak rafta durur ve bir kez yazılıp nadiren okunan veriler için uygundur. Bu yüzden onun için aylık ödeme yapmazsınız.",
      },
      {
        q: "Mühürledikten sonra dosya ekleyebilir miyim?",
        a: "Hayır. Mühürlenmiş bir kasa asla değişmez. Yeni veriler için yeni bir kasa oluşturursunuz.",
      },
      {
        q: "Yüklemeyi zamanında bitiremezsem ne olur?",
        a: "Her sağlayıcıya birer ödeme yaparak geçici alanı uygulamadan uzatabilirsiniz. Süresi dolarsa, uygulama size alanı en geç ne zamana kadar uzatabileceğinizi gösterir; bundan sonra mühürlenmemiş veriler silinir.",
      },
      {
        q: "Geri yükleme ne kadar sürer?",
        a: "Her sağlayıcı farklı fiyatlarla bir veya daha fazla hedef süre (örneğin 24 saat, 7 veya 30 gün) sunar. Uygulama, ödeme yapmadan önce hedef süreyi ve fiyatı gösterir; hazırlanan veriler, sağlayıcının belirlediği gün sayısı boyunca indirilebilir.",
      },
      {
        q: "Kasanın parola cümlesini kaybedersem verilerimi kurtarabilir misiniz?",
        a: "Hayır. Ne platformda ne de sağlayıcılarda kasanın parola cümlesi veya anahtarınız bulunur ve bunlar olmadan verilerin şifresi çözülemez. Arşiv kodunu kaybetmeniz durumunda da aynısı geçerlidir.",
      },
      {
        q: "Bir kasayı başka birine verebilir miyim?",
        a: "Evet. Mühürlenmiş bir kasa, uygulamadan başka bir ZeroBunker hesabına aktarılabilir; anahtarı ve kodu kendiniz teslim edersiniz.",
      },
    ],
  },

  footer: {
    tagline: "Zero Knowledge Cold Storage",
    contact: "İletişim",
    legal: "Yasal",
    terms: "Kullanım koşulları",
    privacy: "Gizlilik politikası",
    operator: "Platform işletmecisi",
    legalNote: "Yasal metinler (kullanım koşulları, gizlilik politikası) Rumence ve İngilizce olarak mevcuttur.",
    openSource: "Kaynak kodu",
    repoServer: "Sunucu",
    repoDesktop: "Masaüstü uygulaması",
    repoWebsite: "Bu web sitesi",
    license: (l: string) => `${l} lisansı`,
  },

  termsPage: {
    title: "Kullanım koşulları — ZeroBunker",
    description: "ZeroBunker kullanım koşulları: platform, bağımsız sağlayıcılar ve müşteriler, ödemeler, arşivleme ve geri yükleme.",
    back: "Ana sayfaya dön",
  },

  privacyPage: {
    title: "Gizlilik politikası — ZeroBunker",
    description:
      "ZeroBunker ve seçtiğiniz sağlayıcıların hangi verileri, neden ve ne kadar süreyle işlediği — ve kimsenin göremediği şey: dosyalarınız kendi cihazınızda şifrelenir.",
  },

  legalLinks: { terms: "Kullanım koşulları", privacy: "Gizlilik politikası" },
};

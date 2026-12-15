/*
 * Terms and Conditions — DRAFT pending legal review (see `terms.draftNotice` in src/config/site.ts).
 * Plain-language text for the three-party model of server/docs/ARCHITECTURE.md: the platform
 * operator, independent storage providers and customers. Every rule stated here is one the
 * software enforces; facts not known yet come from src/config/site.ts and print as
 * "[de completat: …]" / "[to be completed: …]". Do not add guarantees here.
 */
import type { LegalLang as Lang, P } from "./content";
import { site } from "./config/site";

/** A paragraph or a bullet list. Text may contain {{terms}} / {{privacy}}, rendered as links. */
export type Block = string | { list: string[] };
export interface LegalSection {
  id: string;
  title: string;
  body: Block[];
}
export interface LegalDoc {
  heading: string;
  draftTitle: string;
  draftText: string;
  effective: string;
  sections: LegalSection[];
}

const todo = (lang: Lang, what: string) => (lang === "en" ? `[to be completed: ${what}]` : `[de completat: ${what}]`);

/** Where the source code lives, from src/config/site.ts (repositories and licence). */
function sourceSentence(lang: Lang): string {
  const o = site.openSource;
  const ro = lang === "ro";
  const parts = [
    o.serverRepoUrl ? `${o.serverRepoUrl} (${ro ? "serverul" : "server"})` : null,
    o.desktopRepoUrl ? `${o.desktopRepoUrl} (${ro ? "aplicația desktop" : "desktop app"})` : null,
  ].filter(Boolean);
  const where = parts.length ? parts.join(ro ? " și " : " and ") : todo(lang, ro ? "adresa depozitelor de cod" : "repository addresses");
  const lic = o.license ?? todo(lang, ro ? "licența" : "licence");
  return ro
    ? `Software-ul platformei este open source, sub licența ${lic}; codul sursă este public: ${where}.`
    : `The platform’s software is open source, under the ${lic} licence; the source code is public: ${where}.`;
}

function facts(lang: Lang) {
  const c = site.company;
  const t = site.terms;
  const ro = lang === "ro";
  return {
    operator: c.legalName ?? todo(lang, ro ? "denumirea operatorului platformei" : "platform operator’s legal name"),
    address: c.address ?? todo(lang, ro ? "sediul" : "registered address"),
    registration: c.registration ?? todo(lang, ro ? "CUI / nr. Reg. Com." : "registration numbers"),
    email: c.email ?? todo(lang, ro ? "adresa de e-mail de contact" : "contact e-mail"),
    effective: t.effectiveDate ?? todo(lang, ro ? "data intrării în vigoare" : "effective date"),
    notice: t.discontinuationNotice?.[lang] ?? todo(lang, ro ? "perioada de preaviz" : "notice period"),
    law: t.governingLaw?.[lang] ?? todo(lang, ro ? "legea aplicabilă" : "governing law"),
    courts: t.jurisdiction?.[lang] ?? todo(lang, ro ? "instanțele competente" : "competent courts"),
    source: sourceSentence(lang),
  };
}

function ro(p: P): LegalDoc {
  const f = facts("ro");
  return {
    heading: "Termeni și condiții",
    draftTitle: "Versiune de lucru",
    draftText: "Acest text este o versiune de lucru și urmează să fie verificat de un jurist. Poate fi modificat înainte de publicarea finală.",
    effective: `În vigoare de la: ${f.effective}`,
    sections: [
      {
        id: "despre",
        title: "1. Despre acești termeni",
        body: [
          `ZeroBunker este o platformă operată de ${f.operator} („platforma”, „noi”). Pe ea, furnizori independenți de stocare („furnizorii”) oferă arhivare pe bandă LTO clienților („tu”). Acești termeni se aplică tuturor celor care folosesc platforma: clienților și furnizorilor. Folosind aplicația sau creând un cont, ești de acord cu ei.`,
          "Contractul de stocare pentru fiecare copie a unui seif și plata aferentă se încheie între tine și furnizorul pe care îl alegi. Platforma nu este parte la acest contract.",
        ],
      },
      {
        id: "roluri",
        title: "2. Cine ce face",
        body: [
          "Platforma:",
          {
            list: [
              "pune la dispoziție software-ul (serverul și aplicația desktop) și lista publică de furnizori;",
              "aprobă, respinge sau suspendă furnizorii și îi scoate automat din listă dacă nu confirmă lunar casetele;",
              "publică istoricul fiecărui furnizor, inclusiv incidentele de pierdere a datelor;",
              "păstrează contul tău, evidența seifurilor și a plăților și cuprinsul criptat al seifurilor.",
            ],
          },
          "Platforma nu primește, nu ține și nu mută banii tăi, nu ia comision, nu deține casete și nu scrie sau citește date pe bandă. Nu poate recupera singură o arhivă și nu face rambursări.",
          f.source,
          "Fiecare furnizor ales păstrează o copie completă a seifului: pune la dispoziție spațiul temporar, primește plățile, scrie copia pe bandă LTO, o păstrează, face recuperările și, dacă e cazul, rambursările.",
        ],
      },
      {
        id: "cont",
        title: "3. Contul tău",
        body: [
          "Ai nevoie de un cont cu o adresă de e-mail confirmată pentru a crea un seif. Aceeași aplicație și același cont servesc clienților și furnizorilor. Ești responsabil pentru păstrarea în siguranță a parolei contului și pentru ce se face din contul tău.",
          "Parola contului se poate reseta prin e-mail. Parola seifului, cheia age și codul de arhivare nu pot fi resetate (vezi secțiunea 4).",
          "Datele tale personale sunt prelucrate așa cum descrie {{privacy}}.",
        ],
      },
      {
        id: "zero-knowledge",
        title: "4. Zero knowledge și responsabilitatea ta pentru chei",
        body: [
          "Datele sunt criptate pe dispozitivul tău înainte de a fi încărcate. Nici platforma, nici furnizorii nu au parola seifului, cheia ta secretă age sau, după ce confirmi că l-ai salvat, codul de arhivare. De aceea nu pot citi datele și nici nu pot reface aceste chei.",
          "Ești singurul responsabil pentru păstrarea parolei seifului (sau a fișierului cheii age) și a codului de arhivare. Fără ele, datele nu pot fi recuperate de nimeni. Pierderea lor nu dă dreptul la rambursare sau despăgubire.",
        ],
      },
      {
        id: "furnizori",
        title: "5. Alegerea furnizorilor",
        body: [
          `Pentru fiecare seif alegi între 1 și ${p.maxProviders} furnizori aprobați din listă. Fiecare păstrează o copie completă, în țara lui. Pot fi aleși doar furnizori aprobați în acel moment.`,
          "Profilul public al unui furnizor (nume, țară, limbi, descriere, contact, prețuri) este completat de furnizor; istoricul (primul seif, volumul sigilat, verificările lunare, incidentele) este calculat de platformă. Platforma nu garantează exactitatea informațiilor date de furnizori.",
        ],
      },
      {
        id: "plata",
        title: "6. Prețuri și plată",
        body: [
          {
            list: [
              "Fiecare furnizor își stabilește prețurile. Pentru fiecare copie se aplică prețurile furnizorului din momentul creării seifului; modificările ulterioare de preț nu o afectează.",
              "La crearea seifului se face câte o plată fiecărui furnizor ales: spațiul temporar pentru perioada aleasă și arhivarea, ambele calculate pe mărimea aleasă. Seiful se deschide când toate plățile sunt confirmate.",
              "Poți renunța la un furnizor neplătit înainte ca seiful să se deschidă. Un seif care nu este plătit integral în 24 de ore de la creare este abandonat și șters.",
              "Prelungirea spațiului temporar se plătește câte unui furnizor pentru fiecare copie deschisă. Recuperarea se plătește furnizorului de la care recuperezi și se calculează pe volumul sigilat.",
              `Prețurile sunt în euro, cu un minim de ${p.min} pe plată. Spațiul închiriat și nefolosit nu se rambursează. Sigilarea este gratuită și nu există taxă recurentă de stocare.`,
              "Plățile merg direct la furnizor: cu cardul, prin contul Stripe al furnizorului, sau în Bitcoin, în portofelul furnizorului. Platforma nu ia comision. Facturile, rambursările și orice dispută privind o plată sunt între tine și furnizor.",
              "Sumele plătite pentru un seif abandonat sau șters, sau pentru o copie care nu mai poate fi folosită, nu sunt rambursate automat; rambursarea, dacă e cazul, o face furnizorul.",
            ],
          },
        ],
      },
      {
        id: "bitcoin",
        title: "7. Plata în Bitcoin",
        body: [
          `Dacă furnizorul acceptă Bitcoin, primești o cotație: o adresă a furnizorului și o sumă în satoshi (rotunjită în sus), valabilă ${p.quoteMinutes} de minute. Plata este confirmată automat după ${p.confirmations} confirmări în rețea, dacă suma corectă sosește înainte de expirarea cotației, la adresa cotației curente.`,
          "O sumă mai mică, o plată sosită după expirare sau o plată către o cotație înlocuită nu se confirmă automat: furnizorul o analizează manual și o acceptă sau o respinge. Nu există rambursări automate în Bitcoin; o sumă plătită în plus sau de două ori o returnează furnizorul. Tranzacțiile Bitcoin sunt publice și ireversibile.",
        ],
      },
      {
        id: "spatiu-temporar",
        title: "8. Spațiul temporar",
        body: [
          "Spațiul temporar al fiecărui furnizor ales este disponibil pentru perioada plătită și poate fi prelungit. Dacă perioada expiră fără ca seiful să fie sigilat, mai ai 48 de ore pentru prelungire; după aceea datele nesigilate se șterg definitiv din spațiul fiecărui furnizor.",
          "Poți șterge oricând un seif nesigilat; datele lui se șterg, iar sumele plătite nu se rambursează automat.",
        ],
      },
      {
        id: "sigilare",
        title: "9. Sigilarea",
        body: [
          "Sigilarea este gratuită și ireversibilă: un seif sigilat nu mai poate fi modificat. La sigilare primești codul de arhivare, pe care îl poți vedea până confirmi că l-ai salvat; apoi codul este șters din sistemele platformei. Fiecare furnizor primește sarcina de a-și scrie copia pe bandă.",
        ],
      },
      {
        id: "stocare",
        title: "10. Stocarea pe bandă",
        body: [
          "Fiecare furnizor scrie copia criptată pe una sau mai multe casete LTO proprii, înregistrează casetele în aplicație și confirmă verificarea, după care datele copiei sunt șterse din spațiul lui temporar. Cuprinsul criptat al seifului rămâne disponibil, ca să-l poți vedea fără o recuperare. Seiful devine „arhivat” când toate copiile valide sunt scrise pe bandă.",
        ],
      },
      {
        id: "verificare",
        title: "11. Verificarea lunară și incidentele",
        body: [
          "Fiecare furnizor trebuie să confirme lunar, în aplicație, că toate casetele sunt disponibile sau să declare copiile pierdute. Confirmarea este declarația furnizorului; platforma nu inspectează fizic casetele. Un furnizor care nu confirmă la timp este scos automat din listă și nu mai primește seifuri noi până confirmă.",
          "O copie declarată pierdută este marcată ca atare, recuperările active de la ea eșuează, primești un e-mail, iar incidentul este publicat în istoricul furnizorului, cu un raport public. Furnizorul nu poate modifica sau șterge incidentele; platforma le poate adăuga o notă.",
        ],
      },
      {
        id: "recuperare",
        title: "12. Recuperarea",
        body: [
          "Pentru o recuperare ai nevoie de contul tău și de codul de arhivare; alegi copia (furnizorul) și termenul dintre cele oferite de acel furnizor și plătești furnizorului. Termenul afișat înainte de plată este o țintă, nu un angajament.",
          "Datele pregătite se pot descărca din spațiul furnizorului un număr de zile stabilit de el și afișat în aplicație; apoi se șterg. Arhiva de pe bandă rămâne. Decriptarea se face în aplicație, cu cheia ta. Dacă o recuperare eșuează, rambursarea este treaba furnizorului.",
        ],
      },
      {
        id: "furnizor-indisponibil",
        title: "13. Furnizor suspendat, scos din listă sau dispărut",
        body: [
          {
            list: [
              "Un furnizor scos din listă (verificare întârziată) nu primește seifuri noi; copiile existente, sarcinile și recuperările continuă.",
              "Un furnizor suspendat de platformă nu poate primi plăți, deci nu poți plăti o recuperare de la el până nu este reactivat; poți recupera de la o altă copie a seifului.",
              "Platforma nu deține casetele și nu poate obliga un furnizor să recupereze date. Dacă un furnizor încetează activitatea sau nu mai răspunde, copia de la el poate deveni irecuperabilă; copiile de la ceilalți furnizori aleși nu sunt afectate.",
            ],
          },
        ],
      },
      {
        id: "best-effort",
        title: "14. Serviciu oferit „best effort”",
        body: [
          "Platforma și furnizorii oferă serviciul pe principiul „best effort”. Furnizorii iau toate măsurile rezonabile pentru ca datele arhivate să rămână intacte și recuperabile, iar platforma aplică regulile descrise aici, dar nici platforma, nici furnizorii nu garantează durabilitatea datelor, disponibilitatea serviciului, timpul de recuperare sau faptul că datele arhivate vor putea fi recuperate.",
          "Suporturile, echipamentele și furnizorii pot eșua. Îți recomandăm să păstrezi și alte copii ale datelor importante, după regula 3-2-1: trei copii, pe cel puțin două tipuri de suport, dintre care una în altă locație. Alegerea mai multor furnizori ajută, dar ZeroBunker trebuie folosit ca o copie suplimentară, nu ca singura.",
        ],
      },
      {
        id: "raspundere",
        title: "15. Limitarea răspunderii",
        body: [
          "Platforma nu este parte la contractul de stocare dintre tine și furnizor și nu răspunde pentru faptele furnizorilor, pentru pierderea sau indisponibilitatea copiilor ținute de ei ori pentru plățile făcute lor. În măsura permisă de lege, răspunderea unui furnizor față de tine pentru o copie este limitată la sumele plătite acelui furnizor pentru copia respectivă.",
          "Nici platforma, nici furnizorii nu răspund pentru daune indirecte, pierderi de profit sau pierderi cauzate de pierderea parolei seifului, a cheii age ori a codului de arhivare. Nimic din acești termeni nu limitează răspunderea care, potrivit legii, nu poate fi limitată și nici drepturile pe care le ai ca consumator.",
        ],
      },
      {
        id: "stergere-cont",
        title: "16. Ștergerea contului",
        body: [
          "Îți poți șterge contul din aplicație, cu parola. Aplicația îți arată înainte ce se va întâmpla. La ștergere: contul este anonimizat; numele seifurilor, cheile publice, cheile criptate și codurile de arhivare sunt șterse, așa că datele deja scrise pe bandă devin definitiv irecuperabile; copiile de pe casete sunt marcate pentru furnizori ca orfane; datele din spațiul temporar al fiecărui furnizor și descărcările pregătite sunt șterse; plățile în așteptare expiră, sarcinile neterminate și transferurile în așteptare sunt anulate. Evidențele plăților se păstrează. Nu se fac rambursări.",
          "Un cont care deține un furnizor ce găzduiește încă copii nu poate fi șters până când platforma nu încheie activitatea acelui furnizor.",
        ],
      },
      {
        id: "pentru-furnizori",
        title: "17. Reguli pentru furnizori",
        body: [
          "Dacă folosești platforma ca furnizor, accepți în plus următoarele, pe care aplicația le aplică:",
          {
            list: [
              "Profilul public, prețurile, spațiul de stocare (care trebuie să treacă verificarea automată) și cel puțin o metodă de plată (cheie Stripe restricționată verificată sau Bitcoin) sunt obligatorii pentru a cere aprobarea. Platforma poate aproba, respinge (cu motivare) sau suspenda un furnizor.",
              "Schimbarea numelui sau a țării unui furnizor aprobat îl trimite din nou la aprobare. Modificările de preț se aplică doar seifurilor noi.",
              "Confirmi lunar că toate casetele sunt disponibile și declari deschis orice copie pierdută, cu un rezumat și un raport public; altfel ești scos din listă. Incidentele nu pot fi modificate sau șterse de tine.",
              "Scrii pe bandă copiile pe care le găzduiești, înregistrezi casetele și confirmi verificarea; pregătești recuperările plătite și le marchezi ca gata sau eșuate.",
              "Primești plățile direct și ești responsabil pentru facturare, taxe, rambursări și pentru analiza plăților Bitcoin care nu se confirmă automat. Nu poți elimina ultima metodă de plată cât timp ești în listă.",
              "Cheile de acces la stocare, cheia Stripe și cheia sau adresa Bitcoin sunt păstrate criptat de platformă, folosite doar pentru operațiunile tale și nu sunt afișate nimănui, nici administratorilor platformei.",
              "Prin platformă nu primești identitatea clienților și nici numele seifurilor; nu încerci să le afli și nu încerci să decriptezi datele.",
            ],
          },
        ],
      },
      {
        id: "utilizare",
        title: "18. Utilizare acceptabilă",
        body: [
          "Poți arhiva doar date pe care ai dreptul să le stochezi. Nu ai voie să folosești serviciul pentru activități ilegale, să încerci să ocolești măsurile de securitate sau să suprasoliciți intenționat serviciul. Pentru că nimeni altcineva nu poate vedea conținutul datelor, răspunderea pentru conținut îți aparține. Platforma poate suspenda conturile care încalcă acești termeni.",
        ],
      },
      {
        id: "transfer",
        title: "19. Transferul seifurilor",
        body: [
          "Un seif sigilat poate fi transferat din aplicație către alt cont ZeroBunker cu adresă confirmată; invitația expiră după 14 zile. După acceptare, seiful aparține destinatarului. Cheia și codul de arhivare nu se transmit prin serviciu: dacă destinatarul are nevoie de ele, i le dai tu.",
        ],
      },
      {
        id: "incetare",
        title: "20. Dacă platforma se încheie",
        body: [
          `Dacă vom decide să încetăm operarea platformei, intenția noastră este să te anunțăm prin e-mail cu un preaviz rezonabil, de cel puțin ${f.notice}, ca să poți recupera seifurile de la furnizori în condițiile de recuperare în vigoare.`,
        ],
      },
      {
        id: "modificari",
        title: "21. Modificarea termenilor",
        body: [
          "Putem modifica acești termeni. Te anunțăm prin e-mail sau în aplicație înainte ca modificările importante să intre în vigoare. Dacă nu ești de acord, poți înceta să folosești serviciul; modificările nu schimbă prețurile deja plătite pentru un seif.",
        ],
      },
      {
        id: "lege",
        title: "22. Legea aplicabilă",
        body: [`Acești termeni sunt guvernați de ${f.law}. Litigiile se soluționează de ${f.courts}, fără a afecta drepturile tale de consumator.`],
      },
      {
        id: "contact",
        title: "23. Contact",
        body: [
          `Platforma: ${f.operator}, ${f.address}, ${f.registration}, ${f.email}.`,
          "Pentru o copie, o plată sau o recuperare, contactează furnizorul, la datele de contact din profilul lui public.",
        ],
      },
    ],
  };
}

function en(p: P): LegalDoc {
  const f = facts("en");
  return {
    heading: "Terms and conditions",
    draftTitle: "Working draft",
    draftText: "This text is a working draft pending legal review. It may change before final publication.",
    effective: `Effective from: ${f.effective}`,
    sections: [
      {
        id: "about",
        title: "1. About these terms",
        body: [
          `ZeroBunker is a platform operated by ${f.operator} (“the platform”, “we”). On it, independent storage providers (“providers”) offer LTO tape archiving to customers (“you”). These terms apply to everyone who uses the platform, customers and providers. By using the app or creating an account, you agree to them.`,
          "The storage contract for each copy of a vault, and the payment for it, is between you and the provider you choose. The platform is not a party to that contract.",
        ],
      },
      {
        id: "roles",
        title: "2. Who does what",
        body: [
          "The platform:",
          {
            list: [
              "provides the software (the server and the desktop app) and the public provider list;",
              "approves, rejects or suspends providers, and automatically delists those that do not confirm their tapes monthly;",
              "publishes every provider’s history, including data-loss incidents;",
              "keeps your account, the records of vaults and payments, and the vaults’ encrypted indexes.",
            ],
          },
          "The platform does not receive, hold or move your money, takes no fee, holds no tapes and does not write or read data on tape. It cannot restore an archive on its own and does not make refunds.",
          f.source,
          "Each chosen provider keeps a full copy of the vault: it provides the temporary space, receives payments, writes the copy to LTO tape, keeps it, performs restores and, where due, refunds.",
        ],
      },
      {
        id: "account",
        title: "3. Your account",
        body: [
          "You need an account with a confirmed e-mail address to create a vault. The same app and account serve customers and providers. You are responsible for keeping your account password safe and for what is done from your account.",
          "Your account password can be reset by e-mail. The vault passphrase, age key and archive code cannot be reset (see section 4).",
          "Your personal data is processed as described in our {{privacy}}.",
        ],
      },
      {
        id: "zero-knowledge",
        title: "4. Zero knowledge and your responsibility for keys",
        body: [
          "Data is encrypted on your device before it is uploaded. Neither the platform nor the providers have your vault passphrase, your secret age key or, once you confirm you saved it, the archive code. That is why they cannot read the data and cannot recreate these keys.",
          "You alone are responsible for keeping the vault passphrase (or the age key file) and the archive code. Without them, the data cannot be recovered by anyone. Losing them does not entitle you to a refund or compensation.",
        ],
      },
      {
        id: "providers",
        title: "5. Choosing providers",
        body: [
          `For each vault you choose 1 to ${p.maxProviders} approved providers from the list. Each keeps a full copy, in its own country. Only providers approved at that moment can be chosen.`,
          "A provider’s public profile (name, country, languages, description, contact, prices) is filled in by the provider; its history (first vault, volume sealed, monthly verifications, incidents) is computed by the platform. The platform does not guarantee the accuracy of information given by providers.",
        ],
      },
      {
        id: "payment",
        title: "6. Pricing and payment",
        body: [
          {
            list: [
              "Each provider sets its own prices. Each copy is charged at the provider’s prices at the moment the vault is created; later price changes do not affect it.",
              "When the vault is created, one payment is made to each chosen provider: temporary space for the chosen period and archiving, both calculated on the chosen size. The vault opens once all payments are confirmed.",
              "You can drop an unpaid provider before the vault opens. A vault not fully paid within 24 hours of creation is abandoned and deleted.",
              "Extending the temporary space is paid to each provider for each open copy. A restore is paid to the provider you restore from and is calculated on the sealed volume.",
              `Prices are in euro, with a minimum of ${p.min} per payment. Rented space you do not use is not refunded. Sealing is free and there is no recurring storage fee.`,
              "Payments go straight to the provider: by card, through the provider’s Stripe account, or in Bitcoin, to the provider’s wallet. The platform takes no fee. Invoices, refunds and any dispute about a payment are between you and the provider.",
              "Amounts paid for an abandoned or deleted vault, or for a copy that can no longer be used, are not refunded automatically; any refund is made by the provider.",
            ],
          },
        ],
      },
      {
        id: "bitcoin",
        title: "7. Paying in Bitcoin",
        body: [
          `If the provider accepts Bitcoin, you receive a quote: an address of the provider and an amount in satoshi (rounded up), valid for ${p.quoteMinutes} minutes. The payment is confirmed automatically after ${p.confirmations} network confirmations if the correct amount arrives before the quote expires, at the current quote’s address.`,
          "A smaller amount, a payment arriving after expiry or a payment to a superseded quote is not confirmed automatically: the provider reviews it manually and accepts or rejects it. There are no automatic Bitcoin refunds; an overpayment or a duplicate payment is returned by the provider. Bitcoin transactions are public and irreversible.",
        ],
      },
      {
        id: "temporary-space",
        title: "8. Temporary space",
        body: [
          "Each chosen provider’s temporary space is available for the paid period and can be extended. If the period expires without the vault being sealed, you have 48 more hours to extend it; after that the unsealed data is permanently deleted from every provider’s space.",
          "You can delete an unsealed vault at any time; its data is deleted and amounts paid are not refunded automatically.",
        ],
      },
      {
        id: "sealing",
        title: "9. Sealing",
        body: [
          "Sealing is free and irreversible: a sealed vault can no longer be changed. On sealing you receive the archive code, which you can view until you confirm you saved it; the code is then erased from the platform’s systems. Each provider is given the task of writing its copy to tape.",
        ],
      },
      {
        id: "storage",
        title: "10. Storage on tape",
        body: [
          "Each provider writes the encrypted copy to one or more of its own LTO cartridges, records the cartridges in the app and confirms verification, after which the copy’s data is deleted from its temporary space. The vault’s encrypted index stays available, so you can view it without a restore. The vault becomes “archived” once every valid copy is on tape.",
        ],
      },
      {
        id: "verification",
        title: "11. Monthly verification and incidents",
        body: [
          "Every provider must confirm monthly, in the app, that all tapes are available, or declare lost copies. The confirmation is the provider’s own declaration; the platform does not physically inspect tapes. A provider that does not confirm in time is automatically delisted and receives no new vaults until it confirms.",
          "A copy declared lost is marked as such, active restores from it fail, you receive an e-mail, and the incident is published in the provider’s history with a public report. The provider cannot edit or delete incidents; the platform can annotate them.",
        ],
      },
      {
        id: "restore",
        title: "12. Restore",
        body: [
          "A restore needs your account and the archive code; you choose the copy (provider) and one of the target times that provider offers, and you pay that provider. The time shown before payment is a target, not a commitment.",
          "Prepared data can be downloaded from the provider’s space for a number of days the provider sets, shown in the app; it is then deleted. The archive on tape remains. Decryption happens in the app, with your key. If a restore fails, any refund is the provider’s matter.",
        ],
      },
      {
        id: "provider-unavailable",
        title: "13. A provider suspended, delisted or gone",
        body: [
          {
            list: [
              "A delisted provider (late verification) receives no new vaults; existing copies, tasks and restores continue.",
              "A provider suspended by the platform cannot take payments, so you cannot pay for a restore from it until it is reinstated; you can restore from another copy of the vault.",
              "The platform holds no tapes and cannot compel a provider to restore data. If a provider stops trading or no longer responds, the copy it holds may become unrecoverable; copies with your other chosen providers are not affected.",
            ],
          },
        ],
      },
      {
        id: "best-effort",
        title: "14. A best-effort service",
        body: [
          "The platform and the providers offer the service on a best-effort basis. Providers take every reasonable measure to keep archived data intact and recoverable, and the platform applies the rules described here, but neither the platform nor the providers guarantee data durability, service availability, restore time, or that archived data can be recovered.",
          "Media, equipment and providers can fail. We recommend keeping other copies of important data, following the 3-2-1 rule: three copies, on at least two kinds of media, one of them in another location. Choosing several providers helps, but ZeroBunker should be used as an additional copy, not the only one.",
        ],
      },
      {
        id: "liability",
        title: "15. Limitation of liability",
        body: [
          "The platform is not a party to the storage contract between you and a provider and is not liable for providers’ acts, for the loss or unavailability of copies they hold, or for payments made to them. To the extent permitted by law, a provider’s liability to you for a copy is limited to the amounts paid to that provider for that copy.",
          "Neither the platform nor the providers are liable for indirect damage, loss of profit, or losses caused by losing the vault passphrase, the age key or the archive code. Nothing in these terms limits liability that cannot be limited by law, or your rights as a consumer.",
        ],
      },
      {
        id: "account-deletion",
        title: "16. Deleting your account",
        body: [
          "You can delete your account from the app, with your password. The app shows you beforehand what will happen. On deletion: the account is anonymised; vault names, public keys, encrypted keys and archive codes are erased, so data already written to tape becomes permanently unrecoverable; tape copies are marked as orphaned for the providers; data in each provider’s temporary space and prepared downloads are deleted; pending payments expire, and unfinished tasks and pending transfers are cancelled. Payment records are kept. No refunds are made.",
          "An account that owns a provider still hosting copies cannot be deleted until the platform has wound that provider down.",
        ],
      },
      {
        id: "provider-rules",
        title: "17. Rules for providers",
        body: [
          "If you use the platform as a provider, you also accept the following, which the app enforces:",
          {
            list: [
              "A public profile, prices, storage (which must pass the automatic check) and at least one payment method (a checked Stripe restricted key, or Bitcoin) are required to apply for approval. The platform may approve, reject (with a reason) or suspend a provider.",
              "Changing the name or country of an approved provider sends it back for approval. Price changes apply to new vaults only.",
              "You confirm monthly that all tapes are available and openly declare any lost copy, with a summary and a public report; otherwise you are delisted. You cannot edit or delete incidents.",
              "You write the copies you host to tape, record the cartridges and confirm verification; you prepare paid restores and mark them ready or failed.",
              "You receive payments directly and are responsible for invoicing, taxes, refunds and reviewing Bitcoin payments that are not confirmed automatically. You cannot remove your last payment method while listed.",
              "Storage access keys, the Stripe key and the Bitcoin key or address are stored encrypted by the platform, used only for your operations and shown to nobody, platform administrators included.",
              "Through the platform you do not receive customers’ identities or vault names; you do not try to find them out and do not try to decrypt the data.",
            ],
          },
        ],
      },
      {
        id: "acceptable-use",
        title: "18. Acceptable use",
        body: [
          "You may only archive data you have the right to store. You may not use the service for illegal activities, try to bypass its security measures or deliberately overload it. Since nobody else can see the content of your data, you are responsible for it. The platform may suspend accounts that breach these terms.",
        ],
      },
      {
        id: "transfers",
        title: "19. Vault transfers",
        body: [
          "A sealed vault can be transferred from the app to another ZeroBunker account with a confirmed address; the invitation expires after 14 days. Once accepted, the vault belongs to the recipient. The key and the archive code are not passed on by the service: if the recipient needs them, you give them yourself.",
        ],
      },
      {
        id: "discontinuation",
        title: "20. If the platform ends",
        body: [
          `If we decide to stop operating the platform, we intend to notify you by e-mail with reasonable notice, of at least ${f.notice}, so that you can restore your vaults from the providers under the restore conditions then in force.`,
        ],
      },
      {
        id: "changes",
        title: "21. Changes to these terms",
        body: [
          "We may change these terms. We will notify you by e-mail or in the app before significant changes take effect. If you do not agree, you can stop using the service; changes do not alter prices already paid for a vault.",
        ],
      },
      {
        id: "law",
        title: "22. Governing law",
        body: [`These terms are governed by ${f.law}. Disputes are settled by ${f.courts}, without affecting your rights as a consumer.`],
      },
      {
        id: "contact",
        title: "23. Contact",
        body: [
          `The platform: ${f.operator}, ${f.address}, ${f.registration}, ${f.email}.`,
          "For a copy, a payment or a restore, contact the provider, using the contact details in its public profile.",
        ],
      },
    ],
  };
}

export function termsDoc(lang: Lang, p: P): LegalDoc {
  return lang === "en" ? en(p) : ro(p);
}

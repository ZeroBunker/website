/*
 * Privacy Policy — DRAFT pending legal review (see `privacy.draftNotice` in src/config/site.ts).
 *
 * Every statement describes what the product actually does, checked against
 * server/docs/ARCHITECTURE.md and server/internal (baseline migration, auth, account deletion,
 * provider views, payments, Bitcoin, mailer, request logging, rate limiting, audit log),
 * server/deploy/.env.example, desktop/ (no analytics; keychain) and this website.
 * If the code changes, update this text. Facts the owner must decide come from the config and print
 * as "[de completat: …]" / "[to be completed: …]". Do not invent providers, places or periods.
 */
import type { LegalLang as Lang, P } from "./content";
import { site } from "./config/site";
import type { LegalDoc } from "./terms";

const todo = (lang: Lang, what: string) => (lang === "en" ? `[to be completed: ${what}]` : `[de completat: ${what}]`);

function facts(lang: Lang) {
  const c = site.company;
  const v = site.privacy;
  const ro = lang === "ro";
  const pick = (x: { ro: string; en: string } | null, roLabel: string, enLabel: string) => x?.[lang] ?? todo(lang, ro ? roLabel : enLabel);
  return {
    operator: c.legalName ?? todo(lang, ro ? "denumirea operatorului platformei" : "platform operator’s legal name"),
    address: c.address ?? todo(lang, ro ? "sediul" : "registered address"),
    registration: c.registration ?? todo(lang, ro ? "CUI / nr. Reg. Com." : "registration numbers"),
    email: c.email ?? todo(lang, ro ? "adresa de e-mail de contact" : "contact e-mail"),
    effective: v.effectiveDate ?? todo(lang, ro ? "data intrării în vigoare" : "effective date"),
    dpo: v.dpo ?? todo(lang, ro ? "responsabilul cu protecția datelor, dacă este desemnat" : "data protection officer, if one is designated"),
    minAge: pick(v.minimumAge, "vârsta minimă", "minimum age"),
    hosting: v.providers.hosting ?? todo(lang, ro ? "furnizorul de găzduire al platformei" : "the platform’s hosting provider"),
    emailProvider: v.providers.email ?? todo(lang, ro ? "furnizorul de e-mail" : "e-mail provider"),
    explorer: v.providers.bitcoinExplorer ?? todo(lang, ro ? "serviciul de interogare a blockchain-ului Bitcoin" : "Bitcoin blockchain query service"),
    rate: v.providers.bitcoinRate ?? todo(lang, ro ? "sursa cursului BTC/EUR" : "BTC/EUR rate source"),
    location: pick(v.dataLocation, "unde se află serverele și baza de date ale platformei; transferuri în afara SEE", "where the platform’s servers and database are located; transfers outside the EEA"),
    keepAccount: pick(v.retention.account, "cât timp păstrăm datele unui cont închis (anonimizat)", "how long data of a closed (anonymised) account is kept"),
    keepPayments: pick(v.retention.payments, "cât timp păstrăm evidențele plăților", "how long payment records are kept"),
    keepLogs: pick(v.retention.logs, "cât timp păstrăm jurnalele serverului", "how long server logs are kept"),
    keepAudit: pick(v.retention.auditLog, "cât timp păstrăm jurnalul de audit", "how long the audit log is kept"),
  };
}

function ro(_p: P): LegalDoc {
  const f = facts("ro");
  return {
    heading: "Politica de confidențialitate",
    draftTitle: "Versiune de lucru",
    draftText: "Acest text este o versiune de lucru și urmează să fie verificat de un jurist. Poate fi modificat înainte de publicarea finală.",
    effective: `În vigoare de la: ${f.effective}`,
    sections: [
      {
        id: "pe-scurt",
        title: "1. Pe scurt",
        body: [
          "ZeroBunker e construit astfel încât platforma și furnizorii să știe cât mai puțin despre tine. Fișierele sunt criptate pe dispozitivul tău, în aplicație, înainte să plece de pe el. Ce nu poate vedea nimeni în afară de tine — nici platforma, nici furnizorii:",
          {
            list: [
              "conținutul fișierelor;",
              "numele fișierelor, structura folderelor, dimensiunile și datele fișierelor individuale (stau într-un cuprins criptat);",
              "parola seifului și cheia ta secretă age;",
              "codul de arhivare, după ce confirmi că l-ai salvat.",
            ],
          },
          "Nu folosim cookie-uri, instrumente de analiză sau publicitate, nici pe site, nici în aplicație, și nu vindem date.",
        ],
      },
      {
        id: "cine",
        title: "2. Cine prelucrează datele",
        body: [
          `Platforma ZeroBunker este operată de ${f.operator}, ${f.address}, ${f.registration} („platforma”, „noi”), care este operator pentru datele contului și pentru evidențele platformei descrise mai jos. Contact: ${f.email}. Responsabil cu protecția datelor: ${f.dpo}.`,
          "Fiecare furnizor de stocare pe care îl alegi este o entitate independentă și operator separat pentru copia pe care o găzduiește și pentru plățile pe care le primește. Identitatea, țara și datele de contact ale fiecărui furnizor apar în profilul lui public.",
        ],
      },
      {
        id: "platforma-clienti",
        title: "3. Ce păstrează platforma despre clienți",
        body: [
          {
            list: [
              "Contul: adresa de e-mail, numele, limba aleasă și data confirmării adresei. Parola contului este stocată doar ca hash argon2id. Codurile de confirmare și de resetare trimise pe e-mail sunt stocate doar ca hash.",
              "Sesiunile: un token de acces valabil 15 minute și un token de reîmprospătare valabil 30 de zile, stocat pe server doar ca hash.",
              "Seifurile: numele ales de tine, mărimea și perioada, starea, datele importante, furnizorii aleși și prețurile fiecărei copii, volumul și numărul obiectelor încărcate și sumele de control (SHA-256) ale datelor criptate. Mai păstrăm cheia publică age a seifului și, dacă folosești o parolă a seifului, cheia seifului criptată cu acea parolă, pe care nu o putem deschide.",
              "Codul de arhivare: un hash și primele caractere (de forma ZB-XXXX). Codul complet este păstrat criptat doar până confirmi că l-ai salvat, apoi este șters.",
              "Plățile: furnizorul, suma, moneda, scopul, metoda (card sau Bitcoin), starea și datele. Pentru card, identificatorul sesiunii de plată la Stripe-ul furnizorului; pentru Bitcoin, adresa furnizorului din cotație, suma în satoshi, cursul, identificatorul tranzacției și numărul de confirmări. Datele cardului nu ajung la platformă.",
              "Recuperările și transferurile: furnizorul, starea, volumul, prețul și datele; pentru un transfer, adresa de e-mail a destinatarului.",
            ],
          },
          "Numele seifului îl vede platforma și apare în e-mailurile pe care ți le trimitem; nu îl transmitem furnizorilor și nici în descrierea plăților.",
        ],
      },
      {
        id: "platforma-furnizori",
        title: "4. Ce păstrează platforma despre furnizori",
        body: [
          "Profilul public (nume, țară, limbi, descriere, e-mail și telefon de contact, prețuri, metode de plată, istoricul calculat și incidentele cu raportul lor) este afișat oricui, pe site și în aplicație. Contul care deține furnizorul, notele de evaluare și setările de stocare nu sunt publice.",
          "Cheile de acces la stocare, cheia Stripe și cheia publică extinsă sau adresa Bitcoin sunt stocate criptat (AES-256-GCM), nu sunt afișate nimănui — nici administratorilor platformei — și sunt folosite doar pentru operațiunile furnizorului. Acțiunile furnizorului în aplicație sunt înregistrate în jurnalul de audit, cu adresa IP de la care au fost făcute.",
        ],
      },
      {
        id: "ce-vede-furnizorul",
        title: "5. Ce vede un furnizor despre copia ta",
        body: [
          "Prin platformă, un furnizor vede doar ce îi trebuie ca să-ți păstreze copia: identificatorii seifului, ai copiei și ai obiectelor, mărimea aleasă și volumul sigilat, sumele de control ale datelor criptate, datele importante, casetele pe care a scris copia și plățile pentru copia lui. Nu primește prin platformă numele tău, adresa ta de e-mail sau numele seifului și nu poate decripta datele.",
          "În plus, prin natura serviciului:",
          {
            list: [
              "aplicația ta încarcă și descarcă datele criptate direct din spațiul de stocare al furnizorului, așa că furnizorul (și serviciul lui de stocare) pot vedea adresa IP de la care se face transferul;",
              "dacă plătești cu cardul, plata se face pe pagina Stripe a furnizorului, care vede în contul lui Stripe ce introduci acolo (de exemplu adresa de e-mail și numele de pe card);",
              "dacă plătești în Bitcoin, tranzacția este publică în blockchain, prin natura Bitcoin.",
            ],
          },
        ],
      },
      {
        id: "admin",
        title: "6. Ce văd administratorii platformei",
        body: [
          "Administratorii platformei văd conturile, seifurile (inclusiv numele lor și adresa de e-mail a proprietarului), plățile și jurnalul de audit, pentru a opera serviciul și a evalua furnizorii. Nu pot citi datele criptate, cheile furnizorilor sau codurile de arhivare și nu pot muta bani.",
        ],
      },
      {
        id: "email",
        title: "7. E-mailurile",
        body: [
          "Trimitem doar e-mailuri legate de serviciu: coduri de confirmare și de resetare, avertismente înainte să expire spațiul temporar, anunțuri despre seif (expirat, arhivat, copie pierdută), recuperare gata sau eșuată, invitații de transfer (trimise destinatarului, cu adresa ta și numele seifului), confirmarea ștergerii contului și, pentru furnizori, mesaje despre aprobare, suspendare și verificarea lunară. Nu trimitem e-mailuri de marketing. Jurnalele noastre notează doar tipul e-mailului și identificatorul contului, nu adresa, numele sau conținutul.",
        ],
      },
      {
        id: "tehnice",
        title: "8. Date tehnice și jurnale",
        body: [
          "Adresa IP a clienților este folosită doar în memoria serverului, pentru a limita încercările repetate (autentificare, creare de cont, resetarea parolei, ștergerea contului, codurile de arhivare); nu este salvată în baza de date și nu apare în jurnalele de cereri. Jurnalele serverului notează metoda, ruta, codul de răspuns, durata și un identificator al cererii — fără IP, fără adresă de e-mail, fără conținut. Secretele, codurile și tokenurile nu sunt scrise în jurnale.",
          "Jurnalul de audit înregistrează acțiunile furnizorilor și ale administratorilor (cu adresa IP a celui care acționează) și ștergerea conturilor (fără IP și fără adresă).",
          `Infrastructura de găzduire a platformei (${f.hosting}) poate păstra propriile jurnale de acces.`,
        ],
      },
      {
        id: "aplicatia",
        title: "9. Aplicația desktop",
        body: [
          "Criptarea și decriptarea se fac în aplicație, pe calculatorul tău. Aplicația comunică cu serverul platformei și cu spațiile de stocare ale furnizorilor aleși (prin linkuri semnate, valabile un timp limitat); plata cu cardul se deschide în browser, pe pagina Stripe a furnizorului.",
          "Dacă alegi „Ține-mă logat”, tokenul de reîmprospătare este păstrat în depozitul de chei al sistemului de operare (Keychain pe macOS, Credential Manager pe Windows, keyring-ul nucleului pe Linux); altfel, doar în memorie. Aplicația nu conține instrumente de analiză, telemetrie sau raportare automată a erorilor.",
        ],
      },
      {
        id: "site",
        title: "10. Acest site",
        body: [
          "Site-ul nu folosește cookie-uri, instrumente de analiză sau scripturi și fonturi de la terți. Dacă alegi manual tema, alegerea este salvată doar în browserul tău (localStorage). Pentru a afișa furnizorii și prețurile, browserul tău cere lista publică de la serverul platformei; cererea nu conține date despre tine. De aceea nu îți cerem consimțământul pentru cookie-uri. Linkurile de descărcare și de cod sursă duc la GitHub, care are propria politică de confidențialitate.",
        ],
      },
      {
        id: "scopuri",
        title: "11. De ce prelucrăm datele și pe ce temei",
        body: [
          {
            list: [
              "Ca să funcționeze serviciul (cont, seifuri, legătura cu furnizorii aleși, recuperări, transferuri, e-mailurile de serviciu) și, pentru furnizori, lista publică și operațiunile lor: executarea contractului (art. 6 alin. (1) lit. b) din GDPR).",
              "Ca să păstrăm evidența plăților făcute către furnizori: executarea contractului și obligații legale (art. 6 alin. (1) lit. b) și c)).",
              "Ca să protejăm serviciul și conturile (limitarea încercărilor, jurnale, jurnalul de audit) și ca să publicăm istoricul furnizorilor, inclusiv incidentele: interesul legitim de a menține serviciul sigur și transparent (art. 6 alin. (1) lit. f)).",
            ],
          },
        ],
      },
      {
        id: "destinatari",
        title: "12. Cui ajung datele",
        body: [
          {
            list: [
              "Furnizorii pe care îi alegi: datele criptate și informațiile descrise în secțiunea 5. Fiecare le prelucrează ca operator independent, în țara lui. Plățile le primesc prin propriul cont Stripe sau propriul portofel Bitcoin.",
              "Stripe, prin contul furnizorului, pentru plățile cu cardul.",
              `Serviciul de interogare a blockchain-ului Bitcoin (${f.explorer}): adresele de plată și tranzacțiile urmărite, fără date despre tine. Cursul BTC/EUR îl citim de la ${f.rate}, fără date personale.`,
              `Furnizorul de e-mail (${f.emailProvider}) și furnizorul de găzduire (${f.hosting}).`,
              "Autoritățile, doar când legea ne obligă. Chiar și atunci, putem preda doar datele descrise aici; conținutul seifurilor rămâne criptat cu cheia ta.",
            ],
          },
          "Nu vindem și nu închiriem date.",
        ],
      },
      {
        id: "locatie",
        title: "13. Unde sunt datele",
        body: [
          `Datele platformei: ${f.location}.`,
          "Copiile seifurilor tale stau în țările furnizorilor pe care îi alegi, afișate în profilul fiecăruia — tu decizi astfel unde se află datele criptate. Dacă alegi un furnizor din afara Spațiului Economic European, copia criptată ajunge în acea țară.",
        ],
      },
      {
        id: "retentie",
        title: "14. Cât timp păstrăm datele",
        body: [
          {
            list: [
              "Codurile din e-mail sunt valabile 24 de ore (confirmare) sau 1 oră (resetare); tokenurile de reîmprospătare, 30 de zile. Ambele se șterg la 24 de ore după ce nu mai pot fi folosite.",
              "Dacă spațiul temporar expiră fără sigilare, datele nesigilate se șterg din spațiul fiecărui furnizor după 48 de ore. Un seif neplătit integral în 24 de ore este șters.",
              "După ce un furnizor scrie copia pe bandă, datele ei se șterg din spațiul lui temporar; cuprinsul criptat rămâne la furnizor, ca să-l poți vedea fără o recuperare.",
              "Datele pregătite pentru o recuperare se șterg după numărul de zile de descărcare stabilit de furnizor. Invitațiile de transfer expiră după 14 zile.",
              `Conturile închise rămân anonimizate în baza de date, legate de evidențele plăților: ${f.keepAccount}. Evidențele plăților: ${f.keepPayments}.`,
              `Jurnalele serverului: ${f.keepLogs}. Jurnalul de audit: ${f.keepAudit}.`,
              "Istoricul public al unui furnizor, inclusiv incidentele, rămâne public.",
            ],
          },
        ],
      },
      {
        id: "stergere",
        title: "15. Ștergerea contului",
        body: [
          "Îți poți șterge contul din aplicație. Adresa de e-mail este înlocuită cu una anonimă, numele și parola sunt șterse, iar numele seifurilor, cheile publice, cheile criptate și codurile de arhivare sunt șterse, așa că datele de pe bandă devin definitiv imposibil de decriptat. Datele din spațiile temporare ale furnizorilor și descărcările pregătite se șterg, cu cheile fiecărui furnizor. Copiile de pe casete sunt marcate ca orfane pentru furnizori; fizic, ele rămân pe casetă până când furnizorul o refolosește. Evidențele plăților se păstrează, cu contul anonimizat. Primești un e-mail de confirmare la adresa inițială.",
          "Contul unui furnizor care găzduiește încă copii nu poate fi șters până când platforma nu încheie activitatea acelui furnizor; profilul unui furnizor retras nu mai este afișat, iar cheile lui sunt șterse.",
        ],
      },
      {
        id: "drepturi",
        title: "16. Drepturile tale",
        body: [
          "Ai dreptul să ceri acces la datele tale, rectificarea și ștergerea lor, restricționarea prelucrării, portabilitatea datelor și să te opui prelucrărilor bazate pe interesul legitim. Numele și limba le schimbi din aplicație, iar contul îl poți șterge tot de acolo.",
          `Pentru cereri privind datele păstrate de platformă, scrie-ne la ${f.email}; îți răspundem în cel mult o lună. Pentru copia și plățile ținute de un furnizor, adresează-te furnizorului, la contactul din profilul lui. Conținutul seifurilor nu îl are nimeni în clar; îl obții printr-o recuperare, cu cheia ta.`,
          "Ai dreptul să depui o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP), www.dataprotection.ro, sau la autoritatea din țara în care locuiești.",
        ],
      },
      {
        id: "securitate",
        title: "17. Cum protejăm datele",
        body: [
          {
            list: [
              "Criptare pe dispozitivul tău, cu age, înainte de încărcare.",
              "Parole stocate doar ca hash argon2id; coduri din e-mail, coduri de arhivare și tokenuri de sesiune stocate doar ca hash.",
              "Secretele furnizorilor criptate cu AES-256-GCM și imposibil de citit prin API; codul de arhivare criptat doar până la confirmare.",
              "Tokenuri de sesiune rotite la fiecare reîmprospătare; refolosirea unui token vechi închide toate sesiunile din acea serie.",
              "Linkuri de încărcare și descărcare semnate, cu valabilitate limitată.",
              "Limitarea încercărilor repetate pentru autentificare și pentru codurile de arhivare.",
            ],
          },
        ],
      },
      {
        id: "copii",
        title: "18. Copiii",
        body: [`Serviciul nu se adresează persoanelor sub ${f.minAge}.`],
      },
      {
        id: "modificari",
        title: "19. Modificarea acestei politici",
        body: ["Dacă modificăm această politică, publicăm noua versiune pe această pagină și, pentru schimbările importante, te anunțăm prin e-mail sau în aplicație. Vezi și {{terms}}."],
      },
      {
        id: "contact",
        title: "20. Contact",
        body: [{ list: [f.operator, f.address, f.email] }],
      },
    ],
  };
}

function en(_p: P): LegalDoc {
  const f = facts("en");
  return {
    heading: "Privacy policy",
    draftTitle: "Working draft",
    draftText: "This text is a working draft pending legal review. It may change before final publication.",
    effective: `Effective from: ${f.effective}`,
    sections: [
      {
        id: "summary",
        title: "1. In short",
        body: [
          "ZeroBunker is built so that the platform and the providers know as little about you as possible. Your files are encrypted on your own device, in the app, before they leave it. What nobody but you can see — neither the platform nor the providers:",
          {
            list: [
              "the contents of your files;",
              "file names, folder structure, and the sizes and dates of individual files (they sit in an encrypted index);",
              "your vault passphrase and your secret age key;",
              "the archive code, once you confirm you saved it.",
            ],
          },
          "We use no cookies, analytics or advertising, on the website or in the app, and we do not sell data.",
        ],
      },
      {
        id: "who",
        title: "2. Who processes the data",
        body: [
          `The ZeroBunker platform is operated by ${f.operator}, ${f.address}, ${f.registration} (“the platform”, “we”), which is the controller for account data and for the platform records described below. Contact: ${f.email}. Data protection officer: ${f.dpo}.`,
          "Each storage provider you choose is an independent entity and a separate controller for the copy it hosts and the payments it takes. Each provider’s identity, country and contact details appear in its public profile.",
        ],
      },
      {
        id: "platform-customers",
        title: "3. What the platform keeps about customers",
        body: [
          {
            list: [
              "Account: your e-mail address, name, chosen language and the date you confirmed your address. The account password is stored only as an argon2id hash. Confirmation and reset codes sent by e-mail are stored only as hashes.",
              "Sessions: an access token valid for 15 minutes and a refresh token valid for 30 days, stored on the server only as a hash.",
              "Vaults: the name you choose, size and period, status, key dates, the chosen providers and each copy’s prices, the volume and number of uploaded objects and the checksums (SHA-256) of the encrypted data. We also keep the vault’s public age key and, if you use a vault passphrase, the vault key encrypted with that passphrase, which we cannot open.",
              "Archive code: a hash and its first characters (like ZB-XXXX). The full code is kept encrypted only until you confirm you saved it, and is then erased.",
              "Payments: the provider, amount, currency, purpose, method (card or Bitcoin), status and dates. For cards, the identifier of the checkout session at the provider’s Stripe; for Bitcoin, the provider’s quote address, the amount in satoshi, the rate, the transaction identifier and the number of confirmations. Card details never reach the platform.",
              "Restores and transfers: the provider, status, volume, price and dates; for a transfer, the recipient’s e-mail address.",
            ],
          },
          "The platform sees the vault name and it appears in the e-mails we send you; we do not pass it to providers or put it in payment descriptions.",
        ],
      },
      {
        id: "platform-providers",
        title: "4. What the platform keeps about providers",
        body: [
          "The public profile (name, country, languages, description, contact e-mail and phone, prices, payment methods, the computed history and incidents with their reports) is shown to anyone, on the website and in the app. The account that owns the provider, review notes and storage settings are not public.",
          "Storage access keys, the Stripe key and the Bitcoin extended public key or address are stored encrypted (AES-256-GCM), shown to nobody — platform administrators included — and used only for the provider’s operations. Provider actions in the app are recorded in the audit log, with the IP address they were made from.",
        ],
      },
      {
        id: "what-providers-see",
        title: "5. What a provider sees about your copy",
        body: [
          "Through the platform, a provider sees only what it needs to keep your copy: the identifiers of the vault, the copy and the objects, the chosen size and sealed volume, checksums of the encrypted data, key dates, the cartridges it wrote the copy to, and the payments for its copy. It does not receive your name, your e-mail address or the vault name through the platform, and cannot decrypt the data.",
          "In addition, by the nature of the service:",
          {
            list: [
              "your app uploads and downloads encrypted data directly to and from the provider’s storage, so the provider (and its storage service) can see the IP address the transfer comes from;",
              "if you pay by card, you pay on the provider’s Stripe page, and the provider sees in its own Stripe account what you enter there (for example your e-mail address and the name on the card);",
              "if you pay in Bitcoin, the transaction is public on the blockchain, by the nature of Bitcoin.",
            ],
          },
        ],
      },
      {
        id: "admins",
        title: "6. What platform administrators see",
        body: [
          "Platform administrators see accounts, vaults (including their names and the owner’s e-mail address), payments and the audit log, in order to run the service and review providers. They cannot read encrypted data, providers’ keys or archive codes, and cannot move money.",
        ],
      },
      {
        id: "email",
        title: "7. E-mails",
        body: [
          "We only send service e-mails: confirmation and reset codes, warnings before temporary space expires, vault notices (expired, archived, copy lost), restore ready or failed, transfer invitations (sent to the recipient, with your address and the vault name), account deletion confirmation and, for providers, messages about approval, suspension and the monthly verification. We send no marketing e-mails. Our logs record only the kind of e-mail and the account identifier, not the address, name or content.",
        ],
      },
      {
        id: "technical",
        title: "8. Technical data and logs",
        body: [
          "Customers’ IP addresses are used only in the server’s memory, to limit repeated attempts (sign-in, account creation, password reset, account deletion, archive codes); they are not saved in the database and do not appear in request logs. Server logs record the method, route, response code, duration and a request identifier — no IP address, no e-mail address, no content. Secrets, codes and tokens are never written to logs.",
          "The audit log records actions by providers and administrators (with the acting person’s IP address) and account deletions (without IP or address).",
          `The platform’s hosting infrastructure (${f.hosting}) may keep its own access logs.`,
        ],
      },
      {
        id: "app",
        title: "9. The desktop app",
        body: [
          "Encryption and decryption happen in the app, on your computer. The app talks to the platform’s server and to the storage of the providers you chose (through signed links valid for a limited time); card payment opens in your browser, on the provider’s Stripe page.",
          "If you choose “Keep me signed in”, the refresh token is kept in the operating system’s key store (Keychain on macOS, Credential Manager on Windows, the kernel keyring on Linux); otherwise only in memory. The app contains no analytics, telemetry or automatic error reporting.",
        ],
      },
      {
        id: "website",
        title: "10. This website",
        body: [
          "The website uses no cookies, analytics, or third-party scripts and fonts. If you choose a theme manually, the choice is saved only in your browser (localStorage). To show providers and prices, your browser requests the public list from the platform’s server; the request carries no data about you. That is why we do not ask for cookie consent. Download and source-code links lead to GitHub, which has its own privacy policy.",
        ],
      },
      {
        id: "purposes",
        title: "11. Why we process data, and on what basis",
        body: [
          {
            list: [
              "To run the service (account, vaults, the link with your chosen providers, restores, transfers, service e-mails) and, for providers, the public list and their operations: performance of the contract (GDPR Art. 6(1)(b)).",
              "To keep records of payments made to providers: performance of the contract and legal obligations (Art. 6(1)(b) and (c)).",
              "To protect the service and accounts (rate limiting, logs, audit log) and to publish providers’ history, incidents included: our legitimate interest in a secure and transparent service (Art. 6(1)(f)).",
            ],
          },
        ],
      },
      {
        id: "recipients",
        title: "12. Who receives data",
        body: [
          {
            list: [
              "The providers you choose: the encrypted data and the information described in section 5. Each processes it as an independent controller, in its own country. They take payments through their own Stripe account or Bitcoin wallet.",
              "Stripe, through the provider’s account, for card payments.",
              `The Bitcoin blockchain query service (${f.explorer}): the payment addresses and transactions being watched, with no data about you. We read the BTC/EUR rate from ${f.rate}, with no personal data.`,
              `The e-mail provider (${f.emailProvider}) and the hosting provider (${f.hosting}).`,
              "Authorities, only when the law requires it. Even then, we can only hand over the data described here; vault contents stay encrypted with your key.",
            ],
          },
          "We do not sell or rent data.",
        ],
      },
      {
        id: "location",
        title: "13. Where data is",
        body: [
          `Platform data: ${f.location}.`,
          "The copies of your vaults sit in the countries of the providers you choose, shown in each profile — so you decide where the encrypted data is. If you choose a provider outside the European Economic Area, the encrypted copy goes to that country.",
        ],
      },
      {
        id: "retention",
        title: "14. How long we keep data",
        body: [
          {
            list: [
              "E-mail codes are valid for 24 hours (confirmation) or 1 hour (reset); refresh tokens for 30 days. Both are deleted 24 hours after they can no longer be used.",
              "If temporary space expires without sealing, unsealed data is deleted from every provider’s space after 48 hours. A vault not fully paid within 24 hours is deleted.",
              "Once a provider writes the copy to tape, its data is deleted from the provider’s temporary space; the encrypted index stays with the provider, so you can view it without a restore.",
              "Data prepared for a restore is deleted after the number of download days set by the provider. Transfer invitations expire after 14 days.",
              `Closed accounts stay anonymised in the database, linked to payment records: ${f.keepAccount}. Payment records: ${f.keepPayments}.`,
              `Server logs: ${f.keepLogs}. Audit log: ${f.keepAudit}.`,
              "A provider’s public history, incidents included, stays public.",
            ],
          },
        ],
      },
      {
        id: "deletion",
        title: "15. Deleting your account",
        body: [
          "You can delete your account from the app. Your e-mail address is replaced with an anonymous one, your name and password are erased, and vault names, public keys, encrypted keys and archive codes are erased, so data on tape becomes permanently impossible to decrypt. Data in providers’ temporary space and prepared downloads are deleted, with each provider’s credentials. Tape copies are marked as orphaned for the providers; physically, they remain on the cartridge until the provider reuses it. Payment records are kept, with the account anonymised. You receive a confirmation e-mail at the original address.",
          "The account of a provider that still hosts copies cannot be deleted until the platform has wound that provider down; a retired provider’s profile is no longer shown and its keys are erased.",
        ],
      },
      {
        id: "rights",
        title: "16. Your rights",
        body: [
          "You have the right to access your data, to have it corrected and erased, to restrict processing, to data portability and to object to processing based on legitimate interest. You change your name and language in the app, and you can delete your account there too.",
          `For requests about data kept by the platform, write to us at ${f.email}; we reply within one month. For the copy and payments held by a provider, contact that provider, using the contact in its profile. Nobody holds vault contents in clear; you get them through a restore, with your key.`,
          "You have the right to lodge a complaint with the Romanian data protection authority, ANSPDCP (Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal), www.dataprotection.ro, or with the authority in the country where you live.",
        ],
      },
      {
        id: "security",
        title: "17. How we protect data",
        body: [
          {
            list: [
              "Encryption on your device, with age, before upload.",
              "Passwords stored only as argon2id hashes; e-mail codes, archive codes and session tokens stored only as hashes.",
              "Provider secrets encrypted with AES-256-GCM and unreadable through the API; the archive code encrypted only until acknowledged.",
              "Session tokens rotated on every refresh; reusing an old token closes every session in that chain.",
              "Upload and download links signed, with limited validity.",
              "Rate limiting of repeated attempts at sign-in and at archive codes.",
            ],
          },
        ],
      },
      {
        id: "children",
        title: "18. Children",
        body: [`The service is not intended for people under ${f.minAge}.`],
      },
      {
        id: "changes",
        title: "19. Changes to this policy",
        body: ["If we change this policy, we publish the new version on this page and, for significant changes, notify you by e-mail or in the app. See also our {{terms}}."],
      },
      {
        id: "contact",
        title: "20. Contact",
        body: [{ list: [f.operator, f.address, f.email] }],
      },
    ],
  };
}

export function privacyDoc(lang: Lang, p: P): LegalDoc {
  return lang === "en" ? en(p) : ro(p);
}

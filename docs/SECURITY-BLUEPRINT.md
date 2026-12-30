# Master Blueprint: Säker Hemsida & IT-miljö — Masom Hair Colorist

Denna dokumentation omsätter SME-säkerhetsmodellen (GDPR, NIS2, ISO 27001, CVE/CVSS, härdning, loggning och incidenthantering) i konkreta kontroller för **Masom Hair Colorist** (`masomhaircolorist.ir`).

---

## 1. Strategi & Styrning
- **Arbetsflöde:** `Identifiera → Bedöma → Åtgärda → Verifiera`
- **Riskbaserad prioritering:**
  - Publika exponeringar på webbserver/DNS/SSL med **CVSS ≥ 6.5** åtgärdas omgående (kritisk prioritet).
  - Interna dev-beroenden som inte följer med i produktionsbygget (`dist/`) prioriteras efter faktisk exponeringsrisk.
- **Säkerhetsansvarig (Processägare):** Verksamhetsägare / teknisk administratör för `masomhaircolorist.ir`.

---

## 2. Juridik & Policyer (GDPR, NIS2 & 4 Grundpolicyer)

### GDPR & Dataminimering
- Hemsidan är en **statisk SPA utan egen databas eller tredjeparts-spårningscookies**.
- **Samtycke & transparens:** Cookie-/integritetsbanner (`src/components/ConsentBanner.tsx`) och integritetspolicy (`#/policies`).
- **Laglig grund:** Samtycke vid bokning via WhatsApp/telefon; kundbilder publiceras endast efter uttryckligt godkännande utan ansikte.
- **Radering:** Kontaktuppgifter raderas när de inte längre behövs eller på begäran via `security@masomhaircolorist.ir`.

### Fyra Grundpolicyer
1. **IT-policy:** MFA (tvåfaktorsautentisering) är obligatoriskt för GitHub, domänregistrar (`.ir`), DNS/Cloudflare, hosting och Google Business Profile. Principen om minsta privilegium (Least Privilege) gäller.
2. **Lösenordspolicy:** Minst **12 tecken** med blandning av versaler, gemener, siffror och specialtecken (rekommenderat: lösenordshanterare).
3. **Backup-policy:**
   - Källkod och konfiguration versioneras i Git med skyddad `main`-branch.
   - Vid eventuell framtida databas/CMS: daglig automatisk backup med minst en **immutable** (skrivskyddad) kopia som skydd mot ransomware + **årligt återställningstest**.
4. **Incidentpolicy:** Tydlig rapporteringsväg via `public/.well-known/security.txt` och `security@masomhaircolorist.ir`.

---

## 3. Inventering, Härdning & Brandväggar
- **Statisk arkitektur = minimal attackyta:** Ingen PHP, ingen WordPress-adminpanel (`/wp-admin`), inga standardkonton (`admin`) och ingen publik databasport.
- **Brandvägg / Exponerade portar:** Endast **port 443 (HTTPS)** ska vara öppen publikt (port 80 redirectas till 443 via HSTS). Portar som **RDP (3389)**, **SMB (445)**, **Telnet (23)** och **SMBv1** får aldrig vara öppna mot internet.
- **HTTP-säkerhetshuvuden (`public/_headers` & `index.html`):**
  - `Strict-Transport-Security` (HSTS)
  - `Content-Security-Policy` (CSP)
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` (kamera, mikrofon, geolokalisering avstängda)

---

## 4. Sårbarheter & Automatisk Patchning (CVE / CVSS)
- **Automatisk veckoskanning:** `.github/workflows/security.yml` kör `npm audit --omit=dev --audit-level=high` vid varje push, PR och varje måndag kl. 06:00 UTC.
- **Automatisk patchning (< 90 dagar):** `.github/dependabot.yml` skapar automatiskt veckovisa uppdaterings-PRs för både `npm` och `github-actions` så att inga beroenden blir äldre än 90 dagar eller End-of-Life.
- **PR-skydd:** `actions/dependency-review-action` blockerar PRs som introducerar nya High/Critical CVE:er.

---

## 5. Loggning & Övervakning
För hosting/server, DNS/CDN (t.ex. Cloudflare) och administratörskonton (Windows/GitHub):
- **Centralisering:** Samla åtkomstloggar, CDN/WAF-loggar och säkerhetsloggar.
- **Larmtrösklar:**
  - **Event ID 4625** (Misslyckade inloggningar): ≥ 5 misslyckade försök från samma IP inom kort tid → **Larm (misstänkt brute force)**.
  - **Event ID 4720** (Nytt konto skapas) följt av lyckad inloggning → **Akut larm**.
- Analysera trender över tid och automatisera veckorapporter snarare än att överreagera på enstaka brushändelser.

---

## 6. Incidenthantering — Triagekort (Snabbguide)
Vid misstänkt intrång (t.ex. kapat adminkonto, obehörig ändring på hemsidan eller misstänkt inloggning):
1. **Identifiera:** Verifiera larmet (t.ex. okänd IP/plats, ny administratör, oväntad deploy).
2. **Omedelbara steg:**
   - Spärra det komprometterade kontot och återkalla aktiva sessioner/API-nycklar.
   - Vid egen server: koppla ned servern från nätverket (isolera).
   - Kontakta IT-ansvarig omedelbart.
3. **Rapportera & Dokumentera:** Logga tidpunkt, omfattning och vidtagna åtgärder (viktigt för GDPR 72h / NIS2 24h).
4. **Undvik:**
   - Radera **ALDRIG** loggar eller bevis.
   - Försök inte "tjuvjaga" eller hacka tillbaka angriparen själv.

---

## 7. Slutgiltig Checklista (Status för Masom Hair Colorist)

### Innan lansering
- [x] **GDPR:** Integritetspolicy (`#/policies`) och cookie-/samtyckesbanner (`ConsentBanner.tsx`) på plats.
- [x] **Härdning:** Statisk SPA utan standardkonton, CSP & säkerhetshuvuden (`public/_headers`), `security.txt`, endast HTTPS (port 443).
- [ ] **Policy (Admin-konton):** Aktivera MFA + ≥12 tecken lösenfras på GitHub, domänregistrar och hostingkonto.
- [x] **Skanning:** Automatisk CVE/CVSS-skanning via GitHub Actions (`security.yml`) och 0 High/Critical sårbarheter i produktionsberoenden.

### Under drift
- [x] **Patchning (< 90 dagar):** Dependabot aktiverad varje vecka (`.github/dependabot.yml`).
- [ ] **Backup:** Verifiera skyddad `main`-branch + ev. immutable backup om extern databas läggs till senare.
- [ ] **Loggning:** Aktivera inloggningslarm (MFA/GitHub/Cloudflare/server Event ID 4625 & 4720).
- [x] **Incidentberedskap:** Triagekort dokumenterat ovan.

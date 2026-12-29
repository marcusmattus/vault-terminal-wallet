# TestFlight Submission Runbook

> **Status: demo build.** The wallet is simulated. Read
> [Known review risks](#known-review-risks-for-this-app) before inviting testers.

Step-by-step for pushing Vault Terminal Wallet to TestFlight. Steps marked
**(local)** must be run from your own machine — they need credentials this
repo's CI does not (and should not) hold.

---

## 0. One-time prerequisites

1. Active **Apple Developer Program** membership.
2. **App Store Connect** app record created:
   - Bundle ID: `com.marcusmattus.vaultterminalwallet` (matches `app.json`).
   - Platform: iOS.
   - Note the **ASC App ID** (numeric, from the App Store Connect URL) and your
     **Apple Team ID** (10-char alphanumeric, from `developer.apple.com` →
     Membership).
3. **Expo account** (free tier is fine): https://expo.dev/signup.

---

## 1. Fill in submit credentials

Edit `eas.json` and replace the three placeholders under `submit.production.ios`:

```json
"appleId": "your-apple-id@example.com",
"ascAppId": "1234567890",
"appleTeamId": "ABCDE12345"
```

Commit and push. (These are not secrets — they're identifiers.) The actual
Apple password / ASC API key is supplied at submit-time, not stored in the repo.

---

## 2. **(local)** Install + log in

```bash
npm install
npx eas-cli@latest login                  # Expo account
npx eas-cli@latest whoami                 # confirm
```

---

## 3. **(local)** Initialise the EAS project

```bash
npx eas-cli@latest init                   # creates extra.eas.projectId in app.json
npx eas-cli@latest credentials            # let EAS manage your iOS distribution cert
                               # + provisioning profile (recommended)
```

When prompted, sign in with your Apple ID. EAS will create the certificate
and provisioning profile in your developer account automatically.

---

## 4. **(local)** Build for TestFlight

```bash
npm run build:ios:production
```

This kicks off a cloud build on EAS. Takes ~15–25 min. Watch progress at the
URL printed in the terminal, or `https://expo.dev/accounts/<you>/projects/vault-terminal-wallet/builds`.

When it finishes you get a signed `.ipa` artefact.

---

## 5. **(local)** Submit to App Store Connect → TestFlight

```bash
npm run submit:ios
```

EAS uploads the latest production build to App Store Connect. When prompted,
provide an **App-Specific Password** (Apple ID → Sign-In and Security →
App-Specific Passwords) or an **ASC API Key** (recommended for repeat use).

Processing on Apple's side takes 5–30 min. Once "Ready to Test" appears in
App Store Connect → TestFlight, add internal testers (instant) or submit for
Beta App Review for external testing (~24h review).

---

## 6. Subsequent builds

Bump the build number (EAS does this automatically with `autoIncrement: true`
in `production` profile) and re-run:

```bash
npm run build:ios:production
npm run submit:ios
```

`version` (e.g. `1.0.0`) bumps only when shipping a new public release;
TestFlight cares about `buildNumber`.

---

## Known review risks for this app

**The current build is a demo.** Balances, history, KYC, risk scores, Face ID
and sending are simulated. The app creates no wallet keys, signs nothing and
has no receive address. Say so in the TestFlight test notes, and do not
describe it to Apple or testers as a working wallet.

Relevant [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/):

- **§3.1.5(i) Wallets** — apps that store virtual currency must be "offered by
  developers enrolled as an organization". Check that your Apple Developer
  account is an organization account, not an individual one, before planning
  a real wallet release.
- **§2.2 Beta Testing** — builds sent to TestFlight should be intended for
  public release and follow the guidelines, so external Beta App Review may
  reject a simulated wallet.
- **§2.3.1 Accurate metadata** — do not promote features the app does not
  have, such as custody, KYC or address risk checks.
- **§5.1.1 Data Collection** — a privacy policy link is required in App Store
  Connect and inside the app.

**Encryption export compliance** — `app.json` declares
`ITSAppUsesNonExemptEncryption: false`. The demo contains no wallet
cryptography of its own. Review this answer again when key storage or
transaction signing is added.

Internal TestFlight (up to 100 internal testers from your team) does **not**
require Beta App Review.

## Before this can hold real funds

- Generate keys on the device and store them securely.
- Derive receive addresses from those keys and show a real, scannable QR code.
- Sign and broadcast transactions, and read balances from the network.
- Replace the simulated Face ID and fixed demo PIN, and lock again when the app
  goes to the background.
- Remove `components/DemoBanner.tsx` only when all of the above is done.

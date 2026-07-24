# Gsnack Mobile (Android)

Customer shopping app for gsnack.shop, built with **Expo (React Native) + Expo
Router**. It reuses the live REST API — browse products, add to cart, and place
an order that hands off to WhatsApp. No login needed.

## What it does
- **Product list** (`app/index.tsx`) — `GET /api/products`
- **Product detail** (`app/product/[id].tsx`) — weight + quantity → add to cart
- **Cart** (`app/cart.tsx`) — edit quantities, remove, subtotal (persisted with
  AsyncStorage)
- **Checkout** (`app/checkout.tsx`) — `POST /api/orders`, then opens WhatsApp
  with the prefilled order (same message format as the website)

## Configuration
`app.config.ts` reads two values from `extra` (overridable per EAS profile via
`eas.json` env):
- `apiBaseUrl` — defaults to `https://staging.gsnack.shop` (dev/preview) so test
  orders hit the staging database, not production. The `production` EAS profile
  sets it to `https://gsnack.shop`.
- `whatsappNumber` — the business number orders are sent to.

## Run locally (needs the Expo Go app on your phone)
```bash
cd mobile
npm install
npx expo start          # scan the QR with Expo Go (Android)
```
This points at **staging.gsnack.shop** by default. Place a test order and
confirm it appears in the staging admin (`https://staging.gsnack.shop/admin`).

## Get a downloadable APK link (EAS Build)
Requires a free Expo account.
```bash
cd mobile
npm i -g eas-cli
eas login
eas init                # creates the EAS project + writes extra.eas.projectId
eas build -p android --profile preview
```
When the cloud build finishes, EAS prints a **build page URL on expo.dev with a
direct APK download + QR code** — share that link; open it on any Android phone,
download the APK, allow "install from unknown sources", and install.

- `preview` profile → points at staging, builds a directly-installable APK.
- `production` profile (`eas build -p android --profile production`) → points at
  `gsnack.shop` for the real customer release.

## Development build (on-device hot reload)
Expo Go can't run this app's SDK, so for live on-device development use a
**development build** — a custom dev-client APK matched to this exact SDK. It's
built once, then reused for day-to-day coding.

```bash
cd mobile
eas build -p android --profile development   # one-time (rebuild only when native deps change)
# install the resulting APK on the phone, then:
npx expo start --dev-client                  # open the "Gsnack (dev)" app, it connects to Metro
```
- `expo-dev-client` is installed; the `development` EAS profile
  (`developmentClient: true`, internal distribution) points at
  `staging.gsnack.shop`.
- Unlike the preview/production APKs, the dev build loads JS from your running
  Metro server, so code edits hot-reload on the device — no rebuild needed for
  JS/TS changes. Rebuild the dev client only when native modules change.

## Environments (mirror the web tiers)
| Profile | API base | Build type | Use |
| --- | --- | --- | --- |
| `development` | staging.gsnack.shop | dev-client APK | on-device hot-reload dev |
| `preview` | staging.gsnack.shop | installable APK | share/test a real build |
| `production` | gsnack.shop | installable APK | real customer release |

## Notes
- Android only. iOS would need a paid Apple Developer account + TestFlight.
- `expo-doctor` reports a duplicate `react` because this app is nested inside
  the Next.js web repo (which has its own React). It's harmless locally
  (Metro uses this app's React) and absent on EAS (only `mobile/` is uploaded).
- Run `eas build` from inside `mobile/` so EAS uses this app's `eas.json`.

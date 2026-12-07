# Flower Shop — Floral Storefront

A cross-platform floral shopping prototype built with Expo, React Native and TypeScript. The Petal & Wish branding is proposed in PR #3 and is not assumed to be released.

## System architecture and business flow

```mermaid
flowchart LR
 A[Expo Router] --> B[FloralStore]
 B --> C[Catalog and filters]
 C --> D[Saved items and bag]
 D --> E[Checkout totals]
 E --> F[Calendar and fulfillment]
 F --> G[Demo order confirmation]
 H[Local catalog and offer rules] --> C
 H --> E
```

## Product scope

Browse floral products and occasions, inspect product details, save favorites, adjust bag quantities, view daily offers and event services, select a delivery or pickup date and complete a demo order. Bouquet artwork is drawn with React Native views and represents illustrative products, not supplier photography. The calendar restricts selectable dates and labels availability as a demo. No live payment, inventory reservation or order fulfillment is implied.

## Source responsibilities

| File | Role |
|---|---|
| `app/_layout.tsx`, `app/(tabs)/_layout.tsx` | Expo Router layouts |
| `app/(tabs)/index.tsx` | Main storefront entry |
| `components/FloralStore.tsx` | Responsive shopping interface, page state, bag, orders and illustrations |
| `components/FlowerCalendar.tsx` | Month navigation and permitted date selection |
| `constants/flowers.ts` | Catalog, occasions, prices, filtering and bag operations |
| `constants/calendar.ts` | Date keys, calendar grid and validation |
| `constants/offers.ts` | Daily offers, event services and checkout total rules |
| `hooks/`, `constants/Colors.ts` | Theme and platform-specific appearance |
| `constants/__tests__/flowers-test.ts` | Storefront logic checks |
| `.github/workflows/storefront-ci.yml` | Type checking, Jest and web export |

## Run and test

Node.js 22 is used by CI. Install the locked dependencies, start Expo or export the web version.

```bash
npm ci
npm run web
npx tsc --noEmit
npm test -- --watchAll=false --runInBand constants/__tests__/flowers-test.ts
npx expo export --platform web
```

For a static web host, publish the exported `dist/` directory after verification. Test mobile and desktop layouts, filtering, quantities, discounts, delivery/pickup totals, invalid dates and confirmation. Native device and real-service testing are separate. See [branding PR #3](https://github.com/Tracy-maker/flower_shop/pull/3) for pending branding changes. No new production deployment is asserted.

## Repository file index

The following index is generated from the tracked source tree on `feature/petal-wish-brand`. Configuration containing potential secrets is intentionally omitted; file paths are not proof that a feature is active.

<details>
<summary>Expand complete active file list (44 files)</summary>

- [`.github/workflows/storefront-ci.yml`](.github/workflows/storefront-ci.yml)
- [`.gitignore`](.gitignore)
- [`README.md`](README.md)
- [`app.json`](app.json)
- [`app/(tabs)/_layout.tsx`](app/(tabs)/_layout.tsx)
- [`app/(tabs)/explore.tsx`](app/(tabs)/explore.tsx)
- [`app/(tabs)/index.tsx`](app/(tabs)/index.tsx)
- [`app/+html.tsx`](app/%2Bhtml.tsx)
- [`app/+not-found.tsx`](app/%2Bnot-found.tsx)
- [`app/_layout.tsx`](app/_layout.tsx)
- [`assets/fonts/SpaceMono-Regular.ttf`](assets/fonts/SpaceMono-Regular.ttf)
- [`assets/images/adaptive-icon.png`](assets/images/adaptive-icon.png)
- [`assets/images/favicon.png`](assets/images/favicon.png)
- [`assets/images/icon.png`](assets/images/icon.png)
- [`assets/images/partial-react-logo.png`](assets/images/partial-react-logo.png)
- [`assets/images/react-logo.png`](assets/images/react-logo.png)
- [`assets/images/react-logo@2x.png`](assets/images/react-logo%402x.png)
- [`assets/images/react-logo@3x.png`](assets/images/react-logo%403x.png)
- [`assets/images/splash.png`](assets/images/splash.png)
- [`babel.config.js`](babel.config.js)
- [`components/Collapsible.tsx`](components/Collapsible.tsx)
- [`components/ExternalLink.tsx`](components/ExternalLink.tsx)
- [`components/FloralStore.tsx`](components/FloralStore.tsx)
- [`components/FlowerCalendar.tsx`](components/FlowerCalendar.tsx)
- [`components/HelloWave.tsx`](components/HelloWave.tsx)
- [`components/ParallaxScrollView.tsx`](components/ParallaxScrollView.tsx)
- [`components/ThemedText.tsx`](components/ThemedText.tsx)
- [`components/ThemedView.tsx`](components/ThemedView.tsx)
- [`components/__tests__/ThemedText-test.tsx`](components/__tests__/ThemedText-test.tsx)
- [`components/__tests__/__snapshots__/ThemedText-test.tsx.snap`](components/__tests__/__snapshots__/ThemedText-test.tsx.snap)
- [`components/navigation/TabBarIcon.tsx`](components/navigation/TabBarIcon.tsx)
- [`constants/Colors.ts`](constants/Colors.ts)
- [`constants/__tests__/flowers-test.ts`](constants/__tests__/flowers-test.ts)
- [`constants/calendar.ts`](constants/calendar.ts)
- [`constants/flowers.ts`](constants/flowers.ts)
- [`constants/giftAssistant.ts`](constants/giftAssistant.ts)
- [`constants/offers.ts`](constants/offers.ts)
- [`hooks/useColorScheme.ts`](hooks/useColorScheme.ts)
- [`hooks/useColorScheme.web.ts`](hooks/useColorScheme.web.ts)
- [`hooks/useThemeColor.ts`](hooks/useThemeColor.ts)
- [`package-lock.json`](package-lock.json)
- [`package.json`](package.json)
- [`scripts/reset-project.js`](scripts/reset-project.js)
- [`tsconfig.json`](tsconfig.json)

</details>

## Gift finder (proposed)

The local gift assistant recommends up to three actual demo catalog items by selected occasion and bouquet budget, and prepares a simple greeting message. The shopper explicitly adds a selected bouquet to the bag. Delivery charges are separate, and stock and fulfillment are not verified. This feature uses deterministic rules, not a language model; no API key or external service is required.

```mermaid
flowchart LR
 A[Occasion and budget] --> B[Validate and filter catalog]
 B --> C[Rank matching bouquets]
 C --> D[Review greeting and choose gift]
 D --> E[User adds to bag]
```

Source: [giftAssistant.ts](constants/giftAssistant.ts), [FloralStore.tsx](components/FloralStore.tsx), and [unit tests](constants/__tests__/flowers-test.ts).

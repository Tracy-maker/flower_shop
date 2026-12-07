# Petal & Wish

A small floral storefront for browsing bouquets, finding gifts and exploring the journey from product selection to a demo order. The interface is designed for both mobile and web.

## How it works

Expo Router provides the application structure. The storefront uses a local product catalogue and shared shopping rules to filter flowers, manage the bag and calculate order totals. A calendar lets the shopper choose a preferred date for pickup or delivery.

```mermaid
flowchart LR
    A[Browse flowers] --> B[Choose a bouquet]
    B --> C[Shopping bag]
    C --> D[Offers and order totals]
    D --> E[Pickup or delivery date]
    E --> F[Demo order]
    G[Local catalogue] --> A
    G --> D
```

The gift finder recommends bouquets from the local catalogue using an occasion and budget. It also prepares a greeting that the shopper can review before adding a gift to the bag. This is a rule-based assistant, not a language model.

## Project structure

| Folder | What it does |
| --- | --- |
| `app/` | Navigation and screen layouts |
| `components/` | Storefront, product illustrations and calendar |
| `constants/` | Catalogue, shopping bag, offers and date rules |
| `hooks/` | Theme and platform-specific behaviour |

**Built with:** Expo, React Native, TypeScript and Expo Router.

## Run locally

```bash
npm ci
npm run web
```

Use `npx tsc --noEmit` for type checking, `npm test -- --watchAll=false --runInBand constants/__tests__/flowers-test.ts` for the shopping logic tests and `npx expo export --platform web` for the web build.

The shop is a working prototype with a demo catalogue and order flow, not a live payment or delivery service.

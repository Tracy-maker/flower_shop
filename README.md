# Flower Shop

A cross-platform floral shopping prototype designed around choosing a bouquet, exploring seasonal offers and arranging a preferred collection or delivery date.

[Explore the web demo](https://yings-flower-shop.vercel.app/)

## Architecture

Expo Router manages navigation across mobile and web. React Native components present the catalogue and shopping bag. Shared TypeScript modules contain the product data, seasonal offers, pricing rules and calendar validation, keeping business logic separate from presentation.

```mermaid
flowchart TD
    U[Shopper] --> UI[Expo Router and storefront]
    UI --> C[Product catalogue]
    UI --> B[Shopping bag]
    B --> R[Offer and pricing rules]
    R --> D[Pickup or delivery calendar]
    D --> O[Demo order confirmation]
```

## Main features

- Browse bouquets and seasonal collections.
- Manage quantities and calculate discounts and delivery fees.
- Select pickup or delivery dates and add a gift note.
- Explore floral services for special occasions and events.

## Project structure

| Directory | Responsibility |
| --- | --- |
| `app/` | Screen layouts and navigation |
| `components/` | Storefront and booking calendar |
| `constants/` | Catalogue, offers and date rules |
| `hooks/` | Theme and platform behaviour |

**Technology:** Expo, React Native, TypeScript and Expo Router.

## Getting started

```bash
npm ci
npm run web
```

Run `npx tsc --noEmit` to check types and `npx expo export --platform web` to build for web.

The catalogue and checkout are demonstrations; no real payment or delivery is processed.

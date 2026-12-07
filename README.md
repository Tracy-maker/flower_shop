# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
    npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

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

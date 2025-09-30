# LifeDash

A modern React Native mobile application built with Expo, TypeScript, and Redux Toolkit.

## Features

- 🚀 Cross-platform (iOS & Android)
- 📱 Modern UI with React Navigation
- 🔄 State management with Redux Toolkit
- 📝 TypeScript support
- 🎨 Beautiful UI components
- 📊 Tab-based navigation
- ⚙️ Settings and profile management

## Tech Stack

- **React Native** with Expo
- **TypeScript** for type safety
- **React Navigation** for navigation
- **Redux Toolkit** for state management
- **React Native Paper** for UI components
- **Expo Vector Icons** for icons

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd LifeDash
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run on web browser
- `npm run build:android` - Build Android APK
- `npm run build:ios` - Build iOS app
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript type checking

## Project Structure

```
src/
├── components/          # Reusable UI components
├── screens/            # Screen components
├── navigation/         # Navigation configuration
├── services/           # Redux store and API services
├── types/              # TypeScript type definitions
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── constants/          # App constants and themes
└── assets/             # Images and other assets
```

## Development

### Running on Device

1. Install Expo Go app on your mobile device
2. Start the development server: `npm start`
3. Scan the QR code with Expo Go (Android) or Camera app (iOS)

### Running on Simulator

**iOS:**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

## Building for Production

### Android
```bash
npm run build:android
```

### iOS
```bash
npm run build:ios
```

## Code Quality

This project uses:
- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** for type checking

Run quality checks:
```bash
npm run lint
npm run format
npm run type-check
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.


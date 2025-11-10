# Time Converter & World Clock

A beautiful, fully functional React Native + Expo mobile app for tracking time zones across the world. Deployable to iOS and Android.

## 🌟 Features

- ✅ **Multiple Time Zone Views** - Create custom views (Work, Travel, Family, etc.)
- ✅ **Unified Time Slider** - Interactive timeline with synchronized updates across all zones
- ✅ **Pin Main Zone** - Set any timezone as your reference point
- ✅ **Swipe Actions** - Swipe left on cards to Delete or Pin as Main
- ✅ **Date Selector** - Scroll through 14 days with full calendar picker
- ✅ **Calendar Integration** - Export meetings to Google, Outlook, and Apple Calendar
- ✅ **Dynamic Gradients** - Beautiful backgrounds that change based on time of day
- ✅ **Day Offset Indicators** - Shows +1/-1 when crossing date boundaries
- ✅ **Fully Responsive** - Optimized for all iOS and Android devices

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn**
- **Expo CLI**: Install globally with:
  ```bash
  npm install -g expo-cli
  ```
- **Expo Go App** on your iOS/Android device - [Download from App Store](https://apps.apple.com/app/expo-go/id982107779) or [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

For building standalone apps:
- **EAS CLI**: Install with `npm install -g eas-cli`
- **Expo Account** - Sign up at [expo.dev](https://expo.dev)

## 🚀 Installation

### 1. Create Project Directory

```bash
mkdir time-converter-app
cd time-converter-app
```

### 2. Initialize Expo Project

```bash
npx create-expo-app@latest . --template blank-typescript
```

### 3. Install Dependencies

```bash
npm install expo-linear-gradient lucide-react-native react-native-svg
```

### 4. Add Project Files

Create the following files in your project:

#### `App.tsx`
Copy the complete App.tsx code from the artifact above.

#### `styles.ts`
Copy the complete styles.ts code from the artifact above.

#### `app.json`
Replace the default with the app.json from the artifact above.

#### `tsconfig.json`
Use the tsconfig.json from the artifact above.

### 5. Project Structure

Your project should look like this:

```
time-converter-app/
├── App.tsx                 # Main application component
├── styles.ts               # StyleSheet definitions
├── app.json               # Expo configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Dependencies
├── assets/                # Images and icons
│   ├── icon.png          # App icon (1024x1024)
│   ├── adaptive-icon.png # Android adaptive icon
│   ├── splash.png        # Splash screen
│   └── favicon.png       # Web favicon
└── node_modules/          # Installed packages
```

## 🏃‍♂️ Running the App

### Development Mode (Expo Go)

1. **Start the development server:**
   ```bash
   npx expo start
   ```

2. **Run on your device:**
   - iOS: Scan the QR code with your iPhone camera
   - Android: Scan the QR code with the Expo Go app
   
3. **Run on simulator/emulator:**
   ```bash
   npx expo start --ios      # iOS Simulator (Mac only)
   npx expo start --android  # Android Emulator
   ```

### Hot Reload

The app supports hot reloading. Any changes you make will automatically refresh on your device!

## 📱 Building for Production

### Using EAS Build (Recommended)

1. **Install EAS CLI:**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo:**
   ```bash
   eas login
   ```

3. **Configure EAS:**
   ```bash
   eas build:configure
   ```

4. **Build for iOS:**
   ```bash
   eas build --platform ios
   ```

5. **Build for Android:**
   ```bash
   eas build --platform android
   ```

6. **Submit to App Stores:**
   ```bash
   eas submit --platform ios
   eas submit --platform android
   ```

### Local Builds

For iOS (Mac with Xcode required):
```bash
npx expo run:ios
```

For Android:
```bash
npx expo run:android
```

## 🎨 Customization

### Change App Name

Edit `app.json`:
```json
{
  "expo": {
    "name": "Your App Name",
    "slug": "your-app-slug"
  }
}
```

### Change Bundle Identifier

Edit `app.json`:
```json
{
  "expo": {
    "ios": {
      "bundleIdentifier": "com.yourcompany.yourapp"
    },
    "android": {
      "package": "com.yourcompany.yourapp"
    }
  }
}
```

### Add More Cities

Edit the `availableCities` array in `App.tsx`:
```typescript
const availableCities = [
  { city: 'Berlin', timezone: 'Europe/Berlin', offset: 1 },
  // Add more cities here
];
```

### Customize Colors

Modify gradient colors in `getGradientColors()` function in `App.tsx`.

## 📱 App Icons and Splash Screen

Create the following images in the `assets/` folder:

- **icon.png** - 1024x1024 px (App icon)
- **adaptive-icon.png** - 1024x1024 px (Android adaptive icon)
- **splash.png** - 1242x2436 px (Splash screen)
- **favicon.png** - 48x48 px (Web favicon)

Or use Expo's icon generator:
```bash
npx expo install expo-asset
```

## 🐛 Troubleshooting

### "Cannot find module" errors
```bash
npm install
npx expo start --clear
```

### Metro bundler issues
```bash
rm -rf node_modules
npm install
npx expo start --clear
```

### iOS build issues
```bash
cd ios
pod install
cd ..
```

### Android build issues
```bash
cd android
./gradlew clean
cd ..
```

## 📚 Tech Stack

- **React Native** - Mobile framework
- **Expo** - Development platform
- **TypeScript** - Type safety
- **expo-linear-gradient** - Gradient backgrounds
- **lucide-react-native** - Beautiful icons
- **React Native Animated API** - Smooth animations

## 🔑 Key Features Explained

### Swipe Gestures
Uses `PanResponder` for smooth left-swipe gestures to reveal actions.

### Time Zone Calculations
Handles UTC offsets, day boundaries, and daylight saving time automatically.

### Calendar Integration
Generates proper calendar URLs for Google, Outlook, and Apple Calendar with all time zones included.

### Persistent Data
Currently uses in-memory state. For production, consider:
- AsyncStorage (local persistence)
- Firebase/Supabase (cloud sync)
- SQLite (relational data)

## 📄 License

MIT License - Feel free to use for personal or commercial projects.

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a pull request.

## 📞 Support

For issues or questions:
- Open a GitHub issue
- Contact: support@yourapp.com

## 🎉 Deployment Checklist

Before deploying to production:

- [ ] Update app name in `app.json`
- [ ] Change bundle identifiers
- [ ] Add proper app icons and splash screen
- [ ] Test on both iOS and Android devices
- [ ] Set up error tracking (Sentry, Bugsnag)
- [ ] Configure analytics (Firebase, Amplitude)
- [ ] Add privacy policy and terms of service
- [ ] Test calendar integrations thoroughly
- [ ] Optimize app size and performance
- [ ] Test on different screen sizes
- [ ] Submit to App Store and Google Play

## 🚀 Quick Start Summary

```bash
# 1. Create project
npx create-expo-app@latest time-converter-app --template blank-typescript
cd time-converter-app

# 2. Install dependencies
npm install expo-linear-gradient lucide-react-native react-native-svg

# 3. Add App.tsx and styles.ts files (copy from artifacts)

# 4. Update app.json (copy from artifact)

# 5. Run the app
npx expo start

# 6. Scan QR code with Expo Go app on your phone
```

Enjoy your fully functional Time Converter & World Clock app! 🌍⏰
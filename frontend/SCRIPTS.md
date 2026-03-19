# Available Scripts

## Development Scripts

### `npm start`
Starts the Expo development server. You'll be prompted to choose which platform to develop for (web, iOS, or Android).

### `npm run web`
Runs the app in a web browser with hot reload. Perfect for web development.

### `npm run web:clean`
Runs the web app with cache cleared. Use this when you have persistent caching issues or the app isn't updating.

### `npm run ios`
Runs the app in the iOS simulator. Requires a Mac with Xcode installed.

### `npm run android`
Runs the app in the Android emulator. Requires Android Studio or an Android emulator configured.

## Building Scripts

### `npm run prebuild`
Generates native iOS and Android project files. This is required before building native apps. The `--clean` flag removes existing native files before regenerating.

### `npm run build:ios`
Builds the iOS app for production using EAS Build service. Requires:
- Apple Developer account
- EAS CLI account configured

### `npm run build:android`
Builds the Android app for production using EAS Build service. Requires:
- Google Play Developer account (optional, for publishing)
- EAS CLI account configured

### `npm run build:web`
Exports the web app as a static build ready for deployment. Output goes to `dist/` folder.

### `npm run build`
Builds all platforms (iOS, Android, and web) using EAS Build service. This is a convenience script for building everything at once.

## Code Quality Scripts

### `npm run type-check`
Checks TypeScript for type errors without running the app. Useful for catching errors before testing.

### `npm run lint`
Lints the code using ESLint rules configured in `eslint.config.js`. Shows style and quality issues.

### `npm run lint:fix`
Runs the linter with auto-fix enabled. Automatically fixes resolvable linting issues.

## Maintenance Scripts

### `npm run reset-project`
Completely resets the project. This:
- Clears all generated files and cache
- Removes native builds
- Resets node_modules if needed

Use this when you have persistent issues that can't be solved by clearing cache alone.

## Quick Tips

- **For local development:** Use `npm run web` (fastest) or `npm start`
- **Before committing:** Run `npm run lint:fix` to fix code style
- **Before building:** Run `npm run type-check` to catch errors
- **For production releases:** Use `npm run build:ios` or `npm run build:android`

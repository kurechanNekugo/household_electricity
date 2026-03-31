# Power Calculate App

Power Calculate App is an Expo / React Native app for reviewing household electricity usage on Android. It imports power-company CSV or ZIP files, stores 30-minute usage slots locally in SQLite, and lets you inspect the data through monthly, daily, and time-of-day views.

## Features

- Manual import for `CSV` and `ZIP`
- CSV decoding for both `CP932` and `UTF-8`
- Local storage of 30-minute usage slots in `SQLite`
- Monthly dashboard with current usage, previous-month comparison, and billing match status
- Daily usage trend chart with highest and lowest usage days
- Time-of-day analysis with average 30-minute slots, average hourly profile, daily heatmap, and coverage summary
- Billing breakdown editor for base fee, energy fee, fuel adjustment, renewable surcharge, other adjustments, and billed total
- Difference check between calculated and billed totals
- Re-import flow that can overwrite conflicting existing values

## Screens

- `Overview`: Monthly usage summary, previous-month comparison, billing reconciliation
- `Daily Curve`: Daily trend and highest / lowest usage days
- `Load Map`: Slot profile, hourly profile, heatmap, and coverage summary
- `Billing`: Billing breakdown input and save flow
- `Import`: File selection, import results, and error list

## Expected Input Format

The importer expects a usage CSV with 48 time slots per day.

- Column 1: usage date in `YYYYMMDD`
- Columns 2-49: 48 half-hour usage values
- Row 2: coverage period metadata
- Row 4 onward: daily detail rows
- ZIP imports process every CSV file found inside the archive

Import behavior:

- Inserts records when `date + slot_index` does not exist yet
- Skips duplicates when the value matches
- Marks duplicates with different values as conflicts
- Allows overwriting conflicts on re-import

## Setup

```bash
npm install
npm run android
```

To start only the development server:

```bash
npm start
```

## Tests

```bash
npm test -- --runInBand
```

```bash
npm run typecheck
```

Current automated coverage includes:

- Date parsing
- Import month selection behavior
- Conflict overwrite flow
- Billing form reset on month change
- Time-profile and coverage aggregation logic

## Tech Stack

- Expo 54
- React 19
- React Native 0.81
- TypeScript
- `expo-sqlite`
- `expo-document-picker`
- `react-native-chart-kit`

## Data Storage

- Usage data is stored in local `SQLite`
- Database filename: `power_calculate.db`
- Billing breakdowns and import history are stored in the same database

Main tables:

- `usage_slots`
- `invoice_breakdowns`
- `import_histories`

## GitHub Publishing

This project now includes a `.gitignore` suitable for publishing the source without local build artifacts, SQLite data, or Expo cache files.

Recommended publish flow:

```bash
git init
git add .
git commit -m "Initial release"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

Before pushing:

- Verify no real usage CSV / ZIP files are present in the project directory
- Verify no local SQLite database file is present
- Review `app.json` and change `android.package` if you want a different permanent package ID

Current Android package ID:

- `com.konko.powercalculate`

## Installing On Your Phone

For quick testing:

```bash
npx expo start
```

Then open the project from Expo Go on your Android phone.

For a standalone installable build:

1. Install EAS CLI: `npm install -g eas-cli`
2. Log in to Expo: `eas login`
3. Configure the project once: `eas build:configure`
4. Build an APK for direct install: `eas build --platform android --profile preview`
5. Download the generated APK and install it on your phone

For Play Store style release builds:

```bash
eas build --platform android --profile production
```

That profile produces an Android App Bundle (`.aab`).

## Current Limitations

- The current Expo setup targets `android`
- Automatic invoice PDF parsing is not implemented
- Cloud sync is not implemented
- The importer assumes a specific CSV layout

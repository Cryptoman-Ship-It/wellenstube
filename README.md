# Wellenstube

Warme, seniorenfreundliche Begleiterin für Wellensittich-Halterinnen und -Halter.  
Warm, senior-friendly companion app for budgie owners.

**Noch nicht veröffentlicht. / Not published yet.**  
Eine Store- oder Web-Veröffentlichung braucht die ausdrückliche Freigabe der Inhaberin bzw. des Inhabers.  
Store or web publication requires explicit owner approval.

## Deutsch

Wellenstube ist eine offline-fähige Progressive Web App auf Deutsch. Es gibt kein Konto, kein Tracking und keine Werbung. Alle Vogel-Daten, Fotos und Checklisten bleiben lokal auf dem Gerät.

### Lokal starten

```bash
npm install
npm run icons
npm run dev
```

Dann im Browser die angezeigte Adresse öffnen.

### Prüfen und bauen

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

`npm run build` erzeugt die fertige Web-App im Ordner `dist`.

### Später mit Capacitor für Android und iOS/Mac

Die Capacitor-Grundlage liegt schon im Projekt:

- `appId`: `de.cryptomanxgames.wellenstube`
- `appName`: `Wellenstube`
- `webDir`: `dist`

```bash
npm run build
npx cap add android
npx cap add ios
npx cap sync
npx cap open android
npx cap open ios
```

Für iOS brauchst du einen Mac mit Xcode. Für Android brauchst du Android Studio.  
Bitte erst nach ausdrücklicher Freigabe veröffentlichen.

## English

Wellenstube is an offline-first German PWA. There is no login, tracking, or ads. Bird records, photos, and checklists stay on the device.

### Local development

```bash
npm install
npm run icons
npm run dev
```

### Check and build

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

### Wrap later with Capacitor

Capacitor is already configured (`de.cryptomanxgames.wellenstube`, `Wellenstube`, `dist`).

```bash
npm run build
npx cap add android
npx cap add ios
npx cap sync
```

Do not publish without explicit approval.

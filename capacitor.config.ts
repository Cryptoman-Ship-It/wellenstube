import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'de.cryptomanxgames.wellenstube',
  appName: 'Wellenstube',
  webDir: 'dist',
  backgroundColor: '#FAF8F4',
  ios: {
    contentInset: 'automatic',
    preferredContentMode: 'mobile',
  },
  android: {
    backgroundColor: '#FAF8F4',
  },
}

export default config

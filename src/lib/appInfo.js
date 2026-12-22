/**
 * Public links for the installable app.
 *
 * The site is hosted on GitHub Pages and the APK is attached to the latest
 * GitHub Release with the asset name `sumo.apk`.
 */
export const APP_URL = 'https://krishna-sys120.github.io/sumo/'
export const DOWNLOAD_PAGE_URL = 'https://krishna-sys120.github.io/sumo/download'
export const APK_URL =
  'https://github.com/krishna-sys120/sumo/releases/latest/download/sumo.apk'
export const RELEASES_URL = 'https://github.com/krishna-sys120/sumo/releases'

export const isStandalone = () =>
  (typeof window !== 'undefined' &&
    window.matchMedia('(display-mode: standalone)').matches) ||
  window.navigator.standalone === true

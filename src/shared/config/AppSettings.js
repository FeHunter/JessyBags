const freeze = value => Object.freeze(value)

/** Configuração pública e não secreta, única para a aplicação cliente. */
export const APP_SETTINGS = freeze({
  app: freeze({
    name: 'La Lune Brechó',
  }),
  storage: freeze({
    imagesBucket: 'storeTest_Images',
  }),
  firebase: freeze({
    apiKey: 'AIzaSyAMB6tOUDDyqulGoJoOLIYS-a9i_m5RoNw',
    authDomain: 'lalunejessybags.firebaseapp.com',
    databaseURL: 'https://lalunejessybags-default-rtdb.firebaseio.com',
    projectId: 'lalunejessybags',
    storageBucket: 'lalunejessybags.appspot.com',
    messagingSenderId: '748327107861',
    appId: '1:748327107861:web:10f2069491cf20ca1c3d1c',
    measurementId: 'G-GWE32ZBL62',
  }),
  privacy: freeze({
    cookieConsentStorageKey: 'lalune:cookie-consent',
    legacyCookieConsentStorageKeys: freeze(['null']),
    cookieConsentTerms: `Utilizamos cookies e armazenamento local para garantir o funcionamento do site.
Ao aceitar os recursos opcionais, você nos ajuda a personalizar sua experiência, lembrar suas preferências e melhorar nossos serviços.
Você pode alterar sua escolha a qualquer momento.`,
  }),
})

export function getCookieConsent() {
  if (typeof localStorage === 'undefined') return null
  const { cookieConsentStorageKey, legacyCookieConsentStorageKeys } = APP_SETTINGS.privacy
  const saved = localStorage.getItem(cookieConsentStorageKey)
  if (saved) return saved

  const legacyKey = legacyCookieConsentStorageKeys.find(key => localStorage.getItem(key))
  if (!legacyKey) return null
  const legacyValue = localStorage.getItem(legacyKey)
  localStorage.setItem(cookieConsentStorageKey, legacyValue)
  return legacyValue
}

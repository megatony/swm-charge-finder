// UI strings for the static pages. English is the default. Keys and comments stay in English.

export const LANGS = ['en', 'tr'];
export const LANG_STORAGE_KEY = 'swm-lang';

export const STRINGS = {
  en: {
    metaTitle: 'SWM Charge Finder',
    metaDescription: 'Find a free SWM (Stadtwerke München) EV charger for any electric car, see it on an OpenStreetMap map, get told when a busy one frees up, and navigate there with one tap.',
    title: 'SWM Charge Finder',
    tagline: 'Free Stadtwerke München chargers for any EV · on the map, right now',
    find: '⚡ Navigate to nearest charger',
    enterLocation: '✍️ Enter location',
    fastOnly: '🚀 Fast only (≥ 50 kW)',
    showFull: '🟠 Also show full stations',
    addressPlaceholder: 'Address or coordinates, e.g. 48.137, 11.575',
    addressLabel: 'Address or coordinates',
    search: 'Search',
    language: 'Language',

    footerStationsLead: 'Station data:',
    footerStationsMid: '© Bundesnetzagentur.de (as of 1 Sep 2026), licensed under',
    footerStationsEnd: '. Modified: filtered to SWM-operated sites, misplaced coordinates cleaned.',
    footerAddressLead: 'Address search:',
    footerAddressMid: ', ©',
    osmContributors: 'OpenStreetMap contributors',
    footerAddressEnd: '. Map tiles © OpenStreetMap, rendered with Leaflet. Routes open in the navigation app you choose. Distances are straight-line.',
    footerLiveLead: 'Live availability:',
    footerLiveRest: '(Open ChargePoint DataBase). Available counts as free, charging or blocked as occupied, out of order or unknown as unavailable. Alerts are checked by this page about once a minute while it is open. Independent project, not affiliated with SWM.',
    footerSource: 'Source on GitHub',

    searchingNear: 'Searching near {where}…',
    checkingFree: 'Checking which chargers are free near {where}…',
    gettingLocation: 'Getting your location…',
    lookingUp: 'Looking up address…',
    fastOnlyStatus: 'fast chargers only',
    freeOnlyStatus: 'full stations hidden',
    liveAttribution: 'live · MobiData BW / e-clearing.net',
    newestStatus: 'newest status {when}',
    justNow: 'just now',
    minutesAgo: '{n} min ago',
    hoursAgo: '{n} h ago',
    statusChanged: 'status changed {when}',

    freeNow: 'Free now',
    availabilityUnknown: 'availability unknown',
    countFree: '{n} free',
    countOccupied: '{n} occupied',
    countUnavailable: '{n} unavailable',
    upToKw: 'up to {kw} kW',
    chargePoint: '{n} charge point',
    chargePoints: '{n} charge points',
    meters: '{n} m',
    kilometers: '{n} km',
    navigate: 'Navigate ➜',
    go: 'Go ➜',
    connector: '{count}× {label} · {kw} kW',
    plugType2: 'Type 2',
    plugType2Cable: 'Type 2 (tethered cable)',
    plugCcs: 'CCS',
    plugChademo: 'CHAdeMO',
    plugSchuko: 'Schuko',

    plugLabel: 'Your plug',
    plugAny: 'Any',
    navAppLabel: 'Open routes in',
    navGoogle: 'Google Maps',
    navApple: 'Apple Maps',
    navWaze: 'Waze',
    navOsm: 'OpenStreetMap',
    navGeo: 'Default map app (geo:)',
    mapLabel: 'Map of charging stations',
    youAreHere: 'You are here',
    mapHint: 'Tap a dot on the map for details.',
    showingOnMap: '{n} on the map',

    watch: '🔔 Notify me when free',
    unwatch: '🔕 Stop alert',
    watching: 'Alerts',
    watchingHint: 'Keep this page open. It checks about once a minute and alerts you as soon as a point is free (alerts expire after 4 hours).',
    watchAdded: 'You’ll be alerted when {address} has a free point.',
    watchLimit: 'You can watch up to {n} stations at a time.',
    watchNoNotify: 'Browser notifications are off, so the alert will show on this page with a sound.',
    watchChecking: 'checking…',
    watchLastChecked: 'checked {when}',
    watchFreeTitle: '⚡ Charger free: {address}',
    watchFreeBody: '{n} point(s) free now at {address}.',
    watchCheckFailed: 'couldn’t check (live data unavailable)',
    dismiss: 'Close',

    nearestChargers: 'Nearest chargers',
    nearestFree: 'Nearest chargers with a free point',
    noneFound: 'No matching charger found',
    noneFree: 'No free SWM charge point nearby right now. Turn on “Also show full stations” to pick one and get an alert when it frees up.',
    tryFastOff: 'Try turning off “Fast only”.',
    noneNearby: 'No SWM charger nearby.',

    loadFailed: 'Couldn’t load charger data ({message}). Check your connection and try again.',
    noGeo: 'This browser can’t share your location. Enter an address or coordinates instead.',
    geoDenied: 'Location access was denied. Allow location for this site in the browser settings, or enter an address below.',
    geoTimeout: 'Getting your location timed out. Try again, or enter an address below.',
    geoFailed: 'Couldn’t get your location ({message}). Enter an address below.',
    addressNotFound: 'Address not found. Try adding the city, e.g. “Leopoldstr. 81, München”.',
    addressFailed: 'Address search failed. Check your connection or enter coordinates.',
    liveDown: 'Live availability is unavailable right now, so free and occupied can’t be shown. Listing the nearest chargers instead.',

    cbTitle: 'Tesla sign-in · SWM Charge Finder',
    cbHeading: 'Tesla authorization code',
    cbInstructions: 'Your code is below. Copy it and send it back to Grok Bot to finish connecting your car.',
    cbCopy: 'Copy code',
    cbCopied: 'Copied ✓',
    cbNoCode: '(no code)',
    cbMissing: 'No ?code= parameter found in the URL.',
    cbError: 'Error: {detail}',
    cbState: 'state: {state}',
  },
  tr: {
    metaTitle: 'SWM Şarj Bulucu',
    metaDescription: 'Her elektrikli araç için boş SWM (Stadtwerke München) şarj noktasını bulun, OpenStreetMap haritasında görün, dolu bir istasyon boşalınca haber alın ve tek dokunuşla yol tarifi açın.',
    title: 'SWM Şarj Bulucu',
    tagline: 'Her elektrikli araç için boş Stadtwerke München şarjları · haritada, şu an',
    find: '⚡ En yakın şarja yol tarifi',
    enterLocation: '✍️ Konum gir',
    fastOnly: '🚀 Yalnızca hızlı (≥ 50 kW)',
    showFull: '🟠 Dolu istasyonları da göster',
    addressPlaceholder: 'Adres veya koordinat, örn. 48.137, 11.575',
    addressLabel: 'Adres veya koordinat',
    search: 'Ara',
    language: 'Dil',

    footerStationsLead: 'İstasyon verisi:',
    footerStationsMid: '© Bundesnetzagentur.de (1 Eylül 2026 itibarıyla),',
    footerStationsEnd: ' lisansı altındadır. Değişiklik: yalnızca SWM’nin işlettiği istasyonlar bırakıldı, yanlış konumlu kayıtlar temizlendi.',
    footerAddressLead: 'Adres araması:',
    footerAddressMid: ', ©',
    osmContributors: 'OpenStreetMap katkıda bulunanlar',
    footerAddressEnd: '. Harita karoları © OpenStreetMap, Leaflet ile çizilir. Rotalar seçtiğiniz navigasyon uygulamasında açılır. Mesafeler kuş uçuşudur.',
    footerLiveLead: 'Anlık doluluk:',
    footerLiveRest: '(Open ChargePoint DataBase). Müsait olanlar boş, şarj edilen veya bloke olanlar dolu, arızalı ya da durumu bilinmeyenler kullanılamaz sayılır. Bildirimler, sayfa açıkken yaklaşık dakikada bir kontrol edilir. SWM ile bağlantısı olmayan bağımsız bir projedir.',
    footerSource: 'Kaynak kodu GitHub’da',

    searchingNear: '{where} yakınında aranıyor…',
    checkingFree: '{where} yakınında hangi şarjların boş olduğu kontrol ediliyor…',
    gettingLocation: 'Konumunuz alınıyor…',
    lookingUp: 'Adres aranıyor…',
    fastOnlyStatus: 'yalnızca hızlı şarj',
    freeOnlyStatus: 'dolu istasyonlar gizli',
    liveAttribution: 'canlı · MobiData BW / e-clearing.net',
    newestStatus: 'en son durum {when}',
    justNow: 'az önce',
    minutesAgo: '{n} dk önce',
    hoursAgo: '{n} saat önce',
    statusChanged: 'durum {when} değişti',

    freeNow: 'Şimdi boş',
    availabilityUnknown: 'doluluk bilinmiyor',
    countFree: '{n} boş',
    countOccupied: '{n} dolu',
    countUnavailable: '{n} kullanılamaz',
    upToKw: 'en fazla {kw} kW',
    chargePoint: '{n} şarj noktası',
    chargePoints: '{n} şarj noktası',
    meters: '{n} m',
    kilometers: '{n} km',
    navigate: 'Yol tarifi ➜',
    go: 'Git ➜',
    connector: '{count}× {label} · {kw} kW',
    plugType2: 'Tip 2',
    plugType2Cable: 'Tip 2 (sabit kablo)',
    plugCcs: 'CCS',
    plugChademo: 'CHAdeMO',
    plugSchuko: 'Schuko',

    plugLabel: 'Soketiniz',
    plugAny: 'Hepsi',
    navAppLabel: 'Rotayı aç',
    navGoogle: 'Google Haritalar',
    navApple: 'Apple Haritalar',
    navWaze: 'Waze',
    navOsm: 'OpenStreetMap',
    navGeo: 'Varsayılan harita uygulaması (geo:)',
    mapLabel: 'Şarj istasyonları haritası',
    youAreHere: 'Buradasınız',
    mapHint: 'Ayrıntılar için haritadaki bir noktaya dokunun.',
    showingOnMap: 'haritada {n} istasyon',

    watch: '🔔 Boşalınca haber ver',
    unwatch: '🔕 Bildirimi kapat',
    watching: 'Bildirimler',
    watchingHint: 'Bu sayfayı açık tutun. Yaklaşık dakikada bir kontrol eder ve bir nokta boşalır boşalmaz haber verir (bildirimler 4 saat sonra sona erer).',
    watchAdded: '{address} boşalınca haber verilecek.',
    watchLimit: 'Aynı anda en fazla {n} istasyonu takip edebilirsiniz.',
    watchNoNotify: 'Tarayıcı bildirimleri kapalı; uyarı bu sayfada sesli olarak gösterilecek.',
    watchChecking: 'kontrol ediliyor…',
    watchLastChecked: '{when} kontrol edildi',
    watchFreeTitle: '⚡ Şarj boşaldı: {address}',
    watchFreeBody: '{address} adresinde şu an {n} nokta boş.',
    watchCheckFailed: 'kontrol edilemedi (canlı veri yok)',
    dismiss: 'Kapat',

    nearestChargers: 'En yakın şarjlar',
    nearestFree: 'Boş noktası olan en yakın şarjlar',
    noneFound: 'Uygun şarj bulunamadı',
    noneFree: 'Yakında şu an boş bir SWM şarj noktası yok. Birini seçip boşalınca haber almak için “Dolu istasyonları da göster”i açın.',
    tryFastOff: '“Yalnızca hızlı” filtresini kapatmayı deneyin.',
    noneNearby: 'Yakında SWM şarjı yok.',

    loadFailed: 'Şarj verisi yüklenemedi ({message}). Bağlantınızı kontrol edip yeniden deneyin.',
    noGeo: 'Bu tarayıcı konumunuzu paylaşamıyor. Bunun yerine bir adres veya koordinat girin.',
    geoDenied: 'Konum izni reddedildi. Tarayıcı ayarlarından bu siteye konum izni verin veya aşağıya bir adres girin.',
    geoTimeout: 'Konum alınırken zaman aşımı oldu. Yeniden deneyin veya aşağıya bir adres girin.',
    geoFailed: 'Konumunuz alınamadı ({message}). Aşağıya bir adres girin.',
    addressNotFound: 'Adres bulunamadı. Şehri de yazmayı deneyin, örneğin “Leopoldstr. 81, München”.',
    addressFailed: 'Adres araması başarısız oldu. Bağlantınızı kontrol edin veya koordinat girin.',
    liveDown: 'Anlık doluluk şu an kullanılamıyor, bu yüzden boş ve dolu bilgisi gösterilemiyor. Bunun yerine en yakın şarjlar listeleniyor.',

    cbTitle: 'Tesla girişi · SWM Şarj Bulucu',
    cbHeading: 'Tesla yetkilendirme kodu',
    cbInstructions: 'Kodunuz aşağıda. Aracınızı bağlamayı tamamlamak için kopyalayıp Grok Bot’a gönderin.',
    cbCopy: 'Kodu kopyala',
    cbCopied: 'Kopyalandı ✓',
    cbNoCode: '(kod yok)',
    cbMissing: 'Adreste ?code= parametresi yok.',
    cbError: 'Hata: {detail}',
    cbState: 'state: {state}',
  },
};

/** BCP 47 tag used for Intl number and date formatting. */
export function localeTag(lang) {
  return lang === 'tr' ? 'tr-TR' : 'en-GB';
}

/**
 * Saved choice wins. Otherwise Turkish when the browser language starts with "tr".
 * Anything else, including a missing or unknown saved value, stays English.
 */
export function initialLang(stored, navigatorLanguage = '') {
  if (stored === 'en' || stored === 'tr') return stored;
  return String(navigatorLanguage || '').toLowerCase().startsWith('tr') ? 'tr' : 'en';
}

/** Look up a string and substitute {name} placeholders. Unknown languages fall back to English. */
export function translate(lang, key, vars = {}) {
  const table = STRINGS[lang] || STRINGS.en;
  const raw = table[key] ?? STRINGS.en[key] ?? key;
  return String(raw).replace(/\{(\w+)\}/g, (_, name) => (vars[name] == null ? '' : String(vars[name])));
}

export function formatNumber(lang, value, options) {
  return new Intl.NumberFormat(localeTag(lang), options).format(value);
}

export function formatDateTime(lang, date) {
  return new Intl.DateTimeFormat(localeTag(lang), {
    day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
  }).format(date);
}

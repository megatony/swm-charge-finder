// Zero-dependency tests: node test/test.js
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import {
  rank, haversineKm, plugLabels, normEvse, normStatus, statusBucket, parseOcpdb, matchLiveLocation,
  sameOperator, fetchOcpdbLocations, ocpdbLocationsUrl, searchRadiusM,
  plugKinds, pointsWithPlug, navUrl, NAV_APPS, pruneWatches, checkWatch, WATCH_TTL_MS, MAX_WATCHES,
} from '../public/core.js';
import { parseDynamic, getLiveStatus, liveSource, ocpdbHeaders } from '../lib/live.js';
import { nearest } from '../server.js';
import { STRINGS, LANGS, initialLang, translate, formatNumber, formatDateTime, localeTag } from '../public/i18n.js';

const stations = JSON.parse(readFileSync(new URL('../public/stations.json', import.meta.url))).stations;
const ocpdbJson = JSON.parse(readFileSync(new URL('./fixture-ocpdb-locations.json', import.meta.url)));
const MARIENPLATZ = { lat: 48.137, lng: 11.575 };
const tests = [];
const test = (name, fn) => tests.push([name, fn]);
let passed = 0;

test('en and tr dictionaries have the same keys and placeholders', () => {
  const placeholders = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
  const enKeys = Object.keys(STRINGS.en).sort();
  const trKeys = Object.keys(STRINGS.tr).sort();
  assert.deepEqual(LANGS, ['en', 'tr']);
  assert.deepEqual(trKeys, enKeys);
  assert.ok(enKeys.length > 40);
  for (const key of enKeys) {
    assert.equal(typeof STRINGS.en[key], 'string');
    assert.equal(typeof STRINGS.tr[key], 'string');
    assert.ok(STRINGS.en[key].length > 0 && STRINGS.tr[key].length > 0);
    assert.deepEqual(placeholders(STRINGS.tr[key]), placeholders(STRINGS.en[key]), key);
  }
  assert.equal(STRINGS.tr.freeNow, 'Şimdi boş');
  assert.equal(STRINGS.tr.showFull, '🟠 Dolu istasyonları da göster');
  assert.equal(translate('tr', 'countFree', { n: '2' }), '2 boş');
  assert.equal(translate('tr', 'countOccupied', { n: '1' }), '1 dolu');
  assert.equal(translate('tr', 'countUnavailable', { n: '1' }), '1 kullanılamaz');
  assert.equal(translate('tr', 'statusChanged', { when: '5 dk önce' }), 'durum 5 dk önce değişti');
  assert.equal(translate('en', 'missingKey'), 'missingKey');
});

test('language defaults to English and follows a Turkish browser only without a saved choice', () => {
  assert.equal(initialLang(null, 'en-GB'), 'en');
  assert.equal(initialLang(undefined, ''), 'en');
  assert.equal(initialLang(null, 'tr'), 'tr');
  assert.equal(initialLang(null, 'tr-TR'), 'tr');
  assert.equal(initialLang('tr', 'en-US'), 'tr');
  assert.equal(initialLang('en', 'tr-TR'), 'en');
  assert.equal(initialLang('de', 'tr-TR'), 'tr');
  assert.equal(localeTag('tr'), 'tr-TR');
  assert.equal(localeTag('en'), 'en-GB');
  assert.equal(formatNumber('tr', 1.5, { minimumFractionDigits: 1, maximumFractionDigits: 1 }), '1,5');
  assert.equal(formatNumber('en', 1.5, { minimumFractionDigits: 1, maximumFractionDigits: 1 }), '1.5');
  const when = new Date('2026-10-24T15:04:00Z');
  assert.match(formatDateTime('tr', when), /Eki/i);
  assert.match(formatDateTime('en', when), /Oct/);
});

test('haversine: Marienplatz -> Hauptbahnhof is about 1.2 km', () => {
  assert(Math.abs(haversineKm({ lat: 48.1374, lng: 11.5755 }, { lat: 48.1402, lng: 11.5600 }) - 1.19) < 0.1);
});

test('rank returns the 3 nearest stations sorted by distance', () => {
  const r = rank(stations, MARIENPLATZ, { onlyAvailable: false });
  assert.equal(r.length, 3);
  assert(r[0].distanceKm <= r[1].distanceKm && r[1].distanceKm <= r[2].distanceKm);
  assert.equal(r[0].live, false);
  assert.equal(r[0].freeCount, null);
});

test('minKw filter keeps only fast chargers', () => {
  const r = rank(stations, MARIENPLATZ, { minKw: 50, onlyAvailable: false });
  assert(r.length > 0 && r.every((s) => s.maxKw >= 50));
});

test('city-centre (Marienplatz) geocodes were removed from the data', () => {
  assert(stations.every((s) => !(Math.abs(s.lat - 48.137108) < 2e-4 && Math.abs(s.lng - 11.575382) < 2e-4)));
});

test('plug names are translated to English labels', () => {
  assert.deepEqual(plugLabels('AC Typ 2 Steckdose'), ['Type 2']);
  assert.deepEqual(plugLabels('AC Typ 2 Fahrzeugkupplung'), ['Type 2 (tethered cable)']);
  assert.deepEqual(plugLabels('DC Fahrzeugkupplung Typ Combo 2 (CCS); DC CHAdeMO'), ['CCS', 'CHAdeMO']);
  assert.equal(normEvse('DE*SWM*E000401'), 'DESWME000401');
});

const statusMap = parseDynamic(JSON.parse(readFileSync(new URL('./fixture-datex2-dynamic.json', import.meta.url))));

test('DATEX II dynamic feed is parsed into EVSE statuses', () => {
  assert.equal(statusMap.get('DESWME000402'), 'AVAILABLE');
  assert.equal(statusMap.get('DESWME000401'), 'CHARGING');
});

test('with a DATEX status map, only stations with a free point are returned', () => {
  const live = rank(stations, MARIENPLATZ, { statusMap });
  assert.equal(live.length, 1);
  assert.equal(live[0].address, 'Leopoldstr. gg. 81');
  assert.equal(live[0].freeCount, 1);
  assert.equal(live[0].occupiedCount, 1);
});

test('status buckets: free, occupied, unavailable', () => {
  assert.equal(statusBucket(normStatus('AVAILABLE')), 'free');
  assert.equal(statusBucket(normStatus('CHARGING')), 'occupied');
  assert.equal(statusBucket(normStatus('BLOCKED')), 'occupied');
  assert.equal(statusBucket(normStatus('RESERVED')), 'occupied');
  assert.equal(normStatus('OUTOFORDER'), 'OUT_OF_ORDER');
  assert.equal(statusBucket(normStatus('OUTOFORDER')), 'unavailable');
  assert.equal(statusBucket(normStatus('UNKNOWN')), 'unavailable');
  assert.equal(statusBucket(normStatus('INOPERATIVE')), 'unavailable');
  assert.equal(sameOperator('SWM Versorgungs GmbH', 'SWM Mobilität GmbH'), true);
  assert.equal(sameOperator('SWM Versorgungs GmbH', 'Ionity GmbH'), false);
});

const ocpdbLocations = parseOcpdb(ocpdbJson);

test('OCPDB fixture drops REMOVED points and keeps coordinates', () => {
  assert.equal(ocpdbLocations.length, 5);
  const tal = ocpdbLocations.find((l) => l.points.some((p) => p.id === 'CO_1001'));
  assert.deepEqual(tal.points.map((p) => p.status), ['CHARGING', 'BLOCKED']);
  assert.equal(tal.operator, 'SWM Versorgungs GmbH');
  assert.equal(tal.lat, 48.135646);
  assert.equal(tal.lng, 11.580395);
});

test('OCPDB locations match the nearest same-operator site within 50 m', () => {
  const tal = stations.find((s) => s.address === 'Tal 36');
  const leo = stations.find((s) => s.address === 'Leopoldstr. gg. 81');
  const talHit = matchLiveLocation(tal, ocpdbLocations);
  const leoHit = matchLiveLocation(leo, ocpdbLocations);
  assert(talHit.distanceM < 1);
  assert.deepEqual(talHit.location.points.map((p) => p.id), ['CO_1001', 'CO_1002']);
  assert.deepEqual(leoHit.location.points.map((p) => p.id), ['CO_2001', 'CO_2002', 'CO_2003']);
  const north = { lat: tal.lat + 120 / 111320, lng: tal.lng, operator: tal.operator };
  assert.equal(matchLiveLocation(north, ocpdbLocations), null);
  assert.equal(matchLiveLocation({ ...tal, operator: 'Ionity GmbH' }, ocpdbLocations), null);
  assert.equal(matchLiveLocation(stations.find((s) => s.address === 'Pacellistr. 1a'), ocpdbLocations), null);
});

test('live ranking counts free / occupied / unavailable and can prefer a free station', () => {
  const nearTal = rank(stations, { lat: 48.135646, lng: 11.580395 }, { limit: 4, liveLocations: ocpdbLocations, onlyAvailable: false });
  assert.equal(nearTal[0].address, 'Tal 36');
  assert.equal(nearTal[0].freeCount, 0);
  assert.equal(nearTal[0].occupiedCount, 2);
  assert.equal(nearTal[0].unavailableCount, 0);
  assert.equal(nearTal[0].statusUpdated, '2026-10-23T20:00:00Z');

  const nearLeo = rank(stations, { lat: 48.16317, lng: 11.58655 }, { limit: 3, liveLocations: ocpdbLocations, onlyAvailable: false });
  assert.equal(nearLeo[0].address, 'Leopoldstr. gg. 81');
  assert.equal(nearLeo[0].freeCount, 1);
  assert.equal(nearLeo[0].occupiedCount, 0);
  assert.equal(nearLeo[0].unavailableCount, 2);
  assert.equal(nearLeo[0].statusUpdated, '2026-10-23T23:00:00Z');

  const freeOnly = rank(stations, MARIENPLATZ, { limit: 5, liveLocations: ocpdbLocations, onlyAvailable: true });
  assert.deepEqual(freeOnly.map((s) => s.address), ['Leopoldstr. gg. 81']);
  const listed = rank(stations, MARIENPLATZ, { limit: 8, liveLocations: ocpdbLocations, onlyAvailable: false });
  const pac = listed.find((s) => s.address === 'Pacellistr. 1a');
  assert.equal(pac.live, false);
  assert.equal(pac.freeCount, null);
});

test('hideFull drops only stations confirmed full and keeps unknown ones', () => {
  const opts = { limit: Infinity, liveLocations: ocpdbLocations, onlyAvailable: false };
  const all = rank(stations, MARIENPLATZ, opts);
  const shown = rank(stations, MARIENPLATZ, { ...opts, hideFull: true });
  assert.ok(all.some((s) => s.address === 'Tal 36' && s.live && s.freeCount === 0));
  assert.ok(!shown.some((s) => s.live && s.freeCount === 0));
  assert.ok(shown.some((s) => s.address === 'Leopoldstr. gg. 81' && s.freeCount === 1));
  assert.ok(shown.some((s) => !s.live), 'stations without live data stay visible');
  assert.equal(shown.length, all.filter((s) => !(s.live && s.freeCount === 0)).length);
});

test('plug filter works for any car: type2, ccs, chademo', () => {
  assert.deepEqual(plugKinds('AC Typ 2 Steckdose'), ['type2']);
  assert.deepEqual(plugKinds('AC Typ 2 Fahrzeugkupplung'), ['type2']);
  assert.deepEqual(plugKinds('DC Fahrzeugkupplung Typ Combo 2 (CCS); DC CHAdeMO'), ['ccs', 'chademo']);
  const mixed = [{ plug: 'AC Typ 2 Steckdose', kw: 22 }, { plug: 'DC Fahrzeugkupplung Typ Combo 2 (CCS)', kw: 150 }];
  assert.equal(pointsWithPlug(mixed, 'any').length, 2);
  assert.deepEqual(pointsWithPlug(mixed, 'ccs').map((p) => p.kw), [150]);
  for (const plug of ['type2', 'ccs', 'chademo']) {
    const res = rank(stations, MARIENPLATZ, { limit: 5, plug, onlyAvailable: false });
    assert.equal(res.length, 5, plug);
    assert.ok(res.every((s) => s.points.some((p) => plugKinds(p.plug).includes(plug))), plug);
  }
  // minKw applies to the chosen connector: a fast CCS site passes with ccs, a 22 kW-only site never does.
  const fastType2 = rank(stations, MARIENPLATZ, { limit: 20, plug: 'type2', minKw: 50, onlyAvailable: false });
  assert.equal(fastType2.length, 0);
  const fastCcs = rank(stations, MARIENPLATZ, { limit: 3, plug: 'ccs', minKw: 50, onlyAvailable: false });
  assert.equal(fastCcs.length, 3);
});

test('navigation links for several apps', () => {
  assert.deepEqual(NAV_APPS, ['google', 'apple', 'waze', 'osm', 'geo']);
  assert.match(navUrl(48.1, 11.5), /^https:\/\/www\.google\.com\/maps\/dir\/\?api=1&destination=48\.1,11\.5/);
  assert.match(navUrl(48.1, 11.5, 'apple'), /^https:\/\/maps\.apple\.com\/\?daddr=48\.1,11\.5/);
  assert.match(navUrl(48.1, 11.5, 'waze'), /^https:\/\/waze\.com\/ul\?ll=48\.1,11\.5&navigate=yes/);
  assert.match(navUrl(48.1, 11.5, 'osm'), /openstreetmap\.org\/directions.*48\.1%2C11\.5/);
  assert.equal(navUrl(48.1, 11.5, 'geo'), 'geo:48.1,11.5?q=48.1,11.5');
  const [s] = rank(stations, MARIENPLATZ, { limit: 1, navApp: 'waze', onlyAvailable: false });
  assert.match(s.navUrl, /^https:\/\/waze\.com/);
});

test('watches fire when a watched full station gets a free point', () => {
  const tal = stations.find((s) => s.address === 'Tal 36');
  const watch = { id: tal.id, lat: tal.lat, lng: tal.lng, operator: tal.operator, address: tal.address, since: Date.now() };
  const busy = checkWatch(watch, ocpdbLocations);
  assert.equal(busy.fire, false);
  assert.equal(busy.summary.occupied, 2);
  const freed = ocpdbLocations.map((l) => (l.address === 'Tal 36' && l.points.length > 1
    ? { ...l, points: l.points.map((p, i) => (i === 0 ? { ...p, status: 'AVAILABLE' } : p)) } : l));
  const now = checkWatch(watch, freed);
  assert.equal(now.fire, true);
  assert.equal(now.summary.free, 1);
  assert.deepEqual(checkWatch(watch, []), { fire: false, summary: null });
});

test('watches expire, de-duplicate and are capped', () => {
  const now = 1_000_000_000;
  const list = [
    { id: 'a', since: now - 1000 },
    { id: 'a', since: now - 2000 },
    { id: 'old', since: now - WATCH_TTL_MS - 1 },
    ...Array.from({ length: 8 }, (_, i) => ({ id: `n${i}`, since: now - 10_000 - i })),
  ];
  const kept = pruneWatches(list, now);
  assert.equal(kept.length, MAX_WATCHES);
  assert.equal(kept[0].id, 'a');
  assert.equal(kept[0].since, now - 1000);
  assert.ok(!kept.some((w) => w.id === 'old'));
  assert.deepEqual(pruneWatches(null), []);
});

test('search radius covers the requested neighbour and the OCPDB url is a located query', () => {
  const dists = stations.map((s) => haversineKm(MARIENPLATZ, s) * 1000).sort((a, b) => a - b);
  const radius = searchRadiusM(stations, MARIENPLATZ, { want: 3, padM: 0, minM: 0, maxM: 1e9 });
  assert.equal(radius, Math.ceil(dists[2]));
  const url = new URL(ocpdbLocationsUrl({ lat: 48.137, lng: 11.575, radiusM: 2000.4 }));
  assert.equal(url.origin + url.pathname, 'https://api.mobidata-bw.de/ocpdb/api/public/v1/locations');
  assert.equal(url.searchParams.get('source_uid'), 'datex2_e_clearing_net');
  assert.equal(url.searchParams.get('operator_name'), 'SWM');
  assert.equal(url.searchParams.get('lat'), '48.137');
  assert.equal(url.searchParams.get('lon'), '11.575');
  assert.equal(url.searchParams.get('radius'), '2000');
  assert.equal(url.searchParams.get('offset'), null);
});

test('OCPDB fetch follows pages, sends a User-Agent, and fails on HTTP errors', async () => {
  const seen = [];
  const removed = { operator: { name: 'SWM Versorgungs GmbH' }, coordinates: { lat: 48.1, lon: 11.5 }, evses: [{ evse_id: 'CO_X', status: 'REMOVED' }] };
  const kept = { operator: { name: 'SWM Versorgungs GmbH' }, coordinates: { lat: 48.2, lon: 11.6 }, evses: [{ evse_id: 'CO_2001', status: 'AVAILABLE', status_last_updated: '2026-10-23T23:00:00Z' }] };
  const fetchFn = async (url, opt) => {
    seen.push({ url, ua: opt.headers['User-Agent'] });
    const offset = new URL(url).searchParams.get('offset');
    if (!offset) return { ok: true, json: async () => ({ items: [removed], total_count: 2, next_offset: 1 }) };
    return { ok: true, json: async () => ({ items: [kept], total_count: 2 }) };
  };
  const locs = await fetchOcpdbLocations({ lat: 48.1, lng: 11.5, radiusM: 1000 }, { fetchFn, headers: ocpdbHeaders() });
  assert.equal(seen.length, 2);
  assert.match(seen[0].ua, /swm-charge-finder\/1\.0/);
  assert.match(seen[0].ua, /github\.com\/megatony\/swm-charge-finder/);
  assert.equal(new URL(seen[1].url).searchParams.get('offset'), '1');
  assert.equal(locs.length, 1);
  assert.equal(locs[0].points[0].id, 'CO_2001');
  await assert.rejects(
    () => fetchOcpdbLocations({ lat: 1, lng: 2, radiusM: 10 }, { fetchFn: async () => ({ ok: false, status: 503 }) }),
    /OCPDB HTTP 503/,
  );
});

test('ocpdb is the default live source and a location query is cached', async () => {
  assert.equal(liveSource({}), 'ocpdb');
  assert.equal(await getLiveStatus({ LIVE_SOURCE: 'none' }), null);
  let calls = 0;
  const fetchFn = async (url) => {
    calls++;
    assert.match(url, /source_uid=datex2_e_clearing_net/);
    assert.match(url, /operator_name=SWM/);
    return { ok: true, json: async () => ocpdbJson };
  };
  const query = { lat: 47.11, lng: 10.22, radiusM: 1500, fetchFn };
  const first = await getLiveStatus({ LIVE_SOURCE: 'ocpdb' }, query);
  const second = await getLiveStatus({ LIVE_SOURCE: 'ocpdb' }, { ...query, radiusM: 1400 });
  assert.equal(calls, 1);
  assert.equal(first.source, 'ocpdb');
  assert.equal(second.locations.length, 5);
  await getLiveStatus({ LIVE_SOURCE: 'ocpdb' }, { ...query, radiusM: 8000 });
  assert.equal(calls, 2);
  await getLiveStatus({ LIVE_SOURCE: 'ocpdb' }, { ...query, ttl: 0 });
  assert.equal(calls, 3);
  const file = await getLiveStatus({ LIVE_SOURCE: 'file', LIVE_FILE: new URL('./fixture-datex2-dynamic.json', import.meta.url).pathname });
  assert.equal(file.source, 'file');
  assert.equal(file.statusMap.get('DESWME000402'), 'AVAILABLE');
  await assert.rejects(() => getLiveStatus({ LIVE_SOURCE: 'ocpdb' }, {}), /requires lat and lng/);
  await assert.rejects(() => getLiveStatus({ LIVE_SOURCE: 'nope' }), /unknown LIVE_SOURCE/);
});

test('API nearest prefers a station with a free point and can run with live data off', async () => {
  const prevFetch = globalThis.fetch;
  const prev = process.env.LIVE_SOURCE;
  try {
    process.env.LIVE_SOURCE = 'none';
    const offline = await nearest(48.137, 11.575, 3, 0);
    assert.equal(offline.live, false);
    assert.equal(offline.liveSource, null);
    assert.equal(offline.results.length, 3);
    assert.equal(offline.results[0].freeCount, null);

    process.env.LIVE_SOURCE = 'ocpdb';
    globalThis.fetch = async () => ({ ok: true, json: async () => ocpdbJson });
    const live = await nearest(48.137, 11.575, 3, 0);
    assert.equal(live.live, true);
    assert.equal(live.liveSource, 'ocpdb');
    assert.equal(live.liveError, null);
    assert.equal(live.results[0].address, 'Leopoldstr. gg. 81');
    assert.equal(live.results[0].freeCount, 1);
    assert.ok(live.results.every((s) => s.freeCount > 0));
  } finally {
    globalThis.fetch = prevFetch;
    if (prev === undefined) delete process.env.LIVE_SOURCE;
    else process.env.LIVE_SOURCE = prev;
  }
});

for (const [name, fn] of tests) {
  await fn();
  passed++;
  console.log('✓', name);
}
console.log(`\nAll ${passed} tests passed.`);

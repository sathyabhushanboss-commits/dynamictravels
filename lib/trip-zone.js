// -----------------------------------------------------------------------
// Airport-zone rules: which trip type an "Airport Transfer" search is
// really priced as.
//
//   1. Pickup or drop in ANOTHER STATE (not Karnataka) → Outstation
//      (round trip, per-km + driver bata, toll/permit extra).
//   2. Road distance pickup → drop of 300 km or more → Outstation.
//   3. Otherwise, pickup or drop more than 50 km (straight line) from
//      Bengaluru city centre → Local (hourly / km package).
//   4. Otherwise → Airport Transfer (fixed airport fare).
//
// The state rule is checked first, so a place just across the border
// (e.g. Hosur, Tamil Nadu) is outstation even if it is within 50 km.
//
// Used by the home search form, the fleet booking popup and, server-side,
// by /api/distance and /api/book so the fare can't be gamed.
// -----------------------------------------------------------------------

export const BLR_CENTER = { lat: 12.9716, lng: 77.5946 };
export const AIRPORT_ZONE_KM = 50;
export const OUTSTATION_MIN_KM = 300;
export const HOME_STATE = 'Karnataka';

const STATES = [
  'Karnataka', 'Tamil Nadu', 'Kerala', 'Andhra Pradesh', 'Telangana', 'Goa',
  'Maharashtra', 'Puducherry', 'Pondicherry', 'Gujarat', 'Rajasthan', 'Madhya Pradesh',
  'Chhattisgarh', 'Odisha', 'Orissa', 'West Bengal', 'Bihar', 'Jharkhand',
  'Uttar Pradesh', 'Uttarakhand', 'Himachal Pradesh', 'Punjab', 'Haryana', 'Delhi',
  'Jammu and Kashmir', 'Ladakh', 'Assam', 'Sikkim', 'Meghalaya', 'Manipur', 'Mizoram',
  'Nagaland', 'Tripura', 'Arunachal Pradesh', 'Chandigarh', 'Lakshadweep',
  'Andaman and Nicobar Islands', 'Dadra and Nagar Haveli and Daman and Diu',
];

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z]/g, '');
const STATE_BY_NORM = new Map(STATES.map((s) => [norm(s), s]));

export function haversineKm(a, b) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export const kmFromBengaluru = (p) => haversineKm(BLR_CENTER, p);

// State named in an address like "Hosur, Krishnagiri, Tamil Nadu, 635109, India".
// Reads the comma-separated parts from the end, where the state sits, so a
// place called "Kerala Bhavan, Bengaluru, Karnataka" is still Karnataka.
export function stateFromAddress(address) {
  const parts = String(address || '').split(',').map((p) => p.trim()).reverse();
  for (const part of parts) {
    const hit = STATE_BY_NORM.get(norm(part));
    if (hit) return hit === 'Pondicherry' ? 'Puducherry' : hit === 'Orissa' ? 'Odisha' : hit;
  }
  return null;
}

// Server-side fallback when the address text has no state in it: ask
// OpenStreetMap which state the coordinates are in. Returns null on failure.
export async function stateFromCoords({ lat, lng }) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=5&addressdetails=1&lat=${lat}&lon=${lng}`,
      {
        headers: { Accept: 'application/json', 'User-Agent': 'cab-fare-calculator/1.0' },
        signal: controller.signal,
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return stateFromAddress(data?.address?.state) || data?.address?.state || null;
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

// Fill in the state for each { lat, lng, address? } place.
export async function resolveStates(places) {
  return Promise.all(
    places.map(async (p) => stateFromAddress(p.address) || (await stateFromCoords(p)))
  );
}

/**
 * Decide the real trip type for an airport search.
 * @param places  [{ lat, lng }]   pickup and drop
 * @param states  [string|null]    state of each place, same order
 * @param roadKm  one-way road distance pickup → drop
 * @returns { tripType: 'airport'|'local'|'outstation', maxKmFromBlr, otherState, roadKm, longDistance }
 */
export function classifyAirportTrip(places, states = [], roadKm = 0) {
  const maxKmFromBlr = Math.round(Math.max(0, ...places.map(kmFromBengaluru)));
  const otherState = states.find((s) => s && s !== HOME_STATE) || null;
  const longDistance = Number(roadKm) >= OUTSTATION_MIN_KM;
  let tripType = 'airport';
  if (otherState || longDistance) tripType = 'outstation';
  else if (maxKmFromBlr > AIRPORT_ZONE_KM) tripType = 'local';
  return { tripType, maxKmFromBlr, otherState, roadKm: Math.round(Number(roadKm) || 0), longDistance };
}

// Customer-facing explanation shown under the distance when the trip type
// was changed.
export function zoneNote(zone) {
  if (!zone || zone.tripType === 'airport') return '';
  if (zone.tripType === 'outstation' && !zone.otherState) {
    return `This route is ${zone.roadKm} km (${OUTSTATION_MIN_KM} km or more), so it is priced as an Outstation round trip (per km + driver bata, toll extra).`;
  }
  if (zone.tripType === 'outstation') {
    return `This route goes to ${zone.otherState}, outside Karnataka, so it is priced as an Outstation round trip (per km + driver bata, toll & permit extra).`;
  }
  return `This route goes about ${zone.maxKmFromBlr} km from Bengaluru, beyond our ${AIRPORT_ZONE_KM} km airport zone, so it is priced as a Local trip package.`;
}

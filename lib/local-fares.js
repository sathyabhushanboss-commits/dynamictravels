// Fare rows for the local (Hebbal) landing pages, read from the SAME live
// rate card the booking form uses (/admin/rates → lib/rates-store.js), so
// the prices shown here always match what customers are quoted.

import { getRatesData } from './rates-store';
import { DEFAULT_SETTINGS, DEFAULT_VEHICLES } from './default-rates';
import { formatINR } from './pricing';

export async function loadRates() {
  try {
    return await getRatesData();
  } catch (err) {
    console.error('[local-fares] falling back to default rates:', err?.message || err);
    return { vehicles: DEFAULT_VEHICLES, settings: DEFAULT_SETTINGS };
  }
}

export const gstLabel = (rates) => `${Math.round((rates.settings?.gstRate ?? 0.05) * 100)}% GST`;

// Ordered list of vehicle ids → only those that exist and are priced.
function pick(rates, ids) {
  return ids
    .map((id) => (rates.vehicles?.[id] ? { id, ...rates.vehicles[id] } : null))
    .filter(Boolean);
}

export function airportRows(rates) {
  return pick(rates, ['sedan', 'crysta', 'innova_hycross_hybrid', 'fortuner', 'tt_non_ac', 'tt_ac', 'urbania_9_seater', 'toyota_commuter'])
    .filter((v) => v.airport?.flat)
    .map((v) => ({ id: v.id, name: v.label, seats: v.seats, fare: `${formatINR(v.airport.flat)} fixed`, note: v.subLabel || '' }));
}

export function localRows(rates) {
  return pick(rates, ['sedan', 'crysta', 'innova_hycross_hybrid'])
    .filter((v) => v.local?.packages?.length)
    .map((v) => ({
      id: v.id,
      name: v.label,
      seats: v.seats,
      fare: v.local.packages.map((p) => `${p.hrs} hrs / ${p.km} km: ${formatINR(p.price)}`).join(' · '),
      note: `Extra km ${formatINR(v.local.extraKmRate)}/km · extra hour ${formatINR(v.local.extraHrRate)}/hr`,
    }));
}

export function oneWayRows(rates) {
  return pick(rates, ['sedan', 'crysta', 'innova_hycross_hybrid'])
    .filter((v) => v.oneWay)
    .map((v) => ({
      id: v.id,
      name: v.label,
      seats: v.seats,
      fare: `${formatINR(v.oneWay.ratePerKm)}/km (min ${v.oneWay.minKm} km)`,
      note: `Driver allowance ${formatINR(v.oneWay.da)}`,
    }));
}

export function outstationRows(rates, ids) {
  return pick(rates, ids)
    .filter((v) => v.outstation)
    .map((v) => ({
      id: v.id,
      name: v.label,
      seats: v.seats,
      fare: `${formatINR(v.outstation.ratePerKm)}/km (min ${v.outstation.minKmPerDay} km/day)`,
      note: `Driver bata ${formatINR(v.outstation.da)}/day`,
    }));
}

export function enquiryRows(rates) {
  return Object.entries(rates.vehicles || {})
    .filter(([, v]) => v.enquiryOnly)
    .map(([id, v]) => ({ id, name: v.label, seats: v.seats, fare: 'Quote on request', note: v.subLabel || '' }))
    .sort((a, b) => (a.seats || 0) - (b.seats || 0));
}

import type { MSO, ConvergenceEvent, SignalEvent } from '../types/mso';

/**
 * Detects when 2+ geographic signals from the same MSO converge:
 * - Within 90 days of each other
 * - Within ~50 miles (Haversine distance)
 * Returns the FIRST chronological convergence, not the strongest.
 */
export function detectConvergence(mso: MSO): ConvergenceEvent | null {
  const geographicSignals = mso.signal_events
    .filter(hasCoordinates)
    .sort((a, b) => dateToUtcMs(a.date) - dateToUtcMs(b.date));

  for (let endIndex = 1; endIndex < geographicSignals.length; endIndex += 1) {
    const endSignal = geographicSignals[endIndex];
    const endDateMs = dateToUtcMs(endSignal.date);

    for (let startIndex = 0; startIndex < endIndex; startIndex += 1) {
      const startSignal = geographicSignals[startIndex];
      const daysApart = Math.abs(endDateMs - dateToUtcMs(startSignal.date)) / MS_PER_DAY;

      if (daysApart > 90) {
        continue;
      }

      const milesApart = haversineMiles(
        startSignal.lat,
        startSignal.lon,
        endSignal.lat,
        endSignal.lon
      );

      if (milesApart <= 50) {
        return {
          mso_id: mso.id,
          mso_name: mso.name,
          date: endSignal.date,
          lat: (startSignal.lat + endSignal.lat) / 2,
          lon: (startSignal.lon + endSignal.lon) / 2,
          location_label: endSignal.location_label,
          signal_events: [startSignal, endSignal],
        };
      }
    }
  }

  return null;
}

/**
 * Filters signal events to only those with date <= scrub position.
 */
export function filterSignalsByDate(signals: SignalEvent[], scrubDate: Date): SignalEvent[] {
  const scrubDateMs = scrubDate.getTime();
  return signals.filter((signal) => dateToUtcMs(signal.date) <= scrubDateMs);
}

/**
 * Haversine distance between two lat/lon points in miles.
 */
export function haversineMiles(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3959; // Earth radius in miles
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function hasCoordinates(signal: SignalEvent): signal is SignalEvent & { lat: number; lon: number } {
  return typeof signal.lat === 'number' && typeof signal.lon === 'number';
}

function dateToUtcMs(date: string): number {
  return Date.parse(`${date}T00:00:00.000Z`);
}

import { describe, it, expect } from 'vitest';
import { detectConvergence, filterSignalsByDate } from './convergence';
import type { MSO, SignalEvent } from '../types/mso';

function makeMSO(signalEvents: SignalEvent[]): MSO {
  return {
    id: 'test-mso',
    name: 'Test MSO',
    specialty: 'Test',
    formation_date: '2020-01-01',
    hq_lat: 0,
    hq_lon: 0,
    hq_label: 'Test City',
    signal_events: signalEvents,
    editorial_summary: 'Test summary',
  };
}

function makeSignal(
  type: SignalEvent['type'],
  date: string,
  lat?: number,
  lon?: number
): SignalEvent {
  return {
    type,
    date,
    lat,
    lon,
    location_label: lat !== undefined ? 'Test Metro' : 'National',
    source_url: 'https://example.com/source',
    description: 'Test signal',
  };
}

describe('detectConvergence', () => {
  it('returns null when fewer than 2 geographic signals exist', () => {
    const mso = makeMSO([makeSignal('vertical_concentration', '2020-01-01')]);
    expect(detectConvergence(mso)).toBeNull();
  });

  it('returns null when 2 signals are more than 90 days apart', () => {
    const mso = makeMSO([
      makeSignal('pe_operating_partner_hire', '2020-01-01', 32.7767, -96.7970),
      makeSignal('sos_entity_formation', '2020-05-01', 32.7767, -96.7970),
    ]);
    expect(detectConvergence(mso)).toBeNull();
  });

  it('returns null when 2 signals are within 90 days but more than 50 miles apart', () => {
    const mso = makeMSO([
      makeSignal('pe_operating_partner_hire', '2020-01-01', 32.7767, -96.7970),
      makeSignal('sos_entity_formation', '2020-02-01', 30.2672, -97.7431),
    ]);
    expect(detectConvergence(mso)).toBeNull();
  });

  it('returns a ConvergenceEvent when 2 signals are within 90 days AND 50 miles', () => {
    const mso = makeMSO([
      makeSignal('pe_operating_partner_hire', '2020-01-01', 32.7767, -96.7970),
      makeSignal('sos_entity_formation', '2020-02-15', 32.7767, -96.7970),
    ]);
    const result = detectConvergence(mso);
    expect(result).not.toBeNull();
    expect(result!.mso_id).toBe('test-mso');
    expect(result!.signal_events).toHaveLength(2);
    expect(result!.lat).toBeCloseTo(32.7767, 4);
    expect(result!.lon).toBeCloseTo(-96.7970, 4);
  });

  it('uses the latest signal date as the convergence date', () => {
    const mso = makeMSO([
      makeSignal('pe_operating_partner_hire', '2020-01-01', 32.7767, -96.7970),
      makeSignal('sos_entity_formation', '2020-02-15', 32.7767, -96.7970),
    ]);
    const result = detectConvergence(mso);
    expect(result!.date).toBe('2020-02-15');
  });

  it('returns the FIRST convergence chronologically', () => {
    const mso = makeMSO([
      makeSignal('pe_operating_partner_hire', '2020-01-01', 32.7767, -96.7970),
      makeSignal('sos_entity_formation', '2020-02-15', 32.7767, -96.7970),
      makeSignal('rcm_job_posting_cluster', '2020-03-01', 32.7767, -96.7970),
    ]);
    const result = detectConvergence(mso);
    expect(result!.date).toBe('2020-02-15');
  });

  it('ignores non-geographic signals in convergence detection', () => {
    const mso = makeMSO([
      makeSignal('vertical_concentration', '2020-01-01'),
      makeSignal('sos_entity_formation', '2020-02-15', 32.7767, -96.7970),
    ]);
    expect(detectConvergence(mso)).toBeNull();
  });

  it('handles agilon health — cross-metro rejection', () => {
    const mso = makeMSO([
      makeSignal('pe_operating_partner_hire', '2015-04-15', 40.7128, -74.0060),
      makeSignal('rcm_job_posting_cluster', '2016-08-01', 33.7701, -118.1937),
    ]);
    expect(detectConvergence(mso)).toBeNull();
  });

  it('handles agilon health — same-metro convergence', () => {
    const mso = makeMSO([
      makeSignal('rcm_job_posting_cluster', '2016-08-01', 33.7701, -118.1937),
      makeSignal('sos_entity_formation', '2016-10-04', 33.7701, -118.1937),
    ]);
    const result = detectConvergence(mso);
    expect(result).not.toBeNull();
    expect(result!.date).toBe('2016-10-04');
  });

  it('handles GI Alliance v2 convergence (Sep 15)', () => {
    const mso = makeMSO([
      makeSignal('pe_operating_partner_hire', '2018-09-15', 32.7767, -96.7970),
      makeSignal('sos_entity_formation', '2018-11-07', 32.7767, -96.7970),
    ]);
    const result = detectConvergence(mso);
    expect(result).not.toBeNull();
    expect(result!.date).toBe('2018-11-07');
  });

  it('handles GI Alliance v1 rejection (Aug 1 — 99 days)', () => {
    const mso = makeMSO([
      makeSignal('pe_operating_partner_hire', '2018-08-01', 32.7767, -96.7970),
      makeSignal('sos_entity_formation', '2018-11-07', 32.7767, -96.7970),
    ]);
    expect(detectConvergence(mso)).toBeNull();
  });

  it('handles Privia Health v2 convergence (Jun 15)', () => {
    const mso = makeMSO([
      makeSignal('nppes_leadership_convergence', '2014-06-15', 38.8816, -77.0910),
      makeSignal('form_d_filing', '2014-08-29', 38.8816, -77.0910),
    ]);
    const result = detectConvergence(mso);
    expect(result).not.toBeNull();
    expect(result!.date).toBe('2014-08-29');
  });
});

describe('filterSignalsByDate', () => {
  it('returns only signals with date <= scrub position', () => {
    const signals: SignalEvent[] = [
      makeSignal('pe_operating_partner_hire', '2020-01-01'),
      makeSignal('sos_entity_formation', '2020-06-01'),
      makeSignal('rcm_job_posting_cluster', '2020-12-01'),
    ];
    const result = filterSignalsByDate(signals, new Date('2020-06-15'));
    expect(result).toHaveLength(2);
  });

  it('returns empty array when no signals are before scrub position', () => {
    const signals: SignalEvent[] = [makeSignal('sos_entity_formation', '2025-01-01')];
    const result = filterSignalsByDate(signals, new Date('2020-01-01'));
    expect(result).toHaveLength(0);
  });

  it('returns all signals when scrub position is after all dates', () => {
    const signals: SignalEvent[] = [
      makeSignal('pe_operating_partner_hire', '2020-01-01'),
      makeSignal('sos_entity_formation', '2020-06-01'),
    ];
    const result = filterSignalsByDate(signals, new Date('2025-12-31'));
    expect(result).toHaveLength(2);
  });
});

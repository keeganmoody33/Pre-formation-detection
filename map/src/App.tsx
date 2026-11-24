import { useMemo, useState } from 'react';
import { FeaturePanel } from './components/FeaturePanel';
import { IntelligenceMap, type VisibleMapSignal } from './components/IntelligenceMap';
import { TimelineScrubber } from './components/TimelineScrubber';
import seedDataRaw from './data/seed-msos.json';
import { detectConvergence, filterSignalsByDate } from './lib/convergence';
import { useMapStore } from './stores/mapStore';
import { useTimelineStore } from './stores/timelineStore';
import type { ConvergenceEvent, MSO, SignalEvent } from './types/mso';
import styles from './App.module.css';

interface SeedData {
  msos: MSO[];
}

type ThemeMode = 'dark' | 'light';
type VisibleSignalBase = Omit<VisibleMapSignal, 'order' | 'clusterIndex'>;

const seedData = seedDataRaw as SeedData;
const msos = seedData.msos;
/** Signals at the same rounded point stack into one cluster on the map. */
const COORDINATE_KEY_DECIMALS = 4;

function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');
  const currentDateISO = useTimelineStore((state) => state.currentDateISO);
  const selectedMSOId = useMapStore((state) => state.selectedMSOId);
  const selectMSO = useMapStore((state) => state.selectMSO);

  const currentDate = useMemo(() => new Date(`${currentDateISO}T00:00:00.000Z`), [currentDateISO]);

  const visibleSignals = useMemo(
    () => orderVisibleSignals(buildSignalBases(msos, currentDate)),
    [currentDate]
  );

  const allConvergences = useMemo(
    () => msos.map((mso) => detectConvergence(mso)).filter(isConvergence),
    []
  );

  const visibleConvergences = useMemo(
    () => allConvergences.filter((convergence) => isOnOrBefore(convergence.date, currentDate)),
    [allConvergences, currentDate]
  );

  const selectedMSO = useMemo(
    () => msos.find((mso) => mso.id === selectedMSOId) ?? null,
    [selectedMSOId]
  );

  const selectedConvergence = useMemo(
    () =>
      selectedMSO
        ? allConvergences.find((convergence) => convergence.mso_id === selectedMSO.id) ?? null
        : null,
    [allConvergences, selectedMSO]
  );

  return (
    <div className={styles.app} data-theme={themeMode}>
      <header className={styles.header}>
        <div className={styles.titleBlock}>
          <p className={styles.kicker}>Pre-formation detection</p>
          <h1>Watch MSOs form before they announce</h1>
          <p className={styles.subhead}>
            Six real MSO formations replayed on a timeline. Independent public signals appear
            first; when two or more converge in time and place, the platform crystallizes on the
            map.
          </p>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.themeToggle} aria-label="Theme mode">
            <button
              className={themeMode === 'dark' ? styles.toggleActive : styles.toggleButton}
              type="button"
              aria-pressed={themeMode === 'dark'}
              onClick={() => setThemeMode('dark')}
            >
              Dark
            </button>
            <button
              className={themeMode === 'light' ? styles.toggleActive : styles.toggleButton}
              type="button"
              aria-pressed={themeMode === 'light'}
              onClick={() => setThemeMode('light')}
            >
              Light
            </button>
          </div>
          <dl className={styles.metrics}>
            <div>
              <dt>Date</dt>
              <dd>{formatDate(currentDateISO)}</dd>
            </div>
            <div>
              <dt>Map signals</dt>
              <dd>{visibleSignals.length}</dd>
            </div>
            <div>
              <dt>Formed</dt>
              <dd>
                {visibleConvergences.length}/{msos.length}
              </dd>
            </div>
          </dl>
        </div>
      </header>
      <IntelligenceMap
        msos={msos}
        visibleSignals={visibleSignals}
        visibleConvergences={visibleConvergences}
        onSelectMSO={selectMSO}
      />
      <TimelineScrubber />
      <FeaturePanel
        convergence={selectedConvergence}
        mso={selectedMSO}
        onClose={() => selectMSO(null)}
      />
    </div>
  );
}

function buildSignalBases(sourceMsos: MSO[], currentDate: Date): VisibleSignalBase[] {
  return sourceMsos.flatMap((mso) =>
    filterSignalsByDate(mso.signal_events, currentDate)
      .filter(hasSignalCoordinates)
      .map((signal) => ({
        id: `${mso.id}-${signal.type}-${signal.date}-${signal.location_label}`,
        msoId: mso.id,
        msoName: mso.name,
        signal,
      }))
  );
}

function orderVisibleSignals(signals: VisibleSignalBase[]): VisibleMapSignal[] {
  const clusterIndices = new Map<string, number>();

  return signals
    .sort(
      (a, b) =>
        Date.parse(`${a.signal.date}T00:00:00.000Z`) -
          Date.parse(`${b.signal.date}T00:00:00.000Z`) || a.msoName.localeCompare(b.msoName)
    )
    .map((signal, order) => {
      const key = `${signal.msoId}:${signal.signal.lat.toFixed(COORDINATE_KEY_DECIMALS)}:${signal.signal.lon.toFixed(COORDINATE_KEY_DECIMALS)}`;
      const clusterIndex = clusterIndices.get(key) ?? 0;
      clusterIndices.set(key, clusterIndex + 1);

      return { ...signal, order, clusterIndex };
    });
}

function hasSignalCoordinates(
  signal: SignalEvent
): signal is SignalEvent & { lat: number; lon: number } {
  return typeof signal.lat === 'number' && typeof signal.lon === 'number';
}

function isConvergence(convergence: ConvergenceEvent | null): convergence is ConvergenceEvent {
  return convergence !== null;
}

function isOnOrBefore(dateISO: string, date: Date): boolean {
  return Date.parse(`${dateISO}T00:00:00.000Z`) <= date.getTime();
}

function formatDate(dateISO: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${dateISO}T00:00:00.000Z`));
}

export default App;

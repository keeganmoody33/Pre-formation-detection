import { useEffect, useMemo, useRef } from 'react';
import {
  TIMELINE_END_ISO,
  TIMELINE_START_ISO,
  useTimelineStore,
} from '../stores/timelineStore';
import styles from './TimelineScrubber.module.css';

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const startTime = dateIsoToUtcMs(TIMELINE_START_ISO);
const endTime = dateIsoToUtcMs(TIMELINE_END_ISO);
const totalDays = Math.round((endTime - startTime) / MS_PER_DAY);
const DAYS_PER_SECOND = 185;

export function TimelineScrubber() {
  const currentDateISO = useTimelineStore((state) => state.currentDateISO);
  const isPlaying = useTimelineStore((state) => state.isPlaying);
  const setCurrentDateISO = useTimelineStore((state) => state.setCurrentDateISO);
  const setPlayback = useTimelineStore((state) => state.setPlayback);
  const currentOffsetRef = useRef(0);

  const currentOffset = useMemo(
    () => Math.round((dateIsoToUtcMs(currentDateISO) - startTime) / MS_PER_DAY),
    [currentDateISO]
  );

  const currentLabel = useMemo(() => formatTimelineDate(currentDateISO), [currentDateISO]);

  useEffect(() => {
    currentOffsetRef.current = currentOffset;
  }, [currentOffset]);

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    const originOffset = currentOffsetRef.current;
    const originTimestamp = window.performance.now();
    const intervalId = window.setInterval(() => {
      const elapsedSeconds = (window.performance.now() - originTimestamp) / 1000;
      const nextOffset = Math.min(
        totalDays,
        Math.round(originOffset + elapsedSeconds * DAYS_PER_SECOND)
      );

      setCurrentDateISO(offsetToDateIso(nextOffset));

      if (nextOffset >= totalDays) {
        setPlayback(false);
        window.clearInterval(intervalId);
      }
    }, 16);

    return () => window.clearInterval(intervalId);
  }, [isPlaying, setCurrentDateISO, setPlayback]);

  return (
    <section className={styles.timeline} aria-label="MSO signal timeline">
      <button
        className={styles.playButton}
        type="button"
        aria-label={isPlaying ? 'Pause timeline' : 'Play timeline'}
        onClick={() => {
          if (isPlaying) {
            setPlayback(false);
            return;
          }

          if (currentOffset >= totalDays) {
            setCurrentDateISO(TIMELINE_START_ISO);
          }

          setPlayback(true);
        }}
      >
        <span className={isPlaying ? styles.pauseIcon : styles.playIcon} aria-hidden="true" />
        <span>{isPlaying ? 'Pause' : 'Play'}</span>
      </button>
      <div className={styles.readout}>
        <span className={styles.kicker}>Scrub position</span>
        <strong>{currentLabel}</strong>
      </div>
      <div className={styles.control}>
        <span className={styles.year}>2012</span>
        <input
          className={styles.range}
          type="range"
          min={0}
          max={totalDays}
          step={1}
          value={currentOffset}
          aria-label="Timeline date"
          onChange={(event) => {
            setPlayback(false);
            setCurrentDateISO(offsetToDateIso(Number(event.currentTarget.value)));
          }}
        />
        <span className={styles.year}>2025</span>
      </div>
    </section>
  );
}

function dateIsoToUtcMs(dateISO: string): number {
  return Date.parse(`${dateISO}T00:00:00.000Z`);
}

function offsetToDateIso(offset: number): string {
  return new Date(startTime + offset * MS_PER_DAY).toISOString().slice(0, 10);
}

function formatTimelineDate(dateISO: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${dateISO}T00:00:00.000Z`));
}

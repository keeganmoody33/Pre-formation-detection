import { AnimatePresence, motion } from 'framer-motion';
import { useMemo } from 'react';
import { formatSignalType } from '../lib/signalMetadata';
import type { ConvergenceEvent, MSO, SignalEvent } from '../types/mso';
import styles from './FeaturePanel.module.css';

interface FeaturePanelProps {
  mso: MSO | null;
  convergence: ConvergenceEvent | null;
  onClose: () => void;
}

export function FeaturePanel({ mso, convergence, onClose }: FeaturePanelProps) {
  const signalChain = useMemo(() => {
    if (!mso) {
      return [];
    }

    return [...mso.signal_events].sort(
      (a, b) => Date.parse(`${a.date}T00:00:00.000Z`) - Date.parse(`${b.date}T00:00:00.000Z`)
    );
  }, [mso]);

  return (
    <AnimatePresence>
      {mso ? (
        <motion.aside
          className={styles.panel}
          aria-label={`${mso.name} signal chain`}
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ duration: 0.52, ease: [0.32, 0.72, 0, 1] }}
        >
          <div className={styles.header}>
            <div>
              <p className={styles.specialty}>{mso.specialty}</p>
              <h2>{mso.name}</h2>
            </div>
            <button className={styles.closeButton} type="button" onClick={onClose}>
              X
            </button>
          </div>

          <dl className={styles.factGrid}>
            <div>
              <dt>Convergence</dt>
              <dd>{convergence ? formatDate(convergence.date) : 'Not detected'}</dd>
            </div>
            <div>
              <dt>Metro</dt>
              <dd>{convergence?.location_label ?? mso.hq_label}</dd>
            </div>
            <div>
              <dt>Formation</dt>
              <dd>{formatDate(mso.formation_date)}</dd>
            </div>
            <div>
              <dt>HQ</dt>
              <dd>{mso.hq_label}</dd>
            </div>
          </dl>

          <section className={styles.section}>
            <h3>Editorial summary</h3>
            <p>{mso.editorial_summary}</p>
          </section>

          <section className={styles.section}>
            <h3>Signal chain</h3>
            <ol className={styles.signalList}>
              {signalChain.map((signal, index) => (
                <li key={`${signal.type}-${signal.date}-${signal.location_label}`}>
                  <div className={styles.signalMeta}>
                    <span>{formatDate(signal.date)}</span>
                    <span>{formatSignalType(signal.type)}</span>
                  </div>
                  <p>
                    {signal.description}
                    <sup>
                      <a href={`#source-${index + 1}`}>{index + 1}</a>
                    </sup>
                  </p>
                  <span className={styles.location}>{signal.location_label}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section}>
            <h3>Sources</h3>
            <ol className={styles.footnotes}>
              {signalChain.map((signal, index) => (
                <li id={`source-${index + 1}`} key={`${signal.source_url}-${index}`}>
                  <a href={signal.source_url} target="_blank" rel="noreferrer">
                    {signal.source_url}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

function formatDate(dateISO: SignalEvent['date']): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${dateISO}T00:00:00.000Z`));
}

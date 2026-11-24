import { motion } from 'framer-motion';
import L from 'leaflet';
import { useEffect, useMemo, useRef } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import type { FeatureCollection, Geometry } from 'geojson';
import statesGeoJsonRaw from '../data/us-states.geo.json';
import { formatSignalType } from '../lib/signalMetadata';
import type { ConvergenceEvent, MSO, SignalEvent } from '../types/mso';
import styles from './IntelligenceMap.module.css';

export interface VisibleMapSignal {
  id: string;
  msoId: string;
  msoName: string;
  signal: SignalEvent & { lat: number; lon: number };
  order: number;
  clusterIndex: number;
}

interface IntelligenceMapProps {
  msos: MSO[];
  visibleSignals: VisibleMapSignal[];
  visibleConvergences: ConvergenceEvent[];
  onSelectMSO: (id: string) => void;
}

interface HeatCluster {
  key: string;
  lat: number;
  lon: number;
  count: number;
  order: number;
}

const statesGeoJson = statesGeoJsonRaw as FeatureCollection<Geometry>;
const continentalBounds: L.LatLngBoundsExpression = [
  [24.396308, -124.848974],
  [49.384358, -66.885444],
];

const signalTypeClass: Record<SignalEvent['type'], string> = {
  pe_operating_partner_hire: 'peHire',
  form_d_filing: 'formD',
  sos_entity_formation: 'sos',
  nppes_leadership_convergence: 'nppes',
  rcm_job_posting_cluster: 'rcm',
  vertical_concentration: 'vertical',
  cre_lease_signal: 'cre',
  practice_growth: 'practiceGrowth',
  founder_operator_signal: 'founderSignal',
  ehr_it_integration: 'ehrSignal',
  asc_con_signal: 'capexSignal',
  acquisition_affiliation: 'acquisitionSignal',
  npi_enumeration: 'npiSignal',
  provider_recruiting: 'recruitingSignal',
};

const staggerClasses = [
  styles.stagger0,
  styles.stagger1,
  styles.stagger2,
  styles.stagger3,
  styles.stagger4,
  styles.stagger5,
  styles.stagger6,
  styles.stagger7,
  styles.stagger8,
  styles.stagger9,
  styles.stagger10,
  styles.stagger11,
  styles.stagger12,
  styles.stagger13,
  styles.stagger14,
  styles.stagger15,
  styles.stagger16,
  styles.stagger17,
  styles.stagger18,
  styles.stagger19,
  styles.stagger20,
  styles.stagger21,
  styles.stagger22,
  styles.stagger23,
];

const clusterOffsetClasses = [
  styles.offset0,
  styles.offset1,
  styles.offset2,
  styles.offset3,
  styles.offset4,
  styles.offset5,
  styles.offset6,
  styles.offset7,
];

export function IntelligenceMap({
  msos,
  visibleSignals,
  visibleConvergences,
  onSelectMSO,
}: IntelligenceMapProps) {
  const mapElementRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const heatLayerRef = useRef<L.LayerGroup | null>(null);
  const signalLayerRef = useRef<L.LayerGroup | null>(null);
  const convergenceLayerRef = useRef<L.LayerGroup | null>(null);
  const convergenceRootsRef = useRef<Root[]>([]);

  const msoById = useMemo(() => new Map(msos.map((mso) => [mso.id, mso])), [msos]);
  const heatClusters = useMemo(() => buildHeatClusters(visibleSignals), [visibleSignals]);

  useEffect(() => {
    if (!mapElementRef.current || mapRef.current) {
      return;
    }

    const map = L.map(mapElementRef.current, {
      attributionControl: false,
      zoomControl: false,
      minZoom: 3,
      maxZoom: 7,
      maxBoundsViscosity: 0.7,
    });

    map.fitBounds(continentalBounds, { padding: [24, 24] });
    map.setMaxBounds(continentalBounds);

    L.geoJSON(statesGeoJson, {
      interactive: false,
      style: () => ({
        className: styles.stateShape,
        fillOpacity: 1,
        opacity: 1,
        weight: 1,
      }),
    }).addTo(map);

    heatLayerRef.current = L.layerGroup().addTo(map);
    signalLayerRef.current = L.layerGroup().addTo(map);
    convergenceLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      scheduleRootUnmounts(convergenceRootsRef.current);
      convergenceRootsRef.current = [];
      map.remove();
      mapRef.current = null;
      heatLayerRef.current = null;
      signalLayerRef.current = null;
      convergenceLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const heatLayer = heatLayerRef.current;

    if (!heatLayer) {
      return;
    }

    heatLayer.clearLayers();

    heatClusters.forEach((cluster) => {
      const radius = Math.min(42, 12 + cluster.count * 7);
      const fillOpacity = Math.min(0.28, 0.06 + cluster.count * 0.045);

      L.circleMarker([cluster.lat, cluster.lon], {
        radius,
        stroke: false,
        fill: true,
        fillOpacity,
        interactive: false,
        className: [
          styles.heatCluster,
          staggerClasses[cluster.order % staggerClasses.length],
        ].join(' '),
      }).addTo(heatLayer);
    });
  }, [heatClusters]);

  useEffect(() => {
    const signalLayer = signalLayerRef.current;

    if (!signalLayer) {
      return;
    }

    signalLayer.clearLayers();

    visibleSignals.forEach((visibleSignal) => {
      const signalNode = document.createElement('span');
      signalNode.className = [
        styles.signalDot,
        clusterOffsetClasses[visibleSignal.clusterIndex % clusterOffsetClasses.length],
      ].join(' ');
      signalNode.setAttribute('aria-hidden', 'true');

      const marker = L.marker([visibleSignal.signal.lat, visibleSignal.signal.lon], {
        icon: L.divIcon({
          className: [
            styles.signalIcon,
            styles[signalTypeClass[visibleSignal.signal.type]],
            staggerClasses[visibleSignal.order % staggerClasses.length],
          ].join(' '),
          html: signalNode,
          iconSize: [22, 22],
          iconAnchor: [11, 11],
        }),
        interactive: false,
        keyboard: false,
      });

      marker.bindTooltip(
        `${visibleSignal.msoName} | ${formatSignalType(visibleSignal.signal.type)} | ${
          visibleSignal.signal.location_label
        }`,
        {
          className: styles.signalTooltip,
          direction: 'top',
          opacity: 1,
        }
      );
      marker.addTo(signalLayer);
    });
  }, [visibleSignals]);

  useEffect(() => {
    const convergenceLayer = convergenceLayerRef.current;

    if (!convergenceLayer) {
      return;
    }

    scheduleRootUnmounts(convergenceRootsRef.current);
    convergenceRootsRef.current = [];
    convergenceLayer.clearLayers();

    visibleConvergences.forEach((convergence) => {
      const mso = msoById.get(convergence.mso_id);

      if (!mso) {
        return;
      }

      const mountNode = document.createElement('div');
      const root = createRoot(mountNode);
      root.render(
        <CrystallizedMarker
          convergence={convergence}
          mso={mso}
          onSelectMSO={onSelectMSO}
        />
      );
      convergenceRootsRef.current.push(root);

      const marker = L.marker([convergence.lat, convergence.lon], {
        icon: L.divIcon({
          className: styles.convergenceIcon,
          html: mountNode,
          iconSize: [170, 52],
          iconAnchor: [18, 26],
        }),
        interactive: true,
        keyboard: false,
        zIndexOffset: 1000,
      });

      marker.on('mousedown click', () => onSelectMSO(mso.id));
      marker.addTo(convergenceLayer);
    });
  }, [msoById, onSelectMSO, visibleConvergences]);

  return (
    <section className={styles.mapShell} aria-label="MSO signal geography">
      <div ref={mapElementRef} className={styles.mapCanvas} />
    </section>
  );
}

function buildHeatClusters(visibleSignals: VisibleMapSignal[]): HeatCluster[] {
  const clusters = new Map<string, HeatCluster>();

  visibleSignals.forEach((visibleSignal) => {
    const key = `${visibleSignal.signal.lat.toFixed(2)}:${visibleSignal.signal.lon.toFixed(2)}`;
    const cluster = clusters.get(key);

    if (cluster) {
      cluster.count += 1;
      cluster.order = Math.min(cluster.order, visibleSignal.order);
      return;
    }

    clusters.set(key, {
      key,
      lat: visibleSignal.signal.lat,
      lon: visibleSignal.signal.lon,
      count: 1,
      order: visibleSignal.order,
    });
  });

  return Array.from(clusters.values()).sort(
    (a, b) => a.order - b.order || b.count - a.count
  );
}

interface CrystallizedMarkerProps {
  convergence: ConvergenceEvent;
  mso: MSO;
  onSelectMSO: (id: string) => void;
}

function CrystallizedMarker({ convergence, mso, onSelectMSO }: CrystallizedMarkerProps) {
  return (
    <motion.button
      type="button"
      className={styles.crystallizedMarker}
      data-mso-id={mso.id}
      data-convergence-date={convergence.date}
      onPointerDown={() => onSelectMSO(mso.id)}
      onMouseDown={() => onSelectMSO(mso.id)}
      onClick={() => onSelectMSO(mso.id)}
      initial={{ opacity: 0.92, scale: 0.86 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.84, ease: [0.32, 0.72, 0, 1] }}
    >
      <motion.span
        className={styles.pulse}
        aria-hidden="true"
        initial={{ opacity: 0.85, scale: 0.35 }}
        animate={{ opacity: [0.85, 0], scale: [0.35, 1.7] }}
        transition={{ duration: 0.84, ease: [0.32, 0.72, 0, 1] }}
      />
      <span className={styles.crystalDot} aria-hidden="true" />
      <span className={styles.crystalText}>
        <span className={styles.crystalName}>{mso.name}</span>
        <span className={styles.crystalDate}>{formatMonthYear(convergence.date)}</span>
      </span>
    </motion.button>
  );
}

function formatMonthYear(dateISO: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${dateISO}T00:00:00.000Z`));
}

function scheduleRootUnmounts(roots: Root[]): void {
  roots.forEach((root) => {
    window.setTimeout(() => root.unmount(), 0);
  });
}

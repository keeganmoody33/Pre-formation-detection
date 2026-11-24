import { create } from 'zustand';

export const TIMELINE_START_ISO = '2012-01-01';
export const TIMELINE_END_ISO = '2025-12-31';

interface TimelineState {
  currentDateISO: string;
  isPlaying: boolean;
  setCurrentDateISO: (dateISO: string) => void;
  setPlayback: (isPlaying: boolean) => void;
}

export const useTimelineStore = create<TimelineState>((set) => ({
  currentDateISO: getInitialDateISO(),
  isPlaying: false,
  setCurrentDateISO: (dateISO) =>
    set({
      currentDateISO: clampTimelineDate(dateISO),
    }),
  setPlayback: (isPlaying) => set({ isPlaying }),
}));

function getInitialDateISO(): string {
  const dateParam = new URLSearchParams(window.location.search).get('date');

  if (dateParam && isValidTimelineDate(dateParam)) {
    return dateParam;
  }

  return TIMELINE_END_ISO;
}

function isValidTimelineDate(dateISO: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateISO)) {
    return false;
  }

  return dateISO >= TIMELINE_START_ISO && dateISO <= TIMELINE_END_ISO;
}

function clampTimelineDate(dateISO: string): string {
  if (dateISO < TIMELINE_START_ISO) {
    return TIMELINE_START_ISO;
  }

  if (dateISO > TIMELINE_END_ISO) {
    return TIMELINE_END_ISO;
  }

  return dateISO;
}

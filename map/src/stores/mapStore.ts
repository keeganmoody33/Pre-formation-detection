import { create } from 'zustand';

interface MapState {
  selectedMSOId: string | null;
  selectMSO: (id: string | null) => void;
}

export const useMapStore = create<MapState>((set) => ({
  selectedMSOId: null,
  selectMSO: (id) => set({ selectedMSOId: id }),
}));

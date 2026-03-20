import { create } from 'zustand';

type TFilters = {
  status?: 'new' | 'in_transit' | 'closed';
  dateRange?: [string, string];
};

type TStore = {
  filters: TFilters;
  setFilter: <K extends keyof TFilters>(filter: K, value: TFilters[K]) => void;
  setFilters: (filters: Partial<TFilters>) => void;
};

export const useFilters = create<TStore>((set) => ({
  filters: {},
  setFilter: (filter, value) => set((state) => ({ ...state, filters: { ...state.filters, [filter]: value } })),
  setFilters: (newFilters) => set((state) => ({ ...state, filters: { ...state.filters, ...newFilters } }))
}));

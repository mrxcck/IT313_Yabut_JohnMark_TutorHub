import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { CategoryFilter } from '@/utils/filterSessions';

interface FilterState {
  searchText: string;
  selectedCategory: CategoryFilter;
  setSearchText: (text: string) => void;
  setSelectedCategory: (category: CategoryFilter) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      searchText: '',
      selectedCategory: 'All',
      setSearchText: (searchText) => set({ searchText }),
      setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
      resetFilters: () => set({ searchText: '', selectedCategory: 'All' }),
    }),
    {
      name: 'tutorhub:filter:v1',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

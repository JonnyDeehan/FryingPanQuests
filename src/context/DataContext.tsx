import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import * as services from '../services';
import type {
  AppData,
  Chord,
  EquipmentItem,
  Ingredient,
  Meal,
  OverloadEntry,
  Progression,
  WeightItem,
  Workout,
} from '../types';

/**
 * Holds the whole persisted AppData in React state and exposes typed save
 * functions. Every mutation goes through services.ts (which persists it)
 * and then state is refreshed from the returned document, so the UI always
 * mirrors what is actually stored.
 */

interface DataContextValue {
  data: AppData;
  saveEquipmentItem: (item: EquipmentItem) => void;
  deleteEquipmentItem: (id: string) => void;
  saveWeight: (item: WeightItem) => void;
  deleteWeight: (id: string) => void;
  saveWorkout: (workout: Workout) => void;
  deleteWorkout: (id: string) => void;
  saveOverloadEntry: (entry: OverloadEntry) => void;
  deleteOverloadEntry: (id: string) => void;
  saveChord: (chord: Chord) => void;
  saveProgression: (progression: Progression) => void;
  deleteProgression: (id: string) => void;
  saveIngredient: (ingredient: Ingredient) => void;
  deleteIngredient: (id: string) => void;
  saveMeal: (meal: Meal) => void;
  deleteMeal: (id: string) => void;
  exportData: () => string;
  importData: (json: string) => void;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => services.loadData());

  const value: DataContextValue = {
    data,
    saveEquipmentItem: (item) => setData(services.saveEquipmentItem(item)),
    deleteEquipmentItem: (id) => setData(services.deleteEquipmentItem(id)),
    saveWeight: (item) => setData(services.saveWeight(item)),
    deleteWeight: (id) => setData(services.deleteWeight(id)),
    saveWorkout: (workout) => setData(services.saveWorkout(workout)),
    deleteWorkout: (id) => setData(services.deleteWorkout(id)),
    saveOverloadEntry: (entry) => setData(services.saveOverloadEntry(entry)),
    deleteOverloadEntry: (id) => setData(services.deleteOverloadEntry(id)),
    saveChord: (chord) => setData(services.saveChord(chord)),
    saveProgression: (progression) => setData(services.saveProgression(progression)),
    deleteProgression: (id) => setData(services.deleteProgression(id)),
    saveIngredient: (ingredient) => setData(services.saveIngredient(ingredient)),
    deleteIngredient: (id) => setData(services.deleteIngredient(id)),
    saveMeal: (meal) => setData(services.saveMeal(meal)),
    deleteMeal: (id) => setData(services.deleteMeal(id)),
    exportData: () => services.exportData(),
    importData: (json) => setData(services.importData(json)),
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within a DataProvider');
  return ctx;
}

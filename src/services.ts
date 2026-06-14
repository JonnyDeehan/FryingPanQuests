import * as offlineStorage from './fryingPanOfflineStorage';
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
} from './types';

/**
 * Persistence facade for the app.
 *
 * Components only ever talk to this module. Today every call is delegated
 * to fryingPanOfflineStorage (browser localStorage); once accounts/online
 * storage exist this file is the single place to swap in an API client.
 *
 * Every mutating call returns the full updated AppData so callers (the
 * DataContext) can refresh state from the source of truth.
 */

export function loadData(): AppData {
  return offlineStorage.loadData();
}

/* Workouts */
export const saveEquipmentItem = (item: EquipmentItem): AppData =>
  offlineStorage.saveEquipmentItem(item);
export const deleteEquipmentItem = (id: string): AppData =>
  offlineStorage.deleteEquipmentItem(id);
export const saveWeight = (item: WeightItem): AppData => offlineStorage.saveWeight(item);
export const deleteWeight = (id: string): AppData => offlineStorage.deleteWeight(id);
export const saveWorkout = (workout: Workout): AppData => offlineStorage.saveWorkout(workout);
export const deleteWorkout = (id: string): AppData => offlineStorage.deleteWorkout(id);
export const saveOverloadEntry = (entry: OverloadEntry): AppData =>
  offlineStorage.saveOverloadEntry(entry);
export const deleteOverloadEntry = (id: string): AppData =>
  offlineStorage.deleteOverloadEntry(id);

/* Guitar */
export const saveChord = (chord: Chord): AppData => offlineStorage.saveChord(chord);
export const saveProgression = (progression: Progression): AppData =>
  offlineStorage.saveProgression(progression);
export const deleteProgression = (id: string): AppData =>
  offlineStorage.deleteProgression(id);

/* Cooking */
export const saveIngredient = (ingredient: Ingredient): AppData =>
  offlineStorage.saveIngredient(ingredient);
export const deleteIngredient = (id: string): AppData => offlineStorage.deleteIngredient(id);
export const saveMeal = (meal: Meal): AppData => offlineStorage.saveMeal(meal);
export const deleteMeal = (id: string): AppData => offlineStorage.deleteMeal(id);

/* Import / export */
export const exportData = (): string => offlineStorage.exportData();
export const importData = (json: string): AppData => offlineStorage.importData(json);

/** Generates a unique id for newly created records. */
export function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

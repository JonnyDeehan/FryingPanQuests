import { appDataSchema } from './types';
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
import { CHORD_INFO } from './data/presets';

/**
 * Offline storage backend for Frying Pan Quests.
 *
 * Everything is kept as a single JSON document in browser localStorage so
 * the whole configuration can be exported/imported as one file. When online
 * storage arrives, services.ts swaps this module for an API client and the
 * rest of the app is none the wiser.
 */

const STORAGE_KEY = 'fryingpan-data';

export function createDefaultData(): AppData {
  return {
    version: 1,
    workouts: { equipment: [], weights: [], workouts: [], overloadEntries: [] },
    guitar: {
      // Seed the chord library from the preset catalogue, all unlearned.
      chords: CHORD_INFO.map((info, i) => ({
        id: `chord-${i}`,
        name: info.name,
        learned: false,
        fingering: info.fingering,
      })),
      progressions: [],
    },
    cooking: { ingredients: [], meals: [] },
  };
}

export function loadData(): AppData {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return createDefaultData();
  try {
    const parsed = appDataSchema.safeParse(JSON.parse(raw));
    if (parsed.success) return parsed.data;
  } catch {
    // fall through to defaults on corrupt JSON
  }
  return createDefaultData();
}

function persist(data: AppData): AppData {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  return data;
}

/** Insert or replace an item (matched by id) within a list. */
function upsert<T extends { id: string }>(list: T[], item: T): T[] {
  const exists = list.some((x) => x.id === item.id);
  return exists ? list.map((x) => (x.id === item.id ? item : x)) : [...list, item];
}

/* ------------------------------------------------------------------ */
/* Workouts                                                            */
/* ------------------------------------------------------------------ */

export function saveEquipmentItem(item: EquipmentItem): AppData {
  const data = loadData();
  data.workouts.equipment = upsert(data.workouts.equipment, item);
  return persist(data);
}

export function deleteEquipmentItem(id: string): AppData {
  const data = loadData();
  data.workouts.equipment = data.workouts.equipment.filter((x) => x.id !== id);
  return persist(data);
}

export function saveWeight(item: WeightItem): AppData {
  const data = loadData();
  data.workouts.weights = upsert(data.workouts.weights, item);
  return persist(data);
}

export function deleteWeight(id: string): AppData {
  const data = loadData();
  data.workouts.weights = data.workouts.weights.filter((x) => x.id !== id);
  return persist(data);
}

export function saveWorkout(workout: Workout): AppData {
  const data = loadData();
  data.workouts.workouts = upsert(data.workouts.workouts, workout);
  return persist(data);
}

export function deleteWorkout(id: string): AppData {
  const data = loadData();
  data.workouts.workouts = data.workouts.workouts.filter((x) => x.id !== id);
  return persist(data);
}

export function saveOverloadEntry(entry: OverloadEntry): AppData {
  const data = loadData();
  data.workouts.overloadEntries = upsert(data.workouts.overloadEntries, entry);
  return persist(data);
}

export function deleteOverloadEntry(id: string): AppData {
  const data = loadData();
  data.workouts.overloadEntries = data.workouts.overloadEntries.filter((x) => x.id !== id);
  return persist(data);
}

/* ------------------------------------------------------------------ */
/* Guitar                                                              */
/* ------------------------------------------------------------------ */

export function saveChord(chord: Chord): AppData {
  const data = loadData();
  data.guitar.chords = upsert(data.guitar.chords, chord);
  return persist(data);
}

export function saveProgression(progression: Progression): AppData {
  const data = loadData();
  data.guitar.progressions = upsert(data.guitar.progressions, progression);
  return persist(data);
}

export function deleteProgression(id: string): AppData {
  const data = loadData();
  data.guitar.progressions = data.guitar.progressions.filter((x) => x.id !== id);
  return persist(data);
}

/* ------------------------------------------------------------------ */
/* Cooking                                                             */
/* ------------------------------------------------------------------ */

export function saveIngredient(ingredient: Ingredient): AppData {
  const data = loadData();
  data.cooking.ingredients = upsert(data.cooking.ingredients, ingredient);
  return persist(data);
}

export function deleteIngredient(id: string): AppData {
  const data = loadData();
  data.cooking.ingredients = data.cooking.ingredients.filter((x) => x.id !== id);
  return persist(data);
}

export function saveMeal(meal: Meal): AppData {
  const data = loadData();
  data.cooking.meals = upsert(data.cooking.meals, meal);
  return persist(data);
}

export function deleteMeal(id: string): AppData {
  const data = loadData();
  data.cooking.meals = data.cooking.meals.filter((x) => x.id !== id);
  return persist(data);
}

/* ------------------------------------------------------------------ */
/* Import / export                                                     */
/* ------------------------------------------------------------------ */

/** Serialise the whole configuration so it can be downloaded as a file. */
export function exportData(): string {
  return JSON.stringify(loadData(), null, 2);
}

/** Validate and store a previously exported configuration file. */
export function importData(json: string): AppData {
  const data = appDataSchema.parse(JSON.parse(json));
  return persist(data);
}

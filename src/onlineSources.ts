/**
 * Online lookups - the one part of the app that talks to the internet.
 * Both sources are free and every call fails gracefully, since the app is
 * otherwise offline-first.
 *
 * - Meal ideas: TheMealDB (https://www.themealdb.com)
 * - Chord search: the open-source chords-db dataset, served from the
 *   jsDelivr CDN (https://github.com/tombatossals/chords-db)
 */

export interface MealSuggestion {
  id: string;
  name: string;
  ingredients: string[];
  sourceUrl: string;
  thumbnail: string;
}

interface MealDbMeal {
  idMeal: string;
  strMeal: string;
  strSource: string | null;
  strMealThumb: string | null;
  [key: string]: string | null;
}

function mealDbToSuggestion(meal: MealDbMeal): MealSuggestion {
  const ingredients: string[] = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    if (ingredient && ingredient.trim() !== '') ingredients.push(ingredient.trim());
  }
  return {
    id: meal.idMeal,
    name: meal.strMeal,
    ingredients,
    sourceUrl: meal.strSource || `https://www.themealdb.com/meal/${meal.idMeal}`,
    thumbnail: meal.strMealThumb ? `${meal.strMealThumb}/preview` : '',
  };
}

const MEAL_CACHE_KEY = 'fryingpan-meal-suggestions';

/**
 * Fetch a handful of random meal ideas. Cached in sessionStorage so we only
 * hit the network once per browser session.
 */
export async function fetchMealSuggestions(count = 6): Promise<MealSuggestion[]> {
  const cached = sessionStorage.getItem(MEAL_CACHE_KEY);
  if (cached) {
    try {
      return JSON.parse(cached) as MealSuggestion[];
    } catch {
      sessionStorage.removeItem(MEAL_CACHE_KEY);
    }
  }

  const requests = Array.from({ length: count }, () =>
    fetch('https://www.themealdb.com/api/json/v1/1/random.php').then(
      (res) => res.json() as Promise<{ meals: MealDbMeal[] }>,
    ),
  );
  const results = await Promise.allSettled(requests);
  const byId = new Map<string, MealSuggestion>();
  for (const result of results) {
    if (result.status === 'fulfilled' && result.value.meals?.[0]) {
      const suggestion = mealDbToSuggestion(result.value.meals[0]);
      byId.set(suggestion.id, suggestion);
    }
  }
  const suggestions = [...byId.values()];
  if (suggestions.length === 0) throw new Error('No meal suggestions could be fetched');
  sessionStorage.setItem(MEAL_CACHE_KEY, JSON.stringify(suggestions));
  return suggestions;
}

/** Clears the cached suggestions so the next fetch brings fresh ideas. */
export function clearMealSuggestionCache(): void {
  sessionStorage.removeItem(MEAL_CACHE_KEY);
}

export interface OnlineChord {
  name: string;
  /** Fret per string ("x32010", or space separated above the 9th fret). */
  fingering: string;
}

interface ChordsDbPosition {
  frets: number[];
  baseFret: number;
}

interface ChordsDbEntry {
  key: string;
  suffix: string;
  positions: ChordsDbPosition[];
}

interface ChordsDb {
  chords: Record<string, ChordsDbEntry[]>;
}

const CHORDS_DB_URL =
  'https://cdn.jsdelivr.net/gh/tombatossals/chords-db@master/lib/guitar.json';

// The dataset is ~370KB, so fetch it once per page load and keep it in memory.
let chordsDbPromise: Promise<ChordsDb> | null = null;

function loadChordsDb(): Promise<ChordsDb> {
  if (!chordsDbPromise) {
    chordsDbPromise = fetch(CHORDS_DB_URL).then((res) => {
      if (!res.ok) {
        chordsDbPromise = null;
        throw new Error(`Chord database fetch failed (${res.status})`);
      }
      return res.json() as Promise<ChordsDb>;
    });
    chordsDbPromise.catch(() => {
      chordsDbPromise = null;
    });
  }
  return chordsDbPromise;
}

/** "major" and "minor" read as "C" and "Cm"; other suffixes show as-is. */
function displaySuffix(suffix: string): string {
  if (suffix === 'major') return '';
  if (suffix === 'minor') return 'm';
  return suffix;
}

/** chords-db frets are relative to baseFret; convert to absolute fingering. */
function toFingering(position: ChordsDbPosition): string {
  const tokens = position.frets.map((fret) =>
    fret === -1 ? 'x' : fret === 0 ? '0' : String(fret + position.baseFret - 1),
  );
  return tokens.some((t) => t.length > 1) ? tokens.join(' ') : tokens.join('');
}

/** The dataset stores sharps as e.g. "Csharp" and only some flats. */
const KEY_ALIASES: Record<string, string> = {
  'C#': 'Csharp',
  'F#': 'Fsharp',
  Db: 'Csharp',
  Gb: 'Fsharp',
  'D#': 'Eb',
  'G#': 'Ab',
  'A#': 'Bb',
};

/** Search chords by name, e.g. "Cmaj7", "F#m" or just "A" for everything in A. */
export async function searchChordsOnline(query: string): Promise<OnlineChord[]> {
  const match = /^([A-Ga-g])([#b]?)\s*(.*)$/.exec(query.trim());
  if (!match) return [];

  const root = `${match[1].toUpperCase()}${match[2]}`;
  const mapKey = KEY_ALIASES[root] ?? root;
  const suffixQuery = match[3].trim().toLowerCase();

  const db = await loadChordsDb();
  const entries = db.chords[mapKey] ?? [];

  return entries
    .filter((entry) => {
      if (suffixQuery === '') return true;
      return (
        displaySuffix(entry.suffix).toLowerCase().startsWith(suffixQuery) ||
        entry.suffix.toLowerCase().startsWith(suffixQuery)
      );
    })
    .slice(0, 12)
    .map((entry) => ({
      name: `${entry.key}${displaySuffix(entry.suffix)}`,
      fingering: toFingering(entry.positions[0]),
    }));
}

import { z } from 'zod';

/* ------------------------------------------------------------------ */
/* Workouts                                                            */
/* ------------------------------------------------------------------ */

export const equipmentItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
});
export type EquipmentItem = z.infer<typeof equipmentItemSchema>;

export const weightKindSchema = z.enum(['dumbbell-pair', 'plate']);
export type WeightKind = z.infer<typeof weightKindSchema>;

export const weightItemSchema = z.object({
  id: z.string(),
  sizeKg: z.number().positive(),
  kind: weightKindSchema,
  /** How many you own (e.g. 4x 2kg plates). A dumbbell pair counts as 1. */
  count: z.number().int().positive().default(1),
});
export type WeightItem = z.infer<typeof weightItemSchema>;

/** A preset exercise from the catalogue. `requiredEquipment` lists the
 *  equipment names needed; an empty list means bodyweight only. */
export const exerciseSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  requiredEquipment: z.array(z.string()),
  muscleGroup: z.string(),
});
export type Exercise = z.infer<typeof exerciseSchema>;

export const workoutSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  exerciseIds: z.array(z.string()),
});
export type Workout = z.infer<typeof workoutSchema>;

export const overloadEntrySchema = z.object({
  id: z.string(),
  exerciseId: z.string(),
  /** ISO date (yyyy-mm-dd) of the week the lift was performed. */
  week: z.string().min(1),
  weightKg: z.number().nonnegative(),
  sets: z.number().int().positive(),
  reps: z.number().int().positive(),
});
export type OverloadEntry = z.infer<typeof overloadEntrySchema>;

/* ------------------------------------------------------------------ */
/* Guitar                                                              */
/* ------------------------------------------------------------------ */

export const chordSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  learned: z.boolean(),
  /** Fret shape, e.g. "x32010" (chords added from online search carry their own). */
  fingering: z.string().optional(),
});
export type Chord = z.infer<typeof chordSchema>;

/** Static reference info for a chord (not persisted - lives in presets). */
export interface ChordInfo {
  name: string;
  fingering: string;
  structure: string;
  commonlySeenIn: string;
}

export const musicStyleSchema = z.enum([
  'Pop',
  'Rock',
  'Metal',
  'Jazz',
  'Blues',
  'Folk',
  'Country',
  'Funk',
]);
export type MusicStyle = z.infer<typeof musicStyleSchema>;

/** A chord progression - presets live in presets.ts, user-added ones are persisted. */
export const progressionSchema = z.object({
  id: z.string(),
  chords: z.array(z.string().min(1)).min(1),
  style: musicStyleSchema,
});
export type Progression = z.infer<typeof progressionSchema>;

/* ------------------------------------------------------------------ */
/* Cooking                                                             */
/* ------------------------------------------------------------------ */

export const ingredientCategorySchema = z.enum([
  'Seasoning',
  'Meat',
  'Fish',
  'Dairy',
  'Veg',
  'Fruit',
  'Frozen',
  'Carbs',
  'Tinned',
  'Other',
]);
export type IngredientCategory = z.infer<typeof ingredientCategorySchema>;

export const ingredientSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  category: ingredientCategorySchema,
});
export type Ingredient = z.infer<typeof ingredientSchema>;

export const mealSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  /** Ingredient names required to make the meal. */
  ingredients: z.array(z.string()),
  timesMade: z.number().int().nonnegative(),
  /** ISO date the meal was last made, if ever. */
  lastMade: z.string().optional(),
  /** Recipe link for meals sourced online. */
  sourceUrl: z.string().optional(),
});
export type Meal = z.infer<typeof mealSchema>;

/* ------------------------------------------------------------------ */
/* Whole app data file                                                 */
/* ------------------------------------------------------------------ */

export const appDataSchema = z.object({
  version: z.literal(1),
  workouts: z.object({
    equipment: z.array(equipmentItemSchema),
    weights: z.array(weightItemSchema),
    workouts: z.array(workoutSchema),
    overloadEntries: z.array(overloadEntrySchema),
  }),
  guitar: z.object({
    chords: z.array(chordSchema),
    /** User-created progressions (presets are not persisted). */
    progressions: z.array(progressionSchema).default([]),
  }),
  cooking: z.object({
    ingredients: z.array(ingredientSchema),
    meals: z.array(mealSchema),
  }),
});
export type AppData = z.infer<typeof appDataSchema>;

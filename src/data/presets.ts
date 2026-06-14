import type { ChordInfo, Exercise, IngredientCategory, Progression } from '../types';

/* ------------------------------------------------------------------ */
/* Workouts - exercise catalogue                                       */
/* ------------------------------------------------------------------ */

export const EXERCISE_CATALOGUE: Exercise[] = [
  { id: 'ex-pushup', name: 'Push Up', requiredEquipment: [], muscleGroup: 'Chest' },
  { id: 'ex-pullup', name: 'Pull Up', requiredEquipment: ['Pull Up Bar'], muscleGroup: 'Back' },
  { id: 'ex-squat-bw', name: 'Bodyweight Squat', requiredEquipment: [], muscleGroup: 'Legs' },
  { id: 'ex-plank', name: 'Plank', requiredEquipment: [], muscleGroup: 'Core' },
  { id: 'ex-bench-press', name: 'Bench Press', requiredEquipment: ['Bench', 'Olympic Barbell'], muscleGroup: 'Chest' },
  { id: 'ex-incline-db-press', name: 'Incline Dumbbell Press', requiredEquipment: ['Bench', 'Dumbbells'], muscleGroup: 'Chest' },
  { id: 'ex-db-fly', name: 'Dumbbell Fly', requiredEquipment: ['Bench', 'Dumbbells'], muscleGroup: 'Chest' },
  { id: 'ex-barbell-squat', name: 'Barbell Squat', requiredEquipment: ['Olympic Barbell', 'Squat Rack'], muscleGroup: 'Legs' },
  { id: 'ex-deadlift', name: 'Deadlift', requiredEquipment: ['Olympic Barbell'], muscleGroup: 'Back' },
  { id: 'ex-romanian-dl', name: 'Romanian Deadlift', requiredEquipment: ['Olympic Barbell'], muscleGroup: 'Legs' },
  { id: 'ex-overhead-press', name: 'Overhead Press', requiredEquipment: ['Olympic Barbell'], muscleGroup: 'Shoulders' },
  { id: 'ex-db-shoulder-press', name: 'Dumbbell Shoulder Press', requiredEquipment: ['Dumbbells'], muscleGroup: 'Shoulders' },
  { id: 'ex-lateral-raise', name: 'Lateral Raise', requiredEquipment: ['Dumbbells'], muscleGroup: 'Shoulders' },
  { id: 'ex-db-row', name: 'Dumbbell Row', requiredEquipment: ['Dumbbells', 'Bench'], muscleGroup: 'Back' },
  { id: 'ex-barbell-row', name: 'Barbell Row', requiredEquipment: ['Olympic Barbell'], muscleGroup: 'Back' },
  { id: 'ex-bicep-curl-db', name: 'Dumbbell Bicep Curl', requiredEquipment: ['Dumbbells'], muscleGroup: 'Arms' },
  { id: 'ex-ez-curl', name: 'EZ Bar Curl', requiredEquipment: ['EZ Curl Bar'], muscleGroup: 'Arms' },
  { id: 'ex-skullcrusher', name: 'Skull Crusher', requiredEquipment: ['EZ Curl Bar', 'Bench'], muscleGroup: 'Arms' },
  { id: 'ex-tricep-ext-db', name: 'Overhead Tricep Extension', requiredEquipment: ['Dumbbells'], muscleGroup: 'Arms' },
  { id: 'ex-goblet-squat', name: 'Goblet Squat', requiredEquipment: ['Dumbbells'], muscleGroup: 'Legs' },
  { id: 'ex-lunge-db', name: 'Dumbbell Lunge', requiredEquipment: ['Dumbbells'], muscleGroup: 'Legs' },
  { id: 'ex-hip-thrust', name: 'Hip Thrust', requiredEquipment: ['Bench', 'Olympic Barbell'], muscleGroup: 'Legs' },
  { id: 'ex-kb-swing', name: 'Kettlebell Swing', requiredEquipment: ['Kettlebell'], muscleGroup: 'Full Body' },
];

/** Common bits of kit offered as quick-add suggestions on the Equipment tab. */
export const EQUIPMENT_SUGGESTIONS = [
  'Dumbbells',
  'Bench',
  'EZ Curl Bar',
  'Olympic Barbell',
  'Squat Rack',
  'Pull Up Bar',
  'Kettlebell',
  'Resistance Bands',
];

/* ------------------------------------------------------------------ */
/* Guitar - chords, progressions and songs                             */
/* ------------------------------------------------------------------ */

export const CHORD_INFO: ChordInfo[] = [
  { name: 'C', fingering: 'x32010', structure: 'C E G — root on the 3rd fret of the A string.', commonlySeenIn: 'Pop and folk; the anchor of the C-G-Am-F progression.' },
  { name: 'G', fingering: '320003', structure: 'G B D — root on the 3rd fret of the low E string.', commonlySeenIn: 'Country, folk and rock; nearly every campfire song.' },
  { name: 'D', fingering: 'xx0232', structure: 'D F# A — triangle shape on the top three strings.', commonlySeenIn: 'Folk and pop; pairs constantly with G and A.' },
  { name: 'A', fingering: 'x02220', structure: 'A C# E — three fingers in a row on the 2nd fret.', commonlySeenIn: 'Rock and blues; the I chord of countless 12-bar jams.' },
  { name: 'E', fingering: '022100', structure: 'E G# B — uses all six strings.', commonlySeenIn: 'Blues and rock; the foundation of the E-shape barre chord.' },
  { name: 'Am', fingering: 'x02210', structure: 'A C E — the E major shape shifted one string over.', commonlySeenIn: 'Sad pop ballads and Spanish-flavoured pieces.' },
  { name: 'Em', fingering: '022000', structure: 'E G B — the easiest chord on the instrument.', commonlySeenIn: 'Rock and metal; the relative minor of G major.' },
  { name: 'Dm', fingering: 'xx0231', structure: 'D F A — compact shape on the top four strings.', commonlySeenIn: 'Melancholy folk and classical-leaning pieces.' },
  { name: 'F', fingering: '133211', structure: 'F A C — the famous first barre chord.', commonlySeenIn: 'Pop and rock; the IV chord in the key of C.' },
  { name: 'B7', fingering: 'x21202', structure: 'B D# F# A — a stretchy four-finger shape.', commonlySeenIn: 'Blues turnarounds in the key of E.' },
  { name: 'Bm', fingering: 'x24432', structure: 'B D F# — the A-minor-shape barre at the 2nd fret.', commonlySeenIn: 'Pop ballads in D major and rock in A major.' },
  { name: 'A7', fingering: 'x02020', structure: 'A C# E G — open A with two fingers lifted.', commonlySeenIn: 'Blues and country turnarounds.' },
  { name: 'E7', fingering: '020100', structure: 'E G# B D — open E with the D string opened up.', commonlySeenIn: 'Delta blues and rock and roll.' },
  { name: 'Cadd9', fingering: 'x32033', structure: 'C E G D — C with the top two strings ringing.', commonlySeenIn: '90s rock and acoustic pop; loves to follow G.' },
  { name: 'Dsus4', fingering: 'xx0233', structure: 'D G A — D with an added pinky.', commonlySeenIn: 'Folk rock embellishments around the D chord.' },
  { name: 'Fmaj7', fingering: 'xx3210', structure: 'F A C E — the friendly F.', commonlySeenIn: 'Dreamy pop and bedroom indie.' },
  { name: 'Gm', fingering: '355333', structure: 'G Bb D — the E-minor-shape barre at the 3rd fret.', commonlySeenIn: 'Funk vamps and moody pop.' },
  { name: 'F#m', fingering: '244222', structure: 'F# A C# — the E-minor-shape barre at the 2nd fret.', commonlySeenIn: 'Pop in the key of A and rock in E.' },
  { name: 'Am7', fingering: 'x02010', structure: 'A C E G — Am with the ring finger lifted.', commonlySeenIn: 'Jazz, neo-soul and mellow pop.' },
  { name: 'Cmaj7', fingering: 'x32000', structure: 'C E G B — C with one finger lifted.', commonlySeenIn: 'Jazz standards and lo-fi progressions.' },
  { name: 'Dm7', fingering: 'xx0211', structure: 'D F A C — Dm softened with a flat 7.', commonlySeenIn: 'Jazz ii-V-I progressions in C.' },
  { name: 'G7', fingering: '320001', structure: 'G B D F — G leaning toward C.', commonlySeenIn: 'Blues in G and jazz cadences.' },
  { name: 'Bdim', fingering: 'x2343x', structure: 'B D F — a tense diminished shape.', commonlySeenIn: 'Jazz passing chords and classical cadences.' },
  { name: 'E5', fingering: '022xxx', structure: 'E B — root and fifth only, a power chord.', commonlySeenIn: 'Metal and punk riffs with distortion.' },
  { name: 'A5', fingering: 'x022xx', structure: 'A E — a movable two-finger power chord.', commonlySeenIn: 'Metal, punk and grunge rhythm parts.' },
];

export const PROGRESSIONS: Progression[] = [
  { id: 'prog-pop-1', chords: ['C', 'G', 'Am', 'F'], style: 'Pop' },
  { id: 'prog-pop-2', chords: ['Am', 'F', 'C', 'G'], style: 'Pop' },
  { id: 'prog-pop-3', chords: ['C', 'Am', 'F', 'G'], style: 'Pop' },
  { id: 'prog-pop-4', chords: ['G', 'Em', 'C', 'D'], style: 'Pop' },
  { id: 'prog-rock-1', chords: ['A', 'D', 'E'], style: 'Rock' },
  { id: 'prog-rock-2', chords: ['G', 'Cadd9', 'Dsus4'], style: 'Rock' },
  { id: 'prog-rock-3', chords: ['E', 'D', 'A'], style: 'Rock' },
  { id: 'prog-rock-4', chords: ['Am', 'C', 'G', 'D'], style: 'Rock' },
  { id: 'prog-metal-1', chords: ['Em', 'C', 'G', 'D'], style: 'Metal' },
  { id: 'prog-metal-2', chords: ['E5', 'A5', 'G', 'Em'], style: 'Metal' },
  { id: 'prog-metal-3', chords: ['Em', 'G', 'D', 'Am'], style: 'Metal' },
  { id: 'prog-metal-4', chords: ['E5', 'G', 'A5', 'C'], style: 'Metal' },
  { id: 'prog-jazz-1', chords: ['Dm7', 'G7', 'Cmaj7'], style: 'Jazz' },
  { id: 'prog-jazz-2', chords: ['Am7', 'Dm7', 'G7', 'Cmaj7'], style: 'Jazz' },
  { id: 'prog-jazz-3', chords: ['Cmaj7', 'Am7', 'Dm7', 'G7'], style: 'Jazz' },
  { id: 'prog-jazz-4', chords: ['Dm7', 'G7', 'Em', 'Am7'], style: 'Jazz' },
  { id: 'prog-blues-1', chords: ['E7', 'A7', 'B7'], style: 'Blues' },
  { id: 'prog-blues-2', chords: ['A7', 'D', 'E7'], style: 'Blues' },
  { id: 'prog-blues-3', chords: ['E', 'A', 'B7'], style: 'Blues' },
  { id: 'prog-blues-4', chords: ['G7', 'C', 'D', 'G7'], style: 'Blues' },
  { id: 'prog-folk-1', chords: ['G', 'C', 'D', 'G'], style: 'Folk' },
  { id: 'prog-folk-2', chords: ['Am', 'G', 'F', 'E'], style: 'Folk' },
  { id: 'prog-folk-3', chords: ['G', 'D', 'C', 'G'], style: 'Folk' },
  { id: 'prog-folk-4', chords: ['Em', 'Am', 'D', 'G'], style: 'Folk' },
  { id: 'prog-country-1', chords: ['G', 'D', 'Em', 'C'], style: 'Country' },
  { id: 'prog-country-2', chords: ['A', 'E', 'D', 'A'], style: 'Country' },
  { id: 'prog-country-3', chords: ['D', 'G', 'A', 'D'], style: 'Country' },
  { id: 'prog-country-4', chords: ['C', 'F', 'G', 'C'], style: 'Country' },
  { id: 'prog-funk-1', chords: ['Em', 'A7', 'Em', 'A7'], style: 'Funk' },
  { id: 'prog-funk-2', chords: ['Gm', 'C', 'Gm', 'C'], style: 'Funk' },
  { id: 'prog-funk-3', chords: ['Am7', 'D', 'Am7', 'D'], style: 'Funk' },
  { id: 'prog-funk-4', chords: ['E7', 'A7', 'E7', 'A7'], style: 'Funk' },
];

export interface Song {
  id: string;
  title: string;
  artist: string;
  chords: string[];
  url: string;
}

export const SONGS: Song[] = [
  { id: 'song-1', title: 'Knockin\' on Heaven\'s Door', artist: 'Bob Dylan', chords: ['G', 'D', 'Am', 'C'], url: 'https://tabs.ultimate-guitar.com/tab/bob-dylan/knockin-on-heavens-door-chords-1244912' },
  { id: 'song-2', title: 'Wonderwall', artist: 'Oasis', chords: ['Em', 'G', 'Dsus4', 'A7', 'Cadd9'], url: 'https://tabs.ultimate-guitar.com/tab/oasis/wonderwall-chords-27596' },
  { id: 'song-3', title: 'Wish You Were Here', artist: 'Pink Floyd', chords: ['Em', 'G', 'A7', 'C', 'D', 'Am'], url: 'https://tabs.ultimate-guitar.com/tab/pink-floyd/wish-you-were-here-chords-44555' },
  { id: 'song-4', title: 'Horse with No Name', artist: 'America', chords: ['Em', 'D'], url: 'https://tabs.ultimate-guitar.com/tab/america/a-horse-with-no-name-chords-59609' },
  { id: 'song-5', title: 'Sweet Home Alabama', artist: 'Lynyrd Skynyrd', chords: ['D', 'C', 'G'], url: 'https://tabs.ultimate-guitar.com/tab/lynyrd-skynyrd/sweet-home-alabama-chords-89432' },
  { id: 'song-6', title: 'Stand By Me', artist: 'Ben E. King', chords: ['G', 'Em', 'C', 'D'], url: 'https://tabs.ultimate-guitar.com/tab/ben-e-king/stand-by-me-chords-1077927' },
  { id: 'song-7', title: 'Hey Joe', artist: 'Jimi Hendrix', chords: ['C', 'G', 'D', 'A', 'E'], url: 'https://tabs.ultimate-guitar.com/tab/jimi-hendrix/hey-joe-chords-86353' },
  { id: 'song-8', title: 'Three Little Birds', artist: 'Bob Marley', chords: ['A', 'D', 'E'], url: 'https://tabs.ultimate-guitar.com/tab/bob-marley/three-little-birds-chords-1062417' },
  { id: 'song-9', title: 'House of the Rising Sun', artist: 'The Animals', chords: ['Am', 'C', 'D', 'F', 'E'], url: 'https://tabs.ultimate-guitar.com/tab/the-animals/house-of-the-rising-sun-chords-71229' },
  { id: 'song-10', title: 'Zombie', artist: 'The Cranberries', chords: ['Em', 'C', 'G', 'D'], url: 'https://tabs.ultimate-guitar.com/tab/the-cranberries/zombie-chords-1052414' },
];

/* ------------------------------------------------------------------ */
/* Cooking - ingredient suggestions                                    */
/* ------------------------------------------------------------------ */

export interface IngredientSuggestion {
  name: string;
  category: IngredientCategory;
}

export const INGREDIENT_SUGGESTIONS: IngredientSuggestion[] = [
  { name: 'Chicken breast', category: 'Meat' },
  { name: 'Beef mince', category: 'Meat' },
  { name: 'Bacon', category: 'Meat' },
  { name: 'Sausages', category: 'Meat' },
  { name: 'Pork chops', category: 'Meat' },
  { name: 'Salmon fillet', category: 'Fish' },
  { name: 'Cod fillet', category: 'Fish' },
  { name: 'Prawns', category: 'Fish' },
  { name: 'Milk', category: 'Dairy' },
  { name: 'Butter', category: 'Dairy' },
  { name: 'Cheddar cheese', category: 'Dairy' },
  { name: 'Eggs', category: 'Dairy' },
  { name: 'Yoghurt', category: 'Dairy' },
  { name: 'Double cream', category: 'Dairy' },
  { name: 'Onion', category: 'Veg' },
  { name: 'Garlic', category: 'Veg' },
  { name: 'Potatoes', category: 'Veg' },
  { name: 'Carrots', category: 'Veg' },
  { name: 'Broccoli', category: 'Veg' },
  { name: 'Bell pepper', category: 'Veg' },
  { name: 'Tomatoes', category: 'Veg' },
  { name: 'Mushrooms', category: 'Veg' },
  { name: 'Spinach', category: 'Veg' },
  { name: 'Courgette', category: 'Veg' },
  { name: 'Lemon', category: 'Fruit' },
  { name: 'Lime', category: 'Fruit' },
  { name: 'Apples', category: 'Fruit' },
  { name: 'Bananas', category: 'Fruit' },
  { name: 'Frozen peas', category: 'Frozen' },
  { name: 'Frozen sweetcorn', category: 'Frozen' },
  { name: 'Oven chips', category: 'Frozen' },
  { name: 'Frozen mixed veg', category: 'Frozen' },
  { name: 'Rice', category: 'Carbs' },
  { name: 'Pasta', category: 'Carbs' },
  { name: 'Spaghetti', category: 'Carbs' },
  { name: 'Bread', category: 'Carbs' },
  { name: 'Noodles', category: 'Carbs' },
  { name: 'Flour', category: 'Carbs' },
  { name: 'Chopped tomatoes', category: 'Tinned' },
  { name: 'Baked beans', category: 'Tinned' },
  { name: 'Coconut milk', category: 'Tinned' },
  { name: 'Tinned tuna', category: 'Tinned' },
  { name: 'Kidney beans', category: 'Tinned' },
  { name: 'Salt', category: 'Seasoning' },
  { name: 'Black pepper', category: 'Seasoning' },
  { name: 'Paprika', category: 'Seasoning' },
  { name: 'Curry powder', category: 'Seasoning' },
  { name: 'Mixed herbs', category: 'Seasoning' },
  { name: 'Chilli flakes', category: 'Seasoning' },
  { name: 'Cumin', category: 'Seasoning' },
  { name: 'Soy sauce', category: 'Seasoning' },
  { name: 'Olive oil', category: 'Seasoning' },
  { name: 'Stock cubes', category: 'Seasoning' },
  { name: 'Honey', category: 'Other' },
  { name: 'Tomato ketchup', category: 'Other' },
];

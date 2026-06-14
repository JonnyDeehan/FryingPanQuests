import { useMemo, useState } from 'react';
import { useData } from '../../context/DataContext';
import { newId } from '../../services';
import { EXERCISE_CATALOGUE } from '../../data/presets';
import type { Workout } from '../../types';
import {
  AddButton,
  CardGrid,
  DangerButton,
  EmptyState,
  FormRow,
  MutedText,
  PrimaryButton,
  SecondaryButton,
  SectionTitle,
  TextInput,
} from '../../styles/shared';
import {
  ExerciseList,
  ExercisePickItem,
  ExercisePickList,
  ExerciseRow,
  ModeRow,
  PickerCard,
  PromptBox,
  RemoveExerciseButton,
  WorkoutCard,
  WorkoutCardHeader,
} from './WorkoutPlans.styles';

type EquipmentMode = 'any' | 'equipment';

interface WorkoutPlansProps {
  onGoToEquipment: () => void;
}

export function WorkoutPlans({ onGoToEquipment }: WorkoutPlansProps) {
  const { data, saveWorkout, deleteWorkout } = useData();
  const workouts = data.workouts.workouts;
  const ownedEquipment = data.workouts.equipment;

  // The editor is used both for creating a workout and for adding exercises
  // to an existing one (editingId set).
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [mode, setMode] = useState<EquipmentMode>('any');
  const [selected, setSelected] = useState<string[]>([]);

  const ownedNames = useMemo(
    () => new Set(ownedEquipment.map((e) => e.name.toLowerCase())),
    [ownedEquipment],
  );

  const availableExercises = useMemo(() => {
    if (mode === 'any') return EXERCISE_CATALOGUE;
    return EXERCISE_CATALOGUE.filter((ex) =>
      ex.requiredEquipment.every((req) => ownedNames.has(req.toLowerCase())),
    );
  }, [mode, ownedNames]);

  const openCreate = () => {
    setEditingId(null);
    setName('');
    setMode('any');
    setSelected([]);
    setEditorOpen(true);
  };

  const openAddTo = (workout: Workout) => {
    setEditingId(workout.id);
    setName(workout.name);
    setMode('any');
    setSelected(workout.exerciseIds);
    setEditorOpen(true);
  };

  const toggleExercise = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSave = () => {
    saveWorkout({ id: editingId ?? newId('workout'), name: name.trim(), exerciseIds: selected });
    setEditorOpen(false);
  };

  const exerciseName = (id: string) =>
    EXERCISE_CATALOGUE.find((ex) => ex.id === id)?.name ?? 'Unknown exercise';

  const removeExercise = (workout: Workout, exerciseId: string) => {
    saveWorkout({ ...workout, exerciseIds: workout.exerciseIds.filter((x) => x !== exerciseId) });
  };

  return (
    <div>
      <FormRow>
        <SectionTitle style={{ marginBottom: 0 }}>Your workouts</SectionTitle>
        <PrimaryButton onClick={openCreate}>Create a workout</PrimaryButton>
      </FormRow>

      {editorOpen && (
        <PickerCard>
          <FormRow>
            <TextInput
              placeholder="Workout name (e.g. Push Day)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={editingId !== null}
            />
          </FormRow>

          <ModeRow>
            <label>
              <input
                type="radio"
                name="equipment-mode"
                checked={mode === 'any'}
                onChange={() => setMode('any')}
              />
              Any equipment
            </label>
            <label>
              <input
                type="radio"
                name="equipment-mode"
                checked={mode === 'equipment'}
                onChange={() => setMode('equipment')}
              />
              Based on available equipment
            </label>
          </ModeRow>

          {mode === 'equipment' && ownedEquipment.length === 0 ? (
            <PromptBox>
              <span>
                You haven&apos;t added any equipment yet, so there&apos;s nothing to filter by.
              </span>
              <SecondaryButton onClick={onGoToEquipment}>
                Add equipment in the Equipment tab
              </SecondaryButton>
            </PromptBox>
          ) : (
            <ExercisePickList>
              {availableExercises.map((ex) => {
                const isSelected = selected.includes(ex.id);
                return (
                  <ExercisePickItem
                    key={ex.id}
                    $selected={isSelected}
                    onClick={() => toggleExercise(ex.id)}
                  >
                    <span>
                      {ex.name}
                      <small>
                        {ex.muscleGroup} ·{' '}
                        {ex.requiredEquipment.length > 0
                          ? ex.requiredEquipment.join(', ')
                          : 'Bodyweight'}
                      </small>
                    </span>
                    <span aria-hidden>{isSelected ? '✓' : '+'}</span>
                  </ExercisePickItem>
                );
              })}
            </ExercisePickList>
          )}

          <FormRow>
            <PrimaryButton onClick={handleSave} disabled={name.trim() === ''}>
              {editingId ? 'Update workout' : 'Save workout'}
            </PrimaryButton>
            <SecondaryButton onClick={() => setEditorOpen(false)}>Cancel</SecondaryButton>
            <MutedText style={{ margin: 0 }}>{selected.length} exercise(s) selected</MutedText>
          </FormRow>
        </PickerCard>
      )}

      {workouts.length === 0 && !editorOpen ? (
        <EmptyState>
          No workouts yet. Hit <strong>Create a workout</strong> to put your first plan together.
        </EmptyState>
      ) : (
        <CardGrid>
          {workouts.map((workout) => (
            <WorkoutCard key={workout.id}>
              <WorkoutCardHeader>
                <h3>{workout.name}</h3>
                <AddButton
                  title="Add exercises to this workout"
                  onClick={() => openAddTo(workout)}
                >
                  +
                </AddButton>
              </WorkoutCardHeader>
              {workout.exerciseIds.length === 0 ? (
                <MutedText style={{ margin: 0 }}>No exercises yet — tap + to add some.</MutedText>
              ) : (
                <ExerciseList>
                  {workout.exerciseIds.map((id) => (
                    <ExerciseRow key={id}>
                      {exerciseName(id)}
                      <RemoveExerciseButton
                        title="Remove exercise"
                        onClick={() => removeExercise(workout, id)}
                      >
                        ✕
                      </RemoveExerciseButton>
                    </ExerciseRow>
                  ))}
                </ExerciseList>
              )}
              <DangerButton onClick={() => deleteWorkout(workout.id)}>
                Delete workout
              </DangerButton>
            </WorkoutCard>
          ))}
        </CardGrid>
      )}
    </div>
  );
}

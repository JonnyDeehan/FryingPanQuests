import { useMemo, useState } from 'react';
import Highcharts from 'highcharts';
import 'highcharts/modules/accessibility';
import HighchartsReact from 'highcharts-react-official';
import { useData } from '../../context/DataContext';
import { newId } from '../../services';
import { EXERCISE_CATALOGUE } from '../../data/presets';
import type { WeightItem } from '../../types';
import {
  DangerButton,
  Divider,
  EmptyState,
  FormRow,
  MutedText,
  PrimaryButton,
  SectionTitle,
  Select,
  TextInput,
} from '../../styles/shared';
import { ChartWrapper, EntriesTable, SuggestionBox } from './ProgressiveOverload.styles';

/**
 * Smallest achievable step up from the current weight, given the owned
 * weights. Dumbbell pairs are usable loads in themselves; plates must go on
 * in matching pairs (one per side), so 4x 2kg plates allow +4kg or +8kg.
 */
function suggestNextWeight(currentKg: number, weights: WeightItem[]): number | null {
  const candidates: number[] = [];
  for (const weight of weights) {
    if (weight.kind === 'dumbbell-pair' && weight.sizeKg > currentKg) {
      candidates.push(weight.sizeKg);
    }
  }

  // Each usable plate pair adds 2x its size; combine pairs across sizes.
  const pairIncrements = weights
    .filter((w) => w.kind === 'plate')
    .flatMap((w) => Array<number>(Math.floor(w.count / 2)).fill(w.sizeKg * 2));
  let sums = new Set<number>([0]);
  for (const increment of pairIncrements) {
    const next = new Set(sums);
    for (const sum of sums) next.add(sum + increment);
    sums = next;
  }
  for (const sum of sums) {
    if (sum > 0) candidates.push(currentKg + sum);
  }

  if (candidates.length === 0) return null;
  return Math.min(...candidates);
}

export function ProgressiveOverload() {
  const { data, saveOverloadEntry, deleteOverloadEntry } = useData();
  const { workouts, overloadEntries, weights } = data.workouts;

  // Every exercise that appears in at least one workout.
  const trackableExercises = useMemo(() => {
    const ids = new Set(workouts.flatMap((w) => w.exerciseIds));
    return EXERCISE_CATALOGUE.filter((ex) => ids.has(ex.id));
  }, [workouts]);

  const [exerciseId, setExerciseId] = useState('');
  const [week, setWeek] = useState(() => new Date().toISOString().slice(0, 10));
  const [weightKg, setWeightKg] = useState('');
  const [sets, setSets] = useState('3');
  const [reps, setReps] = useState('10');

  const selectedId = exerciseId || trackableExercises[0]?.id || '';
  const selectedExercise = trackableExercises.find((ex) => ex.id === selectedId);

  const entries = useMemo(
    () =>
      overloadEntries
        .filter((entry) => entry.exerciseId === selectedId)
        .sort((a, b) => a.week.localeCompare(b.week)),
    [overloadEntries, selectedId],
  );

  const lastEntry = entries[entries.length - 1];
  const suggestion = lastEntry ? suggestNextWeight(lastEntry.weightKg, weights) : null;

  const logEntry = () => {
    const weight = Number(weightKg);
    if (!selectedId || !Number.isFinite(weight) || weight < 0) return;
    saveOverloadEntry({
      id: newId('overload'),
      exerciseId: selectedId,
      week,
      weightKg: weight,
      sets: Math.max(1, Number(sets) || 1),
      reps: Math.max(1, Number(reps) || 1),
    });
    setWeightKg('');
  };

  const chartOptions: Highcharts.Options = {
    title: { text: undefined },
    chart: { backgroundColor: 'transparent', height: 320 },
    xAxis: { categories: entries.map((entry) => entry.week), title: { text: 'Week' } },
    yAxis: { title: { text: 'Weight (kg)' } },
    legend: { enabled: false },
    credits: { enabled: false },
    series: [
      {
        type: 'line',
        name: selectedExercise?.name ?? 'Weight',
        color: '#a4392f',
        data: entries.map((entry) => entry.weightKg),
      },
    ],
  };

  if (trackableExercises.length === 0) {
    return (
      <EmptyState>
        Create a workout with some exercises first — then you can track your lifts here.
      </EmptyState>
    );
  }

  return (
    <div>
      <SectionTitle>Track a lift</SectionTitle>
      <FormRow>
        <Select value={selectedId} onChange={(e) => setExerciseId(e.target.value)}>
          {trackableExercises.map((ex) => (
            <option key={ex.id} value={ex.id}>
              {ex.name}
            </option>
          ))}
        </Select>
        <TextInput
          type="date"
          value={week}
          onChange={(e) => setWeek(e.target.value)}
          title="Week of"
        />
        <TextInput
          type="number"
          min="0"
          step="0.25"
          placeholder="Weight (kg)"
          value={weightKg}
          onChange={(e) => setWeightKg(e.target.value)}
          style={{ width: '8rem' }}
        />
        <TextInput
          type="number"
          min="1"
          placeholder="Sets"
          value={sets}
          onChange={(e) => setSets(e.target.value)}
          style={{ width: '5rem' }}
        />
        <TextInput
          type="number"
          min="1"
          placeholder="Reps"
          value={reps}
          onChange={(e) => setReps(e.target.value)}
          style={{ width: '5rem' }}
        />
        <PrimaryButton onClick={logEntry} disabled={weightKg === ''}>
          Log it
        </PrimaryButton>
      </FormRow>

      {lastEntry && (
        <SuggestionBox>
          Last time you lifted <strong>{lastEntry.weightKg}kg</strong> ({lastEntry.sets}x
          {lastEntry.reps}).{' '}
          {suggestion !== null ? (
            <>
              Next time, try <strong>{suggestion}kg</strong> based on your available weights.
            </>
          ) : (
            <>Add your weights/plates on the Equipment tab to get a next-weight suggestion.</>
          )}
        </SuggestionBox>
      )}

      {entries.length === 0 ? (
        <MutedText>No lifts logged for {selectedExercise?.name} yet.</MutedText>
      ) : (
        <EntriesTable>
          <thead>
            <tr>
              <th>Week</th>
              <th>Weight</th>
              <th>Sets x Reps</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.id}>
                <td>{entry.week}</td>
                <td>{entry.weightKg}kg</td>
                <td>
                  {entry.sets}x{entry.reps}
                </td>
                <td>
                  <DangerButton onClick={() => deleteOverloadEntry(entry.id)}>
                    Remove
                  </DangerButton>
                </td>
              </tr>
            ))}
          </tbody>
        </EntriesTable>
      )}

      <Divider />

      <SectionTitle>Progress — {selectedExercise?.name}</SectionTitle>
      {entries.length === 0 ? (
        <MutedText>Log a few weeks of lifts to see your progress charted here.</MutedText>
      ) : (
        <ChartWrapper>
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </ChartWrapper>
      )}
    </div>
  );
}

import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { newId } from '../../services';
import { EQUIPMENT_SUGGESTIONS } from '../../data/presets';
import type { WeightKind } from '../../types';
import {
  AddButton,
  Divider,
  EmptyState,
  FormRow,
  MutedText,
  PrimaryButton,
  SectionTitle,
  Select,
  TextInput,
} from '../../styles/shared';
import {
  ChipList,
  ChipRemove,
  CountButton,
  ItemChip,
  SuggestionRow,
  SuggestionButton,
} from './Equipment.styles';

export function Equipment() {
  const { data, saveEquipmentItem, deleteEquipmentItem, saveWeight, deleteWeight } = useData();
  const equipment = data.workouts.equipment;
  const weights = data.workouts.weights;

  const [newEquipmentName, setNewEquipmentName] = useState('');
  const [weightFormOpen, setWeightFormOpen] = useState(false);
  const [weightSize, setWeightSize] = useState('');
  const [weightKind, setWeightKind] = useState<WeightKind>('dumbbell-pair');
  const [weightCount, setWeightCount] = useState('1');

  const addEquipment = (name: string) => {
    const trimmed = name.trim();
    if (trimmed === '') return;
    const exists = equipment.some((e) => e.name.toLowerCase() === trimmed.toLowerCase());
    if (!exists) saveEquipmentItem({ id: newId('equip'), name: trimmed });
    setNewEquipmentName('');
  };

  const addWeight = () => {
    const size = Number(weightSize);
    const count = Math.max(1, Math.floor(Number(weightCount)) || 1);
    if (!Number.isFinite(size) || size <= 0) return;
    // Same size and kind already registered? Just bump the count.
    const existing = weights.find((w) => w.sizeKg === size && w.kind === weightKind);
    if (existing) {
      saveWeight({ ...existing, count: existing.count + count });
    } else {
      saveWeight({ id: newId('weight'), sizeKg: size, kind: weightKind, count });
    }
    setWeightSize('');
    setWeightCount('1');
    setWeightFormOpen(false);
  };

  const changeCount = (id: string, delta: number) => {
    const weight = weights.find((w) => w.id === id);
    if (!weight) return;
    const count = weight.count + delta;
    if (count < 1) {
      deleteWeight(id);
    } else {
      saveWeight({ ...weight, count });
    }
  };

  const kindLabel = (kind: WeightKind) => (kind === 'dumbbell-pair' ? 'dumbbell pair' : 'plate');

  const remainingSuggestions = EQUIPMENT_SUGGESTIONS.filter(
    (s) => !equipment.some((e) => e.name.toLowerCase() === s.toLowerCase()),
  );

  return (
    <div>
      <SectionTitle>Equipment</SectionTitle>
      <FormRow>
        <TextInput
          placeholder="e.g. Dumbbells, Bench, EZ Curl Bar..."
          value={newEquipmentName}
          onChange={(e) => setNewEquipmentName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addEquipment(newEquipmentName)}
        />
        <PrimaryButton onClick={() => addEquipment(newEquipmentName)}>Add</PrimaryButton>
      </FormRow>

      {remainingSuggestions.length > 0 && (
        <SuggestionRow>
          {remainingSuggestions.map((suggestion) => (
            <SuggestionButton key={suggestion} onClick={() => addEquipment(suggestion)}>
              + {suggestion}
            </SuggestionButton>
          ))}
        </SuggestionRow>
      )}

      {equipment.length === 0 ? (
        <EmptyState>No equipment yet — add what you have so workouts can be tailored.</EmptyState>
      ) : (
        <ChipList>
          {equipment.map((item) => (
            <ItemChip key={item.id}>
              {item.name}
              <ChipRemove title="Remove" onClick={() => deleteEquipmentItem(item.id)}>
                ✕
              </ChipRemove>
            </ItemChip>
          ))}
        </ChipList>
      )}

      <Divider />

      <SectionTitle>
        Weights
        <AddButton title="Add a weight" onClick={() => setWeightFormOpen((open) => !open)}>
          +
        </AddButton>
      </SectionTitle>
      <MutedText>
        Register the dumbbell pairs and plates you own — progressive overload suggestions are
        based on these.
      </MutedText>

      {weightFormOpen && (
        <FormRow>
          <TextInput
            type="number"
            min="0"
            step="0.25"
            placeholder="Size (kg)"
            value={weightSize}
            onChange={(e) => setWeightSize(e.target.value)}
            style={{ width: '8rem' }}
          />
          <Select
            value={weightKind}
            onChange={(e) => setWeightKind(e.target.value as WeightKind)}
          >
            <option value="dumbbell-pair">Dumbbell pair</option>
            <option value="plate">Plate</option>
          </Select>
          <TextInput
            type="number"
            min="1"
            step="1"
            placeholder="How many"
            title="How many of these you own"
            value={weightCount}
            onChange={(e) => setWeightCount(e.target.value)}
            style={{ width: '7rem' }}
          />
          <PrimaryButton onClick={addWeight}>Add weight</PrimaryButton>
        </FormRow>
      )}

      {weights.length === 0 ? (
        <EmptyState>No weights yet — use the + button to add plates and dumbbell pairs.</EmptyState>
      ) : (
        <ChipList>
          {[...weights]
            .sort((a, b) => a.sizeKg - b.sizeKg)
            .map((weight) => (
              <ItemChip key={weight.id}>
                {weight.count} × {weight.sizeKg}kg {kindLabel(weight.kind)}
                <CountButton title="One fewer" onClick={() => changeCount(weight.id, -1)}>
                  −
                </CountButton>
                <CountButton title="One more" onClick={() => changeCount(weight.id, 1)}>
                  +
                </CountButton>
                <ChipRemove title="Remove all" onClick={() => deleteWeight(weight.id)}>
                  ✕
                </ChipRemove>
              </ItemChip>
            ))}
        </ChipList>
      )}
    </div>
  );
}

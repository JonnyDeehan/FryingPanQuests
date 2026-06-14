import { useMemo, useState } from 'react';
import { useData } from '../../context/DataContext';
import { newId } from '../../services';
import { PROGRESSIONS } from '../../data/presets';
import { musicStyleSchema } from '../../types';
import type { MusicStyle } from '../../types';
import {
  AddButton,
  Card,
  Chip,
  DangerButton,
  EmptyState,
  FormRow,
  MutedText,
  PrimaryButton,
  SecondaryButton,
  SectionTitle,
  Select,
  TextInput,
} from '../../styles/shared';
import {
  ChipRow,
  Legend,
  ProgressionList,
  ProgressionName,
  ProgressionRow,
  RowTags,
  StyleTag,
} from './Progressions.styles';

const ALL_STYLES = musicStyleSchema.options;

export function Progressions() {
  const { data, saveProgression, deleteProgression } = useData();
  const userProgressions = data.guitar.progressions;

  const [styleFilter, setStyleFilter] = useState('all');
  const [chordFilter, setChordFilter] = useState('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [newChords, setNewChords] = useState('');
  const [newStyle, setNewStyle] = useState<MusicStyle>('Pop');

  const learnedNames = useMemo(
    () => new Set(data.guitar.chords.filter((c) => c.learned).map((c) => c.name)),
    [data.guitar.chords],
  );

  // Presets plus the user's own progressions.
  const allProgressions = useMemo(
    () => [...PROGRESSIONS, ...userProgressions],
    [userProgressions],
  );
  const userIds = useMemo(() => new Set(userProgressions.map((p) => p.id)), [userProgressions]);

  const allChords = useMemo(
    () => [...new Set(allProgressions.flatMap((p) => p.chords))].sort(),
    [allProgressions],
  );

  const filtered = allProgressions.filter(
    (progression) =>
      (styleFilter === 'all' || progression.style === styleFilter) &&
      (chordFilter === 'all' || progression.chords.includes(chordFilter)),
  );

  const addProgression = () => {
    const chords = newChords
      .split(/[,\s]+/)
      .map((part) => part.trim())
      .filter((part) => part !== '');
    if (chords.length === 0) return;
    saveProgression({ id: newId('prog'), chords, style: newStyle });
    setNewChords('');
    setFormOpen(false);
  };

  return (
    <div>
      <SectionTitle>
        Chord progressions
        <AddButton title="Add your own progression" onClick={() => setFormOpen((open) => !open)}>
          +
        </AddButton>
      </SectionTitle>
      <MutedText>
        Select a progression to see which chords you already know (green) and which you still
        need to learn (amber).
      </MutedText>

      {formOpen && (
        <Card style={{ marginBottom: '1rem' }}>
          <FormRow>
            <TextInput
              placeholder="Chords, e.g. Am F C G"
              value={newChords}
              onChange={(e) => setNewChords(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addProgression()}
              style={{ flex: 1, minWidth: '200px' }}
            />
            <Select value={newStyle} onChange={(e) => setNewStyle(e.target.value as MusicStyle)}>
              {ALL_STYLES.map((style) => (
                <option key={style} value={style}>
                  {style}
                </option>
              ))}
            </Select>
            <PrimaryButton onClick={addProgression} disabled={newChords.trim() === ''}>
              Save progression
            </PrimaryButton>
            <SecondaryButton onClick={() => setFormOpen(false)}>Cancel</SecondaryButton>
          </FormRow>
        </Card>
      )}

      <FormRow>
        <Select value={styleFilter} onChange={(e) => setStyleFilter(e.target.value)}>
          <option value="all">All styles</option>
          {ALL_STYLES.map((style) => (
            <option key={style} value={style}>
              {style}
            </option>
          ))}
        </Select>
        <Select value={chordFilter} onChange={(e) => setChordFilter(e.target.value)}>
          <option value="all">Any chord</option>
          {allChords.map((chord) => (
            <option key={chord} value={chord}>
              Contains {chord}
            </option>
          ))}
        </Select>
      </FormRow>

      <Legend>
        <span>🟢 Learned</span>
        <span>🟠 Still to learn</span>
      </Legend>

      {filtered.length === 0 ? (
        <EmptyState>No progressions match those filters.</EmptyState>
      ) : (
        <ProgressionList>
          {filtered.map((progression) => {
            const selected = selectedId === progression.id;
            return (
              <ProgressionRow
                key={progression.id}
                role="button"
                tabIndex={0}
                $selected={selected}
                onClick={() => setSelectedId(selected ? null : progression.id)}
                onKeyDown={(e) =>
                  e.key === 'Enter' && setSelectedId(selected ? null : progression.id)
                }
              >
                <ProgressionName>{progression.chords.join(' – ')}</ProgressionName>
                <RowTags>
                  <StyleTag>{progression.style}</StyleTag>
                  {userIds.has(progression.id) && (
                    <DangerButton
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteProgression(progression.id);
                      }}
                    >
                      Delete
                    </DangerButton>
                  )}
                </RowTags>
                {selected && (
                  <ChipRow>
                    {progression.chords.map((chord, index) => (
                      <Chip
                        key={`${chord}-${index}`}
                        $tone={learnedNames.has(chord) ? 'success' : 'warning'}
                      >
                        {chord} {learnedNames.has(chord) ? '✓' : '…'}
                      </Chip>
                    ))}
                  </ChipRow>
                )}
              </ProgressionRow>
            );
          })}
        </ProgressionList>
      )}
    </div>
  );
}

import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { newId } from '../../services';
import { CHORD_INFO } from '../../data/presets';
import { searchChordsOnline } from '../../onlineSources';
import type { OnlineChord } from '../../onlineSources';
import type { Chord } from '../../types';
import { ChordDiagram } from '../../components/ChordDiagram';
import {
  AddButton,
  CardGrid,
  Divider,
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
  ChordCard,
  ChordName,
  DetailActions,
  DetailBody,
  DetailCard,
  OnlineCard,
  OnlineError,
} from './Chords.styles';

/** Diagram shape for a chord - its own fingering, or the preset one. */
function fingeringFor(chord: Chord): string | undefined {
  return chord.fingering ?? CHORD_INFO.find((info) => info.name === chord.name)?.fingering;
}

export function Chords() {
  const { data, saveChord } = useData();
  const chords = data.guitar.chords;

  const learned = chords.filter((chord) => chord.learned);
  const unlearned = chords.filter((chord) => !chord.learned);

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [quickAddId, setQuickAddId] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<OnlineChord[] | null>(null);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const expanded = chords.find((chord) => chord.id === expandedId);
  const expandedInfo = expanded
    ? CHORD_INFO.find((info) => info.name === expanded.name)
    : undefined;

  const setLearned = (id: string, value: boolean) => {
    const chord = chords.find((c) => c.id === id);
    if (chord) saveChord({ ...chord, learned: value });
    setExpandedId(null);
    setQuickAddOpen(false);
  };

  const toggleExpanded = (id: string) => setExpandedId((current) => (current === id ? null : id));

  const runSearch = async () => {
    const query = searchQuery.trim();
    if (query === '') return;
    setSearching(true);
    setSearchError(null);
    setSearchResults(null);
    try {
      setSearchResults(await searchChordsOnline(query));
    } catch {
      setSearchError("Couldn't reach the chord service — check your connection and try again.");
    } finally {
      setSearching(false);
    }
  };

  const inLibrary = (name: string) =>
    chords.some((chord) => chord.name.toLowerCase() === name.toLowerCase());

  const addOnlineChord = (result: OnlineChord) => {
    if (inLibrary(result.name)) return;
    saveChord({ id: newId('chord'), name: result.name, learned: false, fingering: result.fingering });
  };

  const expandedFingering = expanded ? fingeringFor(expanded) : undefined;
  const detail = expanded && (
    <DetailCard>
      {expandedFingering && <ChordDiagram fingering={expandedFingering} width={120} />}
      <DetailBody>
        <h3>{expanded.name}</h3>
        {expandedInfo ? (
          <dl>
            <dt>Structure</dt>
            <dd>{expandedInfo.structure}</dd>
            <dt>Where you often see it</dt>
            <dd>{expandedInfo.commonlySeenIn}</dd>
          </dl>
        ) : (
          <MutedText>Added from online search — no extra notes for this one yet.</MutedText>
        )}
        <DetailActions>
          {expanded.learned ? (
            <SecondaryButton onClick={() => setLearned(expanded.id, false)}>
              Mark as not learned
            </SecondaryButton>
          ) : (
            <PrimaryButton onClick={() => setLearned(expanded.id, true)}>
              Mark as learned ✓
            </PrimaryButton>
          )}
          <SecondaryButton onClick={() => setExpandedId(null)}>Close</SecondaryButton>
        </DetailActions>
      </DetailBody>
    </DetailCard>
  );

  const renderChordCard = (chord: Chord) => {
    const fingering = fingeringFor(chord);
    return (
      <ChordCard key={chord.id} $learned={chord.learned} onClick={() => toggleExpanded(chord.id)}>
        <ChordName>
          {chord.name}
          {chord.learned ? ' ✓' : ''}
        </ChordName>
        {fingering && <ChordDiagram fingering={fingering} width={72} />}
      </ChordCard>
    );
  };

  return (
    <div>
      <SectionTitle>
        Chords I know
        <AddButton
          title="Add a chord you've learned"
          onClick={() => setQuickAddOpen((open) => !open)}
        >
          +
        </AddButton>
      </SectionTitle>

      {quickAddOpen && (
        <FormRow>
          <Select value={quickAddId} onChange={(e) => setQuickAddId(e.target.value)}>
            <option value="">Pick a chord...</option>
            {unlearned.map((chord) => (
              <option key={chord.id} value={chord.id}>
                {chord.name}
              </option>
            ))}
          </Select>
          <PrimaryButton
            disabled={quickAddId === ''}
            onClick={() => setLearned(quickAddId, true)}
          >
            I know this one
          </PrimaryButton>
        </FormRow>
      )}

      {learned.length === 0 ? (
        <EmptyState>
          Nothing yet — tap a chord below to read about it and mark it as learned.
        </EmptyState>
      ) : (
        <CardGrid>{learned.map(renderChordCard)}</CardGrid>
      )}

      {expanded?.learned && detail}

      <Divider />

      <SectionTitle>New chords</SectionTitle>
      <MutedText>Click a chord to see its structure and where it tends to show up.</MutedText>
      {unlearned.length === 0 ? (
        <EmptyState>You&apos;ve learned every chord in the library. Impressive! 🎸</EmptyState>
      ) : (
        <CardGrid>{unlearned.map(renderChordCard)}</CardGrid>
      )}

      {expanded && !expanded.learned && detail}

      <Divider />

      <SectionTitle>Find more chords online</SectionTitle>
      <MutedText>
        Search a guitar chord database by name (e.g. &quot;Cmaj7&quot;, &quot;F#m&quot;,
        &quot;Bsus4&quot; — or just &quot;A&quot; for everything in A) and add results to your
        library.
      </MutedText>
      <FormRow>
        <TextInput
          placeholder="Chord name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && void runSearch()}
        />
        <PrimaryButton onClick={() => void runSearch()} disabled={searching}>
          {searching ? 'Searching…' : 'Search'}
        </PrimaryButton>
      </FormRow>
      {searchError && <OnlineError>{searchError}</OnlineError>}
      {searchResults && searchResults.length === 0 && (
        <MutedText>No chords found for that name.</MutedText>
      )}
      {searchResults && searchResults.length > 0 && (
        <CardGrid>
          {searchResults.map((result) => (
            <OnlineCard key={`${result.name}-${result.fingering}`}>
              <ChordName>{result.name}</ChordName>
              <ChordDiagram fingering={result.fingering} width={72} />
              {inLibrary(result.name) ? (
                <MutedText style={{ margin: 0 }}>Already in your library</MutedText>
              ) : (
                <SecondaryButton onClick={() => addOnlineChord(result)}>
                  Add to library
                </SecondaryButton>
              )}
            </OnlineCard>
          ))}
        </CardGrid>
      )}
    </div>
  );
}

import { useMemo } from 'react';
import { useData } from '../../context/DataContext';
import { SONGS } from '../../data/presets';
import { Chip, Divider, EmptyState, MutedText, SectionTitle } from '../../styles/shared';
import { ChordChips, SongList, SongRow, SongTitle } from './Songs.styles';

export function Songs() {
  const { data } = useData();

  const learnedNames = useMemo(
    () => new Set(data.guitar.chords.filter((c) => c.learned).map((c) => c.name)),
    [data.guitar.chords],
  );

  const ready = SONGS.filter((song) => song.chords.every((chord) => learnedNames.has(chord)));
  const notReady = SONGS.filter((song) => !song.chords.every((chord) => learnedNames.has(chord)));

  return (
    <div>
      <SectionTitle>Songs you can play</SectionTitle>
      <MutedText>
        These songs only use chords you&apos;ve marked as learned. Click one to open it on
        Ultimate Guitar in a new tab.
      </MutedText>
      {ready.length === 0 ? (
        <EmptyState>
          No matches yet — learn a few more chords on the Chords tab and songs will appear here.
        </EmptyState>
      ) : (
        <SongList>
          {ready.map((song) => (
            <SongRow key={song.id} href={song.url} target="_blank" rel="noopener noreferrer">
              <SongTitle>
                {song.title}
                <small>{song.artist}</small>
              </SongTitle>
              <ChordChips>
                {song.chords.map((chord) => (
                  <Chip key={chord} $tone="success">
                    {chord}
                  </Chip>
                ))}
              </ChordChips>
            </SongRow>
          ))}
        </SongList>
      )}

      <Divider />

      <SectionTitle>A few chords away</SectionTitle>
      <MutedText>Amber chords are the ones you still need to learn.</MutedText>
      <SongList>
        {notReady.map((song) => (
          <SongRow key={song.id} href={song.url} target="_blank" rel="noopener noreferrer">
            <SongTitle>
              {song.title}
              <small>{song.artist}</small>
            </SongTitle>
            <ChordChips>
              {song.chords.map((chord) => (
                <Chip key={chord} $tone={learnedNames.has(chord) ? 'success' : 'warning'}>
                  {chord}
                </Chip>
              ))}
            </ChordChips>
          </SongRow>
        ))}
      </SongList>
    </div>
  );
}

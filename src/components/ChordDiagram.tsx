interface ChordDiagramProps {
  /** Fret per string, low E to high E. Compact ("x32010") or space
   *  separated for frets above 9 ("x 10 12 12 11 10"). */
  fingering: string;
  width?: number;
}

const LINE = '#7a6f63';
const INK = '#2b2118';
const DOT = '#a4392f';

/** Small SVG fretboard diagram, in the style of chord charts on tab sites. */
export function ChordDiagram({ fingering, width = 80 }: ChordDiagramProps) {
  const tokens = fingering.includes(' ')
    ? fingering.trim().split(/\s+/)
    : fingering.trim().split('');
  if (tokens.length !== 6) return null;

  const frets = tokens.map((t) => (t.toLowerCase() === 'x' ? -1 : Number.parseInt(t, 10)));
  if (frets.some((f) => Number.isNaN(f))) return null;

  const fretted = frets.filter((f) => f > 0);
  const maxFret = fretted.length > 0 ? Math.max(...fretted) : 0;
  // Open-position chords show the nut; higher chords shift to a base fret.
  const baseFret = maxFret > 4 ? Math.min(...fretted) : 1;
  const rows = Math.max(4, maxFret - baseFret + 1);

  const left = 14;
  const right = 86;
  const top = 22;
  const bottom = 112;
  const stringGap = (right - left) / 5;
  const rowGap = (bottom - top) / rows;

  return (
    <svg viewBox="0 0 100 118" width={width} role="img" aria-label={`Chord shape ${fingering}`}>
      {/* nut or top fret line */}
      <line
        x1={left}
        y1={top}
        x2={right}
        y2={top}
        stroke={INK}
        strokeWidth={baseFret === 1 ? 4 : 1.5}
      />
      {/* fret lines */}
      {Array.from({ length: rows }, (_, r) => (
        <line
          key={r}
          x1={left}
          y1={top + (r + 1) * rowGap}
          x2={right}
          y2={top + (r + 1) * rowGap}
          stroke={LINE}
          strokeWidth={1}
        />
      ))}
      {/* strings */}
      {Array.from({ length: 6 }, (_, s) => (
        <line
          key={s}
          x1={left + s * stringGap}
          y1={top}
          x2={left + s * stringGap}
          y2={bottom}
          stroke={LINE}
          strokeWidth={1}
        />
      ))}
      {/* base fret label */}
      {baseFret > 1 && (
        <text x={right + 4} y={top + rowGap * 0.65} fontSize={9} fill={INK}>
          {baseFret}fr
        </text>
      )}
      {/* open / muted markers and dots */}
      {frets.map((fret, s) => {
        const x = left + s * stringGap;
        if (fret === -1) {
          return (
            <text key={s} x={x} y={14} fontSize={10} fill={INK} textAnchor="middle">
              ✕
            </text>
          );
        }
        if (fret === 0) {
          return <circle key={s} cx={x} cy={10} r={3.4} fill="none" stroke={INK} strokeWidth={1.2} />;
        }
        const y = top + (fret - baseFret + 0.5) * rowGap;
        return <circle key={s} cx={x} cy={y} r={5.2} fill={DOT} />;
      })}
    </svg>
  );
}

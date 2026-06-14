import { useRef, useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import { useData } from '../context/DataContext';
import { Divider, MutedText, PrimaryButton, SecondaryButton, SectionTitle } from '../styles/shared';
import {
  DataActions,
  FeatureCard,
  FeatureDescription,
  FeatureGrid,
  FeatureIcon,
  FeatureName,
  HiddenFileInput,
} from './Home.styles';

const FEATURES = [
  {
    to: '/workouts',
    icon: '🏋️',
    name: 'Workouts',
    description: 'Build workout plans, track your kit and progressively overload.',
  },
  {
    to: '/guitar',
    icon: '🎸',
    name: 'Guitar',
    description: 'Learn new chords, find songs and explore progressions.',
  },
  {
    to: '/cooking',
    icon: '🥘',
    name: 'Cooking',
    description: 'Track your ingredients and figure out what you can cook tonight.',
  },
];

export function Home() {
  const { exportData, importData } = useData();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMessage, setImportMessage] = useState<string | null>(null);

  const handleExport = () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'fryingpan-data.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (file: File) => {
    try {
      importData(await file.text());
      setImportMessage('Configuration imported successfully. ✅');
    } catch {
      setImportMessage('That file is not a valid Frying Pan Quests export. ❌');
    }
  };

  return (
    <PageLayout title="Frying Pan Quest" headerBackground="linear-gradient(120deg, #2b2118 0%, #a4392f 60%, #c9a227 100%)">
      <SectionTitle>Your quests</SectionTitle>
      <FeatureGrid>
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.to} to={feature.to}>
            <FeatureIcon aria-hidden>{feature.icon}</FeatureIcon>
            <FeatureName>{feature.name}</FeatureName>
            <FeatureDescription>{feature.description}</FeatureDescription>
          </FeatureCard>
        ))}
      </FeatureGrid>

      <Divider />

      <SectionTitle>Your data</SectionTitle>
      <MutedText>
        Everything you save lives in this browser. Export a backup before clearing storage, and
        import it to restore your progress.
      </MutedText>
      <DataActions>
        <PrimaryButton onClick={handleExport}>Export data</PrimaryButton>
        <SecondaryButton onClick={() => fileInputRef.current?.click()}>
          Import data
        </SecondaryButton>
        <HiddenFileInput
          ref={fileInputRef}
          type="file"
          accept="application/json"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void handleImportFile(file);
            e.target.value = '';
          }}
        />
        {importMessage && <MutedText>{importMessage}</MutedText>}
      </DataActions>
    </PageLayout>
  );
}

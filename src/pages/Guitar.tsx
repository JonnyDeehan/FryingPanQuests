import { PageLayout } from '../components/PageLayout';
import { Tabs } from '../components/Tabs';
import { Chords } from './guitar/Chords';
import { Songs } from './guitar/Songs';
import { Progressions } from './guitar/Progressions';

export function Guitar() {
  return (
    <PageLayout
      title="Guitar"
      headerBackground="linear-gradient(120deg, #3b2a52 0%, #8458b3 100%)"
    >
      <Tabs
        tabs={[
          { id: 'chords', label: 'Chords', content: <Chords /> },
          { id: 'songs', label: 'Songs', content: <Songs /> },
          { id: 'progressions', label: 'Progressions', content: <Progressions /> },
        ]}
      />
    </PageLayout>
  );
}

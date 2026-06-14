import { PageLayout } from '../components/PageLayout';
import { Tabs } from '../components/Tabs';
import { Ingredients } from './cooking/Ingredients';
import { Meals } from './cooking/Meals';

export function Cooking() {
  return (
    <PageLayout
      title="Cooking"
      headerBackground="linear-gradient(120deg, #2e5d3a 0%, #7fb069 100%)"
    >
      <Tabs
        tabs={[
          { id: 'ingredients', label: 'Ingredients', content: <Ingredients /> },
          { id: 'meals', label: 'Meals', content: <Meals /> },
        ]}
      />
    </PageLayout>
  );
}

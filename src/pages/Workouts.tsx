import { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import { Tabs } from '../components/Tabs';
import { WorkoutPlans } from './workouts/WorkoutPlans';
import { Equipment } from './workouts/Equipment';
import { ProgressiveOverload } from './workouts/ProgressiveOverload';

export function Workouts() {
  // Tab state lives here so the Workout Plans tab can send the user to the
  // Equipment tab when they have no equipment registered yet.
  const [activeTab, setActiveTab] = useState('plans');

  return (
    <PageLayout
      title="Workouts"
      headerBackground="linear-gradient(120deg, #7e2b23 0%, #d96b3a 100%)"
    >
      <Tabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabs={[
          {
            id: 'plans',
            label: 'Workout plans',
            content: <WorkoutPlans onGoToEquipment={() => setActiveTab('equipment')} />,
          },
          { id: 'equipment', label: 'Equipment', content: <Equipment /> },
          { id: 'overload', label: 'Progressive Overload', content: <ProgressiveOverload /> },
        ]}
      />
    </PageLayout>
  );
}

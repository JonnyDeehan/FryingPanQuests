import { useState } from 'react';
import type { ReactNode } from 'react';
import { TabBar, TabButton, TabPanel } from './Tabs.styles';

export interface TabDefinition {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: TabDefinition[];
  /** Provide to control the active tab from outside (e.g. deep links). */
  activeTab?: string;
  onTabChange?: (id: string) => void;
}

/**
 * Generic tab strip. Uncontrolled by default; pass activeTab/onTabChange to
 * control it from a parent (used by Workouts to jump to the Equipment tab).
 */
export function Tabs({ tabs, activeTab, onTabChange }: TabsProps) {
  const [internalActive, setInternalActive] = useState(tabs[0]?.id ?? '');
  const active = activeTab ?? internalActive;

  const select = (id: string) => {
    setInternalActive(id);
    onTabChange?.(id);
  };

  const activeContent = tabs.find((tab) => tab.id === active)?.content;

  return (
    <div>
      <TabBar role="tablist">
        {tabs.map((tab) => (
          <TabButton
            key={tab.id}
            role="tab"
            aria-selected={tab.id === active}
            $active={tab.id === active}
            onClick={() => select(tab.id)}
          >
            {tab.label}
          </TabButton>
        ))}
      </TabBar>
      <TabPanel role="tabpanel">{activeContent}</TabPanel>
    </div>
  );
}

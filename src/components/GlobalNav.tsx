import { useState } from 'react';
import {
  Backdrop,
  Brand,
  BrandIcon,
  BrandText,
  CollapseToggle,
  Nav,
  NavIcon,
  NavItem,
  NavLabel,
  NavList,
} from './GlobalNav.styles';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/workouts', label: 'Workouts', icon: '🏋️' },
  { to: '/guitar', label: 'Guitar', icon: '🎸' },
  { to: '/cooking', label: 'Cooking', icon: '🥘' },
];

const COLLAPSED_KEY = 'fryingpan-nav-collapsed';

interface GlobalNavProps {
  /** Mobile only: whether the off-canvas drawer is open. */
  mobileOpen: boolean;
  onClose: () => void;
}

/**
 * Left-hand navigation. On desktop/tablet it is always visible and can be
 * collapsed to icons only; on mobile it becomes an off-canvas drawer opened
 * from the header's menu button.
 */
export function GlobalNav({ mobileOpen, onClose }: GlobalNavProps) {
  // Persisted so the preference survives page navigation (each page mounts
  // its own layout) and reloads.
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem(COLLAPSED_KEY) === 'true',
  );

  const toggleCollapsed = () => {
    setCollapsed((value) => {
      localStorage.setItem(COLLAPSED_KEY, String(!value));
      return !value;
    });
  };

  return (
    <>
      {mobileOpen && <Backdrop onClick={onClose} />}
      <Nav aria-label="Main navigation" $collapsed={collapsed} $mobileOpen={mobileOpen}>
        <Brand>
          <BrandIcon aria-hidden>🍳</BrandIcon>
          <BrandText>Frying Pan Quest</BrandText>
        </Brand>
        <NavList>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavItem to={item.to} end={item.to === '/'} title={item.label} onClick={onClose}>
                <NavIcon aria-hidden>{item.icon}</NavIcon>
                <NavLabel>{item.label}</NavLabel>
              </NavItem>
            </li>
          ))}
        </NavList>
        <CollapseToggle
          onClick={toggleCollapsed}
          title={collapsed ? 'Expand navigation' : 'Collapse navigation'}
        >
          {collapsed ? '»' : '«'}
        </CollapseToggle>
      </Nav>
    </>
  );
}

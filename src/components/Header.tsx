import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Dropdown,
  DropdownAction,
  DropdownInfo,
  HeaderBar,
  MenuButton,
  PanIcon,
  Title,
  TitleGroup,
  UserButton,
  UserMenu,
} from './Header.styles';

interface HeaderProps {
  title: string;
  /** CSS background for the banner - each page passes its own image/gradient. */
  background: string;
  /** Opens the navigation drawer (the button only shows on mobile). */
  onMenuToggle?: () => void;
}

/**
 * Page banner. Same layout everywhere; each page supplies its own title and
 * background. Includes the obligatory frying pan and the signed-in-user
 * dropdown in the top right.
 */
export function Header({ title, background, onMenuToggle }: HeaderProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [menuOpen]);

  return (
    <HeaderBar $background={background}>
      <TitleGroup>
        {onMenuToggle && (
          <MenuButton aria-label="Open navigation" onClick={onMenuToggle}>
            ☰
          </MenuButton>
        )}
        <PanIcon aria-hidden>🍳</PanIcon>
        <Title>{title}</Title>
      </TitleGroup>
      <UserMenu ref={menuRef}>
        <UserButton onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen}>
          <span aria-hidden>👤</span>
          {user ?? 'Guest'}
        </UserButton>
        {menuOpen && (
          <Dropdown>
            <DropdownInfo>
              Signed in as
              <strong>{user ?? 'Guest'}</strong>
            </DropdownInfo>
            <DropdownAction onClick={() => navigate('/logout')}>Log out</DropdownAction>
          </Dropdown>
        )}
      </UserMenu>
    </HeaderBar>
  );
}

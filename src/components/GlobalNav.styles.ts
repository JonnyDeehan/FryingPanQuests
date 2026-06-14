import styled, { css } from 'styled-components';
import { NavLink } from 'react-router-dom';
import { device } from '../styles/theme';

export const Brand = styled.div`
  /* Matches the page header height so the separator lines up with it. */
  height: ${({ theme }) => theme.headerHeight};
  flex-shrink: 0;
  font-weight: 700;
  font-size: 1.05rem;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border-bottom: 1px solid rgba(246, 242, 234, 0.15);
  margin-bottom: 0.75rem;
  white-space: nowrap;
  overflow: hidden;

  ${device.mobile} {
    height: ${({ theme }) => theme.headerHeightMobile};
  }
`;

export const BrandIcon = styled.span`
  font-size: 1.4rem;
`;

export const BrandText = styled.span``;

export const NavList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 1rem;
  color: ${({ theme }) => theme.colors.navText};
  text-decoration: none;
  font-size: 0.95rem;
  border-left: 4px solid transparent;
  transition: background 0.15s ease;
  white-space: nowrap;

  &:hover {
    background: rgba(246, 242, 234, 0.1);
  }

  &.active {
    background: rgba(246, 242, 234, 0.12);
    border-left-color: ${({ theme }) => theme.colors.accent};
  }
`;

export const NavIcon = styled.span`
  font-size: 1.3rem;
  line-height: 1;
`;

export const NavLabel = styled.span``;

export const CollapseToggle = styled.button`
  margin-top: auto;
  background: none;
  border: none;
  border-top: 1px solid rgba(246, 242, 234, 0.15);
  color: ${({ theme }) => theme.colors.navText};
  font-size: 1rem;
  padding: 0.85rem 0;
  cursor: pointer;
  width: 100%;

  &:hover {
    background: rgba(246, 242, 234, 0.1);
  }

  ${device.mobile} {
    display: none;
  }
`;

export const Backdrop = styled.div`
  display: none;

  ${device.mobile} {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(43, 33, 24, 0.55);
    z-index: 35;
  }
`;

export const Nav = styled.nav<{ $collapsed: boolean; $mobileOpen: boolean }>`
  width: ${({ theme }) => theme.navWidthExpanded};
  flex-shrink: 0;
  background: ${({ theme }) => theme.colors.navBackground};
  color: ${({ theme }) => theme.colors.navText};
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
  transition: width 0.2s ease;
  z-index: 40;

  /* Collapsed (desktop/tablet): icons only. */
  ${({ $collapsed, theme }) =>
    $collapsed &&
    css`
      width: ${theme.navWidthCollapsed};

      ${BrandText}, ${NavLabel} {
        display: none;
      }

      ${NavItem} {
        justify-content: center;
        padding: 0.65rem 0;
      }
    `}

  /* Mobile: hidden off-canvas drawer, always full width with labels. */
  ${device.mobile} {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: ${({ theme }) => theme.navWidthExpanded};
    transform: translateX(${({ $mobileOpen }) => ($mobileOpen ? '0' : '-105%')});
    transition: transform 0.25s ease;
    box-shadow: 4px 0 16px rgba(0, 0, 0, 0.3);

    ${BrandText}, ${NavLabel} {
      display: inline;
    }

    ${NavItem} {
      justify-content: flex-start;
      padding: 0.65rem 1rem;
    }
  }
`;

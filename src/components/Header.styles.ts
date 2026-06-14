import styled from 'styled-components';
import { device } from '../styles/theme';

export const HeaderBar = styled.header<{ $background: string }>`
  background: ${({ $background }) => $background};
  color: #fff;
  height: ${({ theme }) => theme.headerHeight};
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  ${device.mobile} {
    height: ${({ theme }) => theme.headerHeightMobile};
    padding: 0 0.75rem;
  }
`;

export const MenuButton = styled.button`
  display: none;

  ${device.mobile} {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.25);
    border: 1px solid rgba(255, 255, 255, 0.4);
    color: #fff;
    border-radius: 8px;
    width: 2.2rem;
    height: 2.2rem;
    font-size: 1.2rem;
    cursor: pointer;
    flex-shrink: 0;
  }
`;

export const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const PanIcon = styled.span`
  font-size: 2rem;
  filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.35));

  ${device.mobile} {
    font-size: 1.4rem;
  }
`;

export const Title = styled.h1`
  font-size: 1.9rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.35);

  ${device.mobile} {
    font-size: 1.25rem;
  }
`;

export const UserMenu = styled.div`
  position: relative;
`;

export const UserButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.4);
  color: #fff;
  border-radius: 999px;
  padding: 0.4rem 0.9rem;
  font-size: 0.9rem;
  cursor: pointer;

  &:hover {
    background: rgba(0, 0, 0, 0.4);
  }

  ${device.mobile} {
    padding: 0.35rem 0.6rem;
    font-size: 0.8rem;
  }
`;

export const Dropdown = styled.div`
  position: absolute;
  right: 0;
  top: calc(100% + 0.5rem);
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(43, 33, 24, 0.2);
  min-width: 180px;
  z-index: 20;
  overflow: hidden;
`;

export const DropdownInfo = styled.div`
  padding: 0.75rem 1rem;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  strong {
    display: block;
    color: ${({ theme }) => theme.colors.text};
    font-size: 0.95rem;
  }
`;

export const DropdownAction = styled.button`
  display: block;
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  padding: 0.65rem 1rem;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.danger};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.background};
  }
`;

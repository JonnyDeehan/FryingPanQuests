import styled from 'styled-components';
import { device } from '../styles/theme';

export const TabBar = styled.div`
  display: flex;
  gap: 0.25rem;
  border-bottom: 2px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 1.5rem;
  /* Still swipeable on narrow screens, but without a visible scrollbar. */
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const TabButton = styled.button<{ $active: boolean }>`
  background: none;
  border: none;
  border-bottom: 3px solid
    ${({ theme, $active }) => ($active ? theme.colors.primary : 'transparent')};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textMuted)};
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  font-size: 1rem;
  padding: 0.6rem 1.1rem;
  margin-bottom: -2px;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  ${device.mobile} {
    font-size: 0.85rem;
    padding: 0.5rem 0.7rem;
  }
`;

export const TabPanel = styled.div``;

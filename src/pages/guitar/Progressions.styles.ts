import styled from 'styled-components';

export const ProgressionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const ProgressionRow = styled.div<{ $selected: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
  width: 100%;
  text-align: left;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid
    ${({ theme, $selected }) => ($selected ? theme.colors.accent : theme.colors.border)};
  border-radius: 10px;
  padding: 0.85rem 1rem;
  cursor: pointer;
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.text};

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;

export const RowTags = styled.span`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const ProgressionName = styled.span`
  font-weight: 700;
  letter-spacing: 0.02em;
`;

export const StyleTag = styled.span`
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textMuted};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 999px;
  padding: 0.2rem 0.7rem;
`;

export const ChipRow = styled.div`
  display: flex;
  gap: 0.35rem;
  flex-wrap: wrap;
  width: 100%;
`;

export const Legend = styled.div`
  display: flex;
  gap: 1rem;
  margin: 0.75rem 0 1.25rem;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

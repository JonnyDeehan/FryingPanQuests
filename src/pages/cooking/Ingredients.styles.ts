import styled from 'styled-components';

export const TypeaheadWrapper = styled.div`
  position: relative;
  flex: 1;
  min-width: 220px;
  display: flex;

  input {
    width: 100%;
  }
`;

export const SuggestDropdown = styled.ul`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  margin: 0;
  padding: 0.25rem;
  list-style: none;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(43, 33, 24, 0.15);
  z-index: 10;
  max-height: 230px;
  overflow-y: auto;
`;

export const SuggestItem = styled.li`
  button {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    text-align: left;
    background: none;
    border: none;
    border-radius: 6px;
    padding: 0.5rem 0.6rem;
    font-size: 0.9rem;
    cursor: pointer;
    color: ${({ theme }) => theme.colors.text};

    &:hover {
      background: ${({ theme }) => theme.colors.background};
    }

    small {
      color: ${({ theme }) => theme.colors.textMuted};
    }
  }
`;

export const QuickAddRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1.5rem;
`;

export const QuickAddButton = styled.button`
  background: ${({ theme }) => theme.colors.background};
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: 999px;
  padding: 0.3rem 0.8rem;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const CategorySection = styled.section`
  margin-bottom: 1.5rem;
`;

export const CategoryHeading = styled.h3`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 0.6rem;
`;

export const IngredientChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const IngredientChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 999px;
  padding: 0.35rem 0.5rem 0.35rem 0.85rem;
  font-size: 0.9rem;
`;

export const ChipRemove = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  font-size: 0.85rem;
  padding: 0 0.25rem;

  &:hover {
    color: ${({ theme }) => theme.colors.danger};
  }
`;

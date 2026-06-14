import styled from 'styled-components';
import { Card } from '../../styles/shared';

export const MealCard = styled(Card)`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

export const MealHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;

  h3 {
    font-size: 1.05rem;
  }
`;

export const IngredientChipRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
`;

export const MadeBadge = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const MealActions = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: auto;
`;

export const MissingNote = styled.p`
  margin: 0;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.warning};
  font-weight: 600;
`;

export const AddMealCard = styled(Card)`
  margin-bottom: 1.5rem;
`;

export const SuggestionThumb = styled.img`
  width: 100%;
  height: 110px;
  object-fit: cover;
  border-radius: 8px;
`;

export const SuggestionError = styled.p`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 0.9rem;
`;

export const RecipeLink = styled.a`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.primary};
`;

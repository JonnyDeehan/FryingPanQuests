import styled from 'styled-components';
import { Card } from '../../styles/shared';

export const WorkoutCard = styled(Card)`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

export const WorkoutCardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

export const ExerciseList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

export const ExerciseRow = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.95rem;
  padding: 0.35rem 0.5rem;
  background: ${({ theme }) => theme.colors.background};
  border-radius: 6px;
`;

export const RemoveExerciseButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  font-size: 0.9rem;

  &:hover {
    color: ${({ theme }) => theme.colors.danger};
  }
`;

export const PickerCard = styled(Card)`
  margin-bottom: 1.5rem;
`;

export const ModeRow = styled.div`
  display: flex;
  gap: 1.25rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;

  label {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.95rem;
    cursor: pointer;
  }
`;

export const ExercisePickList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

export const ExercisePickItem = styled.button<{ $selected: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  text-align: left;
  border: 1px solid
    ${({ theme, $selected }) => ($selected ? theme.colors.success : theme.colors.border)};
  background: ${({ theme, $selected }) =>
    $selected ? theme.colors.successSoft : theme.colors.surface};
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
  font-size: 0.9rem;
  cursor: pointer;

  small {
    color: ${({ theme }) => theme.colors.textMuted};
    display: block;
  }
`;

export const PromptBox = styled.div`
  background: ${({ theme }) => theme.colors.warningSoft};
  border: 1px solid ${({ theme }) => theme.colors.warning};
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
`;

import styled from 'styled-components';
import { Card } from '../../styles/shared';

export const ChordCard = styled.button<{ $learned?: boolean }>`
  background: ${({ theme, $learned }) =>
    $learned ? theme.colors.successSoft : theme.colors.surface};
  border: 1px solid
    ${({ theme, $learned }) => ($learned ? theme.colors.success : theme.colors.border)};
  border-radius: 10px;
  padding: 0.75rem 0.5rem;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  transition: transform 0.1s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const ChordName = styled.span`
  font-size: 1.2rem;
  font-weight: 700;
`;

export const DetailCard = styled(Card)`
  margin: 1rem 0;
  border-left: 4px solid ${({ theme }) => theme.colors.accent};
  display: flex;
  gap: 1.25rem;
  flex-wrap: wrap;

  h3 {
    margin-bottom: 0.5rem;
  }

  dt {
    font-weight: 700;
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-top: 0.6rem;
  }

  dd {
    margin: 0.15rem 0 0;
  }
`;

export const DetailBody = styled.div`
  flex: 1;
  min-width: 220px;
`;

export const DetailActions = styled.div`
  display: flex;
  gap: 0.6rem;
  margin-top: 0.85rem;
  flex-wrap: wrap;
`;

export const OnlineCard = styled(Card)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  text-align: center;
`;

export const OnlineError = styled.p`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 0.9rem;
`;

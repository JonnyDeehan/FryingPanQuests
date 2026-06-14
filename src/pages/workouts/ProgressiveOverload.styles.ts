import styled from 'styled-components';

export const SuggestionBox = styled.div`
  background: ${({ theme }) => theme.colors.successSoft};
  border: 1px solid ${({ theme }) => theme.colors.success};
  border-radius: 8px;
  padding: 1rem;
  margin: 1rem 0;
  font-size: 0.95rem;

  strong {
    color: ${({ theme }) => theme.colors.success};
  }
`;

export const EntriesTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
  margin-bottom: 1rem;

  th,
  td {
    text-align: left;
    padding: 0.5rem 0.6rem;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }

  th {
    color: ${({ theme }) => theme.colors.textMuted};
    font-weight: 600;
  }
`;

export const ChartWrapper = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  padding: 1rem;
`;

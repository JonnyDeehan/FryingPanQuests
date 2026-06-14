import styled from 'styled-components';

export const FooterBar = styled.footer`
  margin-top: auto;
  padding: 1.25rem;
  text-align: center;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

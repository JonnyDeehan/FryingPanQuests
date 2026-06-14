import styled from 'styled-components';
import { Card } from '../styles/shared';
import { device } from '../styles/theme';

export const LoginWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(120deg, #2b2118 0%, #a4392f 60%, #c9a227 100%);
  padding: 1rem;
`;

export const LoginCard = styled(Card)`
  width: 100%;
  max-width: 380px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  text-align: center;
  padding: 2rem;

  ${device.mobile} {
    padding: 1.25rem;
  }
`;

export const LoginIcon = styled.div`
  font-size: 3rem;
`;

export const LoginTitle = styled.h1`
  font-size: 1.5rem;

  ${device.mobile} {
    font-size: 1.2rem;
  }
`;

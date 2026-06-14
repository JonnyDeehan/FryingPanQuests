import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { device } from '../styles/theme';

export const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.25rem;

  ${device.mobile} {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
`;

export const FeatureCard = styled(Link)`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  padding: 1.5rem;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.text};
  box-shadow: 0 1px 3px rgba(43, 33, 24, 0.08);
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 16px rgba(43, 33, 24, 0.15);
  }
`;

export const FeatureIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 0.5rem;

  ${device.mobile} {
    font-size: 2rem;
  }
`;

export const FeatureName = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.35rem;

  ${device.mobile} {
    font-size: 1.05rem;
  }
`;

export const FeatureDescription = styled.p`
  margin: 0;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const DataActions = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  align-items: center;
`;

export const HiddenFileInput = styled.input`
  display: none;
`;

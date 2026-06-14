import styled, { css } from 'styled-components';
import { device } from './theme';

/** Page content wrapper - centred with a max width on large screens. */
export const PageContainer = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  padding: 1.5rem;
  flex: 1;

  ${device.mobile} {
    padding: 1rem 0.75rem;
  }
`;

export const SectionTitle = styled.h2`
  font-size: 1.3rem;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  ${device.mobile} {
    font-size: 1.1rem;
  }
`;

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  padding: 1rem;
  box-shadow: 0 1px 3px rgba(43, 33, 24, 0.08);
`;

export const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;

  ${device.mobile} {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 0.6rem;
  }
`;

const buttonBase = css`
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  font-size: 0.95rem;
  cursor: pointer;
  transition: filter 0.15s ease;

  &:hover {
    filter: brightness(1.1);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const PrimaryButton = styled.button`
  ${buttonBase}
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
`;

export const SecondaryButton = styled.button`
  ${buttonBase}
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

export const DangerButton = styled.button`
  ${buttonBase}
  background: transparent;
  color: ${({ theme }) => theme.colors.danger};
  border: 1px solid currentColor;
  padding: 0.25rem 0.6rem;
  font-size: 0.8rem;
`;

/** Round + button used to add items throughout the app. */
export const AddButton = styled.button`
  ${buttonBase}
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  border-radius: 50%;
  width: 2.2rem;
  height: 2.2rem;
  padding: 0;
  font-size: 1.3rem;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const TextInput = styled.input`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
  font-size: 0.95rem;
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};

  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
  }
`;

export const Select = styled.select`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
  font-size: 0.95rem;
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
`;

export const FormRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;
  margin-bottom: 1rem;
`;

export const Divider = styled.hr`
  border: none;
  border-top: 2px solid ${({ theme }) => theme.colors.border};
  margin: 2rem 0;
`;

export const MutedText = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.9rem;
`;

export const Chip = styled.span<{ $tone?: 'success' | 'warning' | 'neutral' }>`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  border-radius: 999px;
  padding: 0.25rem 0.7rem;
  font-size: 0.85rem;
  font-weight: 600;
  background: ${({ theme, $tone }) =>
    $tone === 'success'
      ? theme.colors.successSoft
      : $tone === 'warning'
        ? theme.colors.warningSoft
        : theme.colors.background};
  color: ${({ theme, $tone }) =>
    $tone === 'success'
      ? theme.colors.success
      : $tone === 'warning'
        ? theme.colors.warning
        : theme.colors.textMuted};
  border: 1px solid currentColor;
`;

export const EmptyState = styled.div`
  border: 2px dashed ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  padding: 1.5rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
`;

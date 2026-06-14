import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MutedText, PrimaryButton, TextInput } from '../styles/shared';
import { LoginCard, LoginIcon, LoginTitle, LoginWrapper } from './Login.styles';

/**
 * Placeholder login. There are no real accounts yet - any name gets you in.
 * Exists so the auth flow and redirects are wired up for the future.
 */
export function Login() {
  const { user, login } = useAuth();
  const location = useLocation();
  const [name, setName] = useState('');

  const from = (location.state as { from?: string } | null)?.from ?? '/';

  if (user) return <Navigate to={from} replace />;

  const handleLogin = () => {
    const trimmed = name.trim();
    if (trimmed !== '') login(trimmed);
  };

  return (
    <LoginWrapper>
      <LoginCard>
        <LoginIcon aria-hidden>🍳</LoginIcon>
        <LoginTitle>Frying Pan Quest</LoginTitle>
        <MutedText>
          Offline mode — no account needed yet. Tell us who&apos;s questing and we&apos;ll keep
          your progress in this browser.
        </MutedText>
        <TextInput
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
        />
        <PrimaryButton onClick={handleLogin} disabled={name.trim() === ''}>
          Start questing
        </PrimaryButton>
      </LoginCard>
    </LoginWrapper>
  );
}

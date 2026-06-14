import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from './context/AuthContext';
import { Home } from './pages/Home';
import { Workouts } from './pages/Workouts';
import { Guitar } from './pages/Guitar';
import { Cooking } from './pages/Cooking';
import { Login } from './pages/Login';
import { Logout } from './pages/Logout';

/** Redirects to /login when there is no signed-in user. */
function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/logout" element={<Logout />} />
      <Route
        path="/"
        element={
          <RequireAuth>
            <Home />
          </RequireAuth>
        }
      />
      <Route
        path="/workouts"
        element={
          <RequireAuth>
            <Workouts />
          </RequireAuth>
        }
      />
      <Route
        path="/guitar"
        element={
          <RequireAuth>
            <Guitar />
          </RequireAuth>
        }
      />
      <Route
        path="/cooking"
        element={
          <RequireAuth>
            <Cooking />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

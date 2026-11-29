import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from 'features/auth/store/authStore';

export default function ProtectedRoute() {
  const isLoggedIn = useAuthStore((state) => state.session && state.session !== null && state.session !== undefined);
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
}
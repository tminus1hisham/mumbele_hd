import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import type { UserRole } from '@/types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
  redirectTo?: string;
}

export function ProtectedRoute({ 
  children, 
  allowedRoles = [],
  redirectTo = '/login'
}: ProtectedRouteProps) {
  const { user, isAuthenticated, hasRole } = useAuthStore();

  // Not authenticated
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  // Check role if specified
  if (allowedRoles.length > 0 && !hasRole(allowedRoles)) {
    // Redirect based on user role
    if (user?.role === 'customer') {
      return <Navigate to="/orders" replace />;
    }
    if (user?.role === 'manager') {
      return <Navigate to="/pos" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

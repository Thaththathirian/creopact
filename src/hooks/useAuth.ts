import { useEffect } from 'react';
import { useAuthStore } from '../stores/auth';

export const useAuth = () => {
  const { user, isAuthenticated, isLoading, checkAuth } = useAuthStore();

  useEffect(() => {
    // Only check auth if we don't have user data yet
    if (!user && !isLoading) {
      checkAuth();
    }
  }, [user, isLoading, checkAuth]);

  return { user, isAuthenticated, isLoading };
};

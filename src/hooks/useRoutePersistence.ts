import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useRoutePersistence = () => {
  const location = useLocation();

  useEffect(() => {
    // Save current route to localStorage
    localStorage.setItem('currentRoute', location.pathname);
  }, [location.pathname]);

  // Function to get the last saved route
  const getLastRoute = () => {
    return localStorage.getItem('currentRoute') || '/creator/dashboard';
  };

  // Function to clear saved route (useful for logout)
  const clearSavedRoute = () => {
    localStorage.removeItem('currentRoute');
  };

  return { getLastRoute, clearSavedRoute };
};

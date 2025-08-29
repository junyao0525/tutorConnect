import { useState } from 'react';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const userRole = 'guest';

  return { isAuthenticated, setIsAuthenticated, userRole };
};

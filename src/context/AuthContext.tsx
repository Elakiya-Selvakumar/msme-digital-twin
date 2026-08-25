import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserPersona } from '../types';
import { mockPersonas } from '../data/mockAlerts';

interface AuthContextType {
  currentUser: UserPersona;
  allPersonas: UserPersona[];
  switchPersona: (personaId: 'owner' | 'maintenance' | 'operator') => void;
  isAuthenticated: boolean;
  login: (personaId?: 'owner' | 'maintenance' | 'operator') => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserPersona>(mockPersonas[0]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);

  useEffect(() => {
    const saved = localStorage.getItem('msme_twin_user');
    if (saved) {
      const match = mockPersonas.find(p => p.id === saved);
      if (match) setCurrentUser(match);
    }
  }, []);

  const switchPersona = (personaId: 'owner' | 'maintenance' | 'operator') => {
    const match = mockPersonas.find(p => p.id === personaId);
    if (match) {
      setCurrentUser(match);
      setIsAuthenticated(true);
      localStorage.setItem('msme_twin_user', personaId);
    }
  };

  const login = (personaId: 'owner' | 'maintenance' | 'operator' = 'owner') => {
    switchPersona(personaId);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        allPersonas: mockPersonas,
        switchPersona,
        isAuthenticated,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

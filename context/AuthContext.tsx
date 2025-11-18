import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '../types';
import { MOCK_USERS } from '../constants';

interface AuthContextType {
  currentUser: User;
  switchUser: (userId: string) => void;
  availableUsers: User[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Default to Global Support for initial view, or Clinic Admin
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USERS[0]); // Defaults to Adad (HT)

  const switchUser = (userId: string) => {
    const user = MOCK_USERS.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
      // In a real app, this would trigger a token refresh/redirect
      console.log(`Switched to user: ${user.name} (${user.role}) - Tenant: ${user.tenantId}`);
    }
  };

  return (
    <AuthContext.Provider value={{ currentUser, switchUser, availableUsers: MOCK_USERS }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
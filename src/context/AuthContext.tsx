import React, { createContext, useContext, useState } from 'react';
import { UserProfile } from '../types';

interface AuthContextValue {
  isAuthenticated: boolean;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  login: () => void;
  logout: () => void;
}

const defaultUserProfile: UserProfile = {
  name: 'Alessandro Vance',
  email: 'alessandro.vance@sepatuku-vault.io',
  phone: '+39 02 8849 201',
  euSize: 42,
  footWidth: 'Standard D',
  archSupport: 'Medium / Standard',
  lastPreference: 'Chiseled Italian',
  street: 'Via Montenapoleone 27, Apt 4B',
  city: 'Milan',
  postalCode: '20121',
  country: 'Italy',
  smsAlerts: true,
  emailDigest: true,
  twoFactor: true
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>(defaultUserProfile);

  const login = () => {
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserProfile(defaultUserProfile);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        userProfile,
        setUserProfile,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
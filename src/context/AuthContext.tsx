import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserProfile } from '../types';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';

interface PersistedAuthState {
  isAuthenticated: boolean;
  userProfile: UserProfile;
}

interface AuthContextValue {
  isAuthenticated: boolean;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  login: (profileUpdates?: Partial<UserProfile>) => void;
  logout: () => void;
}

export const defaultUserProfile: UserProfile = {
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

function loadInitialAuth(): PersistedAuthState {
  const stored = readStorage<Partial<PersistedAuthState>>(STORAGE_KEYS.AUTH, {});
  const isAuthenticated = Boolean(stored.isAuthenticated);
  const storedProfile = stored.userProfile && typeof stored.userProfile === 'object' ? stored.userProfile : {};

  return {
    isAuthenticated,
    userProfile: {
      ...defaultUserProfile,
      ...storedProfile
    }
  };
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [initial] = useState<PersistedAuthState>(loadInitialAuth);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(initial.isAuthenticated);
  const [userProfile, setUserProfile] = useState<UserProfile>(initial.userProfile);

  useEffect(() => {
    writeStorage<PersistedAuthState>(STORAGE_KEYS.AUTH, {
      isAuthenticated,
      userProfile
    });
  }, [isAuthenticated, userProfile]);

  const login = (profileUpdates?: Partial<UserProfile>) => {
    if (profileUpdates) {
      setUserProfile((prev) => ({
        ...prev,
        ...Object.fromEntries(
          Object.entries(profileUpdates).filter(([, value]) => value !== undefined && value !== '')
        )
      }));
    }
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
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

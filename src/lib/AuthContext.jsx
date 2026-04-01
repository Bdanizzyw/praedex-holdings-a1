import React, { createContext, useState, useContext, useEffect } from 'react';
// import { base44 } from '@/api/base44Client';
import { appParams } from '@/lib/app-params';
// import { createAxiosClient } from '@base44/sdk/dist/utils/axios-client';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(true);
  const [authError, setAuthError] = useState(null);
  const [appPublicSettings, setAppPublicSettings] = useState(null); // Contains only { id, public_settings }

  useEffect(() => {
    checkAppState();
  }, []);

  const checkAppState = async () => {
    try {
      setIsLoadingPublicSettings(true);
      setAuthError(null);
      
      // Mock for local development
      setAppPublicSettings({ id: appParams.appId, public_settings: {} });
      setUser({ email: 'local@example.com', full_name: 'Local User' });
      setIsAuthenticated(true);
      setIsLoadingAuth(false);
      setIsLoadingPublicSettings(false);
    } catch (error) {
      console.error('Mock auth failed:', error);
      setAuthError(error);
      setIsLoadingAuth(false);
      setIsLoadingPublicSettings(false);
    }
  };

  const checkUserAuth = async () => {
    // Mock for local development
    setIsLoadingAuth(false);
  };

  const logout = (shouldRedirect = true) => {
    // Mock logout for local development
    setUser(null);
    setIsAuthenticated(false);
    // Reset to mock
    setUser({ email: 'local@example.com', full_name: 'Local User' });
    setIsAuthenticated(true);
  };

  const navigateToLogin = () => {
    // Mock for local development
    console.log('Mock login redirect');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      isLoadingAuth,
      isLoadingPublicSettings,
      authError,
      appPublicSettings,
      logout,
      navigateToLogin,
      checkAppState
    }}>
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

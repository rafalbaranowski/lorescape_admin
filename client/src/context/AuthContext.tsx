import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
  token: string | null;
  login: (token: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('adminToken');
  });

  const login = async (newToken: string) => {
    try {
      // Validate token by attempting to fetch maps (a lightweight call)
      const response = await fetch('https://lorescape-backend-api-rkbar-b3ee0646cdb7.herokuapp.com/api/admin/maps', {
        headers: {
          'X-Admin-Token': newToken
        }
      });

      if (!response.ok) {
        throw new Error('Invalid admin token');
      }

      setToken(newToken);
      localStorage.setItem('adminToken', newToken);
    } catch (error) {
      console.error('Authentication failed:', error);
      throw error;
    }
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('adminToken');
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ token, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

import React, { createContext, useContext, useState, useEffect } from 'react';
import { getToken, saveToken, deleteToken } from '../utils/secureStore';

interface User {
  id: string;
  name: string;
  email: string;
  nic: string;
}

interface AuthContextData {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, userData: User) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if token exists to restore session
    const checkSession = async () => {
      try {
        const token = await getToken();
        if (token) {
          // Ideally, we'd verify the token with the backend here and fetch user details.
          // For now, we'll mock the user restoration.
          setUser({
            id: '1',
            name: 'John Doe',
            email: 'john@example.com',
            nic: '951234567V',
          });
        }
      } catch (error) {
        console.error('Failed to restore session', error);
      } finally {
        setIsLoading(false);
      }
    };
    checkSession();
  }, []);

  const login = async (token: string, userData: User) => {
    await saveToken(token);
    setUser(userData);
  };

  const logout = async () => {
    await deleteToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);

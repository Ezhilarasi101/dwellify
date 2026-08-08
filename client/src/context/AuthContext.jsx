import { createContext, useEffect, useState } from "react";
import authService from "@/services/authService";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem("dwellify_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await authService.getCurrentUser();

        if (response.success) {
          setUser(response.data.user);
        }
      } catch (error) {
        console.error("Authentication check failed:", error);
        authService.logout();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (credentials) => {
    const response = await authService.login(credentials);

    if (response.success) {
      setUser(response.data.user);
    }

    return response;
  };

  const register = async (userData) => {
    const response = await authService.register(userData);

    if (response.success) {
      setUser(response.data.user);
    }

    return response;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
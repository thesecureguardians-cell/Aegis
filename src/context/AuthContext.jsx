import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(localStorage.getItem('silent_sos_token'));
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (userToken) {
      // Optionally fetch user data here if needed
    }
  }, [userToken]);

  const login = async (username, password) => {
    setIsLoading(true);
    try {
      const res = await api.post('/api/token/', { username, password });
      const token = res.data.access; // Assuming JWT response has 'access' token
      localStorage.setItem('silent_sos_token', token);
      setUserToken(token);
      setIsLoading(false);
      return true;
    } catch (error) {
      setIsLoading(false);
      throw error;
    }
  };

  const register = async (username, email, password) => {
    setIsLoading(true);
    try {
      await api.post('/api/register/', { username, email, password });
      setIsLoading(false);
      return true;
    } catch (error) {
      setIsLoading(false);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('silent_sos_token');
    setUserToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ userToken, user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

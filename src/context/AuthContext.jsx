import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../api/api";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(
    localStorage.getItem("silent_sos_token")
  );
  const [user, setUser] = useState(null);
  // CHANGED: Start with loading as true to check for an existing session
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This function will run when the app loads to check for a valid token
    const fetchUserOnLoad = async () => {
      if (userToken) {
        try {
          // NEW: Fetch user data using the token
          // Make sure to confirm the endpoint '/api/users/me/' with your friend
          const res = await api.get("/api/users/me/");
          setUser(res.data);
        } catch (error) {
          // If the token is invalid or expired, log the user out
          console.error("Failed to fetch user with stored token.", error);
          logout();
        }
      }
      // We are done checking, so set loading to false
      setIsLoading(false);
    };

    fetchUserOnLoad();
  }, [userToken]); // This effect now depends on userToken

  const login = async (username, password) => {
    setIsLoading(true);
    try {
      const res = await api.post("/api/token/", { username, password });
      const token = res.data.access;
      localStorage.setItem("silent_sos_token", token);
      // We set the token, and the useEffect above will handle fetching the user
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
      await api.post("/api/register/", { username, email, password });
      setIsLoading(false);
      return true;
    } catch (error) {
      setIsLoading(false);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("silent_sos_token");
    setUserToken(null);
    setUser(null);
  };

  return (
    // We pass the new `isLoading` state which now covers the initial load
    <AuthContext.Provider
      value={{ userToken, user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
export default AuthContext;
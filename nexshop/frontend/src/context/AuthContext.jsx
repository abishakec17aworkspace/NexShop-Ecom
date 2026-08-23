import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import api, { getApiErrorMessage } from "../api/axios.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadMe = useCallback(async () => {
    const token = localStorage.getItem("nexshop_token");
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const { data } = await api.get("/auth/me");
      setUser(data);
    } catch (err) {
      localStorage.removeItem("nexshop_token");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMe();
  }, [loadMe]);

  const login = async (email, password) => {
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("nexshop_token", data.token);
      setUser(data.user);
      return { success: true };
    } catch (err) {
      return { success: false, message: getApiErrorMessage(err) };
    }
  };

  const register = async (name, email, password) => {
    try {
      const { data } = await api.post("/auth/register", {
        name,
        email,
        password,
      });
      localStorage.setItem("nexshop_token", data.token);
      setUser(data.user);
      return { success: true };
    } catch (err) {
      return { success: false, message: getApiErrorMessage(err) };
    }
  };

  const logout = () => {
    localStorage.removeItem("nexshop_token");
    setUser(null);
  };

  const updateProfile = async (payload) => {
    try {
      const { data } = await api.put("/auth/me", payload);
      setUser(data);
      return { success: true };
    } catch (err) {
      return { success: false, message: getApiErrorMessage(err) };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin: user?.role === "admin",
        login,
        register,
        logout,
        updateProfile,
        refreshUser: loadMe,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

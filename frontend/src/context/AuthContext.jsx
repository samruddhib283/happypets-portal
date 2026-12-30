import { createContext, useContext, useState } from "react";
import axiosClient from "../api/axiosClient";

const AuthContext = createContext(null);

function getSavedUser() {
  try {
    const saved = localStorage.getItem("happypets_user");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() =>
    localStorage.getItem("happypets_token"),
  );
  const [user, setUser] = useState(() => getSavedUser());

  const login = async (email, password) => {
    const response = await axiosClient.post("/api/auth/login", {
      email,
      password,
    });
    const data = response.data; // { token, userId, fullName, email, role }

    const userInfo = {
      userId: data.userId,
      fullName: data.fullName,
      email: data.email,
      role: data.role,
    };

    localStorage.setItem("happypets_token", data.token);
    localStorage.setItem("happypets_user", JSON.stringify(userInfo));

    setToken(data.token);
    setUser(userInfo);

    return userInfo;
  };

  const logout = () => {
    localStorage.removeItem("happypets_token");
    localStorage.removeItem("happypets_user");
    setToken(null);
    setUser(null);
  };

  const value = {
    token,
    user,
    isAuthenticated: Boolean(token && user),
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}

"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import * as authService from "@/lib/services/authService";
import * as userService from "@/lib/services/userService";

const AuthContext = createContext(null);

// Backend uses "instructor", frontend uses "teacher" — map here
const toFrontendRole = (role) => (role === "instructor" ? "teacher" : role);
const toBackendRole = (role) => (role === "teacher" ? "instructor" : role);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Rehydrate from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem("lms_token");
    const storedUser = localStorage.getItem("lms_user");
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const { access_token } = await authService.login(email, password);
    const profile = await userService.getProfile(access_token);

    const userData = {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      role: toFrontendRole(profile.role), // "instructor" → "teacher"
      avatar_url: profile.avatar_url,
      bio: profile.bio,
    };

    localStorage.setItem("lms_token", access_token);
    localStorage.setItem("lms_user", JSON.stringify(userData));
    setToken(access_token);
    setUser(userData);
    return userData;
  };

  const register = (name, email, password, role) =>
    authService.register(name, email, password, toBackendRole(role));

  const logout = () => {
    localStorage.removeItem("lms_token");
    localStorage.removeItem("lms_user");
    setToken(null);
    setUser(null);
  };

  const isTeacher = user?.role === "teacher";

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isTeacher }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);


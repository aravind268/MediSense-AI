import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../services/authApi";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => sessionStorage.getItem("medisense_token"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const profile = await authApi.me(token);

        if (active) {
          setUser(profile);
        }
      } catch {
        sessionStorage.removeItem("medisense_token");

        if (active) {
          setToken(null);
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      active = false;
    };
  }, [token]);

  const login = async (email, password) => {
    const response = await authApi.login({ email, password });

    sessionStorage.setItem("medisense_token", response.token);
    setToken(response.token);

    const profile = await authApi.me(response.token);
    setUser(profile);

    return profile;
  };

  const register = async (fullName, email, password, preferredLanguage) => {
    const response = await authApi.register({
      fullName,
      email,
      password,
      preferredLanguage,
    });

    sessionStorage.setItem("medisense_token", response.token);
    setToken(response.token);

    const profile = await authApi.me(response.token);
    setUser(profile);

    return profile;
  };

  const logout = () => {
    sessionStorage.removeItem("medisense_token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
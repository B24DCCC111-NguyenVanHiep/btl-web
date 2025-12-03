import { createContext, useEffect, useState, ReactNode } from "react";

interface AuthContextType {
  user: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: false,
  login: async () => false,
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<boolean>(false);

  // Khi mở web load lại trạng thái login từ localStorage
  useEffect(() => {
    const saved = localStorage.getItem("loggedIn");
    if (saved === "true") {
      setUser(true);
    }
  }, []);

  const login = async (username: string, password: string) => {
    console.log("username nhập:", username);
    console.log("password nhập:", password);

    if (username === "admin" && password === "123456") {
      setUser(true);
      localStorage.setItem("loggedIn", "true");
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(false);
    localStorage.removeItem("loggedIn");
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

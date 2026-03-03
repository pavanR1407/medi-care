import React, { createContext, useContext, useState, useCallback } from "react";
import { User } from "@/types";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (mobile: string, password: string, role: "user" | "doctor") => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
}

interface RegisterData {
  name: string;
  mobile: string;
  password: string;
  role: "user" | "doctor";
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const MOCK_USERS: { mobile: string; password: string; user: User }[] = [
  {
    mobile: "9876543210",
    password: "user123",
    user: { id: "user1", name: "John Doe", mobile: "9876543210", role: "user", age: 30, gender: "Male", address: "123 Main St", blood_group: "O+", emergency_contact: "9876543211" },
  },
  {
    mobile: "9876543211",
    password: "doc123",
    user: { id: "u-doc1", name: "Dr. Rajesh Kumar", mobile: "9876543211", role: "doctor" },
  },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("medbook_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (mobile: string, password: string, role: "user" | "doctor"): Promise<boolean> => {
    // Mock authentication
    const found = MOCK_USERS.find(
      (u) => u.mobile === mobile && u.password === password && u.user.role === role
    );
    if (found) {
      setUser(found.user);
      localStorage.setItem("medbook_user", JSON.stringify(found.user));
      return true;
    }
    // For demo: auto-create user
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: role === "doctor" ? `Dr. New Doctor` : "New User",
      mobile,
      role,
    };
    setUser(newUser);
    localStorage.setItem("medbook_user", JSON.stringify(newUser));
    return true;
  }, []);

  const register = useCallback(async (data: RegisterData): Promise<boolean> => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: data.name,
      mobile: data.mobile,
      role: data.role,
    };
    setUser(newUser);
    localStorage.setItem("medbook_user", JSON.stringify(newUser));
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("medbook_user");
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

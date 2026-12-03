import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { isAuthenticated } from "../utils/authenticationServices";
import { login, logout, signUp } from "../utils/loginServices";


interface AuthContextType {
    authenticated: boolean | null;
    loginUser: (username: string, password: string) => Promise<true | undefined>;
    logoutUser: () => Promise<void>;
    registerUser: (username: string, password: string) => Promise<true | undefined>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [authenticated, setAuthenticated] = useState<boolean | null>(null);
    
    const fetchAuthStatus = async () => {
        const response = await isAuthenticated();
        if (response === 200) {
            setAuthenticated(true);
        } else {
            setAuthenticated(false);
        }
    }

    const loginUser = async (username: string, password: string) => {
        const response = await login(username, password);
        if (response === true) {
            setAuthenticated(true);
            return response;
        }
    }

    const logoutUser = async () => {
        const response = await logout();
        setAuthenticated(false);
    }

    const registerUser = async (username: string, password: string) => {
        const response = await signUp(username, password);
        if (response === true) {
            return response;
        }
    }

    /* Gets auth status on startup */
    useEffect(() => {
        fetchAuthStatus();
    }, []);

    const values = {
        authenticated,
        loginUser,
        logoutUser,
        registerUser
    }

    return (
        <AuthContext.Provider value={values}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

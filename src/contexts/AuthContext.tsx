import { createContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { User, AuthContextType } from '../types';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [user, setUser] = useState<User | null>(null);

    const login = (username: string, password: string) => {
        // Simulated login - admin:admin for admin, any other credentials for user
        if (username === 'admin' && password === 'admin') {
            setUser({ username, role: 'admin' });
        } else if (username && password) {
            setUser({ username, role: 'user' });
        }
    };

    const logout = () => {
        setUser(null);
    };

    const isAuthenticated = user !== null;

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    );
};

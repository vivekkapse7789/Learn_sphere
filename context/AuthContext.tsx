
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (emailOrUsername: string, pass: string) => boolean;
    register: (username: string, email: string, pass: string) => boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('learnsphere_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = (emailOrUsername: string, pass: string): boolean => {
        // This is a simulation. In a real app, you'd call an API.
        const storedUsers = JSON.parse(localStorage.getItem('learnsphere_users') || '[]');
        const foundUser = storedUsers.find(
            (u: any) => (u.email === emailOrUsername || u.username === emailOrUsername) && u.password_hash === `hashed_${pass}`
        );

        if (foundUser) {
            const userToSet = {id: foundUser.id, username: foundUser.username, email: foundUser.email, role: foundUser.role};
            setUser(userToSet);
            localStorage.setItem('learnsphere_user', JSON.stringify(userToSet));
            return true;
        }
        return false;
    };

    const register = (username: string, email: string, pass: string): boolean => {
        // Simulation
        let storedUsers = JSON.parse(localStorage.getItem('learnsphere_users') || '[]');
        if (storedUsers.some((u: any) => u.email === email || u.username === username)) {
            alert('User with this email or username already exists.');
            return false;
        }
        
        const newUser = {
            id: Date.now(),
            username,
            email,
            password_hash: `hashed_${pass}`, // Hashing simulation
            role: 'user', // Default role
            created_at: new Date().toISOString()
        };
        storedUsers.push(newUser);
        localStorage.setItem('learnsphere_users', JSON.stringify(storedUsers));
        
        // Auto-login after registration
        const userToSet = { id: newUser.id, username: newUser.username, email: newUser.email, role: newUser.role as 'user' | 'admin' };
        setUser(userToSet);
        localStorage.setItem('learnsphere_user', JSON.stringify(userToSet));

        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('learnsphere_user');
        window.location.hash = '#/';
    };
    
    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

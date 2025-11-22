import React, { createContext, useState } from 'react'

export const AuthContext = createContext();
class User {
    constructor(username, age, role, password) {
        this.username = username;
        this.age = age;
        this.role = role;
        this.password = password;
    }
}

const USERS = [
    new User('admin', 30, 'admin', 'admin123'),
    new User('user', 25, 'user', 'user123'),
]
export default function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem('auth_user');
        return storedUser ? JSON.parse(storedUser) : null;
    });
    const isAuthenticated = !!user;
    const login = async (payload) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                let found = null;

                if (!payload) {
                    resolve(false);
                    return;
                }
                if (typeof payload === 'string') {
                    found = USERS.find(u => u.username === payload);
                } else if (payload instanceof User) {
                    found = USERS.find(u => u.username === payload.username && u.password === payload.password);
                } else if (payload.username && payload.password) {
                    found = USERS.find(u => u.username === payload.username && u.password === payload.password);
                } else if (payload.username) {
                    found = USERS.find(u => u.username === payload.username);
                }
                if (found) {
                    const safeUser = { username: found.username, age: found.age, role: found.role };
                    setUser(safeUser);
                    try { localStorage.setItem('auth_user', JSON.stringify(safeUser)); } catch {}
                    resolve(true);
                } else {
                    resolve(false);
                }
            }, 300);
        });
    };
    const logout = () => {
        setUser(null);
        try { localStorage.removeItem('auth_user'); } catch {}
        window.location.replace('/login');
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}
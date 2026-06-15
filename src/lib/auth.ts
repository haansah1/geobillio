import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Role = 'USER' | 'ADMIN';

interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, role: Role) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,

            login: (email, role) => {
                // Simulate login
                set({
                    user: {
                        id: '1',
                        name: role === 'ADMIN' ? 'Admin User' : 'John Doe',
                        email,
                        role,
                    },
                    isAuthenticated: true,
                });
            },

            logout: () => {
                set({ user: null, isAuthenticated: false });
            },
        }),
        {
            name: 'geobillio-auth-storage',
        }
    )
);

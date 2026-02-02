import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole } from '@/types';
import { mockUsers, hashPassword, verifyPassword } from '@/data/mockData';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (data: { email: string; password: string; name: string; phone: string }) => Promise<boolean>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<boolean>;
  hasRole: (roles: UserRole[]) => boolean;
}

// In-memory user storage (extends mock data)
let users: User[] = [...mockUsers];

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        
        if (!user || !verifyPassword(password, user.password)) {
          return false;
        }

        const updatedUser = { ...user, lastLogin: new Date().toISOString() };
        
        // Update in memory
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex >= 0) {
          users[userIndex] = updatedUser;
        }

        set({ user: updatedUser, isAuthenticated: true });
        return true;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      register: async (data) => {
        // Check if email exists
        if (users.some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
          return false;
        }

        const newUser: User = {
          id: `customer-${Date.now()}`,
          email: data.email,
          password: hashPassword(data.password),
          name: data.name,
          phone: data.phone,
          role: 'customer',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
        };

        users.push(newUser);
        set({ user: newUser, isAuthenticated: true });
        return true;
      },

      changePassword: async (currentPassword: string, newPassword: string) => {
        const { user } = get();
        if (!user) return false;

        if (!verifyPassword(currentPassword, user.password)) {
          return false;
        }

        const updatedUser = {
          ...user,
          password: hashPassword(newPassword),
          forcePasswordChange: false,
        };

        // Update in memory
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex >= 0) {
          users[userIndex] = updatedUser;
        }

        set({ user: updatedUser });
        return true;
      },

      hasRole: (roles: UserRole[]) => {
        const { user } = get();
        if (!user) return false;
        return roles.includes(user.role);
      },
    }),
    {
      name: 'mumbele-auth',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

// Helper to get all users (for admin)
export const getAllUsers = () => users;

// Helper to update user (for admin)
export const updateUser = (userId: string, data: Partial<User>) => {
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex >= 0) {
    users[userIndex] = { ...users[userIndex], ...data };
    return true;
  }
  return false;
};

// Helper to create user (for admin)
export const createUser = (data: Omit<User, 'id' | 'createdAt'> & { id?: string; createdAt?: string }): User => {
  const newUser: User = {
    id: data.id || `user-${Date.now()}`,
    createdAt: data.createdAt || new Date().toISOString(),
    ...data,
  };
  users.push(newUser);
  return newUser;
};

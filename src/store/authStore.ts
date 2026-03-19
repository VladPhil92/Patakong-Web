import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, LoyaltyLevel } from "@/types";

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  addPoints: (amount: number) => void;
  getLoyaltyLevel: () => LoyaltyLevel;
}

// Mock user data
const mockUser: User = {
  id: "user-001",
  email: "demo@patakong.com",
  name: "Usuario Demo",
  phone: "+57 315 123 4567",
  addresses: [
    {
      id: "addr-1",
      label: "Casa",
      street: "Calle 30 #18-45",
      details: "Apartamento 301",
      city: "Cartagena",
      isDefault: true,
    },
  ],
  loyaltyPoints: 250,
  loyaltyLevel: "silver",
  createdAt: new Date().toISOString(),
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        // Mock login - acepta cualquier email/password para demo
        await new Promise((resolve) => setTimeout(resolve, 500));
        
        set({
          user: { ...mockUser, email },
          isAuthenticated: true,
        });
        return true;
      },

      register: async (email: string, password: string, name: string) => {
        // Mock register
        await new Promise((resolve) => setTimeout(resolve, 500));
        
        set({
          user: {
            ...mockUser,
            email,
            name,
            loyaltyPoints: 0,
            loyaltyLevel: "bronze",
          },
          isAuthenticated: true,
        });
        return true;
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
        });
      },

      updateProfile: (data) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...data } : null,
        }));
      },

      addPoints: (amount) => {
        set((state) => {
          if (!state.user) return state;
          
          const newPoints = state.user.loyaltyPoints + amount;
          let newLevel: LoyaltyLevel = "bronze";
          
          if (newPoints >= 1000) newLevel = "vip";
          else if (newPoints >= 500) newLevel = "gold";
          else if (newPoints >= 100) newLevel = "silver";
          
          return {
            user: {
              ...state.user,
              loyaltyPoints: newPoints,
              loyaltyLevel: newLevel,
            },
          };
        });
      },

      getLoyaltyLevel: () => {
        const user = get().user;
        if (!user) return "bronze";
        return user.loyaltyLevel;
      },
    }),
    {
      name: "patakong-auth",
    }
  )
);

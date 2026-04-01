import { create } from 'zustand';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  
  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate validation
      if (!email.includes('@')) {
        throw new Error('Invalid email address');
      }
      
      const mockUser: User = {
        id: 'u1',
        email,
        phone: '+1 (555) 123-4567',
        name: 'Alexander Sterling',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        savedAddresses: [],
        paymentMethods: [
          {
            id: 'pm1',
            type: 'card',
            last4: '4242',
            brand: 'Visa',
            expiryMonth: 12,
            expiryYear: 2025,
            isDefault: true,
          },
        ],
        favorites: [],
        createdAt: new Date(),
      };
      
      set({ user: mockUser, isAuthenticated: true, isLoading: false });
      return true;
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      return false;
    }
  },
  
  signup: async (name: string, email: string, password: string) => {
    set({ isLoading: true, error: null });
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (!email.includes('@')) {
        throw new Error('Invalid email address');
      }
      
      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters');
      }
      
      const mockUser: User = {
        id: `u${Date.now()}`,
        email,
        phone: '',
        name,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=8b5cf6&color=fff&size=200`,
        savedAddresses: [],
        paymentMethods: [],
        favorites: [],
        createdAt: new Date(),
      };
      
      set({ user: mockUser, isAuthenticated: true, isLoading: false });
      return true;
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      return false;
    }
  },
  
  logout: () => set({ user: null, isAuthenticated: false }),
  
  clearError: () => set({ error: null }),
}));
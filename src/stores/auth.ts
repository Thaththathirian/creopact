import { create } from 'zustand';

export type UserType = 'creator' | 'brand' | 'admin';

export interface User {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  type: UserType;
  categories?: string[];
  isVerified: boolean;
  profilePicture?: string;
  uniqueId?: string;
  verificationStatus?: 'pending' | 'verified' | 'rejected';
  registeredAt?: string;
  instagramLink?: string;
  termsAccepted?: boolean;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (phone: string, otp: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => void;
  registerCreator: (data: any) => Promise<void>;
  registerBrand: (data: any) => Promise<void>;
}

// Mock API for demonstration
const mockLogin = async (phone: string, otp: string): Promise<User> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // For demo, return different user types based on phone number
  if (phone.endsWith('1111')) {
    return {
      id: 'creator-123',
      name: 'Demo Creator',
      email: 'creator@example.com',
      phone,
      type: 'creator',
      categories: ['Fashion', 'Lifestyle'],
      isVerified: true,
      profilePicture: 'https://i.pravatar.cc/150?u=creator'
    };
  } else if (phone.endsWith('2222')) {
    return {
      id: 'brand-123',
      name: 'Demo Brand',
      email: 'brand@example.com',
      phone,
      type: 'brand',
      isVerified: true,
      profilePicture: 'https://i.pravatar.cc/150?u=brand'
    };
  } else if (phone.endsWith('3333')) {
    return {
      id: 'admin-123',
      name: 'Demo Admin',
      email: 'admin@example.com',
      phone,
      type: 'admin',
      isVerified: true,
      profilePicture: 'https://i.pravatar.cc/150?u=admin'
    };
  }
  
  throw new Error('Invalid credentials');
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true, // Start with loading true to prevent immediate redirect
  
  login: async (phone, otp) => {
    set({ isLoading: true });
    try {
      const user = await mockLogin(phone, otp);
      localStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  
  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('currentRoute');
    set({ user: null, isAuthenticated: false });
  },
  
  checkAuth: () => {
    set({ isLoading: true });
    
    // Simulate async auth check
    setTimeout(() => {
      const storedUser = localStorage.getItem('user');
      const storedAdmin = localStorage.getItem('admin');
      
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser) as User;
          set({ user, isAuthenticated: true, isLoading: false });
        } catch (error) {
          localStorage.removeItem('user');
          set({ user: null, isAuthenticated: false, isLoading: false });
        }
      } else if (storedAdmin) {
        try {
          const admin = JSON.parse(storedAdmin);
          set({ 
            user: {
              id: admin.id,
              name: admin.name,
              email: admin.email,
              type: 'admin',
              isVerified: true
            }, 
            isAuthenticated: true,
            isLoading: false
          });
        } catch (error) {
          localStorage.removeItem('admin');
          set({ user: null, isAuthenticated: false, isLoading: false });
        }
      } else {
        // For demo purposes, auto-login as creator if no user is stored
        const demoUser: User = {
          id: 'creator-123',
          name: 'Demo Creator',
          email: 'creator@example.com',
          phone: '+919876543211',
          type: 'creator',
          categories: ['Fashion', 'Lifestyle'],
          isVerified: true,
          profilePicture: 'https://i.pravatar.cc/150?u=creator',
          verificationStatus: 'verified',
          uniqueId: 'CREATOR123'
        };
        localStorage.setItem('user', JSON.stringify(demoUser));
        set({ user: demoUser, isAuthenticated: true, isLoading: false });
      }
    }, 100); // Small delay to show loading state
  },
  
  registerCreator: async (data) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user: User = {
      id: `creator-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      type: 'creator',
      categories: data.categories,
      isVerified: false,
      uniqueId: data.uniqueId,
      verificationStatus: data.verificationStatus || 'pending',
      registeredAt: data.registeredAt,
      instagramLink: data.instagramLink,
      termsAccepted: data.termsAccepted || false
    };
    
    localStorage.setItem('user', JSON.stringify(user));
    set({ user, isAuthenticated: true, isLoading: false });
  },
  
  registerBrand: async (data) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user: User = {
      id: `brand-${Date.now()}`,
      name: data.companyName,
      email: data.email,
      phone: data.phone,
      type: 'brand',
      isVerified: false
    };
    
    localStorage.setItem('user', JSON.stringify(user));
    set({ user, isAuthenticated: true, isLoading: false });
  }
}));
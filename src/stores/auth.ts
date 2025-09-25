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
  isLoading: false,
  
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
    set({ user: null, isAuthenticated: false });
  },
  
  checkAuth: () => {
    const storedUser = localStorage.getItem('user');
    const storedAdmin = localStorage.getItem('admin');
    
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser) as User;
        set({ user, isAuthenticated: true });
      } catch (error) {
        localStorage.removeItem('user');
        set({ user: null, isAuthenticated: false });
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
          isAuthenticated: true 
        });
      } catch (error) {
        localStorage.removeItem('admin');
        set({ user: null, isAuthenticated: false });
      }
    }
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
      isVerified: false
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
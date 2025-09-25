import { create } from 'zustand';
import { AdminUser, Creator, Brand, SupportTicket, Task, CreatorList } from '../types/admin';

interface AdminState {
  currentAdmin: AdminUser | null;
  creators: Creator[];
  brands: Brand[];
  supportTickets: SupportTicket[];
  tasks: Task[];
  creatorLists: CreatorList[];
  isLoading: boolean;
  
  // Auth
  loginAdmin: (email: string, password: string) => Promise<AdminUser>;
  logoutAdmin: () => void;
  
  // Creators
  getCreators: () => Promise<Creator[]>;
  verifyCreator: (creatorId: string, adminId: string) => Promise<void>;
  rejectCreator: (creatorId: string, reason: string, adminId: string) => Promise<void>;
  
  // Brands
  getBrands: () => Promise<Brand[]>;
  createBrand: (brandData: Partial<Brand>) => Promise<Brand>;
  verifyBrand: (brandId: string, adminId: string) => Promise<void>;
  rejectBrand: (brandId: string, reason: string, adminId: string) => Promise<void>;
  
  // Support Tickets
  getSupportTickets: () => Promise<SupportTicket[]>;
  assignTicket: (ticketId: string, adminId: string) => Promise<void>;
  resolveTicket: (ticketId: string) => Promise<void>;
  
  // Tasks
  getTasks: () => Promise<Task[]>;
  createTask: (taskData: Partial<Task>) => Promise<Task>;
  updateTaskStatus: (taskId: string, status: Task['status']) => Promise<void>;
  
  // Creator Lists
  getCreatorLists: () => Promise<CreatorList[]>;
  createCreatorList: (listData: Partial<CreatorList>) => Promise<CreatorList>;
  updateCreatorList: (listId: string, data: Partial<CreatorList>) => Promise<CreatorList>;
}

// Mock data
const mockCreators: Creator[] = [
  {
    id: 'creator-1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    phone: '9876541111',
    categories: ['Beauty', 'Lifestyle'],
    instagramHandle: '@sarahjohnson',
    followers: 25000,
    engagement: 4.2,
    status: 'requested',
    createdAt: '2025-04-20T10:30:00Z'
  },
  {
    id: 'creator-2',
    name: 'Mike Chen',
    email: 'mike@example.com',
    phone: '9876541112',
    categories: ['Technology', 'Gaming'],
    instagramHandle: '@mikechen',
    followers: 45000,
    engagement: 3.8,
    status: 'verified',
    verifiedBy: 'admin-1',
    verifiedAt: '2025-04-19T14:20:00Z',
    createdAt: '2025-04-18T09:15:00Z'
  },
  {
    id: 'creator-3',
    name: 'Emma Davis',
    email: 'emma@example.com',
    phone: '9876541113',
    categories: ['Fashion', 'Travel'],
    instagramHandle: '@emmadavis',
    followers: 15000,
    engagement: 2.1,
    status: 'rejected',
    verifiedBy: 'admin-2',
    rejectionReason: 'Low engagement rate and inactive profile',
    createdAt: '2025-04-17T16:45:00Z'
  }
];

const mockBrands: Brand[] = [
  {
    id: 'brand-1',
    companyName: 'Tech Innovations Inc.',
    email: 'contact@techinnovations.com',
    phone: '9876542222',
    gstNumber: '22AAAAA0000A1Z5',
    website: 'https://techinnovations.com',
    contactPerson: 'John Smith',
    status: 'requested',
    createdAt: '2025-04-21T11:30:00Z'
  },
  {
    id: 'brand-2',
    companyName: 'Beauty Essentials',
    email: 'hello@beautyessentials.com',
    phone: '9876542223',
    gstNumber: '27BBBBB1111B2Z6',
    contactPerson: 'Lisa Wilson',
    status: 'verified',
    verifiedBy: 'admin-3',
    verifiedAt: '2025-04-20T15:45:00Z',
    createdAt: '2025-04-19T08:20:00Z'
  }
];

const mockSupportTickets: SupportTicket[] = [
  {
    id: 'ticket-1',
    campaignId: 'campaign-1',
    campaignName: 'Summer Skincare Launch',
    raisedBy: 'brand',
    raisedByName: 'Beauty Essentials',
    subject: 'Creator not responding to messages',
    description: 'The assigned creator has not responded to our messages for 3 days regarding script confirmation.',
    priority: 'high',
    status: 'open',
    createdAt: '2025-04-22T09:15:00Z'
  },
  {
    id: 'ticket-2',
    campaignId: 'campaign-2',
    campaignName: 'Tech Gadget Review',
    raisedBy: 'creator',
    raisedByName: 'Mike Chen',
    subject: 'Product not received as scheduled',
    description: 'The product was supposed to arrive yesterday but tracking shows it is still in transit.',
    priority: 'medium',
    status: 'in_progress',
    assignedTo: 'admin-1',
    createdAt: '2025-04-21T14:30:00Z'
  }
];

const mockTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Follow up with Beauty Essentials campaign',
    description: 'Check on the progress of the summer skincare campaign and ensure creator is on track.',
    assignedTo: 'admin-1',
    assignedBy: 'admin-super',
    priority: 'high',
    status: 'pending',
    dueDate: '2025-04-25T18:00:00Z',
    createdAt: '2025-04-22T10:00:00Z'
  },
  {
    id: 'task-2',
    title: 'Verify new creator applications',
    description: 'Review and verify 5 new creator applications received this week.',
    assignedTo: 'admin-2',
    assignedBy: 'admin-super',
    priority: 'medium',
    status: 'in_progress',
    dueDate: '2025-04-24T17:00:00Z',
    createdAt: '2025-04-21T09:30:00Z'
  }
];

export const useAdminStore = create<AdminState>((set, get) => ({
  currentAdmin: null,
  creators: [],
  brands: [],
  supportTickets: [],
  tasks: [],
  creatorLists: [],
  isLoading: false,
  
  loginAdmin: async (email, password) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock admin users
    const adminUsers: AdminUser[] = [
      {
        id: 'admin-cm-1',
        name: 'Campaign Manager',
        email: 'cm@creopact.com',
        role: 'campaign_manager',
        permissions: ['creators_read', 'campaigns_manage', 'support_tickets'],
        isActive: true,
        createdAt: '2025-01-01T00:00:00Z'
      },
      {
        id: 'admin-bde-1',
        name: 'Business Development Executive',
        email: 'bde@creopact.com',
        role: 'business_development',
        permissions: ['brands_manage', 'sales_manage'],
        isActive: true,
        createdAt: '2025-01-01T00:00:00Z'
      },
      {
        id: 'admin-st-1',
        name: 'Sourcing Team Lead',
        email: 'sourcing@creopact.com',
        role: 'sourcing_team',
        permissions: ['creators_manage', 'sourcing'],
        isActive: true,
        createdAt: '2025-01-01T00:00:00Z'
      },
      {
        id: 'admin-super-1',
        name: 'Super Admin',
        email: 'admin@creopact.com',
        role: 'super_admin',
        permissions: ['all'],
        isActive: true,
        createdAt: '2025-01-01T00:00:00Z'
      }
    ];
    
    // Accept any password for demo purposes
    const admin = adminUsers.find(a => a.email === email && password.length > 0);
    if (!admin) {
      set({ isLoading: false });
      throw new Error('Invalid credentials');
    }
    
    const adminWithLogin = { ...admin, lastLogin: new Date().toISOString() };
    localStorage.setItem('admin', JSON.stringify(adminWithLogin));
    set({ currentAdmin: adminWithLogin, isLoading: false });
    return adminWithLogin;
  },
  
  logoutAdmin: () => {
    localStorage.removeItem('admin');
    set({ currentAdmin: null });
  },
  
  getCreators: async () => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 500));
    set({ creators: mockCreators, isLoading: false });
    return mockCreators;
  },
  
  verifyCreator: async (creatorId, adminId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const updatedCreators = get().creators.map(creator => 
      creator.id === creatorId 
        ? { ...creator, status: 'verified' as const, verifiedBy: adminId, verifiedAt: new Date().toISOString() }
        : creator
    );
    set({ creators: updatedCreators });
  },
  
  rejectCreator: async (creatorId, reason, adminId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const updatedCreators = get().creators.map(creator => 
      creator.id === creatorId 
        ? { ...creator, status: 'rejected' as const, verifiedBy: adminId, rejectionReason: reason }
        : creator
    );
    set({ creators: updatedCreators });
  },
  
  getBrands: async () => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 500));
    set({ brands: mockBrands, isLoading: false });
    return mockBrands;
  },
  
  createBrand: async (brandData) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newBrand: Brand = {
      id: `brand-${Date.now()}`,
      companyName: brandData.companyName || '',
      email: brandData.email || '',
      phone: brandData.phone || '',
      gstNumber: brandData.gstNumber || '',
      website: brandData.website,
      contactPerson: brandData.contactPerson || '',
      status: 'verified',
      verifiedBy: get().currentAdmin?.id,
      verifiedAt: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    
    const updatedBrands = [...get().brands, newBrand];
    set({ brands: updatedBrands });
    return newBrand;
  },
  
  verifyBrand: async (brandId, adminId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const updatedBrands = get().brands.map(brand => 
      brand.id === brandId 
        ? { ...brand, status: 'verified' as const, verifiedBy: adminId, verifiedAt: new Date().toISOString() }
        : brand
    );
    set({ brands: updatedBrands });
  },
  
  rejectBrand: async (brandId, reason, adminId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const updatedBrands = get().brands.map(brand => 
      brand.id === brandId 
        ? { ...brand, status: 'rejected' as const, verifiedBy: adminId, rejectionReason: reason }
        : brand
    );
    set({ brands: updatedBrands });
  },
  
  getSupportTickets: async () => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 500));
    set({ supportTickets: mockSupportTickets, isLoading: false });
    return mockSupportTickets;
  },
  
  assignTicket: async (ticketId, adminId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const updatedTickets = get().supportTickets.map(ticket => 
      ticket.id === ticketId 
        ? { ...ticket, assignedTo: adminId, status: 'in_progress' as const }
        : ticket
    );
    set({ supportTickets: updatedTickets });
  },
  
  resolveTicket: async (ticketId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const updatedTickets = get().supportTickets.map(ticket => 
      ticket.id === ticketId 
        ? { ...ticket, status: 'resolved' as const, resolvedAt: new Date().toISOString() }
        : ticket
    );
    set({ supportTickets: updatedTickets });
  },
  
  getTasks: async () => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 500));
    set({ tasks: mockTasks, isLoading: false });
    return mockTasks;
  },
  
  createTask: async (taskData) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: taskData.title || '',
      description: taskData.description || '',
      assignedTo: taskData.assignedTo || '',
      assignedBy: get().currentAdmin?.id || '',
      priority: taskData.priority || 'medium',
      status: 'pending',
      dueDate: taskData.dueDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString()
    };
    
    const updatedTasks = [...get().tasks, newTask];
    set({ tasks: updatedTasks });
    return newTask;
  },
  
  updateTaskStatus: async (taskId, status) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const updatedTasks = get().tasks.map(task => 
      task.id === taskId 
        ? { 
            ...task, 
            status, 
            completedAt: status === 'completed' ? new Date().toISOString() : task.completedAt 
          }
        : task
    );
    set({ tasks: updatedTasks });
  },
  
  getCreatorLists: async () => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 500));
    const mockLists: CreatorList[] = [
      {
        id: 'list-1',
        name: 'Creator Search',
        description: 'Top beauty influencers with high engagement rates',
        creatorIds: ['creator-1', 'creator-2'],
        categories: ['Beauty', 'Lifestyle'],
        isPublic: false,
        shareLink: 'https://creatorhub.com/lists/beauty-premium-xyz123',
        createdBy: get().currentAdmin?.id || 'admin-1',
        createdAt: '2025-04-20T10:00:00Z'
      }
    ];
    set({ creatorLists: mockLists, isLoading: false });
    return mockLists;
  },
  
  createCreatorList: async (listData) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newList: CreatorList = {
      id: `list-${Date.now()}`,
      name: listData.name || '',
      description: listData.description || '',
      creatorIds: listData.creatorIds || [],
      categories: listData.categories || [],
      isPublic: listData.isPublic || false,
      shareLink: `https://creatorhub.com/lists/${listData.name?.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
      createdBy: get().currentAdmin?.id || '',
      createdAt: new Date().toISOString()
    };
    
    const updatedLists = [...get().creatorLists, newList];
    set({ creatorLists: updatedLists });
    return newList;
  },
  
  updateCreatorList: async (listId, data) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const updatedLists = get().creatorLists.map(list => 
      list.id === listId ? { ...list, ...data } : list
    );
    set({ creatorLists: updatedLists });
    return updatedLists.find(l => l.id === listId) as CreatorList;
  }
}));
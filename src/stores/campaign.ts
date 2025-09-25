import { create } from 'zustand';

export type CampaignType = 'paid' | 'barter';
export type CampaignStatus = 
  'draft' | 
  'pending_approval' | 
  'approved' | 
  'active' | 
  'script_confirmation' | 
  'product_dispatched' | 
  'product_received' | 
  'shoot_started' | 
  'video_uploaded' | 
  'feedback_given' | 
  'completed' | 
  'rejected';

export type VideoType = 'open_box' | 'product_review' | 'transformation';

export interface Campaign {
  id: string;
  brandId: string;
  brandName: string;
  campaignName: string;
  campaignType: CampaignType;
  paymentAmount?: number;
  productName: string;
  productLink?: string;
  productDescription: string;
  videoType: VideoType;
  videoInputs?: string;
  startDate: string;
  endDate: string;
  state?: string;
  location?: string;
  status: CampaignStatus;
  creators?: {
    id: string;
    name: string;
    status: CampaignStatus;
  }[];
  trackingDetails?: {
    courier: string;
    trackingId: string;
    expectedDelivery: string;
    dispatchedDate: string;
  };
  scriptDetails?: {
    scriptFile?: string;
    additionalNotes?: string;
    lastUpdated: string;
  };
  videoSubmission?: {
    videoUrl: string;
    submittedDate: string;
    feedback?: string;
    revisionCount: number;
  };
  rejectionReason?: string;
  rejectedBy?: string;
  rejectedAt?: string;
  createdAt: string;
  updatedAt: string;
}

interface CampaignState {
  campaigns: Campaign[];
  isLoading: boolean;
  createCampaign: (data: Partial<Campaign>) => Promise<Campaign>;
  getCampaigns: () => Promise<Campaign[]>;
  getCampaignsByBrand: (brandId: string) => Promise<Campaign[]>;
  getCampaignsByCreator: (creatorId: string) => Promise<Campaign[]>;
  updateCampaignStatus: (campaignId: string, status: CampaignStatus) => Promise<Campaign>;
  updateCampaignData: (campaignId: string, data: Partial<Campaign>) => Promise<Campaign>;
  dispatchProduct: (campaignId: string, trackingDetails: any) => Promise<Campaign>;
  confirmProductReceived: (campaignId: string) => Promise<Campaign>;
  startContentCreation: (campaignId: string) => Promise<Campaign>;
  uploadVideo: (campaignId: string, videoData: any) => Promise<Campaign>;
  submitFeedback: (campaignId: string, feedback: string) => Promise<Campaign>;
  approveVideo: (campaignId: string) => Promise<Campaign>;
}

// Mock data
const mockCampaigns: Campaign[] = [
  {
    id: 'campaign-1',
    brandId: 'brand-123',
    brandName: 'Eco Beauty',
    campaignName: 'Summer Skincare Line',
    campaignType: 'paid',
    paymentAmount: 15000,
    productName: 'Hydrating Serum',
    productLink: 'https://example.com/product',
    productDescription: 'A lightweight hydrating serum with hyaluronic acid',
    videoType: 'product_review',
    videoInputs: 'Focus on before/after skin hydration',
    startDate: '2025-05-01',
    endDate: '2025-05-30',
    state: 'California',
    location: 'Los Angeles',
    status: 'active',
    creators: [
      { id: 'creator-123', name: 'Demo Creator', status: 'script_confirmation' }
    ],
    scriptDetails: {
      scriptFile: 'summer-skincare-script-v1.pdf',
      additionalNotes: 'Focus on morning routine and hydration benefits',
      lastUpdated: '2025-04-20T10:30:00Z'
    },
    createdAt: '2025-04-15T10:30:00Z',
    updatedAt: '2025-04-15T10:30:00Z'
  },
  {
    id: 'campaign-2',
    brandId: 'brand-123',
    brandName: 'Eco Beauty',
    campaignName: 'Vitamin C Launch',
    campaignType: 'barter',
    paymentAmount: 0,
    productName: 'Vitamin C Serum',
    productLink: 'https://example.com/vitamin-c',
    productDescription: 'Brightening vitamin C serum with antioxidants',
    videoType: 'open_box',
    videoInputs: 'Unboxing experience and first impressions',
    startDate: '2025-06-01',
    endDate: '2025-06-30',
    state: 'New York',
    location: 'NYC',
    status: 'pending_approval',
    createdAt: '2025-04-20T14:15:00Z',
    updatedAt: '2025-04-20T14:15:00Z'
  },
  {
    id: 'campaign-3',
    brandId: 'brand-123',
    brandName: 'Demo Brand',
    campaignName: 'Tech Gadget Review Campaign',
    campaignType: 'paid',
    paymentAmount: 25000,
    productName: 'Wireless Earbuds Pro',
    productLink: 'https://example.com/earbuds',
    productDescription: 'Premium wireless earbuds with noise cancellation and 30-hour battery life',
    videoType: 'product_review',
    videoInputs: 'Test audio quality, noise cancellation, and battery life. Show comparison with other brands.',
    startDate: '2025-04-25',
    endDate: '2025-05-25',
    state: 'California',
    location: 'San Francisco',
    status: 'product_dispatched',
    creators: [
      { id: 'creator-456', name: 'Tech Reviewer Mike', status: 'product_dispatched' }
    ],
    trackingDetails: {
      courier: 'FedEx Express',
      trackingId: 'FX1234567890',
      expectedDelivery: '2025-04-24',
      dispatchedDate: '2025-04-22'
    },
    createdAt: '2025-04-10T09:15:00Z',
    updatedAt: '2025-04-22T16:45:00Z'
  },
  {
    id: 'campaign-4',
    brandId: 'brand-123',
    brandName: 'Demo Brand',
    campaignName: 'Fashion Summer Collection',
    campaignType: 'barter',
    paymentAmount: 0,
    productName: 'Sustainable Cotton T-Shirts',
    productLink: 'https://example.com/tshirts',
    productDescription: 'Eco-friendly cotton t-shirts made from 100% organic materials in various colors',
    videoType: 'transformation',
    videoInputs: 'Create styling videos showing different ways to wear the t-shirts. Focus on sustainability message.',
    startDate: '2025-05-15',
    endDate: '2025-06-15',
    state: 'New York',
    location: 'Brooklyn',
    status: 'video_uploaded',
    creators: [
      { id: 'creator-789', name: 'Fashion Emma', status: 'video_uploaded' }
    ],
    videoSubmission: {
      videoUrl: 'https://example.com/video/fashion-summer-collection.mp4',
      submittedDate: '2025-04-21T14:30:00Z',
      revisionCount: 0
    },
    createdAt: '2025-04-05T11:20:00Z',
    updatedAt: '2025-04-21T14:30:00Z'
  },
  {
    id: 'campaign-5',
    brandId: 'brand-123',
    brandName: 'Demo Brand',
    campaignName: 'Fitness Equipment Launch',
    campaignType: 'paid',
    paymentAmount: 30000,
    productName: 'Smart Yoga Mat',
    productLink: 'https://example.com/yoga-mat',
    productDescription: 'AI-powered yoga mat with built-in sensors and guided workout sessions',
    videoType: 'product_review',
    videoInputs: 'Demonstrate the smart features, show workout sessions, and review the app integration.',
    startDate: '2025-04-01',
    endDate: '2025-04-30',
    state: 'Texas',
    location: 'Austin',
    status: 'completed',
    creators: [
      { id: 'creator-101', name: 'Fitness Sarah', status: 'completed' }
    ],
    createdAt: '2025-03-20T08:45:00Z',
    updatedAt: '2025-04-30T17:20:00Z'
  },
  {
    id: 'campaign-6',
    brandId: 'brand-123',
    brandName: 'Demo Brand',
    campaignName: 'Home Decor Collection',
    campaignType: 'barter',
    paymentAmount: 0,
    productName: 'Minimalist Wall Art Set',
    productLink: 'https://example.com/wall-art',
    productDescription: 'Modern minimalist wall art collection featuring abstract designs and natural themes',
    videoType: 'transformation',
    videoInputs: 'Show room makeover with the wall art. Before and after shots of different room styles.',
    startDate: '2025-03-15',
    endDate: '2025-04-15',
    state: 'Florida',
    location: 'Miami',
    status: 'completed',
    creators: [
      { id: 'creator-202', name: 'Home Decor Lisa', status: 'completed' }
    ],
    createdAt: '2025-03-01T10:15:00Z',
    updatedAt: '2025-04-15T19:45:00Z'
  }
];

export const useCampaignStore = create<CampaignState>((set, get) => ({
  campaigns: [],
  isLoading: false,
  
  createCampaign: async (data) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newCampaign: Campaign = {
      id: `campaign-${Date.now()}`,
      brandId: data.brandId || 'unknown',
      brandName: data.brandName || 'Unknown Brand',
      campaignName: data.campaignName || 'Untitled Campaign',
      campaignType: data.campaignType || 'paid',
      paymentAmount: data.paymentAmount || 0,
      productName: data.productName || 'Untitled Product',
      productLink: data.productLink,
      productDescription: data.productDescription || '',
      videoType: data.videoType || 'product_review',
      videoInputs: data.videoInputs,
      startDate: data.startDate || new Date().toISOString().split('T')[0],
      endDate: data.endDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      state: data.state,
      location: data.location,
      status: 'draft',
      creators: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const updatedCampaigns = [...get().campaigns, newCampaign];
    set({ campaigns: updatedCampaigns, isLoading: false });
    return newCampaign;
  },
  
  getCampaigns: async () => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    set({ campaigns: mockCampaigns, isLoading: false });
    return mockCampaigns;
  },
  
  getCampaignsByBrand: async (brandId) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const brandCampaigns = mockCampaigns.filter(campaign => campaign.brandId === brandId);
    set({ isLoading: false });
    return brandCampaigns;
  },
  
  getCampaignsByCreator: async (creatorId) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const creatorCampaigns = mockCampaigns.filter(campaign => 
      campaign.creators?.some(creator => creator.id === creatorId)
    );
    set({ isLoading: false });
    return creatorCampaigns;
  },
  
  updateCampaignStatus: async (campaignId, status) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedCampaigns = get().campaigns.map(campaign => {
      if (campaign.id === campaignId) {
        return {
          ...campaign,
          status,
          updatedAt: new Date().toISOString()
        };
      }
      return campaign;
    });
    
    set({ campaigns: updatedCampaigns, isLoading: false });
    return updatedCampaigns.find(c => c.id === campaignId) as Campaign;
  },
  
  updateCampaignData: async (campaignId, data) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedCampaigns = get().campaigns.map(campaign => {
      if (campaign.id === campaignId) {
        return {
          ...campaign,
          ...data,
          updatedAt: new Date().toISOString()
        };
      }
      return campaign;
    });
    
    set({ campaigns: updatedCampaigns, isLoading: false });
    return updatedCampaigns.find(c => c.id === campaignId) as Campaign;
  },
  
  dispatchProduct: async (campaignId, trackingDetails) => {
    const updatedData = {
      status: 'product_dispatched' as CampaignStatus,
      trackingDetails: {
        ...trackingDetails,
        dispatchedDate: new Date().toISOString()
      }
    };
    return get().updateCampaignData(campaignId, updatedData);
  },
  
  confirmProductReceived: async (campaignId) => {
    return get().updateCampaignStatus(campaignId, 'product_received');
  },
  
  startContentCreation: async (campaignId) => {
    return get().updateCampaignStatus(campaignId, 'shoot_started');
  },
  
  uploadVideo: async (campaignId, videoData) => {
    const updatedData = {
      status: 'video_uploaded' as CampaignStatus,
      videoSubmission: {
        ...videoData,
        submittedDate: new Date().toISOString(),
        revisionCount: 0
      }
    };
    return get().updateCampaignData(campaignId, updatedData);
  },
  
  submitFeedback: async (campaignId, feedback) => {
    const campaign = get().campaigns.find(c => c.id === campaignId);
    const updatedData = {
      status: 'feedback_given' as CampaignStatus,
      videoSubmission: {
        ...campaign?.videoSubmission,
        feedback,
        revisionCount: (campaign?.videoSubmission?.revisionCount || 0) + 1
      }
    };
    return get().updateCampaignData(campaignId, updatedData);
  },
  
  approveVideo: async (campaignId) => {
    return get().updateCampaignStatus(campaignId, 'completed');
  }
}));
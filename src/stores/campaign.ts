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
  'store_visited' |
  'shoot_completed' |
  'video_uploaded' | 
  'feedback_given' | 
  'completed' | 
  'rejected';

export type ShootType = 'home_shoot' | 'store_visit';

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
  shootType?: ShootType;
  storeAddress?: string;
  storeVisitDate?: string;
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
  deleteCampaign: (campaignId: string) => Promise<void>;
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
    status: 'script_confirmation',
    shootType: 'home_shoot',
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
    id: 'campaign-store-1',
    brandId: 'brand-123',
    brandName: 'Demo Brand',
    campaignName: 'Store Experience Campaign',
    campaignType: 'paid',
    paymentAmount: 18000,
    productName: 'Premium Coffee Collection',
    productLink: 'https://example.com/coffee',
    productDescription: 'Artisanal coffee beans from different regions with unique flavor profiles',
    videoType: 'product_review',
    videoInputs: 'Show the store ambiance, coffee brewing process, and taste different varieties',
    startDate: '2025-05-01',
    endDate: '2025-05-31',
    state: 'California',
    location: 'Los Angeles',
    status: 'store_visited',
    shootType: 'store_visit',
    storeAddress: '123 Coffee Street, Los Angeles, CA 90210',
    storeVisitDate: '2025-05-15',
    creators: [
      { id: 'creator-456', name: 'Coffee Expert', status: 'store_visited' }
    ],
    scriptDetails: {
      scriptFile: 'coffee-store-script-v1.pdf',
      additionalNotes: 'Focus on store atmosphere and coffee tasting experience',
      lastUpdated: '2025-05-10T14:20:00Z'
    },
    createdAt: '2025-05-01T09:15:00Z',
    updatedAt: '2025-05-15T16:30:00Z'
  },
  {
    id: 'campaign-7',
    brandId: 'brand-456',
    brandName: 'TechGear Pro',
    campaignName: 'Smart Fitness Tracker Launch',
    campaignType: 'paid',
    paymentAmount: 20000,
    productName: 'ProFit Tracker',
    productLink: 'https://example.com/profit-tracker',
    productDescription: 'Advanced fitness tracker with heart rate monitoring, GPS, and 7-day battery life',
    videoType: 'product_review',
    videoInputs: 'Demonstrate fitness tracking features, show workout modes, and highlight battery life',
    startDate: '2025-04-01',
    endDate: '2025-04-30',
    state: 'New York',
    location: 'NYC',
    status: 'product_received',
    shootType: 'home_shoot',
    creators: [
      { id: 'creator-123', name: 'Demo Creator', status: 'product_received' }
    ],
    scriptDetails: {
      scriptFile: 'smart-tracker-script-v2.pdf',
      additionalNotes: 'Emphasize accuracy of heart rate monitoring and ease of use',
      lastUpdated: '2025-03-25T14:20:00Z'
    },
    trackingDetails: {
      courier: 'UPS Ground',
      trackingId: 'UPS9876543210',
      expectedDelivery: '2025-03-28',
      dispatchedDate: '2025-03-26'
    },
    createdAt: '2025-03-20T09:15:00Z',
    updatedAt: '2025-03-28T16:30:00Z'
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
      { id: 'creator-123', name: 'Demo Creator', status: 'completed' }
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
      { id: 'creator-123', name: 'Demo Creator', status: 'completed' }
    ],
    createdAt: '2025-03-01T10:15:00Z',
    updatedAt: '2025-04-15T19:45:00Z'
  },
  {
    id: 'campaign-8',
    brandId: 'brand-789',
    brandName: 'StyleHub',
    campaignName: 'Summer Fashion Collection',
    campaignType: 'paid',
    paymentAmount: 25000,
    productName: 'Trendy Summer Dresses',
    productLink: 'https://example.com/summer-dresses',
    productDescription: 'Lightweight summer dresses perfect for casual and semi-formal occasions',
    videoType: 'transformation',
    videoInputs: 'Show different styling options, day-to-night transitions, and versatility of the dresses',
    startDate: '2025-03-01',
    endDate: '2025-03-31',
    state: 'California',
    location: 'Los Angeles',
    status: 'completed',
    creators: [
      { id: 'creator-123', name: 'Demo Creator', status: 'completed' }
    ],
    createdAt: '2025-02-20T14:30:00Z',
    updatedAt: '2025-03-31T16:20:00Z'
  },
  {
    id: 'campaign-9',
    brandId: 'brand-456',
    brandName: 'BeautyGlow',
    campaignName: 'Skincare Routine Series',
    campaignType: 'paid',
    paymentAmount: 18000,
    productName: 'Complete Skincare Set',
    productLink: 'https://example.com/skincare-set',
    productDescription: 'Complete 5-step skincare routine with cleanser, toner, serum, moisturizer, and sunscreen',
    videoType: 'product_review',
    videoInputs: 'Demonstrate morning and evening routines, show before/after results, explain benefits of each product',
    startDate: '2025-02-15',
    endDate: '2025-03-15',
    state: 'New York',
    location: 'NYC',
    status: 'completed',
    creators: [
      { id: 'creator-123', name: 'Demo Creator', status: 'completed' }
    ],
    createdAt: '2025-02-10T11:45:00Z',
    updatedAt: '2025-03-15T18:30:00Z'
  },
  {
    id: 'campaign-completed-store',
    brandId: 'brand-123',
    brandName: 'Demo Brand',
    campaignName: 'Fashion Store Experience',
    campaignType: 'paid',
    paymentAmount: 22000,
    productName: 'Summer Collection',
    productLink: 'https://example.com/summer-collection',
    productDescription: 'Latest summer fashion collection with trendy designs and comfortable fabrics',
    videoType: 'transformation',
    videoInputs: 'Show different outfit combinations, styling tips, and store atmosphere',
    startDate: '2025-03-01',
    endDate: '2025-03-31',
    state: 'California',
    location: 'Los Angeles',
    status: 'completed',
    shootType: 'store_visit',
    storeAddress: '456 Fashion Avenue, Los Angeles, CA 90211',
    storeVisitDate: '2025-03-15',
    creators: [
      { id: 'creator-789', name: 'Fashion Influencer', status: 'completed' }
    ],
    scriptDetails: {
      scriptFile: 'fashion-store-script-v2.pdf',
      additionalNotes: 'Focus on styling versatility and store experience',
      lastUpdated: '2025-03-10T16:45:00Z'
    },
    videoSubmission: {
      videoUrl: 'https://example.com/final-video.mp4',
      submittedDate: '2025-03-25T14:30:00Z',
      feedback: 'Great work! The styling tips were very helpful.',
      revisionCount: 0
    },
    createdAt: '2025-02-28T10:20:00Z',
    updatedAt: '2025-03-31T17:15:00Z'
  },
  {
    id: 'campaign-10',
    brandId: 'brand-321',
    brandName: 'FoodieDelight',
    campaignName: 'Kitchen Gadget Review',
    campaignType: 'paid',
    paymentAmount: 12000,
    productName: 'Smart Air Fryer Pro',
    productLink: 'https://example.com/air-fryer',
    productDescription: 'Advanced air fryer with smart features, multiple cooking modes, and app connectivity',
    videoType: 'product_review',
    videoInputs: 'Cook different recipes, demonstrate smart features, show app connectivity, compare with traditional cooking',
    startDate: '2025-01-20',
    endDate: '2025-02-20',
    state: 'Illinois',
    location: 'Chicago',
    status: 'completed',
    creators: [
      { id: 'creator-123', name: 'Demo Creator', status: 'completed' }
    ],
    createdAt: '2025-01-15T09:20:00Z',
    updatedAt: '2025-02-20T15:45:00Z'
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
        videoUrl: campaign?.videoSubmission?.videoUrl || '',
        submittedDate: campaign?.videoSubmission?.submittedDate || new Date().toISOString(),
        feedback,
        revisionCount: (campaign?.videoSubmission?.revisionCount || 0) + 1
      }
    };
    return get().updateCampaignData(campaignId, updatedData);
  },
  
  approveVideo: async (campaignId) => {
    return get().updateCampaignStatus(campaignId, 'completed');
  },

  deleteCampaign: async (campaignId) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const { campaigns } = get();
    const updatedCampaigns = campaigns.filter(c => c.id !== campaignId);
    set({ campaigns: updatedCampaigns, isLoading: false });
  }
}));
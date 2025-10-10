import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Eye, 
  Download, 
  RefreshCw,
  Calendar,
  IndianRupee,
  Users,
  BarChart3,
  TrendingUp,
  Building2,
  ArrowUpRight,
  ArrowDownRight,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { Campaign } from '../../../stores/campaign';

interface CampaignManager {
  id: string;
  name: string;
  email: string;
  role: string;
  assignedCampaigns: number;
  successRate: number;
}

const CampaignManagement = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [filteredCampaigns, setFilteredCampaigns] = useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCampaignDetails, setShowCampaignDetails] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'completed' | 'rejected'>('all');
  const [filters, setFilters] = useState({
    dateRange: '30',
    campaignType: 'all',
    searchTerm: ''
  });
  const [campaignManagers, setCampaignManagers] = useState<CampaignManager[]>([]);
  
  // Mock data for campaign managers
  const mockCampaignManagers: CampaignManager[] = [
    {
      id: 'cm-1',
      name: 'John Smith',
      email: 'john@creopact.com',
      role: 'Senior Campaign Manager',
      assignedCampaigns: 24,
      successRate: 96.5
    },
    {
      id: 'cm-2',
      name: 'Sarah Wilson',
      email: 'sarah@creopact.com',
      role: 'Campaign Manager',
      assignedCampaigns: 18,
      successRate: 92.3
    },
    {
      id: 'cm-3',
      name: 'Mike Johnson',
      email: 'mike@creopact.com',
      role: 'Campaign Manager',
      assignedCampaigns: 15,
      successRate: 94.7
    },
    {
      id: 'cm-4',
      name: 'Lisa Brown',
      email: 'lisa@creopact.com',
      role: 'Junior Campaign Manager',
      assignedCampaigns: 12,
      successRate: 89.2
    }
  ];
  
  // Mock data for campaigns
  const mockCampaigns: Campaign[] = [
    {
      id: 'campaign-1',
      brandId: 'brand-1',
      brandName: 'TechCorp Solutions',
      campaignName: 'New Smartphone Launch',
      campaignType: 'paid',
      paymentAmount: 45000,
      productName: 'TechX Pro Smartphone',
      productLink: 'https://example.com/techx-pro',
      productDescription: 'The latest flagship smartphone with advanced AI features',
      videoType: 'product_review',
      videoInputs: 'Focus on camera quality, battery life, and AI capabilities',
      startDate: '2025-04-15',
      endDate: '2025-05-15',
      state: 'Maharashtra',
      location: 'Mumbai',
      status: 'active',
      creators: [
        { id: 'creator-1', name: 'Sarah Johnson', status: 'active' },
        { id: 'creator-2', name: 'Mike Chen', status: 'active' }
      ],
      createdAt: '2025-04-10T10:30:00Z',
      updatedAt: '2025-04-12T14:30:00Z'
    },
    {
      id: 'campaign-2',
      brandId: 'brand-2',
      brandName: 'Fashion Forward',
      campaignName: 'Summer Collection Launch',
      campaignType: 'paid',
      paymentAmount: 35000,
      productName: 'Summer Essentials Collection',
      productLink: 'https://example.com/summer',
      productDescription: 'Trendy summer clothing line with sustainable materials',
      videoType: 'open_box',
      videoInputs: 'Showcase the fabric quality and styling options',
      startDate: '2025-04-20',
      endDate: '2025-05-20',
      state: 'Delhi',
      location: 'New Delhi',
      status: 'pending_approval',
      creators: [],
      createdAt: '2025-04-15T09:15:00Z',
      updatedAt: '2025-04-15T09:15:00Z'
    },
    {
      id: 'campaign-3',
      brandId: 'brand-3',
      brandName: 'Green Energy Co.',
      campaignName: 'Eco-Friendly Power Bank',
      campaignType: 'barter',
      productName: 'Solar Power Bank 10000mAh',
      productLink: 'https://example.com/solar-powerbank',
      productDescription: 'Portable power bank with solar charging capabilities',
      videoType: 'product_review',
      videoInputs: 'Demonstrate solar charging and battery life',
      startDate: '2025-04-05',
      endDate: '2025-05-05',
      state: 'Karnataka',
      location: 'Bangalore',
      status: 'completed',
      creators: [
        { id: 'creator-3', name: 'Emma Davis', status: 'completed' }
      ],
      createdAt: '2025-03-30T11:45:00Z',
      updatedAt: '2025-05-06T16:30:00Z'
    },
    {
      id: 'campaign-4',
      brandId: 'brand-4',
      brandName: 'Food Delight',
      campaignName: 'Organic Snack Box',
      campaignType: 'paid',
      paymentAmount: 25000,
      productName: 'Premium Organic Snack Box',
      productDescription: 'Assortment of healthy organic snacks',
      videoType: 'open_box',
      videoInputs: 'Unboxing experience and taste testing',
      startDate: '2025-04-25',
      endDate: '2025-05-25',
      state: 'Tamil Nadu',
      location: 'Chennai',
      status: 'rejected',
      rejectionReason: 'Insufficient product information and unclear campaign objectives',
      createdAt: '2025-04-20T13:20:00Z',
      updatedAt: '2025-04-21T10:15:00Z'
    },
    {
      id: 'campaign-5',
      brandId: 'brand-5',
      brandName: 'Fitness First',
      campaignName: 'Home Workout Equipment',
      campaignType: 'paid',
      paymentAmount: 30000,
      productName: 'Adjustable Dumbbell Set',
      productLink: 'https://fitnessfirst.com/dumbbells',
      productDescription: 'Space-saving adjustable dumbbells for home workouts',
      videoType: 'transformation',
      videoInputs: 'Show before/after results and demonstrate exercises',
      startDate: '2025-04-10',
      endDate: '2025-05-10',
      state: 'Gujarat',
      location: 'Ahmedabad',
      status: 'active',
      creators: [
        { id: 'creator-4', name: 'Alex Rodriguez', status: 'active' }
      ],
      createdAt: '2025-04-05T08:45:00Z',
      updatedAt: '2025-04-11T09:30:00Z'
    }
    ,
    {
      id: 'campaign-6',
      brandId: 'brand-6',
      brandName: 'HomeTech Appliances',
      campaignName: 'Smart Vacuum Cleaner',
      campaignType: 'paid',
      paymentAmount: 28000,
      productName: 'RoboClean X2',
      productLink: 'https://example.com/roboclean-x2',
      productDescription: 'Robot vacuum with LiDAR navigation and app control',
      videoType: 'product_review',
      videoInputs: 'Show mapping, suction test, and mobile app controls',
      startDate: '2025-04-05',
      endDate: '2025-05-05',
      state: 'Karnataka',
      location: 'Bangalore',
      status: 'script_confirmation',
      creators: [
        { id: 'creator-6', name: 'Priya Kumar', status: 'script_confirmation' }
      ],
      createdAt: '2025-04-01T10:00:00Z',
      updatedAt: '2025-04-18T12:00:00Z'
    },
    {
      id: 'campaign-7',
      brandId: 'brand-7',
      brandName: 'UrbanWear',
      campaignName: 'Streetwear Drop',
      campaignType: 'barter',
      productName: 'Capsule Streetwear Kit',
      productDescription: 'Hoodie, joggers and cap bundle',
      videoType: 'transformation',
      videoInputs: 'Outfit transitions and styling tips',
      startDate: '2025-04-08',
      endDate: '2025-05-08',
      state: 'Telangana',
      location: 'Hyderabad',
      status: 'product_dispatched',
      creators: [
        { id: 'creator-7', name: 'StreetStyle Neo', status: 'product_dispatched' }
      ],
      createdAt: '2025-04-06T09:30:00Z',
      updatedAt: '2025-04-16T09:30:00Z'
    },
    {
      id: 'campaign-8',
      brandId: 'brand-8',
      brandName: 'NutriLife',
      campaignName: 'Protein Bar Review',
      campaignType: 'paid',
      paymentAmount: 18000,
      productName: 'NutriLife Energy Bars',
      productLink: 'https://example.com/nl-bars',
      productDescription: 'High-protein low-sugar snack bars',
      videoType: 'open_box',
      videoInputs: 'Taste test, macros and use-cases',
      startDate: '2025-04-01',
      endDate: '2025-04-25',
      state: 'Punjab',
      location: 'Ludhiana',
      status: 'product_received',
      creators: [
        { id: 'creator-8', name: 'FitWithArjun', status: 'product_received' }
      ],
      createdAt: '2025-03-29T08:00:00Z',
      updatedAt: '2025-04-12T08:00:00Z'
    },
    {
      id: 'campaign-9',
      brandId: 'brand-9',
      brandName: 'GameOn',
      campaignName: 'Pro Controller Launch',
      campaignType: 'paid',
      paymentAmount: 42000,
      productName: 'GO Elite Controller',
      productLink: 'https://example.com/go-elite',
      productDescription: 'Hall-effect sticks, back paddles, and trigger locks',
      videoType: 'product_review',
      videoInputs: 'Latency test and build quality demo',
      startDate: '2025-04-12',
      endDate: '2025-05-12',
      state: 'Maharashtra',
      location: 'Pune',
      status: 'shoot_started',
      creators: [
        { id: 'creator-9', name: 'GG Rahul', status: 'shoot_started' }
      ],
      createdAt: '2025-04-10T11:00:00Z',
      updatedAt: '2025-04-20T11:00:00Z'
    },
    {
      id: 'campaign-10',
      brandId: 'brand-10',
      brandName: 'ZenLiving',
      campaignName: 'Essential Oil Diffuser',
      campaignType: 'barter',
      productName: 'MistAura Diffuser',
      productDescription: 'Ultrasonic diffuser with ambient lights',
      videoType: 'open_box',
      videoInputs: 'Unboxing with ambience shots',
      startDate: '2025-04-02',
      endDate: '2025-05-02',
      state: 'Kerala',
      location: 'Kochi',
      status: 'video_uploaded',
      creators: [
        { id: 'creator-10', name: 'CalmByMaya', status: 'video_uploaded' }
      ],
      createdAt: '2025-03-31T07:45:00Z',
      updatedAt: '2025-04-22T07:45:00Z'
    },
    {
      id: 'campaign-11',
      brandId: 'brand-11',
      brandName: 'RidePro',
      campaignName: 'Helmet Safety Series',
      campaignType: 'paid',
      paymentAmount: 22000,
      productName: 'RP-500 Helmet',
      productLink: 'https://example.com/rp-500',
      productDescription: 'ISI certified helmet with pin-lock visor',
      videoType: 'product_review',
      videoInputs: 'Durability test and anti-fog demo',
      startDate: '2025-03-20',
      endDate: '2025-04-20',
      state: 'Rajasthan',
      location: 'Jaipur',
      status: 'feedback_given',
      creators: [
        { id: 'creator-11', name: 'MotoNikhil', status: 'feedback_given' }
      ],
      createdAt: '2025-03-18T06:10:00Z',
      updatedAt: '2025-04-18T06:10:00Z'
    },
    {
      id: 'campaign-12',
      brandId: 'brand-12',
      brandName: 'AquaPure',
      campaignName: 'Water Purifier Rollout',
      campaignType: 'paid',
      paymentAmount: 50000,
      productName: 'AquaPure Ultra RO',
      productLink: 'https://example.com/ap-ultra',
      productDescription: 'RO+UV purifier with mineralizer',
      videoType: 'product_review',
      videoInputs: 'Installation time-lapse and TDS tests',
      startDate: '2025-02-15',
      endDate: '2025-03-15',
      state: 'Haryana',
      location: 'Gurugram',
      status: 'completed',
      creators: [
        { id: 'creator-12', name: 'TechWithIshita', status: 'completed' }
      ],
      createdAt: '2025-02-10T05:30:00Z',
      updatedAt: '2025-03-15T17:45:00Z'
    },
    {
      id: 'campaign-13',
      brandId: 'brand-13',
      brandName: 'GourmetBox',
      campaignName: 'Chef’s Tasting Kit',
      campaignType: 'barter',
      productName: 'Gourmet Starter Kit',
      productDescription: 'Assorted sauces and spices for home chefs',
      videoType: 'open_box',
      videoInputs: 'Cook-along and plating shots',
      startDate: '2025-04-04',
      endDate: '2025-05-04',
      state: 'West Bengal',
      location: 'Kolkata',
      status: 'rejected',
      rejectionReason: 'Budget mismatch and audience fit concerns',
      createdAt: '2025-04-02T09:00:00Z',
      updatedAt: '2025-04-06T09:00:00Z'
    }
  ];
  
  useEffect(() => {
    // Simulate API call
    const loadData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCampaigns(mockCampaigns);
      setCampaignManagers(mockCampaignManagers);
      setIsLoading(false);
    };
    
    loadData();
  }, []);
  
  useEffect(() => {
    let filtered = campaigns.filter(campaign => {
      // Tab filter
      if (activeTab === 'active' && !['active', 'pending_approval', 'script_confirmation', 'product_dispatched', 'product_received', 'shoot_started', 'video_uploaded', 'feedback_given'].includes(campaign.status)) {
        return false;
      }
      if (activeTab === 'completed' && campaign.status !== 'completed') {
        return false;
      }
      if (activeTab === 'rejected' && campaign.status !== 'rejected') {
        return false;
      }
      
      // Search term filter
      if (filters.searchTerm && !campaign.campaignName.toLowerCase().includes(filters.searchTerm.toLowerCase()) && 
          !campaign.brandName.toLowerCase().includes(filters.searchTerm.toLowerCase())) {
        return false;
      }
      
      // Campaign type filter
      if (filters.campaignType !== 'all' && campaign.campaignType !== filters.campaignType) {
        return false;
      }
      
      // Date range filter
      if (filters.dateRange !== 'all') {
        const campaignDate = new Date(campaign.createdAt);
        const now = new Date();
        const daysAgo = parseInt(filters.dateRange);
        const cutoffDate = new Date(now.setDate(now.getDate() - daysAgo));
        
        if (campaignDate < cutoffDate) {
          return false;
        }
      }
      
      return true;
    });
    
    setFilteredCampaigns(filtered);
  }, [campaigns, activeTab, filters]);
  
  const handleViewCampaign = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setShowCampaignDetails(true);
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
      case 'script_confirmation':
      case 'product_dispatched':
      case 'product_received':
      case 'shoot_started':
      case 'video_uploaded':
      case 'feedback_given':
        return (
          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium flex items-center">
            <Clock size={12} className="mr-1" />
            {status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </span>
        );
      case 'completed':
        return (
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium flex items-center">
            <CheckCircle2 size={12} className="mr-1" />
            Completed
          </span>
        );
      case 'pending_approval':
        return (
          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium flex items-center">
            <Clock size={12} className="mr-1" />
            Pending Approval
          </span>
        );
      case 'rejected':
        return (
          <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium flex items-center">
            <XCircle size={12} className="mr-1" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full font-medium">
            {status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </span>
        );
    }
  };
  
  const getCampaignTypeLabel = (type: string) => {
    return type === 'paid' ? (
      <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
        Paid
      </span>
    ) : (
      <span className="px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full font-medium">
        Barter
      </span>
    );
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Campaign Management</h1>
          <p className="text-gray-600">Monitor and manage all campaigns across the platform</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => toast.success('Export functionality would be implemented here')}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
      </div>
      
      {/* Campaign Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Campaigns</p>
              <h3 className="text-2xl font-bold mt-1">1,142</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +8% from last month
              </p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <FileText size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Campaigns</p>
              <h3 className="text-2xl font-bold mt-1">127</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +12% from last month
              </p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <Clock size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <h3 className="text-2xl font-bold mt-1">94.2%</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +2.1% from last month
              </p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
              <CheckCircle2 size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <h3 className="text-2xl font-bold mt-1">₹18.2M</h3>
              <p className="text-xs text-red-600 mt-1 flex items-center">
                <ArrowDownRight size={12} className="mr-1" />
                -3% from target
              </p>
            </div>
            <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
              <IndianRupee size={24} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="flex space-x-1 rounded-lg bg-gray-100 p-1">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'all'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <FileText size={16} />
          <span>All Campaigns</span>
        </button>
        <button
          onClick={() => setActiveTab('active')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'active'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <Clock size={16} />
          <span>Active</span>
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'completed'
              ? 'bg-white shadow text-green-600'
              : 'hover:bg-white/50'
          }`}
        >
          <CheckCircle2 size={16} />
          <span>Completed</span>
        </button>
        <button
          onClick={() => setActiveTab('rejected')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'rejected'
              ? 'bg-white shadow text-red-600'
              : 'hover:bg-white/50'
          }`}
        >
          <XCircle size={16} />
          <span>Rejected</span>
        </button>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-500" />
          <span className="font-medium">Filters</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search campaigns..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filters.searchTerm}
              onChange={(e) => setFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Type</label>
            <select
              value={filters.campaignType}
              onChange={(e) => setFilters(prev => ({ ...prev, campaignType: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="paid">Paid</option>
              <option value="barter">Barter</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
            <select
              value={filters.dateRange}
              onChange={(e) => setFilters(prev => ({ ...prev, dateRange: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Time</option>
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="365">Last year</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Campaign Managers Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Campaign Manager Performance</h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left font-medium text-gray-700">Manager</th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Role</th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Assigned Campaigns</th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Success Rate</th>
                <th className="px-4 py-3 text-right font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {campaignManagers.map(manager => (
                <tr key={manager.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                        {manager.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium">{manager.name}</p>
                        <p className="text-xs text-gray-500">{manager.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">{manager.role}</td>
                  <td className="px-4 py-3">{manager.assignedCampaigns}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${manager.successRate >= 95 ? 'text-green-600' : manager.successRate >= 90 ? 'text-blue-600' : 'text-yellow-600'}`}>
                        {manager.successRate}%
                      </span>
                      {manager.successRate >= 95 ? (
                        <ArrowUpRight size={14} className="text-green-600" />
                      ) : manager.successRate >= 90 ? (
                        <TrendingUp size={14} className="text-blue-600" />
                      ) : (
                        <ArrowDownRight size={14} className="text-yellow-600" />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => toast.success(`View ${manager.name}'s campaigns`)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      View Campaigns
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Campaigns Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Campaign List</h3>
          <div className="text-sm text-gray-600">
            Showing {filteredCampaigns.length} of {campaigns.length} campaigns
          </div>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Campaign</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Brand</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Type</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Budget</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Creators</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Timeline</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Status</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCampaigns.map(campaign => (
                  <tr key={campaign.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{campaign.campaignName}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                          <Building2 size={12} />
                        </div>
                        <span>{campaign.brandName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {getCampaignTypeLabel(campaign.campaignType)}
                    </td>
                    <td className="px-4 py-3">
                      {campaign.campaignType === 'paid' ? (
                        <span>₹{campaign.paymentAmount?.toLocaleString()}</span>
                      ) : (
                        <span className="text-gray-500">Barter</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {campaign.creators?.length ? (
                        <div className="flex items-center gap-1">
                          <Users size={14} className="text-blue-500" />
                          <span>{campaign.creators.length}</span>
                        </div>
                      ) : (
                        <span className="text-gray-500">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500">Start: {formatDate(campaign.startDate)}</span>
                        <span className="text-xs text-gray-500">End: {formatDate(campaign.endDate)}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(campaign.status)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleViewCampaign(campaign)}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {!isLoading && filteredCampaigns.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No campaigns found</h3>
            <p className="text-gray-600">
              {filters.searchTerm || filters.campaignType !== 'all' || filters.dateRange !== 'all'
                ? 'Try adjusting your filters'
                : 'No campaigns have been created yet'}
            </p>
          </div>
        )}
      </div>
      
      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Showing {filteredCampaigns.length} of {campaigns.length} campaigns
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            Previous
          </button>
          <button className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors">
            1
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            2
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            3
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            Next
          </button>
        </div>
      </div>
      
      {/* Campaign Details Modal */}
      {showCampaignDetails && selectedCampaign && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Campaign Details</h2>
                <button
                  onClick={() => {
                    setShowCampaignDetails(false);
                    setSelectedCampaign(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold">{selectedCampaign.campaignName}</h2>
                    {getStatusBadge(selectedCampaign.status)}
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <Building2 size={16} />
                    <span>{selectedCampaign.brandName}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Campaign Type</span>
                      <span className="font-medium capitalize">{selectedCampaign.campaignType}</span>
                    </div>
                    
                    <div className="flex flex-col p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Budget</span>
                      <span className="font-medium">
                        {selectedCampaign.campaignType === 'paid' 
                          ? `₹${selectedCampaign.paymentAmount?.toLocaleString()}`
                          : 'Barter'}
                      </span>
                    </div>
                    
                    <div className="flex flex-col p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Location</span>
                      <span className="font-medium">{selectedCampaign.location}, {selectedCampaign.state}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col justify-center items-center md:items-end space-y-2">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-gray-500" />
                    <span className="text-sm">Created: {formatDate(selectedCampaign.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-gray-500" />
                    <span className="text-sm">Updated: {formatDate(selectedCampaign.updatedAt)}</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Product Information</h4>
                  <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                    <div>
                      <span className="text-sm text-gray-600">Product Name:</span>
                      <p className="font-medium">{selectedCampaign.productName}</p>
                    </div>
                    
                    {selectedCampaign.productLink && (
                      <div>
                        <span className="text-sm text-gray-600">Product Link:</span>
                        <p>
                          <a href={selectedCampaign.productLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            {selectedCampaign.productLink}
                          </a>
                        </p>
                      </div>
                    )}
                    
                    <div>
                      <span className="text-sm text-gray-600">Description:</span>
                      <p className="text-sm mt-1">{selectedCampaign.productDescription}</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Campaign Requirements</h4>
                  <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                    <div>
                      <span className="text-sm text-gray-600">Video Type:</span>
                      <p className="font-medium capitalize">{selectedCampaign.videoType.replace('_', ' ')}</p>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-600">Timeline:</span>
                      <p className="text-sm">
                        {formatDate(selectedCampaign.startDate)} - {formatDate(selectedCampaign.endDate)}
                      </p>
                    </div>
                    
                    {selectedCampaign.videoInputs && (
                      <div>
                        <span className="text-sm text-gray-600">Video Requirements:</span>
                        <p className="text-sm mt-1">{selectedCampaign.videoInputs}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Assigned Creators</h4>
                {selectedCampaign.creators && selectedCampaign.creators.length > 0 ? (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="px-4 py-2 text-left font-medium text-gray-700">Creator</th>
                            <th className="px-4 py-2 text-left font-medium text-gray-700">Status</th>
                            <th className="px-4 py-2 text-right font-medium text-gray-700">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {selectedCampaign.creators.map(creator => (
                            <tr key={creator.id} className="hover:bg-gray-100">
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2">
                                  <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                                    {creator.name.charAt(0)}
                                  </div>
                                  <span>{creator.name}</span>
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                {getStatusBadge(creator.status)}
                              </td>
                              <td className="px-4 py-3 text-right">
                                <button
                                  onClick={() => toast.success(`View ${creator.name}'s profile`)}
                                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                                >
                                  View Profile
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="bg-gray-50 p-6 rounded-lg text-center">
                    <Users className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">No creators assigned to this campaign yet</p>
                  </div>
                )}
              </div>
              
              {selectedCampaign.status === 'rejected' && selectedCampaign.rejectionReason && (
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle size={16} className="text-red-600" />
                    <span className="font-medium text-red-800">Rejection Reason</span>
                  </div>
                  <p className="text-sm text-red-700">
                    {selectedCampaign.rejectionReason}
                  </p>
                </div>
              )}
              
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 size={16} className="text-blue-600" />
                  <span className="font-medium text-blue-800">Campaign Analytics</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <p className="text-sm text-gray-600">Views</p>
                    <p className="text-xl font-bold">12.5K</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <p className="text-sm text-gray-600">Engagement</p>
                    <p className="text-xl font-bold">8.2%</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <p className="text-sm text-gray-600">ROI</p>
                    <p className="text-xl font-bold">3.4x</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowCampaignDetails(false);
                  setSelectedCampaign(null);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => toast.success('Edit functionality would be implemented here')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Edit Campaign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CampaignManagement;
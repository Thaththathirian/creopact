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
  Building2,
  Tag,
  MapPin,
  AlertTriangle,
  MessageSquare
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { Campaign } from '../../../stores/campaign';

const BrandPosts = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [filteredCampaigns, setFilteredCampaigns] = useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCampaignDetails, setShowCampaignDetails] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [filters, setFilters] = useState({
    campaignType: 'all',
    dateRange: '30',
    minBudget: '',
    maxBudget: '',
    searchTerm: ''
  });
  
  // Mock data for campaigns
  const mockCampaigns: Campaign[] = [
    {
      id: 'campaign-1',
      brandId: 'brand-1',
      brandName: 'TechCorp Solutions',
      campaignName: 'New Smartphone Launch',
      campaignType: 'paid',
      paymentAmount: 450000,
      productName: 'TechX Pro Smartphone',
      productLink: 'https://example.com/techx-pro',
      productDescription: 'The latest flagship smartphone with advanced AI features and 48-hour battery life. Perfect for tech enthusiasts and professionals who need reliable performance.',
      videoType: 'product_review',
      videoInputs: 'Focus on camera quality, battery life, and AI capabilities. Show comparison with other flagship phones. Highlight the unique selling points like the 48-hour battery life and AI photo enhancement.',
      startDate: '2025-05-15',
      endDate: '2025-06-15',
      state: 'Maharashtra',
      location: 'Mumbai',
      status: 'pending_approval',
      creators: [],
      createdAt: '2025-04-22T10:30:00Z',
      updatedAt: '2025-04-22T10:30:00Z'
    },
    {
      id: 'campaign-2',
      brandId: 'brand-2',
      brandName: 'Fashion Forward',
      campaignName: 'Summer Collection Launch',
      campaignType: 'paid',
      paymentAmount: 350000,
      productName: 'Summer Essentials Collection',
      productLink: 'https://example.com/summer',
      productDescription: 'Trendy summer clothing line with sustainable materials. Our collection features breathable fabrics perfect for hot weather while maintaining style and comfort.',
      videoType: 'open_box',
      videoInputs: 'Showcase the fabric quality and styling options. Create multiple outfit ideas with the pieces. Highlight the sustainable aspects of the materials used.',
      startDate: '2025-05-01',
      endDate: '2025-05-31',
      state: 'Delhi',
      location: 'New Delhi',
      status: 'pending_approval',
      creators: [],
      createdAt: '2025-04-20T09:15:00Z',
      updatedAt: '2025-04-20T09:15:00Z'
    },
    {
      id: 'campaign-3',
      brandId: 'brand-6',
      brandName: 'Travel Explorers',
      campaignName: 'Adventure Travel Package',
      campaignType: 'barter',
      productName: 'Himalayan Trekking Experience',
      productLink: 'https://travelexplorers.com/himalayan-trek',
      productDescription: 'A 7-day all-inclusive trekking package in the Himalayas with professional guides, accommodation, and meals. Experience breathtaking views and adventure of a lifetime.',
      videoType: 'transformation',
      videoInputs: 'Document the entire trekking experience from preparation to completion. Show the beautiful landscapes, accommodations, and activities included in the package.',
      startDate: '2025-06-01',
      endDate: '2025-06-30',
      state: 'Uttarakhand',
      location: 'Rishikesh',
      status: 'approved',
      creators: [
        { id: 'creator-7', name: 'Priya Sharma', status: 'active' }
      ],
      createdAt: '2025-04-18T11:45:00Z',
      updatedAt: '2025-04-19T14:30:00Z'
    },
    {
      id: 'campaign-4',
      brandId: 'brand-5',
      brandName: 'Fitness First',
      campaignName: 'Home Workout Equipment',
      campaignType: 'paid',
      paymentAmount: 280000,
      productName: 'Adjustable Dumbbell Set',
      productLink: 'https://fitnessfirst.com/dumbbells',
      productDescription: 'Space-saving adjustable dumbbells for home workouts. These innovative dumbbells replace 15 sets of weights and adjust from 5-52.5 lbs with the turn of a dial.',
      videoType: 'product_review',
      videoInputs: 'Demonstrate the ease of use, space-saving benefits, and variety of exercises possible. Include a short workout routine using the dumbbells.',
      startDate: '2025-05-10',
      endDate: '2025-06-10',
      state: 'Karnataka',
      location: 'Bangalore',
      status: 'approved',
      creators: [
        { id: 'creator-4', name: 'Alex Rodriguez', status: 'active' }
      ],
      createdAt: '2025-04-15T13:20:00Z',
      updatedAt: '2025-04-16T10:15:00Z'
    },
    {
      id: 'campaign-5',
      brandId: 'brand-8',
      brandName: 'Organic Essentials',
      campaignName: 'Organic Food Subscription',
      campaignType: 'paid',
      paymentAmount: 320000,
      productName: 'Monthly Organic Box Subscription',
      productLink: 'https://organicessen.com/subscription',
      productDescription: 'Monthly subscription box of fresh, seasonal organic produce and artisanal food products delivered directly to your door. Each box contains fruits, vegetables, and specialty items.',
      videoType: 'open_box',
      videoInputs: 'Unbox the monthly subscription on camera, showing all items included. Prepare a simple recipe using some of the ingredients to demonstrate quality and versatility.',
      startDate: '2025-05-05',
      endDate: '2025-06-05',
      state: 'Maharashtra',
      location: 'Mumbai',
      status: 'rejected',
      rejectionReason: 'Campaign guidelines violate platform policies regarding health claims. Please revise the product description and video requirements to remove unverified health benefit claims.',
      createdAt: '2025-04-10T09:30:00Z',
      updatedAt: '2025-04-11T14:45:00Z'
    },
    {
      id: 'campaign-6',
      brandId: 'brand-7',
      brandName: 'EduTech Innovations',
      campaignName: 'Online Learning Platform',
      campaignType: 'paid',
      paymentAmount: 400000,
      productName: 'EduTech Pro Learning Subscription',
      productLink: 'https://edutech.com/pro',
      productDescription: 'Comprehensive online learning platform with courses in technology, business, arts, and personal development. Features include interactive lessons, live sessions with experts, and certification.',
      videoType: 'product_review',
      videoInputs: 'Demonstrate the platform interface, course variety, and learning experience. Show how to navigate the platform and highlight key features that make it unique.',
      startDate: '2025-05-20',
      endDate: '2025-06-20',
      state: 'Telangana',
      location: 'Hyderabad',
      status: 'rejected',
      rejectionReason: 'Campaign budget does not align with the required deliverables. The number of platform features to be demonstrated requires more production time than is reasonable for the offered compensation.',
      createdAt: '2025-04-12T15:30:00Z',
      updatedAt: '2025-04-13T11:20:00Z'
    },
    {
      id: 'campaign-7',
      brandId: 'brand-3',
      brandName: 'Green Energy Co.',
      campaignName: 'Solar Power Bank',
      campaignType: 'paid',
      paymentAmount: 250000,
      productName: 'EcoCharge Solar Power Bank',
      productLink: 'https://greenenergy.com/ecocharge',
      productDescription: 'Eco-friendly solar power bank with 20,000mAh capacity and fast charging capabilities. Features include dual USB ports, wireless charging pad, and built-in LED light.',
      videoType: 'product_review',
      videoInputs: 'Demonstrate solar charging efficiency, battery life, and charging speed. Test in real-world scenarios like camping or travel. Highlight environmental benefits.',
      startDate: '2025-05-25',
      endDate: '2025-06-25',
      state: 'Gujarat',
      location: 'Ahmedabad',
      status: 'pending_approval',
      creators: [],
      createdAt: '2025-04-21T12:45:00Z',
      updatedAt: '2025-04-21T12:45:00Z'
    },
    {
      id: 'campaign-8',
      brandId: 'brand-1',
      brandName: 'TechCorp Solutions',
      campaignName: 'Smart Home Devices',
      campaignType: 'paid',
      paymentAmount: 380000,
      productName: 'TechCorp Smart Home Starter Kit',
      productLink: 'https://techcorp.com/smart-home',
      productDescription: 'Complete smart home starter kit including smart speaker, two smart bulbs, smart plug, and door sensor. Easy to set up and compatible with major voice assistants.',
      videoType: 'product_review',
      videoInputs: 'Show the unboxing, setup process, and daily usage scenarios. Demonstrate voice commands and app control. Highlight how the devices work together in an ecosystem.',
      startDate: '2025-06-01',
      endDate: '2025-07-01',
      state: 'Karnataka',
      location: 'Bangalore',
      status: 'approved',
      creators: [
        { id: 'creator-2', name: 'Mike Chen', status: 'active' }
      ],
      createdAt: '2025-04-19T10:15:00Z',
      updatedAt: '2025-04-20T09:30:00Z'
    }
  ];
  
  useEffect(() => {
    // Simulate API call
    const loadCampaigns = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCampaigns(mockCampaigns);
      setIsLoading(false);
    };
    
    loadCampaigns();
  }, []);
  
  useEffect(() => {
    let filtered = campaigns.filter(campaign => {
      // Tab filter
      if (activeTab === 'pending' && campaign.status !== 'pending_approval') {
        return false;
      }
      if (activeTab === 'approved' && campaign.status !== 'approved') {
        return false;
      }
      if (activeTab === 'rejected' && campaign.status !== 'rejected') {
        return false;
      }
      
      // Search term filter
      if (filters.searchTerm && !campaign.campaignName.toLowerCase().includes(filters.searchTerm.toLowerCase()) && 
          !campaign.brandName.toLowerCase().includes(filters.searchTerm.toLowerCase()) &&
          !campaign.productName.toLowerCase().includes(filters.searchTerm.toLowerCase())) {
        return false;
      }
      
      // Campaign type filter
      if (filters.campaignType !== 'all' && campaign.campaignType !== filters.campaignType) {
        return false;
      }
      
      // Budget range filters
      if (filters.minBudget && campaign.paymentAmount && campaign.paymentAmount < parseInt(filters.minBudget)) {
        return false;
      }
      if (filters.maxBudget && campaign.paymentAmount && campaign.paymentAmount > parseInt(filters.maxBudget)) {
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
  
  const handleApproveCampaign = async (campaignId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedCampaigns = campaigns.map(campaign => 
      campaign.id === campaignId 
        ? { ...campaign, status: 'approved', updatedAt: new Date().toISOString() }
        : campaign
    );
    
    setCampaigns(updatedCampaigns);
    
    if (selectedCampaign && selectedCampaign.id === campaignId) {
      setSelectedCampaign({ ...selectedCampaign, status: 'approved', updatedAt: new Date().toISOString() });
    }
    
    setIsLoading(false);
    toast.success('Campaign approved successfully');
  };
  
  const handleRejectCampaign = async () => {
    if (!selectedCampaign || !rejectionReason.trim()) {
      toast.error('Please provide a rejection reason');
      return;
    }
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedCampaigns = campaigns.map(campaign => 
      campaign.id === selectedCampaign.id 
        ? { 
            ...campaign, 
            status: 'rejected', 
            rejectionReason: rejectionReason,
            updatedAt: new Date().toISOString() 
          }
        : campaign
    );
    
    setCampaigns(updatedCampaigns);
    setShowRejectModal(false);
    setShowCampaignDetails(false);
    setSelectedCampaign(null);
    setRejectionReason('');
    setIsLoading(false);
    toast.success('Campaign rejected successfully');
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString()}`;
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return (
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium flex items-center">
            <CheckCircle2 size={12} className="mr-1" />
            Approved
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
          <h1 className="text-2xl font-bold text-gray-900">Brand Posts</h1>
          <p className="text-gray-600">Review and manage brand campaign posts</p>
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
      
      {/* Tabs */}
      <div className="flex space-x-1 rounded-lg bg-gray-100 p-1">
        <button
          onClick={() => setActiveTab('pending')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'pending'
              ? 'bg-white shadow text-yellow-600'
              : 'hover:bg-white/50'
          }`}
        >
          <Clock size={16} />
          <span>Pending Approval ({campaigns.filter(c => c.status === 'pending_approval').length})</span>
        </button>
        <button
          onClick={() => setActiveTab('approved')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'approved'
              ? 'bg-white shadow text-green-600'
              : 'hover:bg-white/50'
          }`}
        >
          <CheckCircle2 size={16} />
          <span>Approved ({campaigns.filter(c => c.status === 'approved').length})</span>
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
          <span>Rejected ({campaigns.filter(c => c.status === 'rejected').length})</span>
        </button>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-500" />
          <span className="font-medium">Filters</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="relative md:col-span-2">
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Min Budget (₹)</label>
            <input
              type="number"
              placeholder="e.g., 100000"
              value={filters.minBudget}
              onChange={(e) => setFilters(prev => ({ ...prev, minBudget: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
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
            </select>
          </div>
        </div>
      </div>
      
      {/* Campaigns List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : filteredCampaigns.length > 0 ? (
          filteredCampaigns.map(campaign => (
            <div key={campaign.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold">{campaign.campaignName}</h3>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(campaign.status)}
                      {getCampaignTypeLabel(campaign.campaignType)}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <Building2 size={16} />
                    <span>{campaign.brandName}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Tag size={16} className="text-gray-500" />
                      <span>{campaign.productName}</span>
                    </div>
                    
                    {campaign.campaignType === 'paid' && campaign.paymentAmount && (
                      <div className="flex items-center gap-2">
                        <IndianRupee size={16} className="text-gray-500" />
                        <span>{formatCurrency(campaign.paymentAmount)}</span>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-gray-500" />
                      <span>{formatDate(campaign.startDate)} - {formatDate(campaign.endDate)}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-gray-500" />
                      <span>{campaign.location}, {campaign.state}</span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-gray-700 line-clamp-2">{campaign.productDescription}</p>
                  </div>
                  
                  <div className="text-xs text-gray-500">
                    <span>Created: {formatDate(campaign.createdAt)}</span>
                    {campaign.updatedAt !== campaign.createdAt && (
                      <span className="ml-4">Updated: {formatDate(campaign.updatedAt)}</span>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col justify-center items-center md:items-end gap-4">
                  <button
                    onClick={() => handleViewCampaign(campaign)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    View Details
                  </button>
                  
                  {activeTab === 'pending' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApproveCampaign(campaign.id)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => {
                          setSelectedCampaign(campaign);
                          setShowRejectModal(true);
                        }}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
              
              {campaign.status === 'rejected' && campaign.rejectionReason && (
                <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-start gap-2">
                    <AlertTriangle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-sm font-medium text-red-800 mb-1">Rejection Reason</h4>
                      <p className="text-sm text-red-700">{campaign.rejectionReason}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-muted/30 rounded-lg">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">
              {activeTab === 'pending' ? 'No pending campaign posts' :
               activeTab === 'approved' ? 'No approved campaign posts' :
               'No rejected campaign posts'}
            </p>
          </div>
        )}
      </div>
      
      {/* Pagination */}
      {filteredCampaigns.length > 0 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {filteredCampaigns.length} of {
              activeTab === 'pending' ? campaigns.filter(c => c.status === 'pending_approval').length :
              activeTab === 'approved' ? campaigns.filter(c => c.status === 'approved').length :
              campaigns.filter(c => c.status === 'rejected').length
            } campaigns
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
      )}
      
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
                    <span className="mx-2">•</span>
                    {getCampaignTypeLabel(selectedCampaign.campaignType)}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Budget</span>
                      <span className="font-medium">
                        {selectedCampaign.campaignType === 'paid' 
                          ? formatCurrency(selectedCampaign.paymentAmount || 0)
                          : 'Barter (Product Exchange)'}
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
                    <span className="text-sm">Campaign Period: {formatDate(selectedCampaign.startDate)} - {formatDate(selectedCampaign.endDate)}</span>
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
              
              {activeTab === 'pending' && (
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare size={16} className="text-blue-600" />
                    <span className="font-medium text-blue-800">Verification Notes</span>
                  </div>
                  <p className="text-sm text-blue-700 mb-4">
                    Please review this campaign carefully. Check that all content guidelines are met and the compensation is fair for the requested deliverables.
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleApproveCampaign(selectedCampaign.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <CheckCircle2 size={16} className="mr-2 inline-block" />
                      Approve Campaign
                    </button>
                    <button
                      onClick={() => {
                        setShowCampaignDetails(false);
                        setShowRejectModal(true);
                      }}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <XCircle size={16} className="mr-2 inline-block" />
                      Reject Campaign
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => {
                  setShowCampaignDetails(false);
                  setSelectedCampaign(null);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Reject Modal */}
      {showRejectModal && selectedCampaign && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Reject Campaign</h3>
            <p className="text-sm text-gray-600 mb-4">
              Please provide a reason for rejecting <strong>{selectedCampaign.campaignName}</strong>.
            </p>
            
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Enter rejection reason..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[100px]"
              rows={4}
            />
            
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  if (showCampaignDetails) {
                    setShowCampaignDetails(true);
                  }
                  setRejectionReason('');
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleRejectCampaign}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                disabled={!rejectionReason.trim()}
              >
                Reject Campaign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandPosts;
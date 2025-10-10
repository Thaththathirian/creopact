import { useState, useEffect } from 'react';
import { useCampaignStore } from '../../../stores/campaign';
import { useAdminStore } from '../../../stores/admin';
import { Campaign } from '../../../stores/campaign';
import { Building2, CheckCircle2, XCircle, Clock, Calendar, IndianRupee, MapPin, AlertTriangle, Filter, Search } from 'lucide-react';
import { toast } from 'react-hot-toast';

const BrandPostVerification = () => {
  const { getCampaigns, updateCampaignStatus } = useCampaignStore();
  const { currentAdmin } = useAdminStore();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [activeTab, setActiveTab] = useState<'requested' | 'verified' | 'rejected'>('requested');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [dateFilters, setDateFilters] = useState({
    month: '',
    year: '',
  });
  const [showFilters, setShowFilters] = useState(false);
  
  useEffect(() => {
    const loadCampaigns = async () => {
      setIsLoading(true);
      try {
        const campaignsData = await getCampaigns();
        setCampaigns(campaignsData);
      } catch (error) {
        console.error('Failed to load campaigns:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadCampaigns();
  }, [getCampaigns]);
  
  // Enhanced sample data for Brand Post Verification
  const sampleBrandPosts = [
    // Requested Posts
    {
      id: 'bp-1',
      campaignName: 'Summer Skincare Launch',
      brandName: 'Eco Beauty',
      status: 'pending_approval',
      startDate: '2025-05-01',
      endDate: '2025-05-30',
      campaignType: 'paid',
      paymentAmount: 25000,
      productName: 'Hydrating Serum',
      productDescription: 'A lightweight hydrating serum with hyaluronic acid for daily skincare routine',
      videoType: 'product_review',
      videoInputs: 'Focus on before/after skin hydration and morning routine integration',
      location: 'Los Angeles',
      state: 'California',
      createdAt: '2025-04-20T10:30:00Z',
      updatedAt: '2025-04-20T10:30:00Z',
      priority: 'high'
    },
    {
      id: 'bp-2',
      campaignName: 'Tech Gadget Review',
      brandName: 'TechGear Pro',
      status: 'pending_approval',
      startDate: '2025-04-25',
      endDate: '2025-05-25',
      campaignType: 'paid',
      paymentAmount: 30000,
      productName: 'Smart Fitness Tracker',
      productDescription: 'Advanced fitness tracker with heart rate monitoring and GPS',
      videoType: 'product_review',
      videoInputs: 'Demonstrate fitness tracking features and show workout modes',
      location: 'San Francisco',
      state: 'California',
      createdAt: '2025-04-19T14:15:00Z',
      updatedAt: '2025-04-19T14:15:00Z',
      priority: 'high'
    },
    {
      id: 'bp-3',
      campaignName: 'Fashion Collection',
      brandName: 'StyleHub',
      status: 'pending_approval',
      startDate: '2025-06-01',
      endDate: '2025-06-30',
      campaignType: 'barter',
      productName: 'Summer Dresses',
      productDescription: 'Lightweight summer dresses perfect for casual occasions',
      videoType: 'transformation',
      videoInputs: 'Show different styling options and day-to-night transitions',
      location: 'New York',
      state: 'New York',
      createdAt: '2025-04-18T09:45:00Z',
      updatedAt: '2025-04-18T09:45:00Z',
      priority: 'medium'
    },
    {
      id: 'bp-4',
      campaignName: 'Home Decor Collection',
      brandName: 'Modern Living',
      status: 'draft',
      startDate: '2025-07-01',
      endDate: '2025-07-31',
      campaignType: 'paid',
      paymentAmount: 18000,
      productName: 'Minimalist Wall Art',
      productDescription: 'Modern minimalist wall art collection with abstract designs',
      videoType: 'transformation',
      videoInputs: 'Show room makeover with before and after shots',
      location: 'Austin',
      state: 'Texas',
      createdAt: '2025-04-17T16:20:00Z',
      updatedAt: '2025-04-17T16:20:00Z',
      priority: 'low'
    },
    // Verified Posts
    {
      id: 'bp-5',
      campaignName: 'Beauty Essentials Launch',
      brandName: 'BeautyGlow',
      status: 'approved',
      startDate: '2025-03-01',
      endDate: '2025-03-31',
      campaignType: 'paid',
      paymentAmount: 22000,
      productName: 'Complete Skincare Set',
      productDescription: 'Complete 5-step skincare routine with cleanser, toner, serum, moisturizer, and sunscreen',
      videoType: 'product_review',
      videoInputs: 'Demonstrate morning and evening routines with before/after results',
      location: 'Miami',
      state: 'Florida',
      createdAt: '2025-02-15T11:30:00Z',
      updatedAt: '2025-02-20T14:45:00Z',
      verifiedBy: 'Sarah Wilson',
      verifiedAt: '2025-02-20T14:45:00Z',
      priority: 'high'
    },
    {
      id: 'bp-6',
      campaignName: 'Kitchen Gadget Review',
      brandName: 'FoodieDelight',
      status: 'approved',
      startDate: '2025-02-01',
      endDate: '2025-02-28',
      campaignType: 'paid',
      paymentAmount: 15000,
      productName: 'Smart Air Fryer',
      productDescription: 'Advanced air fryer with smart features and app connectivity',
      videoType: 'product_review',
      videoInputs: 'Cook different recipes and demonstrate smart features',
      location: 'Chicago',
      state: 'Illinois',
      createdAt: '2025-01-20T08:15:00Z',
      updatedAt: '2025-01-25T10:30:00Z',
      verifiedBy: 'Mike Johnson',
      verifiedAt: '2025-01-25T10:30:00Z',
      priority: 'medium'
    },
    {
      id: 'bp-7',
      campaignName: 'Fitness Equipment Launch',
      brandName: 'FitPro',
      status: 'approved',
      startDate: '2025-01-15',
      endDate: '2025-02-15',
      campaignType: 'barter',
      productName: 'Smart Yoga Mat',
      productDescription: 'AI-powered yoga mat with built-in sensors and guided workouts',
      videoType: 'product_review',
      videoInputs: 'Demonstrate smart features and show workout sessions',
      location: 'Denver',
      state: 'Colorado',
      createdAt: '2025-01-10T13:45:00Z',
      updatedAt: '2025-01-12T09:20:00Z',
      verifiedBy: 'Lisa Brown',
      verifiedAt: '2025-01-12T09:20:00Z',
      priority: 'low'
    },
    // Rejected Posts
    {
      id: 'bp-8',
      campaignName: 'Controversial Product Launch',
      brandName: 'Questionable Brand',
      status: 'rejected',
      startDate: '2025-04-01',
      endDate: '2025-04-30',
      campaignType: 'paid',
      paymentAmount: 20000,
      productName: 'Unproven Supplement',
      productDescription: 'Health supplement with unverified claims',
      videoType: 'product_review',
      videoInputs: 'Make unsubstantiated health claims',
      location: 'Las Vegas',
      state: 'Nevada',
      createdAt: '2025-03-25T15:30:00Z',
      updatedAt: '2025-03-28T11:15:00Z',
      rejectedBy: 'John Smith',
      rejectedAt: '2025-03-28T11:15:00Z',
      rejectionReason: 'Product contains unverified health claims that violate platform policies. Need proper FDA approval documentation.',
      priority: 'high'
    },
    {
      id: 'bp-9',
      campaignName: 'Low Quality Fashion',
      brandName: 'Budget Fashion Co',
      status: 'rejected',
      startDate: '2025-03-15',
      endDate: '2025-04-15',
      campaignType: 'barter',
      productName: 'Basic T-Shirts',
      productDescription: 'Low-quality cotton t-shirts with poor stitching',
      videoType: 'transformation',
      videoInputs: 'Show styling but hide quality issues',
      location: 'Phoenix',
      state: 'Arizona',
      createdAt: '2025-03-10T12:20:00Z',
      updatedAt: '2025-03-12T16:45:00Z',
      rejectedBy: 'Sarah Wilson',
      rejectedAt: '2025-03-12T16:45:00Z',
      rejectionReason: 'Product quality does not meet our standards. Images show poor stitching and material quality issues.',
      priority: 'medium'
    },
    {
      id: 'bp-10',
      campaignName: 'Inappropriate Content Campaign',
      brandName: 'Risky Brand',
      status: 'rejected',
      startDate: '2025-02-20',
      endDate: '2025-03-20',
      campaignType: 'paid',
      paymentAmount: 12000,
      productName: 'Adult Products',
      productDescription: 'Adult-oriented products not suitable for general audience',
      videoType: 'product_review',
      videoInputs: 'Create inappropriate content',
      location: 'Portland',
      state: 'Oregon',
      createdAt: '2025-02-15T10:00:00Z',
      updatedAt: '2025-02-17T14:30:00Z',
      rejectedBy: 'Mike Johnson',
      rejectedAt: '2025-02-17T14:30:00Z',
      rejectionReason: 'Content violates community guidelines. Product category not suitable for our platform audience.',
      priority: 'high'
    }
  ];

  // Combine real campaigns with sample data
  const allCampaigns = [...campaigns, ...sampleBrandPosts];

  const filteredCampaigns = allCampaigns.filter(campaign => {
    if (activeTab === 'requested') return ['draft', 'pending_approval'].includes(campaign.status);
    if (activeTab === 'verified') return ['approved', 'active'].includes(campaign.status);
    if (activeTab === 'rejected') return campaign.status === 'rejected';
    return false;
  }).filter(campaign => {
    // Apply date filters if they are set
    if (dateFilters.month || dateFilters.year) {
      const campaignDate = new Date(campaign.createdAt);
      
      if (dateFilters.month && dateFilters.year) {
        // Filter by both month and year
        return campaignDate.getMonth() + 1 === parseInt(dateFilters.month) && 
               campaignDate.getFullYear() === parseInt(dateFilters.year);
      } else if (dateFilters.month) {
        // Filter by month only
        return campaignDate.getMonth() + 1 === parseInt(dateFilters.month);
      } else if (dateFilters.year) {
        // Filter by year only
        return campaignDate.getFullYear() === parseInt(dateFilters.year);
      }
    }
    
    return true; // Show all if no filters applied
  });
  
  // Sort by priority (high priority first, then by campaign date)
  const sortedCampaigns = filteredCampaigns.sort((a, b) => {
    // First sort by priority (high > medium > low)
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    const aPriority = priorityOrder[a.priority as keyof typeof priorityOrder] || 0;
    const bPriority = priorityOrder[b.priority as keyof typeof priorityOrder] || 0;
    
    if (aPriority !== bPriority) {
      return bPriority - aPriority; // High priority first
    }
    
    // If same priority, sort by campaign start date (earliest first)
    return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
  });
  
  const handleVerify = async (campaignId: string) => {
    try {
      await updateCampaignStatus(campaignId, 'approved');
      setCampaigns(prev => prev.map(campaign => 
        campaign.id === campaignId 
          ? { ...campaign, status: 'approved', updatedAt: new Date().toISOString() }
          : campaign
      ));
      toast.success('Campaign verified successfully!');
    } catch (error) {
      toast.error('Failed to verify campaign');
    }
  };
  
  const handleReject = async () => {
    if (!selectedCampaign || !rejectionReason.trim()) {
      toast.error('Please provide a rejection reason');
      return;
    }
    
    try {
      await updateCampaignStatus(selectedCampaign.id, 'rejected');
      setCampaigns(prev => prev.map(campaign => 
        campaign.id === selectedCampaign.id 
          ? { 
              ...campaign, 
              status: 'rejected', 
              rejectionReason: rejectionReason,
              rejectedBy: currentAdmin?.name,
              rejectedAt: new Date().toISOString(),
              updatedAt: new Date().toISOString() 
            }
          : campaign
      ));
      toast.success('Campaign rejected successfully!');
      setShowRejectModal(false);
      setSelectedCampaign(null);
      setRejectionReason('');
    } catch (error) {
      toast.error('Failed to reject campaign');
    }
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  const getDaysUntilStart = (startDate: string) => {
    const start = new Date(startDate);
    const now = new Date();
    const diffTime = start.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };
  
  const resetFilters = () => {
    setDateFilters({
      month: '',
      year: '',
    });
  };
  
  // Generate month options
  const months = [
    { value: '1', label: 'January' },
    { value: '2', label: 'February' },
    { value: '3', label: 'March' },
    { value: '4', label: 'April' },
    { value: '5', label: 'May' },
    { value: '6', label: 'June' },
    { value: '7', label: 'July' },
    { value: '8', label: 'August' },
    { value: '9', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' },
  ];
  
  // Generate year options (current year and 5 years back)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 6 }, (_, i) => currentYear - i);
  
  const getPriorityColor = (startDate: string) => {
    const days = getDaysUntilStart(startDate);
    if (days <= 3) return 'border-l-red-500';
    if (days <= 7) return 'border-l-yellow-500';
    return 'border-l-green-500';
  };
  
  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold">Brand Post Verification</h2>
        <p className="text-muted-foreground">Review and verify brand campaign posts</p>
      </div>
      
      {/* Filter Button */}
      <div className="flex justify-end">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="btn btn-outline flex items-center gap-2"
        >
          <Filter size={16} />
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>
      
      {/* Date Filters */}
      {showFilters && (
        <div className="card p-4 bg-muted/20">
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={18} className="text-primary" />
            <h3 className="font-medium">Date Filters</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Month</label>
              <select
                value={dateFilters.month}
                onChange={(e) => setDateFilters(prev => ({ ...prev, month: e.target.value }))}
                className="input"
              >
                <option value="">All Months</option>
                {months.map(month => (
                  <option key={month.value} value={month.value}>{month.label}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Year</label>
              <select
                value={dateFilters.year}
                onChange={(e) => setDateFilters(prev => ({ ...prev, year: e.target.value }))}
                className="input"
              >
                <option value="">All Years</option>
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-end">
              <button
                onClick={resetFilters}
                className="btn btn-outline w-full"
              >
                Reset Filters
              </button>
            </div>
          </div>
          
          {(dateFilters.month || dateFilters.year) && (
            <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Search size={16} className="text-primary" />
                  <span className="text-sm font-medium">Active Filters:</span>
                </div>
                <div className="text-sm">
                  {dateFilters.month && (
                    <span className="mr-2">
                      Month: <span className="font-medium">{months.find(m => m.value === dateFilters.month)?.label}</span>
                    </span>
                  )}
                  {dateFilters.year && (
                    <span>
                      Year: <span className="font-medium">{dateFilters.year}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* Tab Navigation */}
      <div className="flex space-x-1 rounded-lg bg-muted p-1">
        <button
          onClick={() => setActiveTab('requested')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'requested'
              ? 'bg-white shadow text-warning'
              : 'hover:bg-white/50'
          }`}
        >
          <Clock size={16} />
          <span>Requested ({allCampaigns.filter(c => ['draft', 'pending_approval'].includes(c.status)).length})</span>
        </button>
        <button
          onClick={() => setActiveTab('verified')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'verified'
              ? 'bg-white shadow text-success'
              : 'hover:bg-white/50'
          }`}
        >
          <CheckCircle2 size={16} />
          <span>Verified ({allCampaigns.filter(c => ['approved', 'active'].includes(c.status)).length})</span>
        </button>
        <button
          onClick={() => setActiveTab('rejected')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'rejected'
              ? 'bg-white shadow text-destructive'
              : 'hover:bg-white/50'
          }`}
        >
          <XCircle size={16} />
          <span>Rejected ({allCampaigns.filter(c => c.status === 'rejected').length})</span>
        </button>
      </div>
      
      {/* Campaigns List */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="text-muted-foreground mt-4">Loading campaigns...</p>
        </div>
      ) : sortedCampaigns.length > 0 ? (
        <div className="grid gap-4">
          {sortedCampaigns.map(campaign => (
            <div key={campaign.id} className={`card hover:shadow-md transition-shadow border-l-4 ${
              activeTab === 'requested' ? getPriorityColor(campaign.startDate) : 'border-l-gray-300'
            }`}>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Building2 size={20} className="text-primary" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{campaign.campaignName}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        ['approved', 'active'].includes(campaign.status) ? 'bg-green-100 text-green-800' :
                        ['draft', 'pending_approval'].includes(campaign.status) ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {campaign.status === 'pending_approval' ? 'Pending' : 
                         campaign.status === 'approved' ? 'Verified' : campaign.status}
                      </span>
                      
                      {activeTab === 'requested' && (
                        <>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            campaign.priority === 'high' ? 'bg-red-100 text-red-800' :
                            campaign.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {campaign.priority?.toUpperCase() || 'MEDIUM'} PRIORITY
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            getDaysUntilStart(campaign.startDate) <= 3 ? 'bg-red-100 text-red-800' :
                            getDaysUntilStart(campaign.startDate) <= 7 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {getDaysUntilStart(campaign.startDate) <= 0 ? 'Overdue' : 
                             `${getDaysUntilStart(campaign.startDate)} days to start`}
                          </span>
                        </>
                      )}
                    </div>
                    
                    <p className="text-muted-foreground mb-3">{campaign.brandName}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm mb-3">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-muted-foreground" />
                        <span>Start: {formatDate(campaign.startDate)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-muted-foreground" />
                        <span>End: {formatDate(campaign.endDate)}</span>
                      </div>
                      {campaign.campaignType === 'paid' && campaign.paymentAmount && (
                        <div className="flex items-center gap-2">
                          <IndianRupee size={14} className="text-muted-foreground" />
                          <span>₹{campaign.paymentAmount.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-muted-foreground" />
                        <span>{campaign.location}, {campaign.state}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div>
                        <span className="text-muted-foreground text-sm">Product:</span>
                        <span className="ml-2 font-medium">{campaign.productName}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground text-sm">Type:</span>
                        <span className="ml-2 capitalize">{campaign.campaignType} • {campaign.videoType.replace('_', ' ')}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground text-sm">Description:</span>
                        <p className="text-sm mt-1">{campaign.productDescription}</p>
                      </div>
                      {campaign.videoInputs && (
                        <div>
                          <span className="text-muted-foreground text-sm">Video Requirements:</span>
                          <p className="text-sm mt-1">{campaign.videoInputs}</p>
                        </div>
                      )}
                      
                      {/* Show rejection reason for rejected campaigns */}
                      {activeTab === 'rejected' && campaign.rejectionReason && (
                        <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
                          <div className="flex items-start gap-2">
                            <AlertTriangle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                              <h4 className="text-sm font-medium text-red-800 mb-1">Rejection Reason</h4>
                              <p className="text-sm text-red-700">{campaign.rejectionReason}</p>
                              {campaign.rejectedBy && campaign.rejectedAt && (
                                <p className="text-xs text-red-600 mt-2">
                                  Rejected by {campaign.rejectedBy} on {formatDate(campaign.rejectedAt)}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-3 text-xs text-muted-foreground">
                      <span>Created: {formatDate(campaign.createdAt)}</span>
                      {campaign.updatedAt !== campaign.createdAt && (
                        <span className="ml-4">Updated: {formatDate(campaign.updatedAt)}</span>
                      )}
                    </div>
                  </div>
                </div>
                
                {activeTab === 'requested' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleVerify(campaign.id)}
                      className="btn btn-success text-xs"
                    >
                      <CheckCircle2 size={14} className="mr-1" />
                      Verify
                    </button>
                    <button
                      onClick={() => {
                        setSelectedCampaign(campaign);
                        setShowRejectModal(true);
                      }}
                      className="btn btn-outline text-destructive border-destructive text-xs hover:bg-destructive hover:text-white"
                    >
                      <XCircle size={14} className="mr-1" />
                      Reject
                    </button>
                  </div>
                )}
                
                {activeTab === 'verified' && (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-6 w-6 text-green-500" />
                    <div className="text-xs text-muted-foreground">
                      <p>Verified by: {campaign.verifiedBy || currentAdmin?.name}</p>
                      <p>{formatDate(campaign.verifiedAt || campaign.updatedAt)}</p>
                    </div>
                  </div>
                )}
                
                {activeTab === 'rejected' && (
                  <div className="flex items-center gap-2">
                    <XCircle className="h-6 w-6 text-red-500" />
                    <div className="text-xs text-muted-foreground">
                      <p>Rejected by: {campaign.rejectedBy || currentAdmin?.name}</p>
                      <p>{formatDate(campaign.rejectedAt || campaign.updatedAt)}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-muted/30 rounded-lg">
          <Building2 size={48} className="mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground">
            {activeTab === 'requested' ? 'No pending campaign verifications' :
             activeTab === 'verified' ? 'No verified campaigns found' :
             'No rejected campaigns found'}
          </p>
          {(dateFilters.month || dateFilters.year) && (
            <p className="text-sm text-muted-foreground mt-2">
              Try adjusting or clearing your date filters
            </p>
          )}
          <button
            onClick={resetFilters}
            className="btn btn-outline mt-4"
            disabled={!dateFilters.month && !dateFilters.year}
          >
            Clear Filters
          </button>
        </div>
      )}
      
      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Reject Campaign</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Please provide a reason for rejecting <strong>{selectedCampaign?.campaignName}</strong>.
            </p>
            
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Enter rejection reason..."
              className="input min-h-[100px] mb-4"
              rows={4}
            />
            
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setSelectedCampaign(null);
                  setRejectionReason('');
                }}
                className="btn btn-outline flex-1"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                className="btn btn-destructive flex-1"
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

export default BrandPostVerification;
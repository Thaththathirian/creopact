import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Eye, 
  Edit, 
  Trash2, 
  Download, 
  Plus,
  RefreshCw,
  Mail,
  Phone,
  Globe,
  FileText,
  MoreHorizontal,
  AlertTriangle,
  MapPin,
  Calendar,
  Users,
  BarChart3,
  DollarSign
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Brand {
  id: string;
  companyName: string;
  email: string;
  phone: string;
  gstNumber: string;
  website?: string;
  industry: string;
  contactPerson: {
    name: string;
    position: string;
    email: string;
    phone?: string;
  };
  logo?: string;
  description?: string;
  status: 'requested' | 'verified' | 'rejected';
  verifiedAt?: string;
  verifiedBy?: string;
  rejectionReason?: string;
  createdAt: string;
  lastActive?: string;
  campaigns: number;
  totalSpent: number;
  posts: number;
  location?: string;
  foundedYear?: number;
  employeeCount?: number;
  socialMedia?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
    linkedin?: string;
  };
  metrics?: {
    avgCampaignValue: number;
    successRate: number;
    creatorRetention: number;
    responseTime: number;
  };
}

const BrandSearch = () => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [filteredBrands, setFilteredBrands] = useState<Brand[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showBrandDetails, setShowBrandDetails] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [filters, setFilters] = useState({
    status: 'all',
    industry: 'all',
    minCampaigns: '',
    location: 'all',
    searchTerm: ''
  });
  
  const industries = ['all', 'Technology', 'Fashion & Beauty', 'Food & Beverage', 'Health & Fitness', 'Travel & Tourism', 'Education', 'Entertainment', 'Automotive', 'Finance', 'Real Estate'];
  const locations = ['all', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Surat'];
  
  // Mock data for demonstration
  const mockBrands: Brand[] = [
    {
      id: 'brand-1',
      companyName: 'TechCorp Solutions',
      email: 'contact@techcorp.com',
      phone: '+91 98765 43210',
      gstNumber: '22AAAAA0000A1Z5',
      website: 'https://techcorp.com',
      industry: 'Technology',
      logo: 'https://images.pexels.com/photos/2312369/pexels-photo-2312369.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Leading technology solutions provider specializing in AI-powered applications and smart devices. We create innovative products that transform how people interact with technology.',
      contactPerson: {
        name: 'John Smith',
        position: 'Marketing Director',
        email: 'john.smith@techcorp.com',
        phone: '+91 98765 43211'
      },
      status: 'verified',
      verifiedAt: '2025-03-15T10:30:00Z',
      verifiedBy: 'admin-1',
      createdAt: '2025-03-10T10:30:00Z',
      lastActive: '2025-04-22T14:30:00Z',
      campaigns: 12,
      totalSpent: 450000,
      posts: 24,
      location: 'Bangalore, India',
      foundedYear: 2015,
      employeeCount: 250,
      socialMedia: {
        instagram: 'techcorpsolutions',
        facebook: 'TechCorpSolutions',
        twitter: 'TechCorp',
        linkedin: 'techcorp-solutions'
      },
      metrics: {
        avgCampaignValue: 37500,
        successRate: 92,
        creatorRetention: 85,
        responseTime: 4.5
      }
    },
    {
      id: 'brand-2',
      companyName: 'Fashion Forward',
      email: 'hello@fashionforward.com',
      phone: '+91 98765 43212',
      gstNumber: '27BBBBB1111B2Z6',
      website: 'https://fashionforward.com',
      industry: 'Fashion & Beauty',
      logo: 'https://images.pexels.com/photos/5935738/pexels-photo-5935738.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Trendsetting fashion brand focused on sustainable and ethical clothing for the modern consumer. Our designs blend contemporary style with environmental consciousness.',
      contactPerson: {
        name: 'Sarah Johnson',
        position: 'Brand Manager',
        email: 'sarah@fashionforward.com'
      },
      status: 'verified',
      verifiedAt: '2025-03-18T14:20:00Z',
      verifiedBy: 'admin-2',
      createdAt: '2025-03-12T09:15:00Z',
      lastActive: '2025-04-21T11:45:00Z',
      campaigns: 8,
      totalSpent: 320000,
      posts: 16,
      location: 'Mumbai, India',
      foundedYear: 2018,
      employeeCount: 120,
      socialMedia: {
        instagram: 'fashionforward',
        facebook: 'FashionForwardOfficial',
        twitter: 'FashionFwd',
        linkedin: 'fashion-forward'
      },
      metrics: {
        avgCampaignValue: 40000,
        successRate: 88,
        creatorRetention: 78,
        responseTime: 6.2
      }
    },
    {
      id: 'brand-3',
      companyName: 'Green Energy Co.',
      email: 'info@greenenergy.com',
      phone: '+91 98765 43213',
      gstNumber: '29CCCCC2222C3Z7',
      website: 'https://greenenergy.com',
      industry: 'Technology',
      logo: 'https://images.pexels.com/photos/3747132/pexels-photo-3747132.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Innovative clean energy solutions provider focused on renewable energy technologies and sustainable practices. We\'re committed to creating a greener future through technology.',
      contactPerson: {
        name: 'Mike Wilson',
        position: 'CMO',
        email: 'mike@greenenergy.com'
      },
      status: 'requested',
      createdAt: '2025-04-18T16:45:00Z',
      campaigns: 0,
      totalSpent: 0,
      posts: 0,
      location: 'Delhi, India',
      foundedYear: 2020,
      employeeCount: 85,
      socialMedia: {
        instagram: 'greenenergy',
        twitter: 'GreenEnergyCo',
        linkedin: 'green-energy-co'
      }
    },
    {
      id: 'brand-4',
      companyName: 'Food Delight',
      email: 'contact@fooddelight.com',
      phone: '+91 98765 43214',
      gstNumber: '24DDDDD3333D4Z8',
      industry: 'Food & Beverage',
      description: 'Premium food brand offering organic and gourmet products for food enthusiasts. Our mission is to bring high-quality, ethically sourced ingredients to every kitchen.',
      contactPerson: {
        name: 'Lisa Chen',
        position: 'Marketing Manager',
        email: 'lisa@fooddelight.com'
      },
      status: 'rejected',
      rejectionReason: 'Incomplete documentation and unverifiable business details',
      createdAt: '2025-04-15T12:30:00Z',
      campaigns: 0,
      totalSpent: 0,
      posts: 0,
      location: 'Chennai, India',
      foundedYear: 2021,
      employeeCount: 45
    },
    {
      id: 'brand-5',
      companyName: 'Fitness First',
      email: 'info@fitnessfirst.com',
      phone: '+91 98765 43215',
      gstNumber: '21EEEEE4444E5Z9',
      website: 'https://fitnessfirst.com',
      industry: 'Health & Fitness',
      logo: 'https://images.pexels.com/photos/4397840/pexels-photo-4397840.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Leading fitness brand dedicated to helping people achieve their health goals through innovative equipment, supplements, and training programs.',
      contactPerson: {
        name: 'David Brown',
        position: 'Digital Marketing Lead',
        email: 'david@fitnessfirst.com'
      },
      status: 'requested',
      createdAt: '2025-04-20T09:15:00Z',
      campaigns: 0,
      totalSpent: 0,
      posts: 0,
      location: 'Pune, India',
      foundedYear: 2019,
      employeeCount: 75,
      socialMedia: {
        instagram: 'fitnessfirst',
        facebook: 'FitnessFirstOfficial',
        twitter: 'FitnessFirst'
      }
    },
    {
      id: 'brand-6',
      companyName: 'Travel Explorers',
      email: 'hello@travelexplorers.com',
      phone: '+91 98765 43216',
      gstNumber: '23FFFFF5555F6Z0',
      website: 'https://travelexplorers.com',
      industry: 'Travel & Tourism',
      logo: 'https://images.pexels.com/photos/1051075/pexels-photo-1051075.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Adventure travel company specializing in unique experiences and off-the-beaten-path destinations. We create unforgettable journeys for the modern explorer.',
      contactPerson: {
        name: 'Priya Sharma',
        position: 'Marketing Head',
        email: 'priya@travelexplorers.com'
      },
      status: 'verified',
      verifiedAt: '2025-04-10T11:30:00Z',
      verifiedBy: 'admin-3',
      createdAt: '2025-04-05T10:15:00Z',
      lastActive: '2025-04-22T09:30:00Z',
      campaigns: 5,
      totalSpent: 180000,
      posts: 10,
      location: 'Jaipur, India',
      foundedYear: 2017,
      employeeCount: 60,
      socialMedia: {
        instagram: 'travelexplorers',
        facebook: 'TravelExplorersOfficial',
        twitter: 'TravelExplorers',
        linkedin: 'travel-explorers'
      },
      metrics: {
        avgCampaignValue: 36000,
        successRate: 90,
        creatorRetention: 82,
        responseTime: 5.1
      }
    },
    {
      id: 'brand-7',
      companyName: 'EduTech Innovations',
      email: 'contact@edutech.com',
      phone: '+91 98765 43217',
      gstNumber: '25GGGGG6666G7Z1',
      website: 'https://edutech.com',
      industry: 'Education',
      logo: 'https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Educational technology company revolutionizing learning through AI-powered platforms and interactive content. We make education accessible, engaging, and effective.',
      contactPerson: {
        name: 'Rahul Mehta',
        position: 'CEO',
        email: 'rahul@edutech.com',
        phone: '+91 98765 43218'
      },
      status: 'verified',
      verifiedAt: '2025-03-25T13:45:00Z',
      verifiedBy: 'admin-2',
      createdAt: '2025-03-20T09:30:00Z',
      lastActive: '2025-04-21T16:20:00Z',
      campaigns: 7,
      totalSpent: 280000,
      posts: 14,
      location: 'Bangalore, India',
      foundedYear: 2016,
      employeeCount: 180,
      socialMedia: {
        instagram: 'edutech',
        facebook: 'EduTechInnovations',
        twitter: 'EduTechInno',
        linkedin: 'edutech-innovations'
      },
      metrics: {
        avgCampaignValue: 40000,
        successRate: 94,
        creatorRetention: 88,
        responseTime: 3.8
      }
    },
    {
      id: 'brand-8',
      companyName: 'Organic Essentials',
      email: 'hello@organicessen.com',
      phone: '+91 98765 43219',
      gstNumber: '26HHHHH7777H8Z2',
      website: 'https://organicessen.com',
      industry: 'Food & Beverage',
      logo: 'https://images.pexels.com/photos/5946081/pexels-photo-5946081.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Organic food brand committed to providing 100% natural, chemical-free products. We believe in sustainable farming and transparent supply chains.',
      contactPerson: {
        name: 'Ananya Patel',
        position: 'Marketing Director',
        email: 'ananya@organicessen.com'
      },
      status: 'verified',
      verifiedAt: '2025-04-05T10:15:00Z',
      verifiedBy: 'admin-1',
      createdAt: '2025-03-30T14:20:00Z',
      lastActive: '2025-04-22T11:15:00Z',
      campaigns: 6,
      totalSpent: 220000,
      posts: 12,
      location: 'Mumbai, India',
      foundedYear: 2019,
      employeeCount: 65,
      socialMedia: {
        instagram: 'organicessen',
        facebook: 'OrganicEssentials',
        twitter: 'OrganicEssen'
      },
      metrics: {
        avgCampaignValue: 36667,
        successRate: 91,
        creatorRetention: 80,
        responseTime: 5.5
      }
    }
  ];
  
  useEffect(() => {
    // Simulate API call
    const loadBrands = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setBrands(mockBrands);
      setFilteredBrands(mockBrands);
      setIsLoading(false);
    };
    
    loadBrands();
  }, []);
  
  useEffect(() => {
    let filtered = brands.filter(brand => {
      // Search term filter
      if (filters.searchTerm && !brand.companyName.toLowerCase().includes(filters.searchTerm.toLowerCase()) && 
          !brand.email.toLowerCase().includes(filters.searchTerm.toLowerCase()) &&
          !brand.contactPerson.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) &&
          !brand.description?.toLowerCase().includes(filters.searchTerm.toLowerCase())) {
        return false;
      }
      
      // Status filter
      if (filters.status !== 'all' && brand.status !== filters.status) return false;
      
      // Industry filter
      if (filters.industry !== 'all' && brand.industry !== filters.industry) return false;
      
      // Min campaigns filter
      if (filters.minCampaigns && brand.campaigns < parseInt(filters.minCampaigns)) return false;
      
      // Location filter
      if (filters.location !== 'all' && !brand.location?.includes(filters.location)) return false;
      
      return true;
    });
    
    setFilteredBrands(filtered);
  }, [brands, filters]);
  
  const handleBrandSelect = (brandId: string) => {
    setSelectedBrands(prev => 
      prev.includes(brandId) 
        ? prev.filter(id => id !== brandId)
        : [...prev, brandId]
    );
  };
  
  const handleSelectAll = () => {
    if (selectedBrands.length === filteredBrands.length) {
      setSelectedBrands([]);
    } else {
      setSelectedBrands(filteredBrands.map(b => b.id));
    }
  };
  
  const handleBulkVerify = async () => {
    if (selectedBrands.length === 0) {
      toast.error('Please select at least one brand');
      return;
    }
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedBrands = brands.map(brand => 
      selectedBrands.includes(brand.id) && brand.status === 'requested'
        ? { 
            ...brand, 
            status: 'verified' as const, 
            verifiedAt: new Date().toISOString(),
            verifiedBy: 'super-admin'
          }
        : brand
    );
    
    setBrands(updatedBrands);
    setIsLoading(false);
    setSelectedBrands([]);
    toast.success(`${selectedBrands.length} brands verified successfully`);
  };
  
  const handleBulkReject = async () => {
    if (selectedBrands.length === 0) {
      toast.error('Please select at least one brand');
      return;
    }
    
    setShowRejectModal(true);
  };
  
  const confirmBulkReject = async () => {
    if (!rejectionReason.trim()) {
      toast.error('Please provide a rejection reason');
      return;
    }
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedBrands = brands.map(brand => 
      selectedBrands.includes(brand.id) && brand.status === 'requested'
        ? { 
            ...brand, 
            status: 'rejected' as const, 
            rejectionReason: rejectionReason
          }
        : brand
    );
    
    setBrands(updatedBrands);
    setIsLoading(false);
    setSelectedBrands([]);
    setShowRejectModal(false);
    setRejectionReason('');
    toast.success(`${selectedBrands.length} brands rejected successfully`);
  };
  
  const handleViewBrand = (brand: Brand) => {
    setSelectedBrand(brand);
    setShowBrandDetails(true);
  };
  
  const handleDeleteBrand = async (brandId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setBrands(prev => prev.filter(b => b.id !== brandId));
    setIsLoading(false);
    toast.success('Brand deleted successfully');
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
      case 'verified':
        return (
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium flex items-center">
            <CheckCircle2 size={12} className="mr-1" />
            Verified
          </span>
        );
      case 'requested':
        return (
          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium flex items-center">
            <Clock size={12} className="mr-1" />
            Pending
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
        return null;
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Brand Search</h1>
          <p className="text-gray-600">Search and manage all brands on the platform</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => toast.success('Export functionality would be implemented here')}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="h-4 w-4" />
            Export
          </button>
          <button
            onClick={() => toast.success('Add brand functionality would be implemented here')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Brand
          </button>
        </div>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-500" />
          <span className="font-medium">Filters</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search by name, email, contact person, or description..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filters.searchTerm}
              onChange={(e) => setFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="requested">Pending</option>
              <option value="verified">Verified</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
            <select
              value={filters.industry}
              onChange={(e) => setFilters(prev => ({ ...prev, industry: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {industries.map(industry => (
                <option key={industry} value={industry}>
                  {industry === 'all' ? 'All Industries' : industry}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <select
              value={filters.location}
              onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {locations.map(location => (
                <option key={location} value={location}>
                  {location === 'all' ? 'All Locations' : location}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      
      {/* Bulk Actions */}
      {selectedBrands.length > 0 && (
        <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-blue-500" />
              <span className="font-medium">{selectedBrands.length} brands selected</span>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={handleBulkVerify}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Verify Selected
              </button>
              <button
                onClick={handleBulkReject}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Reject Selected
              </button>
              <button
                onClick={() => setSelectedBrands([])}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Clear Selection
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Brands Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full flex justify-center items-center py-20">
            <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : filteredBrands.length > 0 ? (
          filteredBrands.map(brand => (
            <div key={brand.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 overflow-hidden">
              {/* Card Header */}
              <div className="relative">
                <div className="absolute top-3 left-3 z-10">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand.id)}
                    onChange={() => handleBrandSelect(brand.id)}
                    className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded shadow-sm"
                  />
                </div>
                
                <div className="h-32 bg-gradient-to-r from-blue-500/10 to-purple-500/10 flex items-center justify-center">
                  {brand.logo ? (
                    <img 
                      src={brand.logo} 
                      alt={brand.companyName} 
                      className="h-20 w-20 object-cover rounded-lg border-2 border-white shadow-md"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-md">
                      {brand.companyName.charAt(0)}
                    </div>
                  )}
                </div>
                
                <div className="absolute -bottom-5 right-3">
                  {getStatusBadge(brand.status)}
                </div>
              </div>
              
              {/* Card Content */}
              <div className="p-5 pt-8">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{brand.companyName}</h3>
                  <p className="text-sm text-gray-600 mt-1">{brand.industry}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-gradient-to-br from-blue-500/5 to-blue-500/10 rounded-lg p-3 text-center border border-blue-500/10">
                    <p className="text-xl font-bold text-blue-600">{brand.campaigns}</p>
                    <p className="text-xs text-gray-700">Campaigns</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/5 to-purple-500/10 rounded-lg p-3 text-center border border-purple-500/10">
                    <p className="text-xl font-bold text-purple-600">₹{(brand.totalSpent/1000).toFixed(0)}K</p>
                    <p className="text-xs text-gray-700">Total Spent</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="h-4 w-4 mr-2" />
                    {brand.email}
                  </div>
                  {brand.website && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Globe className="h-4 w-4 mr-2" />
                      <a href={brand.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        {brand.website.replace('https://', '')}
                      </a>
                    </div>
                  )}
                  {brand.location && (
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      {brand.location}
                    </div>
                  )}
                </div>
                
                <div className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {brand.description}
                </div>
                
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="text-xs text-gray-500">
                    Joined: {formatDate(brand.createdAt)}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleViewBrand(brand)}
                      className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                      title="View Details"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => toast.success(`Edit ${brand.companyName}`)}
                      className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteBrand(brand.id)}
                      className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12 bg-muted/30 rounded-lg">
            <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No brands found matching your criteria</p>
            <button
              onClick={() => setFilters({
                status: 'all',
                industry: 'all',
                minCampaigns: '',
                location: 'all',
                searchTerm: ''
              })}
              className="btn btn-outline mt-4"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
      
      {/* Pagination */}
      {filteredBrands.length > 0 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {filteredBrands.length} of {brands.length} brands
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
      
      {/* Brand Details Modal */}
      {showBrandDetails && selectedBrand && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Brand Profile</h2>
                <button
                  onClick={() => {
                    setShowBrandDetails(false);
                    setSelectedBrand(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  {selectedBrand.logo ? (
                    <img 
                      src={selectedBrand.logo} 
                      alt={selectedBrand.companyName} 
                      className="h-32 w-32 object-cover rounded-lg border-4 border-white shadow-lg"
                    />
                  ) : (
                    <div className="h-32 w-32 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold border-4 border-white shadow-lg">
                      {selectedBrand.companyName.charAt(0)}
                    </div>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold">{selectedBrand.companyName}</h2>
                    {getStatusBadge(selectedBrand.status)}
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <Globe size={16} />
                    <span>{selectedBrand.website || 'No website provided'}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Campaigns</span>
                      <span className="text-xl font-bold">{selectedBrand.campaigns}</span>
                    </div>
                    
                    <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Total Spent</span>
                      <span className="text-xl font-bold">₹{selectedBrand.totalSpent.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Posts</span>
                      <span className="text-xl font-bold">{selectedBrand.posts}</span>
                    </div>
                    
                    <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Industry</span>
                      <span className="text-base font-medium">{selectedBrand.industry}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Company Description</h4>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                  {selectedBrand.description || "No description provided."}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Contact Information</h4>
                  <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Mail size={16} className="text-gray-500" />
                      <span>{selectedBrand.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={16} className="text-gray-500" />
                      <span>{selectedBrand.phone}</span>
                    </div>
                    {selectedBrand.location && (
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-gray-500" />
                        <span>{selectedBrand.location}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <FileText size={16} className="text-gray-500" />
                      <span>GST: {selectedBrand.gstNumber}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Contact Person</h4>
                  <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Name:</span>
                      <span className="font-medium">{selectedBrand.contactPerson.name}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Position:</span>
                      <span>{selectedBrand.contactPerson.position}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Email:</span>
                      <span>{selectedBrand.contactPerson.email}</span>
                    </div>
                    {selectedBrand.contactPerson.phone && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Phone:</span>
                        <span>{selectedBrand.contactPerson.phone}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Company Details</h4>
                  <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                    {selectedBrand.foundedYear && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Founded:</span>
                        <span>{selectedBrand.foundedYear}</span>
                      </div>
                    )}
                    {selectedBrand.employeeCount && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Employees:</span>
                        <span>{selectedBrand.employeeCount}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Joined Platform:</span>
                      <span>{formatDate(selectedBrand.createdAt)}</span>
                    </div>
                    {selectedBrand.lastActive && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Last Active:</span>
                        <span>{formatDate(selectedBrand.lastActive)}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Social Media</h4>
                  <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Instagram size={16} className="text-pink-500" />
                        <span>Instagram</span>
                      </div>
                      {selectedBrand.socialMedia?.instagram ? (
                        <a 
                          href={`https://instagram.com/${selectedBrand.socialMedia.instagram}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          @{selectedBrand.socialMedia.instagram}
                        </a>
                      ) : (
                        <span className="text-gray-500">Not provided</span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Globe size={16} className="text-blue-500" />
                        <span>Facebook</span>
                      </div>
                      {selectedBrand.socialMedia?.facebook ? (
                        <a 
                          href={`https://facebook.com/${selectedBrand.socialMedia.facebook}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {selectedBrand.socialMedia.facebook}
                        </a>
                      ) : (
                        <span className="text-gray-500">Not provided</span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Globe size={16} className="text-blue-400" />
                        <span>Twitter</span>
                      </div>
                      {selectedBrand.socialMedia?.twitter ? (
                        <a 
                          href={`https://twitter.com/${selectedBrand.socialMedia.twitter}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          @{selectedBrand.socialMedia.twitter}
                        </a>
                      ) : (
                        <span className="text-gray-500">Not provided</span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Globe size={16} className="text-blue-700" />
                        <span>LinkedIn</span>
                      </div>
                      {selectedBrand.socialMedia?.linkedin ? (
                        <a 
                          href={`https://linkedin.com/company/${selectedBrand.socialMedia.linkedin}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {selectedBrand.socialMedia.linkedin}
                        </a>
                      ) : (
                        <span className="text-gray-500">Not provided</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Campaign Performance</h4>
                  {selectedBrand.metrics ? (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <DollarSign size={16} className="text-blue-600" />
                            <span className="font-medium">Avg. Campaign Value</span>
                          </div>
                          <p className="text-xl font-bold text-blue-600">₹{selectedBrand.metrics.avgCampaignValue.toLocaleString()}</p>
                        </div>
                        
                        <div className="p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <CheckCircle2 size={16} className="text-green-600" />
                            <span className="font-medium">Success Rate</span>
                          </div>
                          <p className="text-xl font-bold text-green-600">{selectedBrand.metrics.successRate}%</p>
                        </div>
                        
                        <div className="p-3 bg-purple-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Users size={16} className="text-purple-600" />
                            <span className="font-medium">Creator Retention</span>
                          </div>
                          <p className="text-xl font-bold text-purple-600">{selectedBrand.metrics.creatorRetention}%</p>
                        </div>
                        
                        <div className="p-3 bg-orange-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Clock size={16} className="text-orange-600" />
                            <span className="font-medium">Response Time</span>
                          </div>
                          <p className="text-xl font-bold text-orange-600">{selectedBrand.metrics.responseTime} hrs</p>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => toast.success('View campaigns functionality would be implemented here')}
                        className="text-blue-600 hover:underline text-sm font-medium mt-4 block"
                      >
                        View Campaign Details →
                      </button>
                    </div>
                  ) : (
                    <div className="bg-gray-50 p-4 rounded-lg text-center">
                      <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">No campaign data available</p>
                    </div>
                  )}
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Account Status</h4>
                  {selectedBrand.status === 'verified' ? (
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 size={16} className="text-green-600" />
                        <span className="font-medium text-green-800">Verified Account</span>
                      </div>
                      <p className="text-sm text-green-700">
                        Verified on {formatDate(selectedBrand.verifiedAt || '')} by {selectedBrand.verifiedBy}
                      </p>
                      <p className="text-sm text-green-700 mt-2">
                        Last active: {selectedBrand.lastActive ? formatDate(selectedBrand.lastActive) : 'N/A'}
                      </p>
                    </div>
                  ) : selectedBrand.status === 'requested' ? (
                    <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock size={16} className="text-yellow-600" />
                        <span className="font-medium text-yellow-800">Pending Verification</span>
                      </div>
                      <p className="text-sm text-yellow-700">
                        Applied on {formatDate(selectedBrand.createdAt)}
                      </p>
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => {
                            // Verify brand
                            const updatedBrands = brands.map(b => 
                              b.id === selectedBrand.id 
                                ? { ...b, status: 'verified', verifiedAt: new Date().toISOString(), verifiedBy: 'super-admin' }
                                : b
                            );
                            setBrands(updatedBrands);
                            setSelectedBrand({ ...selectedBrand, status: 'verified', verifiedAt: new Date().toISOString(), verifiedBy: 'super-admin' });
                            toast.success('Brand verified successfully');
                          }}
                          className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors"
                        >
                          Verify
                        </button>
                        <button
                          onClick={() => {
                            setShowRejectModal(true);
                            setShowBrandDetails(false);
                          }}
                          className="px-3 py-1 bg-red-600 text-white text-sm rounded-md hover:bg-red-700 transition-colors"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-center gap-2 mb-2">
                        <XCircle size={16} className="text-red-600" />
                        <span className="font-medium text-red-800">Rejected</span>
                      </div>
                      <p className="text-sm text-red-700">
                        Reason: {selectedBrand.rejectionReason}
                      </p>
                      <button
                        onClick={() => {
                          // Revert to pending
                          const updatedBrands = brands.map(b => 
                            b.id === selectedBrand.id 
                              ? { ...b, status: 'requested', rejectionReason: undefined }
                              : b
                          );
                          setBrands(updatedBrands);
                          setSelectedBrand({ ...selectedBrand, status: 'requested', rejectionReason: undefined });
                          toast.success('Brand status reverted to pending');
                        }}
                        className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors mt-3"
                      >
                        Revert to Pending
                      </button>
                    </div>
                  )}
                  
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 mt-3">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle size={16} className="text-orange-500" />
                      <span className="font-medium">Admin Actions</span>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => toast.success('Edit functionality would be implemented here')}
                        className="px-3 py-1 border border-gray-300 text-gray-700 text-sm rounded-md hover:bg-gray-50 transition-colors"
                      >
                        Edit Profile
                      </button>
                      <button
                        onClick={() => {
                          setShowBrandDetails(false);
                          handleDeleteBrand(selectedBrand.id);
                        }}
                        className="px-3 py-1 border border-red-300 text-red-700 text-sm rounded-md hover:bg-red-50 transition-colors"
                      >
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => {
                  setShowBrandDetails(false);
                  setSelectedBrand(null);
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
      {showRejectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Reject Brand{selectedBrands.length > 1 ? 's' : ''}</h3>
            <p className="text-sm text-gray-600 mb-4">
              Please provide a reason for rejecting {selectedBrands.length > 1 ? 'these brands' : 'this brand'}.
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
                  if (selectedBrand) {
                    setShowBrandDetails(true);
                  }
                  setRejectionReason('');
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmBulkReject}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                disabled={!rejectionReason.trim()}
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandSearch;
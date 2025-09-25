import React, { useState, useEffect } from 'react';
import { 
  Users, 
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
  Instagram,
  Mail,
  Phone,
  Star,
  MoreHorizontal,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Creator {
  id: string;
  name: string;
  email: string;
  phone: string;
  bio?: string;
  instagramHandle: string;
  followers: number;
  engagement: number;
  categories: string[];
  status: 'requested' | 'verified' | 'rejected';
  verifiedAt?: string;
  verifiedBy?: string;
  rejectionReason?: string;
  createdAt: string;
  lastActive?: string;
  completedCampaigns: number;
  totalEarnings: number;
  location?: string;
  profileImage?: string;
}

const UserManagement = () => {
  const [creators, setCreators] = useState<Creator[]>([]);
  const [filteredCreators, setFilteredCreators] = useState<Creator[]>([]);
  const [selectedCreators, setSelectedCreators] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreatorDetails, setShowCreatorDetails] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [filters, setFilters] = useState({
    status: 'all',
    category: 'all',
    minFollowers: '',
    maxFollowers: '',
    searchTerm: ''
  });
  
  const categories = ['all', 'Beauty', 'Fashion', 'Technology', 'Lifestyle', 'Travel', 'Food', 'Fitness', 'Gaming'];
  
  // Mock data for demonstration
  const mockCreators: Creator[] = [
    {
      id: 'creator-1',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      phone: '9876541111',
      bio: 'Beauty and lifestyle content creator passionate about clean beauty and sustainable living.',
      instagramHandle: '@sarahjohnson',
      followers: 125000,
      engagement: 4.2,
      categories: ['Beauty', 'Lifestyle'],
      status: 'verified',
      verifiedAt: '2025-03-15T10:30:00Z',
      verifiedBy: 'admin-1',
      createdAt: '2025-03-10T10:30:00Z',
      lastActive: '2025-04-22T14:30:00Z',
      completedCampaigns: 12,
      totalEarnings: 45000,
      location: 'Mumbai, India',
      profileImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
      id: 'creator-2',
      name: 'Mike Chen',
      email: 'mike@example.com',
      phone: '9876541112',
      bio: 'Tech reviewer and gadget enthusiast. Honest reviews and tutorials.',
      instagramHandle: '@mikechen',
      followers: 89000,
      engagement: 3.8,
      categories: ['Technology', 'Gaming'],
      status: 'verified',
      verifiedAt: '2025-03-18T14:20:00Z',
      verifiedBy: 'admin-2',
      createdAt: '2025-03-12T09:15:00Z',
      lastActive: '2025-04-21T11:45:00Z',
      completedCampaigns: 8,
      totalEarnings: 32000,
      location: 'Bangalore, India',
      profileImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
      id: 'creator-3',
      name: 'Emma Davis',
      email: 'emma@example.com',
      phone: '9876541113',
      bio: 'Fashion blogger and stylist helping you build a sustainable and stylish wardrobe.',
      instagramHandle: '@emmadavis',
      followers: 234000,
      engagement: 5.1,
      categories: ['Fashion', 'Travel'],
      status: 'requested',
      createdAt: '2025-04-18T16:45:00Z',
      completedCampaigns: 0,
      totalEarnings: 0,
      location: 'Delhi, India',
      profileImage: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
      id: 'creator-4',
      name: 'Alex Rodriguez',
      email: 'alex@example.com',
      phone: '9876541114',
      bio: 'Certified personal trainer helping people achieve their fitness goals.',
      instagramHandle: '@alexrodriguez',
      followers: 67000,
      engagement: 2.1,
      categories: ['Fitness', 'Food'],
      status: 'rejected',
      rejectionReason: 'Low engagement rate and inactive profile',
      createdAt: '2025-04-15T12:30:00Z',
      completedCampaigns: 0,
      totalEarnings: 0,
      location: 'Chennai, India',
      profileImage: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
      id: 'creator-5',
      name: 'Jessica Kim',
      email: 'jessica@example.com',
      phone: '9876541115',
      bio: 'Fashion and beauty influencer sharing daily style tips and makeup tutorials.',
      instagramHandle: '@jessicakim',
      followers: 156000,
      engagement: 4.8,
      categories: ['Beauty', 'Fashion'],
      status: 'requested',
      createdAt: '2025-04-20T09:15:00Z',
      completedCampaigns: 0,
      totalEarnings: 0,
      location: 'Hyderabad, India',
      profileImage: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    }
  ];
  
  useEffect(() => {
    // Simulate API call
    const loadCreators = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCreators(mockCreators);
      setFilteredCreators(mockCreators);
      setIsLoading(false);
    };
    
    loadCreators();
  }, []);
  
  useEffect(() => {
    let filtered = creators.filter(creator => {
      // Search term filter
      if (filters.searchTerm && !creator.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) && 
          !creator.instagramHandle.toLowerCase().includes(filters.searchTerm.toLowerCase()) &&
          !creator.email.toLowerCase().includes(filters.searchTerm.toLowerCase())) {
        return false;
      }
      
      // Status filter
      if (filters.status !== 'all' && creator.status !== filters.status) return false;
      
      // Category filter
      if (filters.category !== 'all' && !creator.categories.includes(filters.category)) return false;
      
      // Follower range filters
      if (filters.minFollowers && creator.followers < parseInt(filters.minFollowers)) return false;
      if (filters.maxFollowers && creator.followers > parseInt(filters.maxFollowers)) return false;
      
      return true;
    });
    
    setFilteredCreators(filtered);
  }, [creators, filters]);
  
  const handleCreatorSelect = (creatorId: string) => {
    setSelectedCreators(prev => 
      prev.includes(creatorId) 
        ? prev.filter(id => id !== creatorId)
        : [...prev, creatorId]
    );
  };
  
  const handleSelectAll = () => {
    if (selectedCreators.length === filteredCreators.length) {
      setSelectedCreators([]);
    } else {
      setSelectedCreators(filteredCreators.map(c => c.id));
    }
  };
  
  const handleBulkVerify = async () => {
    if (selectedCreators.length === 0) {
      toast.error('Please select at least one creator');
      return;
    }
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedCreators = creators.map(creator => 
      selectedCreators.includes(creator.id) && creator.status === 'requested'
        ? { 
            ...creator, 
            status: 'verified' as const, 
            verifiedAt: new Date().toISOString(),
            verifiedBy: 'super-admin'
          }
        : creator
    );
    
    setCreators(updatedCreators);
    setIsLoading(false);
    setSelectedCreators([]);
    toast.success(`${selectedCreators.length} creators verified successfully`);
  };
  
  const handleBulkReject = async () => {
    if (selectedCreators.length === 0) {
      toast.error('Please select at least one creator');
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
    
    const updatedCreators = creators.map(creator => 
      selectedCreators.includes(creator.id) && creator.status === 'requested'
        ? { 
            ...creator, 
            status: 'rejected' as const, 
            rejectionReason: rejectionReason
          }
        : creator
    );
    
    setCreators(updatedCreators);
    setIsLoading(false);
    setSelectedCreators([]);
    setShowRejectModal(false);
    setRejectionReason('');
    toast.success(`${selectedCreators.length} creators rejected successfully`);
  };
  
  const handleViewCreator = (creator: Creator) => {
    setSelectedCreator(creator);
    setShowCreatorDetails(true);
  };
  
  const handleDeleteCreator = async (creatorId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setCreators(prev => prev.filter(c => c.id !== creatorId));
    setIsLoading(false);
    toast.success('Creator deleted successfully');
  };
  
  const formatFollowers = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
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
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600">Manage and monitor all creators on the platform</p>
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
            onClick={() => toast.success('Add creator functionality would be implemented here')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Creator
          </button>
        </div>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-500" />
          <span className="font-medium">Filters</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search creators..."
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={filters.category}
              onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Min Followers</label>
            <input
              type="number"
              placeholder="e.g., 1000"
              value={filters.minFollowers}
              onChange={(e) => setFilters(prev => ({ ...prev, minFollowers: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Max Followers</label>
            <input
              type="number"
              placeholder="e.g., 100000"
              value={filters.maxFollowers}
              onChange={(e) => setFilters(prev => ({ ...prev, maxFollowers: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>
      
      {/* Bulk Actions */}
      {selectedCreators.length > 0 && (
        <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-blue-500" />
              <span className="font-medium">{selectedCreators.length} creators selected</span>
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
                onClick={() => setSelectedCreators([])}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Clear Selection
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Creators Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedCreators.length === filteredCreators.length && filteredCreators.length > 0}
                        onChange={handleSelectAll}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Name</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Instagram</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Followers</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Engagement</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Categories</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Joined</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCreators.map(creator => (
                  <tr key={creator.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedCreators.includes(creator.id)}
                        onChange={() => handleCreatorSelect(creator.id)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                    </td>
                    <td className="px-4 py-3 font-medium">{creator.name}</td>
                    <td className="px-4 py-3 text-blue-600">{creator.instagramHandle}</td>
                    <td className="px-4 py-3">{formatFollowers(creator.followers)}</td>
                    <td className="px-4 py-3">{creator.engagement}%</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {creator.categories.map(category => (
                          <span key={category} className="px-2 py-0.5 bg-gray-100 text-gray-800 text-xs rounded-full">
                            {category}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(creator.status)}
                    </td>
                    <td className="px-4 py-3">{formatDate(creator.createdAt)}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleViewCreator(creator)}
                          className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                          title="View Details"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => toast.success(`Edit ${creator.name}`)}
                          className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteCreator(creator.id)}
                          className="p-1 text-gray-500 hover:text-red-600 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {!isLoading && filteredCreators.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No creators found</h3>
            <p className="text-gray-600">
              {filters.searchTerm || filters.status !== 'all' || filters.category !== 'all' || filters.minFollowers || filters.maxFollowers
                ? 'Try adjusting your filters'
                : 'No creators have been added yet'}
            </p>
          </div>
        )}
      </div>
      
      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Showing {filteredCreators.length} of {creators.length} creators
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
      
      {/* Creator Details Modal */}
      {showCreatorDetails && selectedCreator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Creator Details</h2>
                <button
                  onClick={() => {
                    setShowCreatorDetails(false);
                    setSelectedCreator(null);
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
                  {selectedCreator.profileImage ? (
                    <img 
                      src={selectedCreator.profileImage} 
                      alt={selectedCreator.name} 
                      className="h-24 w-24 rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                      {selectedCreator.name.charAt(0)}
                    </div>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold">{selectedCreator.name}</h2>
                    {getStatusBadge(selectedCreator.status)}
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <Instagram size={16} />
                    <span>{selectedCreator.instagramHandle}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Followers</span>
                      <span className="text-xl font-bold">{formatFollowers(selectedCreator.followers)}</span>
                    </div>
                    
                    <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Engagement</span>
                      <span className="text-xl font-bold">{selectedCreator.engagement}%</span>
                    </div>
                    
                    <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Joined</span>
                      <span className="text-sm font-medium">{formatDate(selectedCreator.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Contact Information</h4>
                  <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Mail size={16} className="text-gray-500" />
                      <span>{selectedCreator.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={16} className="text-gray-500" />
                      <span>{selectedCreator.phone}</span>
                    </div>
                    {selectedCreator.location && (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">📍</span>
                        <span>{selectedCreator.location}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Categories</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCreator.categories.map(category => (
                      <span key={category} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Bio</h4>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                  {selectedCreator.bio || "No bio provided."}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Performance Metrics</h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Star size={16} className="text-yellow-500" />
                        <span className="font-medium">Completed Campaigns</span>
                      </div>
                      <p className="text-2xl font-bold">{selectedCreator.completedCampaigns}</p>
                    </div>
                    
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Star size={16} className="text-green-500" />
                        <span className="font-medium">Total Earnings</span>
                      </div>
                      <p className="text-2xl font-bold">₹{selectedCreator.totalEarnings.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Account Status</h4>
                  {selectedCreator.status === 'verified' ? (
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 size={16} className="text-green-600" />
                        <span className="font-medium text-green-800">Verified Account</span>
                      </div>
                      <p className="text-sm text-green-700">
                        Verified on {formatDate(selectedCreator.verifiedAt || '')} by {selectedCreator.verifiedBy}
                      </p>
                      <p className="text-sm text-green-700 mt-2">
                        Last active: {selectedCreator.lastActive ? formatDate(selectedCreator.lastActive) : 'N/A'}
                      </p>
                    </div>
                  ) : selectedCreator.status === 'requested' ? (
                    <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock size={16} className="text-yellow-600" />
                        <span className="font-medium text-yellow-800">Pending Verification</span>
                      </div>
                      <p className="text-sm text-yellow-700">
                        Applied on {formatDate(selectedCreator.createdAt)}
                      </p>
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => {
                            // Verify creator
                            const updatedCreators = creators.map(c => 
                              c.id === selectedCreator.id 
                                ? { ...c, status: 'verified', verifiedAt: new Date().toISOString(), verifiedBy: 'super-admin' }
                                : c
                            );
                            setCreators(updatedCreators);
                            setSelectedCreator({ ...selectedCreator, status: 'verified', verifiedAt: new Date().toISOString(), verifiedBy: 'super-admin' });
                            toast.success('Creator verified successfully');
                          }}
                          className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors"
                        >
                          Verify
                        </button>
                        <button
                          onClick={() => {
                            setShowRejectModal(true);
                            setShowCreatorDetails(false);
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
                        Reason: {selectedCreator.rejectionReason}
                      </p>
                      <button
                        onClick={() => {
                          // Revert to pending
                          const updatedCreators = creators.map(c => 
                            c.id === selectedCreator.id 
                              ? { ...c, status: 'requested', rejectionReason: undefined }
                              : c
                          );
                          setCreators(updatedCreators);
                          setSelectedCreator({ ...selectedCreator, status: 'requested', rejectionReason: undefined });
                          toast.success('Creator status reverted to pending');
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
                          setShowCreatorDetails(false);
                          handleDeleteCreator(selectedCreator.id);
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
                  setShowCreatorDetails(false);
                  setSelectedCreator(null);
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
            <h3 className="text-lg font-semibold mb-4">Reject Creator{selectedCreators.length > 1 ? 's' : ''}</h3>
            <p className="text-sm text-gray-600 mb-4">
              Please provide a reason for rejecting {selectedCreators.length > 1 ? 'these creators' : 'this creator'}.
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
                  if (selectedCreator) {
                    setShowCreatorDetails(true);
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

export default UserManagement;
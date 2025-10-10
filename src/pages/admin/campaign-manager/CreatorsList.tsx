import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAdminStore } from '../../../stores/admin';
import { Creator, CreatorList } from '../../../types/admin';
import { Users, Filter, Plus, Share2, Eye, Edit3, Trash2, ExternalLink, Search, X, Instagram, Mail, Phone, Star, MapPin, Calendar, List } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { clsx } from 'clsx';

const CreatorsList = () => {
  const location = useLocation();
  const isSuperAdmin = location.pathname.startsWith('/admin/super-admin');
  const { getCreators, getCreatorLists, createCreatorList, updateCreatorList } = useAdminStore();
  const [creators, setCreators] = useState<Creator[]>([]);
  const [creatorLists, setCreatorLists] = useState<CreatorList[]>([]);
  const [filteredCreators, setFilteredCreators] = useState<Creator[]>([]);
  const [selectedCreators, setSelectedCreators] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateList, setShowCreateList] = useState(false);
  const [showCreatorDetails, setShowCreatorDetails] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);
  const [filters, setFilters] = useState({
    category: 'all',
    status: 'verified',
    minFollowers: '',
    maxFollowers: '',
    searchTerm: ''
  });
  const [newList, setNewList] = useState({
    name: '',
    description: '',
    isPublic: false
  });
  
  const categories = ['all', 'Beauty', 'Fashion', 'Technology', 'Lifestyle', 'Travel', 'Food', 'Fitness', 'Gaming'];
  
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [creatorsData, listsData] = await Promise.all([
          getCreators(),
          getCreatorLists()
        ]);
        setCreators(creatorsData);
        setCreatorLists(listsData);
        setFilteredCreators(creatorsData.filter(c => c.status === 'verified'));
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadData();
  }, [getCreators, getCreatorLists]);
  
  useEffect(() => {
    let filtered = creators.filter(creator => {
      // Search term filter
      if (filters.searchTerm && !creator.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) && 
          !creator.instagramHandle.toLowerCase().includes(filters.searchTerm.toLowerCase())) {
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
  
  const handleCreateList = async () => {
    if (!newList.name.trim()) {
      toast.error('Please enter a list name');
      return;
    }
    
    if (selectedCreators.length === 0) {
      toast.error('Please select at least one creator');
      return;
    }
    
    try {
      const listData = {
        ...newList,
        creatorIds: selectedCreators,
        categories: [...new Set(
          selectedCreators.flatMap(id => 
            creators.find(c => c.id === id)?.categories || []
          )
        )]
      };
      
      const createdList = await createCreatorList(listData);
      setCreatorLists(prev => [...prev, createdList]);
      setShowCreateList(false);
      setNewList({ name: '', description: '', isPublic: false });
      setSelectedCreators([]);
      toast.success('Creator list created successfully!');
    } catch (error) {
      toast.error('Failed to create list');
    }
  };
  
  const handleShareList = (list: CreatorList) => {
    navigator.clipboard.writeText(list.shareLink);
    toast.success('Share link copied to clipboard!');
  };
  
  const toggleListVisibility = async (listId: string, isPublic: boolean) => {
    try {
      await updateCreatorList(listId, { isPublic });
      setCreatorLists(prev => prev.map(list => 
        list.id === listId ? { ...list, isPublic } : list
      ));
      toast.success(`List is now ${isPublic ? 'public' : 'private'}`);
    } catch (error) {
      toast.error('Failed to update list visibility');
    }
  };
  
  const formatFollowers = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  const handleViewCreator = (creator: Creator) => {
    setSelectedCreator(creator);
    setShowCreatorDetails(true);
  };
  
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Creator Search</h2>
          <p className="text-muted-foreground">Manage and organize creators into shareable lists</p>
        </div>

        <div className="flex gap-2">
          {!isSuperAdmin && (
            <a
              href="/admin/campaign-manager/creator-lists"
              className="btn btn-outline flex items-center gap-2"
            >
              <List size={16} />
              Manage Lists
            </a>
          )}
          
          <button
            onClick={() => setShowCreateList(true)}
            className="btn btn-primary flex items-center gap-2"
          >
            <Plus size={16} />
            Create List
          </button>
        </div>
      </div>
      
      {/* Filters - Moved to top */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-muted-foreground" />
          <span className="font-medium">Filters</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input
              type="text"
              placeholder="Search creators..."
              className="input pl-10"
              value={filters.searchTerm}
              onChange={(e) => setFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              value={filters.category}
              onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
              className="input"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
              className="input"
            >
              <option value="all">All Status</option>
              <option value="verified">Verified</option>
              <option value="requested">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Min Followers</label>
            <input
              type="number"
              placeholder="e.g., 1000"
              value={filters.minFollowers}
              onChange={(e) => setFilters(prev => ({ ...prev, minFollowers: e.target.value }))}
              className="input"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Max Followers</label>
            <input
              type="number"
              placeholder="e.g., 100000"
              value={filters.maxFollowers}
              onChange={(e) => setFilters(prev => ({ ...prev, maxFollowers: e.target.value }))}
              className="input"
            />
          </div>
        </div>
      </div>
      
      {/* Selected Creators Summary */}
      {selectedCreators.length > 0 && (
        <div className="card border-l-4 border-primary">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Selected Creators: {selectedCreators.length}</h3>
              <p className="text-sm text-muted-foreground">
                Ready to create a new list with selected creators
              </p>
            </div>
            <button
              onClick={() => setShowCreateList(true)}
              className="btn btn-primary text-sm"
            >
              Create List
            </button>
          </div>
        </div>
      )}
      
      {/* Creators Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="text-center py-12 col-span-full">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
            <p className="text-muted-foreground mt-4">Loading creators...</p>
          </div>
        ) : filteredCreators.length > 0 ? (
          filteredCreators.map(creator => (
            <div 
              key={creator.id} 
              className="group bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer overflow-hidden"
              onClick={() => handleViewCreator(creator)}
            >
              {/* Card Header with Avatar and Selection */}
              <div className="relative">
                <div className="absolute top-3 right-3 z-10">
                  <input
                    type="checkbox"
                    checked={selectedCreators.includes(creator.id)}
                    onChange={(e) => {
                      e.stopPropagation();
                      handleCreatorSelect(creator.id);
                    }}
                    className="h-5 w-5 text-primary focus:ring-primary border-gray-300 rounded-full shadow-sm"
                  />
                </div>
                
                <div className="h-32 bg-gradient-to-r from-primary/10 to-secondary/10 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-2xl font-bold shadow-md transform group-hover:scale-110 transition-transform duration-300">
                    {creator.name.charAt(0)}
                  </div>
                </div>
                
                <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium shadow-sm ${
                    creator.status === 'verified' ? 'bg-green-100 text-green-800 border border-green-200' :
                    creator.status === 'requested' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
                    'bg-red-100 text-red-800 border border-red-200'
                  }`}>
                    {creator.status}
                  </span>
                </div>
              </div>
              
              {/* Card Content */}
              <div className="p-5 pt-8">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary transition-colors">{creator.name}</h3>
                  <p className="text-sm text-gray-600 flex items-center justify-center mt-1">
                    <Instagram size={14} className="mr-1 text-pink-500" />
                    {creator.instagramHandle}
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg p-3 text-center border border-primary/10 group-hover:border-primary/30 transition-colors">
                    <p className="text-xl font-bold text-primary group-hover:scale-110 transition-transform">{formatFollowers(creator.followers)}</p>
                    <p className="text-xs text-gray-700">Followers</p>
                  </div>
                  <div className="bg-gradient-to-br from-secondary/5 to-secondary/10 rounded-lg p-3 text-center border border-secondary/10 group-hover:border-secondary/30 transition-colors">
                    <p className="text-xl font-bold text-secondary group-hover:scale-110 transition-transform">{creator.engagement}%</p>
                    <p className="text-xs text-gray-700">Engagement</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-5 justify-center">
                  {creator.categories.slice(0, 3).map(category => (
                    <span key={category} className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-full hover:bg-primary/10 hover:text-primary transition-colors">
                      {category}
                    </span>
                  ))}
                  {creator.categories.length > 3 && (
                    <span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-full hover:bg-gray-200 transition-colors">
                      +{creator.categories.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between pt-3 border-t border-gray-100 gap-2">
                  <div className="flex-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewCreator(creator);
                      }}
                      className="w-full py-2 text-sm bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors flex items-center justify-center"
                    >
                      <Eye size={14} className="mr-1" />
                      View Profile
                    </button>
                  </div>
                  <div className="flex-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCreatorSelect(creator.id);
                      }}
                      className={`w-full py-2 text-sm rounded-lg flex items-center justify-center transition-colors ${
                        selectedCreators.includes(creator.id) 
                          ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {selectedCreators.includes(creator.id) ? 'Selected' : 'Select'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-muted/30 rounded-lg col-span-full">
            <Users size={48} className="mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">No creators found matching your criteria</p>
          </div>
        )}
      </div>
      
      {/* Create List Modal */}
      {showCreateList && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Create New Creator List</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">List Name</label>
                <input
                  type="text"
                  value={newList.name}
                  onChange={(e) => setNewList(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Beauty Influencers - Premium"
                  className="input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={newList.description}
                  onChange={(e) => setNewList(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe this creator list..."
                  className="input"
                  rows={3}
                />
              </div>
              
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isPublic"
                  checked={newList.isPublic}
                  onChange={(e) => setNewList(prev => ({ ...prev, isPublic: e.target.checked }))}
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                />
                <label htmlFor="isPublic" className="text-sm">
                  Make this list publicly accessible
                </label>
              </div>
              
              <div className="bg-muted/30 p-3 rounded-lg">
                <p className="text-sm font-medium">Selected Creators: {selectedCreators.length}</p>
                <p className="text-xs text-muted-foreground">
                  {selectedCreators.length > 0 
                    ? `${selectedCreators.slice(0, 3).map(id => creators.find(c => c.id === id)?.name).join(', ')}${selectedCreators.length > 3 ? ` and ${selectedCreators.length - 3} more` : ''}`
                    : 'No creators selected'
                  }
                </p>
              </div>
            </div>
            
            <div className="flex gap-2 mt-6">
              <button
                onClick={() => setShowCreateList(false)}
                className="btn btn-outline flex-1"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateList}
                className="btn btn-primary flex-1"
                disabled={!newList.name.trim() || selectedCreators.length === 0}
              >
                Create List
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Creator Details Modal */}
      {showCreatorDetails && selectedCreator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-semibold">Creator Details</h3>
              <button
                onClick={() => {
                  setShowCreatorDetails(false);
                  setSelectedCreator(null);
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex flex-col md:flex-row gap-6 mb-6">
                <div className="flex-shrink-0">
                  <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-2xl font-bold">
                    {selectedCreator.name.charAt(0)}
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold">{selectedCreator.name}</h2>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      selectedCreator.status === 'verified' ? 'bg-green-100 text-green-800' :
                      selectedCreator.status === 'requested' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {selectedCreator.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-muted-foreground mb-4">
                    <Instagram size={16} />
                    <span>{selectedCreator.instagramHandle}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col items-center p-3 bg-muted/30 rounded-lg">
                      <span className="text-sm text-muted-foreground">Followers</span>
                      <span className="text-xl font-bold">{formatFollowers(selectedCreator.followers)}</span>
                    </div>
                    
                    <div className="flex flex-col items-center p-3 bg-muted/30 rounded-lg">
                      <span className="text-sm text-muted-foreground">Engagement</span>
                      <span className="text-xl font-bold">{selectedCreator.engagement}%</span>
                    </div>
                    
                    <div className="flex flex-col items-center p-3 bg-muted/30 rounded-lg">
                      <span className="text-sm text-muted-foreground">Joined</span>
                      <span className="text-sm font-medium">{new Date(selectedCreator.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Contact Information</h4>
                  <div className="space-y-3 bg-muted/30 p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Mail size={16} className="text-muted-foreground" />
                      <span>{selectedCreator.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={16} className="text-muted-foreground" />
                      <span>{selectedCreator.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-muted-foreground" />
                      <span>Mumbai, India</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Categories</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCreator.categories.map(category => (
                      <span key={category} className="px-3 py-1 bg-muted rounded-full text-sm">
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="font-medium mb-3">Performance Metrics</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Star size={16} className="text-yellow-500" />
                      <span className="font-medium">Average Rating</span>
                    </div>
                    <p className="text-2xl font-bold">4.8/5.0</p>
                    <p className="text-xs text-muted-foreground">Based on brand reviews</p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar size={16} className="text-primary" />
                      <span className="font-medium">Campaigns</span>
                    </div>
                    <p className="text-2xl font-bold">12</p>
                    <p className="text-xs text-muted-foreground">Completed campaigns</p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Users size={16} className="text-green-500" />
                      <span className="font-medium">Audience Demographics</span>
                    </div>
                    <p className="text-sm">18-34 years (65%)</p>
                    <p className="text-xs text-muted-foreground">Primarily female (72%)</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="font-medium mb-3">Recent Content</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="aspect-square bg-muted/30 rounded-lg flex items-center justify-center">
                      <span className="text-muted-foreground">Content Preview {i}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mt-6 flex justify-end gap-3">
                <button className="btn btn-outline">
                  Add to Campaign
                </button>
                <button className="btn btn-primary">
                  Contact Creator
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatorsList;
import { useState, useEffect } from 'react';
import { useAdminStore } from '../../../stores/admin';
import { Creator, CreatorList } from '../../../types/admin';
import { 
  Users, 
  Filter, 
  Plus, 
  Share2, 
  ExternalLink, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  X, 
  Instagram, 
  Mail, 
  Phone, 
  Globe, 
  Lock, 
  Unlock, 
  List, 
  UserPlus,
  Star,
  BarChart3,
  Tag,
  Layers
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { clsx } from 'clsx';

const CreatorLists = () => {
  const { getCreators, getCreatorLists, createCreatorList, updateCreatorList } = useAdminStore();
  const [creators, setCreators] = useState<Creator[]>([]);
  const [creatorLists, setCreatorLists] = useState<CreatorList[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateList, setShowCreateList] = useState(false);
  const [showListDetails, setShowListDetails] = useState(false);
  const [selectedList, setSelectedList] = useState<CreatorList | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    visibility: 'all',
    category: 'all',
    followerRange: 'all',
    engagementRange: 'all'
  });
  const [newList, setNewList] = useState({
    name: '',
    description: '',
    isPublic: false,
    creatorIds: [] as string[]
  });
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareSettings, setShareSettings] = useState({
    allowComments: false,
    allowDownload: false,
    passwordProtected: false,
    password: '',
    expiryDate: ''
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
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadData();
  }, [getCreators, getCreatorLists]);
  
  const filteredLists = creatorLists.filter(list => {
    // Filter by search term
    const matchesSearch = list.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         list.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Filter by visibility
    const matchesVisibility = filters.visibility === 'all' || 
                             (filters.visibility === 'public' && list.isPublic) ||
                             (filters.visibility === 'private' && !list.isPublic);
    
    // Filter by category
    const matchesCategory = filters.category === 'all' || 
                           list.categories.includes(filters.category);
    
    // Filter by follower range
    const matchesFollowerRange = filters.followerRange === 'all' || 
      list.creatorIds.some(creatorId => {
        const creator = creators.find(c => c.id === creatorId);
        if (!creator) return false;
        
        switch (filters.followerRange) {
          case 'micro': return creator.followers < 10000;
          case 'small': return creator.followers >= 10000 && creator.followers < 50000;
          case 'medium': return creator.followers >= 50000 && creator.followers < 200000;
          case 'large': return creator.followers >= 200000;
          default: return true;
        }
      });
    
    // Filter by engagement range
    const matchesEngagementRange = filters.engagementRange === 'all' || 
      list.creatorIds.some(creatorId => {
        const creator = creators.find(c => c.id === creatorId);
        if (!creator) return false;
        
        switch (filters.engagementRange) {
          case 'low': return creator.engagement < 2;
          case 'medium': return creator.engagement >= 2 && creator.engagement < 5;
          case 'high': return creator.engagement >= 5;
          default: return true;
        }
      });
    
    return matchesSearch && matchesVisibility && matchesCategory && matchesFollowerRange && matchesEngagementRange;
  });
  
  const handleCreateList = async () => {
    if (!newList.name.trim()) {
      toast.error('Please enter a list name');
      return;
    }
    
    if (newList.creatorIds.length === 0) {
      toast.error('Please select at least one creator');
      return;
    }
    
    try {
      const listData = {
        ...newList,
        categories: [...new Set(
          newList.creatorIds.flatMap(id => 
            creators.find(c => c.id === id)?.categories || []
          )
        )]
      };
      
      const createdList = await createCreatorList(listData);
      setCreatorLists(prev => [...prev, createdList]);
      setShowCreateList(false);
      setNewList({ name: '', description: '', isPublic: false, creatorIds: [] });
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
  
  const handleDeleteList = async (listId: string) => {
    try {
      // In a real app, this would call an API to delete the list
      setCreatorLists(prev => prev.filter(list => list.id !== listId));
      toast.success('List deleted successfully');
    } catch (error) {
      toast.error('Failed to delete list');
    }
  };
  
  const handleCreatorSelect = (creatorId: string) => {
    setNewList(prev => {
      const creatorIds = [...prev.creatorIds];
      
      if (creatorIds.includes(creatorId)) {
        return { ...prev, creatorIds: creatorIds.filter(id => id !== creatorId) };
      } else {
        return { ...prev, creatorIds: [...creatorIds, creatorId] };
      }
    });
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  const formatFollowers = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };
  
  const getRandomGradient = (index: number) => {
    const gradients = [
      'from-blue-500 to-indigo-600',
      'from-purple-500 to-pink-600',
      'from-green-500 to-teal-600',
      'from-orange-500 to-amber-600',
      'from-red-500 to-rose-600',
      'from-cyan-500 to-blue-600',
      'from-fuchsia-500 to-purple-600',
      'from-lime-500 to-green-600'
    ];
    return gradients[index % gradients.length];
  };
  
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Creator Lists</h2>
          <p className="text-muted-foreground">Manage and share curated lists of creators</p>
        </div>
        
        <button
          onClick={() => setShowCreateList(true)}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          Create New List
        </button>
      </div>
      
      {/* Filters */}
      <div className="card bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/10">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input
              type="text"
              placeholder="Search lists..."
              className="input pl-10 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium">Filters:</span>
            </div>
            
            <select
              value={filters.visibility}
              onChange={(e) => setFilters(prev => ({ ...prev, visibility: e.target.value }))}
              className="input max-w-[150px]"
            >
              <option value="all">All Lists</option>
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
            
            <select
              value={filters.category}
              onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
              className="input max-w-[180px]"
            >
              <option value="all">All Categories</option>
              {categories.slice(1).map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            
            <select
              value={filters.followerRange}
              onChange={(e) => setFilters(prev => ({ ...prev, followerRange: e.target.value }))}
              className="input max-w-[150px]"
            >
              <option value="all">All Followers</option>
              <option value="micro">Micro (&lt; 10K)</option>
              <option value="small">Small (10K-50K)</option>
              <option value="medium">Medium (50K-200K)</option>
              <option value="large">Large (&gt; 200K)</option>
            </select>
            
            <select
              value={filters.engagementRange}
              onChange={(e) => setFilters(prev => ({ ...prev, engagementRange: e.target.value }))}
              className="input max-w-[150px]"
            >
              <option value="all">All Engagement</option>
              <option value="low">Low (&lt; 2%)</option>
              <option value="medium">Medium (2-5%)</option>
              <option value="high">High (&gt; 5%)</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Lists Grid */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="text-muted-foreground mt-4">Loading creator lists...</p>
        </div>
      ) : filteredLists.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredLists.map((list, index) => (
            <div 
              key={list.id} 
              className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary/30"
            >
              {/* Card Header with Gradient */}
              <div className={`h-24 bg-gradient-to-r ${getRandomGradient(index)} flex items-center justify-center relative`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative z-10 flex items-center justify-center">
                  <div className="h-16 w-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                    <Layers size={28} className={`text-${getRandomGradient(index).split('-')[1]}`} />
                  </div>
                </div>
                
                {/* Visibility Badge */}
                <div className="absolute top-3 right-3 z-10">
                  {list.isPublic ? (
                    <span className="flex items-center gap-1 text-xs text-white bg-green-500/80 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Unlock size={12} />
                      Public
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-white bg-gray-600/80 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Lock size={12} />
                      Private
                    </span>
                  )}
                </div>
              </div>
              
              {/* Card Content */}
              <div className="p-5">
                <div className="mb-4">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{list.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{list.description || "No description provided"}</p>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {list.categories.slice(0, 3).map(category => (
                    <span key={category} className="px-2 py-1 bg-primary/5 text-primary text-xs rounded-full">
                      {category}
                    </span>
                  ))}
                  {list.categories.length > 3 && (
                    <span className="px-2 py-1 bg-muted text-xs rounded-full">
                      +{list.categories.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex -space-x-2">
                    {list.creatorIds.slice(0, 3).map((creatorId, idx) => {
                      const creator = creators.find(c => c.id === creatorId);
                      return (
                        <div 
                          key={creatorId} 
                          className={`h-8 w-8 rounded-full bg-gradient-to-br ${getRandomGradient(idx)} flex items-center justify-center text-white text-xs font-medium border-2 border-white`}
                          title={creator?.name || 'Creator'}
                        >
                          {creator?.name.charAt(0) || 'C'}
                        </div>
                      );
                    })}
                    {list.creatorIds.length > 3 && (
                      <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium border-2 border-white">
                        +{list.creatorIds.length - 3}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users size={12} />
                    <span>{list.creatorIds.length} creators</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Created {formatDate(list.createdAt)}</span>
                  
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setSelectedList(list);
                        setShowListDetails(true);
                      }}
                      className="p-1.5 text-gray-500 hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
                      title="View Details"
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      onClick={() => {
                        setSelectedList(list);
                        setShowShareModal(true);
                      }}
                      className="p-1.5 text-gray-500 hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
                      title="Share List"
                    >
                      <Share2 size={14} />
                    </button>
                    <button
                      onClick={() => toggleListVisibility(list.id, !list.isPublic)}
                      className="p-1.5 text-gray-500 hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
                      title={list.isPublic ? "Make Private" : "Make Public"}
                    >
                      {list.isPublic ? <Lock size={14} /> : <Unlock size={14} />}
                    </button>
                    <button
                      onClick={() => handleDeleteList(list.id)}
                      className="p-1.5 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                      title="Delete List"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Card Footer */}
              <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                <button
                  onClick={() => {
                    setSelectedList(list);
                    setShowListDetails(true);
                  }}
                  className="w-full py-2 text-sm bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors flex items-center justify-center"
                >
                  <Eye size={14} className="mr-1" />
                  View List Details
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-muted/30 rounded-lg">
          <div className="h-20 w-20 mx-auto mb-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
            <List size={32} className="text-primary/60" />
          </div>
          <p className="text-muted-foreground">No creator lists found</p>
          <button
            onClick={() => setShowCreateList(true)}
            className="btn btn-primary mt-4"
          >
            Create Your First List
          </button>
        </div>
      )}
      
      {/* Create List Modal */}
      {showCreateList && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-semibold">Create New Creator List</h3>
              <button
                onClick={() => setShowCreateList(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">List Name *</label>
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
                  
                  <div className="bg-gradient-to-r from-primary/5 to-secondary/5 p-4 rounded-lg border border-primary/10">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium">Selected Creators</h4>
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                        {newList.creatorIds.length} selected
                      </span>
                    </div>
                    
                    {newList.creatorIds.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {newList.creatorIds.slice(0, 5).map(id => {
                          const creator = creators.find(c => c.id === id);
                          return (
                            <div key={id} className="flex items-center gap-1 px-2 py-1 bg-white rounded-full text-xs border border-primary/20">
                              <span>{creator?.name}</span>
                              <button
                                onClick={() => handleCreatorSelect(id)}
                                className="text-gray-400 hover:text-red-500"
                              >
                                <X size={12} />
                              </button>
                            </div>
                          );
                        })}
                        {newList.creatorIds.length > 5 && (
                          <div className="px-2 py-1 bg-white rounded-full text-xs border border-primary/20">
                            +{newList.creatorIds.length - 5} more
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground">
                        No creators selected yet
                      </p>
                    )}
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-medium">Select Creators</h4>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <input
                        type="text"
                        placeholder="Search creators..."
                        className="input pl-10 text-xs h-8"
                      />
                    </div>
                  </div>
                  
                  <div className="border rounded-lg h-[300px] overflow-y-auto">
                    <div className="p-2 space-y-2">
                      {creators.map(creator => (
                        <div 
                          key={creator.id} 
                          className={clsx(
                            "flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors",
                            newList.creatorIds.includes(creator.id) 
                              ? "bg-primary/10 border border-primary" 
                              : "hover:bg-muted/50 border border-transparent"
                          )}
                          onClick={() => handleCreatorSelect(creator.id)}
                        >
                          <input
                            type="checkbox"
                            checked={newList.creatorIds.includes(creator.id)}
                            onChange={() => {}}
                            className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                          />
                          
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-xs font-medium">
                            {creator.name.charAt(0)}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{creator.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{creator.instagramHandle}</p>
                          </div>
                          
                          <div className="text-xs text-right">
                            <p className="font-medium">{formatFollowers(creator.followers)}</p>
                            <p className="text-muted-foreground">{creator.engagement}%</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowCreateList(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateList}
                  className="btn btn-primary"
                  disabled={!newList.name.trim() || newList.creatorIds.length === 0}
                >
                  Create List
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* List Details Modal */}
      {showListDetails && selectedList && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white">
                  <List size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{selectedList.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{selectedList.creatorIds.length} creators</span>
                    <span>•</span>
                    <span>Created {formatDate(selectedList.createdAt)}</span>
                    <span>•</span>
                    {selectedList.isPublic ? (
                      <span className="flex items-center gap-1 text-green-600">
                        <Unlock size={12} />
                        Public
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-gray-600">
                        <Lock size={12} />
                        Private
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowListDetails(false);
                  setSelectedList(null);
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1 space-y-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground bg-muted/30 p-3 rounded-lg">
                    {selectedList.description || "No description provided."}
                  </p>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium mb-2">Categories</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedList.categories.map(category => (
                      <span key={category} className="px-2 py-1 bg-primary/5 text-primary text-xs rounded-full">
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium mb-2">Share List</h4>
                  <div className="bg-gradient-to-r from-primary/5 to-secondary/5 p-3 rounded-lg border border-primary/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground truncate flex-1 mr-2">
                        {selectedList.shareLink}
                      </span>
                      <button
                        onClick={() => handleShareList(selectedList)}
                        className="btn btn-outline text-xs py-1 px-2 h-auto"
                      >
                        <Share2 size={12} className="mr-1" />
                        Copy
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {selectedList.isPublic ? 'Anyone with the link can view' : 'Only you can view'}
                      </span>
                      <button
                        onClick={() => toggleListVisibility(selectedList.id, !selectedList.isPublic)}
                        className="text-xs text-primary hover:underline flex items-center gap-1"
                      >
                        {selectedList.isPublic ? (
                          <>
                            <Lock size={12} />
                            Make Private
                          </>
                        ) : (
                          <>
                            <Unlock size={12} />
                            Make Public
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium mb-2">List Statistics</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-primary/5 p-3 rounded-lg text-center">
                      <BarChart3 size={18} className="mx-auto mb-1 text-primary" />
                      <p className="text-lg font-bold text-primary">{selectedList.creatorIds.length}</p>
                      <p className="text-xs text-muted-foreground">Creators</p>
                    </div>
                    <div className="bg-secondary/5 p-3 rounded-lg text-center">
                      <Tag size={18} className="mx-auto mb-1 text-secondary" />
                      <p className="text-lg font-bold text-secondary">{selectedList.categories.length}</p>
                      <p className="text-xs text-muted-foreground">Categories</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium mb-2">Actions</h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => window.open(selectedList.shareLink, '_blank')}
                      className="btn btn-outline w-full justify-start text-sm"
                    >
                      <ExternalLink size={14} className="mr-2" />
                      View List
                    </button>
                    <button
                      onClick={() => {
                        // In a real app, this would open an edit modal
                        toast.success('Edit functionality would open here');
                      }}
                      className="btn btn-outline w-full justify-start text-sm"
                    >
                      <Edit size={14} className="mr-2" />
                      Edit List
                    </button>
                    <button
                      onClick={() => {
                        handleDeleteList(selectedList.id);
                        setShowListDetails(false);
                        setSelectedList(null);
                      }}
                      className="btn btn-outline w-full justify-start text-sm text-destructive hover:bg-destructive hover:text-white"
                    >
                      <Trash2 size={14} className="mr-2" />
                      Delete List
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="md:col-span-2">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium">Creators in this List</h4>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <input
                      type="text"
                      placeholder="Search in list..."
                      className="input pl-10 text-xs h-8"
                    />
                  </div>
                </div>
                
                <div className="border rounded-lg overflow-hidden">
                  <div className="max-h-[400px] overflow-y-auto">
                    {selectedList.creatorIds.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
                        {selectedList.creatorIds.map((creatorId, index) => {
                          const creator = creators.find(c => c.id === creatorId);
                          if (!creator) return null;
                          
                          return (
                            <div key={creator.id} className="bg-white rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-4">
                              <div className="flex items-center gap-3">
                                <div className={`h-12 w-12 rounded-full bg-gradient-to-br ${getRandomGradient(index)} flex items-center justify-center text-white font-medium shadow-sm`}>
                                  {creator.name.charAt(0)}
                                </div>
                                
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <h3 className="font-medium">{creator.name}</h3>
                                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <Instagram size={12} />
                                        <span>{creator.instagramHandle}</span>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="flex items-center justify-between mt-2">
                                    <div className="flex items-center gap-3 text-xs">
                                      <div className="flex items-center gap-1">
                                        <Users size={12} className="text-primary" />
                                        <span className="font-medium">{formatFollowers(creator.followers)}</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <Star size={12} className="text-amber-500" />
                                        <span className="font-medium">{creator.engagement}%</span>
                                      </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-1">
                                      <button
                                        onClick={() => {
                                          // In a real app, this would open the creator profile
                                          toast.success(`View ${creator.name}'s profile`);
                                        }}
                                        className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
                                        title="View Profile"
                                      >
                                        <Eye size={14} />
                                      </button>
                                      <button
                                        onClick={() => {
                                          // In a real app, this would remove the creator from the list
                                          toast.success(`${creator.name} would be removed from the list`);
                                        }}
                                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                        title="Remove from List"
                                      >
                                        <X size={14} />
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-12">
                        <Users size={48} className="text-muted-foreground mb-3" />
                        <p className="text-muted-foreground">No creators in this list</p>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => {
                      // In a real app, this would open a modal to add creators
                      toast.success('Add creators functionality would open here');
                    }}
                    className="btn btn-outline text-sm"
                  >
                    <UserPlus size={14} className="mr-2" />
                    Add More Creators
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Advanced Share Modal */}
      {showShareModal && selectedList && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Share Creator List</h3>
              <button
                onClick={() => {
                  setShowShareModal(false);
                  setSelectedList(null);
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">List Name</label>
                <input
                  type="text"
                  value={selectedList.name}
                  readOnly
                  className="input bg-gray-50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Share Link</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={selectedList.shareLink}
                    readOnly
                    className="input flex-1 bg-gray-50"
                  />
                  <button
                    onClick={() => handleShareList(selectedList)}
                    className="btn btn-outline"
                  >
                    Copy
                  </button>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <h4 className="text-sm font-medium mb-3">Sharing Options</h4>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm">Allow Comments</label>
                    <input
                      type="checkbox"
                      checked={shareSettings.allowComments}
                      onChange={(e) => setShareSettings(prev => ({ ...prev, allowComments: e.target.checked }))}
                      className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-sm">Allow Download</label>
                    <input
                      type="checkbox"
                      checked={shareSettings.allowDownload}
                      onChange={(e) => setShareSettings(prev => ({ ...prev, allowDownload: e.target.checked }))}
                      className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-sm">Password Protected</label>
                    <input
                      type="checkbox"
                      checked={shareSettings.passwordProtected}
                      onChange={(e) => setShareSettings(prev => ({ ...prev, passwordProtected: e.target.checked }))}
                      className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                    />
                  </div>
                  
                  {shareSettings.passwordProtected && (
                    <div>
                      <label className="block text-sm font-medium mb-1">Password</label>
                      <input
                        type="password"
                        value={shareSettings.password}
                        onChange={(e) => setShareSettings(prev => ({ ...prev, password: e.target.value }))}
                        placeholder="Enter password"
                        className="input"
                      />
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Expiry Date (Optional)</label>
                    <input
                      type="date"
                      value={shareSettings.expiryDate}
                      onChange={(e) => setShareSettings(prev => ({ ...prev, expiryDate: e.target.value }))}
                      className="input"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2 mt-6">
              <button
                onClick={() => {
                  setShowShareModal(false);
                  setSelectedList(null);
                }}
                className="btn btn-outline flex-1"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // In a real app, this would update the share settings
                  toast.success('Share settings updated successfully!');
                  setShowShareModal(false);
                  setSelectedList(null);
                }}
                className="btn btn-primary flex-1"
              >
                Update Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatorLists;
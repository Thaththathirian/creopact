import { useState, useEffect } from 'react';
import { Search as SearchIcon, Filter, Film, Instagram, Play, Send, Users, Eye, X, ChevronDown } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useAuthStore } from '../../stores/auth';
import { useCampaignStore } from '../../stores/campaign';

interface Creator {
  id: string;
  name: string;
  avatar: string;
  category: string;
  completedVideos: number;
  location: string;
  bio: string;
  instagramHandle: string;
  followers: number;
  engagement: number;
  previousVideos: {
    id: string;
    title: string;
    thumbnail: string;
    views: number;
    campaignName: string;
    brandName: string;
    date: string;
  }[];
}

// Enhanced mock data with previous videos
const mockCreators: Creator[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Beauty & Lifestyle',
    completedVideos: 15,
    location: 'Los Angeles, CA',
    bio: 'Beauty and lifestyle content creator passionate about clean beauty and sustainable living.',
    instagramHandle: 'sarahjohnson',
    followers: 125000,
    engagement: 4.2,
    previousVideos: [
      {
        id: 'video-1',
        title: 'Morning Skincare Routine',
        thumbnail: 'https://images.pexels.com/photos/3992133/pexels-photo-3992133.jpeg?auto=compress&cs=tinysrgb&w=400',
        views: 45000,
        campaignName: 'Summer Skincare Line',
        brandName: 'Eco Beauty',
        date: '2025-04-15'
      },
      {
        id: 'video-2',
        title: 'Natural Makeup Look',
        thumbnail: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=400',
        views: 32000,
        campaignName: 'Organic Cosmetics',
        brandName: 'Pure Beauty',
        date: '2025-03-20'
      }
    ]
  },
  {
    id: '2',
    name: 'Mike Chen',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Tech Reviews',
    completedVideos: 8,
    location: 'San Francisco, CA',
    bio: 'Tech enthusiast sharing honest reviews and the latest in consumer technology.',
    instagramHandle: 'mikechen',
    followers: 89000,
    engagement: 3.8,
    previousVideos: [
      {
        id: 'video-3',
        title: 'iPhone 15 Pro Review',
        thumbnail: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=400',
        views: 78000,
        campaignName: 'Latest Smartphones',
        brandName: 'TechGear Pro',
        date: '2025-04-10'
      },
      {
        id: 'video-4',
        title: 'MacBook Air M3 Unboxing',
        thumbnail: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400',
        views: 56000,
        campaignName: 'Laptop Reviews',
        brandName: 'Apple Store',
        date: '2025-03-25'
      }
    ]
  },
  {
    id: '3',
    name: 'Emma Davis',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Fashion',
    completedVideos: 22,
    location: 'New York, NY',
    bio: 'Fashion blogger and stylist helping you build a sustainable and stylish wardrobe.',
    instagramHandle: 'emmadavis',
    followers: 220000,
    engagement: 5.1,
    previousVideos: [
      {
        id: 'video-5',
        title: 'Summer Outfit Ideas',
        thumbnail: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400',
        views: 92000,
        campaignName: 'Summer Fashion Collection',
        brandName: 'StyleHub',
        date: '2025-04-05'
      },
      {
        id: 'video-6',
        title: 'Sustainable Fashion Haul',
        thumbnail: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
        views: 67000,
        campaignName: 'Eco Fashion',
        brandName: 'Green Threads',
        date: '2025-03-15'
      }
    ]
  },
  {
    id: '4',
    name: 'Alex Rodriguez',
    avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Fitness & Health',
    completedVideos: 12,
    location: 'Miami, FL',
    bio: 'Fitness trainer and nutrition expert helping people achieve their health goals.',
    instagramHandle: 'alexrodriguez',
    followers: 156000,
    engagement: 4.5,
    previousVideos: [
      {
        id: 'video-7',
        title: 'Home Workout Routine',
        thumbnail: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400',
        views: 38000,
        campaignName: 'Home Fitness',
        brandName: 'FitLife',
        date: '2025-04-08'
      }
    ]
  },
  {
    id: '5',
    name: 'Jessica Park',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Food & Cooking',
    completedVideos: 18,
    location: 'Chicago, IL',
    bio: 'Food blogger and chef sharing delicious recipes and cooking tips.',
    instagramHandle: 'jessicapark',
    followers: 98000,
    engagement: 4.8,
    previousVideos: [
      {
        id: 'video-8',
        title: 'Quick Healthy Breakfast',
        thumbnail: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
        views: 41000,
        campaignName: 'Healthy Recipes',
        brandName: 'NutriFood',
        date: '2025-04-12'
      }
    ]
  }
];

const categories = [
  'All Categories',
  'Beauty & Lifestyle',
  'Fashion',
  'Tech Reviews',
  'Food & Cooking',
  'Fitness & Health',
  'Travel',
  'Gaming',
  'Education'
];

const locations = [
  'All Locations',
  'Los Angeles, CA',
  'New York, NY',
  'San Francisco, CA',
  'Miami, FL',
  'Chicago, IL'
];

const BrandSearch = () => {
  const { user } = useAuthStore();
  const { getCampaignsByBrand } = useCampaignStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);
  const [showCreatorModal, setShowCreatorModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [userCampaigns, setUserCampaigns] = useState<any[]>([]);
  const [selectedCampaign, setSelectedCampaign] = useState<any>(null);
  
  useEffect(() => {
    loadUserCampaigns();
  }, []);

  const loadUserCampaigns = async () => {
    if (user?.id) {
      try {
        const campaigns = await getCampaignsByBrand(user.id);
        setUserCampaigns(campaigns);
      } catch (error) {
        console.error('Failed to load campaigns:', error);
      }
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const handleViewProfile = (creator: Creator) => {
    setSelectedCreator(creator);
    setShowCreatorModal(true);
  };

  const handleSendRequest = (creator: Creator) => {
    if (userCampaigns.length === 0) {
      toast.error('Please create a campaign first before sending requests');
      return;
    }
    setSelectedCreator(creator);
    setShowRequestModal(true);
  };

  const handleSubmitRequest = () => {
    if (!selectedCampaign || !selectedCreator) return;
    
    toast.success(`Request sent to ${selectedCreator.name} for campaign: ${selectedCampaign.campaignName}`);
    setShowRequestModal(false);
    setSelectedCampaign(null);
    setSelectedCreator(null);
  };
  
  const filteredCreators = mockCreators.filter(creator => {
    const matchesSearch = creator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         creator.bio.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || creator.category === selectedCategory;
    const matchesLocation = selectedLocation === 'All Locations' || creator.location === selectedLocation;
    
    return matchesSearch && matchesCategory && matchesLocation;
  });
  
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Find Creators</h2>
        
        <div className="flex-1 md:max-w-xl">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input
              type="text"
              placeholder="Search by name, category, or keywords..."
              className="input pl-10 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <button
          className="btn btn-outline flex items-center gap-2"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={16} />
          Filters
        </button>
      </div>
      
      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 p-4 bg-muted/30 rounded-lg">
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              className="input w-full"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <select
              className="input w-full"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
            >
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              className="btn btn-outline w-full"
              onClick={() => {
                setSelectedCategory('All Categories');
                setSelectedLocation('All Locations');
              }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredCreators.map(creator => (
          <div key={creator.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <img
                src={creator.avatar}
                alt={creator.name}
                className="h-16 w-16 rounded-full object-cover"
              />
              
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{creator.name}</h3>
                    <p className="text-sm text-muted-foreground">{creator.category}</p>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleViewProfile(creator)}
                      className="btn btn-outline text-xs"
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      View Profile
                    </button>
                    <button 
                      onClick={() => handleSendRequest(creator)}
                      className="btn btn-primary text-xs"
                    >
                      <Send className="h-3 w-3 mr-1" />
                      Send Request
                    </button>
                  </div>
                </div>
                
                <p className="text-sm mt-2">{creator.bio}</p>
                
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3">
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-lg blur-md transition-all duration-300 group-hover:blur-lg group-hover:from-primary/30" />
                      <div className="relative flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary/10 via-transparent to-transparent group-hover:from-primary/20 transition-all duration-300">
                        <Film size={18} className="text-primary" strokeWidth={1.5} />
                        <div>
                          <span className="text-lg font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent group-hover:from-primary group-hover:to-primary/90 transition-all duration-300">{creator.completedVideos}</span>
                          <span className="ml-1 text-xs font-medium text-primary/80 group-hover:text-primary transition-all duration-300">Videos</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <div>{formatNumber(creator.followers)} followers</div>
                      <div>{creator.engagement}% engagement</div>
                    </div>
                  </div>
                  
                  <a 
                    href={`https://instagram.com/${creator.instagramHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-lg blur-md transition-all duration-300 group-hover:blur-lg group-hover:from-primary/30" />
                    <div className="relative flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary/10 via-transparent to-transparent group-hover:from-primary/20 transition-all duration-300">
                      <Instagram size={18} className="text-primary" strokeWidth={1.5} />
                      <span className="text-sm font-medium bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent group-hover:from-primary group-hover:to-primary/90 transition-all duration-300">
                        @{creator.instagramHandle}
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredCreators.length === 0 && (
        <div className="text-center py-12 bg-muted/30 rounded-lg">
          <p className="text-muted-foreground">No creators found matching your criteria</p>
          <button
            className="btn btn-outline mt-4"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All Categories');
              setSelectedLocation('All Locations');
            }}
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Creator Profile Modal */}
      {showCreatorModal && selectedCreator && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-semibold">{selectedCreator.name} - Previous Videos</h3>
              <button
                onClick={() => setShowCreatorModal(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={selectedCreator.avatar}
                  alt={selectedCreator.name}
                  className="h-16 w-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-lg font-semibold">{selectedCreator.name}</h4>
                  <p className="text-muted-foreground">{selectedCreator.category}</p>
                  <p className="text-sm text-muted-foreground">{formatNumber(selectedCreator.followers)} followers • {selectedCreator.engagement}% engagement</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {selectedCreator.previousVideos.map((video) => (
                  <div key={video.id} className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <div className="relative">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-32 object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        <Play className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <div className="p-3">
                      <h5 className="font-medium text-sm mb-1 line-clamp-2">{video.title}</h5>
                      <p className="text-xs text-muted-foreground mb-2">{video.campaignName} • {video.brandName}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{formatNumber(video.views)} views</span>
                        <span>{new Date(video.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center justify-between p-6 border-t">
              <button
                onClick={() => setShowCreatorModal(false)}
                className="btn btn-outline"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowCreatorModal(false);
                  handleSendRequest(selectedCreator);
                }}
                className="btn btn-primary"
              >
                <Send className="h-4 w-4 mr-2" />
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Send Request Modal */}
      {showRequestModal && selectedCreator && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-lg max-w-2xl w-full">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-semibold">Send Request to {selectedCreator.name}</h3>
              <button
                onClick={() => setShowRequestModal(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={selectedCreator.avatar}
                  alt={selectedCreator.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-medium">{selectedCreator.name}</h4>
                  <p className="text-sm text-muted-foreground">{selectedCreator.category}</p>
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Select Campaign</label>
                <select
                  value={selectedCampaign?.id || ''}
                  onChange={(e) => {
                    const campaign = userCampaigns.find(c => c.id === e.target.value);
                    setSelectedCampaign(campaign);
                  }}
                  className="input w-full"
                >
                  <option value="">Choose a campaign...</option>
                  {userCampaigns.map((campaign) => (
                    <option key={campaign.id} value={campaign.id}>
                      {campaign.campaignName} ({campaign.campaignType === 'paid' ? `₹${campaign.paymentAmount}` : 'Barter'})
                    </option>
                  ))}
                </select>
              </div>
              
              {selectedCampaign && (
                <div className="bg-muted/30 p-4 rounded-lg mb-4">
                  <h5 className="font-medium mb-2">Campaign Details:</h5>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p><strong>Product:</strong> {selectedCampaign.productName}</p>
                    <p><strong>Type:</strong> {selectedCampaign.videoType.replace('_', ' ')}</p>
                    <p><strong>Description:</strong> {selectedCampaign.productDescription}</p>
                    <p><strong>Requirements:</strong> {selectedCampaign.videoInputs}</p>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex items-center justify-end gap-3 p-6 border-t">
              <button
                onClick={() => setShowRequestModal(false)}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitRequest}
                disabled={!selectedCampaign}
                className="btn btn-primary"
              >
                <Send className="h-4 w-4 mr-2" />
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandSearch;
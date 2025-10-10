import { useState, useEffect } from 'react';
import { useAuthStore } from '../../stores/auth';
import { useCampaignStore } from '../../stores/campaign';
import { Instagram, Mail, Phone, Building2, MapPin, Globe, Facebook, Youtube, Plus, ExternalLink, Calendar, Users, Star, X } from 'lucide-react';
import { toast } from 'react-hot-toast';

const BrandProfile = () => {
  const { user } = useAuthStore();
  const { getCampaignsByBrand } = useCampaignStore();
  const [isEditing, setIsEditing] = useState(false);
  const [showCreateBrandModal, setShowCreateBrandModal] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Mock brand profile data with additional fields
  const [brandProfile, setBrandProfile] = useState({
    brandName: user?.name || 'Demo Brand',
    registeredName: 'Demo Brand Private Limited',
    website: 'www.example.com',
    facebook: 'https://facebook.com/demobrand',
    instagram: '@demobrand',
    youtube: 'https://youtube.com/@demobrand',
    about: 'We are a leading brand in sustainable fashion, committed to creating eco-friendly and stylish clothing for the modern consumer.',
    location: 'New York, United States',
    industry: 'Fashion & Apparel',
    founded: '2020',
    profilePicture: user?.profilePicture
  });

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    if (user?.id) {
      try {
        const brandCampaigns = await getCampaignsByBrand(user.id);
        setCampaigns(brandCampaigns);
      } catch (error) {
        console.error('Failed to load campaigns:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleCreateBrand = () => {
    setShowCreateBrandModal(true);
  };
  
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header with Create New Brand Button */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Profile</h1>
        <button
          onClick={handleCreateBrand}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Create New Brand
        </button>
      </div>
      {/* Profile Header */}
      <div className="card">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="relative">
            <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
              {user?.profilePicture ? (
                <img 
                  src={user.profilePicture} 
                  alt={user.name} 
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                <Building2 className="h-12 w-12 text-primary" />
              )}
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl font-bold">{brandProfile.brandName}</h1>
            <p className="text-muted-foreground mt-1">Brand ID: {user?.id}</p>
            <p className="text-sm text-muted-foreground mt-1">Registered Name: {brandProfile.registeredName}</p>
            
            {/* Brand Links */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Globe size={16} />
                <a href={`https://${brandProfile.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary flex items-center gap-1">
                  <span>{brandProfile.website}</span>
                  <ExternalLink size={12} />
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Facebook size={16} />
                <a href={brandProfile.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-primary flex items-center gap-1">
                  <span>Facebook</span>
                  <ExternalLink size={12} />
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Instagram size={16} />
                <a href={`https://instagram.com/${brandProfile.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary flex items-center gap-1">
                  <span>{brandProfile.instagram}</span>
                  <ExternalLink size={12} />
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Youtube size={16} />
                <a href={brandProfile.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-primary flex items-center gap-1">
                  <span>YouTube</span>
                  <ExternalLink size={12} />
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail size={16} />
                <span>{user?.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone size={16} />
                <span>{user?.phone}</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="btn btn-outline"
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>
      
      {/* Company Information */}
      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Company Information</h2>
        
        {isEditing ? (
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Brand Name</label>
                <input
                  type="text"
                  className="input"
                  value={brandProfile.brandName}
                  onChange={(e) => setBrandProfile(prev => ({ ...prev, brandName: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Registered Name</label>
                <input
                  type="text"
                  className="input"
                  value={brandProfile.registeredName}
                  onChange={(e) => setBrandProfile(prev => ({ ...prev, registeredName: e.target.value }))}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Website</label>
                <input
                  type="url"
                  className="input"
                  value={brandProfile.website}
                  onChange={(e) => setBrandProfile(prev => ({ ...prev, website: e.target.value }))}
                  placeholder="www.example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Instagram</label>
                <input
                  type="text"
                  className="input"
                  value={brandProfile.instagram}
                  onChange={(e) => setBrandProfile(prev => ({ ...prev, instagram: e.target.value }))}
                  placeholder="@yourbrand"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Facebook</label>
                <input
                  type="url"
                  className="input"
                  value={brandProfile.facebook}
                  onChange={(e) => setBrandProfile(prev => ({ ...prev, facebook: e.target.value }))}
                  placeholder="https://facebook.com/yourbrand"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">YouTube</label>
                <input
                  type="url"
                  className="input"
                  value={brandProfile.youtube}
                  onChange={(e) => setBrandProfile(prev => ({ ...prev, youtube: e.target.value }))}
                  placeholder="https://youtube.com/@yourbrand"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">About</label>
              <textarea
                className="input min-h-[100px]"
                value={brandProfile.about}
                onChange={(e) => setBrandProfile(prev => ({ ...prev, about: e.target.value }))}
                placeholder="Tell creators about your brand..."
              />
            </div>
            
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
              >
                Save Changes
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">About</h3>
              <p className="mt-1">{brandProfile.about}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Location</h3>
              <div className="flex items-center gap-2 mt-1">
                <MapPin size={16} className="text-muted-foreground" />
                <span>{brandProfile.location}</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Industry</h3>
              <p className="mt-1">{brandProfile.industry}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Founded</h3>
              <p className="mt-1">{brandProfile.founded}</p>
            </div>
          </div>
        )}
      </div>
      
      {/* Campaign Posts Section */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Campaign Posts</h2>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar size={16} />
            <span>All Time</span>
          </div>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : campaigns.length > 0 ? (
          <div className="space-y-4">
            {campaigns.map((campaign) => (
              <div key={campaign.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold">{campaign.campaignName}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        campaign.status === 'completed' ? 'bg-green-100 text-green-800' :
                        campaign.status === 'active' ? 'bg-blue-100 text-blue-800' :
                        campaign.status === 'pending_approval' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {campaign.status.replace('_', ' ').toUpperCase()}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        campaign.campaignType === 'paid' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
                      }`}>
                        {campaign.campaignType === 'paid' ? 'Paid' : 'Barter'}
                      </span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">{campaign.productDescription}</p>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        <span>{new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users size={12} />
                        <span>{campaign.creators?.length || 0} creator(s)</span>
                      </div>
                      {campaign.campaignType === 'paid' && campaign.paymentAmount && (
                        <div className="flex items-center gap-1">
                          <span>₹{campaign.paymentAmount.toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <button className="btn btn-outline btn-sm">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
              <Building2 className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No campaigns yet</h3>
            <p className="text-muted-foreground mb-4">Create your first campaign to get started with influencer marketing.</p>
            <a href="/brand/post" className="btn btn-primary">
              <Plus className="h-4 w-4 mr-2" />
              Create Campaign
            </a>
          </div>
        )}
      </div>
      
      {/* Brand Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-medium">Total Campaigns</h3>
              <p className="text-2xl font-bold mt-1">{campaigns.length}</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-2">All time</p>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium">Creators Engaged</h3>
              <p className="text-2xl font-bold mt-1">
                {campaigns.reduce((total, campaign) => total + (campaign.creators?.length || 0), 0)}
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-2">Across all campaigns</p>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-yellow-100 rounded-full flex items-center justify-center">
              <Star className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <h3 className="font-medium">Average Rating</h3>
              <p className="text-2xl font-bold mt-1">4.8</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-2">From creator reviews</p>
        </div>
      </div>
      
      {/* Verification Status */}
      <div className="card border-l-4 border-success">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium">Account Verification</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Your account is fully verified
            </p>
          </div>
          <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full font-medium">
            Verified
          </span>
        </div>
      </div>

      {/* Create New Brand Modal */}
      {showCreateBrandModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-lg max-w-2xl w-full">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-semibold">Create New Brand</h3>
              <button
                onClick={() => setShowCreateBrandModal(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6">
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Brand Name</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Enter brand name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Registered Name</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Enter registered company name"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Website</label>
                    <input
                      type="url"
                      className="input"
                      placeholder="www.example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Industry</label>
                    <select className="input">
                      <option value="">Select Industry</option>
                      <option value="fashion">Fashion & Apparel</option>
                      <option value="beauty">Beauty & Cosmetics</option>
                      <option value="technology">Technology</option>
                      <option value="food">Food & Beverage</option>
                      <option value="fitness">Fitness & Health</option>
                      <option value="travel">Travel & Lifestyle</option>
                      <option value="automotive">Automotive</option>
                      <option value="home">Home & Garden</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Facebook</label>
                    <input
                      type="url"
                      className="input"
                      placeholder="https://facebook.com/yourbrand"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Instagram</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="@yourbrand"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">YouTube</label>
                  <input
                    type="url"
                    className="input"
                    placeholder="https://youtube.com/@yourbrand"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">About Brand</label>
                  <textarea
                    className="input min-h-[100px]"
                    placeholder="Tell creators about your brand..."
                  />
                </div>
              </form>
            </div>
            
            <div className="flex items-center justify-end gap-3 p-6 border-t">
              <button
                onClick={() => setShowCreateBrandModal(false)}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  toast.success('New brand created successfully!');
                  setShowCreateBrandModal(false);
                }}
                className="btn btn-primary"
              >
                Create Brand
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandProfile;
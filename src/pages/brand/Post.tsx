import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { useCampaignStore } from '../../stores/campaign';
import { useAuthStore } from '../../stores/auth';
import { Film, DollarSign, Box, Calendar, MapPin, Plus, Edit3, Trash2, Users, Send, Search, X } from 'lucide-react';

type FormData = {
  campaignName: string;
  campaignType: 'paid' | 'barter';
  brandName: string;
  paymentAmount: number;
  productName: string;
  productLink: string;
  productDescription: string;
  videoType: 'open_box' | 'product_review' | 'transformation';
  videoInputs: string;
  startDate: string;
  endDate: string;
  state: string;
  location: string;
};

interface Creator {
  id: string;
  name: string;
  instagramHandle: string;
  followers: number;
  category: string;
  location: string;
  avatar?: string;
}

// Mock creators data
const mockCreators: Creator[] = [
  {
    id: 'creator-1',
    name: 'Sarah Johnson',
    instagramHandle: '@sarahjohnson',
    followers: 125000,
    category: 'Beauty & Lifestyle',
    location: 'Los Angeles, CA',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'creator-2',
    name: 'Mike Chen',
    instagramHandle: '@mikechen',
    followers: 89000,
    category: 'Tech Reviews',
    location: 'San Francisco, CA',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'creator-3',
    name: 'Emma Davis',
    instagramHandle: '@emmadavis',
    followers: 220000,
    category: 'Fashion',
    location: 'New York, NY',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'creator-4',
    name: 'Alex Rodriguez',
    instagramHandle: '@alexrodriguez',
    followers: 156000,
    category: 'Fitness & Health',
    location: 'Miami, FL',
    avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'creator-5',
    name: 'Jessica Park',
    instagramHandle: '@jessicapark',
    followers: 98000,
    category: 'Food & Cooking',
    location: 'Chicago, IL',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  }
];

const BrandPost = () => {
  const { user } = useAuthStore();
  const { createCampaign, getCampaignsByBrand, updateCampaignData, deleteCampaign } = useCampaignStore();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'new' | 'created'>('new');
  const [showCreatorModal, setShowCreatorModal] = useState(false);
  const [selectedCreators, setSelectedCreators] = useState<string[]>([]);
  const [creatorSearchTerm, setCreatorSearchTerm] = useState('');
  const [editingCampaign, setEditingCampaign] = useState<any>(null);
  const [userCampaigns, setUserCampaigns] = useState<any[]>([]);
  
  const { register, handleSubmit, watch, formState: { errors }, reset, setValue } = useForm<FormData>({
    defaultValues: {
      campaignType: 'paid',
      brandName: user?.name || '',
      paymentAmount: 1000,
      videoType: 'product_review',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    }
  });
  
  const campaignType = watch('campaignType');

  useEffect(() => {
    loadUserCampaigns();
  }, []);

  const loadUserCampaigns = async () => {
    if (user?.id) {
      try {
        const userCampaignsData = await getCampaignsByBrand(user.id);
        setUserCampaigns(userCampaignsData);
      } catch (error) {
        console.error('Failed to load campaigns:', error);
      }
    }
  };
  
  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    
    try {
      const campaignData = {
        ...data,
        brandId: user?.id,
        brandName: user?.name,
        status: 'draft' as const,
        creators: selectedCreators.map(id => ({
          id,
          name: mockCreators.find(c => c.id === id)?.name || '',
          status: 'draft' as const
        }))
      };
      
      if (editingCampaign) {
        await updateCampaignData(editingCampaign.id, campaignData);
        toast.success('Campaign updated successfully!');
        setEditingCampaign(null);
      } else {
        await createCampaign(campaignData);
        toast.success('Campaign created successfully!');
      }
      
      reset();
      setSelectedCreators([]);
      loadUserCampaigns();
      setActiveTab('created');
    } catch (error) {
      toast.error(editingCampaign ? 'Failed to update campaign' : 'Failed to create campaign');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditCampaign = (campaign: any) => {
    setEditingCampaign(campaign);
    setActiveTab('new');
    
    // Populate form with campaign data
    setValue('campaignName', campaign.campaignName);
    setValue('campaignType', campaign.campaignType);
    setValue('brandName', campaign.brandName);
    setValue('paymentAmount', campaign.paymentAmount || 0);
    setValue('productName', campaign.productName);
    setValue('productLink', campaign.productLink || '');
    setValue('productDescription', campaign.productDescription);
    setValue('videoType', campaign.videoType);
    setValue('videoInputs', campaign.videoInputs || '');
    setValue('startDate', campaign.startDate);
    setValue('endDate', campaign.endDate);
    setValue('state', campaign.state || '');
    setValue('location', campaign.location || '');
    
    // Set selected creators
    setSelectedCreators(campaign.creators?.map((c: any) => c.id) || []);
  };

  const handleDeleteCampaign = async (campaignId: string) => {
    if (window.confirm('Are you sure you want to delete this campaign?')) {
      try {
        await deleteCampaign(campaignId);
        toast.success('Campaign deleted successfully!');
        loadUserCampaigns();
      } catch (error) {
        toast.error('Failed to delete campaign');
      }
    }
  };

  const handlePostCampaign = async (campaignId: string) => {
    try {
      await updateCampaignData(campaignId, { status: 'pending_approval' });
      toast.success('Campaign submitted for approval! It will be reviewed by admin and then posted to the influencer marketplace.');
      loadUserCampaigns();
    } catch (error) {
      toast.error('Failed to post campaign');
    }
  };

  const filteredCreators = mockCreators.filter(creator =>
    creator.name.toLowerCase().includes(creatorSearchTerm.toLowerCase()) ||
    creator.instagramHandle.toLowerCase().includes(creatorSearchTerm.toLowerCase())
  );
  
  const cancelEdit = () => {
    setEditingCampaign(null);
    reset();
    setSelectedCreators([]);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold">Post</h2>
        <p className="text-muted-foreground mt-1">
          {activeTab === 'new' ? 'Create new campaigns and manage your content marketing' : 'Manage your created campaigns'}
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('new')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'new' 
              ? 'bg-background text-foreground shadow-sm' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          New
        </button>
        <button
          onClick={() => setActiveTab('created')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'created' 
              ? 'bg-background text-foreground shadow-sm' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Created ({userCampaigns.length})
        </button>
      </div>
      
      {activeTab === 'new' ? (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Campaign Details</h3>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="campaignName" className="block text-sm font-medium mb-1">
                Campaign Name
              </label>
              <input
                type="text"
                id="campaignName"
                className="input"
                placeholder="Enter campaign name"
                {...register('campaignName', { required: 'Campaign name is required' })}
              />
              {errors.campaignName && (
                <p className="text-destructive text-xs mt-1">{errors.campaignName.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="brandName" className="block text-sm font-medium mb-1">
                Brand Name
              </label>
              <input
                type="text"
                id="brandName"
                className="input"
                placeholder="Enter brand name"
                {...register('brandName', { required: 'Brand name is required' })}
              />
              {errors.brandName && (
                <p className="text-destructive text-xs mt-1">{errors.brandName.message}</p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Campaign Type</label>
              <div className="grid grid-cols-2 gap-4">
                <label className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${
                  campaignType === 'paid' 
                    ? 'bg-primary/10 border-primary' 
                    : 'hover:bg-muted'
                }`}>
                  <input
                    type="radio"
                    value="paid"
                    className="sr-only"
                    {...register('campaignType')}
                  />
                  <DollarSign className={`h-5 w-5 mr-2 ${
                    campaignType === 'paid' ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                  <div>
                    <p className={`font-medium ${
                      campaignType === 'paid' ? 'text-primary' : 'text-foreground'
                    }`}>
                      Paid Campaign
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Pay creators for their content
                    </p>
                  </div>
                </label>
                
                <label className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${
                  campaignType === 'barter' 
                    ? 'bg-secondary/10 border-secondary' 
                    : 'hover:bg-muted'
                }`}>
                  <input
                    type="radio"
                    value="barter"
                    className="sr-only"
                    {...register('campaignType')}
                  />
                  <Box className={`h-5 w-5 mr-2 ${
                    campaignType === 'barter' ? 'text-secondary' : 'text-muted-foreground'
                  }`} />
                  <div>
                    <p className={`font-medium ${
                      campaignType === 'barter' ? 'text-secondary' : 'text-foreground'
                    }`}>
                      Barter Campaign
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Exchange products for content
                    </p>
                  </div>
                </label>
              </div>
            </div>
            
            {campaignType === 'paid' && (
              <div>
                <label htmlFor="paymentAmount" className="block text-sm font-medium mb-1">
                  Payment Amount (₹)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <input
                    type="number"
                    id="paymentAmount"
                    min="1000"
                    step="100"
                    placeholder="Enter payment amount"
                    className="input pl-8"
                    {...register('paymentAmount', { 
                      required: campaignType === 'paid' ? 'Payment amount is required for paid campaigns' : false,
                      min: {
                        value: 1000,
                        message: 'Minimum payment amount is ₹1,000'
                      }
                    })}
                  />
                </div>
                {errors.paymentAmount && (
                  <p className="text-destructive text-xs mt-1">{errors.paymentAmount.message}</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Minimum payment amount: ₹1,000
                </p>
              </div>
            )}
          </div>
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Product Information</h3>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="productName" className="block text-sm font-medium mb-1">
                Product Name
              </label>
              <input
                type="text"
                id="productName"
                className="input"
                placeholder="Enter product name"
                {...register('productName', { required: 'Product name is required' })}
              />
              {errors.productName && (
                <p className="text-destructive text-xs mt-1">{errors.productName.message}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="productLink" className="block text-sm font-medium mb-1">
                Product Link (Optional)
              </label>
              <input
                type="url"
                id="productLink"
                className="input"
                placeholder="https://example.com/product"
                {...register('productLink')}
              />
            </div>
            
            <div>
              <label htmlFor="productDescription" className="block text-sm font-medium mb-1">
                Product Description
              </label>
              <textarea
                id="productDescription"
                rows={4}
                className="input min-h-[100px]"
                placeholder="Describe your product..."
                {...register('productDescription', { required: 'Product description is required' })}
              />
              {errors.productDescription && (
                <p className="text-destructive text-xs mt-1">{errors.productDescription.message}</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Content Requirements</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Video Type</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${
                  watch('videoType') === 'open_box' ? 'bg-primary/10 border-primary' : 'hover:bg-muted'
                }`}>
                  <input
                    type="radio"
                    value="open_box"
                    className="sr-only"
                    {...register('videoType')}
                  />
                  <Film className={`h-5 w-5 mr-2 ${
                    watch('videoType') === 'open_box' ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                  <span className="font-medium">Unboxing</span>
                </label>
                
                <label className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${
                  watch('videoType') === 'product_review' ? 'bg-primary/10 border-primary' : 'hover:bg-muted'
                }`}>
                  <input
                    type="radio"
                    value="product_review"
                    className="sr-only"
                    {...register('videoType')}
                  />
                  <Film className={`h-5 w-5 mr-2 ${
                    watch('videoType') === 'product_review' ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                  <span className="font-medium">Review</span>
                </label>
                
                <label className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${
                  watch('videoType') === 'transformation' ? 'bg-primary/10 border-primary' : 'hover:bg-muted'
                }`}>
                  <input
                    type="radio"
                    value="transformation"
                    className="sr-only"
                    {...register('videoType')}
                  />
                  <Film className={`h-5 w-5 mr-2 ${
                    watch('videoType') === 'transformation' ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                  <span className="font-medium">Transformation</span>
                </label>
              </div>
            </div>
            
            <div>
              <label htmlFor="videoInputs" className="block text-sm font-medium mb-1">
                Video Requirements
              </label>
              <textarea
                id="videoInputs"
                rows={4}
                className="input min-h-[100px]"
                placeholder="Describe what you want creators to include in their videos..."
                {...register('videoInputs', { required: 'Video requirements are required' })}
              />
              {errors.videoInputs && (
                <p className="text-destructive text-xs mt-1">{errors.videoInputs.message}</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Campaign Schedule & Location</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium mb-1">
                Start Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input
                  type="date"
                  id="startDate"
                  className="input pl-10"
                  {...register('startDate', { required: 'Start date is required' })}
                />
              </div>
              {errors.startDate && (
                <p className="text-destructive text-xs mt-1">{errors.startDate.message}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="endDate" className="block text-sm font-medium mb-1">
                End Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input
                  type="date"
                  id="endDate"
                  className="input pl-10"
                  {...register('endDate', { required: 'End date is required' })}
                />
              </div>
              {errors.endDate && (
                <p className="text-destructive text-xs mt-1">{errors.endDate.message}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="state" className="block text-sm font-medium mb-1">
                State
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input
                  type="text"
                  id="state"
                  className="input pl-10"
                  placeholder="Enter state"
                  {...register('state', { required: 'State is required' })}
                />
              </div>
              {errors.state && (
                <p className="text-destructive text-xs mt-1">{errors.state.message}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="location" className="block text-sm font-medium mb-1">
                City
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input
                  type="text"
                  id="location"
                  className="input pl-10"
                  placeholder="Enter city"
                  {...register('location', { required: 'City is required' })}
                />
              </div>
              {errors.location && (
                <p className="text-destructive text-xs mt-1">{errors.location.message}</p>
              )}
            </div>
          </div>
        </div>
        
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Creator Selection</h3>
              <button
                type="button"
                onClick={() => setShowCreatorModal(true)}
                className="btn btn-outline btn-sm"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Creators
              </button>
            </div>
            
            {selectedCreators.length > 0 ? (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Selected Creators:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCreators.map(creatorId => {
                    const creator = mockCreators.find(c => c.id === creatorId);
                    return creator ? (
                      <div key={creatorId} className="flex items-center space-x-2 bg-muted px-3 py-2 rounded-lg">
                        <img 
                          src={creator.avatar} 
                          alt={creator.name}
                          className="h-6 w-6 rounded-full object-cover"
                        />
                        <span className="text-sm font-medium">{creator.name}</span>
                        <button
                          type="button"
                          onClick={() => setSelectedCreators(prev => prev.filter(id => id !== creatorId))}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No creators selected. Click "Add Creators" to select influencers for your campaign.</p>
            )}
          </div>

          <div className="flex justify-end space-x-4">
            {editingCampaign && (
              <button
                type="button"
                onClick={cancelEdit}
                className="btn btn-outline"
              >
                Cancel Edit
              </button>
            )}
            <button
              type="submit"
              className="btn btn-primary min-w-[120px]"
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : editingCampaign ? 'Update Campaign' : 'Create Campaign'}
            </button>
          </div>
        </form>
      ) : (
        /* Created Campaigns Tab */
        <div className="space-y-6">
          {userCampaigns.length === 0 ? (
            <div className="text-center py-12">
              <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
                <Film className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No campaigns created yet</h3>
              <p className="text-muted-foreground mb-4">Create your first campaign to get started with influencer marketing.</p>
              <button
                onClick={() => setActiveTab('new')}
                className="btn btn-primary"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Campaign
              </button>
            </div>
          ) : (
            <div className="grid gap-6">
              {userCampaigns.map((campaign) => (
                <div key={campaign.id} className="card">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold">{campaign.campaignName}</h3>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          campaign.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                          campaign.status === 'pending_approval' ? 'bg-blue-100 text-blue-800' :
                          campaign.status === 'approved' ? 'bg-green-100 text-green-800' :
                          campaign.status === 'active' ? 'bg-purple-100 text-purple-800' :
                          campaign.status === 'completed' ? 'bg-gray-100 text-gray-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {campaign.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground mb-4">
                        <div>
                          <span className="font-medium">Type:</span> {campaign.campaignType === 'paid' ? 'Paid' : 'Barter'}
                        </div>
                        <div>
                          <span className="font-medium">Product:</span> {campaign.productName}
                        </div>
                        <div>
                          <span className="font-medium">Video Type:</span> {campaign.videoType.replace('_', ' ')}
                        </div>
                        <div>
                          <span className="font-medium">Creators:</span> {campaign.creators?.length || 0}
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4">{campaign.productDescription}</p>
                      
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3" />
                          <span>{campaign.location}, {campaign.state}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setShowCreatorModal(true)}
                        className="btn btn-outline btn-sm"
                        title="Add Creators"
                      >
                        <Users className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEditCampaign(campaign)}
                        className="btn btn-outline btn-sm"
                        title="Edit Campaign"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handlePostCampaign(campaign.id)}
                        className={`btn btn-sm ${
                          campaign.status === 'draft' ? 'btn-primary' : 
                          campaign.status === 'pending_approval' || campaign.status === 'approved' || campaign.status === 'active' ? 'btn-outline opacity-50' :
                          'btn-primary'
                        }`}
                        title={
                          campaign.status === 'pending_approval' ? 'Campaign is pending admin approval' :
                          campaign.status === 'approved' ? 'Campaign is approved and live' :
                          campaign.status === 'active' ? 'Campaign is currently active' :
                          'Submit campaign for approval'
                        }
                        disabled={campaign.status === 'pending_approval' || campaign.status === 'approved' || campaign.status === 'active'}
                      >
                        <Send className="h-4 w-4 mr-1" />
                        {campaign.status === 'pending_approval' ? 'Pending' :
                         campaign.status === 'approved' ? 'Live' :
                         campaign.status === 'active' ? 'Active' :
                         'Post'}
                      </button>
                      <button
                        onClick={() => handleDeleteCampaign(campaign.id)}
                        className="btn btn-outline btn-sm text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        title="Delete Campaign"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Creator Selection Modal */}
      {showCreatorModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-lg max-w-4xl w-full max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-semibold">Select Creators</h3>
              <button
                onClick={() => setShowCreatorModal(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search creators..."
                  value={creatorSearchTerm}
                  onChange={(e) => setCreatorSearchTerm(e.target.value)}
                  className="input pl-10"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
                {filteredCreators.map((creator) => (
                  <div
                    key={creator.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      selectedCreators.includes(creator.id) ? 'border-primary bg-primary/5' : 'hover:bg-muted'
                    }`}
                    onClick={() => {
                      setSelectedCreators(prev =>
                        prev.includes(creator.id)
                          ? prev.filter(id => id !== creator.id)
                          : [...prev, creator.id]
                      );
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <img
                        src={creator.avatar}
                        alt={creator.name}
                        className="h-12 w-12 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{creator.name}</h4>
                        <p className="text-sm text-muted-foreground">{creator.instagramHandle}</p>
                        <p className="text-xs text-muted-foreground">{creator.category}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                      <span>{creator.followers.toLocaleString()} followers</span>
                      <span>{creator.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center justify-between p-6 border-t">
              <div className="text-sm text-muted-foreground">
                {selectedCreators.length} creator{selectedCreators.length !== 1 ? 's' : ''} selected
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowCreatorModal(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowCreatorModal(false)}
                  className="btn btn-primary"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandPost;
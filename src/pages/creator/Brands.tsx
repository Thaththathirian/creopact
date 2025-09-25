import { useState, useEffect } from 'react';
import { useAuthStore } from '../../stores/auth';
import { useCampaignStore, Campaign } from '../../stores/campaign';
import CampaignCard from '../../components/common/CampaignCard';
import { Loader, Filter } from 'lucide-react';
import { toast } from 'react-hot-toast';

type TabType = 'all' | 'requests' | 'my-requests';

const CreatorBrands = () => {
  const { user } = useAuthStore();
  const { getCampaigns } = useCampaignStore();
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [myCampaigns, setMyCampaigns] = useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: 'all',
  });
  
  useEffect(() => {
    const loadCampaigns = async () => {
      setIsLoading(true);
      try {
        const allCampaigns = await getCampaigns();
        setCampaigns(allCampaigns);
        // Filter campaigns where this creator has shown interest
        const myRequests = allCampaigns.filter(campaign => 
          campaign.creators?.some(creator => 
            creator.id === user?.id && 
            ['pending_approval', 'approved', 'active'].includes(creator.status)
          )
        );
        setMyCampaigns(myRequests);
      } catch (error) {
        toast.error('Failed to load campaigns');
      } finally {
        setIsLoading(false);
      }
    };
    
    loadCampaigns();
  }, [getCampaigns, user?.id]);
  
  const filteredCampaigns = campaigns.filter(campaign => {
    if (activeTab === 'requests') {
      return campaign.status === 'pending_approval';
    } else if (activeTab === 'my-requests') {
      return myCampaigns.includes(campaign);
    }
    
    let matches = true;
    
    if (filters.type !== 'all') {
      matches = matches && campaign.campaignType === filters.type;
    }
    return matches;
  });
  
  const handleShowInterest = async (campaignId: string) => {
    try {
      // In a real app, this would send an API request to apply for the campaign
      const campaign = campaigns.find(c => c.id === campaignId);
      if (!campaign) return;
      
      // Add creator to campaign's creators list
      const updatedCampaign = {
        ...campaign,
        creators: [
          ...(campaign.creators || []),
          { id: user?.id || '', name: user?.name || '', status: 'pending_approval' }
        ]
      };
      
      // Update local state
      setCampaigns(prev => prev.map(c => c.id === campaignId ? updatedCampaign : c));
      setMyCampaigns(prev => [...prev, updatedCampaign]);
      
      toast.success('Interest shown successfully!');
    } catch (error) {
      toast.error('Failed to show interest');
    }
  };
  
  const handleReject = async (campaignId: string) => {
    try {
      toast.success('Campaign rejected');
      // In a real app, this would update the campaign status
    } catch (error) {
      toast.error('Failed to reject campaign');
    }
  };
  
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold">Brand Campaigns</h2>
        
        <div className="flex items-center space-x-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('all')}
            className={`btn ${
              activeTab === 'all' 
                ? 'btn-primary' 
                : 'btn-outline'
            }`}
          >
            Available Campaigns
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`btn ${
              activeTab === 'requests' 
                ? 'btn-primary' 
                : 'btn-outline'
            }`}
          >
            Brand Requests
          </button>
          <button
            onClick={() => setActiveTab('my-requests')}
            className={`btn ${
              activeTab === 'my-requests' 
                ? 'btn-primary' 
                : 'btn-outline'
            }`}
          >
            My Requests
          </button>
        </div>
      </div>
      
      {activeTab === 'all' && (
        <div className="flex flex-wrap gap-4 p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center gap-2">
            <Filter size={20} className="text-muted-foreground" />
            <span className="text-sm font-medium">Filters:</span>
          </div>
          
          <select
            value={filters.type}
            onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
            className="input max-w-[200px]"
          >
            <option value="all">All Types</option>
            <option value="paid">Paid</option>
            <option value="barter">Barter</option>
          </select>
        </div>
      )}
      
      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : filteredCampaigns.length > 0 ? (
        <div className="grid gap-4">
          {filteredCampaigns.map(campaign => (
            <CampaignCard key={campaign.id} campaign={campaign}
              onAccept={activeTab === 'all' ? handleShowInterest : undefined}
              onReject={activeTab === 'all' ? handleReject : undefined}
              onViewDetails={(id) => console.log('View details', id)} 
              showActions={activeTab === 'all'}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-muted/30 rounded-lg">
          <p className="text-muted-foreground">
            {activeTab === 'all' 
              ? 'No campaigns available at the moment' 
              : activeTab === 'requests'
              ? 'No brand requests at the moment'
              : 'No campaign requests yet'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default CreatorBrands;
import { useState, useEffect } from 'react';
import { useAuthStore } from '../../stores/auth';
import { useCampaignStore, Campaign } from '../../stores/campaign';
import CampaignCard from '../../components/common/CampaignCard';
import CampaignDetailsModal from '../../components/common/CampaignDetailsModal';
import CampaignTimelineModal from '../../components/common/CampaignTimelineModal';
import { Loader, Filter } from 'lucide-react';

const BrandCampaigns = () => {
  const { user } = useAuthStore();
  const { getCampaignsByBrand } = useCampaignStore();
  const [campaigns, setCampaigns] = useState([]);
  const [activeTab, setActiveTab] = useState('active');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTimelineModalOpen, setIsTimelineModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    type: 'all',
    status: 'all',
  });
  
  useEffect(() => {
    const loadCampaigns = async () => {
      setIsLoading(true);
      try {
        if (user?.id) {
          const brandCampaigns = await getCampaignsByBrand(user.id);
          setCampaigns(brandCampaigns);
        }
      } catch (error) {
        console.error('Failed to load campaigns:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadCampaigns();
  }, [user?.id, getCampaignsByBrand, selectedCampaign]); // Refresh when campaign updates
  
  const filteredCampaigns = campaigns.filter(campaign => {
    if (activeTab === 'active') {
      return ['active', 'script_confirmation', 'product_dispatched', 'product_received', 'shoot_started', 'store_visited', 'shoot_completed', 'video_uploaded', 'feedback_given'].includes(campaign.status);
    } else {
      return ['completed', 'rejected'].includes(campaign.status);
    }
  }).filter(campaign => {
    let matches = true;
    
    if (filters.type !== 'all') {
      matches = matches && campaign.campaignType === filters.type;
    }
    
    if (filters.status !== 'all') {
      matches = matches && campaign.status === filters.status;
    }
    
    return matches;
  });
  
  const handleViewDetails = (campaignId: string) => {
    const campaign = campaigns.find(c => c.id === campaignId);
    if (campaign) {
      setSelectedCampaign(campaign);
      setIsModalOpen(true);
    }
  };

  const handleViewTimeline = (campaignId: string) => {
    const campaign = campaigns.find(c => c.id === campaignId);
    if (campaign) {
      setSelectedCampaign(campaign);
      setIsTimelineModalOpen(true);
    }
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCampaign(null);
  };
  const handleCloseTimelineModal = () => {
    setIsTimelineModalOpen(false);
    setSelectedCampaign(null);
  };

  return (
    <>
      <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold">My Campaigns</h2>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveTab('active')}
            className={`btn ${
              activeTab === 'active' 
                ? 'btn-primary' 
                : 'btn-outline'
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`btn ${
              activeTab === 'completed' 
                ? 'btn-primary' 
                : 'btn-outline'
            }`}
          >
            Completed
          </button>
        </div>
      </div>
      
      {activeTab === 'active' && (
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
          
          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
            className="input max-w-[200px]"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="script_confirmation">Script Confirmation</option>
            <option value="product_dispatched">Product Dispatched</option>
            <option value="product_received">Product Received</option>
            <option value="shoot_started">Shoot Started</option>
            <option value="store_visited">Store Visited</option>
            <option value="shoot_completed">Shoot Completed</option>
            <option value="video_uploaded">Video Uploaded</option>
            <option value="feedback_given">Feedback Given</option>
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
            <CampaignCard
              key={campaign.id}
              campaign={campaign}
              onViewDetails={handleViewDetails}
              onViewTimeline={handleViewTimeline}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-muted/30 rounded-lg">
          <p className="text-muted-foreground">
            {activeTab === 'active' 
              ? 'No active campaigns'
              : 'No completed campaigns'
            }
          </p>
          <a href="/brand/post" className="btn btn-primary mt-4">
            Create Campaign
          </a>
        </div>
      )}
      </div>

      <CampaignDetailsModal
        campaign={selectedCampaign}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
      <CampaignTimelineModal
        campaign={selectedCampaign}
        isOpen={isTimelineModalOpen}
        onClose={handleCloseTimelineModal}
      />
    </>
  );
};

export default BrandCampaigns;
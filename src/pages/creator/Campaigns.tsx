import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/auth';
import { useCampaignStore, Campaign } from '../../stores/campaign';
import CampaignCard from '../../components/common/CampaignCard';
import CreatorCampaignTimelineModal from '../../components/common/CreatorCampaignTimelineModal';
import CommentModal from '../../components/common/CommentModal';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Loader } from 'lucide-react';

const CreatorCampaigns = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { getCampaignsByCreator } = useCampaignStore();
  const [campaigns, setCampaigns] = useState([]);
  const [activeTab, setActiveTab] = useLocalStorage('creator-campaigns-active-tab', 'ongoing');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [isTimelineModalOpen, setIsTimelineModalOpen] = useState(false);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [commentCampaign, setCommentCampaign] = useState<Campaign | null>(null);
  
  useEffect(() => {
    const loadCampaigns = async () => {
      setIsLoading(true);
      try {
        if (user?.id) {
          const userCampaigns = await getCampaignsByCreator(user.id);
          setCampaigns(userCampaigns);
        }
      } catch (error) {
        console.error('Failed to load campaigns:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadCampaigns();
  }, [user?.id, getCampaignsByCreator, selectedCampaign]); // Refresh when campaign updates
  
  const filteredCampaigns = campaigns.filter(campaign => {
    if (activeTab === 'ongoing') {
      return ['active', 'script_confirmation', 'product_dispatched', 'product_received', 'shoot_started', 'video_uploaded', 'feedback_given'].includes(campaign.status);
    } else {
      return ['completed', 'rejected'].includes(campaign.status);
    }
  });

  const handleViewTimeline = (campaignId: string) => {
    const campaign = campaigns.find(c => c.id === campaignId);
    if (campaign) {
      setSelectedCampaign(campaign);
      setIsTimelineModalOpen(true);
    }
  };

  const handleViewDetails = (campaignId: string) => {
    navigate(`/creator/campaigns/details/${campaignId}`);
  };

  const handleComment = (campaignId: string) => {
    const campaign = campaigns.find(c => c.id === campaignId);
    if (campaign) {
      setCommentCampaign(campaign);
      setShowCommentModal(true);
    }
  };

  const handleCloseTimelineModal = () => {
    setIsTimelineModalOpen(false);
    setSelectedCampaign(null);
  };
  
  return (
    <>
      <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">My Campaigns</h2>
        
        <div className="flex bg-muted rounded-lg p-1">
          <button
            onClick={() => setActiveTab('ongoing')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'ongoing'
                ? 'bg-white text-primary shadow'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Ongoing
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'completed'
                ? 'bg-white text-primary shadow'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Completed
          </button>
        </div>
      </div>
      
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : filteredCampaigns.length > 0 ? (
        <div className="space-y-4">
          {filteredCampaigns.map(campaign => (
            <CampaignCard
              key={campaign.id}
              campaign={campaign}
              onViewDetails={handleViewDetails}
              onViewTimeline={handleViewTimeline}
              onComment={handleComment}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-muted/30 rounded-lg">
          <p className="text-muted-foreground">
            {activeTab === 'ongoing'
              ? 'No ongoing campaigns'
              : 'No completed campaigns'}
          </p>
          <a href="/creator/brands" className="btn btn-primary mt-4">
            Browse Campaigns
          </a>
        </div>
      )}
    </div>

      <CreatorCampaignTimelineModal
        campaign={selectedCampaign}
        isOpen={isTimelineModalOpen}
        onClose={handleCloseTimelineModal}
      />

      <CommentModal
        campaign={commentCampaign}
        isOpen={showCommentModal}
        onClose={() => {
          setShowCommentModal(false);
          setCommentCampaign(null);
        }}
      />
    </>
  );
};

export default CreatorCampaigns;
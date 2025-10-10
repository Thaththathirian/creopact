import { useState } from 'react';
import { Campaign } from '../../stores/campaign';
import { clsx } from 'clsx';
import { Calendar, Clock, MapPin, Tag, ChevronDown, ChevronUp, MessageSquare, IndianRupee, MessageCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface CampaignCardProps {
  campaign: Campaign;
  showActions?: boolean;
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
  onViewDetails?: (id: string) => void;
  onViewTimeline?: (id: string) => void;
  onComment?: (id: string) => void;
}

const CampaignCard = ({ 
  campaign, 
  showActions = true,
  onAccept, 
  onReject, 
  onViewDetails,
  onViewTimeline,
  onComment
}: CampaignCardProps) => {
  const [expanded, setExpanded] = useState(false);
  
  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { color: string; label: string }> = {
      draft: { color: 'bg-gray-200 text-gray-800', label: 'Draft' },
      pending_approval: { color: 'bg-yellow-100 text-yellow-800', label: 'Pending Approval' },
      approved: { color: 'bg-green-100 text-green-800', label: 'Approved' },
      active: { color: 'bg-blue-100 text-blue-800', label: 'Active' },
      script_confirmation: { color: 'bg-purple-100 text-purple-800', label: 'Script Confirmation' },
      product_dispatched: { color: 'bg-indigo-100 text-indigo-800', label: 'Product Dispatched' },
      product_received: { color: 'bg-cyan-100 text-cyan-800', label: 'Product Received' },
      shoot_started: { color: 'bg-teal-100 text-teal-800', label: 'Shoot Started' },
      store_visited: { color: 'bg-blue-100 text-blue-800', label: 'Store Visited' },
      shoot_completed: { color: 'bg-emerald-100 text-emerald-800', label: 'Shoot Completed' },
      video_uploaded: { color: 'bg-lime-100 text-lime-800', label: 'Video Uploaded' },
      feedback_given: { color: 'bg-amber-100 text-amber-800', label: 'Feedback Given' },
      completed: { color: 'bg-green-100 text-green-800', label: 'Completed' },
      rejected: { color: 'bg-red-100 text-red-800', label: 'Rejected' }
    };
    
    const { color, label } = statusMap[status] || { color: 'bg-gray-200 text-gray-800', label: status };
    
    return (
      <span className={`${color} text-xs px-2 py-1 rounded-full font-medium`}>
        {label}
      </span>
    );
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };
  
  return (
    <div 
      className={clsx(
        "card border-l-4 cursor-pointer hover:shadow-md transition-shadow",
        {
          'border-l-primary': campaign.campaignType === 'paid',
          'border-l-secondary': campaign.campaignType === 'barter',
        }
      )}
      onClick={() => onViewTimeline?.(campaign.id)}
    >
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            {getStatusBadge(campaign.status)}
            <span className={clsx(
              "text-xs px-2 py-1 rounded-full font-medium",
              campaign.campaignType === 'paid' 
                ? "bg-primary/10 text-primary" 
                : "bg-secondary/10 text-secondary"
            )}>
              {campaign.campaignType === 'paid' ? 'Paid' : 'Barter'}
            </span>
            {campaign.shootType && (
              <span className="text-xs px-2 py-1 rounded-full font-medium bg-blue-100 text-blue-700">
                {campaign.shootType === 'store_visit' ? '🏪 Store' : '🏠 Home'}
              </span>
            )}
          </div>
          
          <h3 className="text-lg font-semibold">{campaign.campaignName}</h3>
          <p className="text-sm text-muted-foreground mt-1">{campaign.brandName}</p>
        </div>
        
        <button 
          onClick={() => setExpanded(!expanded)}
          className="text-gray-400 hover:text-gray-600"
        >
          {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>
      
      <div className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
        <div className="flex items-center text-muted-foreground">
          <Tag size={16} className="mr-2" />
          <span>{campaign.productName}</span>
        </div>
        
        {campaign.campaignType === 'paid' && campaign.paymentAmount && (
          <div className="flex items-center text-muted-foreground">
            <IndianRupee size={16} className="mr-2" />
            <span>₹{campaign.paymentAmount.toLocaleString()}</span>
          </div>
        )}
        
        <div className="flex items-center text-muted-foreground">
          <Calendar size={16} className="mr-2" />
          <span>{formatDate(campaign.startDate)}</span>
        </div>
        
        {campaign.location && (
          <div className="flex items-center text-muted-foreground">
            <MapPin size={16} className="mr-2" />
            <span>{campaign.location}</span>
          </div>
        )}
        
        <div className="flex items-center text-muted-foreground">
          <Clock size={16} className="mr-2" />
          <span>{formatDate(campaign.endDate)}</span>
        </div>
      </div>
      
      {expanded && (
        <div className="mt-4 pt-4 border-t text-sm">
          <h4 className="font-medium mb-2">Product Description:</h4>
          <p className="text-muted-foreground mb-3">{campaign.productDescription}</p>
          
          {campaign.videoInputs && (
            <>
              <h4 className="font-medium mb-2">Video Requirements:</h4>
              <p className="text-muted-foreground">{campaign.videoInputs}</p>
            </>
          )}
          
          <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare size={16} className="text-primary" />
                <span className="text-sm font-medium">Campaign Manager Support</span>
              </div>
              <button
                onClick={() => toast.success('Campaign Manager will contact you within 24 hours')}
                className="text-xs text-primary hover:underline"
              >
                Contact CM
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Need help? Your Campaign Manager will respond within 24 hours
            </p>
          </div>
        </div>
      )}
      
      {showActions && (
        <div className="mt-4 pt-4 border-t flex flex-wrap gap-2" onClick={(e) => e.stopPropagation()}>
          <button 
            onClick={() => onViewDetails?.(campaign.id)}
            className="btn btn-outline text-xs"
          >
            View Details
          </button>
          
          {onViewTimeline && (
            <button 
              onClick={() => onViewTimeline(campaign.id)}
              className="btn btn-primary text-xs"
            >
              View Timeline
            </button>
          )}
          
          {onComment && (
            <button 
              onClick={() => onComment(campaign.id)}
              className="btn btn-outline text-xs flex items-center gap-1"
            >
              <MessageCircle size={14} />
              Comment
            </button>
          )}
          
          {onAccept && (
            <button 
              onClick={() => onAccept(campaign.id)}
              className="btn btn-primary text-xs"
            >
              Interested
            </button>
          )}
          
          {onReject && (
            <button 
              onClick={() => onReject(campaign.id)}
              className="btn btn-outline text-destructive border-destructive text-xs hover:bg-destructive hover:text-white"
            >
              Reject
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default CampaignCard;
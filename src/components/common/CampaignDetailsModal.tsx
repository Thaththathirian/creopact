import { useState } from 'react';
import { Campaign } from '../../stores/campaign';
import { X, Calendar, MapPin, Tag, User, Clock, MessageSquare, Eye, Heart, Share2, IndianRupee } from 'lucide-react';
import { clsx } from 'clsx';

interface CampaignDetailsModalProps {
  campaign: Campaign | null;
  isOpen: boolean;
  onClose: () => void;
}

const CampaignDetailsModal = ({ campaign, isOpen, onClose }: CampaignDetailsModalProps) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'creators' | 'analytics'>('overview');

  if (!isOpen || !campaign) return null;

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
      video_uploaded: { color: 'bg-lime-100 text-lime-800', label: 'Video Uploaded' },
      feedback_given: { color: 'bg-amber-100 text-amber-800', label: 'Feedback Given' },
      completed: { color: 'bg-green-100 text-green-800', label: 'Completed' },
      rejected: { color: 'bg-red-100 text-red-800', label: 'Rejected' }
    };
    
    const { color, label } = statusMap[status] || { color: 'bg-gray-200 text-gray-800', label: status };
    
    return (
      <span className={`${color} text-xs px-3 py-1 rounded-full font-medium`}>
        {label}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Campaign Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold">{campaign.campaignName}</h2>
          <p className="text-muted-foreground mt-1">{campaign.brandName}</p>
          <div className="flex items-center gap-3 mt-3">
            {getStatusBadge(campaign.status)}
            <span className={clsx(
              "text-xs px-3 py-1 rounded-full font-medium",
              campaign.campaignType === 'paid' 
                ? "bg-primary/10 text-primary" 
                : "bg-secondary/10 text-secondary"
            )}>
              {campaign.campaignType === 'paid' ? 'Paid Campaign' : 'Barter Campaign'}
            </span>
          </div>
        </div>
      </div>

      {/* Campaign Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-2">
              Product Information
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Tag size={16} className="text-muted-foreground" />
                <span className="font-medium">{campaign.productName}</span>
              </div>
              {campaign.campaignType === 'paid' && campaign.paymentAmount && (
                <div className="flex items-center gap-2">
                  <IndianRupee size={16} className="text-muted-foreground" />
                  <span className="font-medium">₹{campaign.paymentAmount.toLocaleString()}</span>
                </div>
              )}
              {campaign.productLink && (
                <div>
                  <a 
                    href={campaign.productLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm"
                  >
                    View Product →
                  </a>
                </div>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-2">
              Timeline
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-muted-foreground" />
                <span className="text-sm">
                  <strong>Start:</strong> {formatDate(campaign.startDate)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-muted-foreground" />
                <span className="text-sm">
                  <strong>End:</strong> {formatDate(campaign.endDate)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-2">
              Location
            </h3>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-muted-foreground" />
              <span>{campaign.location}, {campaign.state}</span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-2">
              Video Type
            </h3>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-muted rounded-full text-sm font-medium">
                {campaign.videoType.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div>
        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
          Product Description
        </h3>
        <p className="text-sm leading-relaxed bg-muted/30 p-4 rounded-lg">
          {campaign.productDescription}
        </p>
      </div>

      {/* Video Requirements */}
      {campaign.videoInputs && (
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
            Video Requirements
          </h3>
          <p className="text-sm leading-relaxed bg-primary/5 p-4 rounded-lg border border-primary/10">
            {campaign.videoInputs}
          </p>
        </div>
      )}

      {/* Campaign Manager Support */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 p-4 rounded-lg border border-primary/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <MessageSquare size={20} className="text-primary" />
            </div>
            <div>
              <h4 className="font-medium">Campaign Manager Support</h4>
              <p className="text-sm text-muted-foreground">
                Get personalized assistance for this campaign
              </p>
            </div>
          </div>
          <button className="btn btn-primary text-sm">
            Contact CM
          </button>
        </div>
      </div>
    </div>
  );

  const renderCreatorsTab = () => (
    <div className="space-y-4">
      <h3 className="font-semibold">Applied Creators ({campaign.creators?.length || 0})</h3>
      
      {campaign.creators && campaign.creators.length > 0 ? (
        <div className="space-y-3">
          {campaign.creators.map((creator, index) => (
            <div key={creator.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-medium">{creator.name}</p>
                  <p className="text-sm text-muted-foreground">Creator ID: {creator.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {getStatusBadge(creator.status)}
                <button className="btn btn-outline text-xs">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 bg-muted/30 rounded-lg">
          <User size={48} className="mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground">No creators have applied yet</p>
        </div>
      )}
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="space-y-6">
      <h3 className="font-semibold">Campaign Analytics</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-muted/30 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Eye size={16} className="text-primary" />
            <span className="text-sm font-medium">Total Views</span>
          </div>
          <p className="text-2xl font-bold">12.5K</p>
          <p className="text-xs text-muted-foreground">+15% from last week</p>
        </div>
        
        <div className="bg-muted/30 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Heart size={16} className="text-red-500" />
            <span className="text-sm font-medium">Engagement</span>
          </div>
          <p className="text-2xl font-bold">8.2%</p>
          <p className="text-xs text-muted-foreground">Above average</p>
        </div>
        
        <div className="bg-muted/30 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Share2 size={16} className="text-green-500" />
            <span className="text-sm font-medium">Shares</span>
          </div>
          <p className="text-2xl font-bold">342</p>
          <p className="text-xs text-muted-foreground">+22% increase</p>
        </div>
      </div>

      <div className="bg-muted/30 p-4 rounded-lg">
        <h4 className="font-medium mb-3">Performance Timeline</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span>Campaign Created</span>
            <span className="text-muted-foreground">{formatDate(campaign.createdAt)}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>First Creator Applied</span>
            <span className="text-muted-foreground">2 days after creation</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>Content Production Started</span>
            <span className="text-muted-foreground">1 week after approval</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>Last Updated</span>
            <span className="text-muted-foreground">{formatDate(campaign.updatedAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h1 className="text-xl font-bold">Campaign Details</h1>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'overview'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('creators')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'creators'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Creators ({campaign.creators?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'analytics'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Analytics
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {activeTab === 'overview' && renderOverviewTab()}
          {activeTab === 'creators' && renderCreatorsTab()}
          {activeTab === 'analytics' && renderAnalyticsTab()}
        </div>
      </div>
    </div>
  );
};

export default CampaignDetailsModal;
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCampaignStore, Campaign } from '../../stores/campaign';
import { Calendar, Clock, MapPin, Tag, IndianRupee, FileText, Download, ExternalLink, ArrowLeft, MessageSquare } from 'lucide-react';
import { toast } from 'react-hot-toast';

const CampaignDetails = () => {
  const { campaignId } = useParams();
  const navigate = useNavigate();
  const { getCampaignsByCreator } = useCampaignStore();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCampaign = async () => {
      setIsLoading(true);
      try {
        const campaigns = await getCampaignsByCreator('creator-123'); // Using demo creator ID
        const foundCampaign = campaigns.find(c => c.id === campaignId);
        setCampaign(foundCampaign || null);
      } catch (error) {
        console.error('Failed to load campaign:', error);
        toast.error('Failed to load campaign details');
      } finally {
        setIsLoading(false);
      }
    };

    if (campaignId) {
      loadCampaign();
    }
  }, [campaignId, getCampaignsByCreator]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Campaign Not Found</h2>
        <p className="text-gray-600 mb-6">The campaign you're looking for doesn't exist or you don't have access to it.</p>
        <button 
          onClick={() => navigate('/creator/campaigns')}
          className="btn btn-primary"
        >
          Back to Campaigns
        </button>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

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
      <span className={`${color} text-sm px-3 py-1 rounded-full font-medium`}>
        {label}
      </span>
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/creator/campaigns')}
          className="p-2 hover:bg-muted rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold">{campaign.campaignName}</h1>
          <p className="text-muted-foreground">Campaign Details</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Campaign Overview */}
          <div className="card">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  {getStatusBadge(campaign.status)}
                  <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                    campaign.campaignType === 'paid' 
                      ? "bg-primary/10 text-primary" 
                      : "bg-secondary/10 text-secondary"
                  }`}>
                    {campaign.campaignType === 'paid' ? 'Paid Campaign' : 'Barter Campaign'}
                  </span>
                </div>
                <h2 className="text-xl font-semibold">{campaign.brandName}</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center text-muted-foreground">
                <Tag size={16} className="mr-2" />
                <span>Product: {campaign.productName}</span>
              </div>
              
              {campaign.campaignType === 'paid' && campaign.paymentAmount && (
                <div className="flex items-center text-muted-foreground">
                  <IndianRupee size={16} className="mr-2" />
                  <span>₹{campaign.paymentAmount.toLocaleString()}</span>
                </div>
              )}
              
              <div className="flex items-center text-muted-foreground">
                <Calendar size={16} className="mr-2" />
                <span>Starts: {formatDate(campaign.startDate)}</span>
              </div>
              
              <div className="flex items-center text-muted-foreground">
                <Clock size={16} className="mr-2" />
                <span>Ends: {formatDate(campaign.endDate)}</span>
              </div>
              
              {campaign.location && (
                <div className="flex items-center text-muted-foreground">
                  <MapPin size={16} className="mr-2" />
                  <span>{campaign.location}</span>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">Product Description</h3>
                <p className="text-muted-foreground">{campaign.productDescription}</p>
              </div>

              {campaign.videoInputs && (
                <div>
                  <h3 className="font-medium mb-2">Video Requirements</h3>
                  <p className="text-muted-foreground">{campaign.videoInputs}</p>
                </div>
              )}

              <div>
                <h3 className="font-medium mb-2">Video Type</h3>
                <p className="text-muted-foreground capitalize">
                  {campaign.videoType.replace('_', ' ')}
                </p>
              </div>
            </div>
          </div>

          {/* Script Details */}
          {campaign.scriptDetails && (
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <FileText size={20} className="text-primary" />
                <h3 className="text-lg font-semibold">Script & Guidelines</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div>
                    <p className="font-medium">{campaign.scriptDetails.scriptFile}</p>
                    <p className="text-sm text-muted-foreground">
                      Last updated: {new Date(campaign.scriptDetails.lastUpdated).toLocaleDateString()}
                    </p>
                  </div>
                  <button 
                    onClick={() => toast.success('Script downloaded')}
                    className="btn btn-outline text-sm"
                  >
                    <Download size={16} className="mr-1" />
                    Download
                  </button>
                </div>

                {campaign.scriptDetails.additionalNotes && (
                  <div>
                    <h4 className="font-medium mb-2">Additional Notes</h4>
                    <p className="text-muted-foreground text-sm">
                      {campaign.scriptDetails.additionalNotes}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tracking Details */}
          {campaign.trackingDetails && (
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Shipping Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Courier Service</p>
                  <p className="font-medium">{campaign.trackingDetails.courier}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tracking ID</p>
                  <p className="font-medium font-mono">{campaign.trackingDetails.trackingId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Dispatched Date</p>
                  <p className="font-medium">
                    {new Date(campaign.trackingDetails.dispatchedDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Expected Delivery</p>
                  <p className="font-medium">
                    {new Date(campaign.trackingDetails.expectedDelivery).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <button 
                onClick={() => toast.success('Tracking page opened')}
                className="btn btn-primary mt-4"
              >
                <ExternalLink size={16} className="mr-2" />
                Track Package
              </button>
            </div>
          )}

          {/* Video Submission */}
          {campaign.videoSubmission && (
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Video Submission</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div>
                    <p className="font-medium">Submitted Video</p>
                    <p className="text-sm text-muted-foreground">
                      Submitted: {new Date(campaign.videoSubmission.submittedDate).toLocaleDateString()}
                    </p>
                    {campaign.videoSubmission.revisionCount > 0 && (
                      <p className="text-sm text-amber-600">
                        Revision #{campaign.videoSubmission.revisionCount}
                      </p>
                    )}
                  </div>
                  <button 
                    onClick={() => toast.success('Video preview opened')}
                    className="btn btn-outline text-sm"
                  >
                    Preview
                  </button>
                </div>

                {campaign.videoSubmission.feedback && (
                  <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                    <h4 className="font-medium text-amber-800 mb-2">Brand Feedback</h4>
                    <p className="text-sm text-amber-700 italic">
                      {campaign.videoSubmission.feedback}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Campaign Manager Support */}
          <div className="card bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <MessageSquare size={20} className="text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Campaign Manager</h4>
                <p className="text-sm text-muted-foreground">Sarah Johnson</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Your dedicated campaign manager is here to help you throughout this campaign.
            </p>
            <div className="space-y-2">
              <button 
                onClick={() => toast.success('Campaign Manager will contact you within 24 hours')}
                className="btn btn-primary w-full text-sm"
              >
                Contact CM
              </button>
              <button 
                onClick={() => toast.success('Help center opened')}
                className="btn btn-outline w-full text-sm"
              >
                Help Center
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h4 className="font-medium mb-4">Quick Actions</h4>
            <div className="space-y-2">
              <button 
                onClick={() => navigate(`/creator/campaigns/timeline/${campaign.id}`)}
                className="btn btn-outline w-full text-sm"
              >
                View Timeline
              </button>
              <button 
                onClick={() => toast.success('Campaign guidelines opened')}
                className="btn btn-outline w-full text-sm"
              >
                View Guidelines
              </button>
              {campaign.productLink && (
                <a 
                  href={campaign.productLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline w-full text-sm"
                >
                  View Product
                </a>
              )}
            </div>
          </div>

          {/* Campaign Stats */}
          <div className="card">
            <h4 className="font-medium mb-4">Campaign Progress</h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Timeline Progress</span>
                  <span>
                    {campaign.status === 'script_confirmation' ? '20%' :
                     campaign.status === 'product_dispatched' ? '40%' :
                     campaign.status === 'product_received' ? '60%' :
                     campaign.status === 'shoot_started' ? '80%' :
                     campaign.status === 'video_uploaded' ? '90%' :
                     campaign.status === 'completed' ? '100%' : '0%'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{
                      width: campaign.status === 'script_confirmation' ? '20%' :
                             campaign.status === 'product_dispatched' ? '40%' :
                             campaign.status === 'product_received' ? '60%' :
                             campaign.status === 'shoot_started' ? '80%' :
                             campaign.status === 'video_uploaded' ? '90%' :
                             campaign.status === 'completed' ? '100%' : '0%'
                    }}
                  ></div>
                </div>
              </div>
              
              <div className="pt-3 border-t text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created:</span>
                  <span>{new Date(campaign.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Updated:</span>
                  <span>{new Date(campaign.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetails;

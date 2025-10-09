import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCampaignStore, Campaign } from '../../stores/campaign';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  Package, 
  Truck, 
  Camera, 
  Upload, 
  MessageSquare,
  FileText,
  Play,
  AlertCircle,
  Download,
  Send,
  User,
  Calendar
} from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'react-hot-toast';

interface Comment {
  id: string;
  author: string;
  authorType: 'creator' | 'brand' | 'campaign_manager';
  content: string;
  timestamp: string;
  stepId: string;
}

const CampaignTimeline = () => {
  const { campaignId } = useParams();
  const navigate = useNavigate();
  const { getCampaignsByCreator, confirmProductReceived, startContentCreation, uploadVideo } = useCampaignStore();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [showCommentBox, setShowCommentBox] = useState<string | null>(null);

  // Mock comments data
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: 'Demo Creator',
      authorType: 'creator',
      content: 'I have a question about the script - should I emphasize the morning or evening routine more?',
      timestamp: '2025-04-20T10:30:00Z',
      stepId: 'script_confirmation'
    },
    {
      id: '2',
      author: 'Sarah Johnson (CM)',
      authorType: 'campaign_manager',
      content: 'Great question! Please focus more on the morning routine as that\'s when most users apply the serum. The evening routine can be mentioned briefly.',
      timestamp: '2025-04-20T11:15:00Z',
      stepId: 'script_confirmation'
    },
    {
      id: '3',
      author: 'Eco Beauty Team',
      authorType: 'brand',
      content: 'Also, please make sure to show the product packaging clearly for at least 3 seconds.',
      timestamp: '2025-04-20T14:20:00Z',
      stepId: 'script_confirmation'
    }
  ]);

  useEffect(() => {
    const loadCampaign = async () => {
      setIsLoading(true);
      try {
        const campaigns = await getCampaignsByCreator('creator-123'); // Using demo creator ID
        const foundCampaign = campaigns.find(c => c.id === campaignId);
        setCampaign(foundCampaign || null);
      } catch (error) {
        console.error('Failed to load campaign:', error);
        toast.error('Failed to load campaign timeline');
      } finally {
        setIsLoading(false);
      }
    };

    if (campaignId) {
      loadCampaign();
    }
  }, [campaignId, getCampaignsByCreator]);

  const addComment = (stepId: string) => {
    if (!newComment.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    const comment: Comment = {
      id: Date.now().toString(),
      author: 'Demo Creator',
      authorType: 'creator',
      content: newComment,
      timestamp: new Date().toISOString(),
      stepId
    };

    setComments(prev => [...prev, comment]);
    setNewComment('');
    setShowCommentBox(null);
    toast.success('Comment added successfully');
  };

  const getCommentsForStep = (stepId: string) => {
    return comments.filter(comment => comment.stepId === stepId);
  };

  const getAuthorIcon = (authorType: string) => {
    switch (authorType) {
      case 'brand':
        return <User size={16} className="text-blue-600" />;
      case 'campaign_manager':
        return <MessageSquare size={16} className="text-green-600" />;
      default:
        return <User size={16} className="text-gray-600" />;
    }
  };

  const getAuthorBadge = (authorType: string) => {
    switch (authorType) {
      case 'brand':
        return 'bg-blue-100 text-blue-800';
      case 'campaign_manager':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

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

  const getTimelineSteps = () => {
    const baseSteps = [
      {
        id: 'script_confirmation',
        title: 'Script & Details Confirmation',
        description: 'Review and confirm campaign script and details',
        icon: <FileText size={20} />,
        status: 'completed' as const,
        date: '2025-04-20',
        details: (
          <div className="mt-4 space-y-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-800 mb-3">
                <strong>✓ Script & Guidelines Confirmed</strong>
              </p>
              <div className="space-y-2 text-xs text-green-700">
                <p>• Campaign script and guidelines reviewed</p>
                <p>• Timeline and deliverables confirmed</p>
                <p>• Product information acknowledged</p>
                <button 
                  onClick={() => toast.success('Script downloaded')}
                  className="text-green-600 hover:underline mt-2 block"
                >
                  Download Script & Guidelines →
                </button>
              </div>
            </div>

            {/* Comments Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-sm">Script Discussion</h4>
                <button
                  onClick={() => setShowCommentBox(showCommentBox === 'script_confirmation' ? null : 'script_confirmation')}
                  className="text-xs text-primary hover:underline"
                >
                  {showCommentBox === 'script_confirmation' ? 'Cancel' : 'Add Comment'}
                </button>
              </div>

              {/* Existing Comments */}
              {getCommentsForStep('script_confirmation').map((comment) => (
                <div key={comment.id} className="p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-start gap-3">
                    {getAuthorIcon(comment.authorType)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium">{comment.author}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${getAuthorBadge(comment.authorType)}`}>
                          {comment.authorType === 'campaign_manager' ? 'CM' : 
                           comment.authorType === 'brand' ? 'Brand' : 'Creator'}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(comment.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{comment.content}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Comment Input */}
              {showCommentBox === 'script_confirmation' && (
                <div className="p-3 bg-white rounded-lg border border-primary/20">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Ask questions about the script or campaign requirements..."
                    className="w-full p-2 border rounded-md text-sm resize-none"
                    rows={3}
                  />
                  <div className="flex justify-end gap-2 mt-2">
                    <button
                      onClick={() => setShowCommentBox(null)}
                      className="btn btn-outline text-xs"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => addComment('script_confirmation')}
                      className="btn btn-primary text-xs"
                    >
                      <Send size={14} className="mr-1" />
                      Send
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      },
      {
        id: 'product_dispatched',
        title: 'Product Dispatched by Brand',
        description: 'Brand has shipped the product to you',
        icon: <Truck size={20} />,
        status: campaign.status === 'script_confirmation' ? 'current' : 
               ['product_dispatched', 'product_received', 'shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? 'completed' : 'pending',
        date: campaign.status !== 'script_confirmation' ? '2025-04-22' : undefined,
        details: campaign.status !== 'script_confirmation' ? (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800 mb-3">
              <strong>📦 Product Shipped!</strong>
            </p>
            <div className="space-y-2 text-xs text-blue-700">
              <p><strong>Courier:</strong> {campaign.trackingDetails?.courier || 'FedEx Express'}</p>
              <p><strong>Tracking ID:</strong> {campaign.trackingDetails?.trackingId || '1234567890123'}</p>
              <p><strong>Expected Delivery:</strong> {campaign.trackingDetails?.expectedDelivery ? new Date(campaign.trackingDetails.expectedDelivery).toLocaleDateString() : '2025-04-24'}</p>
              <button 
                onClick={() => toast.success('Tracking page opened')}
                className="text-blue-600 hover:underline mt-2 block"
              >
                Track Your Package →
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
            <p className="text-sm text-amber-800">
              ⏳ Waiting for brand to dispatch the product
            </p>
          </div>
        )
      },
      {
        id: 'product_received',
        title: 'Product Received',
        description: 'Confirm receipt of the product',
        icon: <Package size={20} />,
        status: ['product_received', 'shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? 'completed' :
               campaign.status === 'product_dispatched' ? 'current' : 'pending',
        date: ['product_received', 'shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? '2025-04-24' : undefined,
        details: campaign.status === 'product_dispatched' ? (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800 mb-3">
              <strong>📦 Product Delivered!</strong>
            </p>
            <p className="text-xs text-blue-700 mb-3">
              Please confirm receipt of the product to proceed to the next step.
            </p>
            <button 
              onClick={async () => {
                setIsUploading(true);
                try {
                  await confirmProductReceived(campaign.id);
                  toast.success('Product receipt confirmed!');
                } catch (error) {
                  toast.error('Failed to confirm product receipt');
                } finally {
                  setIsUploading(false);
                }
              }}
              className="btn btn-primary text-sm"
              disabled={isUploading}
            >
              {isUploading ? 'Confirming...' : 'Confirm Product Received'}
            </button>
          </div>
        ) : ['product_received', 'shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? (
          <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
            <p className="text-sm text-green-800">
              ✓ Product received and verified<br/>
              ✓ All items in good condition<br/>
              ✓ Ready to start content creation
            </p>
          </div>
        ) : undefined
      },
      {
        id: 'shoot_started',
        title: 'Start Content Creation',
        description: 'Begin creating content as per campaign guidelines',
        icon: <Camera size={20} />,
        status: ['shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? 'completed' :
               campaign.status === 'product_received' ? 'current' : 'pending',
        date: ['shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? '2025-04-25' : undefined,
        details: campaign.status === 'product_received' ? (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800 mb-3">
              <strong>🎬 Ready to Start Shooting!</strong>
            </p>
            <p className="text-xs text-blue-700 mb-3">
              Follow the approved script and guidelines for best results.
            </p>
            <button 
              onClick={async () => {
                setIsUploading(true);
                try {
                  await startContentCreation(campaign.id);
                  toast.success('Content creation started!');
                } catch (error) {
                  toast.error('Failed to start content creation');
                } finally {
                  setIsUploading(false);
                }
              }}
              className="btn btn-primary text-sm"
              disabled={isUploading}
            >
              {isUploading ? 'Starting...' : 'Start Content Creation'}
            </button>
          </div>
        ) : ['shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? (
          <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
            <p className="text-sm text-green-800">
              ✓ Content creation in progress<br/>
              ✓ Following approved guidelines<br/>
              ✓ Estimated completion: 2-3 days
            </p>
          </div>
        ) : undefined
      },
      {
        id: 'video_uploaded',
        title: 'Upload Video',
        description: 'Upload your completed video for brand review',
        icon: <Upload size={20} />,
        status: ['video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? 'completed' :
               campaign.status === 'shoot_started' ? 'current' : 'pending',
        date: ['video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? '2025-04-27' : undefined,
        details: campaign.status === 'shoot_started' ? (
          <div className="mt-4 space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800 mb-3">
                <strong>📤 Ready to Upload Your Video?</strong>
              </p>
              <p className="text-xs text-blue-700 mb-3">
                Make sure your video follows all campaign guidelines before uploading.
              </p>
              <button 
                onClick={() => setShowUploadForm(true)}
                className="btn btn-primary text-sm"
              >
                Upload Video
              </button>
            </div>

            {showUploadForm && (
              <div className="p-4 bg-white rounded-lg border border-gray-200">
                <h4 className="text-sm font-medium mb-3">Upload Your Video</h4>
                <div className="space-y-3">
                  <div>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                      className="w-full text-sm border rounded-md p-2"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={async () => {
                        if (!videoFile) {
                          toast.error('Please select a video file');
                          return;
                        }
                        setIsUploading(true);
                        try {
                          const videoData = {
                            videoUrl: `https://example.com/videos/${videoFile.name}`,
                            fileName: videoFile.name,
                            fileSize: videoFile.size
                          };
                          
                          await uploadVideo(campaign.id, videoData);
                          toast.success('Video uploaded successfully!');
                          setShowUploadForm(false);
                          setVideoFile(null);
                        } catch (error) {
                          toast.error('Failed to upload video');
                        } finally {
                          setIsUploading(false);
                        }
                      }}
                      className="btn btn-primary text-sm"
                      disabled={!videoFile || isUploading}
                    >
                      {isUploading ? 'Uploading...' : 'Upload Video'}
                    </button>
                    <button 
                      onClick={() => {
                        setShowUploadForm(false);
                        setVideoFile(null);
                      }}
                      className="btn btn-outline text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : ['video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? (
          <div className="mt-4 space-y-3">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-800 mb-3">
                <strong>✓ Video Uploaded Successfully!</strong>
              </p>
              <div className="flex items-center gap-2">
                <Play size={16} className="text-green-600" />
                <button 
                  onClick={() => toast.success('Video preview opened')}
                  className="text-green-600 hover:underline text-sm"
                >
                  Preview Your Video
                </button>
              </div>
            </div>
            
            {campaign.status === 'video_uploaded' && (
              <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                <div className="flex items-center gap-2 mb-2">
                  <Clock size={16} className="text-amber-600" />
                  <span className="text-sm font-medium text-amber-800">Under Review</span>
                </div>
                <p className="text-xs text-amber-700">
                  Your video is being reviewed by the brand. You'll be notified once approved or if changes are needed.
                </p>
              </div>
            )}
          </div>
        ) : undefined
      },
      {
        id: 'feedback_given',
        title: 'Brand Feedback & Corrections',
        description: 'Address brand feedback and resubmit if needed',
        icon: <MessageSquare size={20} />,
        status: campaign.status === 'feedback_given' ? 'current' :
               campaign.status === 'completed' ? 'completed' : 'pending',
        date: campaign.status === 'feedback_given' || campaign.status === 'completed' ? '2025-04-28' : undefined,
        details: campaign.status === 'feedback_given' ? (
          <div className="mt-4 space-y-4">
            <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
              <p className="text-sm text-orange-800 mb-3">
                <strong>📝 Brand Feedback Received:</strong>
              </p>
              <p className="text-sm text-orange-700 italic mb-3">
                {campaign.videoSubmission?.feedback || "Please add more emphasis on the product benefits in the first 10 seconds. Also, could you include a close-up shot of the packaging?"}
              </p>
              <p className="text-xs text-orange-600 mb-3">
                <strong>Revision #{campaign.videoSubmission?.revisionCount || 1}</strong>
              </p>
              <div className="flex gap-2">
                <button 
                  onClick={() => setShowUploadForm(true)}
                  className="btn btn-primary text-sm"
                >
                  Upload Revised Video
                </button>
                <button 
                  onClick={() => toast.success('Campaign Manager will contact you within 24 hours')}
                  className="btn btn-outline text-sm"
                >
                  Contact CM
                </button>
              </div>
            </div>
          </div>
        ) : campaign.status === 'completed' ? (
          <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
            <p className="text-sm text-green-800">
              ✓ All feedback addressed<br/>
              ✓ Final video approved by brand<br/>
              ✓ Ready for campaign completion
            </p>
          </div>
        ) : undefined
      },
      {
        id: 'completed',
        title: 'Campaign Completed',
        description: 'Campaign successfully completed and payment processed',
        icon: <CheckCircle2 size={20} />,
        status: campaign.status === 'completed' ? 'completed' : 'pending',
        date: campaign.status === 'completed' ? '2025-04-29' : undefined,
        details: campaign.status === 'completed' ? (
          <div className="mt-4 space-y-3">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-800 mb-3">
                <strong>🎉 Congratulations! Campaign Completed!</strong>
              </p>
              <div className="space-y-2 text-xs text-green-700">
                <p>✓ Video approved by brand</p>
                <p>✓ Payment processed to your wallet</p>
                <p>✓ Campaign successfully completed</p>
                <div className="mt-3 flex gap-2">
                  <button 
                    onClick={() => toast.success('Certificate downloaded')}
                    className="text-green-600 hover:underline"
                  >
                    Download Certificate →
                  </button>
                  <button 
                    onClick={() => toast.success('Final video downloaded')}
                    className="text-green-600 hover:underline"
                  >
                    Download Final Video →
                  </button>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800 mb-2">
                <strong>💰 Payment Details</strong>
              </p>
              <div className="space-y-1 text-xs text-blue-700">
                <p>• Amount: ₹{campaign.paymentAmount?.toLocaleString() || '0'}</p>
                <p>• Status: Processed to wallet</p>
                <p>• Transaction ID: TXN{Date.now().toString().slice(-8)}</p>
                <button 
                  onClick={() => navigate('/creator/wallet')}
                  className="text-blue-600 hover:underline mt-2 block"
                >
                  View in Wallet →
                </button>
              </div>
            </div>
          </div>
        ) : undefined
      }
    ];

    return baseSteps;
  };

  const timelineSteps = getTimelineSteps();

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
          <h1 className="text-2xl font-bold">Campaign Timeline</h1>
          <p className="text-muted-foreground">{campaign.campaignName} - {campaign.brandName}</p>
        </div>
      </div>

      {/* Timeline Content */}
      <div className="card">
        <div className="space-y-6">
          {timelineSteps.map((step, index) => (
            <div key={step.id} className="relative">
              {/* Timeline Line */}
              {index < timelineSteps.length - 1 && (
                <div 
                  className={clsx(
                    "absolute left-6 top-12 w-0.5 h-16",
                    step.status === 'completed' ? "bg-green-300" : "bg-gray-200"
                  )}
                />
              )}
              
              {/* Timeline Item */}
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div 
                  className={clsx(
                    "flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center border-2",
                    {
                      'bg-green-100 border-green-300 text-green-600': step.status === 'completed',
                      'bg-blue-100 border-blue-300 text-blue-600': step.status === 'current',
                      'bg-gray-100 border-gray-300 text-gray-400': step.status === 'pending'
                    }
                  )}
                >
                  {step.status === 'completed' ? <CheckCircle2 size={20} /> : step.icon}
                </div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 
                      className={clsx(
                        "font-semibold",
                        {
                          'text-green-700': step.status === 'completed',
                          'text-blue-700': step.status === 'current',
                          'text-gray-500': step.status === 'pending'
                        }
                      )}
                    >
                      {step.title}
                    </h3>
                    
                    {step.status === 'current' && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                        Action Required
                      </span>
                    )}
                    
                    {step.date && (
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(step.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    )}
                  </div>
                  
                  <p 
                    className={clsx(
                      "text-sm mb-2",
                      {
                        'text-green-600': step.status === 'completed',
                        'text-blue-600': step.status === 'current',
                        'text-gray-500': step.status === 'pending'
                      }
                    )}
                  >
                    {step.description}
                  </p>
                  
                  {step.details && (
                    <div className="mt-2">
                      {step.details}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Campaign Manager Contact */}
        <div className="mt-8 p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg border border-primary/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <MessageSquare size={20} className="text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Need Help?</h4>
                <p className="text-sm text-muted-foreground">
                  Your Campaign Manager is here to help at every step
                </p>
              </div>
            </div>
            <button 
              onClick={() => toast.success('Campaign Manager will contact you within 24 hours')}
              className="btn btn-primary text-sm"
            >
              Contact CM
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignTimeline;

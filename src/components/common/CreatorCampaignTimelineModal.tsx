import { useState } from 'react';
import { Campaign, useCampaignStore } from '../../stores/campaign';
import { 
  X, 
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
  Download
} from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'react-hot-toast';

interface CreatorCampaignTimelineModalProps {
  campaign: Campaign | null;
  isOpen: boolean;
  onClose: () => void;
}

interface TimelineStep {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  status: 'completed' | 'current' | 'pending';
  date?: string;
  details?: React.ReactNode;
}

const CreatorCampaignTimelineModal = ({ campaign, isOpen, onClose }: CreatorCampaignTimelineModalProps) => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  const { confirmProductReceived, startContentCreation, uploadVideo } = useCampaignStore();

  if (!isOpen || !campaign) return null;

  const getTimelineSteps = (): TimelineStep[] => {
    const baseSteps = [
      {
        id: 'script_confirmation',
        title: 'Script & Details Confirmation',
        description: 'Review and confirm campaign script and details',
        icon: <FileText size={20} />,
        status: 'completed' as const,
        date: '2025-04-20',
        details: (
          <div className="mt-2 p-3 bg-green-50 rounded-lg border border-green-200">
            <p className="text-sm text-green-800 mb-2">
              <strong>✓ Confirmed Details:</strong>
            </p>
            <div className="space-y-1 text-xs text-green-700">
              <p>• Campaign script and guidelines reviewed</p>
              <p>• Timeline and deliverables confirmed</p>
              <p>• Product information acknowledged</p>
              <button 
                onClick={() => toast.success('Script downloaded')}
                className="text-green-600 hover:underline mt-1 block"
              >
                Download Script & Guidelines →
              </button>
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
          <div className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800 mb-2">
              <strong>📦 Shipment Details:</strong>
            </p>
            <div className="space-y-1 text-xs text-blue-700">
              <p><strong>Courier:</strong> {campaign.trackingDetails?.courier || 'FedEx Express'}</p>
              <p><strong>Tracking ID:</strong> {campaign.trackingDetails?.trackingId || '1234567890123'}</p>
              <p><strong>Expected Delivery:</strong> {campaign.trackingDetails?.expectedDelivery ? new Date(campaign.trackingDetails.expectedDelivery).toLocaleDateString() : '2025-04-24'}</p>
              <button 
                onClick={() => toast.success('Tracking page opened')}
                className="text-blue-600 hover:underline"
              >
                Track Your Package →
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-2 p-3 bg-amber-50 rounded-lg border border-amber-200">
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
          <div className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800 mb-2">
              <strong>📦 Product Delivered!</strong>
            </p>
            <p className="text-xs text-blue-700 mb-2">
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
              className="btn btn-primary text-xs"
            >
              {isUploading ? 'Confirming...' : 'Confirm Product Received'}
            </button>
          </div>
        ) : ['product_received', 'shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? (
          <div className="mt-2 p-3 bg-green-50 rounded-lg border border-green-200">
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
          <div className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800 mb-2">
              <strong>🎬 Ready to Start Shooting!</strong>
            </p>
            <p className="text-xs text-blue-700 mb-2">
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
              className="btn btn-primary text-xs"
              disabled={isUploading}
            >
              {isUploading ? 'Starting...' : 'Start Content Creation'}
            </button>
          </div>
        ) : ['shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? (
          <div className="mt-2 p-3 bg-green-50 rounded-lg border border-green-200">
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
          <div className="mt-2 space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800 mb-2">
                <strong>📤 Ready to Upload Your Video?</strong>
              </p>
              <p className="text-xs text-blue-700 mb-2">
                Make sure your video follows all campaign guidelines before uploading.
              </p>
              <button 
                onClick={() => setShowUploadForm(true)}
                className="btn btn-primary text-xs"
              >
                Upload Video
              </button>
            </div>

            {showUploadForm && (
              <div className="p-3 bg-white rounded-lg border border-gray-200">
                <h4 className="text-sm font-medium mb-2">Upload Your Video</h4>
                <div className="space-y-3">
                  <div>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                      className="w-full text-xs border rounded-md p-2"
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
                      className="btn btn-primary text-xs"
                      disabled={!videoFile || isUploading}
                    >
                      {isUploading ? 'Uploading...' : 'Upload Video'}
                    </button>
                    <button 
                      onClick={() => {
                        setShowUploadForm(false);
                        setVideoFile(null);
                      }}
                      className="btn btn-outline text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : ['video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? (
          <div className="mt-2 space-y-3">
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-800 mb-2">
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
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                <div className="flex items-center gap-2 mb-1">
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
          <div className="mt-2 space-y-3">
            <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
              <p className="text-sm text-orange-800 mb-2">
                <strong>📝 Brand Feedback Received:</strong>
              </p>
              <p className="text-xs text-orange-700 italic mb-2">
                {campaign.videoSubmission?.feedback || "Please add more emphasis on the product benefits in the first 10 seconds. Also, could you include a close-up shot of the packaging?"}
              </p>
              <p className="text-xs text-orange-600 mb-2">
                <strong>Revision #{campaign.videoSubmission?.revisionCount || 1}</strong>
              </p>
              <div className="flex gap-2">
                <button 
                  onClick={() => setShowUploadForm(true)}
                  className="btn btn-primary text-xs"
                >
                  Upload Revised Video
                </button>
                <button 
                  onClick={() => toast.success('Campaign Manager will contact you within 24 hours')}
                  className="btn btn-outline text-xs"
                >
                  Contact CM
                </button>
              </div>
            </div>
          </div>
        ) : campaign.status === 'completed' ? (
          <div className="mt-2 p-3 bg-green-50 rounded-lg border border-green-200">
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
          <div className="mt-2 p-3 bg-green-50 rounded-lg border border-green-200">
            <p className="text-sm text-green-800 mb-2">
              <strong>🎉 Congratulations! Campaign Completed!</strong>
            </p>
            <div className="space-y-1 text-xs text-green-700">
              <p>✓ Video approved by brand</p>
              <p>✓ Payment processed to your wallet</p>
              <p>✓ Campaign successfully completed</p>
              <div className="mt-2 flex gap-2">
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
        ) : undefined
      }
    ];

    return baseSteps;
  };

  const timelineSteps = getTimelineSteps();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h1 className="text-xl font-bold">Campaign Progress</h1>
            <p className="text-sm text-muted-foreground">{campaign.campaignName}</p>
            <p className="text-xs text-muted-foreground">Brand: {campaign.brandName}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Timeline Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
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
                    <div className="flex items-center gap-3 mb-1">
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
                        <span className="text-xs text-muted-foreground">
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

          {/* Campaign Details Summary */}
          <div className="mt-6 p-4 bg-muted/30 rounded-lg">
            <h4 className="font-medium mb-3">Campaign Summary</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Product:</span>
                <p className="font-medium">{campaign.productName}</p>
              </div>
              {campaign.campaignType === 'paid' && campaign.paymentAmount && (
                <div>
                  <span className="text-muted-foreground">Payment:</span>
                  <p className="font-medium">₹{campaign.paymentAmount.toLocaleString()}</p>
                </div>
              )}
              <div>
                <span className="text-muted-foreground">Video Type:</span>
                <p className="font-medium">{campaign.videoType.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Campaign Type:</span>
                <p className="font-medium">{campaign.campaignType === 'paid' ? 'Paid' : 'Barter'}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Deadline:</span>
                <p className="font-medium">{new Date(campaign.endDate).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorCampaignTimelineModal;
import { useState } from 'react';
import { Campaign, useCampaignStore, ShootType } from '../../stores/campaign';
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
  Plus,
  Edit3,
  Paperclip
} from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'react-hot-toast';

interface CampaignTimelineModalProps {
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

const CampaignTimelineModal = ({ campaign, isOpen, onClose }: CampaignTimelineModalProps) => {
  const [feedback, setFeedback] = useState('');
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [showScriptForm, setShowScriptForm] = useState(false);
  const [showDispatchForm, setShowDispatchForm] = useState(false);
  const [scriptDetails, setScriptDetails] = useState('');
  const [scriptFile, setScriptFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [trackingData, setTrackingData] = useState({
    courier: '',
    trackingId: '',
    expectedDelivery: ''
  });
  
  const { updateCampaignData, dispatchProduct, submitFeedback, approveVideo } = useCampaignStore();

  if (!isOpen || !campaign) return null;

  const getTimelineSteps = (): TimelineStep[] => {
    const isStoreVisit = campaign.shootType === 'store_visit';
    
    const baseSteps = [
      {
        id: 'script_confirmation',
        title: isStoreVisit ? 'Script, Shoot Date & Details Confirmation' : 'Script & Details Confirmation',
        description: isStoreVisit ? 'Creator confirms script, shoot date and campaign details' : 'Creator confirms script and campaign details',
        icon: <FileText size={20} />,
        status: 'completed' as const,
        date: '2025-04-20',
        details: (
          <div className="mt-2 space-y-3">
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-800">
                ✓ Script approved by creator<br/>
                ✓ Campaign guidelines acknowledged<br/>
                ✓ Timeline confirmed
              </p>
            </div>
            
            {/* Script Management Section */}
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-blue-800">Campaign Script & Guidelines</h4>
                <button 
                  onClick={() => setShowScriptForm(true)}
                  className="flex items-center gap-1 text-xs text-blue-600 hover:underline"
                >
                  <Edit3 size={12} />
                  Add Details
                </button>
              </div>
              
              <div className="space-y-2">
                <div className="text-xs text-blue-700">
                  <p><strong>Current Script:</strong> campaign-script-v1.pdf</p>
                  <p><strong>Last Updated:</strong> 2025-04-20</p>
                  <button 
                    onClick={() => toast.success('Script downloaded')}
                    className="text-blue-600 hover:underline mt-1"
                  >
                    Download Current Script →
                  </button>
                </div>
              </div>
            </div>

            {/* Script Upload Form */}
            {showScriptForm && (
              <div className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
                <h4 className="text-sm font-medium mb-3">Update Campaign Script & Details</h4>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Additional Script Details
                    </label>
                    <textarea
                      value={scriptDetails}
                      onChange={(e) => setScriptDetails(e.target.value)}
                      placeholder="Add specific instructions, talking points, or additional guidelines for the creator..."
                      className="w-full p-2 text-sm border rounded-md resize-none"
                      rows={4}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Upload Script Document
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,.txt"
                        onChange={(e) => setScriptFile(e.target.files?.[0] || null)}
                        className="flex-1 text-xs border rounded-md p-2"
                      />
                      {scriptFile && (
                        <div className="flex items-center gap-1 text-xs text-green-600">
                          <Paperclip size={12} />
                          <span>{scriptFile.name}</span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Supported formats: PDF, DOC, DOCX, TXT (Max 10MB)
                    </p>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={async () => {
                        setIsUploading(true);
                        // Simulate upload
                        await new Promise(resolve => setTimeout(resolve, 2000));
                        toast.success('Script updated successfully! Creator will be notified.');
                        setIsUploading(false);
                        setShowScriptForm(false);
                        setScriptDetails('');
                        setScriptFile(null);
                      }}
                      className="btn btn-primary text-xs"
                      disabled={isUploading || (!scriptDetails.trim() && !scriptFile)}
                    >
                      {isUploading ? 'Uploading...' : 'Update Script'}
                    </button>
                    <button 
                      onClick={() => {
                        setShowScriptForm(false);
                        setScriptDetails('');
                        setScriptFile(null);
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
        )
      },
      
      // Home Shoot Specific Steps
      ...(isStoreVisit ? [] : [
        {
          id: 'product_dispatched',
          title: 'Product Dispatched by Brand',
          description: 'Product shipped to creator with tracking details',
          icon: <Truck size={20} />,
          status: campaign.status === 'script_confirmation' ? 'current' : 
                 ['product_dispatched', 'product_received', 'shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? 'completed' : 'pending',
          date: campaign.status !== 'script_confirmation' ? '2025-04-22' : undefined,
        details: campaign.status === 'script_confirmation' ? (
          <div className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800 mb-2">
              <strong>Ready to Dispatch Product</strong>
            </p>
            <p className="text-xs text-blue-700 mb-2">
              Creator has confirmed the script. You can now dispatch the product.
            </p>
            <button 
              onClick={() => setShowDispatchForm(true)}
              className="btn btn-primary text-xs"
            >
              Dispatch Product
            </button>
            
            {showDispatchForm && (
              <div className="mt-3 p-3 bg-white rounded-lg border border-gray-200">
                <h4 className="text-sm font-medium mb-3">Product Dispatch Details</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Courier Service
                    </label>
                    <select
                      value={trackingData.courier}
                      onChange={(e) => setTrackingData(prev => ({ ...prev, courier: e.target.value }))}
                      className="w-full p-2 text-sm border rounded-md"
                    >
                      <option value="">Select Courier</option>
                      <option value="FedEx Express">FedEx Express</option>
                      <option value="DHL">DHL</option>
                      <option value="Blue Dart">Blue Dart</option>
                      <option value="DTDC">DTDC</option>
                      <option value="India Post">India Post</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Tracking ID
                    </label>
                    <input
                      type="text"
                      value={trackingData.trackingId}
                      onChange={(e) => setTrackingData(prev => ({ ...prev, trackingId: e.target.value }))}
                      placeholder="Enter tracking number"
                      className="w-full p-2 text-sm border rounded-md"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Expected Delivery Date
                    </label>
                    <input
                      type="date"
                      value={trackingData.expectedDelivery}
                      onChange={(e) => setTrackingData(prev => ({ ...prev, expectedDelivery: e.target.value }))}
                      className="w-full p-2 text-sm border rounded-md"
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={async () => {
                        if (!trackingData.courier || !trackingData.trackingId || !trackingData.expectedDelivery) {
                          toast.error('Please fill all tracking details');
                          return;
                        }
                        
                        setIsUploading(true);
                        try {
                          await dispatchProduct(campaign.id, trackingData);
                          toast.success('Product dispatched successfully! Creator will be notified.');
                          setShowDispatchForm(false);
                          setTrackingData({ courier: '', trackingId: '', expectedDelivery: '' });
                        } catch (error) {
                          toast.error('Failed to dispatch product');
                        } finally {
                          setIsUploading(false);
                        }
                      }}
                      className="btn btn-primary text-xs"
                      disabled={isUploading || !trackingData.courier || !trackingData.trackingId || !trackingData.expectedDelivery}
                    >
                      {isUploading ? 'Dispatching...' : 'Confirm Dispatch'}
                    </button>
                    <button 
                      onClick={() => {
                        setShowDispatchForm(false);
                        setTrackingData({ courier: '', trackingId: '', expectedDelivery: '' });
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
        ) : campaign.trackingDetails ? (
          <div className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800 mb-2">
              <strong>Tracking Details:</strong>
            </p>
            <div className="space-y-1 text-xs text-blue-700">
              <p><strong>Courier:</strong> {campaign.trackingDetails.courier}</p>
              <p><strong>Tracking ID:</strong> {campaign.trackingDetails.trackingId}</p>
              <p><strong>Expected Delivery:</strong> {new Date(campaign.trackingDetails.expectedDelivery).toLocaleDateString()}</p>
              <p><strong>Dispatched:</strong> {new Date(campaign.trackingDetails.dispatchedDate).toLocaleDateString()}</p>
              <button 
                onClick={() => toast.success('Tracking link copied to clipboard')}
                className="text-blue-600 hover:underline"
              >
                Track Package →
              </button>
            </div>
          </div>
        ) : null
        },
        {
          id: 'product_received',
          title: 'Product Received',
          description: 'Creator confirms receipt of product',
          icon: <Package size={20} />,
          status: ['product_received', 'shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? 'completed' :
                 campaign.status === 'product_dispatched' ? 'current' : 'pending',
          date: ['product_received', 'shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? '2025-04-24' : undefined,
        details: ['product_received', 'shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? (
          <div className="mt-2 p-3 bg-green-50 rounded-lg border border-green-200">
            <p className="text-sm text-green-800">
              ✓ Product received in good condition<br/>
              ✓ All items verified<br/>
              ✓ Ready to start content creation
            </p>
          </div>
          ) : undefined
        }
      ]),
      
      // Store Visit Specific Steps
      ...(isStoreVisit ? [
        {
          id: 'store_visited',
          title: 'Store Visited',
          description: 'Creator visits the store for content creation',
          icon: <Camera size={20} />,
          status: ['store_visited', 'shoot_completed', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? 'completed' :
                 campaign.status === 'script_confirmation' ? 'current' : 'pending',
          date: ['store_visited', 'shoot_completed', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? '2025-04-25' : undefined,
          details: ['store_visited', 'shoot_completed', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? (
            <div className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800 mb-2">
                <strong>Store Visit Completed</strong>
              </p>
              <div className="space-y-1 text-xs text-blue-700">
                <p><strong>Store:</strong> {campaign.storeAddress || 'Brand Store Location'}</p>
                <p><strong>Visit Date:</strong> {campaign.storeVisitDate ? new Date(campaign.storeVisitDate).toLocaleDateString() : '2025-04-25'}</p>
                <p>✓ Store visit completed successfully</p>
                <p>✓ Content creation initiated</p>
              </div>
            </div>
          ) : undefined
        },
        {
          id: 'shoot_completed',
          title: 'Shoot Completed',
          description: 'Creator completes content creation at store',
          icon: <Camera size={20} />,
          status: ['shoot_completed', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? 'completed' :
                 campaign.status === 'store_visited' ? 'current' : 'pending',
          date: ['shoot_completed', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? '2025-04-26' : undefined,
          details: ['shoot_completed', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? (
            <div className="mt-2 p-3 bg-purple-50 rounded-lg border border-purple-200">
              <p className="text-sm text-purple-800">
                📸 Content creation completed<br/>
                🎬 Following approved script<br/>
                ✅ Ready for video upload
              </p>
            </div>
          ) : undefined
        }
      ] : [
        {
          id: 'shoot_started',
          title: 'Shoot Started',
          description: 'Creator begins content creation process',
          icon: <Camera size={20} />,
          status: ['shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? 'completed' :
                 campaign.status === 'product_received' ? 'current' : 'pending',
          date: ['shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? '2025-04-25' : undefined,
        details: ['shoot_started', 'video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? (
          <div className="mt-2 p-3 bg-purple-50 rounded-lg border border-purple-200">
            <p className="text-sm text-purple-800">
              📸 Content creation in progress<br/>
              🎬 Following approved script<br/>
              ⏱️ Estimated completion: 2-3 days
            </p>
          </div>
          ) : undefined
        }
      ]),
      
      {
        id: 'video_uploaded',
        title: 'Video Upload',
        description: 'Creator uploads completed video for review',
        icon: <Upload size={20} />,
        status: ['video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? 'completed' :
               (isStoreVisit ? campaign.status === 'shoot_completed' : campaign.status === 'shoot_started') ? 'current' : 'pending',
        date: ['video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? '2025-04-27' : undefined,
        details: ['video_uploaded', 'feedback_given', 'completed'].includes(campaign.status) ? (
          <div className="mt-2 space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800 mb-2">
                <strong>Video Submitted for Review</strong>
              </p>
              <div className="flex items-center gap-2">
                <Play size={16} className="text-blue-600" />
                <button 
                  onClick={() => toast.success('Video player would open here')}
                  className="text-blue-600 hover:underline text-sm"
                >
                  Watch Submitted Video
                </button>
              </div>
            </div>
            
            {campaign.status === 'video_uploaded' && (
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle size={16} className="text-amber-600" />
                  <span className="text-sm font-medium text-amber-800">Pending Your Review</span>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setShowFeedbackForm(true)}
                    className="btn btn-outline text-xs"
                  >
                    Request Changes
                  </button>
                  <button 
                    onClick={async () => {
                      setIsUploading(true);
                      try {
                        await approveVideo(campaign.id);
                        toast.success('Video approved! Campaign completed.');
                      } catch (error) {
                        toast.error('Failed to approve video');
                      } finally {
                        setIsUploading(false);
                      }
                    }}
                    className="btn btn-primary text-xs"
                    disabled={isUploading}
                  >
                    {isUploading ? 'Approving...' : 'Approve Video'}
                  </button>
                </div>
              </div>
            )}

            {showFeedbackForm && campaign.status === 'video_uploaded' && (
              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <h4 className="text-sm font-medium text-orange-800 mb-2">Provide Feedback</h4>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Please provide specific feedback for improvements..."
                  className="w-full p-2 text-sm border rounded-md resize-none"
                  rows={3}
                />
                <div className="flex gap-2 mt-2">
                  <button 
                    onClick={async () => {
                      if (!feedback.trim()) {
                        toast.error('Please provide feedback');
                        return;
                      }
                      
                      setIsUploading(true);
                      try {
                        await submitFeedback(campaign.id, feedback);
                        toast.success('Feedback sent to creator');
                        setShowFeedbackForm(false);
                        setFeedback('');
                      } catch (error) {
                        toast.error('Failed to send feedback');
                      } finally {
                        setIsUploading(false);
                      }
                    }}
                    className="btn btn-primary text-xs"
                    disabled={!feedback.trim() || isUploading}
                  >
                    {isUploading ? 'Sending...' : 'Send Feedback'}
                  </button>
                  <button 
                    onClick={() => setShowFeedbackForm(false)}
                    className="btn btn-outline text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : undefined
      },
      {
        id: 'feedback_given',
        title: 'Feedback & Corrections',
        description: 'Brand provides feedback, creator makes corrections',
        icon: <MessageSquare size={20} />,
        status: campaign.status === 'feedback_given' ? 'completed' :
               campaign.status === 'completed' ? 'completed' : 'pending',
        date: campaign.status === 'feedback_given' || campaign.status === 'completed' ? '2025-04-28' : undefined,
        details: (campaign.status === 'feedback_given' || campaign.status === 'completed') ? (
          <div className="mt-2 space-y-3">
            <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
              <p className="text-sm text-orange-800 mb-2">
                <strong>Feedback Provided:</strong>
              </p>
              <p className="text-xs text-orange-700 italic">
                {campaign.videoSubmission?.feedback || "Please add more emphasis on the product benefits in the first 10 seconds. Also, could you include a close-up shot of the packaging?"}
              </p>
              <p className="text-xs text-orange-600 mt-1">
                <strong>Revision #{campaign.videoSubmission?.revisionCount || 1}</strong>
              </p>
            </div>
            
            {campaign.status === 'feedback_given' && (
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  🔄 Creator is working on corrections<br/>
                  ⏱️ Expected resubmission: Within 24 hours
                </p>
              </div>
            )}
          </div>
        ) : undefined
      },
      {
        id: 'completed',
        title: 'Confirmed & Completed',
        description: 'Brand confirms final video and campaign is completed',
        icon: <CheckCircle2 size={20} />,
        status: campaign.status === 'completed' ? 'completed' : 'pending',
        date: campaign.status === 'completed' ? '2025-04-29' : undefined,
        details: campaign.status === 'completed' ? (
          <div className="mt-2 p-3 bg-green-50 rounded-lg border border-green-200">
            <p className="text-sm text-green-800 mb-2">
              <strong>🎉 Campaign Successfully Completed!</strong>
            </p>
            <div className="space-y-1 text-xs text-green-700">
              <p>✓ Final video approved</p>
              <p>✓ Payment processed to creator</p>
              <p>✓ Content ready for publishing</p>
              {campaign.videoSubmission && (
                <div className="mt-2 p-2 bg-green-100 rounded border">
                  <p className="font-medium">Final Video Details:</p>
                  <p>📅 Submitted: {new Date(campaign.videoSubmission.submittedDate).toLocaleDateString()}</p>
                  <p>🔄 Revisions: {campaign.videoSubmission.revisionCount}</p>
                  <p>💬 Feedback: {campaign.videoSubmission.feedback || 'No feedback provided'}</p>
                </div>
              )}
              <div className="mt-2 flex gap-2">
                <button 
                  onClick={() => toast.success('Final video downloaded')}
                  className="text-green-600 hover:underline text-xs"
                >
                  Download Final Video →
                </button>
                <button 
                  onClick={() => toast.success('Campaign report downloaded')}
                  className="text-green-600 hover:underline text-xs"
                >
                  Download Report →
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
            <h1 className="text-xl font-bold">Campaign Timeline</h1>
            <p className="text-sm text-muted-foreground">{campaign.campaignName}</p>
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
                <span className="text-muted-foreground">Shoot Type:</span>
                <p className="font-medium">
                  {campaign.shootType === 'store_visit' ? '🏪 Store Visit' : '🏠 Home Shoot'}
                  {campaign.shootType === 'store_visit' && campaign.storeAddress && (
                    <span className="block text-xs text-muted-foreground mt-1">
                      {campaign.storeAddress}
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>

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
                          In Progress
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
                    Contact your Campaign Manager for assistance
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
    </div>
  );
};

export default CampaignTimelineModal;
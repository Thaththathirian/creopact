import { useState, useEffect } from 'react';
import { useAuthStore } from '../../stores/auth';
import { useCampaignStore, Campaign } from '../../stores/campaign';
import CampaignCard from '../../components/common/CampaignCard';
import { Loader, Filter, Calendar, Clock, MapPin, Tag, X } from 'lucide-react';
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
  // Static brand requests data
  const [brandRequests] = useState<Array<{
    id: string;
    campaignName: string;
    brandName: string;
    productName: string;
    location: string;
    startDate: string;
    endDate: string;
    campaignType: 'paid' | 'barter';
  }>>([
    {
      id: 'req-1',
      campaignName: 'Vitamin C Launch',
      brandName: 'Eco Beauty',
      productName: 'Vitamin C Serum',
      location: 'NYC',
      startDate: '2025-06-01',
      endDate: '2025-06-30',
      campaignType: 'barter',
    },
    {
      id: 'req-2',
      campaignName: 'Monsoon Skincare Drive',
      brandName: 'PureGlow',
      productName: 'Hyaluronic Gel',
      location: 'Mumbai',
      startDate: '2025-07-05',
      endDate: '2025-08-05',
      campaignType: 'paid',
    },
    {
      id: 'req-3',
      campaignName: 'Wellness Week',
      brandName: 'HerbaLife+',
      productName: 'Green Detox Mix',
      location: 'Bengaluru',
      startDate: '2025-06-20',
      endDate: '2025-07-10',
      campaignType: 'barter',
    },
  ]);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [acceptChecked, setAcceptChecked] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  // Creator-initiated sample requests (My Requests)
  const [mySampleRequests, setMySampleRequests] = useState<Array<{
    id: string;
    campaignName: string;
    brandName: string;
    productName: string;
    location: string;
    startDate: string;
    endDate: string;
    campaignType: 'paid' | 'barter';
    status: 'pending_approval' | 'approved' | 'active';
  }>>([
    {
      id: 'my-req-1',
      campaignName: 'Summer Glow Collab',
      brandName: 'SunLeaf',
      productName: 'SPF 50 Sunscreen',
      location: 'Remote',
      startDate: '2025-06-10',
      endDate: '2025-07-01',
      campaignType: 'paid',
      status: 'pending_approval',
    },
    {
      id: 'my-req-2',
      campaignName: 'Herbal Hair Care',
      brandName: 'RootCraft',
      productName: 'Onion Hair Oil',
      location: 'Delhi NCR',
      startDate: '2025-06-15',
      endDate: '2025-06-30',
      campaignType: 'barter',
      status: 'pending_approval',
    },
    {
      id: 'my-req-3',
      campaignName: 'Protein Power Week',
      brandName: 'NutriPro',
      productName: 'Whey Isolate',
      location: 'Remote',
      startDate: '2025-06-20',
      endDate: '2025-07-05',
      campaignType: 'paid',
      status: 'pending_approval',
    },
  ]);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  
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

  const handleOpenAccept = (reqId: string) => {
    setSelectedRequestId(reqId);
    setAcceptChecked(false);
    setShowTermsModal(true);
  };

  const handleConfirmAccept = () => {
    if (!acceptChecked) {
      toast.error('Please accept the terms and conditions');
      return;
    }
    setShowTermsModal(false);
    toast.success('Request accepted');
  };

  const handleOpenReject = (reqId: string) => {
    setSelectedRequestId(reqId);
    setRejectReason('');
    setShowRejectModal(true);
  };

  const handleConfirmReject = () => {
    if (!rejectReason.trim()) {
      toast.error('Please provide a reason for rejection');
      return;
    }
    setShowRejectModal(false);
    toast.success('Request rejected');
  };

  const openCancelRequest = (id: string) => {
    setSelectedRequestId(id);
    setCancelModalOpen(true);
  };

  const confirmCancelRequest = () => {
    if (!selectedRequestId) return;
    setMySampleRequests(prev => prev.filter(r => r.id !== selectedRequestId));
    setCancelModalOpen(false);
    setSelectedRequestId(null);
    toast.success('Your request has been cancelled');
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
      
      {activeTab === 'all' && (
        isLoading ? (
          <div className="flex justify-center py-12">
            <Loader className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filteredCampaigns.length > 0 ? (
          <div className="grid gap-4">
            {filteredCampaigns.map(campaign => (
              <CampaignCard key={campaign.id} campaign={campaign}
                onAccept={handleShowInterest}
                onReject={handleReject}
                onViewDetails={(id) => console.log('View details', id)} 
                showActions
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-muted/30 rounded-lg">
            <p className="text-muted-foreground">No campaigns available at the moment</p>
          </div>
        )
      )}

      {activeTab === 'requests' && (
        <div className="grid gap-4">
          {brandRequests.map((req) => (
            <div key={req.id} className="border rounded-lg p-4 bg-white shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800 font-medium">Pending Approval</span>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${req.campaignType === 'paid' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'}`}>{req.campaignType === 'paid' ? 'Paid' : 'Barter'}</span>
                  </div>
                  <h3 className="text-lg font-semibold">{req.campaignName}</h3>
                  <p className="text-sm text-muted-foreground">{req.brandName}</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2"><Tag size={16} /> <span>{req.productName}</span></div>
                    <div className="flex items-center gap-2"><MapPin size={16} /> <span>{req.location}</span></div>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1"><Calendar size={16} /> {new Date(req.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      <span className="flex items-center gap-1"><Clock size={16} /> {new Date(req.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t flex flex-wrap gap-2">
                <button onClick={() => handleOpenAccept(req.id)} className="btn btn-primary text-xs">Accept</button>
                <button onClick={() => handleOpenReject(req.id)} className="btn btn-outline text-destructive border-destructive text-xs hover:bg-destructive hover:text-white">Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'my-requests' && (
        <div className="grid gap-4">
          {mySampleRequests.length === 0 ? (
            <div className="text-center py-12 bg-muted/30 rounded-lg">
              <p className="text-muted-foreground">No campaign requests yet</p>
            </div>
          ) : (
            mySampleRequests.map((req) => (
              <div key={req.id} className="border rounded-lg p-4 bg-white shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800 font-medium">Pending Approval</span>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${req.campaignType === 'paid' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'}`}>{req.campaignType === 'paid' ? 'Paid' : 'Barter'}</span>
                    </div>
                    <h3 className="text-lg font-semibold">{req.campaignName}</h3>
                    <p className="text-sm text-muted-foreground">{req.brandName}</p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2"><Tag size={16} /> <span>{req.productName}</span></div>
                      <div className="flex items-center gap-2"><MapPin size={16} /> <span>{req.location}</span></div>
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1"><Calendar size={16} /> {new Date(req.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        <span className="flex items-center gap-1"><Clock size={16} /> {new Date(req.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t flex flex-wrap gap-2">
                  <button onClick={() => openCancelRequest(req.id)} className="btn btn-outline text-destructive border-destructive text-xs hover:bg-destructive hover:text-white">Cancel Request</button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {showTermsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-semibold">Accept Terms & Conditions</h3>
              <button onClick={() => setShowTermsModal(false)} className="p-2 hover:bg-muted rounded-full"><X size={18} /></button>
            </div>
            <div className="p-4 space-y-3 text-sm text-muted-foreground max-h-[60vh] overflow-auto">
              <p>By accepting this brand request, you agree to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Deliver content according to the campaign brief and timeline.</li>
                <li>Follow FTC/ASCI disclosure and platform community guidelines.</li>
                <li>Allow brand to review and request reasonable edits before publishing.</li>
              </ul>
              <label className="flex items-center gap-2 text-foreground mt-2">
                <input type="checkbox" className="checkbox" checked={acceptChecked} onChange={(e) => setAcceptChecked(e.target.checked)} />
                <span>I have read and accept the terms and conditions.</span>
              </label>
            </div>
            <div className="p-4 border-t flex justify-end gap-2">
              <button onClick={() => setShowTermsModal(false)} className="btn btn-outline">Cancel</button>
              <button onClick={handleConfirmAccept} className="btn btn-primary">Confirm & Accept</button>
            </div>
          </div>
        </div>
      )}

      {showRejectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-semibold">Provide Rejection Feedback</h3>
              <button onClick={() => setShowRejectModal(false)} className="p-2 hover:bg-muted rounded-full"><X size={18} /></button>
            </div>
            <div className="p-4 space-y-3">
              <label className="text-sm text-muted-foreground">Reason for rejecting this request</label>
              <textarea value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} className="input min-h-[120px]" placeholder="Share brief feedback to help the brand understand..." />
            </div>
            <div className="p-4 border-t flex justify-end gap-2">
              <button onClick={() => setShowRejectModal(false)} className="btn btn-outline">Cancel</button>
              <button onClick={handleConfirmReject} className="btn btn-destructive">Submit Feedback</button>
            </div>
          </div>
        </div>
      )}

      {cancelModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-semibold">Cancel Request</h3>
              <button onClick={() => setCancelModalOpen(false)} className="p-2 hover:bg-muted rounded-full"><X size={18} /></button>
            </div>
            <div className="p-4 text-sm text-muted-foreground">
              Are you sure you want to cancel this request? This action cannot be undone.
            </div>
            <div className="p-4 border-t flex justify-end gap-2">
              <button onClick={() => setCancelModalOpen(false)} className="btn btn-outline">Keep Request</button>
              <button onClick={confirmCancelRequest} className="btn btn-destructive">Cancel Request</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatorBrands;
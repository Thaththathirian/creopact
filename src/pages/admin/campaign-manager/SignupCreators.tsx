import { useState, useEffect } from 'react';
import { useAdminStore } from '../../../stores/admin';
import { Creator } from '../../../types/admin';
import { Users, CheckCircle2, XCircle, Clock, Instagram, Mail, Phone } from 'lucide-react';
import { toast } from 'react-hot-toast';

const SignupCreators = () => {
  const { getCreators, verifyCreator, rejectCreator, currentAdmin } = useAdminStore();
  const [creators, setCreators] = useState<Creator[]>([]);
  const [activeTab, setActiveTab] = useState<'requested' | 'verified' | 'rejected'>('requested');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  
  useEffect(() => {
    const loadCreators = async () => {
      setIsLoading(true);
      try {
        const creatorsData = await getCreators();
        setCreators(creatorsData);
      } catch (error) {
        console.error('Failed to load creators:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadCreators();
  }, [getCreators]);
  
  const filteredCreators = creators.filter(creator => {
    if (activeTab === 'requested') return creator.status === 'requested';
    if (activeTab === 'verified') return creator.status === 'verified';
    if (activeTab === 'rejected') return creator.status === 'rejected';
    return false;
  });
  
  const handleVerify = async (creatorId: string) => {
    try {
      await verifyCreator(creatorId, currentAdmin?.id || '');
      setCreators(prev => prev.map(creator => 
        creator.id === creatorId 
          ? { ...creator, status: 'verified', verifiedBy: currentAdmin?.id, verifiedAt: new Date().toISOString() }
          : creator
      ));
      toast.success('Creator verified successfully!');
    } catch (error) {
      toast.error('Failed to verify creator');
    }
  };
  
  const handleReject = async () => {
    if (!selectedCreator || !rejectionReason.trim()) {
      toast.error('Please provide a rejection reason');
      return;
    }
    
    try {
      await rejectCreator(selectedCreator.id, rejectionReason, currentAdmin?.id || '');
      setCreators(prev => prev.map(creator => 
        creator.id === selectedCreator.id 
          ? { ...creator, status: 'rejected', verifiedBy: currentAdmin?.id, rejectionReason }
          : creator
      ));
      toast.success('Creator rejected successfully!');
      setShowRejectModal(false);
      setSelectedCreator(null);
      setRejectionReason('');
    } catch (error) {
      toast.error('Failed to reject creator');
    }
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  const formatFollowers = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };
  
  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold">Creator Verification</h2>
        <p className="text-muted-foreground">Review and verify creator applications</p>
      </div>
      
      {/* Tab Navigation */}
      <div className="flex space-x-1 rounded-lg bg-muted p-1">
        <button
          onClick={() => setActiveTab('requested')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'requested'
              ? 'bg-white shadow text-warning'
              : 'hover:bg-white/50'
          }`}
        >
          <Clock size={16} />
          <span>Requested ({creators.filter(c => c.status === 'requested').length})</span>
        </button>
        <button
          onClick={() => setActiveTab('verified')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'verified'
              ? 'bg-white shadow text-success'
              : 'hover:bg-white/50'
          }`}
        >
          <CheckCircle2 size={16} />
          <span>Verified ({creators.filter(c => c.status === 'verified').length})</span>
        </button>
        <button
          onClick={() => setActiveTab('rejected')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'rejected'
              ? 'bg-white shadow text-destructive'
              : 'hover:bg-white/50'
          }`}
        >
          <XCircle size={16} />
          <span>Rejected ({creators.filter(c => c.status === 'rejected').length})</span>
        </button>
      </div>
      
      {/* Creators List */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="text-muted-foreground mt-4">Loading creators...</p>
        </div>
      ) : filteredCreators.length > 0 ? (
        <div className="grid gap-4">
          {filteredCreators.map(creator => (
            <div key={creator.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users size={20} className="text-primary" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{creator.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        creator.status === 'verified' ? 'bg-green-100 text-green-800' :
                        creator.status === 'requested' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {creator.status === 'requested' ? 'Pending' : creator.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm mb-3">
                      <div className="flex items-center gap-2">
                        <Mail size={14} className="text-muted-foreground" />
                        <span>{creator.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone size={14} className="text-muted-foreground" />
                        <span>{creator.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Instagram size={14} className="text-muted-foreground" />
                        <span>{creator.instagramHandle}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={14} className="text-muted-foreground" />
                        <span>{formatFollowers(creator.followers)} followers</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-3">
                      {creator.categories.map(category => (
                        <span key={category} className="px-2 py-1 bg-muted text-xs rounded-full">
                          {category}
                        </span>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Engagement Rate:</span>
                        <span className="ml-2 font-medium">{creator.engagement}%</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Applied:</span>
                        <span className="ml-2">{formatDate(creator.createdAt)}</span>
                      </div>
                      {creator.verifiedAt && (
                        <div>
                          <span className="text-muted-foreground">Verified:</span>
                          <span className="ml-2">{formatDate(creator.verifiedAt)}</span>
                        </div>
                      )}
                      {creator.rejectionReason && (
                        <div className="md:col-span-2">
                          <span className="text-muted-foreground">Rejection Reason:</span>
                          <p className="text-destructive text-sm mt-1">{creator.rejectionReason}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {activeTab === 'requested' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleVerify(creator.id)}
                      className="btn btn-success text-xs"
                    >
                      <CheckCircle2 size={14} className="mr-1" />
                      Verify
                    </button>
                    <button
                      onClick={() => {
                        setSelectedCreator(creator);
                        setShowRejectModal(true);
                      }}
                      className="btn btn-outline text-destructive border-destructive text-xs hover:bg-destructive hover:text-white"
                    >
                      <XCircle size={14} className="mr-1" />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-muted/30 rounded-lg">
          <Users size={48} className="mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground">
            {activeTab === 'requested' ? 'No pending creator applications' :
             activeTab === 'verified' ? 'No verified creators yet' :
             'No rejected creators'}
          </p>
        </div>
      )}
      
      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Reject Creator Application</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Please provide a reason for rejecting <strong>{selectedCreator?.name}</strong>'s application.
            </p>
            
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Enter rejection reason..."
              className="input min-h-[100px] mb-4"
              rows={4}
            />
            
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setSelectedCreator(null);
                  setRejectionReason('');
                }}
                className="btn btn-outline flex-1"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                className="btn btn-destructive flex-1"
                disabled={!rejectionReason.trim()}
              >
                Reject Creator
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignupCreators;
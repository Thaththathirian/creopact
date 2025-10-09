import { useState, useEffect } from 'react';
import { Search, CheckCircle2, XCircle, Clock, Instagram, Mail, Phone, Calendar } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Creator {
  id: string;
  uniqueId: string;
  name: string;
  email: string;
  phone: string;
  instagramLink: string;
  categories: string[];
  verificationStatus: 'pending' | 'verified' | 'rejected';
  registeredAt: string;
  termsAccepted: boolean;
}

// Mock data for demonstration
const mockCreators: Creator[] = [
  {
    id: 'creator-1',
    uniqueId: 'CRT-20251009-12345',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1234567890',
    instagramLink: 'https://instagram.com/johndoe',
    categories: ['Fashion', 'Lifestyle'],
    verificationStatus: 'pending',
    registeredAt: new Date().toISOString(),
    termsAccepted: true,
  },
  {
    id: 'creator-2',
    uniqueId: 'CRT-20251008-67890',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    phone: '+9876543210',
    instagramLink: 'https://instagram.com/janesmith',
    categories: ['Beauty', 'Fashion', 'Travel'],
    verificationStatus: 'pending',
    registeredAt: new Date(Date.now() - 86400000).toISOString(),
    termsAccepted: true,
  },
];

const CreatorVerification = () => {
  const [creators, setCreators] = useState<Creator[]>(mockCreators);
  const [filteredCreators, setFilteredCreators] = useState<Creator[]>(mockCreators);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'verified' | 'rejected'>('pending');
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    filterCreators();
  }, [searchTerm, statusFilter, creators]);

  const filterCreators = () => {
    let filtered = creators;

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(c => c.verificationStatus === statusFilter);
    }

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.uniqueId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.phone.includes(searchTerm)
      );
    }

    setFilteredCreators(filtered);
  };

  const handleVerifyCreator = async (creatorId: string, status: 'verified' | 'rejected') => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCreators(prev =>
        prev.map(c =>
          c.id === creatorId
            ? { ...c, verificationStatus: status }
            : c
        )
      );
      
      toast.success(`Creator ${status === 'verified' ? 'verified' : 'rejected'} successfully!`);
      setSelectedCreator(null);
    } catch (error) {
      toast.error('Failed to update verification status');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="px-2 py-1 bg-warning/10 text-warning text-xs rounded-full font-medium flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </span>
        );
      case 'verified':
        return (
          <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full font-medium flex items-center">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Verified
          </span>
        );
      case 'rejected':
        return (
          <span className="px-2 py-1 bg-destructive/10 text-destructive text-xs rounded-full font-medium flex items-center">
            <XCircle className="h-3 w-3 mr-1" />
            Rejected
          </span>
        );
      default:
        return null;
    }
  };

  const getTimeElapsed = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Less than an hour ago';
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold">Creator Verification</h2>
        <p className="text-muted-foreground mt-1">
          Review and verify creator accounts
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <p className="text-sm text-muted-foreground">Total Creators</p>
          <p className="text-2xl font-bold mt-1">{creators.length}</p>
        </div>
        <div className="card border-l-4 border-warning">
          <p className="text-sm text-muted-foreground">Pending Review</p>
          <p className="text-2xl font-bold mt-1 text-warning">
            {creators.filter(c => c.verificationStatus === 'pending').length}
          </p>
        </div>
        <div className="card border-l-4 border-success">
          <p className="text-sm text-muted-foreground">Verified</p>
          <p className="text-2xl font-bold mt-1 text-success">
            {creators.filter(c => c.verificationStatus === 'verified').length}
          </p>
        </div>
        <div className="card border-l-4 border-destructive">
          <p className="text-sm text-muted-foreground">Rejected</p>
          <p className="text-2xl font-bold mt-1 text-destructive">
            {creators.filter(c => c.verificationStatus === 'rejected').length}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              type="text"
              placeholder="Search by name, email, ID, or phone..."
              className="input pl-10 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-4 py-2 text-sm rounded-md transition-colors ${
                statusFilter === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('pending')}
              className={`px-4 py-2 text-sm rounded-md transition-colors ${
                statusFilter === 'pending'
                  ? 'bg-warning text-white'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setStatusFilter('verified')}
              className={`px-4 py-2 text-sm rounded-md transition-colors ${
                statusFilter === 'verified'
                  ? 'bg-success text-white'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              Verified
            </button>
            <button
              onClick={() => setStatusFilter('rejected')}
              className={`px-4 py-2 text-sm rounded-md transition-colors ${
                statusFilter === 'rejected'
                  ? 'bg-destructive text-white'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              Rejected
            </button>
          </div>
        </div>
      </div>

      {/* Creators List */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-medium text-sm">Creator ID</th>
                <th className="text-left py-3 px-4 font-medium text-sm">Name</th>
                <th className="text-left py-3 px-4 font-medium text-sm">Contact</th>
                <th className="text-left py-3 px-4 font-medium text-sm">Categories</th>
                <th className="text-left py-3 px-4 font-medium text-sm">Registered</th>
                <th className="text-left py-3 px-4 font-medium text-sm">Status</th>
                <th className="text-left py-3 px-4 font-medium text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCreators.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-muted-foreground">
                    No creators found
                  </td>
                </tr>
              ) : (
                filteredCreators.map((creator) => (
                  <tr key={creator.id} className="border-b hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4">
                      <span className="font-mono text-xs bg-primary/10 px-2 py-1 rounded">
                        {creator.uniqueId}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium">{creator.name}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-sm space-y-1">
                        <div className="flex items-center text-muted-foreground">
                          <Mail className="h-3 w-3 mr-1" />
                          {creator.email}
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Phone className="h-3 w-3 mr-1" />
                          {creator.phone}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1">
                        {creator.categories.slice(0, 2).map((cat) => (
                          <span key={cat} className="px-2 py-1 bg-muted text-xs rounded">
                            {cat}
                          </span>
                        ))}
                        {creator.categories.length > 2 && (
                          <span className="px-2 py-1 bg-muted text-xs rounded">
                            +{creator.categories.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-sm text-muted-foreground">
                        {getTimeElapsed(creator.registeredAt)}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(creator.verificationStatus)}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => setSelectedCreator(creator)}
                        className="btn btn-outline btn-sm"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Modal */}
      {selectedCreator && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden animate-fadeIn">
            <div className="p-6 border-b">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold">Review Creator Profile</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Verify the creator's information before approval
                  </p>
                </div>
                {getStatusBadge(selectedCreator.verificationStatus)}
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-[60vh] space-y-6">
              {/* Creator ID */}
              <div>
                <label className="block text-sm font-medium mb-2">Creator ID</label>
                <div className="font-mono text-sm bg-primary/10 px-3 py-2 rounded inline-block">
                  {selectedCreator.uniqueId}
                </div>
              </div>

              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <p className="text-sm">{selectedCreator.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Registration Date</label>
                  <div className="flex items-center text-sm">
                    <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                    {new Date(selectedCreator.registeredAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <div className="flex items-center text-sm">
                    <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                    {selectedCreator.email}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <div className="flex items-center text-sm">
                    <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                    {selectedCreator.phone}
                  </div>
                </div>
              </div>

              {/* Instagram Link */}
              <div>
                <label className="block text-sm font-medium mb-2">Instagram Profile</label>
                <div className="flex items-center">
                  <Instagram className="h-4 w-4 mr-2 text-muted-foreground" />
                  <a
                    href={selectedCreator.instagramLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    {selectedCreator.instagramLink}
                  </a>
                </div>
              </div>

              {/* Categories */}
              <div>
                <label className="block text-sm font-medium mb-2">Content Categories</label>
                <div className="flex flex-wrap gap-2">
                  {selectedCreator.categories.map((category) => (
                    <span
                      key={category}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-md"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              {/* Terms Acceptance */}
              <div>
                <label className="block text-sm font-medium mb-2">Terms & Conditions</label>
                <div className="flex items-center">
                  {selectedCreator.termsAccepted ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 mr-2 text-success" />
                      <span className="text-sm text-success">Accepted</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 mr-2 text-destructive" />
                      <span className="text-sm text-destructive">Not Accepted</span>
                    </>
                  )}
                </div>
              </div>

              {/* Verification Notes */}
              <div>
                <label className="block text-sm font-medium mb-2">Verification Notes (Optional)</label>
                <textarea
                  className="input w-full h-24 resize-none"
                  placeholder="Add any notes about this verification..."
                />
              </div>
            </div>
            
            <div className="p-6 border-t bg-muted/30">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCreator(null)}
                  className="btn btn-outline flex-1"
                  disabled={isLoading}
                >
                  Close
                </button>
                {selectedCreator.verificationStatus === 'pending' && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleVerifyCreator(selectedCreator.id, 'rejected')}
                      className="btn bg-destructive text-white hover:bg-destructive/90 flex-1"
                      disabled={isLoading}
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Reject
                    </button>
                    <button
                      type="button"
                      onClick={() => handleVerifyCreator(selectedCreator.id, 'verified')}
                      className="btn bg-success text-white hover:bg-success/90 flex-1"
                      disabled={isLoading}
                    >
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Verify
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatorVerification;


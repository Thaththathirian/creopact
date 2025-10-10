import { useState, useEffect } from 'react';
import { useCampaignStore } from '../../../stores/campaign';
import { useAdminStore } from '../../../stores/admin';
import { Campaign } from '../../../stores/campaign';
import { SupportTicket } from '../../../types/admin';
import { Briefcase, CheckCircle2, Clock, AlertTriangle, Headphones, Calendar, IndianRupee, Filter, Phone, MessageCircle, User, Edit, Save, X } from 'lucide-react';
import { toast } from 'react-hot-toast';

const MyCampaigns = () => {
  const { getCampaigns, updateCampaignStatus } = useCampaignStore();
  const { getSupportTickets, assignTicket, resolveTicket, currentAdmin } = useAdminStore();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([]);
  const [activeTab, setActiveTab] = useState<'ongoing' | 'completed' | 'support'>('ongoing');
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [dateFilters, setDateFilters] = useState({
    month: '',
    year: '',
  });
  const [editingCampaign, setEditingCampaign] = useState<string | null>(null);
  const [editingStatus, setEditingStatus] = useState<string>('');
  const [showCallModal, setShowCallModal] = useState<SupportTicket | null>(null);
  const [callNotes, setCallNotes] = useState<string>('');
  
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [campaignsData, ticketsData] = await Promise.all([
          getCampaigns(),
          getSupportTickets()
        ]);
        // Filter campaigns assigned to current admin (mock logic)
        const myCampaigns = campaignsData.filter(campaign => 
          // In real app, this would check if campaign is assigned to current admin
          ['active', 'completed', 'pending_approval'].includes(campaign.status)
        );
        setCampaigns(myCampaigns);
        setSupportTickets(ticketsData);
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadData();
  }, [getCampaigns, getSupportTickets]);
  
  const ongoingCampaigns = campaigns.filter(c => 
    ['active', 'pending_approval', 'script_confirmation', 'product_dispatched', 'product_received', 'shoot_started', 'video_uploaded', 'feedback_given'].includes(c.status)
  );

  // Filter completed campaigns with date filters if applied
  const completedCampaigns = campaigns.filter(c => {
    // First filter by status
    const statusMatch = 
    ['completed', 'rejected'].includes(c.status)
    
    if (!statusMatch) return false;
    
    // Then apply date filters if they are set
    if (dateFilters.month || dateFilters.year) {
      const campaignDate = new Date(c.updatedAt); // Using updatedAt as completion date
      
      if (dateFilters.month && dateFilters.year) {
        // Filter by both month and year
        return campaignDate.getMonth() + 1 === parseInt(dateFilters.month) && 
               campaignDate.getFullYear() === parseInt(dateFilters.year);
      } else if (dateFilters.month) {
        // Filter by month only
        return campaignDate.getMonth() + 1 === parseInt(dateFilters.month);
      } else if (dateFilters.year) {
        // Filter by year only
        return campaignDate.getFullYear() === parseInt(dateFilters.year);
      }
    }
    
    // If no date filters or they match, include the campaign
    return true;
  });
  
  const openTickets = supportTickets.filter(t => 
    ['open', 'in_progress'].includes(t.status)
  );
  
  const handleStatusUpdate = async (campaignId: string, status: string) => {
    try {
      await updateCampaignStatus(campaignId, status as any);
      setCampaigns(prev => prev.map(campaign => 
        campaign.id === campaignId ? { ...campaign, status: status as any } : campaign
      ));
      toast.success('Campaign status updated!');
    } catch (error) {
      toast.error('Failed to update campaign status');
    }
  };
  
  const handleAssignTicket = async (ticketId: string) => {
    try {
      await assignTicket(ticketId, currentAdmin?.id || '');
      setSupportTickets(prev => prev.map(ticket => 
        ticket.id === ticketId ? { ...ticket, assignedTo: currentAdmin?.id, status: 'in_progress' } : ticket
      ));
      toast.success('Ticket assigned to you!');
    } catch (error) {
      toast.error('Failed to assign ticket');
    }
  };
  
  const handleResolveTicket = async (ticketId: string) => {
    try {
      await resolveTicket(ticketId);
      setSupportTickets(prev => prev.map(ticket => 
        ticket.id === ticketId ? { ...ticket, status: 'resolved' } : ticket
      ));
      toast.success('Ticket resolved successfully!');
    } catch (error) {
      toast.error('Failed to resolve ticket');
    }
  };

  const handleStartEditing = (campaignId: string, currentStatus: string) => {
    setEditingCampaign(campaignId);
    setEditingStatus(currentStatus);
  };

  const handleSaveStatus = async (campaignId: string) => {
    try {
      await updateCampaignStatus(campaignId, editingStatus as any);
      setCampaigns(prev => prev.map(campaign => 
        campaign.id === campaignId ? { ...campaign, status: editingStatus as any } : campaign
      ));
      setEditingCampaign(null);
      setEditingStatus('');
      toast.success('Campaign status updated successfully!');
    } catch (error) {
      toast.error('Failed to update campaign status');
    }
  };

  const handleCancelEditing = () => {
    setEditingCampaign(null);
    setEditingStatus('');
  };

  const handleCallTicket = (ticket: SupportTicket) => {
    setShowCallModal(ticket);
    setCallNotes('');
  };

  const handleEndCall = async () => {
    if (!showCallModal) return;
    
    try {
      // In a real app, this would log the call and update the ticket
      console.log(`Call ended with ${showCallModal.raisedByName}. Notes: ${callNotes}`);
      toast.success(`Call logged with ${showCallModal.raisedByName}`);
      
      // Optionally resolve the ticket after the call
      if (callNotes.trim()) {
        await resolveTicket(showCallModal.id);
        setSupportTickets(prev => prev.map(ticket => 
          ticket.id === showCallModal.id ? { ...ticket, status: 'resolved' } : ticket
        ));
        toast.success('Ticket resolved after call!');
      }
      
      setShowCallModal(null);
      setCallNotes('');
    } catch (error) {
      toast.error('Failed to log call');
    }
  };
  
  // Generate month options
  const months = [
    { value: '1', label: 'January' },
    { value: '2', label: 'February' },
    { value: '3', label: 'March' },
    { value: '4', label: 'April' },
    { value: '5', label: 'May' },
    { value: '6', label: 'June' },
    { value: '7', label: 'July' },
    { value: '8', label: 'August' },
    { value: '9', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' },
  ];
  
  // Generate year options (current year and 5 years back)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 6 }, (_, i) => currentYear - i);
  
  const resetFilters = () => {
    setDateFilters({
      month: '',
      year: '',
    });
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'pending_approval': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold">My Campaigns</h2>
        <p className="text-muted-foreground">Manage your assigned campaigns and support tickets</p>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Ongoing Campaigns</p>
              <h3 className="text-2xl font-bold">{ongoingCampaigns.length}</h3>
            </div>
            <Briefcase className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        
        <div className="card border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Completed</p>
              <h3 className="text-2xl font-bold">{completedCampaigns.length}</h3>
            </div>
            <CheckCircle2 className="h-8 w-8 text-green-500" />
          </div>
        </div>
        
        <div className="card border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Open Tickets</p>
              <h3 className="text-2xl font-bold">{openTickets.length}</h3>
            </div>
            <Headphones className="h-8 w-8 text-orange-500" />
          </div>
        </div>
      </div>
      
      {/* Tab Navigation */}
      <div className="flex space-x-1 rounded-lg bg-muted p-1">
        <button
          onClick={() => setActiveTab('ongoing')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'ongoing'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <Clock size={16} />
          <span>Ongoing ({ongoingCampaigns.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'completed'
              ? 'bg-white shadow text-green-600'
              : 'hover:bg-white/50'
          }`}
        >
          <CheckCircle2 size={16} />
          <span>Completed ({completedCampaigns.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('support')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'support'
              ? 'bg-white shadow text-orange-600'
              : 'hover:bg-white/50'
          }`}
        >
          <Headphones size={16} />
          <span>Support Tickets ({openTickets.length})</span>
        </button>
      </div>

      {/* Date Filter Button - Only show for completed tab */}
      {activeTab === 'completed' && (
        <div className="flex justify-end mt-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn btn-outline flex items-center gap-2"
          >
            <Filter size={16} />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>
      )}
      
      {/* Date Filters - Only show for completed tab */}
      {activeTab === 'completed' && showFilters && (
        <div className="card p-4 bg-muted/20 mt-4">
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={18} className="text-primary" />
            <h3 className="font-medium">Date Filters</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Month</label>
              <select
                value={dateFilters.month}
                onChange={(e) => setDateFilters(prev => ({ ...prev, month: e.target.value }))}
                className="input"
              >
                <option value="">All Months</option>
                {months.map(month => (
                  <option key={month.value} value={month.value}>{month.label}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Year</label>
              <select
                value={dateFilters.year}
                onChange={(e) => setDateFilters(prev => ({ ...prev, year: e.target.value }))}
                className="input"
              >
                <option value="">All Years</option>
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-end">
              <button
                onClick={resetFilters}
                className="btn btn-outline w-full"
                disabled={!dateFilters.month && !dateFilters.year}
              >
                Reset Filters
              </button>
            </div>
          </div>
          
          {(dateFilters.month || dateFilters.year) && (
            <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Filter size={16} className="text-primary" />
                  <span className="text-sm font-medium">Active Filters:</span>
                </div>
                <div className="text-sm">
                  {dateFilters.month && (
                    <span className="mr-2">
                      Month: <span className="font-medium">{months.find(m => m.value === dateFilters.month)?.label}</span>
                    </span>
                  )}
                  {dateFilters.year && (
                    <span>
                      Year: <span className="font-medium">{dateFilters.year}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* Content based on active tab */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="text-muted-foreground mt-4">Loading...</p>
        </div>
      ) : (
        <>
          {/* Ongoing Campaigns */}
          {activeTab === 'ongoing' && (
            <div className="space-y-4">
              {ongoingCampaigns.length > 0 ? (
                ongoingCampaigns.map(campaign => (
                  <div key={campaign.id} className="card hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{campaign.campaignName}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
                            {campaign.status.replace('_', ' ')}
                          </span>
                        </div>
                        
                        <p className="text-muted-foreground mb-3">{campaign.brandName}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Calendar size={14} className="text-muted-foreground" />
                            <span>Due: {formatDate(campaign.endDate)}</span>
                          </div>
                          {campaign.campaignType === 'paid' && campaign.paymentAmount && (
                            <div className="flex items-center gap-2">
                              <IndianRupee size={14} className="text-muted-foreground" />
                              <span>₹{campaign.paymentAmount.toLocaleString()}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">Type:</span>
                            <span className="capitalize">{campaign.campaignType}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {editingCampaign === campaign.id ? (
                          <div className="flex items-center gap-2">
                            <select
                              value={editingStatus}
                              onChange={(e) => setEditingStatus(e.target.value)}
                              className="input text-xs max-w-[150px]"
                            >
                              <option value="pending_approval">Pending Approval</option>
                              <option value="active">Active</option>
                              <option value="script_confirmation">Script Confirmation</option>
                              <option value="product_dispatched">Product Dispatched</option>
                              <option value="product_received">Product Received</option>
                              <option value="shoot_started">Shoot Started</option>
                              <option value="store_visited">Store Visited</option>
                              <option value="shoot_completed">Shoot Completed</option>
                              <option value="video_uploaded">Video Uploaded</option>
                              <option value="feedback_given">Feedback Given</option>
                              <option value="completed">Completed</option>
                              <option value="rejected">Rejected</option>
                            </select>
                            <button
                              onClick={() => handleSaveStatus(campaign.id)}
                              className="p-1.5 text-green-600 hover:bg-green-50 rounded-full transition-colors"
                              title="Save Status"
                            >
                              <Save size={14} />
                            </button>
                            <button
                              onClick={handleCancelEditing}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                              title="Cancel"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleStartEditing(campaign.id, campaign.status)}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                              title="Edit Status"
                            >
                              <Edit size={14} />
                            </button>
                            <span className="text-sm text-muted-foreground">
                              {campaign.status.replace('_', ' ')}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-muted/30 rounded-lg">
                  <Briefcase size={48} className="mx-auto text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">No ongoing campaigns assigned</p>
                </div>
              )}
            </div>
          )}
          
          {/* Completed Campaigns */}
          {activeTab === 'completed' && (
            <div className="space-y-4">
              {completedCampaigns.length > 0 ? (
                completedCampaigns.map(campaign => (
                  <div key={campaign.id} className="card opacity-75">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{campaign.campaignName}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
                            {campaign.status}
                          </span>
                        </div>
                        
                        <p className="text-muted-foreground mb-3">{campaign.brandName}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Calendar size={14} className="text-muted-foreground" />
                            <div>
                              <div>Completed: {formatDate(campaign.updatedAt)}</div>
                              <div className="text-xs text-muted-foreground">
                                {new Date(campaign.updatedAt).toLocaleTimeString('en-US', {
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock size={14} className="text-muted-foreground" />
                            <div>
                              <div>Duration: {Math.ceil((new Date(campaign.updatedAt).getTime() - new Date(campaign.createdAt).getTime()) / (1000 * 60 * 60 * 24))} days</div>
                              <div className="text-xs text-muted-foreground">
                                Started: {formatDate(campaign.startDate)}
                              </div>
                            </div>
                          </div>
                          {campaign.campaignType === 'paid' && campaign.paymentAmount && (
                            <div className="flex items-center gap-2">
                              <IndianRupee size={14} className="text-muted-foreground" />
                              <span>₹{campaign.paymentAmount.toLocaleString()}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">Type:</span>
                            <span className="capitalize">{campaign.campaignType}</span>
                          </div>
                        </div>
                      </div>
                      
                      <CheckCircle2 className="h-6 w-6 text-green-500" />
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-muted/30 rounded-lg">
                  <CheckCircle2 size={48} className="mx-auto text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">No completed campaigns yet</p>
                  {(dateFilters.month || dateFilters.year) && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Try adjusting or clearing your date filters
                    </p>
                  )}
                  <button
                    onClick={resetFilters}
                    className="btn btn-outline mt-4"
                    disabled={!dateFilters.month && !dateFilters.year}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          )}
          
          {/* Support Tickets */}
          {activeTab === 'support' && (
            <div className="space-y-4">
              {openTickets.length > 0 ? (
                openTickets.map(ticket => (
                  <div key={ticket.id} className="card hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold">{ticket.subject}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                            {ticket.priority} priority
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            ticket.status === 'open' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {ticket.status.replace('_', ' ')}
                          </span>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-2">{ticket.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Campaign:</span>
                            <span className="ml-2 font-medium">{ticket.campaignName}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Raised by:</span>
                            <span className="ml-2">{ticket.raisedByName} ({ticket.raisedBy})</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Date:</span>
                            <span className="ml-2">{formatDate(ticket.createdAt)}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        {ticket.status === 'open' && (
                          <button
                            onClick={() => handleAssignTicket(ticket.id)}
                            className="btn btn-outline text-xs"
                          >
                            Assign to Me
                          </button>
                        )}
                        {ticket.status === 'in_progress' && ticket.assignedTo === currentAdmin?.id && (
                          <>
                            <button
                              onClick={() => handleCallTicket(ticket)}
                              className="btn btn-primary text-xs flex items-center gap-1"
                            >
                              <Phone size={12} />
                              Call
                            </button>
                            <button
                              onClick={() => handleResolveTicket(ticket.id)}
                              className="btn btn-success text-xs"
                            >
                              Resolve
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-muted/30 rounded-lg">
                  <Headphones size={48} className="mx-auto text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">No open support tickets</p>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Call Modal */}
      {showCallModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Call Support Ticket</h3>
              <button
                onClick={() => setShowCallModal(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="bg-muted/30 p-4 rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  <User size={20} className="text-primary" />
                  <div>
                    <h4 className="font-medium">{showCallModal.raisedByName}</h4>
                    <p className="text-sm text-muted-foreground">
                      {showCallModal.raisedBy === 'brand' ? 'Brand Representative' : 'Creator'}
                    </p>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  <p><strong>Campaign:</strong> {showCallModal.campaignName}</p>
                  <p><strong>Issue:</strong> {showCallModal.subject}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-center py-4">
                <div className="text-center">
                  <div className="h-16 w-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                    <Phone size={32} className="text-green-600" />
                  </div>
                  <p className="text-lg font-medium">Calling {showCallModal.raisedByName}...</p>
                  <p className="text-sm text-muted-foreground">Please resolve the issue and take notes</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Call Notes</label>
                <textarea
                  value={callNotes}
                  onChange={(e) => setCallNotes(e.target.value)}
                  placeholder="Document the resolution steps and outcome..."
                  className="input"
                  rows={4}
                />
              </div>
            </div>
            
            <div className="flex gap-2 mt-6">
              <button
                onClick={() => setShowCallModal(null)}
                className="btn btn-outline flex-1"
              >
                Cancel Call
              </button>
              <button
                onClick={handleEndCall}
                className="btn btn-success flex-1 flex items-center justify-center gap-2"
              >
                <Phone size={16} />
                End Call
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyCampaigns;
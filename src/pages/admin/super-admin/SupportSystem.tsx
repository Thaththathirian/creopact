import React, { useState, useEffect } from 'react';
import { 
  Headphones, 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Eye, 
  Download, 
  RefreshCw,
  MessageSquare,
  Users,
  Building2,
  FileText,
  AlertTriangle,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { SupportTicket } from '../../../types/admin';

const SupportSystem = () => {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<SupportTicket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showTicketDetails, setShowTicketDetails] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'creator' | 'brand'>('all');
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    dateRange: '30',
    searchTerm: ''
  });
  const [replyText, setReplyText] = useState('');
  
  // Mock data for demonstration
  const mockSupportTickets: SupportTicket[] = [
    {
      id: 'ticket-1',
      campaignId: 'campaign-1',
      campaignName: 'New Smartphone Launch',
      raisedBy: 'creator',
      raisedByName: 'Sarah Johnson',
      subject: 'Payment not received after campaign completion',
      description: 'I completed the campaign two weeks ago but haven\'t received the payment yet. The campaign status shows completed.',
      priority: 'high',
      status: 'open',
      createdAt: '2025-04-15T10:30:00Z',
      messages: [
        {
          id: 'msg-1',
          sender: 'creator',
          senderName: 'Sarah Johnson',
          content: 'I completed the campaign two weeks ago but haven\'t received the payment yet. The campaign status shows completed.',
          timestamp: '2025-04-15T10:30:00Z'
        }
      ]
    },
    {
      id: 'ticket-2',
      campaignId: 'campaign-2',
      campaignName: 'Summer Collection Launch',
      raisedBy: 'brand',
      raisedByName: 'Fashion Forward',
      subject: 'Creator not responding to messages',
      description: 'The assigned creator has not responded to our messages for 3 days regarding script confirmation.',
      priority: 'medium',
      status: 'in_progress',
      assignedTo: 'admin-1',
      createdAt: '2025-04-18T14:45:00Z',
      messages: [
        {
          id: 'msg-2',
          sender: 'brand',
          senderName: 'Fashion Forward',
          content: 'The assigned creator has not responded to our messages for 3 days regarding script confirmation.',
          timestamp: '2025-04-18T14:45:00Z'
        },
        {
          id: 'msg-3',
          sender: 'admin',
          senderName: 'Support Team',
          content: 'We\'ve reached out to the creator and are waiting for their response. We\'ll update you as soon as we hear back.',
          timestamp: '2025-04-19T09:30:00Z'
        }
      ]
    },
    {
      id: 'ticket-3',
      campaignId: 'campaign-3',
      campaignName: 'Eco-Friendly Power Bank',
      raisedBy: 'creator',
      raisedByName: 'Emma Davis',
      subject: 'Product not received as scheduled',
      description: 'The product was supposed to arrive yesterday but tracking shows it is still in transit.',
      priority: 'medium',
      status: 'resolved',
      assignedTo: 'admin-2',
      resolvedAt: '2025-04-16T15:20:00Z',
      createdAt: '2025-04-14T11:30:00Z',
      messages: [
        {
          id: 'msg-4',
          sender: 'creator',
          senderName: 'Emma Davis',
          content: 'The product was supposed to arrive yesterday but tracking shows it is still in transit.',
          timestamp: '2025-04-14T11:30:00Z'
        },
        {
          id: 'msg-5',
          sender: 'admin',
          senderName: 'Support Team',
          content: 'We\'ve contacted the shipping company and they\'ve confirmed the package will be delivered today. Please let us know once you receive it.',
          timestamp: '2025-04-14T14:15:00Z'
        },
        {
          id: 'msg-6',
          sender: 'creator',
          senderName: 'Emma Davis',
          content: 'I\'ve received the package. Thank you for your help!',
          timestamp: '2025-04-15T10:45:00Z'
        },
        {
          id: 'msg-7',
          sender: 'admin',
          senderName: 'Support Team',
          content: 'Great! We\'re glad to hear that. Please let us know if you need any further assistance.',
          timestamp: '2025-04-15T11:30:00Z'
        }
      ]
    },
    {
      id: 'ticket-4',
      campaignId: 'campaign-4',
      campaignName: 'Organic Snack Box',
      raisedBy: 'brand',
      raisedByName: 'Food Delight',
      subject: 'Need to change campaign requirements',
      description: 'We need to update the video requirements for our campaign. How can we do this?',
      priority: 'low',
      status: 'open',
      createdAt: '2025-04-20T09:15:00Z',
      messages: [
        {
          id: 'msg-8',
          sender: 'brand',
          senderName: 'Food Delight',
          content: 'We need to update the video requirements for our campaign. How can we do this?',
          timestamp: '2025-04-20T09:15:00Z'
        }
      ]
    },
    {
      id: 'ticket-5',
      campaignId: 'campaign-5',
      campaignName: 'Home Workout Equipment',
      raisedBy: 'creator',
      raisedByName: 'Alex Rodriguez',
      subject: 'Technical issue with video upload',
      description: 'I\'m trying to upload my completed video but keep getting an error message.',
      priority: 'high',
      status: 'in_progress',
      assignedTo: 'admin-3',
      createdAt: '2025-04-19T16:30:00Z',
      messages: [
        {
          id: 'msg-9',
          sender: 'creator',
          senderName: 'Alex Rodriguez',
          content: 'I\'m trying to upload my completed video but keep getting an error message.',
          timestamp: '2025-04-19T16:30:00Z'
        },
        {
          id: 'msg-10',
          sender: 'admin',
          senderName: 'Support Team',
          content: 'Can you please provide more details about the error message you\'re seeing? Also, what file format and size is your video?',
          timestamp: '2025-04-19T17:15:00Z'
        },
        {
          id: 'msg-11',
          sender: 'creator',
          senderName: 'Alex Rodriguez',
          content: 'The error says "Upload failed: File size exceeds limit". The video is 1.2GB in MP4 format.',
          timestamp: '2025-04-19T17:45:00Z'
        }
      ]
    }
  ];
  
  // Support metrics
  const supportMetrics = {
    openTickets: 15,
    inProgressTickets: 8,
    resolvedTickets: 42,
    averageResponseTime: '2.5 hours',
    averageResolutionTime: '1.2 days',
    satisfactionRate: 94.5,
    ticketsByType: {
      payment: 18,
      technical: 12,
      campaign: 25,
      product: 10
    }
  };
  
  useEffect(() => {
    // Simulate API call
    const loadTickets = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTickets(mockSupportTickets);
      setFilteredTickets(mockSupportTickets);
      setIsLoading(false);
    };
    
    loadTickets();
  }, []);
  
  useEffect(() => {
    let filtered = tickets.filter(ticket => {
      // Tab filter
      if (activeTab === 'creator' && ticket.raisedBy !== 'creator') {
        return false;
      }
      if (activeTab === 'brand' && ticket.raisedBy !== 'brand') {
        return false;
      }
      
      // Search term filter
      if (filters.searchTerm && !ticket.subject.toLowerCase().includes(filters.searchTerm.toLowerCase()) && 
          !ticket.description.toLowerCase().includes(filters.searchTerm.toLowerCase()) &&
          !ticket.raisedByName.toLowerCase().includes(filters.searchTerm.toLowerCase())) {
        return false;
      }
      
      // Status filter
      if (filters.status !== 'all' && ticket.status !== filters.status) {
        return false;
      }
      
      // Priority filter
      if (filters.priority !== 'all' && ticket.priority !== filters.priority) {
        return false;
      }
      
      // Date range filter
      if (filters.dateRange !== 'all') {
        const ticketDate = new Date(ticket.createdAt);
        const now = new Date();
        const daysAgo = parseInt(filters.dateRange);
        const cutoffDate = new Date(now.setDate(now.getDate() - daysAgo));
        
        if (ticketDate < cutoffDate) {
          return false;
        }
      }
      
      return true;
    });
    
    setFilteredTickets(filtered);
  }, [tickets, activeTab, filters]);
  
  const handleViewTicket = (ticket: SupportTicket) => {
    setSelectedTicket(ticket);
    setShowTicketDetails(true);
  };
  
  const handleAssignTicket = async (ticketId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedTickets = tickets.map(ticket => 
      ticket.id === ticketId 
        ? { ...ticket, status: 'in_progress' as const, assignedTo: 'super-admin' }
        : ticket
    );
    
    setTickets(updatedTickets);
    
    if (selectedTicket && selectedTicket.id === ticketId) {
      setSelectedTicket({ ...selectedTicket, status: 'in_progress', assignedTo: 'super-admin' });
    }
    
    setIsLoading(false);
    toast.success('Ticket assigned successfully');
  };
  
  const handleResolveTicket = async (ticketId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedTickets = tickets.map(ticket => 
      ticket.id === ticketId 
        ? { ...ticket, status: 'resolved' as const, resolvedAt: new Date().toISOString() }
        : ticket
    );
    
    setTickets(updatedTickets);
    
    if (selectedTicket && selectedTicket.id === ticketId) {
      setSelectedTicket({ ...selectedTicket, status: 'resolved', resolvedAt: new Date().toISOString() });
    }
    
    setIsLoading(false);
    toast.success('Ticket resolved successfully');
  };
  
  const handleSendReply = async () => {
    if (!selectedTicket || !replyText.trim()) {
      toast.error('Please enter a reply');
      return;
    }
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newMessage = {
      id: `msg-${Date.now()}`,
      sender: 'admin',
      senderName: 'Support Team',
      content: replyText,
      timestamp: new Date().toISOString()
    };
    
    const updatedTickets = tickets.map(ticket => 
      ticket.id === selectedTicket.id 
        ? { 
            ...ticket, 
            messages: [...(ticket.messages || []), newMessage],
            status: ticket.status === 'open' ? 'in_progress' as const : ticket.status,
            assignedTo: ticket.assignedTo || 'super-admin'
          }
        : ticket
    );
    
    setTickets(updatedTickets);
    
    setSelectedTicket({ 
      ...selectedTicket, 
      messages: [...(selectedTicket.messages || []), newMessage],
      status: selectedTicket.status === 'open' ? 'in_progress' : selectedTicket.status,
      assignedTo: selectedTicket.assignedTo || 'super-admin'
    });
    
    setReplyText('');
    setIsLoading(false);
    toast.success('Reply sent successfully');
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
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return (
          <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium flex items-center">
            <AlertTriangle size={12} className="mr-1" />
            Open
          </span>
        );
      case 'in_progress':
        return (
          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium flex items-center">
            <Clock size={12} className="mr-1" />
            In Progress
          </span>
        );
      case 'resolved':
        return (
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium flex items-center">
            <CheckCircle2 size={12} className="mr-1" />
            Resolved
          </span>
        );
      default:
        return null;
    }
  };
  
  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return (
          <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium">
            High
          </span>
        );
      case 'medium':
        return (
          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium">
            Medium
          </span>
        );
      case 'low':
        return (
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
            Low
          </span>
        );
      default:
        return null;
    }
  };
  
  const getEntityIcon = (entityType: string) => {
    return entityType === 'brand' ? (
      <Building2 size={16} className="text-purple-500" />
    ) : (
      <Users size={16} className="text-blue-500" />
    );
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Support System</h1>
          <p className="text-gray-600">Manage and resolve support tickets from creators and brands</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => toast.success('Export functionality would be implemented here')}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
      </div>
      
      {/* Support Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Open Tickets</p>
              <h3 className="text-2xl font-bold mt-1">{supportMetrics.openTickets}</h3>
              <p className="text-xs text-red-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +3 from yesterday
              </p>
            </div>
            <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
              <AlertTriangle size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">In Progress</p>
              <h3 className="text-2xl font-bold mt-1">{supportMetrics.inProgressTickets}</h3>
              <p className="text-xs text-blue-600 mt-1 flex items-center">
                <Clock size={12} className="mr-1" />
                Being handled
              </p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <Clock size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg. Response Time</p>
              <h3 className="text-2xl font-bold mt-1">{supportMetrics.averageResponseTime}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowDownRight size={12} className="mr-1" />
                -15% from last month
              </p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <MessageSquare size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Satisfaction Rate</p>
              <h3 className="text-2xl font-bold mt-1">{supportMetrics.satisfactionRate}%</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +2.3% from last month
              </p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
              <CheckCircle2 size={24} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="flex space-x-1 rounded-lg bg-gray-100 p-1">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'all'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <Headphones size={16} />
          <span>All Tickets</span>
        </button>
        <button
          onClick={() => setActiveTab('creator')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'creator'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <Users size={16} />
          <span>Creator Tickets</span>
        </button>
        <button
          onClick={() => setActiveTab('brand')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'brand'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <Building2 size={16} />
          <span>Brand Tickets</span>
        </button>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-500" />
          <span className="font-medium">Filters</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search tickets..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filters.searchTerm}
              onChange={(e) => setFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <select
              value={filters.priority}
              onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
            <select
              value={filters.dateRange}
              onChange={(e) => setFilters(prev => ({ ...prev, dateRange: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Time</option>
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Tickets Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Support Tickets</h3>
          <div className="text-sm text-gray-600">
            Showing {filteredTickets.length} of {tickets.length} tickets
          </div>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Ticket ID</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Subject</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Raised By</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Campaign</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Priority</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Created</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Status</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTickets.map(ticket => (
                  <tr key={ticket.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{ticket.id}</td>
                    <td className="px-4 py-3">{ticket.subject}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {getEntityIcon(ticket.raisedBy)}
                        <span>{ticket.raisedByName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <FileText size={14} className="text-gray-500" />
                        <span>{ticket.campaignName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {getPriorityBadge(ticket.priority)}
                    </td>
                    <td className="px-4 py-3">{formatDate(ticket.createdAt)}</td>
                    <td className="px-4 py-3">
                      {getStatusBadge(ticket.status)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleViewTicket(ticket)}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        View Ticket
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {!isLoading && filteredTickets.length === 0 && (
          <div className="text-center py-12">
            <Headphones className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tickets found</h3>
            <p className="text-gray-600">
              {filters.searchTerm || filters.status !== 'all' || filters.priority !== 'all' || filters.dateRange !== 'all'
                ? 'Try adjusting your filters'
                : 'No support tickets have been created yet'}
            </p>
          </div>
        )}
      </div>
      
      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Showing {filteredTickets.length} of {tickets.length} tickets
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            Previous
          </button>
          <button className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors">
            1
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            2
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            3
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            Next
          </button>
        </div>
      </div>
      
      {/* Ticket Details Modal */}
      {showTicketDetails && selectedTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Support Ticket</h2>
                <button
                  onClick={() => {
                    setShowTicketDetails(false);
                    setSelectedTicket(null);
                    setReplyText('');
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold">{selectedTicket.subject}</h2>
                    {getStatusBadge(selectedTicket.status)}
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      {getEntityIcon(selectedTicket.raisedBy)}
                      <span>{selectedTicket.raisedByName}</span>
                    </div>
                    <span>•</span>
                    <span>{formatDate(selectedTicket.createdAt)}</span>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <FileText size={16} className="text-gray-500" />
                      <span>Campaign: {selectedTicket.campaignName}</span>
                    </div>
                    <div>
                      {getPriorityBadge(selectedTicket.priority)}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col justify-center items-center md:items-end space-y-2">
                  {selectedTicket.status === 'open' && (
                    <button
                      onClick={() => handleAssignTicket(selectedTicket.id)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Assign to Me
                    </button>
                  )}
                  
                  {selectedTicket.status === 'in_progress' && (
                    <button
                      onClick={() => handleResolveTicket(selectedTicket.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Mark as Resolved
                    </button>
                  )}
                </div>
              </div>
              
              {/* Conversation Thread */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-medium mb-4">Conversation</h3>
                <div className="space-y-4">
                  {selectedTicket.messages?.map((message, index) => (
                    <div 
                      key={message.id} 
                      className={`flex ${message.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div 
                        className={`max-w-[80%] p-4 rounded-lg ${
                          message.sender === 'admin' 
                            ? 'bg-blue-100 text-blue-800' 
                            : 'bg-gray-200 text-gray-800'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-medium">{message.senderName}</span>
                          <span className="text-xs opacity-70">{formatDate(message.timestamp)}</span>
                        </div>
                        <p>{message.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                {selectedTicket.status !== 'resolved' && (
                  <div className="mt-6">
                    <h4 className="font-medium mb-2">Reply</h4>
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Type your reply here..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[100px]"
                      rows={4}
                    />
                    <div className="flex justify-end mt-2">
                      <button
                        onClick={handleSendReply}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        disabled={!replyText.trim()}
                      >
                        Send Reply
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Ticket Timeline */}
              <div>
                <h3 className="font-medium mb-4">Ticket Timeline</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                      <MessageSquare size={12} />
                    </div>
                    <div>
                      <p className="font-medium">Ticket Created</p>
                      <p className="text-sm text-gray-600">{formatDate(selectedTicket.createdAt)}</p>
                    </div>
                  </div>
                  
                  {selectedTicket.assignedTo && (
                    <div className="flex items-start gap-3">
                      <div className="h-6 w-6 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                        <Users size={12} />
                      </div>
                      <div>
                        <p className="font-medium">Assigned to Support Team</p>
                        <p className="text-sm text-gray-600">
                          {selectedTicket.messages?.find(m => m.sender === 'admin')?.timestamp 
                            ? formatDate(selectedTicket.messages.find(m => m.sender === 'admin')!.timestamp)
                            : 'Date not available'}
                        </p>
                      </div>
                    </div>
                  )}
                  
                  {selectedTicket.status === 'resolved' && selectedTicket.resolvedAt && (
                    <div className="flex items-start gap-3">
                      <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <CheckCircle2 size={12} />
                      </div>
                      <div>
                        <p className="font-medium">Ticket Resolved</p>
                        <p className="text-sm text-gray-600">{formatDate(selectedTicket.resolvedAt)}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => {
                  setShowTicketDetails(false);
                  setSelectedTicket(null);
                  setReplyText('');
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupportSystem;
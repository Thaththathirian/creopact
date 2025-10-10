import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  RefreshCw,
  Target,
  TrendingUp,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Instagram,
  Youtube,
  Twitter,
  Globe,
  UserPlus,
  CheckCircle2,
  XCircle,
  Clock,
  Star
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface SourcingMetric {
  id: string;
  date: string;
  newCreators: number;
  conversionRate: number;
  sourcingChannel: string;
  qualityScore: number;
  sourcingTeamMember: string;
}

interface SourcingTarget {
  id: string;
  name: string;
  instagramHandle: string;
  followers: number;
  engagement: number;
  categories: string[];
  status: 'pending' | 'contacted' | 'interested' | 'onboarded' | 'rejected';
  assignedTo?: string;
  contactedAt?: string;
  source: string;
}

const CreatorSourcing = () => {
  const [sourcingMetrics, setSourcingMetrics] = useState<SourcingMetric[]>([]);
  const [sourcingTargets, setSourcingTargets] = useState<SourcingTarget[]>([]);
  const [filteredTargets, setFilteredTargets] = useState<SourcingTarget[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'metrics' | 'targets'>('metrics');
  const [filters, setFilters] = useState({
    status: 'all',
    category: 'all',
    source: 'all',
    searchTerm: ''
  });
  const [showAddTarget, setShowAddTarget] = useState(false);
  const [newTarget, setNewTarget] = useState({
    name: '',
    instagramHandle: '',
    followers: '',
    engagement: '',
    categories: '',
    source: 'Instagram',
    assignedTo: '',
    status: 'pending' as SourcingTarget['status']
  });
  
  // Mock data for demonstration
  const mockSourcingMetrics: SourcingMetric[] = [
    {
      id: 'metric-1',
      date: '2025-04-22',
      newCreators: 12,
      conversionRate: 8.5,
      sourcingChannel: 'Instagram',
      qualityScore: 4.2,
      sourcingTeamMember: 'John Smith'
    },
    {
      id: 'metric-2',
      date: '2025-04-21',
      newCreators: 8,
      conversionRate: 7.2,
      sourcingChannel: 'YouTube',
      qualityScore: 3.8,
      sourcingTeamMember: 'Sarah Wilson'
    },
    {
      id: 'metric-3',
      date: '2025-04-20',
      newCreators: 15,
      conversionRate: 9.1,
      sourcingChannel: 'Instagram',
      qualityScore: 4.5,
      sourcingTeamMember: 'Mike Johnson'
    },
    {
      id: 'metric-4',
      date: '2025-04-19',
      newCreators: 10,
      conversionRate: 6.8,
      sourcingChannel: 'TikTok',
      qualityScore: 4.0,
      sourcingTeamMember: 'Lisa Brown'
    },
    {
      id: 'metric-5',
      date: '2025-04-18',
      newCreators: 7,
      conversionRate: 5.5,
      sourcingChannel: 'Referral',
      qualityScore: 4.7,
      sourcingTeamMember: 'John Smith'
    }
  ];
  
  const mockSourcingTargets: SourcingTarget[] = [
    {
      id: 'target-1',
      name: 'Jessica Kim',
      instagramHandle: '@jessicakim',
      followers: 156000,
      engagement: 4.8,
      categories: ['Beauty', 'Fashion'],
      status: 'pending',
      source: 'Instagram'
    },
    {
      id: 'target-2',
      name: 'David Lee',
      instagramHandle: '@davidlee',
      followers: 89000,
      engagement: 3.5,
      categories: ['Technology', 'Gaming'],
      status: 'contacted',
      assignedTo: 'Mike Johnson',
      contactedAt: '2025-04-20T10:30:00Z',
      source: 'YouTube'
    },
    {
      id: 'target-3',
      name: 'Maria Rodriguez',
      instagramHandle: '@mariarodriguez',
      followers: 210000,
      engagement: 5.2,
      categories: ['Fitness', 'Health'],
      status: 'interested',
      assignedTo: 'Sarah Wilson',
      contactedAt: '2025-04-18T14:45:00Z',
      source: 'Instagram'
    },
    {
      id: 'target-4',
      name: 'James Wilson',
      instagramHandle: '@jameswilson',
      followers: 67000,
      engagement: 4.1,
      categories: ['Travel', 'Lifestyle'],
      status: 'onboarded',
      assignedTo: 'Lisa Brown',
      contactedAt: '2025-04-15T09:15:00Z',
      source: 'Referral'
    },
    {
      id: 'target-5',
      name: 'Sophia Chen',
      instagramHandle: '@sophiachen',
      followers: 123000,
      engagement: 3.9,
      categories: ['Food', 'Lifestyle'],
      status: 'rejected',
      assignedTo: 'John Smith',
      contactedAt: '2025-04-16T11:30:00Z',
      source: 'TikTok'
    }
  ];
  
  // Sourcing summary data
  const sourcingSummary = {
    totalTargets: 156,
    contactedTargets: 89,
    interestedTargets: 45,
    onboardedTargets: 23,
    conversionRate: 25.8,
    averageQualityScore: 4.2
  };
  
  // Daily sourcing data for chart
  const dailySourcingData = [
    { date: 'Apr 16', newCreators: 7, conversionRate: 5.5 },
    { date: 'Apr 17', newCreators: 9, conversionRate: 6.2 },
    { date: 'Apr 18', newCreators: 7, conversionRate: 5.5 },
    { date: 'Apr 19', newCreators: 10, conversionRate: 6.8 },
    { date: 'Apr 20', newCreators: 15, conversionRate: 9.1 },
    { date: 'Apr 21', newCreators: 8, conversionRate: 7.2 },
    { date: 'Apr 22', newCreators: 12, conversionRate: 8.5 }
  ];
  
  // Channel performance data
  const channelPerformanceData = [
    { channel: 'Instagram', creators: 45, conversionRate: 8.2 },
    { channel: 'YouTube', creators: 28, conversionRate: 7.5 },
    { channel: 'TikTok', creators: 35, conversionRate: 6.9 },
    { channel: 'Referral', creators: 15, conversionRate: 9.3 }
  ];
  
  useEffect(() => {
    // Simulate API call
    const loadData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSourcingMetrics(mockSourcingMetrics);
      setSourcingTargets(mockSourcingTargets);
      setIsLoading(false);
    };
    
    loadData();
  }, []);
  
  useEffect(() => {
    let filtered = sourcingTargets.filter(target => {
      // Search term filter
      if (filters.searchTerm && !target.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) && 
          !target.instagramHandle.toLowerCase().includes(filters.searchTerm.toLowerCase())) {
        return false;
      }
      
      // Status filter
      if (filters.status !== 'all' && target.status !== filters.status) return false;
      
      // Category filter
      if (filters.category !== 'all' && !target.categories.includes(filters.category)) return false;
      
      // Source filter
      if (filters.source !== 'all' && target.source !== filters.source) return false;
      
      return true;
    });
    
    setFilteredTargets(filtered);
  }, [sourcingTargets, filters]);
  
  const formatFollowers = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full font-medium flex items-center">
            <Clock size={12} className="mr-1" />
            Pending
          </span>
        );
      case 'contacted':
        return (
          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium flex items-center">
            <Clock size={12} className="mr-1" />
            Contacted
          </span>
        );
      case 'interested':
        return (
          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium flex items-center">
            <Star size={12} className="mr-1" />
            Interested
          </span>
        );
      case 'onboarded':
        return (
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium flex items-center">
            <CheckCircle2 size={12} className="mr-1" />
            Onboarded
          </span>
        );
      case 'rejected':
        return (
          <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium flex items-center">
            <XCircle size={12} className="mr-1" />
            Rejected
          </span>
        );
      default:
        return null;
    }
  };
  
  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'Instagram':
        return <Instagram size={16} className="text-pink-500" />;
      case 'YouTube':
        return <Youtube size={16} className="text-red-500" />;
      case 'TikTok':
        return <Globe size={16} className="text-blue-500" />;
      case 'Twitter':
        return <Twitter size={16} className="text-blue-400" />;
      case 'Referral':
        return <Users size={16} className="text-green-500" />;
      default:
        return <Globe size={16} className="text-gray-500" />;
    }
  };
  
  const handleCreateTarget = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTarget.name.trim() || !newTarget.instagramHandle.trim()) {
      toast.error('Please fill name and handle');
      return;
    }
    const followersNum = Number(newTarget.followers || 0);
    const engagementNum = Number(newTarget.engagement || 0);
    const categoriesArr = newTarget.categories
      .split(',')
      .map(c => c.trim())
      .filter(Boolean);
    const created: SourcingTarget = {
      id: `target-${Date.now()}`,
      name: newTarget.name.trim(),
      instagramHandle: newTarget.instagramHandle.trim(),
      followers: isNaN(followersNum) ? 0 : followersNum,
      engagement: isNaN(engagementNum) ? 0 : engagementNum,
      categories: categoriesArr.length ? categoriesArr : ['Lifestyle'],
      status: newTarget.status,
      assignedTo: newTarget.assignedTo || undefined,
      contactedAt: newTarget.status !== 'pending' ? new Date().toISOString() : undefined,
      source: newTarget.source
    };
    setSourcingTargets(prev => [created, ...prev]);
    setShowAddTarget(false);
    setNewTarget({
      name: '', instagramHandle: '', followers: '', engagement: '', categories: '', source: 'Instagram', assignedTo: '', status: 'pending'
    });
    toast.success('Target added');
  };
  
  const renderMetricsTab = () => (
    <div className="space-y-6">
      {/* Sourcing Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Targets</p>
              <h3 className="text-2xl font-bold mt-1">{sourcingSummary.totalTargets}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +12% from last month
              </p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <Target size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
              <h3 className="text-2xl font-bold mt-1">{sourcingSummary.conversionRate}%</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +3.2% from last month
              </p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Quality Score</p>
              <h3 className="text-2xl font-bold mt-1">{sourcingSummary.averageQualityScore}/5.0</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +0.3 from last month
              </p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
              <Star size={24} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Funnel Metrics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Sourcing Funnel</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Identified</span>
              <span className="text-lg font-bold">{sourcingSummary.totalTargets}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Contacted</span>
              <span className="text-lg font-bold">{sourcingSummary.contactedTargets}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(sourcingSummary.contactedTargets / sourcingSummary.totalTargets) * 100}%` }}></div>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Interested</span>
              <span className="text-lg font-bold">{sourcingSummary.interestedTargets}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(sourcingSummary.interestedTargets / sourcingSummary.totalTargets) * 100}%` }}></div>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Onboarded</span>
              <span className="text-lg font-bold">{sourcingSummary.onboardedTargets}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(sourcingSummary.onboardedTargets / sourcingSummary.totalTargets) * 100}%` }}></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Daily Sourcing Metrics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Daily Sourcing Metrics</h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left font-medium text-gray-700">Date</th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">New Creators</th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Conversion Rate</th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Channel</th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Quality Score</th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Team Member</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sourcingMetrics.map(metric => (
                <tr key={metric.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">{formatDate(metric.date)}</td>
                  <td className="px-4 py-3 font-medium">{metric.newCreators}</td>
                  <td className="px-4 py-3">{metric.conversionRate}%</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {getSourceIcon(metric.sourcingChannel)}
                      <span>{metric.sourcingChannel}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">{metric.qualityScore}/5.0</td>
                  <td className="px-4 py-3">{metric.sourcingTeamMember}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Channel Performance */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Channel Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            {channelPerformanceData.map((channel, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {getSourceIcon(channel.channel)}
                    <span className="font-medium">{channel.channel}</span>
                  </div>
                  <span className="text-sm text-gray-600">{channel.creators} creators</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Conversion Rate</span>
                  <span className="font-medium">{channel.conversionRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${(channel.conversionRate / 10) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium mb-3">Sourcing Team Performance</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">John Smith</span>
                <span className="font-medium">32 creators</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Sarah Wilson</span>
                <span className="font-medium">28 creators</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '70%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Mike Johnson</span>
                <span className="font-medium">24 creators</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Lisa Brown</span>
                <span className="font-medium">18 creators</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  
  const renderTargetsTab = () => (
    <div className="space-y-6">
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
              placeholder="Search targets..."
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
              <option value="pending">Pending</option>
              <option value="contacted">Contacted</option>
              <option value="interested">Interested</option>
              <option value="onboarded">Onboarded</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={filters.category}
              onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="Beauty">Beauty</option>
              <option value="Fashion">Fashion</option>
              <option value="Technology">Technology</option>
              <option value="Gaming">Gaming</option>
              <option value="Fitness">Fitness</option>
              <option value="Health">Health</option>
              <option value="Travel">Travel</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Food">Food</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
            <select
              value={filters.source}
              onChange={(e) => setFilters(prev => ({ ...prev, source: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Sources</option>
              <option value="Instagram">Instagram</option>
              <option value="YouTube">YouTube</option>
              <option value="TikTok">TikTok</option>
              <option value="Twitter">Twitter</option>
              <option value="Referral">Referral</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Sourcing Targets */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Sourcing Targets</h3>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAddTarget(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <UserPlus className="h-4 w-4" />
              Add Target
            </button>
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
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Creator</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Followers</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Engagement</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Categories</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Source</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Assigned To</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTargets.map(target => (
                  <tr key={target.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-medium">
                          {target.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium">{target.name}</p>
                          <p className="text-xs text-blue-600">{target.instagramHandle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium">{formatFollowers(target.followers)}</td>
                    <td className="px-4 py-3">{target.engagement}%</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {target.categories.map(category => (
                          <span key={category} className="px-2 py-0.5 bg-gray-100 text-gray-800 text-xs rounded-full">
                            {category}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {getSourceIcon(target.source)}
                        <span>{target.source}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(target.status)}
                    </td>
                    <td className="px-4 py-3">
                      {target.assignedTo || '-'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => toast.success(`View ${target.name}'s details`)}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {!isLoading && filteredTargets.length === 0 && (
          <div className="text-center py-12">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No targets found</h3>
            <p className="text-gray-600">
              {filters.searchTerm || filters.status !== 'all' || filters.category !== 'all' || filters.source !== 'all'
                ? 'Try adjusting your filters'
                : 'No sourcing targets have been added yet'}
            </p>
          </div>
        )}
      </div>
      
      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Showing {filteredTargets.length} of {sourcingTargets.length} targets
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            Previous
          </button>
          <button className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors">
            1
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            Next
          </button>
        </div>
      </div>
      
      {/* Add Target Modal */}
      {showAddTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-xl overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Add Sourcing Target</h3>
              <button onClick={() => setShowAddTarget(false)} className="text-gray-500 hover:text-gray-700">✕</button>
            </div>
            <form onSubmit={handleCreateTarget} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input value={newTarget.name} onChange={e=>setNewTarget(p=>({...p, name:e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Creator name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Instagram Handle</label>
                  <input value={newTarget.instagramHandle} onChange={e=>setNewTarget(p=>({...p, instagramHandle:e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="@username" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Followers</label>
                  <input type="number" value={newTarget.followers} onChange={e=>setNewTarget(p=>({...p, followers:e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="e.g. 25000" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Engagement %</label>
                  <input type="number" step="0.1" value={newTarget.engagement} onChange={e=>setNewTarget(p=>({...p, engagement:e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="e.g. 4.5" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categories</label>
                  <input value={newTarget.categories} onChange={e=>setNewTarget(p=>({...p, categories:e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Comma separated, e.g. Beauty, Fashion" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
                  <select value={newTarget.source} onChange={e=>setNewTarget(p=>({...p, source:e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Instagram</option>
                    <option>YouTube</option>
                    <option>TikTok</option>
                    <option>Twitter</option>
                    <option>Referral</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select value={newTarget.status} onChange={e=>setNewTarget(p=>({...p, status:e.target.value as any}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="pending">Pending</option>
                    <option value="contacted">Contacted</option>
                    <option value="interested">Interested</option>
                    <option value="onboarded">Onboarded</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assigned To (optional)</label>
                  <input value={newTarget.assignedTo} onChange={e=>setNewTarget(p=>({...p, assignedTo:e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="e.g. Mike Johnson" />
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button type="button" onClick={()=>setShowAddTarget(false)} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Add Target</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Creator Sourcing</h1>
          <p className="text-gray-600">Monitor and manage creator acquisition efforts</p>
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
      
      {/* Tabs */}
      <div className="flex space-x-1 rounded-lg bg-gray-100 p-1">
        <button
          onClick={() => setActiveTab('metrics')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'metrics'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <BarChart3 size={16} />
          <span>Sourcing Metrics</span>
        </button>
        <button
          onClick={() => setActiveTab('targets')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'targets'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <Target size={16} />
          <span>Sourcing Targets</span>
        </button>
      </div>
      
      {activeTab === 'metrics' ? renderMetricsTab() : renderTargetsTab()}
    </div>
  );
};

export default CreatorSourcing;
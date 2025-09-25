import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Building2, 
  TrendingUp, 
  DollarSign, 
  Activity, 
  Shield, 
  Settings, 
  BarChart3,
  FileText,
  Headphones,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Target,
  Calendar,
  Filter,
  Download,
  Search,
  Eye,
  Edit,
  Trash2,
  Plus,
  RefreshCw,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import StatsCard from '../../../components/common/StatsCard';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SuperAdminHome = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [refreshing, setRefreshing] = useState(false);
  const [dateRange, setDateRange] = useState('30');

  // Mock data - in real app this would come from APIs
  const dashboardStats = {
    creators: {
      total: 2847,
      active: 1923,
      underReview: 156,
      rejected: 89,
      newToday: 23
    },
    brands: {
      total: 456,
      active: 389,
      underReview: 34,
      rejected: 33,
      newToday: 5
    },
    revenue: {
      totalGenerated: 2400000,
      monthlyTarget: 3000000,
      achievement: 80,
      growth: 22
    },
    campaigns: {
      ongoing: 127,
      completed: 892,
      successRate: 94.2,
      totalValue: 1800000
    },
    posts: {
      total: 3456,
      underReview: 89,
      rejected: 45,
      approved: 3322
    },
    payments: {
      creatorPending: 145000,
      creatorCompleted: 890000,
      brandPending: 234000,
      brandCompleted: 1200000
    },
    support: {
      creatorTickets: { open: 23, resolved: 156 },
      brandTickets: { open: 12, resolved: 89 }
    }
  };

  // Chart data
  const revenueData = [
    { name: 'Jan', revenue: 150000 },
    { name: 'Feb', revenue: 180000 },
    { name: 'Mar', revenue: 210000 },
    { name: 'Apr', revenue: 190000 },
    { name: 'May', revenue: 220000 },
    { name: 'Jun', revenue: 250000 },
    { name: 'Jul', revenue: 280000 },
    { name: 'Aug', revenue: 310000 },
    { name: 'Sep', revenue: 290000 },
    { name: 'Oct', revenue: 340000 },
    { name: 'Nov', revenue: 380000 },
    { name: 'Dec', revenue: 420000 },
  ];

  const userGrowthData = [
    { name: 'Jan', creators: 1800, brands: 320 },
    { name: 'Feb', creators: 1900, brands: 340 },
    { name: 'Mar', creators: 2000, brands: 360 },
    { name: 'Apr', creators: 2100, brands: 380 },
    { name: 'May', creators: 2200, brands: 400 },
    { name: 'Jun', creators: 2300, brands: 410 },
    { name: 'Jul', creators: 2400, brands: 420 },
    { name: 'Aug', creators: 2500, brands: 430 },
    { name: 'Sep', creators: 2600, brands: 440 },
    { name: 'Oct', creators: 2700, brands: 450 },
    { name: 'Nov', creators: 2800, brands: 455 },
    { name: 'Dec', creators: 2847, brands: 456 },
  ];

  const campaignStatusData = [
    { name: 'Active', value: dashboardStats.campaigns.ongoing, color: '#3B82F6' },
    { name: 'Completed', value: dashboardStats.campaigns.completed, color: '#10B981' },
    { name: 'Rejected', value: 45, color: '#EF4444' },
    { name: 'Pending', value: 78, color: '#F59E0B' }
  ];

  const systemMetrics = [
    {
      name: 'API Response Time',
      value: '145ms',
      status: 'good',
      change: '-12ms'
    },
    {
      name: 'Database Performance',
      value: '98.5%',
      status: 'good',
      change: '+0.3%'
    },
    {
      name: 'Error Rate',
      value: '0.02%',
      status: 'good',
      change: '-0.01%'
    },
    {
      name: 'Active Sessions',
      value: '3,247',
      status: 'normal',
      change: '+156'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: 'New Creator Verified',
      user: 'Campaign Manager (John)',
      time: '2 hours ago',
      type: 'creator'
    },
    {
      id: 2,
      action: 'Brand Post Approved',
      user: 'Business Development (Sarah)',
      time: '4 hours ago',
      type: 'brand'
    },
    {
      id: 3,
      action: 'Support Ticket Resolved',
      user: 'Support Team (Mike)',
      time: '6 hours ago',
      type: 'support'
    },
    {
      id: 4,
      action: 'New Admin User Created',
      user: 'Super Admin (You)',
      time: '1 day ago',
      type: 'admin'
    },
    {
      id: 5,
      action: 'Payment Processed',
      user: 'Finance Team (Lisa)',
      time: '1 day ago',
      type: 'payment'
    }
  ];

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'text-green-600';
      case 'warning':
        return 'text-yellow-600';
      case 'error':
        return 'text-red-600';
      default:
        return 'text-blue-600';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'creator':
        return <Users className="h-4 w-4 text-blue-500" />;
      case 'brand':
        return <Building2 className="h-4 w-4 text-purple-500" />;
      case 'support':
        return <Headphones className="h-4 w-4 text-green-500" />;
      case 'admin':
        return <Shield className="h-4 w-4 text-red-500" />;
      case 'payment':
        return <DollarSign className="h-4 w-4 text-yellow-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const renderOverviewSection = () => (
    <div className="space-y-8">
      {/* Header with Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Super Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Comprehensive platform overview and controls</p>
        </div>
        
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="365">Last year</option>
          </select>
          
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Users"
          value={`${(dashboardStats.creators.total + dashboardStats.brands.total).toLocaleString()}`}
          icon={Users}
          variant="primary"
          change={{ value: 15, isPositive: true }}
        />
        <StatsCard
          title="Platform Revenue"
          value={`$${(dashboardStats.revenue.totalGenerated / 1000000).toFixed(1)}M`}
          icon={DollarSign}
          variant="success"
          change={{ value: dashboardStats.revenue.growth, isPositive: true }}
        />
        <StatsCard
          title="Active Campaigns"
          value={dashboardStats.campaigns.ongoing.toString()}
          icon={FileText}
          variant="accent"
          change={{ value: 8, isPositive: true }}
        />
        <StatsCard
          title="System Health"
          value="99.9%"
          icon={Activity}
          variant="warning"
          change={{ value: 0.1, isPositive: true }}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Platform Revenue</h3>
            <TrendingUp className="h-5 w-5 text-green-500" />
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" />
                <YAxis 
                  tickFormatter={(value) => `$${value/1000}k`}
                />
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <Tooltip 
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#3B82F6" 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div>
              <p className="text-sm text-gray-600">Monthly Target</p>
              <p className="text-lg font-semibold">${(dashboardStats.revenue.monthlyTarget/1000000).toFixed(1)}M</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Achievement</p>
              <p className="text-lg font-semibold text-green-600">{dashboardStats.revenue.achievement}%</p>
            </div>
          </div>
        </div>

        {/* User Growth Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">User Growth</h3>
            <Users className="h-5 w-5 text-blue-500" />
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userGrowthData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="creators" name="Creators" fill="#3B82F6" />
                <Bar dataKey="brands" name="Brands" fill="#8B5CF6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <p className="text-sm text-gray-600">Creators: {dashboardStats.creators.total.toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <p className="text-sm text-gray-600">Brands: {dashboardStats.brands.total.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Stats Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Creator Statistics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">UGC Creators</h3>
            <Users className="h-5 w-5 text-blue-500" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Creators</span>
              <span className="font-semibold">{dashboardStats.creators.total.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Active</span>
              <span className="font-semibold text-green-600">{dashboardStats.creators.active.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Under Review</span>
              <span className="font-semibold text-yellow-600">{dashboardStats.creators.underReview}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Rejected</span>
              <span className="font-semibold text-red-600">{dashboardStats.creators.rejected}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">New Today</span>
              <span className="font-semibold text-blue-600">{dashboardStats.creators.newToday}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <Link 
              to="/admin/super-admin/creators"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
            >
              Manage Creators
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>

        {/* Brand Statistics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Brands</h3>
            <Building2 className="h-5 w-5 text-purple-500" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Brands</span>
              <span className="font-semibold">{dashboardStats.brands.total}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Active</span>
              <span className="font-semibold text-green-600">{dashboardStats.brands.active}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Under Review</span>
              <span className="font-semibold text-yellow-600">{dashboardStats.brands.underReview}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Rejected</span>
              <span className="font-semibold text-red-600">{dashboardStats.brands.rejected}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">New Today</span>
              <span className="font-semibold text-blue-600">{dashboardStats.brands.newToday}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <Link 
              to="/admin/super-admin/brands"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
            >
              Manage Brands
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>

        {/* Campaign Status */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Campaign Status</h3>
            <FileText className="h-5 w-5 text-orange-500" />
          </div>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={campaignStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {campaignStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}`, 'Campaigns']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {campaignStatusData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <Link 
              to="/admin/super-admin/campaigns"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
            >
              Manage Campaigns
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Payment & Support Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Payment Status */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Payment Status</h3>
            <DollarSign className="h-5 w-5 text-green-500" />
          </div>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Creator Payments</h4>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">Pending</span>
                <span className="font-semibold text-yellow-600">₹{dashboardStats.payments.creatorPending.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Completed</span>
                <span className="font-semibold text-green-600">₹{dashboardStats.payments.creatorCompleted.toLocaleString()}</span>
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Brand Payments</h4>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">Pending</span>
                <span className="font-semibold text-yellow-600">₹{dashboardStats.payments.brandPending.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Completed</span>
                <span className="font-semibold text-green-600">₹{dashboardStats.payments.brandCompleted.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <Link 
              to="/admin/super-admin/transactions"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
            >
              View All Transactions
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>

        {/* Support Tickets */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Support Tickets</h3>
            <Headphones className="h-5 w-5 text-blue-500" />
          </div>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Creator Tickets</h4>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">Open</span>
                <span className="font-semibold text-yellow-600">{dashboardStats.support.creatorTickets.open}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Resolved</span>
                <span className="font-semibold text-green-600">{dashboardStats.support.creatorTickets.resolved}</span>
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Brand Tickets</h4>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">Open</span>
                <span className="font-semibold text-yellow-600">{dashboardStats.support.brandTickets.open}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Resolved</span>
                <span className="font-semibold text-green-600">{dashboardStats.support.brandTickets.resolved}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <Link 
              to="/admin/super-admin/support"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
            >
              Manage Support Tickets
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Activities & System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="text-gray-400">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.user}</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">System Status</h3>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-green-600 font-medium">All Systems Operational</span>
            </div>
          </div>
          <div className="space-y-4">
            {systemMetrics.map((metric, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div>
                  <p className="text-sm font-medium text-gray-900">{metric.name}</p>
                  <p className="text-xs text-gray-600">Change: {metric.change}</p>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${getStatusColor(metric.status)}`}>
                    {metric.value}
                  </p>
                  <p className="text-xs text-gray-500 capitalize">{metric.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link to="/admin/super-admin/users" className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Users className="h-6 w-6 text-blue-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">User Management</p>
              <p className="text-sm text-gray-600">Manage platform users</p>
            </div>
          </Link>
          <Link to="/admin/super-admin/brands" className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Building2 className="h-6 w-6 text-purple-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Brand Management</p>
              <p className="text-sm text-gray-600">Manage brand accounts</p>
            </div>
          </Link>
          <Link to="/admin/super-admin/campaigns" className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <FileText className="h-6 w-6 text-orange-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Campaign Management</p>
              <p className="text-sm text-gray-600">Track active campaigns</p>
            </div>
          </Link>
          <Link to="/admin/super-admin/transactions" className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <DollarSign className="h-6 w-6 text-green-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Financial Operations</p>
              <p className="text-sm text-gray-600">Manage transactions</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {renderOverviewSection()}
    </div>
  );
};

export default SuperAdminHome;
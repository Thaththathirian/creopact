import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Download, 
  Filter, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  FileText, 
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  Building2,
  Users,
  PieChart,
  Clock
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell, LineChart, Line } from 'recharts';

interface SalesReport {
  id: string;
  title: string;
  description: string;
  type: 'revenue' | 'campaign' | 'creator' | 'brand' | 'performance';
  period: string;
  generatedAt: string;
  downloadUrl: string;
}

const SalesReports = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'revenue' | 'campaigns' | 'reports'>('overview');
  const [dateRange, setDateRange] = useState('30');
  const [salesReports, setSalesReports] = useState<SalesReport[]>([]);
  
  // Mock data for reports
  const mockSalesReports: SalesReport[] = [
    {
      id: 'report-1',
      title: 'Monthly Revenue Report - April 2025',
      description: 'Comprehensive breakdown of platform revenue for April 2025',
      type: 'revenue',
      period: 'Apr 2025',
      generatedAt: '2025-05-01T10:30:00Z',
      downloadUrl: '#'
    },
    {
      id: 'report-2',
      title: 'Creator Earnings Summary - Q1 2025',
      description: 'Summary of all creator earnings for Q1 2025',
      type: 'creator',
      period: 'Q1 2025',
      generatedAt: '2025-04-05T14:15:00Z',
      downloadUrl: '#'
    },
    {
      id: 'report-3',
      title: 'Brand Spending Analysis - Q1 2025',
      description: 'Analysis of brand spending and campaign investments for Q1 2025',
      type: 'brand',
      period: 'Q1 2025',
      generatedAt: '2025-04-05T15:30:00Z',
      downloadUrl: '#'
    },
    {
      id: 'report-4',
      title: 'Campaign Performance Report - March 2025',
      description: 'Performance analysis for all campaigns completed in March 2025',
      type: 'campaign',
      period: 'Mar 2025',
      generatedAt: '2025-04-02T09:45:00Z',
      downloadUrl: '#'
    },
    {
      id: 'report-5',
      title: 'Annual Financial Summary - 2024',
      description: 'Complete financial summary for the fiscal year 2024',
      type: 'revenue',
      period: '2024',
      generatedAt: '2025-01-15T11:20:00Z',
      downloadUrl: '#'
    },
    {
      id: 'report-6',
      title: 'Platform Performance Metrics - Q1 2025',
      description: 'Key performance indicators and growth metrics for Q1 2025',
      type: 'performance',
      period: 'Q1 2025',
      generatedAt: '2025-04-10T13:45:00Z',
      downloadUrl: '#'
    },
    {
      id: 'report-7',
      title: 'Top Performing Creators - April 2025',
      description: 'Analysis of the highest performing creators based on engagement and campaign success',
      type: 'creator',
      period: 'Apr 2025',
      generatedAt: '2025-05-02T09:30:00Z',
      downloadUrl: '#'
    },
    {
      id: 'report-8',
      title: 'Top Spending Brands - April 2025',
      description: 'Analysis of brands with highest campaign investments and ROI',
      type: 'brand',
      period: 'Apr 2025',
      generatedAt: '2025-05-02T10:45:00Z',
      downloadUrl: '#'
    }
  ];
  
  // Financial summary data
  const financialSummary = {
    totalRevenue: 2400000,
    monthlyRevenue: 320000,
    quarterlyRevenue: 920000,
    yearlyRevenue: 2400000,
    monthlyGrowth: 12.5,
    quarterlyGrowth: 18.2,
    yearlyGrowth: 45.6,
    projectedRevenue: 2800000
  };
  
  // Monthly revenue data for chart
  const monthlyRevenueData = [
    { month: 'Jan', revenue: 150000 },
    { month: 'Feb', revenue: 180000 },
    { month: 'Mar', revenue: 210000 },
    { month: 'Apr', revenue: 240000 },
    { month: 'May', revenue: 270000 },
    { month: 'Jun', revenue: 300000 },
    { month: 'Jul', revenue: 330000 },
    { month: 'Aug', revenue: 360000 },
    { month: 'Sep', revenue: 390000 },
    { month: 'Oct', revenue: 420000 },
    { month: 'Nov', revenue: 450000 },
    { month: 'Dec', revenue: 480000 }
  ];
  
  // Revenue breakdown data
  const revenueBreakdownData = [
    { name: 'Platform Fees', value: 1440000, color: '#3B82F6' },
    { name: 'Creator Payouts', value: 720000, color: '#10B981' },
    { name: 'Brand Services', value: 240000, color: '#8B5CF6' }
  ];
  
  // Campaign performance data
  const campaignPerformanceData = [
    { month: 'Jan', completed: 45, active: 32 },
    { month: 'Feb', completed: 52, active: 38 },
    { month: 'Mar', completed: 61, active: 42 },
    { month: 'Apr', completed: 67, active: 45 },
    { month: 'May', completed: 75, active: 48 },
    { month: 'Jun', completed: 82, active: 52 }
  ];
  
  // Top performing brands
  const topBrands = [
    { id: 1, name: 'TechCorp Solutions', campaigns: 12, spent: 450000, roi: 3.2 },
    { id: 2, name: 'Fashion Forward', campaigns: 8, spent: 320000, roi: 2.8 },
    { id: 3, name: 'EduTech Innovations', campaigns: 7, spent: 280000, roi: 3.5 },
    { id: 4, name: 'Travel Explorers', campaigns: 5, spent: 180000, roi: 2.6 },
    { id: 5, name: 'Organic Essentials', campaigns: 6, spent: 220000, roi: 3.1 }
  ];
  
  // Top performing creators
  const topCreators = [
    { id: 1, name: 'Sarah Johnson', campaigns: 12, earnings: 45000, engagement: 4.2 },
    { id: 2, name: 'Priya Sharma', campaigns: 9, earnings: 38000, engagement: 4.5 },
    { id: 3, name: 'Raj Patel', campaigns: 5, earnings: 18000, engagement: 3.9 },
    { id: 4, name: 'Mike Chen', campaigns: 8, earnings: 32000, engagement: 3.8 },
    { id: 5, name: 'Arjun Mehta', campaigns: 6, earnings: 22000, engagement: 3.6 }
  ];
  
  useEffect(() => {
    // Simulate API call
    const loadData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSalesReports(mockSalesReports);
      setIsLoading(false);
    };
    
    loadData();
  }, []);
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString()}`;
  };
  
  const getReportTypeColor = (type: string) => {
    switch (type) {
      case 'revenue':
        return 'bg-green-100 text-green-800';
      case 'campaign':
        return 'bg-blue-100 text-blue-800';
      case 'creator':
        return 'bg-purple-100 text-purple-800';
      case 'brand':
        return 'bg-orange-100 text-orange-800';
      case 'performance':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
              <h3 className="text-2xl font-bold mt-1">{formatCurrency(financialSummary.monthlyRevenue)}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +{financialSummary.monthlyGrowth}% from last month
              </p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <DollarSign size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Quarterly Revenue</p>
              <h3 className="text-2xl font-bold mt-1">{formatCurrency(financialSummary.quarterlyRevenue)}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +{financialSummary.quarterlyGrowth}% from last quarter
              </p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <BarChart3 size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Yearly Revenue</p>
              <h3 className="text-2xl font-bold mt-1">{formatCurrency(financialSummary.yearlyRevenue)}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +{financialSummary.yearlyGrowth}% from last year
              </p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Projected Revenue</p>
              <h3 className="text-2xl font-bold mt-1">{formatCurrency(financialSummary.projectedRevenue)}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +16.7% growth
              </p>
            </div>
            <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Revenue Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Revenue Trend</h3>
          <div className="flex items-center gap-3">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="180">Last 6 months</option>
              <option value="365">Last year</option>
            </select>
            <button
              onClick={() => toast.success('Download functionality would be implemented here')}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyRevenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="month" />
              <YAxis 
                tickFormatter={(value) => `₹${value/1000}k`}
              />
              <Tooltip 
                formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Revenue Breakdown & Campaign Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Breakdown</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={revenueBreakdownData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {revenueBreakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Amount']} />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {revenueBreakdownData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <div>
                  <span className="text-sm">{item.name}</span>
                  <p className="text-xs text-gray-500">₹{(item.value/1000000).toFixed(1)}M</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign Performance</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={campaignPerformanceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="completed" name="Completed Campaigns" fill="#10B981" />
                <Bar dataKey="active" name="Active Campaigns" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Top Performing Brands</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Brand</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Campaigns</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Total Spent</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">ROI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {topBrands.map(brand => (
                  <tr key={brand.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                          <Building2 size={12} />
                        </div>
                        <span className="font-medium">{brand.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{brand.campaigns}</td>
                    <td className="px-4 py-3">{formatCurrency(brand.spent)}</td>
                    <td className="px-4 py-3">
                      <span className="text-green-600 font-medium">{brand.roi}x</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Top Performing Creators</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Creator</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Campaigns</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Earnings</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Engagement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {topCreators.map(creator => (
                  <tr key={creator.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                          <Users size={12} />
                        </div>
                        <span className="font-medium">{creator.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{creator.campaigns}</td>
                    <td className="px-4 py-3">{formatCurrency(creator.earnings)}</td>
                    <td className="px-4 py-3">
                      <span className="text-blue-600 font-medium">{creator.engagement}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      {/* Recent Reports */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Reports</h3>
          <button
            onClick={() => setActiveTab('reports')}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            View All Reports
          </button>
        </div>
        <div className="space-y-4">
          {salesReports.slice(0, 4).map(report => (
            <div key={report.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex-1">
                <h4 className="font-medium">{report.title}</h4>
                <p className="text-sm text-gray-600">{report.description}</p>
                <div className="flex items-center gap-4 mt-1">
                  <span className="text-xs text-gray-500">Period: {report.period}</span>
                  <span className="text-xs text-gray-500">Generated: {formatDate(report.generatedAt)}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getReportTypeColor(report.type)}`}>
                  {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                </span>
                <button
                  onClick={() => toast.success(`Downloading ${report.title}`)}
                  className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
  
  const renderRevenueTab = () => (
    <div className="space-y-6">
      {/* Revenue Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-500" />
          <span className="font-medium">Revenue Filters</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="180">Last 6 months</option>
              <option value="365">Last year</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Revenue Type</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Revenue</option>
              <option value="platform_fees">Platform Fees</option>
              <option value="brand_services">Brand Services</option>
              <option value="creator_services">Creator Services</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Group By</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="day">Day</option>
              <option value="week">Week</option>
              <option value="month">Month</option>
              <option value="quarter">Quarter</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              onClick={() => toast.success('Generate report functionality would be implemented here')}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Generate Report
            </button>
          </div>
        </div>
      </div>
      
      {/* Revenue Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <h3 className="text-2xl font-bold mt-1">{formatCurrency(financialSummary.totalRevenue)}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +{financialSummary.yearlyGrowth}% YoY
              </p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <DollarSign size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Platform Fees</p>
              <h3 className="text-2xl font-bold mt-1">{formatCurrency(1440000)}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +15.2% YoY
              </p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <DollarSign size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Brand Services</p>
              <h3 className="text-2xl font-bold mt-1">{formatCurrency(240000)}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +22.5% YoY
              </p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
              <Building2 size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Creator Services</p>
              <h3 className="text-2xl font-bold mt-1">{formatCurrency(720000)}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +18.7% YoY
              </p>
            </div>
            <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
              <Users size={24} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Revenue Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Revenue Trend</h3>
          <button
            onClick={() => toast.success('Download functionality would be implemented here')}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyRevenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="month" />
              <YAxis 
                tickFormatter={(value) => `₹${value/1000}k`}
              />
              <Tooltip 
                formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Revenue Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Breakdown</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={revenueBreakdownData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {revenueBreakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Amount']} />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {revenueBreakdownData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <div>
                  <span className="text-sm">{item.name}</span>
                  <p className="text-xs text-gray-500">₹{(item.value/1000000).toFixed(1)}M</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue by Month</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyRevenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="month" />
                <YAxis 
                  tickFormatter={(value) => `₹${value/1000}k`}
                />
                <Tooltip 
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']}
                />
                <Bar dataKey="revenue" name="Revenue" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
  
  const renderCampaignsTab = () => (
    <div className="space-y-6">
      {/* Campaign Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-500" />
          <span className="font-medium">Campaign Filters</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="180">Last 6 months</option>
              <option value="365">Last year</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Type</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="paid">Paid</option>
              <option value="barter">Barter</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              onClick={() => toast.success('Generate report functionality would be implemented here')}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Generate Report
            </button>
          </div>
        </div>
      </div>
      
      {/* Campaign Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Campaigns</p>
              <h3 className="text-2xl font-bold mt-1">1,142</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +15% from last period
              </p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <FileText size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Campaigns</p>
              <h3 className="text-2xl font-bold mt-1">127</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +8% from last period
              </p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <Clock size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed Campaigns</p>
              <h3 className="text-2xl font-bold mt-1">892</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +12% from last period
              </p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
              <CheckCircle2 size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <h3 className="text-2xl font-bold mt-1">94.2%</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +2.1% from last period
              </p>
            </div>
            <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Campaign Performance Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Campaign Performance</h3>
          <button
            onClick={() => toast.success('Download functionality would be implemented here')}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={campaignPerformanceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="completed" name="Completed Campaigns" fill="#10B981" />
              <Bar dataKey="active" name="Active Campaigns" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Top Performing Brands</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Brand</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Campaigns</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Total Spent</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">ROI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {topBrands.map(brand => (
                  <tr key={brand.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                          <Building2 size={12} />
                        </div>
                        <span className="font-medium">{brand.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{brand.campaigns}</td>
                    <td className="px-4 py-3">{formatCurrency(brand.spent)}</td>
                    <td className="px-4 py-3">
                      <span className="text-green-600 font-medium">{brand.roi}x</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Top Performing Creators</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Creator</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Campaigns</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Earnings</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Engagement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {topCreators.map(creator => (
                  <tr key={creator.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                          <Users size={12} />
                        </div>
                        <span className="font-medium">{creator.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{creator.campaigns}</td>
                    <td className="px-4 py-3">{formatCurrency(creator.earnings)}</td>
                    <td className="px-4 py-3">
                      <span className="text-blue-600 font-medium">{creator.engagement}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
  
  const renderReportsTab = () => (
    <div className="space-y-6">
      {/* Reports Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-500" />
          <span className="font-medium">Report Filters</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search reports..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="revenue">Revenue</option>
              <option value="campaign">Campaign</option>
              <option value="creator">Creator</option>
              <option value="brand">Brand</option>
              <option value="performance">Performance</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Period</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Periods</option>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              onClick={() => toast.success('Generate new report functionality would be implemented here')}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Generate New Report
            </button>
          </div>
        </div>
      </div>
      
      {/* Reports List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Available Reports</h3>
          <div className="text-sm text-gray-600">
            Showing {salesReports.length} reports
          </div>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="space-y-4">
            {salesReports.map(report => (
              <div key={report.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex-1">
                  <h4 className="font-medium">{report.title}</h4>
                  <p className="text-sm text-gray-600">{report.description}</p>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-gray-500">Period: {report.period}</span>
                    <span className="text-xs text-gray-500">Generated: {formatDate(report.generatedAt)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getReportTypeColor(report.type)}`}>
                    {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                  </span>
                  <button
                    onClick={() => toast.success(`Downloading ${report.title}`)}
                    className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Scheduled Reports */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Scheduled Reports</h3>
          <button
            onClick={() => toast.success('Schedule new report functionality would be implemented here')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Calendar className="h-4 w-4" />
            Schedule New Report
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left font-medium text-gray-700">Report Name</th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Type</th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Frequency</th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Recipients</th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Next Run</th>
                <th className="px-4 py-3 text-right font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Monthly Revenue Report</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Revenue
                  </span>
                </td>
                <td className="px-4 py-3">Monthly</td>
                <td className="px-4 py-3">5 recipients</td>
                <td className="px-4 py-3">May 1, 2025</td>
                <td className="px-4 py-3 text-right">
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    Edit
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Weekly Campaign Summary</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Campaign
                  </span>
                </td>
                <td className="px-4 py-3">Weekly</td>
                <td className="px-4 py-3">3 recipients</td>
                <td className="px-4 py-3">Apr 29, 2025</td>
                <td className="px-4 py-3 text-right">
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    Edit
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Quarterly Performance Report</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    Performance
                  </span>
                </td>
                <td className="px-4 py-3">Quarterly</td>
                <td className="px-4 py-3">8 recipients</td>
                <td className="px-4 py-3">Jul 1, 2025</td>
                <td className="px-4 py-3 text-right">
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    Edit
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sales & Reports</h1>
          <p className="text-gray-600">Comprehensive financial analytics and reporting</p>
        </div>
        
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="180">Last 6 months</option>
            <option value="365">Last year</option>
          </select>
          <button
            onClick={() => toast.success('Download functionality would be implemented here')}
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
          onClick={() => setActiveTab('overview')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'overview'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <BarChart3 size={16} />
          <span>Overview</span>
        </button>
        <button
          onClick={() => setActiveTab('revenue')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'revenue'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <DollarSign size={16} />
          <span>Revenue Analysis</span>
        </button>
        <button
          onClick={() => setActiveTab('campaigns')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'campaigns'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <FileText size={16} />
          <span>Campaign Performance</span>
        </button>
        <button
          onClick={() => setActiveTab('reports')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'reports'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <FileText size={16} />
          <span>Reports</span>
        </button>
      </div>
      
      {activeTab === 'overview' && renderOverviewTab()}
      {activeTab === 'revenue' && renderRevenueTab()}
      {activeTab === 'campaigns' && renderCampaignsTab()}
      {activeTab === 'reports' && renderReportsTab()}
    </div>
  );
};

export default SalesReports;
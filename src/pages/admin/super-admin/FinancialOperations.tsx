import React, { useState, useEffect } from 'react';
import { 
  DollarSign, 
  Search, 
  Filter, 
  Download, 
  RefreshCw,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowUpRight,
  ArrowDownRight,
  Building2,
  Users,
  FileText,
  BarChart3
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Transaction {
  id: string;
  type: 'creator_payout' | 'brand_payment';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  campaignId: string;
  campaignName: string;
  entityId: string;
  entityName: string;
  entityType: 'creator' | 'brand';
  createdAt: string;
  completedAt?: string;
  reference?: string;
}

const FinancialOperations = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'creator' | 'brand'>('all');
  const [filters, setFilters] = useState({
    dateRange: '30',
    status: 'all',
    minAmount: '',
    maxAmount: '',
    searchTerm: ''
  });
  
  // Mock data for demonstration
  const mockTransactions: Transaction[] = [
    {
      id: 'txn-1',
      type: 'creator_payout',
      amount: 15000,
      status: 'completed',
      campaignId: 'campaign-1',
      campaignName: 'New Smartphone Launch',
      entityId: 'creator-1',
      entityName: 'Sarah Johnson',
      entityType: 'creator',
      createdAt: '2025-04-15T10:30:00Z',
      completedAt: '2025-04-16T14:45:00Z',
      reference: 'PAY-12345'
    },
    {
      id: 'txn-2',
      type: 'brand_payment',
      amount: 45000,
      status: 'completed',
      campaignId: 'campaign-1',
      campaignName: 'New Smartphone Launch',
      entityId: 'brand-1',
      entityName: 'TechCorp Solutions',
      entityType: 'brand',
      createdAt: '2025-04-10T09:15:00Z',
      completedAt: '2025-04-10T09:20:00Z',
      reference: 'INV-67890'
    },
    {
      id: 'txn-3',
      type: 'creator_payout',
      amount: 12000,
      status: 'pending',
      campaignId: 'campaign-2',
      campaignName: 'Summer Collection Launch',
      entityId: 'creator-2',
      entityName: 'Mike Chen',
      entityType: 'creator',
      createdAt: '2025-04-20T11:45:00Z'
    },
    {
      id: 'txn-4',
      type: 'brand_payment',
      amount: 35000,
      status: 'pending',
      campaignId: 'campaign-2',
      campaignName: 'Summer Collection Launch',
      entityId: 'brand-2',
      entityName: 'Fashion Forward',
      entityType: 'brand',
      createdAt: '2025-04-18T15:30:00Z'
    },
    {
      id: 'txn-5',
      type: 'creator_payout',
      amount: 8000,
      status: 'failed',
      campaignId: 'campaign-3',
      campaignName: 'Eco-Friendly Power Bank',
      entityId: 'creator-3',
      entityName: 'Emma Davis',
      entityType: 'creator',
      createdAt: '2025-04-12T13:20:00Z',
      reference: 'PAY-54321'
    }
  ];
  
  // Financial summary data
  const financialSummary = {
    totalRevenue: 2400000,
    pendingPayouts: 145000,
    pendingPayments: 234000,
    completedTransactions: 1890000,
    monthlyGrowth: 12.5,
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
  
  // Sales reports data
  const salesReports = [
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
      title: 'Creator Payouts Summary - Q1 2025',
      description: 'Summary of all creator payouts for Q1 2025',
      type: 'payout',
      period: 'Q1 2025',
      generatedAt: '2025-04-05T14:15:00Z',
      downloadUrl: '#'
    },
    {
      id: 'report-3',
      title: 'Brand Payments Analysis - Q1 2025',
      description: 'Analysis of brand payments and campaign spending for Q1 2025',
      type: 'payment',
      period: 'Q1 2025',
      generatedAt: '2025-04-05T15:30:00Z',
      downloadUrl: '#'
    },
    {
      id: 'report-4',
      title: 'Campaign ROI Report - March 2025',
      description: 'ROI analysis for all campaigns completed in March 2025',
      type: 'campaign',
      period: 'Mar 2025',
      generatedAt: '2025-04-02T09:45:00Z',
      downloadUrl: '#'
    },
    {
      id: 'report-5',
      title: 'Annual Financial Summary - 2024',
      description: 'Complete financial summary for the fiscal year 2024',
      type: 'annual',
      period: '2024',
      generatedAt: '2025-01-15T11:20:00Z',
      downloadUrl: '#'
    }
  ];
  
  useEffect(() => {
    // Simulate API call
    const loadTransactions = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTransactions(mockTransactions);
      setFilteredTransactions(mockTransactions);
      setIsLoading(false);
    };
    
    loadTransactions();
  }, []);
  
  useEffect(() => {
    let filtered = transactions.filter(transaction => {
      // Tab filter
      if (activeTab === 'creator' && transaction.entityType !== 'creator') {
        return false;
      }
      if (activeTab === 'brand' && transaction.entityType !== 'brand') {
        return false;
      }
      
      // Search term filter
      if (filters.searchTerm && !transaction.campaignName.toLowerCase().includes(filters.searchTerm.toLowerCase()) && 
          !transaction.entityName.toLowerCase().includes(filters.searchTerm.toLowerCase())) {
        return false;
      }
      
      // Status filter
      if (filters.status !== 'all' && transaction.status !== filters.status) {
        return false;
      }
      
      // Amount range filters
      if (filters.minAmount && transaction.amount < parseInt(filters.minAmount)) {
        return false;
      }
      if (filters.maxAmount && transaction.amount > parseInt(filters.maxAmount)) {
        return false;
      }
      
      // Date range filter
      if (filters.dateRange !== 'all') {
        const transactionDate = new Date(transaction.createdAt);
        const now = new Date();
        const daysAgo = parseInt(filters.dateRange);
        const cutoffDate = new Date(now.setDate(now.getDate() - daysAgo));
        
        if (transactionDate < cutoffDate) {
          return false;
        }
      }
      
      return true;
    });
    
    setFilteredTransactions(filtered);
  }, [transactions, activeTab, filters]);
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return (
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium flex items-center">
            <CheckCircle2 size={12} className="mr-1" />
            Completed
          </span>
        );
      case 'pending':
        return (
          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium flex items-center">
            <Clock size={12} className="mr-1" />
            Pending
          </span>
        );
      case 'failed':
        return (
          <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium flex items-center">
            <XCircle size={12} className="mr-1" />
            Failed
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
          <h1 className="text-2xl font-bold text-gray-900">Financial Operations</h1>
          <p className="text-gray-600">Manage all financial transactions and payments</p>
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
      
      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Platform Revenue</p>
              <h3 className="text-2xl font-bold mt-1">₹{(financialSummary.totalRevenue / 1000000).toFixed(1)}M</h3>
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
              <p className="text-sm font-medium text-gray-600">Pending Payouts</p>
              <h3 className="text-2xl font-bold mt-1">₹{(financialSummary.pendingPayouts / 1000).toFixed(0)}K</h3>
              <p className="text-xs text-yellow-600 mt-1 flex items-center">
                <Clock size={12} className="mr-1" />
                {filteredTransactions.filter(t => t.type === 'creator_payout' && t.status === 'pending').length} transactions
              </p>
            </div>
            <div className="h-12 w-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
              <Users size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Payments</p>
              <h3 className="text-2xl font-bold mt-1">₹{(financialSummary.pendingPayments / 1000).toFixed(0)}K</h3>
              <p className="text-xs text-yellow-600 mt-1 flex items-center">
                <Clock size={12} className="mr-1" />
                {filteredTransactions.filter(t => t.type === 'brand_payment' && t.status === 'pending').length} transactions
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
              <p className="text-sm font-medium text-gray-600">Projected Revenue</p>
              <h3 className="text-2xl font-bold mt-1">₹{(financialSummary.projectedRevenue / 1000000).toFixed(1)}M</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <ArrowUpRight size={12} className="mr-1" />
                +16.7% growth
              </p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <BarChart3 size={24} />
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
          <DollarSign size={16} />
          <span>All Transactions</span>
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
          <span>Creator Payouts</span>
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
          <span>Brand Payments</span>
        </button>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-500" />
          <span className="font-medium">Filters</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search transactions..."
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
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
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
              <option value="365">Last year</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Min Amount (₹)</label>
            <input
              type="number"
              placeholder="e.g., 5000"
              value={filters.minAmount}
              onChange={(e) => setFilters(prev => ({ ...prev, minAmount: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Max Amount (₹)</label>
            <input
              type="number"
              placeholder="e.g., 50000"
              value={filters.maxAmount}
              onChange={(e) => setFilters(prev => ({ ...prev, maxAmount: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>
      
      {/* Transactions Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Transaction List</h3>
          <div className="text-sm text-gray-600">
            Showing {filteredTransactions.length} of {transactions.length} transactions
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
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Transaction ID</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Type</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Entity</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Campaign</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Date</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Status</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTransactions.map(transaction => (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{transaction.id}</td>
                    <td className="px-4 py-3 capitalize">
                      {transaction.type === 'creator_payout' ? 'Payout' : 'Payment'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {getEntityIcon(transaction.entityType)}
                        <span>{transaction.entityName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <FileText size={14} className="text-gray-500" />
                        <span>{transaction.campaignName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium">₹{transaction.amount.toLocaleString()}</td>
                    <td className="px-4 py-3">{formatDate(transaction.createdAt)}</td>
                    <td className="px-4 py-3">
                      {getStatusBadge(transaction.status)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => toast.success(`View transaction ${transaction.id} details`)}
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
        
        {!isLoading && filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions found</h3>
            <p className="text-gray-600">
              {filters.searchTerm || filters.status !== 'all' || filters.dateRange !== 'all' || filters.minAmount || filters.maxAmount
                ? 'Try adjusting your filters'
                : 'No transactions have been recorded yet'}
            </p>
          </div>
        )}
      </div>
      
      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Showing {filteredTransactions.length} of {transactions.length} transactions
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
      
      {/* Sales Reports Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Sales & Financial Reports</h3>
          <button
            onClick={() => toast.success('Generate report functionality would be implemented here')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <BarChart3 className="h-4 w-4" />
            Generate Report
          </button>
        </div>
        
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
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  report.type === 'revenue' ? 'bg-green-100 text-green-800' :
                  report.type === 'payout' ? 'bg-blue-100 text-blue-800' :
                  report.type === 'payment' ? 'bg-purple-100 text-purple-800' :
                  report.type === 'campaign' ? 'bg-orange-100 text-orange-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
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
};

export default FinancialOperations;
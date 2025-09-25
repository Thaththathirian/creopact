import { useState } from 'react';
import { useAuthStore } from '../../stores/auth';
import { DollarSign, ArrowDownCircle, Clock, CheckCircle2, Download, Filter } from 'lucide-react';
import StatsCard from '../../components/common/StatsCard';

// Mock data for demonstration
const mockTransactions = [
  {
    id: 't1',
    campaignName: 'Summer Collection Launch',
    creatorName: 'Sarah Johnson',
    amount: 2500,
    status: 'completed',
    date: '2025-04-15',
  },
  {
    id: 't2',
    campaignName: 'Tech Gadget Review',
    creatorName: 'Mike Chen',
    amount: 1800,
    status: 'pending',
    date: '2025-04-10',
  },
  {
    id: 't3',
    campaignName: 'Fitness App Promotion',
    creatorName: 'Emma Davis',
    amount: 3000,
    status: 'completed',
    date: '2025-04-05',
  },
];

const BrandTransactions = () => {
  const { user } = useAuthStore();
  const [dateRange, setDateRange] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };
  
  const filteredTransactions = mockTransactions.filter(transaction => {
    if (statusFilter !== 'all' && transaction.status !== statusFilter) {
      return false;
    }
    
    if (dateRange === 'last7') {
      const date = new Date(transaction.date);
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      return date >= sevenDaysAgo;
    }
    
    if (dateRange === 'last30') {
      const date = new Date(transaction.date);
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      return date >= thirtyDaysAgo;
    }
    
    return true;
  });
  
  const totalSpent = filteredTransactions.reduce((sum, t) => sum + t.amount, 0);
  const pendingAmount = filteredTransactions
    .filter(t => t.status === 'pending')
    .reduce((sum, t) => sum + t.amount, 0);
  
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold mb-6">Transactions</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatsCard 
            title="Total Spent" 
            value={`₹${totalSpent.toLocaleString()}`}
            icon={DollarSign}
            variant="primary"
          />
          <StatsCard 
            title="Pending Payments" 
            value={`₹${pendingAmount.toLocaleString()}`}
            icon={Clock}
            variant="warning"
          />
          <StatsCard 
            title="Available Credits" 
            value="₹5,000"
            icon={ArrowDownCircle}
            variant="success"
          />
        </div>
      </div>
      
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Filter size={20} className="text-muted-foreground" />
            <span className="font-medium">Filters:</span>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="input max-w-[200px]"
            >
              <option value="all">All Time</option>
              <option value="last7">Last 7 Days</option>
              <option value="last30">Last 30 Days</option>
            </select>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input max-w-[200px]"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
            
            <button className="btn btn-outline flex items-center gap-2">
              <Download size={16} />
              Export
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Campaign</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Creator</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Amount</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredTransactions.map(transaction => (
                <tr key={transaction.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3">{formatDate(transaction.date)}</td>
                  <td className="px-4 py-3">{transaction.campaignName}</td>
                  <td className="px-4 py-3">{transaction.creatorName}</td>
                  <td className="px-4 py-3">₹{transaction.amount.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      transaction.status === 'completed'
                        ? 'bg-success/10 text-success'
                        : 'bg-warning/10 text-warning'
                    }`}>
                      {transaction.status === 'completed' ? (
                        <CheckCircle2 size={12} className="mr-1" />
                      ) : (
                        <Clock size={12} className="mr-1" />
                      )}
                      {transaction.status === 'completed' ? 'Completed' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-xs text-primary font-medium hover:underline">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No transactions found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrandTransactions;
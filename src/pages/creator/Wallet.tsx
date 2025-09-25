import { useState } from 'react';
import { useAuthStore } from '../../stores/auth';
import { DollarSign, ArrowDownCircle, Clock, CheckCircle2 } from 'lucide-react';
import StatsCard from '../../components/common/StatsCard';

// Mock data for demonstration
const mockTransactions = [
  {
    id: 't1',
    amount: 2500,
    campaignName: 'Summer Skincare Line',
    brandName: 'Eco Beauty',
    status: 'completed',
    date: '2025-04-15',
  },
  {
    id: 't2',
    amount: 1800,
    campaignName: 'Tech Gadget Review',
    brandName: 'TechCo',
    status: 'pending',
    date: '2025-04-10',
  },
  {
    id: 't3',
    amount: 3000,
    campaignName: 'Fitness App Promotion',
    brandName: 'FitLife',
    status: 'completed',
    date: '2025-04-05',
  },
];

const CreatorWallet = () => {
  const { user } = useAuthStore();
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  
  const handleWithdraw = async () => {
    setIsWithdrawing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsWithdrawing(false);
    setWithdrawAmount('');
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };
  
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold mb-6">Wallet</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatsCard 
            title="Available Balance" 
            value="₹15,000"
            icon={DollarSign}
            variant="primary"
          />
          <StatsCard 
            title="Pending Payments" 
            value="₹3,500"
            icon={Clock}
            variant="warning"
          />
          <StatsCard 
            title="Total Withdrawn" 
            value="₹45,000"
            icon={ArrowDownCircle}
            variant="success"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Payment History</h3>
          <div className="bg-white rounded-lg border overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Campaign</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Brand</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Amount</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {mockTransactions.map(transaction => (
                  <tr key={transaction.id} className="hover:bg-muted/20">
                    <td className="px-4 py-3">{transaction.campaignName}</td>
                    <td className="px-4 py-3">{transaction.brandName}</td>
                    <td className="px-4 py-3">₹{transaction.amount}</td>
                    <td className="px-4 py-3">{formatDate(transaction.date)}</td>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-4">Withdraw Funds</h3>
          <div className="card space-y-4">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium mb-1">
                Amount to Withdraw
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                <input
                  type="number"
                  id="amount"
                  min="1000"
                  step="100"
                  placeholder="Enter amount"
                  className="input pl-8"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Minimum withdrawal amount: ₹1,000
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">
                Bank Account
              </label>
              <select className="input">
                <option>HDFC Bank - XXXX1234</option>
                <option>Add New Bank Account</option>
              </select>
            </div>
            
            <button
              onClick={handleWithdraw}
              disabled={!withdrawAmount || isWithdrawing || Number(withdrawAmount) < 1000}
              className="btn btn-primary w-full"
            >
              {isWithdrawing ? (
                <>
                  <span className="animate-spin mr-2">⏳</span>
                  Processing...
                </>
              ) : (
                'Withdraw Funds'
              )}
            </button>
            
            <p className="text-xs text-muted-foreground text-center">
              Withdrawals are processed within 15 business days
            </p>
          </div>
          
          <div className="mt-6">
            <h4 className="font-medium mb-2">Important Notes:</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Minimum withdrawal amount is ₹1,000</li>
              <li>• Processing time: 10-15 business days</li>
              <li>• Bank account must be verified</li>
              <li>• KYC must be completed for withdrawals</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorWallet;
import { useState, useEffect } from 'react';
import { useAuthStore } from '../../stores/auth';
import { useCampaignStore } from '../../stores/campaign';
import { 
  DollarSign, 
  ArrowDownCircle, 
  Clock, 
  CheckCircle2, 
  TrendingUp,
  Calendar,
  Building,
  IndianRupee,
  Plus,
  CreditCard
} from 'lucide-react';
import StatsCard from '../../components/common/StatsCard';
import { toast } from 'react-hot-toast';

interface CampaignEarning {
  id: string;
  campaignName: string;
  brandName: string;
  amount: number;
  status: 'completed' | 'pending';
  completedDate: string;
  campaignId: string;
}

interface Withdrawal {
  id: string;
  amount: number;
  bankAccount: string;
  status: 'processing' | 'completed' | 'failed';
  requestDate: string;
  completedDate?: string;
  transactionId?: string;
}

interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolderName: string;
  ifscCode: string;
  isVerified: boolean;
}

const CreatorWallet = () => {
  const { user } = useAuthStore();
  const { getCampaignsByCreator } = useCampaignStore();
  const [activeTab, setActiveTab] = useState<'earnings' | 'history' | 'withdraw'>('earnings');
  const [campaignEarnings, setCampaignEarnings] = useState<CampaignEarning[]>([]);
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([
    {
      id: '1',
      bankName: 'HDFC Bank',
      accountNumber: 'XXXX1234',
      accountHolderName: 'Demo Creator',
      ifscCode: 'HDFC0001234',
      isVerified: true
    },
    {
      id: '2',
      bankName: 'SBI Bank',
      accountNumber: 'XXXX5678',
      accountHolderName: 'Demo Creator',
      ifscCode: 'SBIN0005678',
      isVerified: false
    }
  ]);
  
  // Withdrawal form state
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [selectedBankAccount, setSelectedBankAccount] = useState('');
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load campaign earnings
  useEffect(() => {
    const loadCampaignEarnings = async () => {
      setIsLoading(true);
      try {
        if (user?.id) {
          const campaigns = await getCampaignsByCreator(user.id);
          const earnings = campaigns
            .filter(c => c.status === 'completed' && c.paymentAmount)
            .map(c => ({
              id: c.id,
              campaignName: c.campaignName,
              brandName: c.brandName,
              amount: c.paymentAmount || 0,
              status: 'completed' as const,
              completedDate: c.updatedAt,
              campaignId: c.id
            }));
          setCampaignEarnings(earnings);
        }
      } catch (error) {
        console.error('Failed to load campaign earnings:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadCampaignEarnings();
  }, [user?.id, getCampaignsByCreator]);

  // Mock withdrawal history
  useEffect(() => {
    const mockWithdrawals: Withdrawal[] = [
      {
        id: 'w1',
        amount: 25000,
        bankAccount: 'HDFC Bank - XXXX1234',
        status: 'completed',
        requestDate: '2025-04-15',
        completedDate: '2025-04-18',
        transactionId: 'TXN123456789'
      },
      {
        id: 'w2',
        amount: 15000,
        bankAccount: 'HDFC Bank - XXXX1234',
        status: 'completed',
        requestDate: '2025-03-20',
        completedDate: '2025-03-23',
        transactionId: 'TXN987654321'
      },
      {
        id: 'w3',
        amount: 30000,
        bankAccount: 'HDFC Bank - XXXX1234',
        status: 'processing',
        requestDate: '2025-04-25'
      }
    ];
    setWithdrawals(mockWithdrawals);
  }, []);

  const handleWithdraw = async () => {
    if (!withdrawAmount || Number(withdrawAmount) < 1000) {
      toast.error('Minimum withdrawal amount is ₹1,000');
      return;
    }

    if (!selectedBankAccount) {
      toast.error('Please select a bank account');
      return;
    }

    const selectedBank = bankAccounts.find(acc => acc.id === selectedBankAccount);
    if (!selectedBank?.isVerified) {
      toast.error('Selected bank account is not verified');
      return;
    }

    setIsWithdrawing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Add new withdrawal to history
    const newWithdrawal: Withdrawal = {
      id: `w${Date.now()}`,
      amount: Number(withdrawAmount),
      bankAccount: `${selectedBank.bankName} - ${selectedBank.accountNumber}`,
      status: 'processing',
      requestDate: new Date().toISOString().split('T')[0]
    };

    setWithdrawals(prev => [newWithdrawal, ...prev]);
    
    setIsWithdrawing(false);
    setWithdrawAmount('');
    setSelectedBankAccount('');
    toast.success('Withdrawal request submitted successfully! Amount will be credited within 15 days.');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Calculate totals
  const totalEarnings = campaignEarnings.reduce((sum, earning) => sum + earning.amount, 0);
  const totalWithdrawn = withdrawals
    .filter(w => w.status === 'completed')
    .reduce((sum, withdrawal) => sum + withdrawal.amount, 0);
  const pendingWithdrawals = withdrawals
    .filter(w => w.status === 'processing')
    .reduce((sum, withdrawal) => sum + withdrawal.amount, 0);
  const availableBalance = totalEarnings - totalWithdrawn - pendingWithdrawals;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Payments Dashboard</h2>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatsCard 
            title="Available Balance" 
            value={`₹${availableBalance.toLocaleString()}`}
            icon={DollarSign}
            variant="primary"
          />
          <StatsCard 
            title="Total Earned" 
            value={`₹${totalEarnings.toLocaleString()}`}
            icon={TrendingUp}
            variant="success"
          />
          <StatsCard 
            title="Total Withdrawn" 
            value={`₹${totalWithdrawn.toLocaleString()}`}
            icon={ArrowDownCircle}
            variant="secondary"
          />
          <StatsCard 
            title="Pending Withdrawals" 
            value={`₹${pendingWithdrawals.toLocaleString()}`}
            icon={Clock}
            variant="warning"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('earnings')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'earnings'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-gray-300'
            }`}
          >
            Campaign Earnings
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'history'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-gray-300'
            }`}
          >
            Payment History
          </button>
          <button
            onClick={() => setActiveTab('withdraw')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'withdraw'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-gray-300'
            }`}
          >
            Withdraw Payment
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'earnings' && (
        <div>
          <h3 className="text-lg font-semibold mb-4">Campaign Earnings</h3>
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
              <p className="text-muted-foreground mt-4">Loading earnings...</p>
            </div>
          ) : campaignEarnings.length > 0 ? (
            <div className="bg-white rounded-lg border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/50">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Campaign</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Brand</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Amount</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Completed Date</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {campaignEarnings.map(earning => (
                    <tr key={earning.id} className="hover:bg-muted/20">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Building size={16} className="text-muted-foreground" />
                          {earning.campaignName}
                        </div>
                      </td>
                      <td className="px-4 py-3">{earning.brandName}</td>
                      <td className="px-4 py-3 font-medium">
                        <div className="flex items-center gap-1">
                          <IndianRupee size={14} />
                          {earning.amount.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-muted-foreground" />
                          {formatDate(earning.completedDate)}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
                          <CheckCircle2 size={12} className="mr-1" />
                          Completed
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 bg-muted/30 rounded-lg">
              <p className="text-muted-foreground">No campaign earnings yet</p>
              <p className="text-sm text-muted-foreground mt-1">Complete campaigns to see your earnings here</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div>
          <h3 className="text-lg font-semibold mb-4">Payment History</h3>
          {withdrawals.length > 0 ? (
            <div className="bg-white rounded-lg border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/50">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Amount</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Bank Account</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Request Date</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Transaction ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {withdrawals.map(withdrawal => (
                    <tr key={withdrawal.id} className="hover:bg-muted/20">
                      <td className="px-4 py-3 font-medium">
                        <div className="flex items-center gap-1">
                          <IndianRupee size={14} />
                          {withdrawal.amount.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-4 py-3">{withdrawal.bankAccount}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-muted-foreground" />
                          {formatDate(withdrawal.requestDate)}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          withdrawal.status === 'completed'
                            ? 'bg-success/10 text-success'
                            : withdrawal.status === 'processing'
                            ? 'bg-warning/10 text-warning'
                            : 'bg-destructive/10 text-destructive'
                        }`}>
                          {withdrawal.status === 'completed' ? (
                            <CheckCircle2 size={12} className="mr-1" />
                          ) : withdrawal.status === 'processing' ? (
                            <Clock size={12} className="mr-1" />
                          ) : (
                            <CreditCard size={12} className="mr-1" />
                          )}
                          {withdrawal.status === 'completed' ? 'Completed' : 
                           withdrawal.status === 'processing' ? 'Processing' : 'Failed'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {withdrawal.transactionId || '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 bg-muted/30 rounded-lg">
              <p className="text-muted-foreground">No withdrawal history</p>
              <p className="text-sm text-muted-foreground mt-1">Your withdrawal requests will appear here</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'withdraw' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Withdraw Funds</h3>
            <div className="card space-y-6">
              <div>
                <label htmlFor="amount" className="block text-sm font-medium mb-2">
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
                  Available balance: ₹{availableBalance.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  Minimum withdrawal amount: ₹1,000
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">
                  Select Bank Account
                </label>
                <select 
                  className="input"
                  value={selectedBankAccount}
                  onChange={(e) => setSelectedBankAccount(e.target.value)}
                >
                  <option value="">Choose bank account</option>
                  {bankAccounts.map(account => (
                    <option key={account.id} value={account.id}>
                      {account.bankName} - {account.accountNumber} 
                      {!account.isVerified && ' (Not Verified)'}
                    </option>
                  ))}
                </select>
                <button className="text-sm text-primary hover:underline mt-1 flex items-center gap-1">
                  <Plus size={14} />
                  Add New Bank Account
                </button>
              </div>
              
              <button
                onClick={handleWithdraw}
                disabled={!withdrawAmount || isWithdrawing || Number(withdrawAmount) < 1000 || !selectedBankAccount}
                className="btn btn-primary w-full"
              >
                {isWithdrawing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Processing...
                  </>
                ) : (
                  'Withdraw Funds'
                )}
              </button>
              
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-medium text-blue-800 mb-2">Withdrawal Information</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Payment will be credited within 15 days</li>
                  <li>• Processing time: 10-15 business days</li>
                  <li>• Bank account must be verified</li>
                  <li>• KYC must be completed for withdrawals</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Bank Accounts</h3>
            <div className="space-y-3">
              {bankAccounts.map(account => (
                <div key={account.id} className="card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{account.bankName}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      account.isVerified 
                        ? 'bg-success/10 text-success' 
                        : 'bg-warning/10 text-warning'
                    }`}>
                      {account.isVerified ? 'Verified' : 'Pending Verification'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Account: {account.accountNumber}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    IFSC: {account.ifscCode}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Holder: {account.accountHolderName}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatorWallet;
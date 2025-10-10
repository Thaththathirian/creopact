import { useState } from 'react';
import { useAuthStore } from '../../stores/auth';
import { 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  Download, 
  Filter,
  FileText,
  Receipt,
  X,
  Building2,
  IndianRupee,
  Printer
} from 'lucide-react';
import StatsCard from '../../components/common/StatsCard';
import { toast } from 'react-hot-toast';

interface Transaction {
  id: string;
  invoiceNumber: string;
  campaignId: string;
  campaignName: string;
  creatorName: string;
  baseAmount: number;
  gstRate: number;
  gstAmount: number;
  totalAmount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  paymentMethod: string;
  transactionId?: string;
  description: string;
}

// Mock data for demonstration with GST
const mockTransactions: Transaction[] = [
  {
    id: 't1',
    invoiceNumber: 'INV-2025-001',
    campaignId: 'c1',
    campaignName: 'Summer Collection Launch',
    creatorName: 'Sarah Johnson',
    baseAmount: 2118.64,
    gstRate: 18,
    gstAmount: 381.36,
    totalAmount: 2500,
    status: 'completed',
    date: '2025-04-15',
    paymentMethod: 'Online Payment',
    transactionId: 'TXN-20250415-001',
    description: 'Payment for Instagram campaign collaboration',
  },
  {
    id: 't2',
    invoiceNumber: 'INV-2025-002',
    campaignId: 'c2',
    campaignName: 'Tech Gadget Review',
    creatorName: 'Mike Chen',
    baseAmount: 1525.42,
    gstRate: 18,
    gstAmount: 274.58,
    totalAmount: 1800,
    status: 'pending',
    date: '2025-04-10',
    paymentMethod: 'Bank Transfer',
    description: 'Payment for YouTube video review',
  },
  {
    id: 't3',
    invoiceNumber: 'INV-2025-003',
    campaignId: 'c3',
    campaignName: 'Fitness App Promotion',
    creatorName: 'Emma Davis',
    baseAmount: 2542.37,
    gstRate: 18,
    gstAmount: 457.63,
    totalAmount: 3000,
    status: 'completed',
    date: '2025-04-05',
    paymentMethod: 'Online Payment',
    transactionId: 'TXN-20250405-001',
    description: 'Payment for Instagram Reels and Stories campaign',
  },
  {
    id: 't4',
    invoiceNumber: 'INV-2025-004',
    campaignId: 'c1',
    campaignName: 'Summer Collection Launch',
    creatorName: 'Alex Kumar',
    baseAmount: 4237.29,
    gstRate: 18,
    gstAmount: 762.71,
    totalAmount: 5000,
    status: 'completed',
    date: '2025-04-12',
    paymentMethod: 'Online Payment',
    transactionId: 'TXN-20250412-001',
    description: 'Payment for Instagram campaign - multiple posts',
  },
  {
    id: 't5',
    invoiceNumber: 'INV-2025-005',
    campaignId: 'c2',
    campaignName: 'Tech Gadget Review',
    creatorName: 'Priya Singh',
    baseAmount: 2118.64,
    gstRate: 18,
    gstAmount: 381.36,
    totalAmount: 2500,
    status: 'completed',
    date: '2025-04-08',
    paymentMethod: 'Bank Transfer',
    transactionId: 'TXN-20250408-001',
    description: 'Payment for YouTube unboxing video',
  },
];

const BrandTransactions = () => {
  const { user } = useAuthStore();
  const [dateRange, setDateRange] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [campaignFilter, setCampaignFilter] = useState('all');
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };
  
  // Get unique campaigns
  const campaigns = Array.from(new Set(mockTransactions.map(t => t.campaignName)));
  
  const filteredTransactions = mockTransactions.filter(transaction => {
    if (statusFilter !== 'all' && transaction.status !== statusFilter) {
      return false;
    }
    
    if (campaignFilter !== 'all' && transaction.campaignName !== campaignFilter) {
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
  
  const totalSpent = filteredTransactions.reduce((sum, t) => sum + t.totalAmount, 0);
  const totalGST = filteredTransactions.reduce((sum, t) => sum + t.gstAmount, 0);
  const pendingAmount = filteredTransactions
    .filter(t => t.status === 'pending')
    .reduce((sum, t) => sum + t.totalAmount, 0);
  
  // Group transactions by campaign
  const transactionsByCampaign = filteredTransactions.reduce((acc, transaction) => {
    if (!acc[transaction.campaignName]) {
      acc[transaction.campaignName] = [];
    }
    acc[transaction.campaignName].push(transaction);
    return acc;
  }, {} as Record<string, Transaction[]>);
  
  const handleDownloadInvoice = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setShowInvoiceModal(true);
  };
  
  const handlePrintInvoice = () => {
    if (selectedTransaction) {
      window.print();
      toast.success('Invoice ready to print');
    }
  };
  
  const handleDownloadPDF = () => {
    if (selectedTransaction) {
      // In a real app, this would generate and download a PDF
      toast.success(`Invoice ${selectedTransaction.invoiceNumber} downloaded`);
    }
  };
  
  const handleExportAll = () => {
    // In a real app, this would export all transactions to CSV/Excel
    toast.success('Exporting transactions...');
  };
  
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold mb-6">Transactions & Invoices</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatsCard 
            title="Total Spent" 
            value={`₹${totalSpent.toLocaleString()}`}
            icon={DollarSign}
            variant="primary"
          />
          <StatsCard 
            title="Total GST Paid" 
            value={`₹${totalGST.toLocaleString()}`}
            icon={Receipt}
            variant="primary"
          />
          <StatsCard 
            title="Pending Payments" 
            value={`₹${pendingAmount.toLocaleString()}`}
            icon={Clock}
            variant="warning"
          />
          <StatsCard 
            title="Total Invoices" 
            value={filteredTransactions.length.toString()}
            icon={FileText}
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
          
          <div className="flex flex-wrap gap-3">
            <select
              value={campaignFilter}
              onChange={(e) => setCampaignFilter(e.target.value)}
              className="input text-sm max-w-[200px]"
            >
              <option value="all">All Campaigns</option>
              {campaigns.map(campaign => (
                <option key={campaign} value={campaign}>{campaign}</option>
              ))}
            </select>
            
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="input text-sm max-w-[150px]"
            >
              <option value="all">All Time</option>
              <option value="last7">Last 7 Days</option>
              <option value="last30">Last 30 Days</option>
            </select>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input text-sm max-w-[150px]"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
            
            <button 
              onClick={handleExportAll}
              className="btn btn-outline flex items-center gap-2 text-sm"
            >
              <Download size={16} />
              Export All
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Invoice #</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Campaign</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Creator</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Base Amount</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">GST (18%)</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Total</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredTransactions.map(transaction => (
                <tr key={transaction.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 font-mono text-xs">{transaction.invoiceNumber}</td>
                  <td className="px-4 py-3">{formatDate(transaction.date)}</td>
                  <td className="px-4 py-3">
                    <div className="max-w-[150px] truncate" title={transaction.campaignName}>
                      {transaction.campaignName}
                    </div>
                  </td>
                  <td className="px-4 py-3">{transaction.creatorName}</td>
                  <td className="px-4 py-3">₹{transaction.baseAmount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-muted-foreground">₹{transaction.gstAmount.toLocaleString()}</td>
                  <td className="px-4 py-3 font-semibold">₹{transaction.totalAmount.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      transaction.status === 'completed'
                        ? 'bg-success/10 text-success'
                        : transaction.status === 'pending'
                        ? 'bg-warning/10 text-warning'
                        : 'bg-destructive/10 text-destructive'
                    }`}>
                      {transaction.status === 'completed' ? (
                        <CheckCircle2 size={12} className="mr-1" />
                      ) : (
                        <Clock size={12} className="mr-1" />
                      )}
                      {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleDownloadInvoice(transaction)}
                        className="text-xs text-primary font-medium hover:underline flex items-center gap-1"
                        title="View GST Invoice"
                      >
                        <Receipt size={14} />
                        Invoice
                      </button>
                    </div>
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
      
      {/* Campaign-wise Summary */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Building2 size={20} />
          Campaign-wise Transaction Summary
        </h3>
        
        <div className="space-y-4">
          {Object.entries(transactionsByCampaign).map(([campaignName, transactions]) => {
            const campaignTotal = transactions.reduce((sum, t) => sum + t.totalAmount, 0);
            const campaignGST = transactions.reduce((sum, t) => sum + t.gstAmount, 0);
            const completedCount = transactions.filter(t => t.status === 'completed').length;
            
            return (
              <div key={campaignName} className="border border-border rounded-lg p-4 hover:bg-muted/20 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-base">{campaignName}</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {transactions.length} transaction{transactions.length > 1 ? 's' : ''} • 
                      {' '}{completedCount} completed
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">₹{campaignTotal.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">inc. GST ₹{campaignGST.toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 pt-3 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground">Creators</p>
                    <p className="text-sm font-medium">{new Set(transactions.map(t => t.creatorName)).size}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Avg. per Transaction</p>
                    <p className="text-sm font-medium">₹{Math.round(campaignTotal / transactions.length).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Last Transaction</p>
                    <p className="text-sm font-medium">
                      {formatDate(transactions[transactions.length - 1].date)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
          
          {Object.keys(transactionsByCampaign).length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No campaign data available</p>
            </div>
          )}
        </div>
      </div>
      
      {/* GST Invoice Modal */}
      {showInvoiceModal && selectedTransaction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            {/* Invoice Header */}
            <div className="sticky top-0 bg-background border-b border-border px-6 py-4 flex items-center justify-between">
              <h3 className="text-xl font-bold">GST Invoice</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintInvoice}
                  className="btn btn-outline btn-sm flex items-center gap-2"
                >
                  <Printer size={16} />
                  Print
                </button>
                <button
                  onClick={handleDownloadPDF}
                  className="btn btn-primary btn-sm flex items-center gap-2"
                >
                  <Download size={16} />
                  Download PDF
                </button>
                <button
                  onClick={() => setShowInvoiceModal(false)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            
            {/* Invoice Content */}
            <div className="p-8" id="invoice-content">
              {/* Company Header */}
              <div className="flex items-start justify-between mb-8 pb-6 border-b-2 border-border">
                <div>
                  <h1 className="text-3xl font-bold text-primary mb-2">CREOPACT</h1>
                  <p className="text-sm text-muted-foreground">
                    Creator Marketing Platform<br />
                    123 Business Street, Tech Park<br />
                    Bangalore, Karnataka 560001<br />
                    GSTIN: 29AAACC1234A1Z5<br />
                    Email: billing@creopact.com<br />
                    Phone: +91 80 1234 5678
                  </p>
                </div>
                <div className="text-right">
                  <div className="inline-block bg-primary/10 px-4 py-2 rounded-lg mb-2">
                    <p className="text-xs text-muted-foreground">Invoice Number</p>
                    <p className="text-lg font-bold font-mono">{selectedTransaction.invoiceNumber}</p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    <strong>Date:</strong> {formatDate(selectedTransaction.date)}
                  </p>
                  {selectedTransaction.transactionId && (
                    <p className="text-sm text-muted-foreground">
                      <strong>Transaction ID:</strong> {selectedTransaction.transactionId}
                    </p>
                  )}
                </div>
              </div>
              
              {/* Bill To Section */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-muted-foreground mb-2">BILL TO</h3>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <p className="font-semibold text-lg">{user?.name || 'Brand Name'}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {user?.email || 'brand@example.com'}<br />
                    Brand Address Line 1<br />
                    City, State - 000000<br />
                    GSTIN: 29BBBFF5678K1ZN
                  </p>
                </div>
              </div>
              
              {/* Service Details */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-muted-foreground mb-3">SERVICE DETAILS</h3>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Campaign</p>
                      <p className="font-medium">{selectedTransaction.campaignName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Creator</p>
                      <p className="font-medium">{selectedTransaction.creatorName}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Description</p>
                    <p className="text-sm mt-1">{selectedTransaction.description}</p>
                  </div>
                </div>
              </div>
              
              {/* Invoice Table */}
              <div className="mb-8 overflow-hidden rounded-lg border border-border">
                <table className="w-full">
                  <thead>
                    <tr className="bg-muted/50">
                      <th className="px-4 py-3 text-left text-xs font-semibold">DESCRIPTION</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold">AMOUNT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="px-4 py-3">
                        <p className="font-medium">Influencer Marketing Services</p>
                        <p className="text-sm text-muted-foreground">
                          Campaign: {selectedTransaction.campaignName}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-right font-medium">
                        ₹{selectedTransaction.baseAmount.toLocaleString()}
                      </td>
                    </tr>
                    <tr className="bg-muted/20">
                      <td className="px-4 py-3">
                        <p className="font-medium">GST @ {selectedTransaction.gstRate}%</p>
                        <p className="text-xs text-muted-foreground">Tax ID: {selectedTransaction.invoiceNumber}</p>
                      </td>
                      <td className="px-4 py-3 text-right font-medium">
                        ₹{selectedTransaction.gstAmount.toLocaleString()}
                      </td>
                    </tr>
                    <tr className="bg-primary/5 font-bold text-lg">
                      <td className="px-4 py-4">
                        <p className="flex items-center gap-2">
                          <IndianRupee size={18} />
                          TOTAL AMOUNT
                        </p>
                      </td>
                      <td className="px-4 py-4 text-right">
                        ₹{selectedTransaction.totalAmount.toLocaleString()}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              {/* Payment Details */}
              <div className="mb-8 p-4 bg-muted/30 rounded-lg">
                <h3 className="text-sm font-semibold mb-3">PAYMENT DETAILS</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Payment Method</p>
                    <p className="font-medium">{selectedTransaction.paymentMethod}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Payment Status</p>
                    <p className={`font-medium ${
                      selectedTransaction.status === 'completed' ? 'text-success' : 'text-warning'
                    }`}>
                      {selectedTransaction.status.toUpperCase()}
                    </p>
                  </div>
                  {selectedTransaction.transactionId && (
                    <div className="col-span-2">
                      <p className="text-muted-foreground">Transaction Reference</p>
                      <p className="font-mono text-xs">{selectedTransaction.transactionId}</p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Terms & Conditions */}
              <div className="text-xs text-muted-foreground space-y-2 border-t border-border pt-6">
                <p className="font-semibold text-foreground">Terms & Conditions:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>This is a computer-generated invoice and does not require a signature.</li>
                  <li>Payment terms: Due upon receipt unless otherwise specified.</li>
                  <li>All disputes are subject to Bangalore jurisdiction only.</li>
                  <li>Please quote invoice number in all correspondence.</li>
                  <li>GST is payable on reverse charge basis if applicable.</li>
                </ul>
                
                <div className="mt-6 pt-4 border-t border-border text-center">
                  <p className="font-semibold text-foreground">Thank you for your business!</p>
                  <p className="mt-1">For any queries, contact us at support@creopact.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandTransactions;
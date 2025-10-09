import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { 
  User, 
  Mail, 
  Lock, 
  CreditCard, 
  MapPin, 
  LifeBuoy, 
  Loader, 
  Plus, 
  Trash2, 
  Eye, 
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Upload
} from 'lucide-react';
import { useAuthStore } from '../../stores/auth';

type ProfileFormData = {
  name: string;
  email: string;
  address: string;
};

type PasswordFormData = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

type KYCData = {
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  branch: string;
  panNumber: string;
  addressProof: File | null;
};

const availableCategories = [
  'Fashion', 'Beauty', 'Lifestyle', 'Travel', 'Food', 'Fitness',
  'Technology', 'Gaming', 'Entertainment', 'Education', 'Business',
  'Home & Decor', 'Parenting', 'Pets', 'Sports', 'Art & Design'
];

interface BankAccount {
  id: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  branch: string;
  panNumber: string;
  isVerified: boolean;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  addressProof?: string;
}

const CreatorSettings = () => {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'profile' | 'password' | 'kyc' | 'categories' | 'address' | 'support'>('profile');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(user?.categories || []);
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([]);
  const [showAddKYC, setShowAddKYC] = useState(false);
  const [addressProofFile, setAddressProofFile] = useState<File | null>(null);

  const profileForm = useForm<ProfileFormData>({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      address: ''
    }
  });

  const passwordForm = useForm<PasswordFormData>({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    }
  });

  const kycForm = useForm<KYCData>({
    defaultValues: {
      accountNumber: '',
      ifscCode: '',
      bankName: '',
      branch: '',
      panNumber: '',
      addressProof: null
    }
  });

  // Load bank accounts on component mount
  useEffect(() => {
    // Mock bank accounts data
    const mockAccounts: BankAccount[] = [
      {
        id: '1',
        accountNumber: '1234567890',
        ifscCode: 'HDFC0001234',
        bankName: 'HDFC Bank',
        branch: 'Mumbai Central',
        panNumber: 'ABCDE1234F',
        isVerified: true,
        verificationStatus: 'verified',
        addressProof: 'address_proof_1.pdf'
      },
      {
        id: '2',
        accountNumber: '0987654321',
        ifscCode: 'SBIN0005678',
        bankName: 'State Bank of India',
        branch: 'Delhi Main',
        panNumber: 'FGHIJ5678K',
        isVerified: false,
        verificationStatus: 'pending',
        addressProof: 'address_proof_2.pdf'
      }
    ];
    setBankAccounts(mockAccounts);
  }, []);

  const onSubmitProfile = async (data: ProfileFormData) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmitPassword = async (data: PasswordFormData) => {
    if (data.newPassword !== data.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Password changed successfully');
      passwordForm.reset();
    } catch (error) {
      toast.error('Failed to change password');
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmitKYC = async (data: KYCData) => {
    if (!addressProofFile) {
      toast.error('Please upload address proof');
      return;
    }

    setIsLoading(true);
    try {
      const newAccount: BankAccount = {
        id: Date.now().toString(),
        accountNumber: data.accountNumber,
        ifscCode: data.ifscCode,
        bankName: data.bankName,
        branch: data.branch,
        panNumber: data.panNumber,
        isVerified: false,
        verificationStatus: 'pending',
        addressProof: addressProofFile.name
      };

      setBankAccounts(prev => [...prev, newAccount]);
      setShowAddKYC(false);
      setAddressProofFile(null);
      kycForm.reset();
      toast.success('Payment details added successfully! Verification will be completed within 24-48 hours.');
    } catch (error) {
      toast.error('Failed to add payment details');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveAccount = (accountId: string) => {
    if (bankAccounts.length <= 1) {
      toast.error('At least one payment account must be linked');
      return;
    }
    
    setBankAccounts(prev => prev.filter(acc => acc.id !== accountId));
    toast.success('Payment account removed successfully');
  };

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const saveCategories = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Categories updated successfully');
    } catch (error) {
      toast.error('Failed to update categories');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSupportRequest = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Support request submitted successfully! We will contact you within 24 hours.');
    } catch (error) {
      toast.error('Failed to submit support request');
    } finally {
      setIsLoading(false);
    }
  };

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-4">Profile Information</h3>
        <form onSubmit={profileForm.handleSubmit(onSubmitProfile)} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Name *
            </label>
            <input
              type="text"
              id="name"
              className="input"
              {...profileForm.register('name', { required: 'Name is required' })}
            />
            {profileForm.formState.errors.name && (
              <p className="text-destructive text-xs mt-1">{profileForm.formState.errors.name.message}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              className="input"
              {...profileForm.register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Please enter a valid email address'
                }
              })}
            />
            {profileForm.formState.errors.email && (
              <p className="text-destructive text-xs mt-1">{profileForm.formState.errors.email.message}</p>
            )}
          </div>
          
          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? <Loader className="h-4 w-4 animate-spin mr-2" /> : null}
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );

  const renderPasswordTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-4">Change Password</h3>
        <form onSubmit={passwordForm.handleSubmit(onSubmitPassword)} className="space-y-4">
          <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium mb-2">
              Current Password *
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="currentPassword"
                className="input pr-10"
                {...passwordForm.register('currentPassword', { required: 'Current password is required' })}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {passwordForm.formState.errors.currentPassword && (
              <p className="text-destructive text-xs mt-1">{passwordForm.formState.errors.currentPassword.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium mb-2">
              New Password *
            </label>
            <div className="relative">
              <input
                type={showNewPassword ? "text" : "password"}
                id="newPassword"
                className="input pr-10"
                {...passwordForm.register('newPassword', { 
                  required: 'New password is required',
                  minLength: { value: 8, message: 'Password must be at least 8 characters' }
                })}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2"
                onClick={() => setShowNewPassword(!showNewPassword)}
              >
                {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {passwordForm.formState.errors.newPassword && (
              <p className="text-destructive text-xs mt-1">{passwordForm.formState.errors.newPassword.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
              Confirm New Password *
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                className="input pr-10"
                {...passwordForm.register('confirmPassword', { required: 'Please confirm your password' })}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {passwordForm.formState.errors.confirmPassword && (
              <p className="text-destructive text-xs mt-1">{passwordForm.formState.errors.confirmPassword.message}</p>
            )}
          </div>
          
          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? <Loader className="h-4 w-4 animate-spin mr-2" /> : null}
            Change Password
          </button>
        </form>
      </div>
    </div>
  );

  const renderKYCTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">KYC Verification - Payment Details</h3>
        <button
          onClick={() => setShowAddKYC(true)}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          Add Payment Details
        </button>
      </div>

      {/* Existing Bank Accounts */}
      <div className="space-y-4">
        {bankAccounts.map(account => (
          <div key={account.id} className="card p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="font-medium">{account.bankName}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    account.verificationStatus === 'verified' 
                      ? 'bg-success/10 text-success' 
                      : account.verificationStatus === 'pending'
                      ? 'bg-warning/10 text-warning'
                      : 'bg-destructive/10 text-destructive'
                  }`}>
                    {account.verificationStatus === 'verified' ? (
                      <>
                        <CheckCircle2 size={12} className="inline mr-1" />
                        Verified
                      </>
                    ) : account.verificationStatus === 'pending' ? (
                      <>
                        <AlertCircle size={12} className="inline mr-1" />
                        Pending
                      </>
                    ) : (
                      <>
                        <AlertCircle size={12} className="inline mr-1" />
                        Rejected
                      </>
                    )}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Account Number</p>
                    <p className="font-medium">****{account.accountNumber.slice(-4)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">IFSC Code</p>
                    <p className="font-medium">{account.ifscCode}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Branch</p>
                    <p className="font-medium">{account.branch}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">PAN Number</p>
                    <p className="font-medium">{account.panNumber}</p>
                  </div>
                </div>
                {account.addressProof && (
                  <p className="text-sm text-muted-foreground mt-2">
                    Address Proof: {account.addressProof}
                  </p>
                )}
              </div>
              <button
                onClick={() => handleRemoveAccount(account.id)}
                className="text-destructive hover:bg-destructive/10 p-2 rounded-full"
                disabled={bankAccounts.length <= 1}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add New KYC Form */}
      {showAddKYC && (
        <div className="card p-6">
          <h4 className="font-medium mb-4">Add New Payment Details</h4>
          <form onSubmit={kycForm.handleSubmit(onSubmitKYC)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="accountNumber" className="block text-sm font-medium mb-2">
                  Account Number *
                </label>
                <input
                  type="text"
                  id="accountNumber"
                  className="input"
                  {...kycForm.register('accountNumber', { required: 'Account number is required' })}
                />
                {kycForm.formState.errors.accountNumber && (
                  <p className="text-destructive text-xs mt-1">{kycForm.formState.errors.accountNumber.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="ifscCode" className="block text-sm font-medium mb-2">
                  IFSC Code *
                </label>
                <input
                  type="text"
                  id="ifscCode"
                  className="input"
                  {...kycForm.register('ifscCode', { required: 'IFSC code is required' })}
                />
                {kycForm.formState.errors.ifscCode && (
                  <p className="text-destructive text-xs mt-1">{kycForm.formState.errors.ifscCode.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="bankName" className="block text-sm font-medium mb-2">
                  Bank Name *
                </label>
                <input
                  type="text"
                  id="bankName"
                  className="input"
                  {...kycForm.register('bankName', { required: 'Bank name is required' })}
                />
                {kycForm.formState.errors.bankName && (
                  <p className="text-destructive text-xs mt-1">{kycForm.formState.errors.bankName.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="branch" className="block text-sm font-medium mb-2">
                  Branch *
                </label>
                <input
                  type="text"
                  id="branch"
                  className="input"
                  {...kycForm.register('branch', { required: 'Branch is required' })}
                />
                {kycForm.formState.errors.branch && (
                  <p className="text-destructive text-xs mt-1">{kycForm.formState.errors.branch.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="panNumber" className="block text-sm font-medium mb-2">
                  PAN Number *
                </label>
                <input
                  type="text"
                  id="panNumber"
                  className="input"
                  {...kycForm.register('panNumber', { required: 'PAN number is required' })}
                />
                {kycForm.formState.errors.panNumber && (
                  <p className="text-destructive text-xs mt-1">{kycForm.formState.errors.panNumber.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="addressProof" className="block text-sm font-medium mb-2">
                Address Proof *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                <input
                  type="file"
                  id="addressProof"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                  onChange={(e) => setAddressProofFile(e.target.files?.[0] || null)}
                />
                <label htmlFor="addressProof" className="cursor-pointer">
                  <Upload size={24} className="mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Click to upload address proof (PDF, JPG, PNG)
                  </p>
                  {addressProofFile && (
                    <p className="text-sm text-primary mt-1">{addressProofFile.name}</p>
                  )}
                </label>
              </div>
            </div>

            <div className="flex gap-2">
              <button type="submit" className="btn btn-primary" disabled={isLoading}>
                {isLoading ? <Loader className="h-4 w-4 animate-spin mr-2" /> : null}
                Add Payment Details
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddKYC(false);
                  setAddressProofFile(null);
                  kycForm.reset();
                }}
                className="btn btn-outline"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h4 className="font-medium text-blue-800 mb-2">KYC Verification Requirements</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Minimum 1 payment account must be linked</li>
          <li>• All payment details must be verified before withdrawals</li>
          <li>• Address proof must be uploaded for verification</li>
          <li>• Verification is completed within 24-48 hours</li>
        </ul>
      </div>
    </div>
  );

  const renderCategoriesTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-2">Category Interest</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Select the categories of brands that you will work with. This helps brands find you for relevant campaigns.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {availableCategories.map(category => (
            <label
              key={category}
              className={`flex items-center p-3 rounded-md border cursor-pointer transition-colors ${
                selectedCategories.includes(category)
                  ? 'bg-primary/10 border-primary text-primary'
                  : 'hover:bg-muted'
              }`}
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryToggle(category)}
                className="sr-only"
              />
              <span className="text-sm font-medium">{category}</span>
            </label>
          ))}
        </div>
        
        <button
          type="button"
          className="btn btn-primary mt-6"
          disabled={selectedCategories.length === 0 || isLoading}
          onClick={saveCategories}
        >
          {isLoading ? <Loader className="h-4 w-4 animate-spin mr-2" /> : null}
          Save Categories
        </button>
      </div>
    </div>
  );

  const renderAddressTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-4">Address Information</h3>
        <form className="space-y-4">
          <div>
            <label htmlFor="address" className="block text-sm font-medium mb-2">
              Full Address *
            </label>
            <textarea
              id="address"
              rows={4}
              className="input"
              placeholder="Enter your complete address including street, city, state, and PIN code"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="city" className="block text-sm font-medium mb-2">
                City *
              </label>
              <input
                type="text"
                id="city"
                className="input"
                placeholder="Enter your city"
              />
            </div>
            
            <div>
              <label htmlFor="state" className="block text-sm font-medium mb-2">
                State *
              </label>
              <input
                type="text"
                id="state"
                className="input"
                placeholder="Enter your state"
              />
            </div>
            
            <div>
              <label htmlFor="pinCode" className="block text-sm font-medium mb-2">
                PIN Code *
              </label>
              <input
                type="text"
                id="pinCode"
                className="input"
                placeholder="Enter your PIN code"
              />
            </div>
            
            <div>
              <label htmlFor="country" className="block text-sm font-medium mb-2">
                Country *
              </label>
              <select id="country" className="input">
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
                <option value="Canada">Canada</option>
              </select>
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? <Loader className="h-4 w-4 animate-spin mr-2" /> : null}
            Save Address
          </button>
        </form>
      </div>
    </div>
  );

  const renderSupportTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-2">Request Support</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Need help? Submit a support request and our team will get back to you within 24 hours.
        </p>
        
        <div className="card p-6">
          <form className="space-y-4">
            <div>
              <label htmlFor="supportType" className="block text-sm font-medium mb-2">
                Support Type *
              </label>
              <select id="supportType" className="input">
                <option value="">Select support type</option>
                <option value="technical">Technical Issue</option>
                <option value="payment">Payment Related</option>
                <option value="campaign">Campaign Support</option>
                <option value="account">Account Issues</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="supportSubject" className="block text-sm font-medium mb-2">
                Subject *
              </label>
              <input
                type="text"
                id="supportSubject"
                className="input"
                placeholder="Brief description of your issue"
              />
            </div>
            
            <div>
              <label htmlFor="supportMessage" className="block text-sm font-medium mb-2">
                Message *
              </label>
              <textarea
                id="supportMessage"
                rows={6}
                className="input"
                placeholder="Please provide detailed information about your issue..."
              />
            </div>
            
            <button
              type="button"
              onClick={handleSupportRequest}
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isLoading ? <Loader className="h-4 w-4 animate-spin mr-2" /> : null}
              Submit Support Request
            </button>
          </form>
        </div>

        <div className="grid gap-4 mt-6">
          <div className="card border-l-4 border-primary hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <User size={20} />
              </div>
              <div>
                <h4 className="font-medium">Campaign Manager</h4>
                <p className="text-sm text-muted-foreground">
                  Get personalized guidance for your campaigns
                </p>
                <button 
                  onClick={() => toast.success('Campaign Manager will contact you within 24 hours')}
                  className="text-sm text-primary hover:underline mt-1"
                >
                  Request CM Support
                </button>
              </div>
            </div>
          </div>

          <div className="card hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="font-medium">Email Support</h4>
                <p className="text-sm text-muted-foreground">
                  Get help via email within 24 hours
                </p>
                <a href="mailto:support@creopact.com" className="text-sm text-primary hover:underline mt-1 inline-block">
                  support@creopact.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold">Account Settings</h2>
        <p className="text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>
      
      <div className="flex space-x-1 rounded-lg bg-muted p-1">
        <button
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'profile'
              ? 'bg-white shadow'
              : 'hover:bg-white/50'
          }`}
          onClick={() => setActiveTab('profile')}
        >
          <User size={16} />
          <span>Profile</span>
        </button>
        <button
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'password'
              ? 'bg-white shadow'
              : 'hover:bg-white/50'
          }`}
          onClick={() => setActiveTab('password')}
        >
          <Lock size={16} />
          <span>Password</span>
        </button>
        <button
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'kyc'
              ? 'bg-white shadow'
              : 'hover:bg-white/50'
          }`}
          onClick={() => setActiveTab('kyc')}
        >
          <CreditCard size={16} />
          <span>KYC Verification</span>
        </button>
        <button
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'categories'
              ? 'bg-white shadow'
              : 'hover:bg-white/50'
          }`}
          onClick={() => setActiveTab('categories')}
        >
          <User size={16} />
          <span>Categories</span>
        </button>
        <button
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'address'
              ? 'bg-white shadow'
              : 'hover:bg-white/50'
          }`}
          onClick={() => setActiveTab('address')}
        >
          <MapPin size={16} />
          <span>Address</span>
        </button>
        <button
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'support'
              ? 'bg-white shadow'
              : 'hover:bg-white/50'
          }`}
          onClick={() => setActiveTab('support')}
        >
          <LifeBuoy size={16} />
          <span>Support</span>
        </button>
      </div>
      
      <div className="card">
        {activeTab === 'profile' && renderProfileTab()}
        {activeTab === 'password' && renderPasswordTab()}
        {activeTab === 'kyc' && renderKYCTab()}
        {activeTab === 'categories' && renderCategoriesTab()}
        {activeTab === 'address' && renderAddressTab()}
        {activeTab === 'support' && renderSupportTab()}
      </div>
    </div>
  );
};

export default CreatorSettings;
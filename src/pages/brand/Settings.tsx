import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { Bell, Lock, Building2, Loader } from 'lucide-react';
import { useAuthStore } from '../../stores/auth';

type ProfileFormData = {
  companyName: string;
  email: string;
  gstNumber: string;
  website: string;
  description: string;
};

type NotificationSettings = {
  newApplications: boolean;
  campaignUpdates: boolean;
  payments: boolean;
  platformUpdates: boolean;
};

const BrandSettings = () => {
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'security'>('profile');
  const [notifications, setNotifications] = useState<NotificationSettings>({
    newApplications: true,
    campaignUpdates: true,
    payments: true,
    platformUpdates: false,
  });
  
  const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormData>({
    defaultValues: {
      companyName: user?.name || '',
      email: user?.email || '',
      gstNumber: '',
      website: '',
      description: '',
    },
  });
  
  const onSubmitProfile = async (data: ProfileFormData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleNotificationToggle = (key: keyof NotificationSettings) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };
  
  const handlePasswordChange = async () => {
    toast.success('Password reset link sent to your email');
  };
  
  const renderProfileTab = () => (
    <form onSubmit={handleSubmit(onSubmitProfile)} className="space-y-4">
      <div>
        <label htmlFor="companyName" className="block text-sm font-medium mb-1">
          Company Name
        </label>
        <input
          type="text"
          id="companyName"
          className="input"
          {...register('companyName', { required: 'Company name is required' })}
        />
        {errors.companyName && (
          <p className="text-destructive text-xs mt-1">{errors.companyName.message}</p>
        )}
      </div>
      
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">
          Business Email
        </label>
        <input
          type="email"
          id="email"
          className="input"
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Please enter a valid email address'
            }
          })}
        />
        {errors.email && (
          <p className="text-destructive text-xs mt-1">{errors.email.message}</p>
        )}
      </div>
      
      <div>
        <label htmlFor="gstNumber" className="block text-sm font-medium mb-1">
          GST Number
        </label>
        <input
          type="text"
          id="gstNumber"
          className="input"
          {...register('gstNumber', {
            pattern: {
              value: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
              message: 'Please enter a valid GST number'
            }
          })}
        />
        {errors.gstNumber && (
          <p className="text-destructive text-xs mt-1">{errors.gstNumber.message}</p>
        )}
      </div>
      
      <div>
        <label htmlFor="website" className="block text-sm font-medium mb-1">
          Company Website
        </label>
        <input
          type="url"
          id="website"
          className="input"
          {...register('website')}
          placeholder="https://example.com"
        />
      </div>
      
      <div>
        <label htmlFor="description" className="block text-sm font-medium mb-1">
          Company Description
        </label>
        <textarea
          id="description"
          rows={4}
          className="input"
          {...register('description')}
          placeholder="Tell creators about your company..."
        />
      </div>
      
      <button type="submit" className="btn btn-primary" disabled={isLoading}>
        {isLoading ? (
          <Loader className="h-4 w-4 animate-spin mr-2" />
        ) : null}
        Save Changes
      </button>
    </form>
  );
  
  const renderNotificationsTab = () => (
    <div className="space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Creator Applications</p>
            <p className="text-sm text-muted-foreground">
              Get notified when creators apply to your campaigns
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={notifications.newApplications}
              onChange={() => handleNotificationToggle('newApplications')}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Campaign Updates</p>
            <p className="text-sm text-muted-foreground">
              Receive updates about your ongoing campaigns
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={notifications.campaignUpdates}
              onChange={() => handleNotificationToggle('campaignUpdates')}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Payment Notifications</p>
            <p className="text-sm text-muted-foreground">
              Get notified about payments and transactions
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={notifications.payments}
              onChange={() => handleNotificationToggle('payments')}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Platform Updates</p>
            <p className="text-sm text-muted-foreground">
              Stay informed about new features and updates
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={notifications.platformUpdates}
              onChange={() => handleNotificationToggle('platformUpdates')}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
      </div>
      
      <button 
        type="button" 
        className="btn btn-primary mt-6"
        onClick={() => toast.success('Notification preferences saved')}
      >
        Save Preferences
      </button>
    </div>
  );
  
  const renderSecurityTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-4">Password & Security</h3>
        <div className="space-y-4">
          <button 
            type="button" 
            className="btn btn-outline w-full justify-start"
            onClick={handlePasswordChange}
          >
            Change Password
          </button>
          
          <button 
            type="button" 
            className="btn btn-outline w-full justify-start"
            onClick={() => toast.success('2FA settings page will open')}
          >
            Set up Two-Factor Authentication
          </button>
          
          <button 
            type="button" 
            className="btn btn-outline w-full justify-start text-destructive hover:bg-destructive hover:text-white"
            onClick={() => toast.error('Account deletion is disabled')}
          >
            Delete Account
          </button>
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-medium mb-4">Login History</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-muted rounded-md">
            <div>
              <p className="font-medium">Current Session</p>
              <p className="text-sm text-muted-foreground">Mumbai, India • Chrome on Windows</p>
            </div>
            <span className="text-xs bg-success/10 text-success px-2 py-1 rounded-full">
              Active Now
            </span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-muted rounded-md">
            <div>
              <p className="font-medium">Previous Session</p>
              <p className="text-sm text-muted-foreground">Mumbai, India • Chrome on Windows</p>
            </div>
            <span className="text-xs text-muted-foreground">
              2 days ago
            </span>
          </div>
        </div>
      </div>
    </div>
  );
  
  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="text-muted-foreground">
          Manage your brand account settings and preferences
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
          <Building2 size={16} />
          <span>Profile</span>
        </button>
        <button
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'notifications'
              ? 'bg-white shadow'
              : 'hover:bg-white/50'
          }`}
          onClick={() => setActiveTab('notifications')}
        >
          <Bell size={16} />
          <span>Notifications</span>
        </button>
        <button
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'security'
              ? 'bg-white shadow'
              : 'hover:bg-white/50'
          }`}
          onClick={() => setActiveTab('security')}
        >
          <Lock size={16} />
          <span>Security</span>
        </button>
      </div>
      
      <div className="card">
        {activeTab === 'profile' && renderProfileTab()}
        {activeTab === 'notifications' && renderNotificationsTab()}
        {activeTab === 'security' && renderSecurityTab()}
      </div>
    </div>
  );
};

export default BrandSettings;
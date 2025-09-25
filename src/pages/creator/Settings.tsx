import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { Bell, Lock, User, Loader, Tags, LifeBuoy, Mail, MessageSquare } from 'lucide-react';
import { useAuthStore } from '../../stores/auth';

type ProfileFormData = {
  name: string;
  email: string;
  bio: string;
  instagramLink: string;
  categories: string[];
};

type NotificationSettings = {
  newCampaigns: boolean;
  campaignUpdates: boolean;
  payments: boolean;
  platformUpdates: boolean;
};

const availableCategories = [
  'Fashion', 'Beauty', 'Lifestyle', 'Travel', 'Food', 'Fitness',
  'Technology', 'Gaming', 'Entertainment', 'Education', 'Business',
  'Home & Decor', 'Parenting', 'Pets', 'Sports', 'Art & Design'
];

const CreatorSettings = () => {
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'categories' | 'notifications' | 'security' | 'support'>('profile');
  const [notifications, setNotifications] = useState<NotificationSettings>({
    newCampaigns: true,
    campaignUpdates: true,
    payments: true,
    platformUpdates: false,
  });
  
  const { register, handleSubmit, formState: { errors }, watch } = useForm<ProfileFormData>({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      categories: user?.categories || [],
      bio: '',
      instagramLink: '',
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
        <label htmlFor="name" className="block text-sm font-medium mb-1">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          className="input"
          {...register('name', { required: 'Name is required' })}
        />
        {errors.name && (
          <p className="text-destructive text-xs mt-1">{errors.name.message}</p>
        )}
      </div>
      
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">
          Email Address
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
        <label htmlFor="bio" className="block text-sm font-medium mb-1">
          Bio
        </label>
        <textarea
          id="bio"
          rows={4}
          className="input"
          {...register('bio')}
          placeholder="Tell brands about yourself..."
        />
      </div>
      
      <div>
        <label htmlFor="instagramLink" className="block text-sm font-medium mb-1">
          Instagram Profile
        </label>
        <input
          type="text"
          id="instagramLink"
          className="input"
          {...register('instagramLink', {
            pattern: {
              value: /instagram\.com\/[\w\.]+/,
              message: 'Please enter a valid Instagram URL'
            }
          })}
          placeholder="instagram.com/yourusername"
        />
        {errors.instagramLink && (
          <p className="text-destructive text-xs mt-1">{errors.instagramLink.message}</p>
        )}
      </div>
      
      <button type="submit" className="btn btn-primary" disabled={isLoading}>
        {isLoading ? (
          <Loader className="h-4 w-4 animate-spin mr-2" />
        ) : null}
        Save Changes
      </button>
    </form>
  );
  
  const renderCategoriesTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-2">Content Categories</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Select the categories that best describe your content. This helps brands find you for relevant campaigns.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {availableCategories.map(category => (
            <label
              key={category}
              className={`flex items-center p-3 rounded-md border cursor-pointer transition-colors ${
                watch('categories')?.includes(category)
                  ? 'bg-primary/10 border-primary text-primary'
                  : 'hover:bg-muted'
              }`}
            >
              <input
                type="checkbox"
                value={category}
                className="sr-only"
                {...register('categories')}
              />
              <span className="text-sm font-medium">{category}</span>
            </label>
          ))}
        </div>
        
        {watch('categories')?.length === 0 && (
          <p className="text-amber-500 text-xs mt-2">Please select at least one category</p>
        )}
        
        <button
          type="button"
          className="btn btn-primary mt-6"
          disabled={watch('categories')?.length === 0 || isLoading}
          onClick={handleSubmit(onSubmitProfile)}
        >
          {isLoading ? (
            <Loader className="h-4 w-4 animate-spin mr-2" />
          ) : null}
          Save Categories
        </button>
      </div>
    </div>
  );
  
  const renderNotificationsTab = () => (
    <div className="space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">New Campaign Alerts</p>
            <p className="text-sm text-muted-foreground">
              Get notified when new campaigns match your profile
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={notifications.newCampaigns}
              onChange={() => handleNotificationToggle('newCampaigns')}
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
              Get notified about payments and withdrawals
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
  
  const renderSupportTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-2">Support & Assistance</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Need help? Our support team is here to assist you with any questions or issues.
        </p>
        
        <div className="grid gap-4">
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
                <a href="mailto:support@creatorhub.com" className="text-sm text-primary hover:underline mt-1 inline-block">
                  support@creatorhub.com
                </a>
              </div>
            </div>
          </div>
          
          <div className="card hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <MessageSquare size={20} />
              </div>
              <div>
                <h4 className="font-medium">Live Chat</h4>
                <p className="text-sm text-muted-foreground">
                  Chat with our support team in real-time
                </p>
                <button 
                  onClick={() => toast.success('Live chat will open in a new window')}
                  className="text-sm text-primary hover:underline mt-1"
                >
                  Start Chat
                </button>
              </div>
            </div>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4 mt-4">
            <h4 className="font-medium mb-2">Common Issues</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-primary hover:underline">How to work with Campaign Managers?</a>
              </li>
              <li>
                <a href="#" className="text-primary hover:underline">How to update my profile?</a>
              </li>
              <li>
                <a href="#" className="text-primary hover:underline">Campaign application process</a>
              </li>
            </ul>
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
            activeTab === 'categories'
              ? 'bg-white shadow'
              : 'hover:bg-white/50'
          }`}
          onClick={() => setActiveTab('categories')}
        >
          <Tags size={16} />
          <span>Categories</span>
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
        {activeTab === 'categories' && renderCategoriesTab()}
        {activeTab === 'notifications' && renderNotificationsTab()}
        {activeTab === 'security' && renderSecurityTab()}
        {activeTab === 'support' && renderSupportTab()}
      </div>
    </div>
  );
};

export default CreatorSettings;
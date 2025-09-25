import { useState } from 'react';
import { useAuthStore } from '../../stores/auth';
import { useCampaignStore } from '../../stores/campaign';
import { Instagram, Mail, Phone, Building2, MapPin, Globe } from 'lucide-react';

const BrandProfile = () => {
  const { user } = useAuthStore();
  const { getCampaignsByBrand } = useCampaignStore();
  const [isEditing, setIsEditing] = useState(false);
  
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Profile Header */}
      <div className="card">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="relative">
            <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
              {user?.profilePicture ? (
                <img 
                  src={user.profilePicture} 
                  alt={user.name} 
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                <Building2 className="h-12 w-12 text-primary" />
              )}
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl font-bold">{user?.name}</h1>
            <p className="text-muted-foreground mt-1">Brand ID: {user?.id}</p>
            
            <div className="flex flex-col md:flex-row gap-4 mt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Globe size={16} />
                <span>www.example.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Instagram size={16} />
                <span>@{user?.name?.toLowerCase().replace(/\s+/g, '')}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail size={16} />
                <span>{user?.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone size={16} />
                <span>{user?.phone}</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="btn btn-outline"
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>
      
      {/* Company Information */}
      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Company Information</h2>
        
        {isEditing ? (
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Company Name</label>
              <input
                type="text"
                className="input"
                defaultValue={user?.name}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Website</label>
              <input
                type="url"
                className="input"
                placeholder="https://example.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Instagram</label>
              <input
                type="text"
                className="input"
                placeholder="@yourbrand"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">About</label>
              <textarea
                className="input min-h-[100px]"
                placeholder="Tell creators about your brand..."
              />
            </div>
            
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
              >
                Save Changes
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">About</h3>
              <p className="mt-1">
                We are a leading brand in sustainable fashion, committed to creating eco-friendly and stylish clothing for the modern consumer.
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Location</h3>
              <div className="flex items-center gap-2 mt-1">
                <MapPin size={16} className="text-muted-foreground" />
                <span>New York, United States</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Industry</h3>
              <p className="mt-1">Fashion & Apparel</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Founded</h3>
              <p className="mt-1">2020</p>
            </div>
          </div>
        )}
      </div>
      
      {/* Brand Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <h3 className="font-medium">Total Campaigns</h3>
          <p className="text-2xl font-bold mt-2">24</p>
          <p className="text-sm text-muted-foreground">Last 12 months</p>
        </div>
        
        <div className="card">
          <h3 className="font-medium">Creators Engaged</h3>
          <p className="text-2xl font-bold mt-2">156</p>
          <p className="text-sm text-muted-foreground">Across all campaigns</p>
        </div>
        
        <div className="card">
          <h3 className="font-medium">Average Rating</h3>
          <p className="text-2xl font-bold mt-2">4.8</p>
          <p className="text-sm text-muted-foreground">From creator reviews</p>
        </div>
      </div>
      
      {/* Verification Status */}
      <div className="card border-l-4 border-success">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium">Account Verification</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Your account is fully verified
            </p>
          </div>
          <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full font-medium">
            Verified
          </span>
        </div>
      </div>
    </div>
  );
};

export default BrandProfile;
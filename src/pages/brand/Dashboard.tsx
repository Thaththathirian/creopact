import { useEffect, useState } from 'react';
import { useAuthStore } from '../../stores/auth';
import { useCampaignStore } from '../../stores/campaign';
import StatsCard from '../../components/common/StatsCard';
import CampaignCard from '../../components/common/CampaignCard';
import { Film, DollarSign, TrendingUp, PlayCircle, Users, PlusSquare, Search } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data for chart
const chartData = [
  { month: 'Jan', spend: 3200, campaigns: 2 },
  { month: 'Feb', spend: 4500, campaigns: 3 },
  { month: 'Mar', spend: 2800, campaigns: 1 },
  { month: 'Apr', spend: 7200, campaigns: 4 },
  { month: 'May', spend: 5500, campaigns: 2 },
  { month: 'Jun', spend: 9000, campaigns: 5 },
];

const BrandDashboard = () => {
  const { user } = useAuthStore();
  const { getCampaignsByBrand } = useCampaignStore();
  const [campaigns, setCampaigns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const loadCampaigns = async () => {
      setIsLoading(true);
      if (user?.id) {
        const campaigns = await getCampaignsByBrand(user.id);
        setCampaigns(campaigns);
      }
      setIsLoading(false);
    };
    
    loadCampaigns();
  }, [user?.id, getCampaignsByBrand]);
  
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold mb-6">Welcome back, {user?.name || 'Brand'}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard 
            title="Ongoing Campaigns" 
            value="5"
            icon={Film}
            variant="primary"
          />
          <StatsCard 
            title="Completed Campaigns" 
            value="18"
            icon={Film}
            variant="success"
          />
          <StatsCard 
            title="Total Spent" 
            value="$32,500"
            icon={DollarSign}
            variant="accent"
            change={{ value: 15, isPositive: true }}
          />
          <StatsCard 
            title="Creators Engaged" 
            value="27"
            icon={Users}
            variant="warning"
            change={{ value: 8, isPositive: true }}
          />
        </div>
      </div>
      
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Campaign Performance</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" orientation="left" stroke="#3B82F6" />
              <YAxis yAxisId="right" orientation="right" stroke="#F97316" />
              <Tooltip />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="spend"
                name="Spend ($)"
                stroke="#3B82F6"
                fill="#3B82F6"
                fillOpacity={0.2}
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="campaigns"
                name="Campaigns"
                stroke="#F97316"
                fill="#F97316"
                fillOpacity={0.2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Active Campaigns</h3>
          <div className="space-y-4">
            {isLoading ? (
              <p className="text-center py-8 text-muted-foreground">Loading campaigns...</p>
            ) : campaigns.length > 0 ? (
              campaigns.map(campaign => (
                <CampaignCard 
                  key={campaign.id} 
                  campaign={campaign}
                  onViewDetails={(id) => console.log('View details', id)}
                />
              ))
            ) : (
              <div className="text-center py-8 bg-muted/30 rounded-lg">
                <p className="text-muted-foreground">No active campaigns</p>
                <a href="/brand/post" className="btn btn-primary mt-2 text-sm">
                  Create Campaign
                </a>
              </div>
            )}
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-4">Platform Tutorial</h3>
          <div className="card border-secondary border-l-4 flex items-center space-x-4">
            <div className="h-14 w-14 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
              <PlayCircle size={28} />
            </div>
            <div>
              <h4 className="font-medium">How to use CreatorHub</h4>
              <p className="text-sm text-muted-foreground">
                Learn how to create effective campaigns
              </p>
              <button className="text-sm text-secondary font-medium mt-1">
                Watch Now
              </button>
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <a 
                href="/brand/post" 
                className="card hover:shadow-md flex items-center justify-between p-4 transition-all"
              >
                <span className="font-medium">Create New Campaign</span>
                <PlusSquare size={18} className="text-primary" />
              </a>
              <a 
                href="/brand/search" 
                className="card hover:shadow-md flex items-center justify-between p-4 transition-all"
              >
                <span className="font-medium">Find Creators</span>
                <Search size={18} className="text-primary" />
              </a>
              <a 
                href="/brand/campaigns" 
                className="card hover:shadow-md flex items-center justify-between p-4 transition-all"
              >
                <span className="font-medium">Manage Campaigns</span>
                <Film size={18} className="text-primary" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandDashboard;
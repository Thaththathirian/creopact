import { useEffect, useState } from 'react';
import { useAuthStore } from '../../stores/auth';
import { useCampaignStore } from '../../stores/campaign';
import StatsCard from '../../components/common/StatsCard';
import CampaignCard from '../../components/common/CampaignCard';
import { Film, DollarSign, TrendingUp, PlayCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data for chart
const chartData = [
  { month: 'Jan', campaigns: 2, revenue: 1200 },
  { month: 'Feb', campaigns: 3, revenue: 1800 },
  { month: 'Mar', campaigns: 1, revenue: 600 },
  { month: 'Apr', campaigns: 4, revenue: 2400 },
  { month: 'May', campaigns: 2, revenue: 1500 },
  { month: 'Jun', campaigns: 5, revenue: 3000 },
];

const CreatorDashboard = () => {
  const { user } = useAuthStore();
  const { getCampaignsByCreator } = useCampaignStore();
  const [ongoingCampaigns, setOngoingCampaigns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const loadCampaigns = async () => {
      setIsLoading(true);
      if (user?.id) {
        const campaigns = await getCampaignsByCreator(user.id);
        setOngoingCampaigns(campaigns);
      }
      setIsLoading(false);
    };
    
    loadCampaigns();
  }, [user?.id, getCampaignsByCreator]);
  
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold mb-6">Welcome back, {user?.name || 'Creator'}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard 
            title="Ongoing Campaigns" 
            value="3"
            icon={Film}
            variant="primary"
          />
          <StatsCard 
            title="Completed Campaigns" 
            value="12"
            icon={Film}
            variant="success"
          />
          <StatsCard 
            title="Total Revenue" 
            value="$9,500"
            icon={DollarSign}
            variant="accent"
            change={{ value: 12, isPositive: true }}
          />
          <StatsCard 
            title="Growth Rate" 
            value="23%"
            icon={TrendingUp}
            variant="warning"
            change={{ value: 5, isPositive: true }}
          />
        </div>
      </div>
      
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Performance Overview</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" orientation="left" stroke="#3B82F6" />
              <YAxis yAxisId="right" orientation="right" stroke="#14B8A6" />
              <Tooltip />
              <Bar yAxisId="left" dataKey="campaigns" fill="#3B82F6" name="Campaigns" />
              <Bar yAxisId="right" dataKey="revenue" fill="#14B8A6" name="Revenue ($)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Ongoing Campaigns</h3>
          <div className="space-y-4">
            {isLoading ? (
              <p className="text-center py-8 text-muted-foreground">Loading campaigns...</p>
            ) : ongoingCampaigns.length > 0 ? (
              ongoingCampaigns.map(campaign => (
                <CampaignCard 
                  key={campaign.id} 
                  campaign={campaign}
                  onViewDetails={(id) => console.log('View details', id)}
                />
              ))
            ) : (
              <div className="text-center py-8 bg-muted/30 rounded-lg">
                <p className="text-muted-foreground">No ongoing campaigns</p>
                <a href="/creator/brands" className="btn btn-outline mt-2 text-sm">
                  Browse Campaigns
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
                Learn how to make the most of our platform
              </p>
              <button className="text-sm text-secondary font-medium mt-1">
                Watch Now
              </button>
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">Verification Status</h3>
            <div className="card border-l-4 border-warning">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Account Verification</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Your account is pending verification
                  </p>
                </div>
                <span className="px-2 py-1 bg-warning/10 text-warning text-xs rounded-full font-medium">
                  Pending
                </span>
              </div>
              <p className="text-sm mt-4">
                We're reviewing your details. This usually takes 24-72 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorDashboard;
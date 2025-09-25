import { useEffect, useState } from 'react';
import { useAuthStore } from '../../stores/auth';
import StatsCard from '../../components/common/StatsCard';
import { Users, Store, Film, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data for chart
const chartData = [
  { day: 'Mon', creators: 5, brands: 2 },
  { day: 'Tue', creators: 8, brands: 3 },
  { day: 'Wed', creators: 12, brands: 4 },
  { day: 'Thu', creators: 7, brands: 2 },
  { day: 'Fri', creators: 10, brands: 5 },
  { day: 'Sat', creators: 4, brands: 1 },
  { day: 'Sun', creators: 3, brands: 1 },
];

// Mock data for creators waiting for verification
const pendingCreators = [
  { id: 'c1', name: 'Sarah Johnson', category: 'Beauty', date: '2025-04-22' },
  { id: 'c2', name: 'Mike Chen', category: 'Technology', date: '2025-04-22' },
  { id: 'c3', name: 'Emma Davis', category: 'Fashion', date: '2025-04-21' },
  { id: 'c4', name: 'James Wilson', category: 'Fitness', date: '2025-04-21' },
];

// Mock data for brands waiting for verification
const pendingBrands = [
  { id: 'b1', name: 'Tech Innovations Inc.', gst: 'GST123456789', date: '2025-04-22' },
  { id: 'b2', name: 'Beauty Essentials', gst: 'GST987654321', date: '2025-04-22' },
  { id: 'b3', name: 'Fitness First', gst: 'GST456789123', date: '2025-04-21' },
];

// Mock data for campaign posts pending verification
const pendingCampaigns = [
  { id: 'camp1', name: 'Summer Collection Launch', brand: 'Fashion Forward', date: '2025-04-22' },
  { id: 'camp2', name: 'New Smartphone Promotion', brand: 'Tech Innovations Inc.', date: '2025-04-22' },
  { id: 'camp3', name: 'Wellness Program', brand: 'Fitness First', date: '2025-04-21' },
];

const AdminDashboard = () => {
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard 
            title="Total Creators" 
            value="156"
            icon={Users}
            variant="primary"
            change={{ value: 12, isPositive: true }}
          />
          <StatsCard 
            title="Total Brands" 
            value="48"
            icon={Store}
            variant="secondary"
            change={{ value: 8, isPositive: true }}
          />
          <StatsCard 
            title="Active Campaigns" 
            value="27"
            icon={Film}
            variant="accent"
            change={{ value: 15, isPositive: true }}
          />
          <StatsCard 
            title="Pending Verifications" 
            value="14"
            icon={AlertCircle}
            variant="warning"
          />
        </div>
      </div>
      
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">New Registrations (Last 7 days)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="creators"
                name="Creators"
                stroke="#3B82F6"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="brands"
                name="Brands"
                stroke="#14B8A6"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-4">Creators Pending Verification</h3>
          <div className="bg-white rounded-lg border overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Name</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Category</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {pendingCreators.map(creator => (
                  <tr key={creator.id} className="hover:bg-muted/20">
                    <td className="px-4 py-3">{creator.name}</td>
                    <td className="px-4 py-3">{creator.category}</td>
                    <td className="px-4 py-3">{new Date(creator.date).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-right">
                      <button className="text-xs text-primary font-medium hover:underline">
                        Verify
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-4">Brands Pending Verification</h3>
          <div className="bg-white rounded-lg border overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Name</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">GST</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {pendingBrands.map(brand => (
                  <tr key={brand.id} className="hover:bg-muted/20">
                    <td className="px-4 py-3">{brand.name}</td>
                    <td className="px-4 py-3">{brand.gst}</td>
                    <td className="px-4 py-3">{new Date(brand.date).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-right">
                      <button className="text-xs text-primary font-medium hover:underline">
                        Verify
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-4">Campaign Posts Pending Verification</h3>
        <div className="bg-white rounded-lg border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Campaign Name</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Brand</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date</th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {pendingCampaigns.map(campaign => (
                <tr key={campaign.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3">{campaign.name}</td>
                  <td className="px-4 py-3">{campaign.brand}</td>
                  <td className="px-4 py-3">{new Date(campaign.date).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button className="text-xs text-primary font-medium hover:underline">
                      Review
                    </button>
                    <button className="text-xs text-success font-medium hover:underline">
                      Approve
                    </button>
                    <button className="text-xs text-destructive font-medium hover:underline">
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
import { useEffect, useState } from 'react';
import { useAdminStore } from '../../../stores/admin';
import StatsCard from '../../../components/common/StatsCard';
import { Users, FileText, Headphones, CheckCircle2, Clock, AlertTriangle, List } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Mock data for charts
const campaignStatusData = [
  { name: 'Ongoing', value: 12, color: '#3B82F6' },
  { name: 'Completed', value: 28, color: '#10B981' },
  { name: 'Pending', value: 5, color: '#F59E0B' },
  { name: 'Issues', value: 3, color: '#EF4444' }
];

const weeklyActivityData = [
  { day: 'Mon', campaigns: 8, tickets: 2 },
  { day: 'Tue', campaigns: 12, tickets: 4 },
  { day: 'Wed', campaigns: 6, tickets: 1 },
  { day: 'Thu', campaigns: 15, tickets: 3 },
  { day: 'Fri', campaigns: 10, tickets: 5 },
  { day: 'Sat', campaigns: 4, tickets: 1 },
  { day: 'Sun', campaigns: 2, tickets: 0 }
];

const CampaignManagerDashboard = () => {
  const { currentAdmin, getCreators, getSupportTickets } = useAdminStore();
  const [creators, setCreators] = useState([]);
  const [supportTickets, setSupportTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [creatorsData, ticketsData] = await Promise.all([
          getCreators(),
          getSupportTickets()
        ]);
        setCreators(creatorsData);
        setSupportTickets(ticketsData);
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadData();
  }, [getCreators, getSupportTickets]);
  
  const pendingCreators = creators.filter(c => c.status === 'requested').length;
  const openTickets = supportTickets.filter(t => t.status === 'open').length;
  
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold mb-2">Campaign Manager Dashboard</h2>
        <p className="text-muted-foreground">
          Welcome back, {currentAdmin?.name}. Here's your campaign overview.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard 
          title="Active Campaigns" 
          value="12"
          icon={FileText}
          variant="primary"
          change={{ value: 8, isPositive: true }}
        />
        <StatsCard 
          title="Pending Creator Verifications" 
          value={pendingCreators.toString()}
          icon={Users}
          variant="warning"
        />
        <StatsCard 
          title="Open Support Tickets" 
          value={openTickets.toString()}
          icon={Headphones}
          variant="accent"
        />
        <StatsCard 
          title="Completed This Month" 
          value="28"
          icon={CheckCircle2}
          variant="success"
          change={{ value: 12, isPositive: true }}
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Campaign Status Overview</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={campaignStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {campaignStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {campaignStatusData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Weekly Activity</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyActivityData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="campaigns" name="Campaigns" fill="#3B82F6" />
                <Bar dataKey="tickets" name="Support Tickets" fill="#F59E0B" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Recent Support Tickets</h3>
          <div className="space-y-3">
            {supportTickets.slice(0, 5).map(ticket => (
              <div key={ticket.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <p className="font-medium text-sm">{ticket.subject}</p>
                  <p className="text-xs text-muted-foreground">
                    {ticket.raisedByName} • {ticket.campaignName}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    ticket.priority === 'high' ? 'bg-red-100 text-red-800' :
                    ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {ticket.priority}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    ticket.status === 'open' ? 'bg-red-100 text-red-800' :
                    ticket.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {ticket.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <a 
              href="/admin/campaign-manager/signup-creators" 
              className="card hover:shadow-md flex items-center justify-between p-4 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-warning/10 flex items-center justify-center">
                  <Clock size={20} className="text-warning" />
                </div>
                <div>
                  <span className="font-medium">Pending Creator Verifications</span>
                  <p className="text-sm text-muted-foreground">{pendingCreators} creators waiting</p>
                </div>
              </div>
            </a>
            
            <a 
              href="/admin/campaign-manager/brand-verification" 
              className="card hover:shadow-md flex items-center justify-between p-4 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <FileText size={20} className="text-primary" />
                </div>
                <div>
                  <span className="font-medium">Brand Post Verification</span>
                  <p className="text-sm text-muted-foreground">Review pending campaigns</p>
                </div>
              </div>
            </a>
            
            <a 
              href="/admin/campaign-manager/creator-lists" 
              className="card hover:shadow-md flex items-center justify-between p-4 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <List size={20} className="text-primary" />
                </div>
                <div>
                  <span className="font-medium">Manage Creator Lists</span>
                  <p className="text-sm text-muted-foreground">Organize creators into lists</p>
                </div>
              </div>
            </a>
            
            <a 
              href="/admin/campaign-manager/my-campaigns" 
              className="card hover:shadow-md flex items-center justify-between p-4 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle2 size={20} className="text-success" />
                </div>
                <div>
                  <span className="font-medium">My Campaigns</span>
                  <p className="text-sm text-muted-foreground">Manage ongoing campaigns</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignManagerDashboard;
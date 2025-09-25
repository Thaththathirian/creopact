import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Shield, 
  Home, 
  Users, 
  Building2, 
  Briefcase, 
  BarChart3, 
  Settings, 
  LogOut,
  Menu,
  X,
  UserCheck,
  FileText,
  Headphones,
  Search,
  DollarSign,
  Target,
  List
} from 'lucide-react';
import { useAdminStore } from '../stores/admin';
import { clsx } from 'clsx';

interface AdminLayoutProps {
  adminRole: 'campaign_manager' | 'business_development' | 'sourcing_team' | 'super_admin';
}

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
  roles: string[];
}

const AdminLayout = ({ adminRole }: AdminLayoutProps) => {
  const { currentAdmin, logoutAdmin } = useAdminStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  
  useEffect(() => {
    // Set navigation items based on admin role
    const allNavItems: NavItem[] = [
      // Campaign Manager
      { name: 'Dashboard', path: '/admin/campaign-manager/dashboard', icon: <Home size={20} />, roles: ['campaign_manager'] },
      { name: 'Creator Search', path: '/admin/campaign-manager/creators', icon: <Users size={20} />, roles: ['campaign_manager'] },
      { name: 'Creator Lists', path: '/admin/campaign-manager/creator-lists', icon: <List size={20} />, roles: ['campaign_manager'] },
      { name: 'Signup Creators', path: '/admin/campaign-manager/signup-creators', icon: <UserCheck size={20} />, roles: ['campaign_manager'] },
      { name: 'Campaigns & Tasks', path: '/admin/campaign-manager/campaigns-tasks', icon: <Briefcase size={20} />, roles: ['campaign_manager'] },
      { name: 'My Campaigns', path: '/admin/campaign-manager/my-campaigns', icon: <FileText size={20} />, roles: ['campaign_manager'] },
      { name: 'Campaign Reports', path: '/admin/campaign-manager/reports', icon: <BarChart3 size={20} />, roles: ['campaign_manager'] },
      { name: 'Brand Post Verification', path: '/admin/campaign-manager/brand-verification', icon: <Building2 size={20} />, roles: ['campaign_manager'] },
      
      // Business Development
      { name: 'Dashboard', path: '/admin/business-development/dashboard', icon: <Home size={20} />, roles: ['business_development'] },
      { name: 'Create New Brand', path: '/admin/business-development/create-brand', icon: <Building2 size={20} />, roles: ['business_development'] },
      { name: 'Brand Verification', path: '/admin/business-development/brand-verification', icon: <UserCheck size={20} />, roles: ['business_development'] },
      { name: 'Brands List', path: '/admin/business-development/brands', icon: <Building2 size={20} />, roles: ['business_development'] },
      { name: 'Sales & Tasks', path: '/admin/business-development/sales-tasks', icon: <Target size={20} />, roles: ['business_development'] },
      
      // Sourcing Team
      { name: 'Dashboard', path: '/admin/sourcing-team/dashboard', icon: <Home size={20} />, roles: ['sourcing_team'] },
      { name: 'Influencer List', path: '/admin/sourcing-team/influencers', icon: <Users size={20} />, roles: ['sourcing_team'] },
      { name: 'Signup Creators', path: '/admin/sourcing-team/signup-creators', icon: <UserCheck size={20} />, roles: ['sourcing_team'] },
      
      // Super Admin
      { name: 'Home', path: '/admin/super-admin/home', icon: <Home size={20} />, roles: ['super_admin'] },
      { name: 'Creator Search', path: '/admin/super-admin/creator-search', icon: <Users size={20} />, roles: ['super_admin'] },
      { name: 'Brand Search', path: '/admin/super-admin/brand-search', icon: <Building2 size={20} />, roles: ['super_admin'] },
      { name: 'Brand Posts', path: '/admin/super-admin/brand-posts', icon: <FileText size={20} />, roles: ['super_admin'] },
      { name: 'Sales & Reports', path: '/admin/super-admin/sales-reports', icon: <BarChart3 size={20} />, roles: ['super_admin'] },
      { name: 'All Campaigns', path: '/admin/super-admin/campaigns', icon: <Briefcase size={20} />, roles: ['super_admin'] },
      { name: 'Users', path: '/admin/super-admin/users', icon: <Users size={20} />, roles: ['super_admin'] },
      { name: 'Creators List', path: '/admin/super-admin/creators', icon: <Users size={20} />, roles: ['super_admin'] },
      { name: 'Brands List', path: '/admin/super-admin/brands', icon: <Building2 size={20} />, roles: ['super_admin'] },
      { name: 'Creator Sourcing', path: '/admin/super-admin/sourcing', icon: <Target size={20} />, roles: ['super_admin'] },
      { name: 'Transactions', path: '/admin/super-admin/transactions', icon: <DollarSign size={20} />, roles: ['super_admin'] },
      { name: 'Support Tickets', path: '/admin/super-admin/support', icon: <Headphones size={20} />, roles: ['super_admin'] },
    ];
    
    const filteredItems = allNavItems.filter(item => item.roles.includes(adminRole));
    setNavItems(filteredItems);
  }, [adminRole]);
  
  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };
  
  const getRoleDisplayName = (role: string) => {
    const roleNames = {
      campaign_manager: 'Campaign Manager',
      business_development: 'Business Development',
      sourcing_team: 'Sourcing Team',
      super_admin: 'Super Admin'
    };
    return roleNames[role as keyof typeof roleNames] || role;
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-30 bg-white shadow-sm p-4 flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="mr-4 text-gray-500 focus:outline-none"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Link to={`/admin/${adminRole.replace('_', '-')}/dashboard`} className="flex items-center space-x-2 text-primary">
            <Shield size={24} />
            <span className="font-bold text-lg">Creopact Admin</span>
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white font-medium">
            {currentAdmin?.name?.charAt(0) || 'A'}
          </div>
        </div>
      </header>
      
      {/* Mobile Sidebar */}
      <div 
        className={clsx(
          "fixed inset-0 z-20 bg-black bg-opacity-50 transition-opacity md:hidden",
          isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsMobileMenuOpen(false)}
      />
      
      <aside 
        className={clsx(
          "fixed left-0 top-0 z-20 h-full w-64 bg-white shadow-lg transform transition-transform md:hidden",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-4 border-b">
          <div className="flex items-center space-x-2 text-primary">
            <Shield size={24} />
            <span className="font-bold text-lg">Creopact Admin</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">{getRoleDisplayName(adminRole)}</p>
        </div>
        
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={clsx(
                "flex items-center space-x-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                location.pathname === item.path
                  ? "bg-primary text-white"
                  : "text-gray-700 hover:bg-gray-100"
              )}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </nav>
      </aside>
      
      {/* Desktop Layout */}
      <div className="dashboard-layout">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col h-screen sticky top-0 border-r bg-white">
          <div className="p-4 border-b">
            <Link to={`/admin/${adminRole.replace('_', '-')}/dashboard`} className="flex items-center space-x-2 text-primary">
              <Shield size={28} />
              <div>
                <span className="font-bold text-xl block">Creopact Admin</span>
                <span className="text-sm text-muted-foreground">{getRoleDisplayName(adminRole)}</span>
              </div>
            </Link>
          </div>
          
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={clsx(
                  "flex items-center space-x-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                  location.pathname === item.path
                    ? "bg-primary text-white"
                    : "text-gray-700 hover:bg-gray-100"
                )}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>
          
          <div className="p-4 border-t">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </aside>
        
        {/* Main Content */}
        <main className="flex flex-col min-h-screen">
          {/* Desktop Header */}
          <header className="hidden md:flex sticky top-0 z-10 bg-white shadow-sm p-4 justify-between items-center">
            <h1 className="text-xl font-semibold text-gray-800">
              {navItems.find(item => item.path === location.pathname)?.name || 'Dashboard'}
            </h1>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white font-medium">
                  {currentAdmin?.name?.charAt(0) || 'A'}
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-700">{currentAdmin?.name || 'Admin'}</p>
                  <p className="text-gray-500">{getRoleDisplayName(adminRole)}</p>
                </div>
              </div>
            </div>
          </header>
          
          <div className="flex-1 p-6">
            <Outlet />
          </div>
          
          <footer className="bg-white p-4 border-t text-center text-sm text-gray-500">
            <p>© 2025 Creopact Admin Panel. All rights reserved.</p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
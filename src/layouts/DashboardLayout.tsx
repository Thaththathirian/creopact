import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Instagram, 
  Home, 
  Store, 
  Film, 
  User, 
  Wallet, 
  Settings, 
  Search, 
  PlusSquare, 
  Receipt, 
  Menu, 
  X,
  Bell,
  LogOut
} from 'lucide-react';
import { useAuthStore } from '../stores/auth';
import { clsx } from 'clsx';

interface DashboardLayoutProps {
  userType: 'creator' | 'brand' | 'admin';
}

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
}

const DashboardLayout = ({ userType }: DashboardLayoutProps) => {
  const { user, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  
  useEffect(() => {
    // Set navigation items based on user type
    if (userType === 'creator') {
      setNavItems([
        { name: 'Home', path: '/creator/dashboard', icon: <Home size={20} /> },
        { name: 'Brands', path: '/creator/brands', icon: <Store size={20} /> },
        { name: 'My Campaigns', path: '/creator/campaigns', icon: <Film size={20} /> },
        { name: 'Profile', path: '/creator/profile', icon: <User size={20} /> },
        { name: 'Wallet', path: '/creator/wallet', icon: <Wallet size={20} /> },
        { name: 'Settings', path: '/creator/settings', icon: <Settings size={20} /> },
      ]);
    } else if (userType === 'brand') {
      setNavItems([
        { name: 'Home', path: '/brand/dashboard', icon: <Home size={20} /> },
        { name: 'Search', path: '/brand/search', icon: <Search size={20} /> },
        { name: 'Post', path: '/brand/post', icon: <PlusSquare size={20} /> },
        { name: 'My Campaigns', path: '/brand/campaigns', icon: <Film size={20} /> },
        { name: 'Profile', path: '/brand/profile', icon: <User size={20} /> },
        { name: 'Transactions', path: '/brand/transactions', icon: <Receipt size={20} /> },
        { name: 'Settings', path: '/brand/settings', icon: <Settings size={20} /> },
      ]);
    } else if (userType === 'admin') {
      // Admin navigation
      setNavItems([
        { name: 'Dashboard', path: '/admin/dashboard', icon: <Home size={20} /> },
        // Other admin navigation items will be added here
      ]);
    }
  }, [userType]);
  
  const handleLogout = () => {
    logout();
    navigate('/login');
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
          <Link to={`/${userType}/dashboard`} className="flex items-center space-x-2 text-primary">
            <Instagram size={24} />
            <span className="font-bold text-lg">Creopact</span>
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <button className="text-gray-500 relative">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              3
            </span>
          </button>
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white font-medium">
            {user?.name?.charAt(0) || 'U'}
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
            <Instagram size={24} />
            <span className="font-bold text-lg">Creopact</span>
          </div>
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
            <Link to={`/${userType}/dashboard`} className="flex items-center space-x-2 text-primary">
              <Instagram size={28} />
              <span className="font-bold text-xl">Creopact</span>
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
              <button className="text-gray-500 relative">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  3
                </span>
              </button>
              
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white font-medium">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-700">{user?.name || 'User'}</p>
                  <p className="text-gray-500">{user?.type}</p>
                </div>
              </div>
            </div>
          </header>
          
          <div className="flex-1 p-6">
            <Outlet />
          </div>
          
          <footer className="bg-white p-4 border-t text-center text-sm text-gray-500">
            <p>© 2025 Creopact. All rights reserved.</p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
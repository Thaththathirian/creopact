import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/auth';
import { useAuth } from './hooks/useAuth';
import AuthWrapper from './components/common/AuthWrapper';
import { Loader } from 'lucide-react';

// Layout Components
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';

// Auth Pages
const Login = lazy(() => import('./pages/auth/Login'));
const CreatorSignup = lazy(() => import('./pages/auth/creator/Signup'));
const BrandSignup = lazy(() => import('./pages/auth/brand/Signup'));

// Creator Pages
const CreatorDashboard = lazy(() => import('./pages/creator/Dashboard'));
const CreatorBrands = lazy(() => import('./pages/creator/Brands'));
const CreatorCampaigns = lazy(() => import('./pages/creator/Campaigns'));
const CampaignDetails = lazy(() => import('./pages/creator/CampaignDetails'));
const CampaignTimeline = lazy(() => import('./pages/creator/CampaignTimeline'));
const CreatorProfile = lazy(() => import('./pages/creator/Profile'));
const CreatorWallet = lazy(() => import('./pages/creator/Wallet'));
const CreatorSettings = lazy(() => import('./pages/creator/Settings'));

// Brand Pages
const BrandDashboard = lazy(() => import('./pages/brand/Dashboard'));
const BrandSearch = lazy(() => import('./pages/brand/Search'));
const BrandPost = lazy(() => import('./pages/brand/Post'));
const BrandCampaigns = lazy(() => import('./pages/brand/Campaigns'));
const BrandProfile = lazy(() => import('./pages/brand/Profile'));
const BrandTransactions = lazy(() => import('./pages/brand/Transactions'));
const BrandSettings = lazy(() => import('./pages/brand/Settings'));

// Admin Pages
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminLogin = lazy(() => import('./pages/admin/Login'));

// Campaign Manager Pages
const CampaignManagerDashboard = lazy(() => import('./pages/admin/campaign-manager/Dashboard'));
const CreatorsList = lazy(() => import('./pages/admin/campaign-manager/CreatorsList'));
const SignupCreators = lazy(() => import('./pages/admin/campaign-manager/SignupCreators'));
const CreatorLists = lazy(() => import('./pages/admin/campaign-manager/CreatorLists'));
const CampaignsTasks = lazy(() => import('./pages/admin/campaign-manager/CampaignsTasks'));
const MyCampaigns = lazy(() => import('./pages/admin/campaign-manager/MyCampaigns'));
const CampaignReports = lazy(() => import('./pages/admin/campaign-manager/CampaignReports'));
const BrandPostVerification = lazy(() => import('./pages/admin/campaign-manager/BrandPostVerification'));

// Business Development Pages
const BusinessDevelopmentDashboard = lazy(() => import('./pages/admin/business-development/Dashboard'));
const CreateBrand = lazy(() => import('./pages/admin/business-development/CreateBrand'));
const BrandVerification = lazy(() => import('./pages/admin/business-development/BrandVerification'));
const BrandsList = lazy(() => import('./pages/admin/business-development/BrandsList'));
const SalesTasks = lazy(() => import('./pages/admin/business-development/SalesTasks'));

// Sourcing Team Pages
const SourcingTeamDashboard = lazy(() => import('./pages/admin/sourcing-team/Dashboard'));
const InfluencerList = lazy(() => import('./pages/admin/sourcing-team/InfluencerList'));
const SourcingSignupCreators = lazy(() => import('./pages/admin/sourcing-team/SignupCreators'));

// Super Admin Pages
const SuperAdminHome = lazy(() => import('./pages/admin/super-admin/Home'));
const UserManagement = lazy(() => import('./pages/admin/super-admin/UserManagement'));
const BrandManagement = lazy(() => import('./pages/admin/super-admin/BrandManagement'));
const CreatorSearch = lazy(() => import('./pages/admin/super-admin/CreatorSearch'));
const AdminBrandSearch = lazy(() => import('./pages/admin/super-admin/BrandSearch'));
const BrandPosts = lazy(() => import('./pages/admin/super-admin/BrandPosts'));
const SalesReports = lazy(() => import('./pages/admin/super-admin/SalesReports'));
const CampaignManagement = lazy(() => import('./pages/admin/super-admin/CampaignManagement'));
const FinancialOperations = lazy(() => import('./pages/admin/super-admin/FinancialOperations'));
const SupportSystem = lazy(() => import('./pages/admin/super-admin/SupportSystem'));
const TeamManagement = lazy(() => import('./pages/admin/super-admin/TeamManagement'));
const CreatorSourcing = lazy(() => import('./pages/admin/super-admin/CreatorSourcing'));
const CreatorVerification = lazy(() => import('./pages/admin/super-admin/CreatorVerification'));

// Loading Component
const LoadingFallback = () => (
  <div className="flex h-screen w-full items-center justify-center">
    <Loader className="h-8 w-8 animate-spin text-primary" />
  </div>
);

// Default Redirect Component
const DefaultRedirect = () => {
  const { user, isAuthenticated } = useAuth();
  
  if (isAuthenticated && user) {
    return <Navigate to={`/${user.type}/dashboard`} replace />;
  }
  
  return <Navigate to="/login" replace />;
};

// Protected Route Component
const ProtectedRoute = ({ children, userType }: { children: React.ReactNode; userType?: string }) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  
  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  
  // Only redirect if we're sure user is not authenticated (not loading)
  if (!isAuthenticated && !isLoading) {
    return <Navigate to="/login" replace />;
  }
  
  if (userType && user?.type !== userType) {
    return <Navigate to={`/${user?.type?.toLowerCase() || ''}/dashboard`} replace />;
  }
  
  return <>{children}</>;
};

function App() {
  const { checkAuth } = useAuthStore();
  
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);
  
  return (
    <AuthWrapper>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
        {/* Public Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/creator/signup" element={<CreatorSignup />} />
          <Route path="/brand/signup" element={<BrandSignup />} />
          <Route path="/admin/login" element={<AdminLogin />} />
        </Route>
        
        {/* Creator Routes */}
        <Route path="/creator" element={
          <ProtectedRoute userType="creator">
            <DashboardLayout userType="creator" />
          </ProtectedRoute>
        }>
          <Route path="dashboard" element={<CreatorDashboard />} />
          <Route path="brands" element={<CreatorBrands />} />
          <Route path="campaigns" element={<CreatorCampaigns />} />
          <Route path="campaigns/details/:campaignId" element={<CampaignDetails />} />
          <Route path="campaigns/timeline/:campaignId" element={<CampaignTimeline />} />
          <Route path="profile" element={<CreatorProfile />} />
          <Route path="wallet" element={<CreatorWallet />} />
          <Route path="settings" element={<CreatorSettings />} />
        </Route>
        
        {/* Brand Routes */}
        <Route path="/brand" element={
          <ProtectedRoute userType="brand">
            <DashboardLayout userType="brand" />
          </ProtectedRoute>
        }>
          <Route path="dashboard" element={<BrandDashboard />} />
          <Route path="search" element={<BrandSearch />} />
          <Route path="post" element={<BrandPost />} />
          <Route path="campaigns" element={<BrandCampaigns />} />
          <Route path="profile" element={<BrandProfile />} />
          <Route path="transactions" element={<BrandTransactions />} />
          <Route path="settings" element={<BrandSettings />} />
        </Route>
        
        {/* Admin Routes */}
        <Route path="/admin" element={
          <ProtectedRoute userType="admin">
            <DashboardLayout userType="admin" />
          </ProtectedRoute>
        }>
          <Route path="dashboard" element={<AdminDashboard />} />
        </Route>
        
        {/* Campaign Manager Routes */}
        <Route path="/admin/campaign-manager" element={
          <ProtectedRoute userType="admin">
            <AdminLayout adminRole="campaign_manager" />
          </ProtectedRoute>
        }>
          <Route path="dashboard" element={<CampaignManagerDashboard />} />
          <Route path="creators" element={<CreatorsList />} />
          <Route path="creator-lists" element={<CreatorLists />} />
          <Route path="signup-creators" element={<SignupCreators />} />
          <Route path="campaigns-tasks" element={<CampaignsTasks />} />
          <Route path="my-campaigns" element={<MyCampaigns />} />
          <Route path="reports" element={<CampaignReports />} />
          <Route path="brand-verification" element={<BrandPostVerification />} />
        </Route>
        
        {/* Business Development Routes */}
        <Route path="/admin/business-development" element={
          <ProtectedRoute userType="admin">
            <AdminLayout adminRole="business_development" />
          </ProtectedRoute>
        }>
          <Route path="dashboard" element={<BusinessDevelopmentDashboard />} />
          <Route path="create-brand" element={<CreateBrand />} />
          <Route path="brand-verification" element={<BrandVerification />} />
          <Route path="brands" element={<BrandsList />} />
          <Route path="sales-tasks" element={<SalesTasks />} />
        </Route>
        
        {/* Sourcing Team Routes */}
        <Route path="/admin/sourcing-team" element={
          <ProtectedRoute userType="admin">
            <AdminLayout adminRole="sourcing_team" />
          </ProtectedRoute>
        }>
          <Route path="dashboard" element={<SourcingTeamDashboard />} />
          <Route path="influencers" element={<InfluencerList />} />
          <Route path="signup-creators" element={<SourcingSignupCreators />} />
        </Route>
        
        {/* Super Admin Routes */}
        <Route path="/admin/super-admin" element={
          <ProtectedRoute userType="admin">
            <AdminLayout adminRole="super_admin" />
          </ProtectedRoute>
        }>
          <Route path="home" element={<SuperAdminHome />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="creator-search" element={<CreatorSearch />} />
          <Route path="creator-verification" element={<CreatorVerification />} />
          <Route path="creators" element={<CreatorsList />} />
          <Route path="creator-lists" element={<CreatorLists />} />
          <Route path="brand-search" element={<AdminBrandSearch />} />
          <Route path="brand-posts" element={<BrandPosts />} />
          <Route path="sales-reports" element={<SalesReports />} />
          <Route path="brands" element={<BrandManagement />} />
          <Route path="campaigns" element={<CampaignManagement />} />
          <Route path="transactions" element={<FinancialOperations />} />
          <Route path="support" element={<SupportSystem />} />
          <Route path="team" element={<TeamManagement />} />
          <Route path="sourcing" element={<CreatorSourcing />} />
        </Route>
        
        {/* Default Redirect */}
        <Route path="/" element={<DefaultRedirect />} />
        <Route path="*" element={<DefaultRedirect />} />
        </Routes>
      </Suspense>
    </AuthWrapper>
  );
}

export default App;
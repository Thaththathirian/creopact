import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Eye, 
  Edit, 
  Trash2, 
  Download, 
  Plus,
  RefreshCw,
  Mail,
  Phone,
  Shield,
  Settings,
  Lock,
  Unlock,
  UserPlus,
  AlertTriangle,
  MoreHorizontal,
  FileText,
  Briefcase,
  Building2,
  DollarSign,
  Headphones,
  Target
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { clsx } from 'clsx';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'campaign_manager' | 'business_development' | 'sourcing_team' | 'super_admin';
  department: string;
  permissions: string[];
  status: 'active' | 'inactive';
  lastActive?: string;
  createdAt: string;
  profileImage?: string;
  recentActivity?: {
    action: string;
    timestamp: string;
  }[];
}

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
}

const TeamManagement = () => {
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'team' | 'roles' | 'activity'>('team');
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [showAddUser, setShowAddUser] = useState(false);
  const [showEditUser, setShowEditUser] = useState(false);
  const [showEditRole, setShowEditRole] = useState(false);
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [filters, setFilters] = useState({
    role: 'all',
    department: 'all',
    status: 'all',
    searchTerm: ''
  });
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [activityLogs, setActivityLogs] = useState<any[]>([]);
  const [activityFilters, setActivityFilters] = useState({
    user: 'all',
    action: 'all',
    dateRange: '30'
  });
  
  // Mock data for demonstration
  const mockAdminUsers: AdminUser[] = [
    {
      id: 'admin-1',
      name: 'John Smith',
      email: 'john@creopact.com',
      phone: '+91 98765 43210',
      role: 'campaign_manager',
      department: 'Campaign Management',
      permissions: ['creators_read', 'creators_approve', 'campaigns_manage', 'support_tickets'],
      status: 'active',
      lastActive: '2025-04-22T14:30:00Z',
      createdAt: '2024-01-15T10:30:00Z',
      profileImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      recentActivity: [
        { action: 'Approved creator verification', timestamp: '2025-04-22T14:30:00Z' },
        { action: 'Updated campaign status', timestamp: '2025-04-22T12:15:00Z' },
        { action: 'Responded to support ticket', timestamp: '2025-04-21T16:45:00Z' }
      ]
    },
    {
      id: 'admin-2',
      name: 'Sarah Wilson',
      email: 'sarah@creopact.com',
      phone: '+91 98765 43211',
      role: 'campaign_manager',
      department: 'Campaign Management',
      permissions: ['creators_read', 'campaigns_manage', 'support_tickets'],
      status: 'active',
      lastActive: '2025-04-22T10:15:00Z',
      createdAt: '2024-02-10T09:15:00Z',
      profileImage: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      recentActivity: [
        { action: 'Created new campaign list', timestamp: '2025-04-22T10:15:00Z' },
        { action: 'Assigned campaign to creator', timestamp: '2025-04-21T14:30:00Z' }
      ]
    },
    {
      id: 'admin-3',
      name: 'Mike Johnson',
      email: 'mike@creopact.com',
      phone: '+91 98765 43212',
      role: 'business_development',
      department: 'Business Development',
      permissions: ['brands_manage', 'brands_approve', 'sales_manage'],
      status: 'active',
      lastActive: '2025-04-21T16:45:00Z',
      createdAt: '2024-03-05T11:45:00Z',
      profileImage: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      recentActivity: [
        { action: 'Approved brand verification', timestamp: '2025-04-21T16:45:00Z' },
        { action: 'Created sales task', timestamp: '2025-04-21T11:30:00Z' }
      ]
    },
    {
      id: 'admin-4',
      name: 'Lisa Brown',
      email: 'lisa@creopact.com',
      phone: '+91 98765 43213',
      role: 'business_development',
      department: 'Business Development',
      permissions: ['brands_read', 'sales_manage'],
      status: 'inactive',
      lastActive: '2025-04-10T09:30:00Z',
      createdAt: '2024-02-20T13:20:00Z',
      profileImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      recentActivity: [
        { action: 'Updated brand profile', timestamp: '2025-04-10T09:30:00Z' }
      ]
    },
    {
      id: 'admin-5',
      name: 'David Chen',
      email: 'david@creopact.com',
      phone: '+91 98765 43214',
      role: 'sourcing_team',
      department: 'Sourcing',
      permissions: ['creators_manage', 'creators_approve', 'sourcing'],
      status: 'active',
      lastActive: '2025-04-22T11:30:00Z',
      createdAt: '2024-01-25T10:15:00Z',
      profileImage: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      recentActivity: [
        { action: 'Added new creator target', timestamp: '2025-04-22T11:30:00Z' },
        { action: 'Updated sourcing metrics', timestamp: '2025-04-21T15:45:00Z' }
      ]
    },
    {
      id: 'admin-6',
      name: 'Emily Rodriguez',
      email: 'emily@creopact.com',
      phone: '+91 98765 43215',
      role: 'sourcing_team',
      department: 'Sourcing',
      permissions: ['creators_read', 'sourcing'],
      status: 'active',
      lastActive: '2025-04-22T09:45:00Z',
      createdAt: '2024-03-15T14:30:00Z',
      profileImage: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      recentActivity: [
        { action: 'Contacted potential creator', timestamp: '2025-04-22T09:45:00Z' }
      ]
    },
    {
      id: 'admin-7',
      name: 'Alex Kumar',
      email: 'alex@creopact.com',
      phone: '+91 98765 43216',
      role: 'super_admin',
      department: 'Management',
      permissions: ['all'],
      status: 'active',
      lastActive: '2025-04-22T15:30:00Z',
      createdAt: '2023-12-01T09:00:00Z',
      profileImage: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      recentActivity: [
        { action: 'Added new admin user', timestamp: '2025-04-22T15:30:00Z' },
        { action: 'Updated system settings', timestamp: '2025-04-21T11:15:00Z' },
        { action: 'Approved financial transaction', timestamp: '2025-04-20T14:30:00Z' }
      ]
    }
  ];
  
  const mockRoles: Role[] = [
    {
      id: 'role-1',
      name: 'Campaign Manager',
      description: 'Manages creator campaigns and approvals',
      permissions: ['creators_read', 'creators_approve', 'campaigns_manage', 'support_tickets'],
      userCount: 2
    },
    {
      id: 'role-2',
      name: 'Business Development Executive',
      description: 'Handles brand onboarding and sales',
      permissions: ['brands_manage', 'brands_approve', 'sales_manage'],
      userCount: 2
    },
    {
      id: 'role-3',
      name: 'Sourcing Team Member',
      description: 'Responsible for creator sourcing and onboarding',
      permissions: ['creators_manage', 'creators_approve', 'sourcing'],
      userCount: 2
    },
    {
      id: 'role-4',
      name: 'Super Admin',
      description: 'Full access to all platform features',
      permissions: ['all'],
      userCount: 1
    }
  ];
  
  const mockPermissions: Permission[] = [
    // Creators permissions
    { id: 'perm-1', name: 'creators_read', description: 'View creators', category: 'Creators' },
    { id: 'perm-2', name: 'creators_create', description: 'Create/edit creators', category: 'Creators' },
    { id: 'perm-3', name: 'creators_approve', description: 'Approve/reject creators', category: 'Creators' },
    { id: 'perm-4', name: 'creators_delete', description: 'Delete creators', category: 'Creators' },
    
    // Brands permissions
    { id: 'perm-5', name: 'brands_read', description: 'View brands', category: 'Brands' },
    { id: 'perm-6', name: 'brands_create', description: 'Create/edit brands', category: 'Brands' },
    { id: 'perm-7', name: 'brands_approve', description: 'Approve/reject brands', category: 'Brands' },
    { id: 'perm-8', name: 'brands_delete', description: 'Delete brands', category: 'Brands' },
    
    // Campaigns permissions
    { id: 'perm-9', name: 'campaigns_read', description: 'View campaigns', category: 'Campaigns' },
    { id: 'perm-10', name: 'campaigns_create', description: 'Create/edit campaigns', category: 'Campaigns' },
    { id: 'perm-11', name: 'campaigns_approve', description: 'Approve/reject campaigns', category: 'Campaigns' },
    { id: 'perm-12', name: 'campaigns_manage', description: 'Manage campaign progress', category: 'Campaigns' },
    
    // Finance permissions
    { id: 'perm-13', name: 'finance_view', description: 'View financial data', category: 'Finance' },
    { id: 'perm-14', name: 'finance_process', description: 'Process payments', category: 'Finance' },
    
    // Support permissions
    { id: 'perm-15', name: 'support_tickets', description: 'Manage support tickets', category: 'Support' },
    
    // Admin permissions
    { id: 'perm-16', name: 'admin_team', description: 'Manage team members', category: 'Admin' },
    { id: 'perm-17', name: 'admin_roles', description: 'Manage roles and permissions', category: 'Admin' },
    { id: 'perm-18', name: 'admin_settings', description: 'Manage system settings', category: 'Admin' },
    
    // Sourcing permissions
    { id: 'perm-19', name: 'sourcing', description: 'Manage creator sourcing', category: 'Sourcing' },
    
    // Special permissions
    { id: 'perm-20', name: 'all', description: 'Full access to all features', category: 'Special' }
  ];
  
  // Mock activity logs
  const mockActivityLogs = [
    {
      id: 'log-1',
      userId: 'admin-1',
      userName: 'John Smith',
      action: 'creator_approval',
      actionDescription: 'Approved creator verification',
      targetId: 'creator-123',
      targetName: 'Sarah Johnson',
      timestamp: '2025-04-22T14:30:00Z',
      ipAddress: '192.168.1.1'
    },
    {
      id: 'log-2',
      userId: 'admin-1',
      userName: 'John Smith',
      action: 'campaign_update',
      actionDescription: 'Updated campaign status',
      targetId: 'campaign-456',
      targetName: 'Summer Collection Launch',
      timestamp: '2025-04-22T12:15:00Z',
      ipAddress: '192.168.1.1'
    },
    {
      id: 'log-3',
      userId: 'admin-2',
      userName: 'Sarah Wilson',
      action: 'campaign_list',
      actionDescription: 'Created new campaign list',
      targetId: 'list-789',
      targetName: 'Beauty Influencers Q2',
      timestamp: '2025-04-22T10:15:00Z',
      ipAddress: '192.168.1.2'
    },
    {
      id: 'log-4',
      userId: 'admin-3',
      userName: 'Mike Johnson',
      action: 'brand_approval',
      actionDescription: 'Approved brand verification',
      targetId: 'brand-234',
      targetName: 'Fashion Forward',
      timestamp: '2025-04-21T16:45:00Z',
      ipAddress: '192.168.1.3'
    },
    {
      id: 'log-5',
      userId: 'admin-5',
      userName: 'David Chen',
      action: 'creator_sourcing',
      actionDescription: 'Added new creator target',
      targetId: 'target-567',
      targetName: 'Jessica Kim',
      timestamp: '2025-04-22T11:30:00Z',
      ipAddress: '192.168.1.5'
    },
    {
      id: 'log-6',
      userId: 'admin-7',
      userName: 'Alex Kumar',
      action: 'admin_user',
      actionDescription: 'Added new admin user',
      targetId: 'admin-8',
      targetName: 'Priya Sharma',
      timestamp: '2025-04-22T15:30:00Z',
      ipAddress: '192.168.1.7'
    },
    {
      id: 'log-7',
      userId: 'admin-7',
      userName: 'Alex Kumar',
      action: 'system_settings',
      actionDescription: 'Updated system settings',
      targetId: 'settings',
      targetName: 'Payment Gateway Configuration',
      timestamp: '2025-04-21T11:15:00Z',
      ipAddress: '192.168.1.7'
    }
  ];
  
  useEffect(() => {
    // Simulate API call
    const loadData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setAdminUsers(mockAdminUsers);
      setRoles(mockRoles);
      setPermissions(mockPermissions);
      setActivityLogs(mockActivityLogs);
      setIsLoading(false);
    };
    
    loadData();
  }, []);
  
  useEffect(() => {
    let filtered = adminUsers.filter(user => {
      // Search term filter
      if (filters.searchTerm && !user.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) && 
          !user.email.toLowerCase().includes(filters.searchTerm.toLowerCase())) {
        return false;
      }
      
      // Role filter
      if (filters.role !== 'all' && user.role !== filters.role) return false;
      
      // Department filter
      if (filters.department !== 'all' && user.department !== filters.department) return false;
      
      // Status filter
      if (filters.status !== 'all' && user.status !== filters.status) return false;
      
      return true;
    });
    
    setFilteredUsers(filtered);
  }, [adminUsers, filters]);
  
  const handleViewUser = (user: AdminUser) => {
    setSelectedUser(user);
    setShowUserDetails(true);
  };
  
  const handleEditUser = (user: AdminUser) => {
    setSelectedUser(user);
    setShowEditUser(true);
  };
  
  const handleDeleteUser = async (userId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setAdminUsers(prev => prev.filter(user => user.id !== userId));
    setIsLoading(false);
    toast.success('User deleted successfully');
  };
  
  const handleToggleUserStatus = async (userId: string, newStatus: 'active' | 'inactive') => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedUsers = adminUsers.map(user => 
      user.id === userId 
        ? { ...user, status: newStatus }
        : user
    );
    
    setAdminUsers(updatedUsers);
    
    if (selectedUser && selectedUser.id === userId) {
      setSelectedUser({ ...selectedUser, status: newStatus });
    }
    
    setIsLoading(false);
    toast.success(`User ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully`);
  };
  
  const handleEditRole = (role: Role) => {
    setSelectedRole(role);
    setShowEditRole(true);
  };
  
  const handleUpdateRole = async (updatedPermissions: string[]) => {
    if (!selectedRole) return;
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedRoles = roles.map(role => 
      role.id === selectedRole.id 
        ? { ...role, permissions: updatedPermissions }
        : role
    );
    
    setRoles(updatedRoles);
    setShowEditRole(false);
    setSelectedRole(null);
    setIsLoading(false);
    toast.success('Role permissions updated successfully');
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'campaign_manager':
        return (
          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
            Campaign Manager
          </span>
        );
      case 'business_development':
        return (
          <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full font-medium">
            Business Development
          </span>
        );
      case 'sourcing_team':
        return (
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
            Sourcing Team
          </span>
        );
      case 'super_admin':
        return (
          <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium">
            Super Admin
          </span>
        );
      default:
        return null;
    }
  };
  
  const getStatusBadge = (status: string) => {
    return status === 'active' ? (
      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium flex items-center">
        <CheckCircle2 size={12} className="mr-1" />
        Active
      </span>
    ) : (
      <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full font-medium flex items-center">
        <XCircle size={12} className="mr-1" />
        Inactive
      </span>
    );
  };
  
  const getActionIcon = (action: string) => {
    switch (action) {
      case 'creator_approval':
        return <Users size={16} className="text-blue-500" />;
      case 'brand_approval':
        return <Building2 size={16} className="text-purple-500" />;
      case 'campaign_update':
      case 'campaign_list':
        return <Briefcase size={16} className="text-orange-500" />;
      case 'admin_user':
        return <UserPlus size={16} className="text-red-500" />;
      case 'system_settings':
        return <Settings size={16} className="text-gray-500" />;
      case 'creator_sourcing':
        return <Target size={16} className="text-green-500" />;
      default:
        return <FileText size={16} className="text-gray-500" />;
    }
  };
  
  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'campaign_manager':
        return <Briefcase size={20} className="text-blue-500" />;
      case 'business_development':
        return <Building2 size={20} className="text-purple-500" />;
      case 'sourcing_team':
        return <Target size={20} className="text-green-500" />;
      case 'super_admin':
        return <Shield size={20} className="text-red-500" />;
      default:
        return <Users size={20} className="text-gray-500" />;
    }
  };
  
  const getPermissionsByCategory = () => {
    const categories: Record<string, Permission[]> = {};
    
    permissions.forEach(permission => {
      if (!categories[permission.category]) {
        categories[permission.category] = [];
      }
      categories[permission.category].push(permission);
    });
    
    return categories;
  };
  
  const renderTeamTab = () => (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-500" />
          <span className="font-medium">Filters</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search team members..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filters.searchTerm}
              onChange={(e) => setFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select
              value={filters.role}
              onChange={(e) => setFilters(prev => ({ ...prev, role: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Roles</option>
              <option value="campaign_manager">Campaign Manager</option>
              <option value="business_development">Business Development</option>
              <option value="sourcing_team">Sourcing Team</option>
              <option value="super_admin">Super Admin</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <select
              value={filters.department}
              onChange={(e) => setFilters(prev => ({ ...prev, department: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Departments</option>
              <option value="Campaign Management">Campaign Management</option>
              <option value="Business Development">Business Development</option>
              <option value="Sourcing">Sourcing</option>
              <option value="Management">Management</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Team Members Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Team Members</h3>
          <button
            onClick={() => setShowAddUser(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <UserPlus className="h-4 w-4" />
            Add Team Member
          </button>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Name</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Email</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Role</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Department</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Last Active</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredUsers.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {user.profileImage ? (
                          <img 
                            src={user.profileImage} 
                            alt={user.name} 
                            className="h-8 w-8 rounded-full object-cover"
                          />
                        ) : (
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium">
                            {user.name.charAt(0)}
                          </div>
                        )}
                        <span className="font-medium">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{user.email}</td>
                    <td className="px-4 py-3">
                      {getRoleBadge(user.role)}
                    </td>
                    <td className="px-4 py-3">{user.department}</td>
                    <td className="px-4 py-3">
                      {getStatusBadge(user.status)}
                    </td>
                    <td className="px-4 py-3">
                      {user.lastActive ? formatDate(user.lastActive) : 'Never'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleViewUser(user)}
                          className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                          title="View Details"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => handleEditUser(user)}
                          className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        {user.status === 'active' ? (
                          <button
                            onClick={() => handleToggleUserStatus(user.id, 'inactive')}
                            className="p-1 text-gray-500 hover:text-yellow-600 transition-colors"
                            title="Deactivate"
                          >
                            <Lock size={16} />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleToggleUserStatus(user.id, 'active')}
                            className="p-1 text-gray-500 hover:text-green-600 transition-colors"
                            title="Activate"
                          >
                            <Unlock size={16} />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="p-1 text-gray-500 hover:text-red-600 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {!isLoading && filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No team members found</h3>
            <p className="text-gray-600">
              {filters.searchTerm || filters.role !== 'all' || filters.department !== 'all' || filters.status !== 'all'
                ? 'Try adjusting your filters'
                : 'No team members have been added yet'}
            </p>
          </div>
        )}
      </div>
      
      {/* Pagination */}
      {filteredUsers.length > 0 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {filteredUsers.length} of {adminUsers.length} team members
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
              Previous
            </button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors">
              1
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
  
  const renderRolesTab = () => (
    <div className="space-y-6">
      {/* Roles List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Roles & Permissions</h3>
          <button
            onClick={() => toast.success('Add role functionality would be implemented here')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Role
          </button>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="p-6 space-y-6">
            {roles.map(role => (
              <div key={role.id} className="bg-gray-50 rounded-lg p-6 hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                      {getRoleIcon(role.name.toLowerCase().replace(' ', '_'))}
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{role.name}</h4>
                      <p className="text-sm text-gray-600">{role.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
                      {role.userCount} {role.userCount === 1 ? 'user' : 'users'}
                    </span>
                    <button
                      onClick={() => handleEditRole(role)}
                      className="px-3 py-1 border border-gray-300 text-gray-700 text-sm rounded-md hover:bg-gray-50 transition-colors"
                    >
                      Edit Permissions
                    </button>
                  </div>
                </div>
                
                <div>
                  <h5 className="text-sm font-medium text-gray-700 mb-2">Permissions:</h5>
                  <div className="flex flex-wrap gap-2">
                    {role.permissions.includes('all') ? (
                      <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium">
                        Full Access (All Permissions)
                      </span>
                    ) : (
                      role.permissions.map(permId => {
                        const permission = permissions.find(p => p.name === permId);
                        return permission ? (
                          <span key={permId} className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full font-medium">
                            {permission.description}
                          </span>
                        ) : null;
                      })
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
  
  const renderActivityTab = () => (
    <div className="space-y-6">
      {/* Activity Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-500" />
          <span className="font-medium">Activity Filters</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">User</label>
            <select
              value={activityFilters.user}
              onChange={(e) => setActivityFilters(prev => ({ ...prev, user: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Users</option>
              {adminUsers.map(user => (
                <option key={user.id} value={user.id}>{user.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Action Type</label>
            <select
              value={activityFilters.action}
              onChange={(e) => setActivityFilters(prev => ({ ...prev, action: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Actions</option>
              <option value="creator_approval">Creator Approval</option>
              <option value="brand_approval">Brand Approval</option>
              <option value="campaign_update">Campaign Update</option>
              <option value="admin_user">Admin User Management</option>
              <option value="system_settings">System Settings</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
            <select
              value={activityFilters.dateRange}
              onChange={(e) => setActivityFilters(prev => ({ ...prev, dateRange: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="365">Last year</option>
            </select>
          </div>
        </div>
        
        <div className="flex justify-end mt-4">
          <button
            onClick={() => toast.success('Export activity logs functionality would be implemented here')}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="h-4 w-4" />
            Export Logs
          </button>
        </div>
      </div>
      
      {/* Activity Logs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Activity Logs</h3>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left font-medium text-gray-700">User</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Action</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Target</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Timestamp</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {activityLogs
                  .filter(log => {
                    if (activityFilters.user !== 'all' && log.userId !== activityFilters.user) return false;
                    if (activityFilters.action !== 'all' && log.action !== activityFilters.action) return false;
                    
                    // Date range filter
                    const logDate = new Date(log.timestamp);
                    const now = new Date();
                    const daysAgo = parseInt(activityFilters.dateRange);
                    const cutoffDate = new Date(now.setDate(now.getDate() - daysAgo));
                    
                    if (logDate < cutoffDate) return false;
                    
                    return true;
                  })
                  .map(log => (
                    <tr key={log.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                            {log.userName.charAt(0)}
                          </div>
                          <span>{log.userName}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {getActionIcon(log.action)}
                          <span>{log.actionDescription}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">{log.targetName}</td>
                      <td className="px-4 py-3">{formatDate(log.timestamp)}</td>
                      <td className="px-4 py-3">{log.ipAddress}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
        
        {!isLoading && activityLogs.filter(log => {
          if (activityFilters.user !== 'all' && log.userId !== activityFilters.user) return false;
          if (activityFilters.action !== 'all' && log.action !== activityFilters.action) return false;
          
          // Date range filter
          const logDate = new Date(log.timestamp);
          const now = new Date();
          const daysAgo = parseInt(activityFilters.dateRange);
          const cutoffDate = new Date(now.setDate(now.getDate() - daysAgo));
          
          if (logDate < cutoffDate) return false;
          
          return true;
        }).length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No activity logs found</h3>
            <p className="text-gray-600">
              Try adjusting your filters to see more results
            </p>
          </div>
        )}
      </div>
    </div>
  );
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Team Management</h1>
          <p className="text-gray-600">Manage team members, roles, and permissions</p>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="flex space-x-1 rounded-lg bg-gray-100 p-1">
        <button
          onClick={() => setActiveTab('team')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'team'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <Users size={16} />
          <span>Team Members</span>
        </button>
        <button
          onClick={() => setActiveTab('roles')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'roles'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <Shield size={16} />
          <span>Roles & Permissions</span>
        </button>
        <button
          onClick={() => setActiveTab('activity')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'activity'
              ? 'bg-white shadow text-blue-600'
              : 'hover:bg-white/50'
          }`}
        >
          <FileText size={16} />
          <span>Activity Logs</span>
        </button>
      </div>
      
      {/* Tab Content */}
      {activeTab === 'team' && renderTeamTab()}
      {activeTab === 'roles' && renderRolesTab()}
      {activeTab === 'activity' && renderActivityTab()}
      
      {/* User Details Modal */}
      {showUserDetails && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Team Member Details</h2>
                <button
                  onClick={() => {
                    setShowUserDetails(false);
                    setSelectedUser(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  {selectedUser.profileImage ? (
                    <img 
                      src={selectedUser.profileImage} 
                      alt={selectedUser.name} 
                      className="h-24 w-24 rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                      {selectedUser.name.charAt(0)}
                    </div>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold">{selectedUser.name}</h2>
                    {getStatusBadge(selectedUser.status)}
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    {getRoleBadge(selectedUser.role)}
                    <span className="mx-2">•</span>
                    <span>{selectedUser.department}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Mail size={16} className="text-gray-500" />
                      <span>{selectedUser.email}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Phone size={16} className="text-gray-500" />
                      <span>{selectedUser.phone}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col justify-center items-center md:items-end space-y-2">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-gray-500" />
                    <span className="text-sm">Joined: {formatDate(selectedUser.createdAt)}</span>
                  </div>
                  {selectedUser.lastActive && (
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-gray-500" />
                      <span className="text-sm">Last active: {formatDate(selectedUser.lastActive)}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Permissions</h4>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    {selectedUser.permissions.includes('all') ? (
                      <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                        <div className="flex items-center gap-2">
                          <Shield size={16} className="text-red-600" />
                          <span className="font-medium text-red-800">Full Access (All Permissions)</span>
                        </div>
                        <p className="text-sm text-red-700 mt-1">
                          This user has unrestricted access to all platform features and settings.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {Object.entries(getPermissionsByCategory()).map(([category, categoryPermissions]) => {
                          const userHasPermissionsInCategory = categoryPermissions.some(
                            permission => selectedUser.permissions.includes(permission.name)
                          );
                          
                          if (!userHasPermissionsInCategory) return null;
                          
                          return (
                            <div key={category}>
                              <h5 className="text-sm font-medium text-gray-700 mb-2">{category}</h5>
                              <div className="flex flex-wrap gap-2">
                                {categoryPermissions
                                  .filter(permission => selectedUser.permissions.includes(permission.name))
                                  .map(permission => (
                                    <span key={permission.id} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
                                      {permission.description}
                                    </span>
                                  ))
                                }
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Recent Activity</h4>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    {selectedUser.recentActivity && selectedUser.recentActivity.length > 0 ? (
                      <div className="space-y-3">
                        {selectedUser.recentActivity.map((activity, index) => (
                          <div key={index} className="flex items-start gap-3 p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                              <FileText size={16} />
                            </div>
                            <div>
                              <p className="font-medium">{activity.action}</p>
                              <p className="text-xs text-gray-500">{formatDate(activity.timestamp)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-6">
                        <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">No recent activity</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle size={16} className="text-blue-600" />
                  <span className="font-medium text-blue-800">Admin Actions</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <button
                    onClick={() => {
                      setShowUserDetails(false);
                      handleEditUser(selectedUser);
                    }}
                    className="px-3 py-1 border border-gray-300 text-gray-700 text-sm rounded-md hover:bg-gray-50 transition-colors"
                  >
                    Edit Profile
                  </button>
                  {selectedUser.status === 'active' ? (
                    <button
                      onClick={() => {
                        handleToggleUserStatus(selectedUser.id, 'inactive');
                        setShowUserDetails(false);
                      }}
                      className="px-3 py-1 border border-yellow-300 text-yellow-700 text-sm rounded-md hover:bg-yellow-50 transition-colors"
                    >
                      Deactivate Account
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        handleToggleUserStatus(selectedUser.id, 'active');
                        setShowUserDetails(false);
                      }}
                      className="px-3 py-1 border border-green-300 text-green-700 text-sm rounded-md hover:bg-green-50 transition-colors"
                    >
                      Activate Account
                    </button>
                  )}
                  <button
                    onClick={() => {
                      handleDeleteUser(selectedUser.id);
                      setShowUserDetails(false);
                    }}
                    className="px-3 py-1 border border-red-300 text-red-700 text-sm rounded-md hover:bg-red-50 transition-colors"
                  >
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => {
                  setShowUserDetails(false);
                  setSelectedUser(null);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Add User Modal */}
      {showAddUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Add Team Member</h2>
                <button
                  onClick={() => setShowAddUser(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    placeholder="Enter full name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role *</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Role</option>
                    <option value="campaign_manager">Campaign Manager</option>
                    <option value="business_development">Business Development</option>
                    <option value="sourcing_team">Sourcing Team</option>
                    <option value="super_admin">Super Admin</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Department</option>
                    <option value="Campaign Management">Campaign Management</option>
                    <option value="Business Development">Business Development</option>
                    <option value="Sourcing">Sourcing</option>
                    <option value="Management">Management</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Custom Permissions</label>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <input
                      type="checkbox"
                      id="use-role-permissions"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      defaultChecked
                    />
                    <label htmlFor="use-role-permissions" className="text-sm">
                      Use default permissions for selected role
                    </label>
                  </div>
                  
                  <div className="space-y-4">
                    {Object.entries(getPermissionsByCategory()).map(([category, categoryPermissions]) => (
                      <div key={category} className="border-t pt-3">
                        <h5 className="text-sm font-medium text-gray-700 mb-2">{category}</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {categoryPermissions.map(permission => (
                            <div key={permission.id} className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                id={permission.id}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                disabled
                              />
                              <label htmlFor={permission.id} className="text-sm text-gray-600">
                                {permission.description}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowAddUser(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowAddUser(false);
                  toast.success('Team member added successfully');
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Team Member
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Edit User Modal */}
      {showEditUser && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Edit Team Member</h2>
                <button
                  onClick={() => {
                    setShowEditUser(false);
                    setSelectedUser(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    defaultValue={selectedUser.name}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    defaultValue={selectedUser.email}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    defaultValue={selectedUser.phone}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role *</label>
                  <select
                    defaultValue={selectedUser.role}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="campaign_manager">Campaign Manager</option>
                    <option value="business_development">Business Development</option>
                    <option value="sourcing_team">Sourcing Team</option>
                    <option value="super_admin">Super Admin</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
                  <select
                    defaultValue={selectedUser.department}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Campaign Management">Campaign Management</option>
                    <option value="Business Development">Business Development</option>
                    <option value="Sourcing">Sourcing</option>
                    <option value="Management">Management</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    defaultValue={selectedUser.status}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Custom Permissions</label>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <input
                      type="checkbox"
                      id="edit-use-role-permissions"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      defaultChecked
                    />
                    <label htmlFor="edit-use-role-permissions" className="text-sm">
                      Use default permissions for selected role
                    </label>
                  </div>
                  
                  <div className="space-y-4">
                    {Object.entries(getPermissionsByCategory()).map(([category, categoryPermissions]) => (
                      <div key={category} className="border-t pt-3">
                        <h5 className="text-sm font-medium text-gray-700 mb-2">{category}</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {categoryPermissions.map(permission => (
                            <div key={permission.id} className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                id={`edit-${permission.id}`}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                defaultChecked={selectedUser.permissions.includes(permission.name)}
                                disabled
                              />
                              <label htmlFor={`edit-${permission.id}`} className="text-sm text-gray-600">
                                {permission.description}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowEditUser(false);
                  setSelectedUser(null);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowEditUser(false);
                  setSelectedUser(null);
                  toast.success('Team member updated successfully');
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Edit Role Modal */}
      {showEditRole && selectedRole && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Edit Role Permissions</h2>
                <button
                  onClick={() => {
                    setShowEditRole(false);
                    setSelectedRole(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  {getRoleIcon(selectedRole.name.toLowerCase().replace(' ', '_'))}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedRole.name}</h3>
                  <p className="text-sm text-gray-600">{selectedRole.description}</p>
                </div>
              </div>
              
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center gap-2">
                  <AlertTriangle size={16} className="text-yellow-600" />
                  <span className="font-medium text-yellow-800">Important Note</span>
                </div>
                <p className="text-sm text-yellow-700 mt-1">
                  Changing permissions for this role will affect all {selectedRole.userCount} team members with this role.
                </p>
              </div>
              
              {selectedRole.name === 'Super Admin' ? (
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center gap-2">
                    <Shield size={16} className="text-red-600" />
                    <span className="font-medium text-red-800">Super Admin Role</span>
                  </div>
                  <p className="text-sm text-red-700 mt-1">
                    The Super Admin role always has full access to all platform features and settings. These permissions cannot be modified.
                  </p>
                </div>
              ) : (
                <div>
                  <h4 className="font-medium mb-3">Role Permissions</h4>
                  <div className="space-y-4">
                    {Object.entries(getPermissionsByCategory()).map(([category, categoryPermissions]) => (
                      <div key={category} className="border border-gray-200 rounded-lg overflow-hidden">
                        <div className="bg-gray-50 p-3 border-b border-gray-200">
                          <h5 className="font-medium">{category}</h5>
                        </div>
                        <div className="p-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {categoryPermissions.map(permission => (
                              <div key={permission.id} className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  id={`role-${permission.id}`}
                                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                  defaultChecked={selectedRole.permissions.includes(permission.name)}
                                />
                                <label htmlFor={`role-${permission.id}`} className="text-sm">
                                  {permission.description}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowEditRole(false);
                  setSelectedRole(null);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // In a real app, we would collect the updated permissions here
                  const updatedPermissions = selectedRole.permissions;
                  handleUpdateRole(updatedPermissions);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                disabled={selectedRole.name === 'Super Admin'}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamManagement;
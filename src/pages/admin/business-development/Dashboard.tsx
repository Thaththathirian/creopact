import React from 'react';
import { Users, Building2, CheckCircle, Clock, TrendingUp, DollarSign } from 'lucide-react';
import StatsCard from '../../../components/common/StatsCard';

const BusinessDevelopmentDashboard = () => {
  const stats = [
    {
      title: 'Total Brands',
      value: '156',
      change: '+12%',
      trend: 'up' as const,
      icon: Building2,
      color: 'blue'
    },
    {
      title: 'Pending Verifications',
      value: '23',
      change: '+5%',
      trend: 'up' as const,
      icon: Clock,
      color: 'yellow'
    },
    {
      title: 'Verified Brands',
      value: '133',
      change: '+8%',
      trend: 'up' as const,
      icon: CheckCircle,
      color: 'green'
    },
    {
      title: 'Revenue Generated',
      value: '$45,230',
      change: '+15%',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'purple'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: 'Brand Verified',
      brand: 'TechCorp Solutions',
      time: '2 hours ago',
      status: 'success'
    },
    {
      id: 2,
      action: 'New Brand Application',
      brand: 'Fashion Forward',
      time: '4 hours ago',
      status: 'pending'
    },
    {
      id: 3,
      action: 'Brand Profile Updated',
      brand: 'Green Energy Co.',
      time: '6 hours ago',
      status: 'info'
    },
    {
      id: 4,
      action: 'Verification Rejected',
      brand: 'Quick Solutions',
      time: '1 day ago',
      status: 'error'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Business Development Dashboard</h1>
          <p className="text-gray-600">Manage brand partnerships and business growth</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Create Brand
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`w-2 h-2 rounded-full ${
                  activity.status === 'success' ? 'bg-green-500' :
                  activity.status === 'pending' ? 'bg-yellow-500' :
                  activity.status === 'error' ? 'bg-red-500' : 'bg-blue-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.brand}</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Brand Growth</h3>
            <TrendingUp className="h-5 w-5 text-green-500" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">This Month</span>
              <span className="text-sm font-medium text-gray-900">+12 Brands</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Target: 16 Brands</span>
              <span className="text-sm font-medium text-green-600">75% Complete</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Building2 className="h-6 w-6 text-blue-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Create New Brand</p>
              <p className="text-sm text-gray-600">Add a new brand to the platform</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Verify Brands</p>
              <p className="text-sm text-gray-600">Review pending verifications</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Users className="h-6 w-6 text-purple-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Manage Brands</p>
              <p className="text-sm text-gray-600">View and edit brand profiles</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BusinessDevelopmentDashboard;
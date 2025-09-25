import React from 'react';
import { Users, UserPlus, TrendingUp, Target, Star, MessageSquare } from 'lucide-react';
import StatsCard from '../../../components/common/StatsCard';

const SourcingTeamDashboard = () => {
  const stats = [
    {
      title: 'Total Influencers',
      value: '2,847',
      change: '+18%',
      trend: 'up' as const,
      icon: Users,
      color: 'blue'
    },
    {
      title: 'New Signups',
      value: '156',
      change: '+23%',
      trend: 'up' as const,
      icon: UserPlus,
      color: 'green'
    },
    {
      title: 'Active Creators',
      value: '1,923',
      change: '+12%',
      trend: 'up' as const,
      icon: Star,
      color: 'purple'
    },
    {
      title: 'Engagement Rate',
      value: '4.8%',
      change: '+0.3%',
      trend: 'up' as const,
      icon: TrendingUp,
      color: 'yellow'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: 'New Creator Signup',
      creator: '@fashionista_jane',
      followers: '125K',
      time: '2 hours ago',
      status: 'pending'
    },
    {
      id: 2,
      action: 'Creator Verified',
      creator: '@tech_reviewer_mike',
      followers: '89K',
      time: '4 hours ago',
      status: 'verified'
    },
    {
      id: 3,
      action: 'Profile Updated',
      creator: '@lifestyle_sarah',
      followers: '234K',
      time: '6 hours ago',
      status: 'active'
    },
    {
      id: 4,
      action: 'New Application',
      creator: '@fitness_guru_alex',
      followers: '67K',
      time: '8 hours ago',
      status: 'review'
    }
  ];

  const topPerformers = [
    {
      id: 1,
      name: '@beauty_queen_lisa',
      followers: '456K',
      engagement: '6.2%',
      campaigns: 12,
      revenue: '$15,230'
    },
    {
      id: 2,
      name: '@travel_explorer_john',
      followers: '234K',
      engagement: '5.8%',
      campaigns: 8,
      revenue: '$12,450'
    },
    {
      id: 3,
      name: '@food_lover_maria',
      followers: '189K',
      engagement: '7.1%',
      campaigns: 15,
      revenue: '$18,670'
    },
    {
      id: 4,
      name: '@fitness_coach_david',
      followers: '167K',
      engagement: '5.4%',
      campaigns: 10,
      revenue: '$11,890'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sourcing Team Dashboard</h1>
          <p className="text-gray-600">Manage influencer recruitment and onboarding</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Find Influencers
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
                  activity.status === 'verified' ? 'bg-green-500' :
                  activity.status === 'pending' ? 'bg-yellow-500' :
                  activity.status === 'review' ? 'bg-blue-500' : 'bg-purple-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.creator} • {activity.followers} followers</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performers */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Top Performers</h3>
            <Star className="h-5 w-5 text-yellow-500" />
          </div>
          <div className="space-y-4">
            {topPerformers.map((performer, index) => (
              <div key={performer.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{performer.name}</p>
                    <p className="text-xs text-gray-600">{performer.followers} • {performer.engagement} engagement</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{performer.revenue}</p>
                  <p className="text-xs text-gray-600">{performer.campaigns} campaigns</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <UserPlus className="h-6 w-6 text-blue-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Review Applications</p>
              <p className="text-sm text-gray-600">Check pending creator signups</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Target className="h-6 w-6 text-green-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Find Influencers</p>
              <p className="text-sm text-gray-600">Search for new talent</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <MessageSquare className="h-6 w-6 text-purple-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Outreach Campaign</p>
              <p className="text-sm text-gray-600">Contact potential creators</p>
            </div>
          </button>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recruitment Progress</h3>
          <TrendingUp className="h-5 w-5 text-green-500" />
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Monthly Target</span>
            <span className="text-sm font-medium text-gray-900">200 New Creators</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full" style={{ width: '78%' }}></div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Current: 156 Creators</span>
            <span className="text-sm font-medium text-green-600">78% Complete</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SourcingTeamDashboard;
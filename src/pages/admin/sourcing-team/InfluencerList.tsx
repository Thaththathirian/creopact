import React, { useState } from 'react';
import { Users, Search, Filter, Eye, Star, MessageSquare, Instagram, Twitter, Youtube } from 'lucide-react';

const InfluencerList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedInfluencer, setSelectedInfluencer] = useState<any>(null);

  const influencers = [
    {
      id: 1,
      username: '@fashionista_jane',
      name: 'Jane Smith',
      email: 'jane@example.com',
      followers: 125000,
      engagement: 6.2,
      category: 'Fashion & Beauty',
      status: 'verified',
      joinedAt: '2024-01-15T10:30:00Z',
      campaigns: 8,
      totalEarnings: '$12,450',
      platforms: {
        instagram: 125000,
        tiktok: 89000,
        youtube: 45000
      },
      bio: 'Fashion enthusiast sharing daily outfit inspiration and beauty tips',
      location: 'New York, USA'
    },
    {
      id: 2,
      username: '@tech_reviewer_mike',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      followers: 89000,
      engagement: 5.8,
      category: 'Technology',
      status: 'verified',
      joinedAt: '2024-01-14T15:45:00Z',
      campaigns: 12,
      totalEarnings: '$18,230',
      platforms: {
        instagram: 45000,
        youtube: 89000,
        twitter: 23000
      },
      bio: 'Tech reviewer and gadget enthusiast. Honest reviews and tutorials.',
      location: 'San Francisco, USA'
    },
    {
      id: 3,
      username: '@lifestyle_sarah',
      name: 'Sarah Wilson',
      email: 'sarah@example.com',
      followers: 234000,
      engagement: 7.1,
      category: 'Lifestyle',
      status: 'verified',
      joinedAt: '2024-01-10T09:15:00Z',
      campaigns: 15,
      totalEarnings: '$25,670',
      platforms: {
        instagram: 234000,
        tiktok: 156000,
        youtube: 67000
      },
      bio: 'Lifestyle blogger sharing wellness, travel, and daily inspiration',
      location: 'Los Angeles, USA'
    },
    {
      id: 4,
      username: '@fitness_guru_alex',
      name: 'Alex Rodriguez',
      email: 'alex@example.com',
      followers: 67000,
      engagement: 8.3,
      category: 'Health & Fitness',
      status: 'pending',
      joinedAt: '2024-01-16T14:20:00Z',
      campaigns: 0,
      totalEarnings: '$0',
      platforms: {
        instagram: 67000,
        tiktok: 34000,
        youtube: 12000
      },
      bio: 'Certified personal trainer helping people achieve their fitness goals',
      location: 'Miami, USA'
    }
  ];

  const categories = ['All', 'Fashion & Beauty', 'Technology', 'Lifestyle', 'Health & Fitness', 'Food & Beverage', 'Travel'];
  const statuses = ['All', 'Verified', 'Pending', 'Rejected'];

  const filteredInfluencers = influencers.filter(influencer => {
    const matchesSearch = influencer.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         influencer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         influencer.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' || 
                         influencer.status.toLowerCase() === selectedFilter.toLowerCase() ||
                         influencer.category.toLowerCase() === selectedFilter.toLowerCase();
    
    return matchesSearch && matchesFilter;
  });

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'verified':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return <Instagram className="h-4 w-4" />;
      case 'twitter':
        return <Twitter className="h-4 w-4" />;
      case 'youtube':
        return <Youtube className="h-4 w-4" />;
      default:
        return <Users className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Influencer List</h1>
          <p className="text-gray-600">Manage and discover influencers on the platform</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          Find New Influencers
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search influencers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Influencers</option>
                <optgroup label="Status">
                  {statuses.slice(1).map(status => (
                    <option key={status} value={status.toLowerCase()}>{status}</option>
                  ))}
                </optgroup>
                <optgroup label="Category">
                  {categories.slice(1).map(category => (
                    <option key={category} value={category.toLowerCase()}>{category}</option>
                  ))}
                </optgroup>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Influencers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredInfluencers.map((influencer) => (
          <div key={influencer.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold">
                  {influencer.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{influencer.username}</h3>
                  <p className="text-sm text-gray-600">{influencer.name}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(influencer.status)}`}>
                {influencer.status.charAt(0).toUpperCase() + influencer.status.slice(1)}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Followers</span>
                <span className="font-medium text-gray-900">{formatNumber(influencer.followers)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Engagement</span>
                <span className="font-medium text-gray-900">{influencer.engagement}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Campaigns</span>
                <span className="font-medium text-gray-900">{influencer.campaigns}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Earnings</span>
                <span className="font-medium text-gray-900">{influencer.totalEarnings}</span>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                {influencer.category}
              </span>
              <span className="text-xs text-gray-500">
                Joined {formatDate(influencer.joinedAt)}
              </span>
            </div>

            {/* Platform Icons */}
            <div className="flex items-center space-x-2 mb-4">
              {Object.entries(influencer.platforms).map(([platform, followers]) => (
                <div key={platform} className="flex items-center space-x-1 text-xs text-gray-600">
                  {getPlatformIcon(platform)}
                  <span>{formatNumber(followers as number)}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <button
                onClick={() => setSelectedInfluencer(influencer)}
                className="flex items-center text-sm text-blue-600 hover:text-blue-700"
              >
                <Eye className="h-4 w-4 mr-1" />
                View Profile
              </button>
              <div className="flex items-center space-x-2">
                <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                  <MessageSquare className="h-4 w-4" />
                </button>
                <button className="p-1 text-gray-400 hover:text-yellow-600 transition-colors">
                  <Star className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredInfluencers.length === 0 && (
        <div className="text-center py-12">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No influencers found</h3>
          <p className="text-gray-600">
            {searchTerm ? 'Try adjusting your search terms.' : 'No influencers match the selected filters.'}
          </p>
        </div>
      )}

      {/* Influencer Details Modal */}
      {selectedInfluencer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Influencer Profile</h2>
                <button
                  onClick={() => setSelectedInfluencer(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <Eye className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {selectedInfluencer.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{selectedInfluencer.username}</h3>
                  <p className="text-gray-600">{selectedInfluencer.name}</p>
                  <p className="text-sm text-gray-500">{selectedInfluencer.location}</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-2 ${getStatusColor(selectedInfluencer.status)}`}>
                    {selectedInfluencer.status.charAt(0).toUpperCase() + selectedInfluencer.status.slice(1)}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">Bio</h4>
                <p className="text-gray-600">{selectedInfluencer.bio}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Statistics</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Total Followers</span>
                      <span className="font-medium">{formatNumber(selectedInfluencer.followers)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Engagement Rate</span>
                      <span className="font-medium">{selectedInfluencer.engagement}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Campaigns</span>
                      <span className="font-medium">{selectedInfluencer.campaigns}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Total Earnings</span>
                      <span className="font-medium">{selectedInfluencer.totalEarnings}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Platform Breakdown</h4>
                  <div className="space-y-3">
                    {Object.entries(selectedInfluencer.platforms).map(([platform, followers]) => (
                      <div key={platform} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {getPlatformIcon(platform)}
                          <span className="text-sm capitalize">{platform}</span>
                        </div>
                        <span className="font-medium">{formatNumber(followers as number)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-3">Contact Information</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm text-gray-600">Email: </span>
                      <span className="font-medium">{selectedInfluencer.email}</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Category: </span>
                      <span className="font-medium">{selectedInfluencer.category}</span>
                    </div>
                    <div className="md:col-span-2">
                      <span className="text-sm text-gray-600">Joined: </span>
                      <span className="font-medium">{formatDate(selectedInfluencer.joinedAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedInfluencer(null)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                <MessageSquare className="h-4 w-4 mr-2" />
                Contact
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InfluencerList;
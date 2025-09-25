import React, { useState } from 'react';
import { UserPlus, CheckCircle, XCircle, Clock, Eye, Instagram, Youtube, Twitter } from 'lucide-react';

const SourcingSignupCreators = () => {
  const [selectedTab, setSelectedTab] = useState('pending');
  const [selectedCreator, setSelectedCreator] = useState<any>(null);

  const pendingCreators = [
    {
      id: 1,
      username: '@new_fashion_blogger',
      name: 'Emma Thompson',
      email: 'emma@example.com',
      category: 'Fashion & Beauty',
      followers: 45000,
      engagement: 5.2,
      submittedAt: '2024-01-16T10:30:00Z',
      platforms: {
        instagram: 45000,
        tiktok: 23000
      },
      bio: 'Fashion enthusiast sharing affordable style tips and outfit inspiration',
      location: 'London, UK',
      portfolio: ['post1.jpg', 'post2.jpg', 'post3.jpg'],
      status: 'pending'
    },
    {
      id: 2,
      username: '@cooking_with_chef_mark',
      name: 'Mark Rodriguez',
      email: 'mark@example.com',
      category: 'Food & Beverage',
      followers: 67000,
      engagement: 6.8,
      submittedAt: '2024-01-15T14:20:00Z',
      platforms: {
        instagram: 34000,
        youtube: 67000,
        tiktok: 12000
      },
      bio: 'Professional chef sharing easy recipes and cooking techniques',
      location: 'Austin, USA',
      portfolio: ['recipe1.jpg', 'recipe2.jpg', 'cooking_video.mp4'],
      status: 'pending'
    }
  ];

  const approvedCreators = [
    {
      id: 3,
      username: '@travel_explorer_anna',
      name: 'Anna Wilson',
      email: 'anna@example.com',
      category: 'Travel',
      followers: 89000,
      engagement: 7.1,
      approvedAt: '2024-01-14T09:15:00Z',
      approvedBy: 'Admin User',
      status: 'approved'
    }
  ];

  const rejectedCreators = [
    {
      id: 4,
      username: '@low_quality_content',
      name: 'John Doe',
      email: 'john@example.com',
      category: 'Lifestyle',
      followers: 1200,
      engagement: 2.1,
      rejectedAt: '2024-01-13T16:45:00Z',
      rejectedBy: 'Admin User',
      reason: 'Insufficient follower count and low engagement rate',
      status: 'rejected'
    }
  ];

  const handleApprove = (creatorId: number) => {
    console.log('Approving creator:', creatorId);
    // Handle approval logic
  };

  const handleReject = (creatorId: number, reason: string) => {
    console.log('Rejecting creator:', creatorId, 'Reason:', reason);
    // Handle rejection logic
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

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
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
        return <UserPlus className="h-4 w-4" />;
    }
  };

  const getCreators = () => {
    switch (selectedTab) {
      case 'pending':
        return pendingCreators;
      case 'approved':
        return approvedCreators;
      case 'rejected':
        return rejectedCreators;
      default:
        return [];
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Creator Signups</h1>
          <p className="text-gray-600">Review and approve new creator applications</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { key: 'pending', label: 'Pending', count: pendingCreators.length, icon: Clock },
              { key: 'approved', label: 'Approved', count: approvedCreators.length, icon: CheckCircle },
              { key: 'rejected', label: 'Rejected', count: rejectedCreators.length, icon: XCircle }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setSelectedTab(tab.key)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    selectedTab === tab.key
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    selectedTab === tab.key
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Creator List */}
        <div className="p-6">
          <div className="space-y-4">
            {getCreators().map((creator) => (
              <div key={creator.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold">
                      {creator.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{creator.username}</h3>
                      <p className="text-sm text-gray-600">{creator.name}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-xs text-gray-500">
                          {creator.email}
                        </span>
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                          {creator.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <p className="text-lg font-bold text-gray-900">{formatNumber(creator.followers)}</p>
                      <p className="text-xs text-gray-600">Followers</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-gray-900">{creator.engagement}%</p>
                      <p className="text-xs text-gray-600">Engagement</p>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      {selectedTab === 'pending' && (
                        <>
                          <button
                            onClick={() => setSelectedCreator(creator)}
                            className="px-3 py-1 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center"
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            Review
                          </button>
                          <button
                            onClick={() => handleReject(creator.id, 'Reason needed')}
                            className="px-3 py-1 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center"
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            Reject
                          </button>
                          <button
                            onClick={() => handleApprove(creator.id)}
                            className="px-3 py-1 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </button>
                        </>
                      )}
                      
                      {selectedTab === 'approved' && (
                        <div className="text-right">
                          <p className="text-sm text-green-600 font-medium">Approved</p>
                          <p className="text-xs text-gray-500">
                            {formatDate(creator.approvedAt)} by {creator.approvedBy}
                          </p>
                        </div>
                      )}
                      
                      {selectedTab === 'rejected' && (
                        <div className="text-right">
                          <p className="text-sm text-red-600 font-medium">Rejected</p>
                          <p className="text-xs text-gray-500">
                            {formatDate(creator.rejectedAt)} by {creator.rejectedBy}
                          </p>
                          <p className="text-xs text-gray-600 mt-1 max-w-xs">{creator.reason}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {selectedTab === 'pending' && (
                      <>
                        <span className="text-xs text-gray-500">
                          Submitted: {formatDate(creator.submittedAt)}
                        </span>
                        {creator.location && (
                          <span className="text-xs text-gray-500">
                            📍 {creator.location}
                          </span>
                        )}
                      </>
                    )}
                  </div>
                  
                  {creator.platforms && (
                    <div className="flex items-center space-x-2">
                      {Object.entries(creator.platforms).map(([platform, followers]) => (
                        <div key={platform} className="flex items-center space-x-1 text-xs text-gray-600">
                          {getPlatformIcon(platform)}
                          <span>{formatNumber(followers as number)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {getCreators().length === 0 && (
            <div className="text-center py-12">
              <UserPlus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No creators found</h3>
              <p className="text-gray-600">
                {selectedTab === 'pending' && 'No pending creator applications at the moment.'}
                {selectedTab === 'approved' && 'No approved creators yet.'}
                {selectedTab === 'rejected' && 'No rejected creator applications.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Creator Details Modal */}
      {selectedCreator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Creator Application</h2>
                <button
                  onClick={() => setSelectedCreator(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {selectedCreator.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{selectedCreator.username}</h3>
                  <p className="text-gray-600">{selectedCreator.name}</p>
                  <p className="text-sm text-gray-500">{selectedCreator.location}</p>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">Bio</h4>
                <p className="text-gray-600">{selectedCreator.bio}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Statistics</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Total Followers</span>
                      <span className="font-medium">{formatNumber(selectedCreator.followers)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Engagement Rate</span>
                      <span className="font-medium">{selectedCreator.engagement}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Category</span>
                      <span className="font-medium">{selectedCreator.category}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Platform Breakdown</h4>
                  <div className="space-y-3">
                    {Object.entries(selectedCreator.platforms).map(([platform, followers]) => (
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
                      <span className="font-medium">{selectedCreator.email}</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Location: </span>
                      <span className="font-medium">{selectedCreator.location}</span>
                    </div>
                    <div className="md:col-span-2">
                      <span className="text-sm text-gray-600">Submitted: </span>
                      <span className="font-medium">{formatDate(selectedCreator.submittedAt)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {selectedCreator.portfolio && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Portfolio</h4>
                  <div className="grid grid-cols-3 gap-3">
                    {selectedCreator.portfolio.map((item: string, index: number) => (
                      <div key={index} className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                        <span className="text-sm text-gray-500">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedCreator(null)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleReject(selectedCreator.id, 'Reason needed');
                  setSelectedCreator(null);
                }}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center"
              >
                <XCircle className="h-4 w-4 mr-2" />
                Reject
              </button>
              <button
                onClick={() => {
                  handleApprove(selectedCreator.id);
                  setSelectedCreator(null);
                }}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SourcingSignupCreators;
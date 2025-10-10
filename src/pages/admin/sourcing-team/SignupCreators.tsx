import { useState } from 'react';
import { UserPlus, CheckCircle, XCircle, Clock, Eye, Instagram, Youtube, Twitter, Star, MapPin, Calendar, User } from 'lucide-react';
import { toast } from 'react-hot-toast';

const SourcingSignupCreators = () => {
  const [selectedTab, setSelectedTab] = useState('pending');
  const [selectedCreator, setSelectedCreator] = useState<any>(null);

  const pendingCreators = [
    {
      id: 1,
      username: '@beauty_guru_sarah',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      category: 'Beauty & Skincare',
      followers: 125000,
      engagement: 7.2,
      submittedAt: '2025-04-22T10:30:00Z',
      platforms: {
        instagram: 125000,
        tiktok: 89000,
        youtube: 45000
      },
      bio: 'Licensed esthetician sharing professional skincare tips and honest product reviews',
      location: 'Los Angeles, CA',
      portfolio: ['skincare_routine.jpg', 'product_review.jpg', 'before_after.jpg'],
      status: 'pending',
      phone: '+1 (555) 123-4567',
      experience: '3 years in beauty industry',
      contentQuality: 'high'
    },
    {
      id: 2,
      username: '@fitness_coach_mike',
      name: 'Mike Chen',
      email: 'mike.chen@fitness.com',
      category: 'Fitness & Wellness',
      followers: 89000,
      engagement: 8.5,
      submittedAt: '2025-04-21T14:20:00Z',
      platforms: {
        instagram: 89000,
        youtube: 67000,
        tiktok: 34000
      },
      bio: 'Certified personal trainer helping people achieve their fitness goals with science-based workouts',
      location: 'Austin, TX',
      portfolio: ['workout_video.mp4', 'transformation.jpg', 'nutrition_guide.jpg'],
      status: 'pending',
      phone: '+1 (555) 987-6543',
      experience: '5 years as personal trainer',
      contentQuality: 'high'
    },
    {
      id: 3,
      username: '@travel_explorer_anna',
      name: 'Anna Wilson',
      email: 'anna.wilson@travel.com',
      category: 'Travel & Lifestyle',
      followers: 156000,
      engagement: 6.8,
      submittedAt: '2025-04-20T09:15:00Z',
      platforms: {
        instagram: 156000,
        youtube: 78000,
        tiktok: 45000
      },
      bio: 'Digital nomad sharing budget travel tips and hidden gems around the world',
      location: 'Barcelona, Spain',
      portfolio: ['travel_photo1.jpg', 'destination_guide.jpg', 'budget_tips.jpg'],
      status: 'pending',
      phone: '+34 612 345 678',
      experience: '4 years travel content creation',
      contentQuality: 'high'
    },
    {
      id: 4,
      username: '@tech_reviewer_alex',
      name: 'Alex Rodriguez',
      email: 'alex.rodriguez@tech.com',
      category: 'Technology',
      followers: 78000,
      engagement: 5.9,
      submittedAt: '2025-04-19T16:45:00Z',
      platforms: {
        instagram: 78000,
        youtube: 89000,
        twitter: 34000
      },
      bio: 'Tech enthusiast reviewing the latest gadgets and providing honest tech advice',
      location: 'San Francisco, CA',
      portfolio: ['gadget_review.jpg', 'tech_comparison.jpg', 'setup_tour.jpg'],
      status: 'pending',
      phone: '+1 (555) 456-7890',
      experience: '2 years in tech journalism',
      contentQuality: 'medium'
    },
    {
      id: 5,
      username: '@food_blogger_maria',
      name: 'Maria Garcia',
      email: 'maria.garcia@food.com',
      category: 'Food & Cooking',
      followers: 67000,
      engagement: 9.1,
      submittedAt: '2025-04-18T11:30:00Z',
      platforms: {
        instagram: 67000,
        youtube: 45000,
        tiktok: 89000
      },
      bio: 'Home chef sharing authentic Mexican recipes and cooking techniques',
      location: 'Mexico City, Mexico',
      portfolio: ['recipe_video.mp4', 'cooking_tips.jpg', 'family_dish.jpg'],
      status: 'pending',
      phone: '+52 55 1234 5678',
      experience: '6 years cooking content',
      contentQuality: 'high'
    },
    {
      id: 6,
      username: '@fashion_stylist_emma',
      name: 'Emma Thompson',
      email: 'emma.thompson@fashion.com',
      category: 'Fashion & Style',
      followers: 45000,
      engagement: 4.8,
      submittedAt: '2025-04-17T13:20:00Z',
      platforms: {
        instagram: 45000,
        tiktok: 23000
      },
      bio: 'Fashion stylist helping women find their personal style with affordable pieces',
      location: 'London, UK',
      portfolio: ['outfit_inspiration.jpg', 'style_guide.jpg', 'shopping_haul.jpg'],
      status: 'pending',
      phone: '+44 20 7123 4567',
      experience: '3 years fashion styling',
      contentQuality: 'medium'
    }
  ];

  const approvedCreators = [
    {
      id: 7,
      username: '@lifestyle_guru_lisa',
      name: 'Lisa Park',
      email: 'lisa.park@lifestyle.com',
      category: 'Lifestyle & Wellness',
      followers: 234000,
      engagement: 8.2,
      approvedAt: '2025-04-15T14:30:00Z',
      approvedBy: 'Sarah Wilson (Sourcing Team Lead)',
      status: 'approved',
      platforms: {
        instagram: 234000,
        youtube: 156000,
        tiktok: 89000
      },
      bio: 'Wellness coach sharing holistic lifestyle tips and mindfulness practices',
      location: 'Seattle, WA',
      phone: '+1 (555) 234-5678',
      experience: '7 years in wellness industry'
    },
    {
      id: 8,
      username: '@gaming_streamer_jake',
      name: 'Jake Mitchell',
      email: 'jake.mitchell@gaming.com',
      category: 'Gaming & Entertainment',
      followers: 178000,
      engagement: 6.5,
      approvedAt: '2025-04-12T11:45:00Z',
      approvedBy: 'Mike Johnson (Senior Sourcer)',
      status: 'approved',
      platforms: {
        instagram: 178000,
        youtube: 234000,
        twitch: 89000
      },
      bio: 'Professional gamer and streamer sharing gaming tips and entertainment content',
      location: 'Dallas, TX',
      phone: '+1 (555) 345-6789',
      experience: '4 years gaming content creation'
    },
    {
      id: 9,
      username: '@home_decor_expert',
      name: 'Sophie Chen',
      email: 'sophie.chen@home.com',
      category: 'Home & Interior Design',
      followers: 89000,
      engagement: 7.8,
      approvedAt: '2025-04-10T16:20:00Z',
      approvedBy: 'Lisa Brown (Sourcing Specialist)',
      status: 'approved',
      platforms: {
        instagram: 89000,
        youtube: 67000,
        pinterest: 45000
      },
      bio: 'Interior designer sharing DIY home decor ideas and renovation tips',
      location: 'Portland, OR',
      phone: '+1 (555) 456-7890',
      experience: '5 years interior design'
    },
    {
      id: 10,
      username: '@parenting_mom_rachel',
      name: 'Rachel Davis',
      email: 'rachel.davis@parenting.com',
      category: 'Parenting & Family',
      followers: 145000,
      engagement: 9.3,
      approvedAt: '2025-04-08T09:30:00Z',
      approvedBy: 'Sarah Wilson (Sourcing Team Lead)',
      status: 'approved',
      platforms: {
        instagram: 145000,
        youtube: 89000,
        tiktok: 67000
      },
      bio: 'Parenting expert sharing practical tips for busy families and child development',
      location: 'Chicago, IL',
      phone: '+1 (555) 567-8901',
      experience: '6 years parenting content'
    },
    {
      id: 11,
      username: '@finance_educator_tom',
      name: 'Tom Anderson',
      email: 'tom.anderson@finance.com',
      category: 'Finance & Business',
      followers: 67000,
      engagement: 8.7,
      approvedAt: '2025-04-05T13:15:00Z',
      approvedBy: 'Mike Johnson (Senior Sourcer)',
      status: 'approved',
      platforms: {
        instagram: 67000,
        youtube: 89000,
        linkedin: 45000
      },
      bio: 'Financial advisor making personal finance accessible and understandable for everyone',
      location: 'Boston, MA',
      phone: '+1 (555) 678-9012',
      experience: '8 years in financial services'
    }
  ];

  const rejectedCreators = [
    {
      id: 12,
      username: '@fake_follower_bot',
      name: 'John Smith',
      email: 'john.smith@fake.com',
      category: 'Lifestyle',
      followers: 1200,
      engagement: 2.1,
      rejectedAt: '2025-04-16T16:45:00Z',
      rejectedBy: 'Sarah Wilson (Sourcing Team Lead)',
      reason: 'Suspicious follower growth pattern and low engagement rate. Account appears to have purchased followers.',
      status: 'rejected',
      platforms: {
        instagram: 1200
      },
      bio: 'Just living my best life',
      location: 'Unknown',
      phone: '+1 (555) 000-0000'
    },
    {
      id: 13,
      username: '@inappropriate_content_user',
      name: 'Alex Johnson',
      email: 'alex.johnson@inappropriate.com',
      category: 'Entertainment',
      followers: 45000,
      engagement: 3.2,
      rejectedAt: '2025-04-14T11:30:00Z',
      rejectedBy: 'Mike Johnson (Senior Sourcer)',
      reason: 'Content violates community guidelines. Multiple posts contain inappropriate language and imagery not suitable for brand partnerships.',
      status: 'rejected',
      platforms: {
        instagram: 45000,
        tiktok: 23000
      },
      bio: 'Making controversial content for views',
      location: 'Las Vegas, NV',
      phone: '+1 (555) 999-8888'
    },
    {
      id: 14,
      username: '@spam_account_daily',
      name: 'Maria Rodriguez',
      email: 'maria.rodriguez@spam.com',
      category: 'Fashion',
      followers: 8900,
      engagement: 1.8,
      rejectedAt: '2025-04-12T14:20:00Z',
      rejectedBy: 'Lisa Brown (Sourcing Specialist)',
      reason: 'Account shows signs of spam behavior with repetitive posts, excessive hashtag usage, and automated commenting patterns.',
      status: 'rejected',
      platforms: {
        instagram: 8900
      },
      bio: 'Fashion lover #fashion #style #outfit #ootd #fashionista #trendy #chic #beautiful',
      location: 'Miami, FL',
      phone: '+1 (555) 777-6666'
    },
    {
      id: 15,
      username: '@inactive_creator_old',
      name: 'David Wilson',
      email: 'david.wilson@inactive.com',
      category: 'Travel',
      followers: 67000,
      engagement: 4.5,
      rejectedAt: '2025-04-10T09:15:00Z',
      rejectedBy: 'Sarah Wilson (Sourcing Team Lead)',
      reason: 'Account has been inactive for over 6 months with no new content. Last post was from October 2024.',
      status: 'rejected',
      platforms: {
        instagram: 67000,
        youtube: 34000
      },
      bio: 'Travel blogger exploring the world',
      location: 'New York, NY',
      phone: '+1 (555) 333-2222'
    },
    {
      id: 16,
      username: '@fake_credentials_user',
      name: 'Jennifer Lee',
      email: 'jennifer.lee@fake.com',
      category: 'Health & Wellness',
      followers: 34000,
      engagement: 6.2,
      rejectedAt: '2025-04-08T13:45:00Z',
      rejectedBy: 'Mike Johnson (Senior Sourcer)',
      reason: 'Unable to verify claimed credentials as certified nutritionist. No valid certification found in provided documentation.',
      status: 'rejected',
      platforms: {
        instagram: 34000,
        youtube: 23000
      },
      bio: 'Certified nutritionist helping people with healthy eating',
      location: 'Denver, CO',
      phone: '+1 (555) 111-0000'
    },
    {
      id: 17,
      username: '@low_quality_content_creator',
      name: 'Robert Brown',
      email: 'robert.brown@lowquality.com',
      category: 'Technology',
      followers: 15600,
      engagement: 2.8,
      rejectedAt: '2025-04-06T16:30:00Z',
      rejectedBy: 'Lisa Brown (Sourcing Specialist)',
      reason: 'Content quality does not meet our standards. Posts lack originality, have poor image quality, and show minimal effort in content creation.',
      status: 'rejected',
      platforms: {
        instagram: 15600,
        youtube: 8900
      },
      bio: 'Tech guy sharing random stuff',
      location: 'Phoenix, AZ',
      phone: '+1 (555) 555-4444'
    }
  ];

  const handleApprove = (creatorId: number) => {
    console.log('Verifying creator:', creatorId);
    toast.success('Creator verified successfully!');
    // In a real app, this would update the database and move the creator to verified list
  };

  const handleReject = (creatorId: number, reason: string) => {
    console.log('Rejecting creator:', creatorId, 'Reason:', reason);
    toast.success('Creator rejected successfully!');
    // In a real app, this would update the database and move the creator to rejected list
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
          <h1 className="text-2xl font-bold text-gray-900">Creator Verification</h1>
          <p className="text-gray-600">Review, verify, and manage new creator applications</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { key: 'pending', label: 'Requested', count: pendingCreators.length, icon: Clock },
              { key: 'approved', label: 'Verified', count: approvedCreators.length, icon: CheckCircle },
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
              <div key={creator.id} className="border border-gray-200 rounded-lg p-5 hover:bg-gray-50 transition-colors shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {creator.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 text-lg">{creator.username}</h3>
                      <p className="text-sm text-gray-600 font-medium">{creator.name}</p>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {creator.email}
                        </span>
                        <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                          {creator.category}
                        </span>
                        {selectedTab === 'pending' && 'contentQuality' in creator && creator.contentQuality && (
                          <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                            creator.contentQuality === 'high' ? 'bg-green-100 text-green-800' :
                            creator.contentQuality === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {creator.contentQuality.toUpperCase()} QUALITY
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-8 ml-6">
                    <div className="text-center">
                      <p className="text-xl font-bold text-gray-900">{formatNumber(creator.followers)}</p>
                      <p className="text-xs text-gray-600 font-medium">Followers</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xl font-bold text-gray-900">{creator.engagement}%</p>
                      <p className="text-xs text-gray-600 font-medium">Engagement</p>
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
                            Verify
                          </button>
                        </>
                      )}
                      
                      {selectedTab === 'approved' && 'approvedAt' in creator && 'approvedBy' in creator && (
                        <div className="text-right max-w-md">
                          <div className="flex items-center justify-end gap-1 mb-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-green-600 font-medium">Verified</span>
                          </div>
                          <div className="mb-3 p-3 bg-green-50 rounded-lg border border-green-200">
                            <p className="text-xs text-green-700 font-medium mb-1">Verification Details:</p>
                            <p className="text-xs text-green-600">Creator successfully verified and approved for campaigns</p>
                          </div>
                          <div className="text-xs text-gray-600 space-y-1">
                            <div className="flex items-center justify-end gap-1">
                              <Calendar className="h-3 w-3" />
                              <span>{formatDate(creator.approvedAt)}</span>
                            </div>
                            <div className="flex items-center justify-end gap-1">
                              <User className="h-3 w-3" />
                              <span className="font-medium">{creator.approvedBy}</span>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {selectedTab === 'rejected' && 'rejectedAt' in creator && 'rejectedBy' in creator && 'reason' in creator && (
                        <div className="text-right max-w-md">
                          <div className="flex items-center justify-end gap-1 mb-2">
                            <XCircle className="h-4 w-4 text-red-600" />
                            <span className="text-sm text-red-600 font-medium">Rejected</span>
                          </div>
                          <div className="mb-3 p-3 bg-red-50 rounded-lg border border-red-200">
                            <p className="text-xs text-red-700 font-medium mb-1">Rejection Reason:</p>
                            <p className="text-xs text-red-600 leading-relaxed">{creator.reason}</p>
                          </div>
                          <div className="text-xs text-gray-600 space-y-1">
                            <div className="flex items-center justify-end gap-1">
                              <Calendar className="h-3 w-3" />
                              <span>{formatDate(creator.rejectedAt)}</span>
                            </div>
                            <div className="flex items-center justify-end gap-1">
                              <User className="h-3 w-3" />
                              <span className="font-medium">{creator.rejectedBy}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap items-center gap-3">
                      {selectedTab === 'pending' && (
                        <>
                          {creator.location && (
                            <span className="text-xs text-gray-600 flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
                              <MapPin className="h-3 w-3" />
                              {creator.location}
                            </span>
                          )}
                          {'submittedAt' in creator && (
                            <span className="text-xs text-gray-600 flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
                              <Calendar className="h-3 w-3" />
                              Submitted: {formatDate(creator.submittedAt)}
                            </span>
                          )}
                          {'experience' in creator && creator.experience && (
                            <span className="text-xs text-gray-600 flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
                              <Star className="h-3 w-3" />
                              {creator.experience}
                            </span>
                          )}
                        </>
                      )}
                      {selectedTab === 'approved' && (
                        <>
                          {creator.location && (
                            <span className="text-xs text-gray-600 flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
                              <MapPin className="h-3 w-3" />
                              {creator.location}
                            </span>
                          )}
                          {'approvedAt' in creator && (
                            <span className="text-xs text-gray-600 flex items-center gap-1 bg-green-50 px-2 py-1 rounded">
                              <CheckCircle className="h-3 w-3 text-green-600" />
                              Verified: {formatDate(creator.approvedAt)}
                            </span>
                          )}
                        </>
                      )}
                      {selectedTab === 'rejected' && (
                        <>
                          {creator.location && (
                            <span className="text-xs text-gray-600 flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
                              <MapPin className="h-3 w-3" />
                              {creator.location}
                            </span>
                          )}
                          {'rejectedAt' in creator && (
                            <span className="text-xs text-gray-600 flex items-center gap-1 bg-red-50 px-2 py-1 rounded">
                              <XCircle className="h-3 w-3 text-red-600" />
                              Rejected: {formatDate(creator.rejectedAt)}
                            </span>
                          )}
                        </>
                      )}
                    </div>
                    
                    {creator.platforms && (
                      <div className="flex items-center space-x-3">
                        <span className="text-xs text-gray-500 font-medium">Platforms:</span>
                        <div className="flex items-center space-x-2">
                          {Object.entries(creator.platforms).map(([platform, followers]) => (
                            <div key={platform} className="flex items-center space-x-1 text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded">
                              {getPlatformIcon(platform)}
                              <span className="font-medium">{formatNumber(followers as number)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {getCreators().length === 0 && (
            <div className="text-center py-12">
              <UserPlus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No creators found</h3>
              <p className="text-gray-600">
                {selectedTab === 'pending' && 'No creator signup requests at the moment.'}
                {selectedTab === 'approved' && 'No verified creators yet.'}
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
                <h2 className="text-xl font-semibold text-gray-900">Creator Verification Details</h2>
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

              {'experience' in selectedCreator && selectedCreator.experience && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Experience</h4>
                  <p className="text-gray-600">{selectedCreator.experience}</p>
                </div>
              )}

              {'contentQuality' in selectedCreator && selectedCreator.contentQuality && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Content Quality Assessment</h4>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    selectedCreator.contentQuality === 'high' ? 'bg-green-100 text-green-800' :
                    selectedCreator.contentQuality === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {selectedCreator.contentQuality.toUpperCase()} QUALITY
                  </span>
                </div>
              )}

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
                    {'phone' in selectedCreator && selectedCreator.phone && (
                      <div>
                        <span className="text-sm text-gray-600">Phone: </span>
                        <span className="font-medium">{selectedCreator.phone}</span>
                      </div>
                    )}
                    <div className={'phone' in selectedCreator && selectedCreator.phone ? '' : 'md:col-span-2'}>
                      <span className="text-sm text-gray-600">Submitted: </span>
                      <span className="font-medium">{'submittedAt' in selectedCreator ? formatDate(selectedCreator.submittedAt) : 'N/A'}</span>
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
                Verify
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SourcingSignupCreators;
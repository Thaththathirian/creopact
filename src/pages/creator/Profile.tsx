import { useState, useEffect } from 'react';
import { useAuthStore } from '../../stores/auth';
import { useCampaignStore } from '../../stores/campaign';
import { Instagram, Mail, Phone, User, Play, Eye, Heart, MessageCircle, IndianRupee } from 'lucide-react';

interface CompletedVideo {
  id: string;
  campaignName: string;
  brandName: string;
  videoUrl: string;
  thumbnailUrl: string;
  views: number;
  engagement: number;
  likes: number;
  comments: number;
  completedDate: string;
  paymentAmount: number;
}

const CreatorProfile = () => {
  const { user } = useAuthStore();
  const { getCampaignsByCreator } = useCampaignStore();
  const [completedVideos, setCompletedVideos] = useState<CompletedVideo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const loadCompletedVideos = async () => {
      setIsLoading(true);
      try {
        if (user?.id) {
          const campaigns = await getCampaignsByCreator(user.id);
          const completed = campaigns
            .filter(c => c.status === 'completed')
            .map(c => ({
              id: c.id,
              campaignName: c.campaignName,
              brandName: c.brandName,
              videoUrl: 'https://example.com/video.mp4', // Mock URL
              thumbnailUrl: `https://picsum.photos/400/600?random=${c.id}`, // Mock thumbnail with different images
              views: Math.floor(Math.random() * 50000) + 10000,
              engagement: Math.floor(Math.random() * 15) + 5,
              likes: Math.floor(Math.random() * 5000) + 500,
              comments: Math.floor(Math.random() * 200) + 20,
              completedDate: c.updatedAt,
              paymentAmount: c.paymentAmount || 0
            }));
          setCompletedVideos(completed);
        }
      } catch (error) {
        console.error('Failed to load completed videos:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadCompletedVideos();
  }, [user?.id, getCampaignsByCreator]);
  
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Profile Header */}
      <div className="card">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="relative">
            <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
              {user?.profilePicture ? (
                <img 
                  src={user.profilePicture} 
                  alt={user.name} 
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                <User className="h-12 w-12 text-primary" />
              )}
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl font-bold">{user?.name}</h1>
            <p className="text-muted-foreground mt-1">Creator ID: {user?.id}</p>
            
            <div className="flex flex-col md:flex-row gap-4 mt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Instagram size={16} />
                <span>@{user?.name?.toLowerCase().replace(/\s+/g, '')}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail size={16} />
                <span>{user?.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone size={16} />
                <span>{user?.phone}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <div className="text-center">
              <p className="text-2xl font-bold">{completedVideos.length}</p>
              <p className="text-sm text-muted-foreground">Completed Campaigns</p>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">About</h2>
        <div className="space-y-4">
          <div>
            <p className="text-muted-foreground leading-relaxed">
              Passionate content creator specializing in lifestyle, fashion, and beauty content. 
              I create authentic, engaging videos that resonate with audiences and deliver 
              measurable results for brands. With a focus on storytelling and visual appeal, 
              I help brands connect with their target audience through compelling video content.
            </p>
          </div>
          
          <div className="pt-4 border-t">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <IndianRupee size={20} className="text-primary" />
                <span className="text-lg font-semibold">₹15,000 - ₹50,000</span>
              </div>
              <p className="text-sm text-muted-foreground">Cost per Video</p>
            </div>
          </div>
          
          <div className="pt-4 border-t">
            <h3 className="font-medium mb-2">Content Categories</h3>
            <div className="flex flex-wrap gap-2">
              {user?.categories?.map((category, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                >
                  {category}
                </span>
              )) || (
                <>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">Lifestyle</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">Fashion</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">Beauty</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">Tech Reviews</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Completed Videos Grid */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Completed Campaign Videos</h2>
        
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
            <p className="text-muted-foreground mt-4">Loading videos...</p>
          </div>
        ) : completedVideos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {completedVideos.map(video => (
              <div key={video.id} className="group cursor-pointer">
                {/* Reel-like Video Container */}
                <div className="relative aspect-[9/16] rounded-lg overflow-hidden bg-muted shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <img 
                    src={video.thumbnailUrl} 
                    alt={video.campaignName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                      <Play size={20} className="text-gray-800 ml-1" />
                    </div>
                  </div>
                  
                  
                  {/* Payment Badge */}
                  {video.paymentAmount > 0 && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                      ₹{video.paymentAmount.toLocaleString()}
                    </div>
                  )}
                </div>
                
                {/* Video Info */}
                <div className="mt-2">
                  <h3 className="font-medium text-sm line-clamp-1">{video.campaignName}</h3>
                  <p className="text-xs text-muted-foreground">{video.brandName}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(video.completedDate).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-muted/30 rounded-lg">
            <p className="text-muted-foreground">No completed campaign videos yet</p>
            <a href="/creator/brands" className="btn btn-outline mt-4">
              Browse Available Campaigns
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreatorProfile;
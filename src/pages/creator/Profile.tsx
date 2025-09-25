import { useState, useEffect } from 'react';
import { useAuthStore } from '../../stores/auth';
import { useCampaignStore } from '../../stores/campaign';
import { Instagram, Mail, Phone, User } from 'lucide-react';

interface CompletedVideo {
  id: string;
  campaignName: string;
  brandName: string;
  videoUrl: string;
  thumbnailUrl: string;
  views: number;
  engagement: number;
  completedDate: string;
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
              thumbnailUrl: 'https://images.pexels.com/photos/2882634/pexels-photo-2882634.jpeg', // Mock thumbnail
              views: Math.floor(Math.random() * 10000),
              engagement: Math.floor(Math.random() * 100),
              completedDate: c.updatedAt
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
      
      {/* Completed Videos Grid */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Completed Campaign Videos</h2>
        
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
            <p className="text-muted-foreground mt-4">Loading videos...</p>
          </div>
        ) : completedVideos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedVideos.map(video => (
              <div key={video.id} className="card hover:shadow-md transition-shadow">
                <div className="aspect-video rounded-md overflow-hidden bg-muted">
                  <img 
                    src={video.thumbnailUrl} 
                    alt={video.campaignName}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="mt-4">
                  <h3 className="font-medium">{video.campaignName}</h3>
                  <p className="text-sm text-muted-foreground">{video.brandName}</p>
                  
                  <div className="flex justify-between items-center mt-2 text-sm">
                    <span className="text-muted-foreground">
                      {new Date(video.completedDate).toLocaleDateString()}
                    </span>
                    <div className="flex items-center gap-4">
                      <span>{video.views.toLocaleString()} views</span>
                      <span>{video.engagement}% engagement</span>
                    </div>
                  </div>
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
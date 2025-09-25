import { useState } from 'react';
import { Search as SearchIcon, Filter, Film, Instagram } from 'lucide-react';

interface Creator {
  id: string;
  name: string;
  avatar: string;
  category: string;
  completedVideos: number;
  location: string;
  bio: string;
  instagramHandle: string;
}

// Mock data for demonstration
const mockCreators: Creator[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Beauty & Lifestyle',
    completedVideos: 15,
    location: 'Los Angeles, CA',
    bio: 'Beauty and lifestyle content creator passionate about clean beauty and sustainable living.',
    instagramHandle: 'sarahjohnson'
  },
  {
    id: '2',
    name: 'Mike Chen',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Tech Reviews',
    completedVideos: 8,
    location: 'San Francisco, CA',
    bio: 'Tech enthusiast sharing honest reviews and the latest in consumer technology.',
    instagramHandle: 'mikechen'
  },
  {
    id: '3',
    name: 'Emma Davis',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Fashion',
    completedVideos: 22,
    location: 'New York, NY',
    bio: 'Fashion blogger and stylist helping you build a sustainable and stylish wardrobe.',
    instagramHandle: 'emmadavis'
  }
];

const categories = [
  'All Categories',
  'Beauty & Lifestyle',
  'Fashion',
  'Tech Reviews',
  'Food & Cooking',
  'Fitness & Health',
  'Travel',
  'Gaming',
  'Education'
];

const locations = [
  'All Locations',
  'Los Angeles, CA',
  'New York, NY',
  'San Francisco, CA',
  'Miami, FL',
  'Chicago, IL'
];

const BrandSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [showFilters, setShowFilters] = useState(false);
  
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };
  
  const filteredCreators = mockCreators.filter(creator => {
    const matchesSearch = creator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         creator.bio.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || creator.category === selectedCategory;
    const matchesLocation = selectedLocation === 'All Locations' || creator.location === selectedLocation;
    
    return matchesSearch && matchesCategory && matchesLocation;
  });
  
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Find Creators</h2>
        
        <div className="flex-1 md:max-w-xl">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input
              type="text"
              placeholder="Search by name, category, or keywords..."
              className="input pl-10 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <button
          className="btn btn-outline flex items-center gap-2"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={16} />
          Filters
        </button>
      </div>
      
      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 p-4 bg-muted/30 rounded-lg">
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              className="input w-full"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <select
              className="input w-full"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
            >
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              className="btn btn-outline w-full"
              onClick={() => {
                setSelectedCategory('All Categories');
                setSelectedLocation('All Locations');
              }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredCreators.map(creator => (
          <div key={creator.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <img
                src={creator.avatar}
                alt={creator.name}
                className="h-16 w-16 rounded-full object-cover"
              />
              
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{creator.name}</h3>
                    <p className="text-sm text-muted-foreground">{creator.category}</p>
                  </div>
                  
                  <button className="btn btn-primary text-xs">
                    View Profile
                  </button>
                </div>
                
                <p className="text-sm mt-2">{creator.bio}</p>
                
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-2">
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-lg blur-md transition-all duration-300 group-hover:blur-lg group-hover:from-primary/30" />
                      <div className="relative flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary/10 via-transparent to-transparent group-hover:from-primary/20 transition-all duration-300">
                        <Film size={18} className="text-primary" strokeWidth={1.5} />
                        <div>
                          <span className="text-lg font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent group-hover:from-primary group-hover:to-primary/90 transition-all duration-300">{creator.completedVideos}</span>
                          <span className="ml-1 text-xs font-medium text-primary/80 group-hover:text-primary transition-all duration-300">Videos</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <a 
                    href={`https://instagram.com/${creator.instagramHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-lg blur-md transition-all duration-300 group-hover:blur-lg group-hover:from-primary/30" />
                    <div className="relative flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary/10 via-transparent to-transparent group-hover:from-primary/20 transition-all duration-300">
                      <Instagram size={18} className="text-primary" strokeWidth={1.5} />
                      <span className="text-sm font-medium bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent group-hover:from-primary group-hover:to-primary/90 transition-all duration-300">
                        @{creator.instagramHandle}
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredCreators.length === 0 && (
        <div className="text-center py-12 bg-muted/30 rounded-lg">
          <p className="text-muted-foreground">No creators found matching your criteria</p>
          <button
            className="btn btn-outline mt-4"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All Categories');
              setSelectedLocation('All Locations');
              setMinFollowers('');
              setMinEngagement('');
            }}
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default BrandSearch;
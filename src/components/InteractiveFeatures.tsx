import React, { useState } from 'react';
import { Heart, Bookmark, Share2, Download, Bell, Settings } from 'lucide-react';

interface InteractiveFeaturesProps {
  onFeatureClick: (feature: string) => void;
}

const InteractiveFeatures: React.FC<InteractiveFeaturesProps> = ({ onFeatureClick }) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [notifications, setNotifications] = useState(true);

  const toggleFavorite = (fruitId: string) => {
    setFavorites(prev => 
      prev.includes(fruitId) 
        ? prev.filter(id => id !== fruitId)
        : [...prev, fruitId]
    );
  };

  const shareContent = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'EAT DRY FRUITS DAILY',
          text: 'Check out this amazing dry fruits wellness guide!',
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="fixed top-6 left-6 z-40 space-y-3">
      {/* Favorites */}
      <button
        onClick={() => onFeatureClick('favorites')}
        className="w-12 h-12 bg-white/90 backdrop-blur-lg rounded-xl shadow-lg border border-gray-200 flex items-center justify-center hover:scale-110 transition-all duration-300 group"
        title="My Favorites"
      >
        <Heart className="h-5 w-5 text-red-500 group-hover:fill-current" />
        {favorites.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {favorites.length}
          </span>
        )}
      </button>

      {/* Bookmarks */}
      <button
        onClick={() => onFeatureClick('bookmarks')}
        className="w-12 h-12 bg-white/90 backdrop-blur-lg rounded-xl shadow-lg border border-gray-200 flex items-center justify-center hover:scale-110 transition-all duration-300 group"
        title="Saved Plans"
      >
        <Bookmark className="h-5 w-5 text-blue-500 group-hover:fill-current" />
      </button>

      {/* Share */}
      <button
        onClick={shareContent}
        className="w-12 h-12 bg-white/90 backdrop-blur-lg rounded-xl shadow-lg border border-gray-200 flex items-center justify-center hover:scale-110 transition-all duration-300 group"
        title="Share"
      >
        <Share2 className="h-5 w-5 text-green-500" />
      </button>

      {/* Download */}
      <button
        onClick={() => onFeatureClick('download')}
        className="w-12 h-12 bg-white/90 backdrop-blur-lg rounded-xl shadow-lg border border-gray-200 flex items-center justify-center hover:scale-110 transition-all duration-300 group"
        title="Download Guide"
      >
        <Download className="h-5 w-5 text-purple-500" />
      </button>

      {/* Notifications */}
      <button
        onClick={() => setNotifications(!notifications)}
        className={`w-12 h-12 bg-white/90 backdrop-blur-lg rounded-xl shadow-lg border border-gray-200 flex items-center justify-center hover:scale-110 transition-all duration-300 group ${
          notifications ? 'bg-yellow-50' : ''
        }`}
        title="Daily Reminders"
      >
        <Bell className={`h-5 w-5 ${notifications ? 'text-yellow-500 fill-current' : 'text-gray-400'}`} />
      </button>

      {/* Settings */}
      <button
        onClick={() => onFeatureClick('settings')}
        className="w-12 h-12 bg-white/90 backdrop-blur-lg rounded-xl shadow-lg border border-gray-200 flex items-center justify-center hover:scale-110 transition-all duration-300 group"
        title="Settings"
      >
        <Settings className="h-5 w-5 text-gray-500 group-hover:rotate-90 transition-transform duration-300" />
      </button>
    </div>
  );
};

export default InteractiveFeatures;
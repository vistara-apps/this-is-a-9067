import React, { useState } from 'react';
import { Play, Pause, Volume2, Heart, Lock, Clock, Waves } from 'lucide-react';

const Soundscapes = ({ subscriptionTier, onUpgrade }) => {
  const [playing, setPlaying] = useState(null);
  const [volume, setVolume] = useState(75);

  const soundscapes = [
    {
      id: 1,
      name: 'Rain & Thunder',
      description: 'Heavy rain with distant thunder',
      category: 'Nature',
      duration: '8h',
      isPremium: false,
      color: 'from-blue-600 to-blue-800',
      icon: '🌧️'
    },
    {
      id: 2,
      name: 'Ocean Waves',
      description: 'Gentle waves on a peaceful shore',
      category: 'Nature',
      duration: '10h',
      isPremium: false,
      color: 'from-teal-600 to-blue-600',
      icon: '🌊'
    },
    {
      id: 3,
      name: 'Forest Night',
      description: 'Crickets and gentle wind in trees',
      category: 'Nature',
      duration: '12h',
      isPremium: true,
      color: 'from-green-700 to-green-900',
      icon: '🌲'
    },
    {
      id: 4,
      name: 'White Noise',
      description: 'Pure white noise for deep focus',
      category: 'Technical',
      duration: '∞',
      isPremium: false,
      color: 'from-gray-600 to-gray-800',
      icon: '📻'
    },
    {
      id: 5,
      name: 'Binaural Beats',
      description: 'Delta waves for deep sleep (40Hz)',
      category: 'Technical',
      duration: '6h',
      isPremium: true,
      color: 'from-purple-600 to-purple-800',
      icon: '🧠'
    },
    {
      id: 6,
      name: 'Café Ambience',
      description: 'Soft chatter and coffee shop sounds',
      category: 'Urban',
      duration: '4h',
      isPremium: true,
      color: 'from-amber-600 to-orange-700',
      icon: '☕'
    },
    {
      id: 7,
      name: 'Space Station',
      description: 'Ambient hum of deep space',
      category: 'Ambient',
      duration: '8h',
      isPremium: true,
      color: 'from-indigo-800 to-black',
      icon: '🚀'
    },
    {
      id: 8,
      name: 'Meditation Bell',
      description: 'Tibetan singing bowls',
      category: 'Meditation',
      duration: '2h',
      isPremium: true,
      color: 'from-yellow-600 to-orange-600',
      icon: '🔔'
    }
  ];

  const categories = ['All', 'Nature', 'Technical', 'Urban', 'Ambient', 'Meditation'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSoundscapes = selectedCategory === 'All' 
    ? soundscapes 
    : soundscapes.filter(s => s.category === selectedCategory);

  const canPlay = (soundscape) => {
    return !soundscape.isPremium || subscriptionTier !== 'free';
  };

  const handlePlay = (soundscapeId) => {
    const soundscape = soundscapes.find(s => s.id === soundscapeId);
    
    if (!canPlay(soundscape)) {
      onUpgrade();
      return;
    }

    if (playing === soundscapeId) {
      setPlaying(null);
    } else {
      setPlaying(soundscapeId);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text mb-2">Adaptive Soundscapes</h1>
        <p className="text-dark-text-secondary">AI-generated audio environments for better sleep</p>
      </div>

      {/* Now Playing */}
      {playing && (
        <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-6 text-white mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-1">
                {soundscapes.find(s => s.id === playing)?.name}
              </h3>
              <p className="text-white/80">Now playing • Adaptive mode enabled</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Volume2 className="w-5 h-5" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-20 accent-white"
                />
              </div>
              <button
                onClick={() => handlePlay(playing)}
                className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <Pause className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          {/* Audio Visualization */}
          <div className="mt-4 flex items-center space-x-1">
            {Array.from({ length: 50 }).map((_, i) => (
              <div
                key={i}
                className="w-1 bg-white/60 rounded-full animate-pulse"
                style={{
                  height: `${Math.random() * 20 + 10}px`,
                  animationDelay: `${i * 50}ms`
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="flex overflow-x-auto space-x-2 mb-8 pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-primary text-white'
                : 'bg-dark-surface text-dark-text-secondary hover:text-dark-text border border-gray-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Soundscapes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredSoundscapes.map((soundscape) => (
          <div
            key={soundscape.id}
            className="bg-dark-surface rounded-xl overflow-hidden border border-gray-700 hover:border-gray-600 transition-colors"
          >
            <div className={`h-32 bg-gradient-to-br ${soundscape.color} relative flex items-center justify-center`}>
              <span className="text-4xl">{soundscape.icon}</span>
              {soundscape.isPremium && subscriptionTier === 'free' && (
                <div className="absolute top-3 right-3">
                  <Lock className="w-5 h-5 text-white" />
                </div>
              )}
            </div>
            
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-dark-text">{soundscape.name}</h3>
                <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">
                  {soundscape.category}
                </span>
              </div>
              
              <p className="text-dark-text-secondary text-sm mb-4">
                {soundscape.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-dark-text-secondary text-sm">
                  <Clock className="w-4 h-4" />
                  <span>{soundscape.duration}</span>
                </div>
                
                <button
                  onClick={() => handlePlay(soundscape.id)}
                  disabled={soundscape.isPremium && subscriptionTier === 'free'}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    !canPlay(soundscape)
                      ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                      : playing === soundscape.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-700 text-dark-text hover:bg-gray-600'
                  }`}
                >
                  {playing === soundscape.id ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5 ml-0.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upgrade CTA */}
      {subscriptionTier === 'free' && (
        <div className="mt-12 bg-gradient-to-r from-accent to-green-600 rounded-xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-2">Unlock Premium Soundscapes</h3>
          <p className="text-green-100 mb-6">
            Access over 50+ exclusive soundscapes including binaural beats, nature collections, and AI-generated adaptive audio
          </p>
          <button
            onClick={onUpgrade}
            className="bg-white text-accent px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Upgrade to Premium
          </button>
        </div>
      )}
    </div>
  );
};

export default Soundscapes;
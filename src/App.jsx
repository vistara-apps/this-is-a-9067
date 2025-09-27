import React, { useState, useEffect } from 'react';
import { Moon, Sun, User, Home, Activity, Settings, BarChart3, Brain, Play, Pause, Volume2 } from 'lucide-react';
import Dashboard from './components/Dashboard';
import SleepTracking from './components/SleepTracking';
import Soundscapes from './components/Soundscapes';
import HabitsCoaching from './components/HabitsCoaching';
import Insights from './components/Insights';
import Profile from './components/Profile';
import AuthModal from './components/AuthModal';
import SubscriptionModal from './components/SubscriptionModal';
import { useAuth } from './hooks/useAuth';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const { user, login, logout, subscriptionTier } = useAuth();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const navigation = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'sleep', label: 'Sleep', icon: Moon },
    { id: 'soundscapes', label: 'Sounds', icon: Volume2 },
    { id: 'habits', label: 'Habits', icon: Activity },
    { id: 'insights', label: 'Insights', icon: BarChart3 },
  ];

  const renderContent = () => {
    if (!user) {
      return (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-md">
            <div className="w-24 h-24 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <Moon className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-dark-text mb-4">Welcome to SleepTune+</h1>
            <p className="text-dark-text-secondary mb-8">AI-powered sleep enhancement for a better you.</p>
            <button
              onClick={() => setShowAuthModal(true)}
              className="btn-primary w-full"
            >
              Get Started
            </button>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'sleep':
        return <SleepTracking />;
      case 'soundscapes':
        return <Soundscapes subscriptionTier={subscriptionTier} onUpgrade={() => setShowSubscriptionModal(true)} />;
      case 'habits':
        return <HabitsCoaching subscriptionTier={subscriptionTier} onUpgrade={() => setShowSubscriptionModal(true)} />;
      case 'insights':
        return <Insights subscriptionTier={subscriptionTier} onUpgrade={() => setShowSubscriptionModal(true)} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text">
      {/* Header */}
      <header className="bg-dark-surface border-b border-gray-700 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <Moon className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold">SleepTune+</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            
            {user && (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-dark-text-secondary">
                  {subscriptionTier === 'free' ? 'Free' : subscriptionTier === 'premium' ? 'Premium' : 'Pro'}
                </span>
                <button
                  onClick={() => setShowSubscriptionModal(true)}
                  className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <User className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar Navigation */}
        {user && (
          <nav className="w-64 bg-dark-surface border-r border-gray-700 p-4 hidden md:block">
            <div className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === item.id
                        ? 'bg-primary text-white'
                        : 'text-dark-text-secondary hover:bg-gray-700 hover:text-dark-text'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>

      {/* Mobile Navigation */}
      {user && (
        <nav className="md:hidden bg-dark-surface border-t border-gray-700 p-2">
          <div className="flex justify-around">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? 'text-primary'
                      : 'text-dark-text-secondary'
                  }`}
                >
                  <Icon className="w-5 h-5 mb-1" />
                  <span className="text-xs">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Modals */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLogin={login}
        />
      )}

      {showSubscriptionModal && (
        <SubscriptionModal
          onClose={() => setShowSubscriptionModal(false)}
          currentTier={subscriptionTier}
        />
      )}
    </div>
  );
}

export default App;
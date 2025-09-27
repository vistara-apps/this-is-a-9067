import React, { useState } from 'react';
import { User, Settings, Bell, Shield, HelpCircle, LogOut } from 'lucide-react';

const Profile = ({ user, onLogout, subscriptionTier }) => {
  const [notifications, setNotifications] = useState({
    sleepReminders: true,
    weeklyReports: true,
    habitCoaching: false,
    insights: true,
  });

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text mb-2">Profile</h1>
        <p className="text-dark-text-secondary">Manage your account and preferences</p>
      </div>

      {/* User Info */}
      <div className="bg-dark-surface rounded-xl p-6 border border-gray-700 mb-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-dark-text">{user?.name || 'User'}</h2>
            <p className="text-dark-text-secondary">{user?.email}</p>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-2 ${
              subscriptionTier === 'pro' ? 'bg-purple-900/30 text-purple-300' :
              subscriptionTier === 'premium' ? 'bg-accent/20 text-accent' :
              'bg-gray-700 text-gray-300'
            }`}>
              {subscriptionTier === 'free' ? 'Free' : subscriptionTier === 'premium' ? 'Premium' : 'Pro'} Plan
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-dark-text">127</p>
            <p className="text-dark-text-secondary text-sm">Days using app</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-dark-text">8.2h</p>
            <p className="text-dark-text-secondary text-sm">Avg sleep duration</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-dark-text">85%</p>
            <p className="text-dark-text-secondary text-sm">Sleep quality score</p>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-dark-surface rounded-xl p-6 border border-gray-700 mb-8">
        <h2 className="text-xl font-semibold text-dark-text mb-6 flex items-center">
          <Bell className="w-6 h-6 mr-2" />
          Notification Preferences
        </h2>
        
        <div className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between py-3 border-b border-gray-700 last:border-0">
              <div>
                <h3 className="font-medium text-dark-text">
                  {key === 'sleepReminders' ? 'Sleep Reminders' :
                   key === 'weeklyReports' ? 'Weekly Reports' :
                   key === 'habitCoaching' ? 'Habit Coaching' :
                   'Insights & Tips'}
                </h3>
                <p className="text-dark-text-secondary text-sm">
                  {key === 'sleepReminders' ? 'Get notified when it\'s time to wind down' :
                   key === 'weeklyReports' ? 'Receive weekly sleep summary reports' :
                   key === 'habitCoaching' ? 'AI coaching tips and reminders' :
                   'Personalized insights and recommendations'}
                </p>
              </div>
              <button
                onClick={() => handleNotificationChange(key)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  value ? 'bg-primary' : 'bg-gray-600'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  value ? 'translate-x-6' : 'translate-x-0.5'
                }`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Privacy & Security */}
      <div className="bg-dark-surface rounded-xl p-6 border border-gray-700 mb-8">
        <h2 className="text-xl font-semibold text-dark-text mb-6 flex items-center">
          <Shield className="w-6 h-6 mr-2" />
          Privacy & Security
        </h2>
        
        <div className="space-y-4">
          <button className="w-full text-left p-4 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors">
            <h3 className="font-medium text-dark-text mb-1">Export Your Data</h3>
            <p className="text-dark-text-secondary text-sm">Download all your sleep data and insights</p>
          </button>
          
          <button className="w-full text-left p-4 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors">
            <h3 className="font-medium text-dark-text mb-1">Delete Account</h3>
            <p className="text-dark-text-secondary text-sm">Permanently delete your account and all data</p>
          </button>
        </div>
      </div>

      {/* Support */}
      <div className="bg-dark-surface rounded-xl p-6 border border-gray-700 mb-8">
        <h2 className="text-xl font-semibold text-dark-text mb-6 flex items-center">
          <HelpCircle className="w-6 h-6 mr-2" />
          Support & Help
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="text-left p-4 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors">
            <h3 className="font-medium text-dark-text mb-1">Help Center</h3>
            <p className="text-dark-text-secondary text-sm">Browse our help articles and FAQs</p>
          </button>
          
          <button className="text-left p-4 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors">
            <h3 className="font-medium text-dark-text mb-1">Contact Support</h3>
            <p className="text-dark-text-secondary text-sm">Get help from our support team</p>
          </button>
          
          <button className="text-left p-4 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors">
            <h3 className="font-medium text-dark-text mb-1">Feature Requests</h3>
            <p className="text-dark-text-secondary text-sm">Suggest new features and improvements</p>
          </button>
          
          <button className="text-left p-4 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors">
            <h3 className="font-medium text-dark-text mb-1">Privacy Policy</h3>
            <p className="text-dark-text-secondary text-sm">Read our privacy policy and terms</p>
          </button>
        </div>
      </div>

      {/* Logout */}
      <div className="flex justify-center">
        <button
          onClick={onLogout}
          className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Profile;
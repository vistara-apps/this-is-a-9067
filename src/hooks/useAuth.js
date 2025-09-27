import { useState, useEffect } from 'react';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [subscriptionTier, setSubscriptionTier] = useState('free');

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('sleeptune_user');
    const savedTier = localStorage.getItem('sleeptune_subscription');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setSubscriptionTier(savedTier || 'free');
    }
  }, []);

  const login = (email, password) => {
    // Simulate login
    const userData = {
      id: Date.now(),
      email,
      name: email.split('@')[0],
      createdAt: new Date().toISOString(),
    };
    
    setUser(userData);
    localStorage.setItem('sleeptune_user', JSON.stringify(userData));
    localStorage.setItem('sleeptune_subscription', 'free');
    return userData;
  };

  const logout = () => {
    setUser(null);
    setSubscriptionTier('free');
    localStorage.removeItem('sleeptune_user');
    localStorage.removeItem('sleeptune_subscription');
  };

  const upgradeSubscription = (tier) => {
    setSubscriptionTier(tier);
    localStorage.setItem('sleeptune_subscription', tier);
  };

  return {
    user,
    subscriptionTier,
    login,
    logout,
    upgradeSubscription,
  };
}
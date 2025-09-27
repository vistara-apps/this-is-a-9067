import React, { useState } from 'react';
import { X, Check, Crown, Zap, Star } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useAuth } from '../hooks/useAuth';

const SubscriptionModal = ({ onClose, currentTier }) => {
  const [selectedPlan, setSelectedPlan] = useState('premium');
  const [isProcessing, setIsProcessing] = useState(false);
  const { createSession } = usePaymentContext();
  const { upgradeSubscription } = useAuth();

  const plans = [
    {
      id: 'premium',
      name: 'Premium',
      price: '$7.99',
      period: '/month',
      icon: Star,
      color: 'from-accent to-green-600',
      features: [
        'All premium soundscapes',
        'Advanced sleep tracking',
        'AI habit coaching',
        'Weekly insights reports',
        'Priority support',
        'Export data'
      ],
      popular: true
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$12.99',
      period: '/month',
      icon: Crown,
      color: 'from-purple-600 to-purple-800',
      features: [
        'Everything in Premium',
        'AI sleep predictions',
        'Advanced analytics',
        'Custom soundscape creation',
        'Personal sleep coach',
        'API access',
        'White-label options'
      ],
      popular: false
    }
  ];

  const handleUpgrade = async () => {
    setIsProcessing(true);
    try {
      const plan = plans.find(p => p.id === selectedPlan);
      const amount = plan.price;
      
      await createSession(amount);
      upgradeSubscription(selectedPlan);
      onClose();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-dark-surface rounded-xl max-w-4xl w-full p-6 border border-gray-700 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-dark-text">Upgrade Your Plan</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-dark-text-secondary" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isSelected = selectedPlan === plan.id;
            const isCurrent = currentTier === plan.id;
            
            return (
              <div
                key={plan.id}
                onClick={() => !isCurrent && setSelectedPlan(plan.id)}
                className={`relative rounded-xl p-6 border-2 transition-all cursor-pointer ${
                  isCurrent
                    ? 'border-gray-500 opacity-75 cursor-not-allowed'
                    : isSelected
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-accent to-green-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                {isCurrent && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gray-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Current Plan
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${plan.color} rounded-full flex items-center justify-center`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-dark-text mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-3xl font-bold text-dark-text">{plan.price}</span>
                    <span className="text-dark-text-secondary ml-1">{plan.period}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                      <span className="text-dark-text-secondary text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-dark-text mb-4 flex items-center">
            <Zap className="w-6 h-6 text-yellow-400 mr-2" />
            Payment with Crypto Wallet
          </h3>
          <p className="text-dark-text-secondary text-sm mb-4">
            Connect your crypto wallet to complete the payment securely. We accept payments on multiple chains.
          </p>
          <div className="flex justify-center">
            <ConnectButton />
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-lg border border-gray-600 text-dark-text hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleUpgrade}
            disabled={isProcessing || currentTier === selectedPlan}
            className="px-6 py-3 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                Processing...
              </>
            ) : currentTier === selectedPlan ? (
              'Current Plan'
            ) : (
              `Upgrade to ${plans.find(p => p.id === selectedPlan)?.name}`
            )}
          </button>
        </div>

        <div className="mt-6 text-center text-xs text-dark-text-secondary">
          <p>
            By upgrading, you agree to our Terms of Service and Privacy Policy.
            You can cancel your subscription at any time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;
import React, { useState } from 'react';
import { CheckCircle, Circle, Plus, Target, Calendar, Award, MessageCircle, Lightbulb } from 'lucide-react';

const HabitsCoaching = ({ subscriptionTier, onUpgrade }) => {
  const [habits, setHabits] = useState([
    {
      id: 1,
      name: 'No screens 1 hour before bed',
      description: 'Avoid blue light exposure to improve melatonin production',
      frequency: 'daily',
      completed: true,
      streak: 5,
      category: 'Digital Hygiene'
    },
    {
      id: 2,
      name: 'Bedroom temperature 65-68°F',
      description: 'Maintain optimal sleeping temperature',
      frequency: 'daily',
      completed: true,
      streak: 3,
      category: 'Environment'
    },
    {
      id: 3,
      name: '10 minutes meditation',
      description: 'Practice mindfulness before sleep',
      frequency: 'daily',
      completed: false,
      streak: 2,
      category: 'Mindfulness'
    },
    {
      id: 4,
      name: 'Consistent bedtime',
      description: 'Go to bed at the same time every night',
      frequency: 'daily',
      completed: false,
      streak: 7,
      category: 'Schedule'
    },
    {
      id: 5,
      name: 'Caffeine cutoff 2 PM',
      description: 'Avoid caffeine 6+ hours before bedtime',
      frequency: 'daily',
      completed: true,
      streak: 1,
      category: 'Nutrition'
    }
  ]);

  const [showAddHabit, setShowAddHabit] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const aiInsights = [
    {
      title: 'Your Best Sleep Day',
      insight: 'You sleep best on days when you complete your meditation habit. Consider making this a priority.',
      type: 'success'
    },
    {
      title: 'Room Temperature Impact',
      insight: 'Your sleep quality improves by 23% when you maintain the optimal room temperature.',
      type: 'info'
    },
    {
      title: 'Screen Time Correlation',
      insight: 'You fall asleep 15 minutes faster on nights you avoid screens before bed.',
      type: 'warning'
    }
  ];

  const toggleHabit = (habitId) => {
    setHabits(habits.map(habit => 
      habit.id === habitId 
        ? { ...habit, completed: !habit.completed }
        : habit
    ));
  };

  const completedToday = habits.filter(h => h.completed).length;
  const totalHabits = habits.length;
  const completionRate = (completedToday / totalHabits) * 100;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text mb-2">Habit Coaching</h1>
        <p className="text-dark-text-secondary">Build better sleep habits with AI-powered guidance</p>
      </div>

      {/* Progress Overview */}
      <div className="bg-dark-surface rounded-xl p-6 border border-gray-700 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-dark-text">Today's Progress</h2>
          <span className="text-3xl">
            {completionRate === 100 ? '🎉' : completionRate >= 60 ? '😊' : '💪'}
          </span>
        </div>
        
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-1 bg-gray-700 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>
          <span className="text-dark-text font-semibold">{completedToday}/{totalHabits}</span>
        </div>
        
        <p className="text-dark-text-secondary text-sm">
          {completionRate === 100 
            ? 'Perfect! All habits completed today 🌟'
            : `${Math.round(completionRate)}% complete - you're doing great!`
          }
        </p>
      </div>

      {/* AI Insights */}
      <div className="bg-dark-surface rounded-xl p-6 border border-gray-700 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-dark-text flex items-center">
            <Lightbulb className="w-6 h-6 text-yellow-400 mr-2" />
            AI Insights
          </h2>
          {subscriptionTier === 'free' && (
            <button
              onClick={onUpgrade}
              className="text-accent hover:text-accent/80 text-sm font-medium"
            >
              Upgrade for more insights →
            </button>
          )}
        </div>
        
        <div className="space-y-4">
          {aiInsights.slice(0, subscriptionTier === 'free' ? 1 : 3).map((insight, index) => (
            <div 
              key={index}
              className={`p-4 rounded-lg border-l-4 ${
                insight.type === 'success' ? 'bg-green-900/20 border-green-400' :
                insight.type === 'warning' ? 'bg-yellow-900/20 border-yellow-400' :
                'bg-blue-900/20 border-blue-400'
              }`}
            >
              <h3 className="font-semibold text-dark-text mb-1">{insight.title}</h3>
              <p className="text-dark-text-secondary text-sm">{insight.insight}</p>
            </div>
          ))}
          
          {subscriptionTier === 'free' && (
            <div className="p-4 rounded-lg bg-gray-800/50 border border-gray-600">
              <p className="text-center text-dark-text-secondary">
                Upgrade to unlock more personalized insights and AI coaching
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Habits List */}
      <div className="bg-dark-surface rounded-xl p-6 border border-gray-700 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-dark-text">Your Sleep Habits</h2>
          <button
            onClick={() => setShowAddHabit(true)}
            className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Habit</span>
          </button>
        </div>
        
        <div className="space-y-4">
          {habits.map((habit) => (
            <div 
              key={habit.id}
              className="flex items-center space-x-4 p-4 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors"
            >
              <button
                onClick={() => toggleHabit(habit.id)}
                className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                  habit.completed
                    ? 'bg-accent border-accent text-white'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                {habit.completed && <CheckCircle className="w-4 h-4" />}
              </button>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className={`font-medium ${habit.completed ? 'text-dark-text line-through' : 'text-dark-text'}`}>
                    {habit.name}
                  </h3>
                  <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">
                    {habit.category}
                  </span>
                </div>
                <p className="text-dark-text-secondary text-sm mb-2">{habit.description}</p>
                <div className="flex items-center space-x-4 text-xs text-dark-text-secondary">
                  <span className="flex items-center">
                    <Target className="w-3 h-3 mr-1" />
                    {habit.frequency}
                  </span>
                  <span className="flex items-center">
                    <Award className="w-3 h-3 mr-1" />
                    {habit.streak} day streak
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Coach Chat */}
      <div className="bg-dark-surface rounded-xl p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-dark-text flex items-center">
            <MessageCircle className="w-6 h-6 text-accent mr-2" />
            AI Sleep Coach
          </h2>
          {subscriptionTier === 'free' && (
            <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">Premium Feature</span>
          )}
        </div>
        
        {subscriptionTier !== 'free' ? (
          <div className="space-y-4">
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-dark-text-secondary text-sm mb-2">AI Coach</p>
              <p className="text-dark-text">
                Great job on maintaining your screen-free habit! I notice you're struggling with consistency on meditation. 
                Would you like me to suggest some shorter 5-minute sessions to start?
              </p>
            </div>
            
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Ask your sleep coach anything..."
                className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-dark-text placeholder-gray-400 focus:border-primary focus:outline-none"
              />
              <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                Send
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <MessageCircle className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-dark-text mb-2">Get Personalized Coaching</h3>
            <p className="text-dark-text-secondary mb-6">
              Chat with our AI sleep coach for personalized advice and habit recommendations
            </p>
            <button
              onClick={onUpgrade}
              className="bg-accent text-white px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors"
            >
              Upgrade to Premium
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HabitsCoaching;
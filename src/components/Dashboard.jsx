import React from 'react';
import { Moon, Activity, TrendingUp, Clock, Brain } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const sleepData = [
    { day: 'Mon', hours: 7.5 },
    { day: 'Tue', hours: 6.8 },
    { day: 'Wed', hours: 8.2 },
    { day: 'Thu', hours: 7.1 },
    { day: 'Fri', hours: 6.5 },
    { day: 'Sat', hours: 8.8 },
    { day: 'Sun', hours: 7.9 },
  ];

  const stats = [
    {
      label: 'Last Night',
      value: '7h 45m',
      icon: Moon,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      label: 'Sleep Score',
      value: '87/100',
      icon: TrendingUp,
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
    {
      label: 'Weekly Avg',
      value: '7h 24m',
      icon: Clock,
      color: 'text-blue-400',
      bg: 'bg-blue-400/10',
    },
    {
      label: 'Deep Sleep',
      value: '2h 15m',
      icon: Brain,
      color: 'text-purple-400',
      bg: 'bg-purple-400/10',
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text mb-2">Good evening! 🌙</h1>
        <p className="text-dark-text-secondary">Here's your sleep overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-dark-surface rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-dark-text mb-1">{stat.value}</h3>
              <p className="text-dark-text-secondary text-sm">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Sleep Trend Chart */}
      <div className="bg-dark-surface rounded-xl p-6 border border-gray-700 mb-8">
        <h2 className="text-xl font-semibold text-dark-text mb-6">Sleep Trend (7 days)</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sleepData}>
              <XAxis 
                dataKey="day" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                domain={[5, 10]}
              />
              <Line 
                type="monotone" 
                dataKey="hours" 
                stroke="hsl(220 70% 55%)" 
                strokeWidth={3}
                dot={{ fill: 'hsl(220 70% 55%)', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-xl p-6 text-white">
          <h3 className="text-xl font-semibold mb-2">Tonight's Soundscape</h3>
          <p className="text-blue-100 mb-4">Rain & Thunder - Recommended for deep sleep</p>
          <button className="bg-white text-primary px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
            Start Session
          </button>
        </div>

        <div className="bg-gradient-to-r from-accent to-green-600 rounded-xl p-6 text-white">
          <h3 className="text-xl font-semibold mb-2">Daily Habits</h3>
          <p className="text-green-100 mb-4">3 of 5 habits completed today</p>
          <button className="bg-white text-accent px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
            View Habits
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
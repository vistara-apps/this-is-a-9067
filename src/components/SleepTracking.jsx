import React, { useState } from 'react';
import { Moon, Sun, Clock, Heart, TrendingUp, Calendar } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from 'recharts';

const SleepTracking = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  
  const weeklyData = [
    { day: 'Mon', deep: 2.1, light: 3.4, rem: 2.0, awake: 0.5 },
    { day: 'Tue', deep: 1.8, light: 3.2, rem: 1.8, awake: 0.2 },
    { day: 'Wed', deep: 2.4, light: 3.8, rem: 2.0, awake: 0.0 },
    { day: 'Thu', deep: 2.0, light: 3.1, rem: 2.0, awake: 0.3 },
    { day: 'Fri', deep: 1.5, light: 3.0, rem: 2.0, awake: 0.5 },
    { day: 'Sat', deep: 2.8, light: 4.0, rem: 2.0, awake: 0.2 },
    { day: 'Sun', deep: 2.5, light: 3.4, rem: 2.0, awake: 0.1 },
  ];

  const sleepMetrics = [
    { label: 'Total Sleep', value: '7h 45m', change: '+15m', icon: Moon, color: 'text-primary' },
    { label: 'Sleep Efficiency', value: '89%', change: '+2%', icon: TrendingUp, color: 'text-accent' },
    { label: 'Deep Sleep', value: '2h 15m', change: '+5m', icon: Heart, color: 'text-purple-400' },
    { label: 'REM Sleep', value: '2h 00m', change: '0m', icon: Sun, color: 'text-yellow-400' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text mb-2">Sleep Tracking</h1>
        <p className="text-dark-text-secondary">Monitor your sleep patterns and quality</p>
      </div>

      {/* Period Selector */}
      <div className="flex space-x-2 mb-8">
        {['week', 'month'].map((period) => (
          <button
            key={period}
            onClick={() => setSelectedPeriod(period)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedPeriod === period
                ? 'bg-primary text-white'
                : 'bg-dark-surface text-dark-text-secondary hover:text-dark-text border border-gray-700'
            }`}
          >
            {period === 'week' ? 'This Week' : 'This Month'}
          </button>
        ))}
      </div>

      {/* Sleep Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {sleepMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="bg-dark-surface rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <Icon className={`w-6 h-6 ${metric.color}`} />
                <span className={`text-sm font-medium ${
                  metric.change.startsWith('+') ? 'text-green-400' : 
                  metric.change === '0m' ? 'text-gray-400' : 'text-red-400'
                }`}>
                  {metric.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-dark-text mb-1">{metric.value}</h3>
              <p className="text-dark-text-secondary text-sm">{metric.label}</p>
            </div>
          );
        })}
      </div>

      {/* Sleep Stages Chart */}
      <div className="bg-dark-surface rounded-xl p-6 border border-gray-700 mb-8">
        <h2 className="text-xl font-semibold text-dark-text mb-6">Sleep Stages Breakdown</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyData}>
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
              />
              <Area
                type="monotone"
                dataKey="deep"
                stackId="1"
                stroke="hsl(270 70% 55%)"
                fill="hsl(270 70% 55%)"
                fillOpacity={0.8}
              />
              <Area
                type="monotone"
                dataKey="light"
                stackId="1"
                stroke="hsl(220 70% 55%)"
                fill="hsl(220 70% 55%)"
                fillOpacity={0.8}
              />
              <Area
                type="monotone"
                dataKey="rem"
                stackId="1"
                stroke="hsl(45 70% 55%)"
                fill="hsl(45 70% 55%)"
                fillOpacity={0.8}
              />
              <Area
                type="monotone"
                dataKey="awake"
                stackId="1"
                stroke="hsl(0 70% 55%)"
                fill="hsl(0 70% 55%)"
                fillOpacity={0.8}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap gap-4 mt-4">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-purple-500 rounded mr-2"></div>
            <span className="text-sm text-dark-text-secondary">Deep Sleep</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-primary rounded mr-2"></div>
            <span className="text-sm text-dark-text-secondary">Light Sleep</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-500 rounded mr-2"></div>
            <span className="text-sm text-dark-text-secondary">REM Sleep</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
            <span className="text-sm text-dark-text-secondary">Awake</span>
          </div>
        </div>
      </div>

      {/* Sleep Schedule */}
      <div className="bg-dark-surface rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-semibold text-dark-text mb-6">Sleep Schedule</h2>
        <div className="space-y-4">
          {weeklyData.map((day, index) => {
            const totalSleep = day.deep + day.light + day.rem;
            const bedtime = new Date();
            bedtime.setHours(23, 30 - index * 15, 0, 0);
            const wakeTime = new Date(bedtime.getTime() + totalSleep * 60 * 60 * 1000);
            
            return (
              <div key={day.day} className="flex items-center justify-between py-3 border-b border-gray-700 last:border-0">
                <div className="flex items-center space-x-4">
                  <span className="w-12 text-dark-text-secondary font-medium">{day.day}</span>
                  <div className="flex items-center space-x-2">
                    <Moon className="w-4 h-4 text-primary" />
                    <span className="text-dark-text text-sm">
                      {bedtime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Sun className="w-4 h-4 text-yellow-400" />
                    <span className="text-dark-text text-sm">
                      {wakeTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-dark-text font-medium">{totalSleep.toFixed(1)}h</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SleepTracking;
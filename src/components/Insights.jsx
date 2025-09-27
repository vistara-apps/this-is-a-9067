import React, { useState } from 'react';
import { TrendingUp, Calendar, Brain, Heart, Moon, Sun, BarChart3, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const Insights = ({ subscriptionTier, onUpgrade }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('quality');

  const sleepTrends = [
    { date: '2024-01-01', quality: 85, duration: 7.5, efficiency: 89, deepSleep: 2.1 },
    { date: '2024-01-02', quality: 78, duration: 6.8, efficiency: 82, deepSleep: 1.8 },
    { date: '2024-01-03', quality: 92, duration: 8.2, efficiency: 94, deepSleep: 2.4 },
    { date: '2024-01-04', quality: 81, duration: 7.1, efficiency: 86, deepSleep: 2.0 },
    { date: '2024-01-05', quality: 74, duration: 6.5, efficiency: 78, deepSleep: 1.5 },
    { date: '2024-01-06', quality: 88, duration: 8.8, efficiency: 91, deepSleep: 2.8 },
    { date: '2024-01-07', quality: 86, duration: 7.9, efficiency: 88, deepSleep: 2.5 },
  ];

  const sleepPatterns = [
    { factor: 'Room Temperature', score: 85 },
    { factor: 'Exercise', score: 78 },
    { factor: 'Caffeine Timing', score: 92 },
    { factor: 'Screen Time', score: 81 },
    { factor: 'Stress Level', score: 74 },
    { factor: 'Bedtime Consistency', score: 88 },
  ];

  const weeklyStats = [
    { metric: 'Sleep Quality', value: 85, change: '+5%', trend: 'up' },
    { metric: 'Avg Duration', value: '7h 24m', change: '+12m', trend: 'up' },
    { metric: 'Sleep Efficiency', value: '87%', change: '+3%', trend: 'up' },
    { metric: 'Deep Sleep', value: '2h 15m', change: '-5m', trend: 'down' },
  ];

  const predictions = [
    {
      title: 'Optimal Bedtime Tonight',
      value: '10:30 PM',
      confidence: '94%',
      reasoning: 'Based on your circadian rhythm and recent sleep patterns'
    },
    {
      title: 'Expected Sleep Quality',
      value: '88/100',
      confidence: '87%',
      reasoning: 'Room temperature is optimal and you completed your evening routine'
    },
    {
      title: 'Wake Up Recommendation',
      value: '6:15 AM',
      confidence: '91%',
      reasoning: 'Aligns with your natural sleep cycles for refreshed awakening'
    }
  ];

  const getMetricData = () => {
    return sleepTrends.map(day => ({
      ...day,
      date: new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }));
  };

  const getMetricColor = () => {
    switch (selectedMetric) {
      case 'quality': return 'hsl(220 70% 55%)';
      case 'duration': return 'hsl(170 70% 45%)';
      case 'efficiency': return 'hsl(45 70% 55%)';
      case 'deepSleep': return 'hsl(270 70% 55%)';
      default: return 'hsl(220 70% 55%)';
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text mb-2">Sleep Insights</h1>
        <p className="text-dark-text-secondary">AI-powered analysis of your sleep patterns</p>
      </div>

      {/* Period Selector */}
      <div className="flex space-x-2 mb-8">
        {['week', 'month', 'quarter'].map((period) => (
          <button
            key={period}
            onClick={() => setSelectedPeriod(period)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedPeriod === period
                ? 'bg-primary text-white'
                : 'bg-dark-surface text-dark-text-secondary hover:text-dark-text border border-gray-700'
            }`}
          >
            {period.charAt(0).toUpperCase() + period.slice(1)}
          </button>
        ))}
      </div>

      {/* Weekly Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {weeklyStats.map((stat, index) => (
          <div key={index} className="bg-dark-surface rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <span className={`text-sm font-medium ${
                stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}>
                {stat.change}
              </span>
              <TrendingUp className={`w-5 h-5 ${
                stat.trend === 'up' ? 'text-green-400' : 'text-red-400 rotate-180'
              }`} />
            </div>
            <h3 className="text-2xl font-bold text-dark-text mb-1">{stat.value}</h3>
            <p className="text-dark-text-secondary text-sm">{stat.metric}</p>
          </div>
        ))}
      </div>

      {/* Sleep Trends Chart */}
      <div className="bg-dark-surface rounded-xl p-6 border border-gray-700 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-dark-text">Sleep Trends</h2>
          <div className="flex space-x-2">
            {['quality', 'duration', 'efficiency', 'deepSleep'].map((metric) => (
              <button
                key={metric}
                onClick={() => setSelectedMetric(metric)}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  selectedMetric === metric
                    ? 'bg-primary text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {metric === 'deepSleep' ? 'Deep Sleep' : metric.charAt(0).toUpperCase() + metric.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={getMetricData()}>
              <XAxis 
                dataKey="date" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12 }}
              />
              <Line 
                type="monotone" 
                dataKey={selectedMetric} 
                stroke={getMetricColor()} 
                strokeWidth={3}
                dot={{ fill: getMetricColor(), strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Sleep Pattern Analysis */}
        <div className="bg-dark-surface rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-semibold text-dark-text mb-6 flex items-center">
            <Brain className="w-6 h-6 text-accent mr-2" />
            Sleep Factor Analysis
          </h2>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={sleepPatterns}>
                <PolarGrid stroke="#374151" />
                <PolarAngleAxis 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  className="text-xs"
                />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 100]} 
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="hsl(170 70% 45%)"
                  fill="hsl(170 70% 45%)"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Predictions */}
        <div className="bg-dark-surface rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-dark-text flex items-center">
              <Target className="w-6 h-6 text-primary mr-2" />
              AI Predictions
            </h2>
            {subscriptionTier === 'free' && (
              <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">Pro Feature</span>
            )}
          </div>
          
          {subscriptionTier === 'pro' ? (
            <div className="space-y-4">
              {predictions.map((prediction, index) => (
                <div key={index} className="p-4 bg-gray-800 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-dark-text">{prediction.title}</h3>
                    <span className="text-accent text-lg font-bold">{prediction.value}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <p className="text-dark-text-secondary">{prediction.reasoning}</p>
                    <span className="text-green-400 font-medium">{prediction.confidence}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Target className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-dark-text mb-2">Advanced Predictions</h3>
              <p className="text-dark-text-secondary mb-6">
                Get AI-powered predictions for optimal sleep timing and quality
              </p>
              <button
                onClick={onUpgrade}
                className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
              >
                Upgrade to Pro
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Personalized Recommendations */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4 flex items-center">
          <BarChart3 className="w-7 h-7 mr-3" />
          This Week's Key Insights
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white/10 rounded-lg p-4">
            <h3 className="font-semibold mb-2">🎯 Sleep Consistency</h3>
            <p className="text-white/90 text-sm">
              Your sleep quality improves by 15% when you go to bed within 30 minutes of your target time.
            </p>
          </div>
          
          <div className="bg-white/10 rounded-lg p-4">
            <h3 className="font-semibold mb-2">🌡️ Temperature Impact</h3>
            <p className="text-white/90 text-sm">
              Maintaining 67°F room temperature correlates with 22% better deep sleep.
            </p>
          </div>
          
          <div className="bg-white/10 rounded-lg p-4">
            <h3 className="font-semibold mb-2">📱 Screen Time Effect</h3>
            <p className="text-white/90 text-sm">
              You fall asleep 18 minutes faster on nights with no screen time 2 hours before bed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
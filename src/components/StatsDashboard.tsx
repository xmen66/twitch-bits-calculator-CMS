import React, { useState } from 'react';
import { Search, TrendingUp, Users, DollarSign, Gem } from 'lucide-react';
import { motion } from 'framer-motion';

export const StatsDashboard: React.FC = () => {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<any>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) return;

    setLoading(true);
    // Mock API call
    setTimeout(() => {
      setStats({
        username,
        totalBits: Math.floor(Math.random() * 1000000) + 50000,
        subscribers: Math.floor(Math.random() * 5000) + 100,
        monthlyRevenue: Math.floor(Math.random() * 10000) + 500,
        followers: Math.floor(Math.random() * 500000) + 10000,
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="glass-card p-6 md:p-8 w-full max-w-4xl mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <TrendingUp className="text-twitch-accent w-8 h-8" />
        <h2 className="text-2xl font-bold">Streamer Stats Estimator</h2>
      </div>

      <form onSubmit={handleSearch} className="mb-8 relative">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter Twitch Username"
              className="w-full bg-twitch-bg border border-white/10 rounded-lg py-3 px-4 pl-10 focus:outline-none focus:border-twitch-accent transition-colors"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-twitch-accent hover:bg-twitch-accent/90 text-white px-6 py-3 rounded-lg font-medium transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>
      </form>

      {stats && !loading && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="bg-twitch-bg p-4 rounded-xl border border-white/5 hover:border-twitch-accent/50 transition-colors group">
            <div className="flex items-center space-x-2 text-gray-400 mb-2">
              <Gem className="w-4 h-4 text-twitch-accent" />
              <span className="text-sm">Est. Total Bits</span>
            </div>
            <div className="text-2xl font-bold group-hover:glow-text">
              {stats.totalBits.toLocaleString()}
            </div>
            <div className="text-xs text-green-400 mt-1">
              ≈ ${(stats.totalBits * 0.01).toLocaleString()} USD
            </div>
          </div>

          <div className="bg-twitch-bg p-4 rounded-xl border border-white/5 hover:border-twitch-accent/50 transition-colors group">
            <div className="flex items-center space-x-2 text-gray-400 mb-2">
              <Users className="w-4 h-4 text-blue-400" />
              <span className="text-sm">Est. Subscribers</span>
            </div>
            <div className="text-2xl font-bold group-hover:glow-text">
              {stats.subscribers.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Active Subs
            </div>
          </div>

          <div className="bg-twitch-bg p-4 rounded-xl border border-white/5 hover:border-twitch-accent/50 transition-colors group">
            <div className="flex items-center space-x-2 text-gray-400 mb-2">
              <DollarSign className="w-4 h-4 text-green-400" />
              <span className="text-sm">Est. Monthly Revenue</span>
            </div>
            <div className="text-2xl font-bold text-green-400 group-hover:glow-text">
              ${stats.monthlyRevenue.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Bits + Subs + Ads
            </div>
          </div>
        </motion.div>
      )}

      {!stats && !loading && (
        <div className="text-center py-12 text-gray-500">
          <p>Enter a username to see estimated earnings and stats.</p>
        </div>
      )}
    </div>
  );
};

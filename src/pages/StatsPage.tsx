import React from 'react';
import { StatsDashboard } from '../components/StatsDashboard';

export const StatsPage: React.FC = () => {
  return (
    <div className="space-y-12 pb-12">
      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl md:text-5xl font-bold">Streamer Stats Tracker</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Get estimated earnings and engagement metrics for any Twitch channel.
        </p>
      </div>

      <StatsDashboard />

      <div className="max-w-3xl mx-auto mt-16 text-center">
        <h2 className="text-2xl font-bold mb-6">Why Track Streamer Stats?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="glass-card p-6">
            <h3 className="font-bold text-twitch-accent mb-2">Benchmarking</h3>
            <p className="text-sm text-gray-400">Compare your growth against similar channels to understand your position in the market.</p>
          </div>
          <div className="glass-card p-6">
            <h3 className="font-bold text-twitch-accent mb-2">Goal Setting</h3>
            <p className="text-sm text-gray-400">Set realistic revenue and subscriber goals based on data from successful streamers.</p>
          </div>
          <div className="glass-card p-6">
            <h3 className="font-bold text-twitch-accent mb-2">Trend Analysis</h3>
            <p className="text-sm text-gray-400">Identify what content drives the most Bits and subscriptions.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

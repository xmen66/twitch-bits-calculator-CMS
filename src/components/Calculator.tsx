import React, { useState } from 'react';
import { Copy, Check, DollarSign, Gem } from 'lucide-react';
import { motion } from 'framer-motion';

export const Calculator: React.FC = () => {
  const [bits, setBits] = useState<number | ''>('');
  const [copied, setCopied] = useState(false);

  const usdValue = bits ? (Number(bits) * 0.01).toFixed(2) : '0.00';

  const handleCopy = () => {
    navigator.clipboard.writeText(usdValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card p-6 md:p-8 w-full max-w-2xl mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <Gem className="text-twitch-accent w-8 h-8" />
        <h2 className="text-2xl font-bold">Bits to USD Calculator</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Twitch Bits</label>
          <div className="relative group">
            <input
              type="number"
              value={bits}
              onChange={(e) => setBits(e.target.value === '' ? '' : Number(e.target.value))}
              placeholder="Enter bits amount"
              className="w-full bg-twitch-bg border border-white/10 rounded-lg py-4 px-4 pl-12 text-xl focus:outline-none focus:border-twitch-accent focus:ring-1 focus:ring-twitch-accent transition-all duration-200"
            />
            <Gem className="absolute left-4 top-1/2 -translate-y-1/2 text-twitch-accent w-5 h-5 group-focus-within:text-white transition-colors" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">USD Value</label>
          <div className="relative">
            <div className="w-full bg-twitch-bg/50 border border-white/10 rounded-lg py-4 px-4 pl-12 text-xl text-white font-mono flex items-center justify-between">
              <span>{usdValue}</span>
              <button
                onClick={handleCopy}
                className="p-2 hover:bg-white/10 rounded-md transition-colors active:scale-95"
                title="Copy to clipboard"
              >
                {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5 text-gray-400" />}
              </button>
            </div>
            <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-green-400 w-5 h-5" />
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        key={bits}
        className="mt-6 text-center text-sm text-gray-400"
      >
        {bits ? (
          <p>
            <span className="text-twitch-accent font-bold">{Number(bits).toLocaleString()} Bits</span> is equal to{' '}
            <span className="text-green-400 font-bold">${Number(usdValue).toLocaleString()}</span>
          </p>
        ) : (
          <p>Enter an amount to calculate conversion</p>
        )}
      </motion.div>
      
      <div className="mt-6 pt-6 border-t border-white/5 text-xs text-gray-500 flex justify-between">
        <span>Last Updated: {new Date().toLocaleDateString()}</span>
        <span>Rate: 1 Bit = $0.01</span>
      </div>
    </div>
  );
};

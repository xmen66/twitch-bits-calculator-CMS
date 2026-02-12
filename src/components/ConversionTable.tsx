import React from 'react';

export const ConversionTable: React.FC = () => {
  const conversions = [
    { bits: 100, usd: 1.00 },
    { bits: 500, usd: 5.00 },
    { bits: 1000, usd: 10.00 },
    { bits: 1500, usd: 15.00 },
    { bits: 5000, usd: 50.00 },
    { bits: 10000, usd: 100.00 },
    { bits: 25000, usd: 250.00 },
    { bits: 50000, usd: 500.00 },
    { bits: 100000, usd: 1000.00 },
  ];

  return (
    <div className="glass-card p-6 rounded-xl w-full max-w-xl mx-auto">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span className="w-2 h-6 bg-twitch-accent rounded-full"></span>
        Bits to USD Conversion Table
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-gray-400 text-sm">
              <th className="py-3 px-4 font-medium">Twitch Bits</th>
              <th className="py-3 px-4 font-medium">USD Value</th>
            </tr>
          </thead>
          <tbody>
            {conversions.map((row, index) => (
              <tr 
                key={row.bits} 
                className={`border-b border-white/5 hover:bg-white/5 transition-colors ${index % 2 === 0 ? 'bg-white/[0.02]' : ''}`}
              >
                <td className="py-3 px-4 font-bold text-twitch-accent">{row.bits.toLocaleString()} Bits</td>
                <td className="py-3 px-4 font-mono text-green-400">${row.usd.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-gray-500 text-center">
        *Values represent streamer earnings (1 Bit = $0.01). Purchase costs for viewers may vary.
      </p>
    </div>
  );
};

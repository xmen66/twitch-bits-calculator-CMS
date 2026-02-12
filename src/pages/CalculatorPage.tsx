import React from 'react';
import { Calculator } from '../components/Calculator';
import { ConversionTable } from '../components/ConversionTable';

export const CalculatorPage: React.FC = () => {
  return (
    <div className="space-y-12 pb-12">
      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl md:text-5xl font-bold">Twitch Bits Calculator</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Instantly convert Twitch Bits to USD. See exactly how much your favorite streamer receives.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div>
          <Calculator />
          <div className="mt-8 glass-card p-6">
            <h3 className="text-xl font-bold mb-4">How it works</h3>
            <p className="text-gray-400 mb-4">
              Twitch Bits are a virtual currency used to Cheer for streamers. When a viewer Cheers, the streamer receives $0.01 for every Bit used.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-400 text-sm">
              <li>1 Bit = $0.01</li>
              <li>100 Bits = $1.00</li>
              <li>10,000 Bits = $100.00</li>
            </ul>
          </div>
        </div>
        
        <div>
          <ConversionTable />
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-12 space-y-8">
        <article className="prose prose-invert prose-lg max-w-none">
          <h2>Understanding Twitch Bit Revenue</h2>
          <p>
            For streamers, the math is simple: 1 Bit equals 1 cent. However, for viewers, the cost is higher. Twitch sells Bits in bundles, and the price includes a markup to cover payment processing and platform fees. This means that while a streamer gets $1.00 from 100 Bits, the viewer might pay around $1.40 for those same Bits.
          </p>
          
          <h3>Why Use Bits Instead of Donations?</h3>
          <p>
            While direct donations (tips) often give the streamer a larger cut of the viewer's payment, Bits offer several advantages:
          </p>
          <ul>
            <li><strong>Integration:</strong> Bits show up as animated emotes in chat.</li>
            <li><strong>Badges:</strong> Viewers earn special chat badges for cheering certain amounts.</li>
            <li><strong>Safety:</strong> Bits are protected from chargebacks, which is a major risk with PayPal donations.</li>
            <li><strong>Hype Trains:</strong> Cheering Bits contributes to Hype Trains, unlocking emotes for the whole community.</li>
          </ul>
        </article>

        <div className="glass-card p-8 rounded-xl">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-2 text-twitch-accent">Does Twitch take a cut of Bits?</h3>
              <p className="text-gray-400">Twitch takes its cut when the viewer <em>buys</em> the Bits. When the viewer uses them to Cheer, the streamer gets the full 1 cent per Bit.</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2 text-twitch-accent">What is the minimum payout?</h3>
              <p className="text-gray-400">The payout threshold for most Twitch Affiliates and Partners is $50.</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2 text-twitch-accent">Can I cash out Bits immediately?</h3>
              <p className="text-gray-400">No, earnings from Bits are added to your monthly payout balance. You receive the funds around the 15th of the following month, provided you meet the threshold.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

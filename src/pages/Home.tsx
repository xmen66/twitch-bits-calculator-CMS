import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator } from '../components/Calculator';
import { StatsDashboard } from '../components/StatsDashboard';
import { ConversionTable } from '../components/ConversionTable';
import { blogs } from '../data/blogs';
import { ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { SEO } from '../components/SEO';

export const Home: React.FC = () => {
  const featuredBlogs = blogs.slice(0, 3);
  const faqs = [
    { q: "How much is 100 Bits worth?", a: "100 Bits is exactly $1.00 USD for the streamer. Viewers pay slightly more (~$1.40) to cover transaction fees." },
    { q: "How do streamers get paid?", a: "Streamers receive payouts once their accrued earnings reach $50 ($100 for some methods). Payouts are made around the 15th of the following month." },
    { q: "Are Bits better than donations?", a: "Bits are integrated directly into Twitch, offer chargeback protection for streamers, and contribute to Hype Trains. Donations (via PayPal/StreamElements) often have lower fees but higher chargeback risks." },
    { q: "Can I earn Bits for free?", a: "Yes, viewers in some regions can earn bits by watching short interactive ads (Ads for Bits)." }
  ];

  return (
    <div className="space-y-20 pb-20">
      <SEO 
        title="Home" 
        description="Master your Twitch earnings with our Bits Calculator, Streamer Stats Dashboard, and expert guides." 
      />
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12 md:py-20 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-twitch-accent/20 blur-[100px] rounded-full -z-10 pointer-events-none"></div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight"
        >
          Master Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-twitch-accent to-purple-400">Twitch Earnings</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-gray-400 max-w-2xl mx-auto"
        >
          The ultimate toolkit for streamers. Calculate Bits, track stats, and learn how to maximize your revenue with our expert guides.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4 pt-4"
        >
          <Link to="/calculator" className="bg-twitch-accent hover:bg-twitch-accent/90 text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 shadow-lg shadow-twitch-accent/25">
            Use Calculator
          </Link>
          <Link to="/blog" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 backdrop-blur-sm">
            Read Guides
          </Link>
        </motion.div>
      </section>

      {/* Tools Section */}
      <section id="tools" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Bits Calculator</h2>
            <Link to="/calculator" className="text-twitch-accent text-sm hover:underline">Full Page &rarr;</Link>
          </div>
          <Calculator />
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Conversion Table</h2>
            <Link to="/calculator" className="text-twitch-accent text-sm hover:underline">View All &rarr;</Link>
          </div>
          <ConversionTable />
        </div>
      </section>

      {/* Stats Preview */}
      <section className="bg-gradient-to-b from-transparent to-twitch-card/30 p-8 rounded-3xl border border-white/5">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4">Streamer Stats Dashboard</h2>
          <p className="text-gray-400">Analyze any channel's estimated earnings and engagement metrics instantly.</p>
        </div>
        <StatsDashboard />
      </section>

      {/* Featured Blogs */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Latest Guides</h2>
          <Link to="/blog" className="text-twitch-accent hover:text-white transition-colors flex items-center gap-1">
            View all 30+ guides <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredBlogs.map((blog) => (
            <Link key={blog.id} to={`/blog/${blog.slug}`} className="group">
              <article className="glass-card p-6 h-full hover:border-twitch-accent/50 transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-2 text-xs text-twitch-accent font-mono mb-3">
                  <Star className="w-3 h-3 fill-current" />
                  {blog.category}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-twitch-accent transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  {blog.excerpt}
                </p>
                <div className="text-xs text-gray-500 mt-auto flex items-center justify-between">
                  <span>{new Date(blog.date).toLocaleDateString()}</span>
                  <span>{blog.readTime}</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass-card p-6 rounded-xl">
              <h3 className="text-lg font-bold mb-2 text-white flex items-center gap-2">
                <span className="text-twitch-accent">Q.</span> {faq.q}
              </h3>
              <p className="text-gray-400 pl-6 border-l-2 border-white/10 ml-1">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

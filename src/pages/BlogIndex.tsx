import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogs } from '../data/blogs';
import { Search, Star } from 'lucide-react';

export const BlogIndex: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleCount, setVisibleCount] = useState(9);

  const filteredBlogs = blogs.filter(blog => 
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const visibleBlogs = filteredBlogs.slice(0, visibleCount);

  return (
    <div className="space-y-12 pb-12">
      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl md:text-5xl font-bold">Guides & Resources</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Deep dives into Twitch monetization, strategy, and growth.
        </p>
        
        <div className="max-w-md mx-auto relative mt-8">
          <input
            type="text"
            placeholder="Search guides..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-twitch-card border border-white/10 rounded-full py-3 px-6 pl-12 focus:outline-none focus:border-twitch-accent transition-colors"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {visibleBlogs.map((blog) => (
          <Link key={blog.id} to={`/blog/${blog.slug}`} className="group h-full">
            <article className="glass-card p-6 h-full flex flex-col hover:border-twitch-accent/50 transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-2 text-xs text-twitch-accent font-mono mb-3">
                <Star className="w-3 h-3 fill-current" />
                {blog.category}
              </div>
              <h2 className="text-xl font-bold mb-3 group-hover:text-twitch-accent transition-colors">
                {blog.title}
              </h2>
              <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">
                {blog.excerpt}
              </p>
              <div className="text-xs text-gray-500 pt-4 border-t border-white/5 flex items-center justify-between">
                <span>{new Date(blog.date).toLocaleDateString()}</span>
                <span>{blog.readTime}</span>
              </div>
            </article>
          </Link>
        ))}
      </div>

      {visibleCount < filteredBlogs.length && (
        <div className="text-center pt-8">
          <button
            onClick={() => setVisibleCount(prev => prev + 9)}
            className="bg-white/5 hover:bg-white/10 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Load More Guides
          </button>
        </div>
      )}

      {filteredBlogs.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p>No guides found matching your search.</p>
        </div>
      )}
    </div>
  );
};

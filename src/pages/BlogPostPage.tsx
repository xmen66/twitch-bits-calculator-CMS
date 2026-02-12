import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogs } from '../data/blogs';
import { ArrowLeft, Calendar, Clock, Twitter, Facebook, Link as LinkIcon, List } from 'lucide-react';
import { Calculator } from '../components/Calculator';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const blog = blogs.find(b => b.slug === slug);
  const [headings, setHeadings] = useState<{ id: string; text: string; level: number }[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (blog) {
      // Parse headings from content string (simple regex approach for demo)
      const matches = blog.content.matchAll(/<h([2-3])>(.*?)<\/h\1>/g);
      const extracted = Array.from(matches).map((match, index) => {
        const id = `heading-${index}`;
        return { id, text: match[2], level: parseInt(match[1]) };
      });
      setHeadings(extracted);
    }
  }, [blog]);

  if (!blog) {
    return (
      <div className="text-center py-20 min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Guide Not Found</h1>
        <p className="text-gray-400 mb-8">The article you are looking for might have been moved or deleted.</p>
        <Link to="/blog" className="bg-twitch-accent hover:bg-twitch-accent/90 text-white px-6 py-3 rounded-lg font-bold transition-colors">
          Back to Guides
        </Link>
      </div>
    );
  }

  // Inject IDs into content
  const contentWithIds = blog.content.replace(/<h([2-3])>(.*?)<\/h\1>/g, (_, level, text) => {
    // Find the index by text match - simple but effective for this scale
    const found = headings.find(h => h.text === text);
    const id = found ? found.id : `heading-${Math.random().toString(36).substr(2, 9)}`;
    return `<h${level} id="${id}">${text}</h${level}>`;
  });

  return (
    <div className="max-w-7xl mx-auto pb-20 px-4 sm:px-6 lg:px-8">
      <Link to="/blog" className="inline-flex items-center text-sm text-gray-400 hover:text-twitch-accent mb-8 transition-colors group pt-8">
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Guides
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Content */}
        <article className="lg:col-span-8">
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="bg-twitch-accent text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">
                {blog.category}
              </span>
              {blog.tags?.map(tag => (
                <span key={tag} className="bg-white/5 text-gray-400 px-3 py-1 rounded text-xs border border-white/10">
                  #{tag}
                </span>
              ))}
            </div>
            
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              {blog.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 border-b border-white/10 pb-8">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-twitch-accent" />
                <span>{new Date(blog.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-twitch-accent" />
                <span>{blog.readTime}</span>
              </div>
              <div className="flex-grow"></div>
              <div className="flex gap-2">
                <button className="p-2 bg-white/5 hover:bg-twitch-accent hover:text-white rounded-full transition-colors" title="Share on Twitter">
                  <Twitter className="w-4 h-4" />
                </button>
                <button className="p-2 bg-white/5 hover:bg-[#1877f2] hover:text-white rounded-full transition-colors" title="Share on Facebook">
                  <Facebook className="w-4 h-4" />
                </button>
                <button className="p-2 bg-white/5 hover:bg-gray-600 hover:text-white rounded-full transition-colors" title="Copy Link">
                  <LinkIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          <div 
            className="prose prose-invert prose-lg max-w-none 
              prose-headings:text-white prose-headings:font-bold prose-headings:scroll-mt-24
              prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2
              prose-h3:text-2xl prose-h3:mt-8 prose-h3:text-twitch-accent
              prose-p:text-gray-300 prose-p:leading-relaxed
              prose-a:text-twitch-accent prose-a:no-underline hover:prose-a:underline
              prose-strong:text-white prose-strong:font-bold
              prose-ul:my-6 prose-li:marker:text-twitch-accent
              prose-blockquote:border-l-4 prose-blockquote:border-twitch-accent prose-blockquote:bg-white/5 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:not-italic prose-blockquote:rounded-r-lg"
            dangerouslySetInnerHTML={{ __html: contentWithIds }} 
          />
          
          {/* Inject Calculator for relevant blogs */}
          {(blog.slug.includes('calculator') || blog.slug.includes('convert') || blog.slug.includes('bits-work')) && (
            <div className="my-16 not-prose bg-twitch-card/30 p-1 rounded-2xl border border-white/5">
              <div className="bg-twitch-bg rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-6 text-center">Try Our Calculator</h3>
                <Calculator />
              </div>
            </div>
          )}

          {/* Author Box */}
          <div className="mt-16 p-8 bg-twitch-card rounded-xl border border-white/5 flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-twitch-accent to-purple-400 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-twitch-accent/20 flex-shrink-0">
              SB
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold text-white mb-2">StreamBits Editor</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Dedicated to helping streamers maximize their potential. We break down the complex world of Twitch monetization into actionable guides.
              </p>
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 space-y-8">
          <div className="sticky top-24 space-y-8">
            {headings.length > 0 && (
              <div className="glass-card p-6 rounded-xl border-l-4 border-twitch-accent">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
                  <List className="w-5 h-5 text-twitch-accent" />
                  Table of Contents
                </h3>
                <nav className="space-y-1">
                  {headings.map((heading) => (
                    <button
                      key={heading.id}
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.getElementById(heading.id);
                        if (element) {
                          const headerOffset = 100;
                          const elementPosition = element.getBoundingClientRect().top;
                          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                          window.scrollTo({
                            top: offsetPosition,
                            behavior: "smooth"
                          });
                        }
                      }}
                      className={`block text-left w-full text-sm py-1.5 transition-colors hover:text-twitch-accent ${
                        heading.level === 3 ? 'pl-4 text-gray-500' : 'text-gray-300 font-medium'
                      }`}
                    >
                      {heading.text}
                    </button>
                  ))}
                </nav>
              </div>
            )}

            {/* Newsletter / CTA */}
            <div className="bg-gradient-to-br from-twitch-accent to-purple-700 p-6 rounded-xl shadow-lg text-center">
              <h3 className="font-bold text-white text-xl mb-2">Level Up Your Stream</h3>
              <p className="text-white/80 text-sm mb-4">Get the latest tips and earnings strategies delivered to your inbox.</p>
              <div className="space-y-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-white/20 border border-white/30 text-white placeholder:text-white/60 rounded px-4 py-2 focus:outline-none focus:bg-white/30 transition-colors"
                />
                <button className="w-full bg-white text-twitch-accent font-bold py-2 rounded hover:bg-gray-100 transition-colors">
                  Subscribe Free
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Read Next Section */}
      <div className="mt-20 pt-10 border-t border-white/10">
        <h3 className="text-2xl font-bold mb-8 flex items-center gap-2 text-white">
          <span className="w-2 h-8 bg-twitch-accent rounded-full"></span>
          Continue Reading
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs
            .filter(b => b.id !== blog.id)
            .slice(0, 3)
            .map(b => (
              <Link key={b.id} to={`/blog/${b.slug}`} className="group h-full">
                <div className="glass-card p-6 h-full flex flex-col hover:border-twitch-accent/50 transition-all duration-300 hover:-translate-y-1">
                  <div className="text-xs font-mono text-twitch-accent mb-3 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-twitch-accent"></span>
                    {b.category}
                  </div>
                  <h4 className="font-bold text-lg mb-3 text-white group-hover:text-twitch-accent transition-colors line-clamp-2">
                    {b.title}
                  </h4>
                  <p className="text-sm text-gray-400 line-clamp-3 mb-4 flex-grow">{b.excerpt}</p>
                  <div className="text-xs text-gray-500 pt-4 border-t border-white/5 flex justify-between">
                    <span>{new Date(b.date).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {b.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
};

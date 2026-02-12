import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Github, Twitter, Twitch } from 'lucide-react';
import { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Calculator', path: '/calculator' },
    { name: 'Stats', path: '/stats' },
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-twitch-bg text-twitch-text font-sans selection:bg-twitch-accent selection:text-white overflow-x-hidden">
      <header className="fixed top-0 w-full z-50 glass-card border-b border-white/5 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-twitch-accent rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Twitch className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight group-hover:text-twitch-accent transition-colors">StreamBits</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-twitch-accent ${
                    location.pathname === link.path ? 'text-twitch-accent' : 'text-gray-400'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-400 hover:text-white p-2"
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden glass-card border-t border-white/5 absolute w-full left-0 top-16 p-4">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-lg font-medium px-4 py-2 rounded-lg hover:bg-white/5 ${
                    location.pathname === link.path ? 'text-twitch-accent' : 'text-gray-400'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {children}
      </main>

      <footer className="border-t border-white/5 mt-20 bg-twitch-card/50">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-6 h-6 bg-twitch-accent rounded flex items-center justify-center">
                  <Twitch className="text-white w-3 h-3" />
                </div>
                <span className="font-bold text-lg">StreamBits</span>
              </div>
              <p className="text-gray-400 text-sm max-w-md">
                Your ultimate resource for Twitch earnings, analytics, and growth strategies. 
                Helping streamers monetize their passion since 2024.
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/calculator" className="hover:text-twitch-accent">Bits Calculator</Link></li>
                <li><Link to="/stats" className="hover:text-twitch-accent">Streamer Stats</Link></li>
                <li><Link to="/blog" className="hover:text-twitch-accent">Guides & Tips</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="#" className="hover:text-twitch-accent">Privacy Policy</Link></li>
                <li><Link to="#" className="hover:text-twitch-accent">Terms of Service</Link></li>
                <li><Link to="#" className="hover:text-twitch-accent">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} StreamBits. All rights reserved. Not affiliated with Twitch Interactive, Inc.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Github className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

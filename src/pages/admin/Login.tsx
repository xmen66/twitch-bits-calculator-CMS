import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../lib/store';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Twitch } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = db.login(email, password);
    if (user) {
      navigate('/admin');
    } else {
      setError('Invalid credentials. Try admin@example.com / password');
    }
  };

  return (
    <div className="min-h-screen bg-twitch-bg flex items-center justify-center p-4">
      <div className="glass-card w-full max-w-md p-8 border border-white/10">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-twitch-accent rounded-xl flex items-center justify-center mb-4">
            <Twitch className="text-white w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-white">Admin Login</h1>
          <p className="text-gray-400 text-sm mt-2">Sign in to manage your blog</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <div className="text-red-400 text-sm bg-red-400/10 p-3 rounded-md border border-red-400/20">
              {error}
            </div>
          )}

          <Button type="submit" className="w-full">
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
};

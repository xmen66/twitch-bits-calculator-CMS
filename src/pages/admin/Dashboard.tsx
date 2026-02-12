import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { db, Post } from '../../lib/store';
import { Button } from '../../components/ui/Button';
import { Plus, Edit, Trash2 } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    setPosts(db.getPosts());
  }, []);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this post?')) {
      db.deletePost(id);
      setPosts(db.getPosts());
    }
  };

  const stats = {
    total: posts.length,
    published: posts.filter(p => p.status === 'published').length,
    drafts: posts.filter(p => p.status === 'draft').length
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400">Overview of your blog content.</p>
        </div>
        <Link to="/admin/posts/create">
          <Button className="gap-2">
            <Plus className="w-4 h-4" /> New Post
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-l-4 border-twitch-accent">
          <h3 className="text-gray-400 text-sm font-medium">Total Posts</h3>
          <p className="text-3xl font-bold text-white mt-2">{stats.total}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-green-500">
          <h3 className="text-gray-400 text-sm font-medium">Published</h3>
          <p className="text-3xl font-bold text-white mt-2">{stats.published}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-yellow-500">
          <h3 className="text-gray-400 text-sm font-medium">Drafts</h3>
          <p className="text-3xl font-bold text-white mt-2">{stats.drafts}</p>
        </div>
      </div>

      {/* Recent Posts Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-white/5">
          <h2 className="text-xl font-bold text-white">Recent Posts</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-gray-400 text-sm">
                <th className="p-4 font-medium">Title</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {posts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-500">
                    No posts found. Create your first post!
                  </td>
                </tr>
              ) : (
                posts.map(post => (
                  <tr key={post.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <div className="font-medium text-white">{post.title}</div>
                      <div className="text-xs text-gray-500">{post.slug}</div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        post.status === 'published' ? 'bg-green-500/10 text-green-500' :
                        post.status === 'draft' ? 'bg-yellow-500/10 text-yellow-500' :
                        'bg-blue-500/10 text-blue-500'
                      }`}>
                        {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-400">
                      {new Date(post.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <Link to={`/admin/posts/edit/${post.id}`}>
                        <Button variant="ghost" size="icon" title="Edit">
                          <Edit className="w-4 h-4 text-blue-400" />
                        </Button>
                      </Link>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDelete(post.id)}
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

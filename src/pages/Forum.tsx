import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { API_CONFIG } from '@/config/api';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

interface ForumPost {
  _id: string;
  user: { _id: string; username: string; email: string };
  content: string;
  createdAt: string;
}

const Forum: React.FC = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [newPost, setNewPost] = useState('');
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/forum/posts`);
      if (!res.ok) throw new Error('Failed to fetch posts');
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      toast.error('Failed to load forum posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id || !newPost.trim()) return;
    setPosting(true);
    try {
      const res = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/forum/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, content: newPost }),
      });
      if (!res.ok) throw new Error('Failed to post');
      setNewPost('');
      fetchPosts();
      toast.success('Posted!');
    } catch (err) {
      toast.error('Failed to post');
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="flex-grow py-8 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Farmer Forum</h1>
        <form onSubmit={handlePost} className="flex gap-2 mb-6">
          <Input
            value={newPost}
            onChange={e => setNewPost(e.target.value)}
            placeholder="Share your thoughts or ask a question..."
            disabled={posting}
          />
          <Button type="submit" disabled={posting || !user?.id || !newPost.trim()}>
            {posting ? 'Posting...' : 'Post'}
          </Button>
        </form>
        {loading ? (
          <div>Loading posts...</div>
        ) : posts.length === 0 ? (
          <div className="text-gray-500">No posts yet. Be the first to post!</div>
        ) : (
          <div className="space-y-4">
            {posts.map(post => (
              <div key={post._id} className="bg-white rounded-lg shadow-sm p-4">
                <div className="text-gray-800 mb-2">{post.content}</div>
                <div className="text-xs text-gray-500">
                  By {post.user?.username || post.user?.email || 'User'} on {new Date(post.createdAt).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Forum; 
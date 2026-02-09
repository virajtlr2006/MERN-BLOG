import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function MyPosts() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail');

  useEffect(() => {
    if (!userEmail) {
      navigate('/login');
      return;
    }
    fetchMyPosts();
  }, []);

  const fetchMyPosts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/posts');
      const myPosts = response.data.filter(post => post.author === userEmail);
      setPosts(myPosts);
    } catch (err) {
      setError('Failed to load posts');
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center justify-between mb-12">
           <div>
             <h1 className="text-4xl font-bold mb-2">My Library</h1>
             <p className="text-brand-text-secondary">Manage your published stories.</p>
           </div>
           <Link to="/create-post" className="primary px-6 py-3 rounded-lg text-sm font-medium">Write New Story</Link>
        </div>

        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 rounded-3xl bg-brand-surface border border-brand-border border-dashed">
            <div className="w-16 h-16 bg-brand-bg rounded-2xl flex items-center justify-center mb-6">
               <svg className="w-8 h-8 text-brand-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
            </div>
            <p className="text-lg font-medium mb-1">You haven't published anything yet</p>
            <p className="text-brand-text-secondary text-sm mb-6">Share your ideas with the world.</p>
            <Link to="/create-post" className="text-accent-primary hover:text-accent-highlight transition-colors font-medium">
              Start writing →
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {posts.map((post) => (
              <div 
                 key={post._id} 
                 className="group flex flex-col sm:flex-row items-start sm:items-center p-6 rounded-2xl bg-brand-surface border border-brand-border hover:border-accent-primary/30 transition-all cursor-pointer"
                 onClick={() => navigate(`/posts/${post._id}`)}
              >
                <div className="flex-1">
                   <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-mono text-accent-primary bg-accent-primary/10 px-2 py-0.5 rounded uppercase tracking-wider">{post.category}</span>
                      <span className="text-xs text-brand-text-secondary">{new Date(post.createdAt).toLocaleDateString()}</span>
                   </div>
                   <h3 className="text-xl font-bold mb-1 group-hover:text-accent-primary transition-colors">{post.title}</h3>
                </div>
                
                <div className="flex items-center gap-6 mt-4 sm:mt-0">
                   <div className="flex -space-x-2">
                      {/* Placeholder generic analytics */}
                      <div className="w-8 h-8 rounded-full bg-brand-surface-uplift flex items-center justify-center border border-brand-border text-[10px] text-brand-text-secondary">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      </div>
                   </div>
                   <svg className="w-5 h-5 text-brand-text-secondary group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                   </svg>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyPosts;

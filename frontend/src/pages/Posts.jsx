import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/posts');
      setPosts(response.data);
    } catch (err) {
      setError('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 border-b border-brand-border pb-8">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Discover Stories</h1>
            <p className="text-brand-text-secondary text-lg max-w-xl">
              Explore the latest thinking from the community. Design, technology, and culture.
            </p>
          </div>
          {userEmail && (
            <Link 
              to="/create-post" 
              className="primary px-6 py-3 rounded-full font-medium shadow-none hover:shadow-lg hover:shadow-accent-primary/20 transition-all"
            >
              Write a Story
            </Link>
          )}
        </div>

        {loading ? (
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3].map(i => (
                 <div key={i} className="h-64 rounded-3xl bg-brand-surface animate-pulse" />
              ))}
           </div>
        ) : error ? (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
            {error}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-32 rounded-3xl bg-brand-surface border border-brand-border border-dashed">
            <h3 className="text-2xl font-bold mb-2">No stories yet</h3>
            <p className="text-brand-text-secondary mb-6">The feed is empty. Be the first to publish.</p>
            {userEmail && (
              <Link to="/create-post" className="text-accent-primary hover:underline">
                Start writing
              </Link>
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article 
                key={post._id} 
                className="group flex flex-col justify-between rounded-3xl bg-brand-surface border border-brand-border p-6 hover:border-brand-border/80 card-hover cursor-pointer h-full overflow-hidden"
                onClick={() => navigate(`/posts/${post._id}`)}
              >
                <div className="mb-6">
                  {post.image && (
                    <div className="mb-6 -mx-6 -mt-6">
                       <img 
                         src={post.image} 
                         alt={post.title} 
                         className="w-full h-48 object-cover border-b border-brand-border"
                         onError={(e) => { e.target.style.display = 'none'; }} 
                       />
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-accent-primary px-2 py-1 rounded bg-accent-primary/10 tracking-widest uppercase">
                      {post.category}
                    </span>
                    <span className="text-xs text-brand-text-secondary">
                      {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-accent-primary transition-colors line-clamp-2 leading-tight">
                    {post.title}
                  </h3>
                  
                  <p className="text-brand-text-secondary line-clamp-3 leading-relaxed text-sm">
                    {post.content}
                  </p>
                </div>
                
                <div className="flex items-center gap-3 pt-4 border-t border-brand-border/50">
                  <div className="w-8 h-8 rounded-full bg-brand-surface-uplift border border-brand-border flex items-center justify-center text-xs font-bold text-brand-text">
                    {post.author.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-brand-text-secondary group-hover:text-brand-text transition-colors">
                    {post.author}
                  </span>
                  <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
                    <svg className="w-5 h-5 text-brand-text" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Posts;

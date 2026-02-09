import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Categories() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const categories = ['All', 'General', 'Technology', 'Lifestyle', 'Travel', 'Food', 'Business'];

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredPosts(posts);
    } else {
      setFilteredPosts(posts.filter(post => post.category === selectedCategory));
    }
  }, [selectedCategory, posts]);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/posts');
      setPosts(response.data);
      setFilteredPosts(response.data);
    } catch (err) {
      setError('Failed to load posts');
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-12">
           <h2 className="text-4xl md:text-6xl font-bold mb-6">Topics</h2>
           <p className="text-brand-text-secondary text-lg">Curated stories based on your interests.</p>
        </div>

        {error && <div className="bg-red-500/10 text-red-500 p-4 rounded-xl border border-red-500/20 mb-4">{error}</div>}

        <div className="mb-12 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-accent-primary text-white shadow-lg shadow-accent-primary/25'
                  : 'bg-brand-surface border border-brand-border text-brand-text-secondary hover:text-white hover:border-brand-text-secondary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-24 rounded-3xl bg-brand-surface border border-brand-border border-dashed">
            <p className="text-xl text-brand-text-secondary">No stories found in <span className="text-brand-text font-bold">{selectedCategory}</span>.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <div 
                 key={post._id} 
                 className="group cursor-pointer flex flex-col h-full" 
                 onClick={() => navigate(`/posts/${post._id}`)}
              >
                <div className="aspect-[16/9] mb-6 rounded-2xl bg-brand-surface-uplift overflow-hidden border border-brand-border group-hover:border-accent-primary/50 transition-colors">
                   {/* Placeholder for future image support */}
                   <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-surface to-brand-surface-uplift group-hover:scale-105 transition-transform duration-500">
                      <span className="text-brand-text-secondary/20 text-4xl font-display font-bold">{post.title[0]}</span>
                   </div>
                </div>
                
                <div className="flex-1 flex flex-col">
                   <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-bold text-accent-primary uppercase tracking-wider">{post.category}</span>
                      <span className="w-1 h-1 rounded-full bg-brand-text-secondary"></span>
                      <span className="text-xs text-brand-text-secondary">{new Date(post.createdAt).toLocaleDateString()}</span>
                   </div>
                   
                   <h3 className="text-2xl font-bold mb-3 group-hover:text-accent-primary transition-colors leading-tight">
                     {post.title}
                   </h3>
                   <p className="text-brand-text-secondary line-clamp-2 text-sm mb-4 leading-relaxed">
                     {post.content}
                   </p>
                   
                   <div className="mt-auto pt-4 border-t border-brand-border/50 flex items-center gap-2">
                       <span className="text-xs font-medium text-brand-text">{post.author}</span>
                   </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Categories;

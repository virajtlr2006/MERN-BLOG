import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail');

  if (!userEmail) {
    navigate('/login');
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('http://localhost:5000/api/posts', { title, content, category, image, author: userEmail });
      navigate('/posts');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="bg-brand-surface border border-brand-border p-8 rounded-3xl">
          <h2 className="text-3xl font-bold mb-6">Create New Story</h2>
          {error && <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-lg mb-4">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-brand-text-secondary text-sm font-semibold mb-2 uppercase tracking-wide">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-white text-black text-lg font-medium px-4 py-3 rounded-xl border border-gray-300 focus:border-accent-primary focus:ring-1 focus:ring-accent-primary outline-none transition-all placeholder-gray-500"
                placeholder="Enter an engaging title..."
                required
              />
            </div>
            
             <div>
              <label className="block text-brand-text-secondary text-sm font-semibold mb-2 uppercase tracking-wide">Cover Image URL</label>
              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full bg-white text-black text-sm px-4 py-3 rounded-xl border border-gray-300 focus:border-accent-primary focus:ring-1 focus:ring-accent-primary outline-none transition-all placeholder-gray-500"
                placeholder="https://example.com/image.jpg"
              />
              <p className="text-xs text-brand-text-secondary mt-1">Optional. Provide a URL to an image for your post cover.</p>
            </div>

            <div>
              <label className="block text-brand-text-secondary text-sm font-semibold mb-2 uppercase tracking-wide">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-white text-black text-sm px-4 py-3 rounded-xl border border-gray-300 focus:border-accent-primary focus:ring-1 focus:ring-accent-primary outline-none transition-all"
              >
                <option value="General">General</option>
                <option value="Technology">Technology</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Travel">Travel</option>
                <option value="Food">Food</option>
                <option value="Business">Business</option>
              </select>
            </div>
            
            <div>
              <label className="block text-brand-text-secondary text-sm font-semibold mb-2 uppercase tracking-wide">Content</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-white text-black text-base px-4 py-3 rounded-xl border border-gray-300 focus:border-accent-primary focus:ring-1 focus:ring-accent-primary outline-none transition-all min-h-[300px] placeholder-gray-500 font-serif leading-relaxed"
                placeholder="Tell your story..."
                required
              />
            </div>
            
            <div className="flex gap-4 pt-4">
              <button type="submit" className="primary px-8 py-3 rounded-xl font-bold shadow-lg shadow-accent-primary/20 hover:shadow-accent-primary/40 transition-all">
                Publish Story
              </button>
              <button type="button" onClick={() => navigate('/posts')} className="px-6 py-3 rounded-xl border border-brand-border hover:bg-brand-surface-uplift transition-colors font-medium">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreatePost;

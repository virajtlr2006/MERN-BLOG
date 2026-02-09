import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/users/signup', formData);
      localStorage.setItem('userEmail', response.data.user.email);
      navigate('/');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-2">Create an account</h1>
          <p className="text-brand-text-secondary">Join our community of thinkers today</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
             <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                {error}
             </div>
          )}
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-brand-text-secondary uppercase tracking-wider mb-2">Full Name</label>
              <input
                type="text"
                className="w-full bg-brand-surface border border-brand-border rounded-xl px-4 py-3 text-brand-text focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all outline-none"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-brand-text-secondary uppercase tracking-wider mb-2">Email</label>
              <input
                type="email"
                className="w-full bg-brand-surface border border-brand-border rounded-xl px-4 py-3 text-brand-text focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all outline-none"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-brand-text-secondary uppercase tracking-wider mb-2">Password</label>
              <input
                type="password"
                className="w-full bg-brand-surface border border-brand-border rounded-xl px-4 py-3 text-brand-text focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all outline-none"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black font-bold py-3.5 rounded-xl hover:bg-gray-200 transition-colors shadow-lg shadow-white/5"
          >
            Sign Up
          </button>
          
          <p className="text-center text-sm text-brand-text-secondary">
            Already have an account?{' '}
            <Link to="/login" className="text-accent-primary hover:text-accent-highlight transition-colors font-medium">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;

import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const userEmail = localStorage.getItem('userEmail');
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    window.location.href = '/';
  };

  const isActive = (path) => {
    return location.pathname === path ? "text-white" : "text-brand-text-secondary hover:text-white";
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-primary to-accent-highlight flex items-center justify-center shadow-lg shadow-accent-primary/20 group-hover:scale-105 transition-transform duration-300">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-display font-bold text-white tracking-tight">BlogHub<span className="text-accent-primary">.</span></span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 bg-brand-surface/50 px-6 py-2 rounded-full border border-white/5 backdrop-blur-sm">
            <Link to="/" className={`text-sm font-medium transition-colors ${isActive('/')}`}>
              Home
            </Link>
            <Link to="/posts" className={`text-sm font-medium transition-colors ${isActive('/posts')}`}>
              Discover
            </Link>
            <Link to="/categories" className={`text-sm font-medium transition-colors ${isActive('/categories')}`}>
              Topics
            </Link>
            {userEmail && (
              <Link to="/my-posts" className={`text-sm font-medium transition-colors ${isActive('/my-posts')}`}>
                My Library
              </Link>
            )}
          </div>

          <div className="flex items-center gap-4">
            {userEmail ? (
              <>
                <Link to="/create-post" className="hidden sm:flex items-center gap-2 px-4 py-2 border border-brand-border rounded-lg text-sm text-brand-text hover:bg-brand-surface transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Write
                </Link>
                <div className="h-6 w-px bg-brand-border mx-1"></div>
                <Link to="/profile" className="hidden sm:flex items-center gap-2 text-brand-text hover:text-white transition-colors">
                  <div className="w-8 h-8 rounded-full bg-brand-surface border border-accent-primary/30 flex items-center justify-center">
                    <span className="font-bold text-xs text-accent-primary">{userEmail[0].toUpperCase()}</span>
                  </div>
                </Link>
                <button 
                  onClick={handleLogout} 
                  className="text-brand-text-secondary hover:text-accent-highlight transition-colors p-2"
                  title="Logout"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-brand-text hover:text-white transition-colors">
                  Sign in
                </Link>
                <Link to="/signup" className="px-4 py-2 bg-white text-black text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

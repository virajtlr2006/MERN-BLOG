import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, FileText, Edit2, Trash2, Save, X, Shield } from 'lucide-react';

function Profile() {
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [password, setPassword] = useState('');
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail');

  useEffect(() => {
    if (!userEmail) {
      navigate('/login');
      return;
    }
    fetchProfile();
  }, [userEmail, navigate]);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/users/${userEmail}`);
      setName(response.data.name);
      setBio(response.data.bio);
    } catch (err) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = { name, bio };
      if (password) data.password = password;
      const response = await axios.put(`http://localhost:5000/api/users/${userEmail}`, data);
      setEditing(false);
      setPassword('');
      alert('Profile updated successfully');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete your account? This cannot be undone.')) return;
    try {
      await axios.delete(`http://localhost:5000/api/users/${userEmail}`);
      localStorage.removeItem('userEmail');
      navigate('/');
    } catch (err) {
      setError('Failed to delete account');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-accent-primary border-t-transparent animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-brand-surface border border-brand-border rounded-3xl overflow-hidden shadow-2xl relative animate-fade-in text-brand-text">
          
          {/* Header Background */}
          <div className="h-48 bg-gradient-to-r from-brand-surface-uplift to-brand-border relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent-primary via-transparent to-transparent"></div>
          </div>

          <div className="px-8 pb-8">
            <div className="relative flex flex-col md:flex-row justify-between items-end -mt-12 mb-8 gap-6">
              {/* Avatar Section */}
              <div className="relative group">
                <div className="w-32 h-32 rounded-full border-4 border-brand-surface bg-brand-surface-uplift flex items-center justify-center shadow-xl overflow-hidden">
                  <User className="w-16 h-16 text-brand-text-secondary" />
                </div>
                {/* Decorative Status Dot */}
                <div className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-green-500 border-4 border-brand-surface" title="Active"></div>
              </div>
              
              {/* Header Actions */}
              <div className="flex-1 min-w-0 mb-2">
                 {!editing && (
                    <div className="animate-fade-in">
                       <h1 className="text-3xl font-bold truncate text-white">{name}</h1>
                       <p className="text-brand-text-secondary font-mono text-sm">{userEmail}</p>
                    </div>
                 )}
              </div>

               <div className="flex gap-3 mb-2">
                 {!editing ? (
                   <>
                     <button 
                       onClick={() => setEditing(true)} 
                       className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-colors shadow-lg shadow-white/5 cursor-pointer"
                     >
                       <Edit2 className="w-4 h-4" />
                       <span className="hidden sm:inline">Edit Profile</span>
                     </button>
                     <button 
                       onClick={handleDelete} 
                       className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 font-semibold hover:bg-red-500/20 transition-colors cursor-pointer"
                     >
                       <Trash2 className="w-4 h-4" />
                       <span className="hidden sm:inline">Delete</span>
                     </button>
                   </>
                 ) : (
                   <button 
                     onClick={() => setEditing(false)} 
                     className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-brand-border bg-brand-surface-uplift hover:bg-brand-surface transition-colors cursor-pointer text-brand-text"
                   >
                     <X className="w-4 h-4" />
                     <span>Cancel</span>
                   </button>
                 )}
               </div>
            </div>

            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3">
                 <Shield className="w-5 h-5 flex-shrink-0" />
                 {error}
              </div>
            )}

            {!editing ? (
              <div className="grid md:grid-cols-3 gap-8 animate-fade-in">
                {/* About Section */}
                <div className="md:col-span-2 space-y-6">
                  <div className="bg-brand-surface-uplift/30 rounded-2xl p-6 border border-brand-border/50">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-brand-text">
                      <FileText className="w-5 h-5 text-accent-primary" />
                      About Me
                    </h3>
                    <p className="text-brand-text-secondary leading-relaxed whitespace-pre-wrap">
                      {bio || "Tell us a little bit about yourself..."}
                    </p>
                  </div>
                </div>

                {/* Details Sidebar */}
                <div className="space-y-6">
                   <div className="bg-brand-surface-uplift/30 rounded-2xl p-6 border border-brand-border/50">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-brand-text-secondary mb-4">Account Details</h3>
                      
                      <div className="space-y-4">
                         <div className="flex items-center gap-3 text-sm">
                            <div className="w-8 h-8 rounded-lg bg-brand-surface flex items-center justify-center border border-brand-border">
                               <Mail className="w-4 h-4 text-brand-text-secondary" />
                            </div>
                            <div className="flex-1 min-w-0">
                               <p className="text-xs text-brand-text-secondary">Email</p>
                               <p className="truncate font-medium text-brand-text">{userEmail}</p>
                            </div>
                         </div>
                         
                         <div className="flex items-center gap-3 text-sm">
                            <div className="w-8 h-8 rounded-lg bg-brand-surface flex items-center justify-center border border-brand-border">
                               <Shield className="w-4 h-4 text-brand-text-secondary" />
                            </div>
                            <div className="flex-1 min-w-0">
                               <p className="text-xs text-brand-text-secondary">Status</p>
                               <p className="truncate font-medium text-green-400">Active User</p>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleUpdate} className="grid gap-6 max-w-2xl animate-fade-in">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-text-secondary">Display Name</label>
                  <div className="relative">
                     <div className="absolute left-4 top-3.5 w-5 h-5 text-gray-500 z-10 flex items-center justify-center pointer-events-none">
                        <User className="w-4 h-4" />
                     </div>
                     <input
                       type="text"
                       value={name}
                       onChange={(e) => setName(e.target.value)}
                       className="pl-12 w-full bg-brand-bg border border-brand-border focus:border-accent-primary rounded-xl px-4 py-3 text-brand-text placeholder-gray-600 outline-none transition-all"
                       required
                       placeholder="Your Name"
                     />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-text-secondary">Bio</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows="4"
                    className="w-full bg-brand-bg border border-brand-border focus:border-accent-primary rounded-xl px-4 py-3 text-brand-text placeholder-gray-600 outline-none transition-all min-h-[120px] resize-none"
                    placeholder="Tell your story..."
                  />
                </div>

                <div className="space-y-2">
                   <label className="text-sm font-medium text-brand-text-secondary">New Password <span className="text-xs opacity-50">(optional)</span></label>
                   <div className="relative">
                     <div className="absolute left-4 top-3.5 w-5 h-5 text-gray-500 z-10 flex items-center justify-center pointer-events-none">
                        <Shield className="w-4 h-4" />
                     </div>
                     <input
                       type="password"
                       value={password}
                       onChange={(e) => setPassword(e.target.value)}
                       placeholder="Leave blank to keep current password"
                       className="pl-12 w-full bg-brand-bg border border-brand-border focus:border-accent-primary rounded-xl px-4 py-3 text-brand-text placeholder-gray-600 outline-none transition-all"
                     />
                   </div>
                </div>

                <div className="pt-4">
                  <button type="submit" className="primary w-full sm:w-auto px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-accent-primary/20 hover:shadow-accent-primary/40 transition-all cursor-pointer">
                     <Save className="w-4 h-4" />
                     Save Changes
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

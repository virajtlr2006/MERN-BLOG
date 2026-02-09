import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Profile() {
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [password, setPassword] = useState('');
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail');

  useEffect(() => {
    if (!userEmail) {
      navigate('/login');
      return;
    }
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/users/${userEmail}`);
      setName(response.data.name);
      setBio(response.data.bio);
    } catch (err) {
      setError('Failed to load profile');
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = { name, bio };
      if (password) data.password = password;
      const response = await axios.put(`http://localhost:5000/api/users/${userEmail}`, data);
      alert(response.data.message);
      setEditing(false);
      setPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete your account? This cannot be undone.')) return;
    try {
      await axios.delete(`http://localhost:5000/api/users/${userEmail}`);
      localStorage.removeItem('userEmail');
      alert('Account deleted');
      navigate('/');
    } catch (err) {
      setError('Failed to delete account');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="bg-white p-8 rounded-2xl shadow-2xl">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">My Profile</h2>
          {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">{error}</div>}
          
          {!editing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-gray-600 font-semibold mb-1">Email</label>
                <p className="text-lg text-gray-800">{userEmail}</p>
              </div>
              <div>
                <label className="block text-gray-600 font-semibold mb-1">Name</label>
                <p className="text-lg text-gray-800">{name}</p>
              </div>
              <div>
                <label className="block text-gray-600 font-semibold mb-1">Bio</label>
                <p className="text-lg text-gray-800">{bio || 'No bio yet'}</p>
              </div>
              <div className="flex gap-4 mt-6">
                <button onClick={() => setEditing(true)} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                  Edit Profile
                </button>
                <button onClick={handleDelete} className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">
                  Delete Account
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Bio</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none h-24"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">New Password (optional)</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div className="flex gap-4">
                <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                  Save Changes
                </button>
                <button type="button" onClick={() => setEditing(false)} className="bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-500 transition">
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;

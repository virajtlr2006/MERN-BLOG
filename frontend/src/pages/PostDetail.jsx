import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editImage, setEditImage] = useState('');
  const [editingComment, setEditingComment] = useState(null);
  const [editCommentText, setEditCommentText] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail');

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/posts/' + id);
      setPost(response.data);
      setEditTitle(response.data.title);
      setEditContent(response.data.content);
      setEditCategory(response.data.category);
      setEditImage(response.data.image || '');
    } catch (err) {
      setError('Failed to load post');
    }
  };

  const fetchComments = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/comments/' + id);
      setComments(response.data);
    } catch (err) {
      setError('Failed to load comments');
    }
  };

  const handleUpdatePost = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put('http://localhost:5000/api/posts/' + id, { 
        title: editTitle, 
        content: editContent, 
        category: editCategory,
        image: editImage
      });
      setEditing(false);
      fetchPost();
    } catch (err) {
      setError('Failed to update post');
    }
  };

  const handleDeletePost = async () => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    try {
      await axios.delete('http://localhost:5000/api/posts/' + id);
      navigate('/posts');
    } catch (err) {
      setError('Failed to delete post');
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!userEmail) {
      alert('Please login to comment');
      navigate('/login');
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/comments', { postId: id, author: userEmail, text: commentText });
      setCommentText('');
      fetchComments();
    } catch (err) {
      setError('Failed to add comment');
    }
  };

  const handleUpdateComment = async (commentId) => {
    try {
      await axios.put('http://localhost:5000/api/comments/' + commentId, { text: editCommentText });
      setEditingComment(null);
      fetchComments();
    } catch (err) {
      setError('Failed to update comment');
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!confirm('Delete this comment?')) return;
    try {
      await axios.delete('http://localhost:5000/api/comments/' + commentId);
      fetchComments();
    } catch (err) {
      setError('Failed to delete comment');
    }
  };

  if (!post) return <div className="min-h-screen pt-20 flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-accent-primary border-t-transparent animate-spin"></div></div>;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        
        {/* Post Header */}
        <div className="mb-12 text-center animate-fade-in">
           <div className="flex justify-center mb-6">
              <span className="px-3 py-1 bg-accent-primary/10 text-accent-primary rounded-full text-xs font-bold tracking-widest uppercase">{post.category}</span>
           </div>
           {!editing ? (
             <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight max-w-5xl mx-auto">{post.title}</h1>
           ) : (
             <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className="text-4xl w-full bg-brand-surface border border-brand-border rounded mb-4" />
           )}
           
           <div className="flex items-center justify-center gap-4 text-brand-text-secondary">
              <div className="w-10 h-10 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center text-sm font-bold">
                 {post.author[0].toUpperCase()}
              </div>
              <div className="text-left text-sm">
                 <p className="text-brand-text font-medium">{post.author}</p>
                 <p>{new Date(post.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}</p>
              </div>
           </div>
        </div>

        {/* Hero Image */}
        {(post.image || editing) && (
            <div className="mb-12 rounded-3xl overflow-hidden border border-brand-border bg-brand-surface">
                 {!editing ? (
                     post.image && <img src={post.image} alt={post.title} className="w-full h-auto max-h-[600px] object-cover" onError={(e) => e.target.style.display = 'none'} />
                 ) : (
                     <div className="p-4">
                        <label className="block text-sm font-medium text-brand-text-secondary mb-2">Cover Image URL</label>
                        <input 
                           type="url" 
                           value={editImage} 
                           onChange={(e) => setEditImage(e.target.value)} 
                           placeholder="https://example.com/image.jpg"
                           className="w-full bg-brand-bg border border-brand-border rounded p-2 text-brand-text"
                        />
                     </div>
                 )}
            </div>
        )}


        {/* Action Bar */}
        {userEmail === post.author && !editing && (
          <div className="flex justify-end gap-3 mb-8 border-b border-brand-border pb-4">
            <button onClick={() => setEditing(true)} className="text-sm font-medium text-brand-text-secondary hover:text-white transition-colors">Edit Story</button>
            <button onClick={handleDeletePost} className="text-sm font-medium text-red-500 hover:text-red-400 transition-colors">Delete</button>
          </div>
        )}

        {/* Content */}
        <div className="prose prose-invert prose-lg max-w-none mb-16 animate-slide-up" style={{animationDelay: '0.1s'}}>
           {!editing ? (
             <div className="whitespace-pre-wrap leading-relaxed text-brand-text/90 font-serif">
               {post.content}
             </div>
           ) : (
             <div className="space-y-4">
                <textarea rows="10" value={editContent} onChange={(e) => setEditContent(e.target.value)} className="w-full bg-brand-surface border border-brand-border rounded p-4 font-mono text-sm" />
                <div className="flex gap-2">
                   <button onClick={handleUpdatePost} className="px-6 py-2 bg-accent-primary text-white rounded font-medium">Save Changes</button>
                   <button onClick={() => setEditing(false)} className="px-6 py-2 bg-brand-surface border border-brand-border rounded font-medium hover:bg-brand-surface-uplift">Cancel</button>
                </div>
             </div>
           )}
        </div>

        {/* Comments Section */}
        <div className="border-t border-brand-border pt-12 max-w-2xl mx-auto">
           <h3 className="text-2xl font-bold mb-8">Responses ({comments.length})</h3>
           
           <form onSubmit={handleAddComment} className="mb-12 relative">
              <textarea 
                value={commentText} 
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="What are your thoughts?"
                className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 min-h-[120px] focus:ring-1 focus:ring-accent-primary transition-all resize-none"
              />
              <div className="absolute bottom-4 right-4">
                <button type="submit" disabled={!commentText} className="px-4 py-2 bg-white text-black font-bold rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm">
                   Respond
                </button>
              </div>
           </form>

           <div className="space-y-8">
              {comments.map((comment) => (
                 <div key={comment._id} className="group">
                    <div className="flex items-start gap-3 mb-2">
                       <div className="w-8 h-8 rounded-full bg-brand-surface-uplift flex items-center justify-center text-xs font-medium">
                          {comment.author[0].toUpperCase()}
                       </div>
                       <div className="flex-1">
                          <div className="flex items-center justify-between">
                             <span className="text-sm font-medium">{comment.author}</span>
                             <span className="text-xs text-brand-text-secondary">{new Date(comment.createdAt).toLocaleDateString()}</span>
                          </div>
                          
                          {editingComment === comment._id ? (
                             <div className="mt-2">
                                <textarea value={editCommentText} onChange={(e) => setEditCommentText(e.target.value)} className="w-full bg-brand-bg border border-brand-border rounded p-2 text-sm" />
                                <div className="flex gap-2 mt-2">
                                   <button onClick={() => handleUpdateComment(comment._id)} className="text-xs bg-accent-primary text-white px-3 py-1 rounded">Save</button>
                                   <button onClick={() => setEditingComment(null)} className="text-xs border border-brand-border px-3 py-1 rounded">Cancel</button>
                                </div>
                             </div>
                          ) : (
                             <p className="text-brand-text-secondary mt-1">{comment.text}</p>
                          )}
                          
                          {userEmail === comment.author && !editingComment && (
                             <div className="flex gap-4 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => { setEditingComment(comment._id); setEditCommentText(comment.text); }} className="text-xs text-brand-text-secondary hover:text-white">Edit</button>
                                <button onClick={() => handleDeleteComment(comment._id)} className="text-xs text-red-500 hover:text-red-400">Delete</button>
                             </div>
                          )}
                       </div>
                    </div>
                 </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}

export default PostDetail;

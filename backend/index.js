const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { User, Post, Comment } = require('./models');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection - Choose one:
// Option 1: Local MongoDB (make sure MongoDB is running locally)
mongoose.connect('mongodb://localhost:27017/blogdb')

// Option 2: MongoDB Atlas (your cloud database)
// mongoose.connect("mongodb+srv://virajtlr2006:virajtlr2006@viraj.g7haxve.mongodb.net/blogdb?retryWrites=true&w=majority&appName=viraj")
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => {
    console.log('MongoDB connection error:', err.message);
    console.log('Make sure MongoDB is running: sudo systemctl start mongodb');
  });

// Signup
app.post('/api/users/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });
    
    const user = new User({ email, password, name });
    await user.save();
    res.status(201).json({ message: 'User created', user: { email: user.email, name: user.name, _id: user._id } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Login
app.post('/api/users/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    if (user.password !== password) return res.status(401).json({ message: 'Invalid password' });
    
    res.json({ message: 'Login successful', user: { email: user.email, name: user.name, _id: user._id, bio: user.bio } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get profile
app.get('/api/users/:email', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ email: user.email, name: user.name, bio: user.bio, _id: user._id });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update profile
app.put('/api/users/:email', async (req, res) => {
  try {
    const { name, bio, password } = req.body;
    const updateData = { name, bio };
    if (password) updateData.password = password;
    
    const user = await User.findOneAndUpdate({ email: req.params.email }, updateData, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'Profile updated', user: { email: user.email, name: user.name, bio: user.bio } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete account
app.delete('/api/users/:email', async (req, res) => {
  try {
    const user = await User.findOneAndDelete({ email: req.params.email });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all posts
app.get('/api/posts', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single post
app.get('/api/posts/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create post
app.post('/api/posts', async (req, res) => {
  try {
    const { title, content, author, category, image } = req.body;
    const post = new Post({ title, content, author, category, image });
    await post.save();
    res.status(201).json({ message: 'Post created', post });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update post
app.put('/api/posts/:id', async (req, res) => {
  try {
    const { title, content, category, image } = req.body;
    const post = await Post.findByIdAndUpdate(req.params.id, { title, content, category, image }, { new: true });
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json({ message: 'Post updated', post });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete post
app.delete('/api/posts/:id', async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    // Delete associated comments
    await Comment.deleteMany({ postId: req.params.id });
    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get comments for a post
app.get('/api/comments/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId }).sort({ createdAt: -1 });
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create comment
app.post('/api/comments', async (req, res) => {
  try {
    const { postId, author, text } = req.body;
    const comment = new Comment({ postId, author, text });
    await comment.save();
    res.status(201).json({ message: 'Comment created', comment });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update comment
app.put('/api/comments/:id', async (req, res) => {
  try {
    const { text } = req.body;
    const comment = await Comment.findByIdAndUpdate(req.params.id, { text }, { new: true });
    if (!comment) return res.status(404).json({ message: 'Comment not found' });
    res.json({ message: 'Comment updated', comment });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete comment
app.delete('/api/comments/:id', async (req, res) => {
  try {
    const comment = await Comment.findByIdAndDelete(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });
    res.json({ message: 'Comment deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

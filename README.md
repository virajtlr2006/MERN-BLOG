# MERN Blog Website

A full-stack blog application built with MongoDB, Express, React (Vite), and Node.js.

## Features

### 🔐 Authentication Section
- User signup and login
- Profile management (view, edit, delete)
- Email stored in localStorage for session management

### 📝 Blog Posts Section
- Create, read, update, and delete blog posts
- Category-based organization (General, Technology, Lifestyle, Travel, Food, Business)
- View all posts or filter by category
- View only your own posts
- Modern card-based UI
- Author attribution

### 💬 Comments Section
- Add comments to posts
- Edit and delete your own comments
- Real-time comment display

## Tech Stack

**Backend:**
- Node.js & Express
- MongoDB with Mongoose
- CORS enabled

**Frontend:**
- React 18 with Vite
- React Router v6 for navigation
- Axios for API calls (inline in pages, no separate API file)
- Tailwind CSS v4 for styling
- Only useState and useEffect hooks (no custom hooks)

## Project Structure

```
MERN-BLOG/
├── backend/
│   ├── index.js          # Main server file with all routes
│   ├── models.js         # Mongoose schemas (User, Post, Comment)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Posts.jsx
│   │   │   ├── CreatePost.jsx
│   │   │   ├── PostDetail.jsx
│   │   │   ├── MyPosts.jsx
│   │   │   └── Categories.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally or MongoDB Atlas)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start MongoDB (if running locally):
```bash
mongod
```

4. Start the backend server:
```bash
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## API Endpoints

### User Routes
- `POST /api/users/signup` - Create new user
- `POST /api/users/login` - User login
- `GET /api/users/:email` - Get user profile
- `PUT /api/users/:email` - Update user profile
- `DELETE /api/users/:email` - Delete user account

### Post Routes
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Comment Routes
- `GET /api/comments/:postId` - Get comments for a post
- `POST /api/comments` - Create comment
- `PUT /api/comments/:id` - Update comment
- `DELETE /api/comments/:id` - Delete comment

## Usage

1. **Sign Up**: Create a new account with email, name, and password
2. **Browse Posts**: View all posts from the community
4. **Filter by Category**: Use the Categories page to browse posts by category
5. **My Posts**: View and manage only your own posts
6. **Create Posts**: Share your thoughts by creating blog posts
7. **Interact**: Comment on posts, edit your content
8. **Manage Profile**: Update your name, bio, or password
9. **Delete Account**: Remove your account and all associated data

## Pages

- **Home** - Landing page with features overview
- **Login/Signup** - Authentication pages
- **Profile** - View and edit user profile
- **Posts** - View all blog posts
- **My Posts** - View only your own posts
- **Categories** - Filter posts by category
- **Create Post** - Create a new blog post
- **Post Detail** - View individual post with comments
7.All API calls are made directly in page components using axios (no separate API file)
- User authentication is basic (no JWT/bcrypt) - suitable for learning purposes
- Email is stored in localStorage when user logs in
- Only the post/comment author can edit or delete their content
- All forms include validation and error handling
- Backend has clean code with no section comment headers
The application uses Tailwind CSS v4 with:
- Gradient backgrounds
- Modern card designs
- Hover effects and transitions
- Responsive layout
- Clean and intuitive UI

## Notes

- User authentication is basic (no JWT/bcrypt) - suitable for learning purposes
- Email is stored in localStorage when user logs in
- Only the post/comment author can edit or delete their content
- All forms include validation and error handling
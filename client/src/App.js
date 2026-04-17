import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(`${API_URL}/posts`);
      setPosts(response.data);
    } catch (err) {
      console.error('Error fetching posts:', err);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API_URL}/auth/register`, {
        name,
        email,
        password,
      });
      localStorage.setItem('token', response.data.token);
      setIsLoggedIn(true);
      setIsRegistering(false);
      setEmail('');
      setPassword('');
      setName('');
    } catch (err) {
      alert('Registration failed: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API_URL}/auth/login`, {
        email,
        password,
      });
      localStorage.setItem('token', response.data.token);
      setIsLoggedIn(true);
      setEmail('');
      setPassword('');
    } catch (err) {
      alert('Login failed: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `${API_URL}/posts`,
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle('');
      setDescription('');
      fetchPosts();
    } catch (err) {
      alert('Failed to create post: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
  };

  const handleLike = async (postId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `${API_URL}/posts/${postId}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchPosts();
    } catch (err) {
      console.error('Error liking post:', err);
    }
  };

  return (
    <div className="App">
      <header className="header">
        <h1>Creator Platform</h1>
        {isLoggedIn && <button onClick={handleLogout} className="logout-btn">Logout</button>}
      </header>

      <main className="container">
        {!isLoggedIn ? (
          <div className="auth-section">
            <h2>{isRegistering ? 'Register' : 'Login'}</h2>
            <form onSubmit={isRegistering ? handleRegister : handleLogin}>
              {isRegistering && (
                <input
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              )}
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit">{isRegistering ? 'Register' : 'Login'}</button>
            </form>
            <p>
              {isRegistering ? 'Already have an account?' : "Don't have an account?"}
              <button
                type="button"
                onClick={() => setIsRegistering(!isRegistering)}
                className="toggle-btn"
              >
                {isRegistering ? 'Login' : 'Register'}
              </button>
            </p>
          </div>
        ) : (
          <>
            <div className="create-post-section">
              <h2>Create a Post</h2>
              <form onSubmit={handleCreatePost}>
                <input
                  type="text"
                  placeholder="Post Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
                <textarea
                  placeholder="Post Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
                <button type="submit">Post</button>
              </form>
            </div>

            <div className="posts-section">
              <h2>Posts</h2>
              {posts.length === 0 ? (
                <p>No posts yet. Be the first to post!</p>
              ) : (
                posts.map((post) => (
                  <div key={post._id} className="post-card">
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                    <small>By {post.author?.name} | {new Date(post.createdAt).toLocaleDateString()}</small>
                    <div className="post-actions">
                      <button onClick={() => handleLike(post._id)}>
                        ❤️ Likes: {post.likes?.length || 0}
                      </button>
                      <span>💬 Comments: {post.comments?.length || 0}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;

import { useState, useEffect } from 'react';
import BlogForm from './components/BlogForm';
import BlogList from './components/BlogList';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  // 1. Core State Hooks
  const [posts, setPosts] = useState(() => {
    // Load initial data from localStorage on app start (lazy initialization)
    const saved = localStorage.getItem('blog_posts');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [editingPost, setEditingPost] = useState(null);

  // 2. Persist Data to localStorage whenever posts change
  useEffect(() => {
    localStorage.setItem('blog_posts', JSON.stringify(posts));
  }, [posts]);

  // 3. CRUD Operations
  const handleCreatePost = (postData) => {
    const newPost = {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
      title: postData.title,
      author: postData.author,
      content: postData.content,
      createdAt: new Date().toISOString(),
      updatedAt: null,
    };
    setPosts((prevPosts) => [newPost, ...prevPosts]);
  };

  const handleUpdatePost = (updatedData) => {
    if (!editingPost) return;
    
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === editingPost.id
          ? {
              ...post,
              title: updatedData.title,
              author: updatedData.author,
              content: updatedData.content,
              updatedAt: new Date().toISOString(),
            }
          : post
      )
    );
    setEditingPost(null);
  };

  const handleDeletePost = (id) => {
    setPosts((prevPosts) => prevPosts.filter((post) => post.id !== id));
    
    // If the post being deleted is currently active in the editor, cancel editing
    if (editingPost && editingPost.id === id) {
      setEditingPost(null);
    }
  };

  const handleStartEdit = (post) => {
    setEditingPost(post);
    // Smooth scroll to form on mobile devices when clicking edit
    const formElement = document.querySelector('.blog-form-card');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCancelEdit = () => {
    setEditingPost(null);
  };

  // 4. Filtering Posts by Search Query (Title match, case-insensitive)
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app-container">
      {/* Premium Navigation / Header */}
      <header className="app-header">
        <div className="header-branding">
          <span className="logo-icon">✍️</span>
          <div>
            <h1 className="logo-title">PixelScribe</h1>
            <p className="logo-tagline">Your personal creative publishing space</p>
          </div>
        </div>
        
        {/* Real-time stats dashboard */}
        <div className="stats-dashboard">
          <div className="stat-card">
            <span className="stat-value">{posts.length}</span>
            <span className="stat-label">Total Posts</span>
          </div>
          {searchQuery && (
            <div className="stat-card stat-search-results">
              <span className="stat-value">{filteredPosts.length}</span>
              <span className="stat-label">Found</span>
            </div>
          )}
        </div>
      </header>

      {/* Main Workspace Layout Grid */}
      <main className="app-workspace">
        {/* Column 1: Writing Desk (Form) */}
        <section className="workspace-column sidebar-column">
          <BlogForm
            key={editingPost ? editingPost.id : 'new-post'}
            activePost={editingPost}
            onSubmit={editingPost ? handleUpdatePost : handleCreatePost}
            onCancel={handleCancelEdit}
          />
        </section>

        {/* Column 2: Article Feed */}
        <section className="workspace-column main-column">
          <div className="feed-header">
            <h2 className="feed-title">
              {searchQuery ? '🔍 Search Results' : '📚 Published Stories'}
            </h2>
            <SearchBar query={searchQuery} onChange={setSearchQuery} />
          </div>

          <BlogList
            posts={filteredPosts}
            onEdit={handleStartEdit}
            onDelete={handleDeletePost}
            isSearching={searchQuery.trim() !== ''}
            onClearSearch={() => setSearchQuery('')}
          />
        </section>
      </main>

      {/* Decorative footer */}
      <footer className="app-footer">
        <p>© {new Date().getFullYear()} PixelScribe. Built with React + Vite.</p>
      </footer>
    </div>
  );
}

export default App;

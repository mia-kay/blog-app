import { useState } from 'react';

/**
 * BlogCard Component
 * Displays a single blog post. Renders its details and contains Edit and Delete controls.
 * 
 * Props:
 * - post: Object (The blog post to render)
 * - onEdit: Function (Handler when edit button is clicked)
 * - onDelete: Function (Handler when delete button is clicked)
 */
export default function BlogCard({ post, onEdit, onDelete }) {
  const [isDeleting, setIsDeleting] = useState(false);

  // Generate initials for the author's avatar
  const getInitials = (name) => {
    if (!name) return '??';
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
  };

  // Format date and time nicely
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const handleDeleteClick = () => {
    setIsDeleting(true);
    // Add a tiny delay for CSS exit transition before deleting in state
    setTimeout(() => {
      onDelete(post.id);
    }, 300);
  };

  return (
    <article className={`blog-card ${isDeleting ? 'fade-out' : 'fade-in'}`}>
      <header className="card-header">
        <div className="author-badge">
          <div className="author-avatar">{getInitials(post.author)}</div>
          <div className="author-info">
            <span className="author-name">{post.author}</span>
            <span className="post-date">
              {formatDate(post.createdAt)}
              {post.updatedAt && <span className="edited-indicator"> (edited)</span>}
            </span>
          </div>
        </div>
        <div className="card-actions">
          <button
            onClick={() => onEdit(post)}
            className="action-btn edit-btn"
            aria-label="Edit post"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9"></path>
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
            </svg>
            Edit
          </button>
          <button
            onClick={handleDeleteClick}
            className="action-btn delete-btn"
            aria-label="Delete post"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
            Delete
          </button>
        </div>
      </header>

      <div className="card-body">
        <h3 className="card-title">{post.title}</h3>
        <div className="card-content">
          {post.content.split('\n').map((paragraph, index) => (
            <p key={index} className="card-paragraph">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}

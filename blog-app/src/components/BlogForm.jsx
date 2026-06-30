import { useState } from 'react';

/**
 * BlogForm Component
 * Renders a form to create a new blog post or edit an existing one.
 * Includes client-side validation to ensure fields are not empty.
 * 
 * Props:
 * - activePost: Object | null (The post currently being edited, if any)
 * - onSubmit: Function (Handler when form is successfully submitted)
 * - onCancel: Function (Handler to cancel editing)
 */
export default function BlogForm({ activePost, onSubmit, onCancel }) {
  const [title, setTitle] = useState(activePost ? activePost.title : '');
  const [author, setAuthor] = useState(activePost ? activePost.author : '');
  const [content, setContent] = useState(activePost ? activePost.content : '');
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Validate fields on change
  const validateField = (name, value) => {
    const newErrors = { ...errors };
    if (!value || value.trim() === '') {
      newErrors[name] = `${name.charAt(0).toUpperCase() + name.slice(1)} is required.`;
    } else {
      delete newErrors[name];
    }
    setErrors(newErrors);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'title') setTitle(value);
    if (name === 'author') setAuthor(value);
    if (name === 'content') setContent(value);

    if (touched[name]) {
      validateField(name, value);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!title || title.trim() === '') newErrors.title = 'Title is required.';
    if (!author || author.trim() === '') newErrors.author = 'Author is required.';
    if (!content || content.trim() === '') newErrors.content = 'Content is required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTouched({ title: true, author: true, content: true });
      return;
    }

    // Call submit handler with form values
    onSubmit({
      title: title.trim(),
      author: author.trim(),
      content: content.trim(),
    });

    // Reset if we are creating
    if (!activePost) {
      setTitle('');
      setAuthor('');
      setContent('');
      setErrors({});
      setTouched({});
    }
  };

  const isEditing = !!activePost;

  return (
    <div className="blog-form-card">
      <h2 className="form-title">
        {isEditing ? '✏️ Edit Post' : '✍️ Write a Post'}
      </h2>
      <p className="form-subtitle">
        {isEditing ? 'Modify the details of your story.' : 'Share your ideas with the world.'}
      </p>

      <form onSubmit={handleSubmit} className="blog-form" noValidate>
        {/* Title Input */}
        <div className={`form-group ${errors.title && touched.title ? 'has-error' : ''}`}>
          <label htmlFor="blog-title" className="form-label">
            Post Title
          </label>
          <input
            type="text"
            id="blog-title"
            name="title"
            value={title}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g., The Future of CSS Glassmorphism"
            className="form-input"
            required
          />
          {errors.title && touched.title && (
            <span className="error-message" role="alert">
              {errors.title}
            </span>
          )}
        </div>

        {/* Author Input */}
        <div className={`form-group ${errors.author && touched.author ? 'has-error' : ''}`}>
          <label htmlFor="blog-author" className="form-label">
            Author Name
          </label>
          <input
            type="text"
            id="blog-author"
            name="author"
            value={author}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g., Sarah Jenkins"
            className="form-input"
            required
          />
          {errors.author && touched.author && (
            <span className="error-message" role="alert">
              {errors.author}
            </span>
          )}
        </div>

        {/* Content Input */}
        <div className={`form-group ${errors.content && touched.content ? 'has-error' : ''}`}>
          <label htmlFor="blog-content" className="form-label">
            Article Content
          </label>
          <textarea
            id="blog-content"
            name="content"
            value={content}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Write your story here..."
            className="form-textarea"
            rows="6"
            required
          ></textarea>
          {errors.content && touched.content && (
            <span className="error-message" role="alert">
              {errors.content}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="form-actions">
          {isEditing && (
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          )}
          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Save Changes' : 'Publish Post'}
          </button>
        </div>
      </form>
    </div>
  );
}

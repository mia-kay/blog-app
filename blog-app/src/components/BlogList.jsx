import BlogCard from './BlogCard';

/**
 * BlogList Component
 * Displays a list of BlogCard components. Handles empty states for
 * when no posts exist in the system, or when no posts match search queries.
 * 
 * Props:
 * - posts: Array (Filtered list of blog posts)
 * - onEdit: Function (Callback when a post's edit button is clicked)
 * - onDelete: Function (Callback when a post's delete button is clicked)
 * - isSearching: Boolean (Flag representing whether a search filter is active)
 * - onClearSearch: Function (Callback to reset/clear search query)
 */
export default function BlogList({ posts, onEdit, onDelete, isSearching, onClearSearch }) {
  
  // Empty State: Search query returned no results
  if (posts.length === 0 && isSearching) {
    return (
      <div className="empty-state search-empty fade-in">
        <div className="empty-icon">🔍</div>
        <h3 className="empty-title">No matching stories found</h3>
        <p className="empty-description">
          We couldn't find any articles matching your search. Try adjusting your terms or check for typos.
        </p>
        <button
          type="button"
          onClick={onClearSearch}
          className="btn btn-primary empty-action"
        >
          Clear Search Query
        </button>
      </div>
    );
  }

  // Empty State: No blog posts exist at all
  if (posts.length === 0) {
    return (
      <div className="empty-state initial-empty fade-in">
        <div className="empty-icon">✨</div>
        <h3 className="empty-title">Your story space is empty</h3>
        <p className="empty-description">
          There are no blog posts published yet. Be the first to express your ideas and share your knowledge with the world!
        </p>
        <div className="empty-tip">
          <span className="tip-badge">Tip</span> Use the editor panel on the left to write and publish your first article.
        </div>
      </div>
    );
  }

  return (
    <div className="blog-list">
      {posts.map((post) => (
        <BlogCard
          key={post.id}
          post={post}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

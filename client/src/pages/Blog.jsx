/**
 * Blog Component
 * 
 * Fetches and displays a grid of blog posts from the MongoDB backend.
 * Features clean breadcrumbs, elegant categories, and loaders.
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';

const API_URL = 'http://127.0.0.1:5001/api';

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch blogs from API on component mount
  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch(`${API_URL}/blogs`);
        if (!res.ok) {
          throw new Error('Failed to load blog posts.');
        }
        const data = await res.json();
        setBlogs(data);
      } catch (err) {
        console.error('Error fetching blogs:', err);
        setError(err.message || 'Unable to connect to the server.');
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  return (
    <div>
      {/* Dynamic Fluid Pink-Blue Gradient Banner */}
      <section className="page-banner">
        <h1 className="page-title">Blog</h1>
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <span style={{ color: '#fff' }}>Blog</span>
        </div>
      </section>

      {/* Main Blog Container */}
      <main className="blog-container">
        {/* Loading Spinner */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '60px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '40px', height: '40px', border: '3px solid rgba(168,85,247,0.1)', borderTopColor: '#ec4899', borderRadius: '50%', animation: 'float 1s linear infinite' }} />
            <p style={{ color: 'var(--text-muted)' }}>Retrieving community articles...</p>
          </div>
        )}

        {/* Error Alert Display */}
        {error && (
          <div className="glass-card" style={{ padding: '30px', textAlign: 'center', borderColor: 'rgba(239, 68, 68, 0.2)', maxWidth: '500px', margin: '0 auto' }}>
            <p style={{ color: '#ef4444', fontWeight: '600', marginBottom: '12px' }}>Connection Failure</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>{error}</p>
            <button className="submit-btn" style={{ padding: '10px 20px', fontSize: '13px' }} onClick={() => window.location.reload()}>
              Retry Connection
            </button>
          </div>
        )}

        {/* Dynamic Blog Grid */}
        {!loading && !error && (
          <>
            {blogs.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 0' }}>
                <BookOpen size={40} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
                <p style={{ color: 'var(--text-muted)' }}>No articles found. Run the seed script to populate.</p>
              </div>
            ) : (
              <div className="blog-grid">
                {blogs.map((post) => (
                  <article key={post._id} className="blog-card glass-card">
                    {/* Render article cover cover with Category overlay */}
                    <div className="blog-image">
                      <span className="blog-category-badge">{post.category}</span>
                      <img 
                        src={post.imageUrl || 'https://images.unsplash.com/photo-1546074177-ffedd79d4c4b?w=600&auto=format&fit=crop&q=60'} 
                        alt={post.title} 
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1546074177-ffedd79d4c4b?w=600&auto=format&fit=crop&q=60';
                        }}
                      />
                    </div>

                    {/* Summary content and link */}
                    <div className="blog-card-content">
                      <div className="blog-card-meta">
                        <span>{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                      <h3 className="blog-card-title">{post.title}</h3>
                      <p className="blog-card-summary">{post.summary}</p>
                      
                      <Link to={`/blog/slug/${post.slug}`} className="blog-readmore-link">
                        <span>Read Full Post</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

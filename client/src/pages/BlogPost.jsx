/**
 * BlogPost Component
 * 
 * Displays a single blog post in a beautiful, readable, read-only layout.
 * No edit, delete, or commenting features are exposed to prevent database alterations.
 */
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, BookOpen } from 'lucide-react';

const API_URL = 'http://127.0.0.1:5001/api';

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch single blog post by slug from database
  useEffect(() => {
    async function fetchPost() {
      try {
        const res = await fetch(`${API_URL}/blogs/slug/${slug}`);
        if (!res.ok) {
          if (res.status === 404) {
            throw new Error('This blog post does not exist.');
          }
          throw new Error('Failed to retrieve post details.');
        }
        const data = await res.json();
        setPost(data);
      } catch (err) {
        console.error('Error fetching blog post:', err);
        setError(err.message || 'Unable to connect to server.');
      } finally {
        setLoading(false);
      }
    }

    fetchPost();
  }, [slug]);

  return (
    <div>
      {/* Fluid Banner with active Breadcrumbs */}
      <section className="page-banner">
        <h1 className="page-title" style={{ fontSize: '32px', textAlign: 'center', padding: '0 20px', maxWidth: '800px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {post ? post.title : 'Loading Post...'}
        </h1>
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <Link to="/blog">Blog</Link>
          <span>&gt;</span>
          <span style={{ color: '#fff', maxWidth: '120px', display: 'inline-block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', verticalAlign: 'bottom' }}>
            {slug}
          </span>
        </div>
      </section>

      {/* Main Content Layout */}
      <main className="post-detail-container">
        {/* Back navigation anchor */}
        <Link to="/blog" className="post-back-btn">
          <ArrowLeft size={16} />
          <span>Back to Blog list</span>
        </Link>

        {/* Loader panel */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <div style={{ width: '32px', height: '32px', border: '3px solid rgba(168,85,247,0.1)', borderTopColor: '#ec4899', borderRadius: '50%', animation: 'float 1s linear infinite', margin: '0 auto 12px auto' }} />
            <p style={{ color: 'var(--text-muted)' }}>Fetching article details...</p>
          </div>
        )}

        {/* Error panel */}
        {error && (
          <div className="glass-card" style={{ padding: '32px', textAlign: 'center', borderColor: 'rgba(239, 68, 68, 0.2)' }}>
            <BookOpen size={36} style={{ color: '#ef4444', marginBottom: '12px' }} />
            <p style={{ color: 'var(--text-main)', fontWeight: '600', marginBottom: '8px' }}>Post Unavailable</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>{error}</p>
            <Link to="/blog" className="submit-btn" style={{ padding: '8px 20px', display: 'inline-block', width: 'auto' }}>
              Return to Blog
            </Link>
          </div>
        )}

        {/* Render fully loaded Blog Post details */}
        {!loading && !error && post && (
          <article className="glass-card" style={{ padding: '40px', background: 'rgba(15, 23, 42, 0.3)' }}>
            {/* Meta Row: Category, Author, Date */}
            <div className="post-meta-row">
              <span className="blog-category-badge" style={{ position: 'static' }}>{post.category}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <User size={13} />
                <span>{post.author}</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={13} />
                <span>{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </span>
            </div>

            {/* Banner Image */}
            {post.imageUrl && (
              <div style={{ width: '100%', height: '350px', borderRadius: '16px', overflow: 'hidden', marginBottom: '32px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            )}

            {/* Article Body */}
            <div className="post-content-body">
              {/* Parse simple markdown sections manually to avoid injecting HTML unsafely */}
              {post.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('### ')) {
                  return <h3 key={index}>{paragraph.replace('### ', '')}</h3>;
                }
                if (paragraph.startsWith('*   ') || paragraph.startsWith('-   ')) {
                  const listItems = paragraph.split('\n').map(item => item.replace(/^(\*\s+|\-\s+)/, ''));
                  return (
                    <ul key={index}>
                      {listItems.map((li, i) => <li key={i}>{li}</li>)}
                    </ul>
                  );
                }
                if (/^\d+\.\s+/.test(paragraph)) {
                  const listItems = paragraph.split('\n').map(item => item.replace(/^\d+\.\s+/, ''));
                  return (
                    <ol key={index}>
                      {listItems.map((li, i) => <li key={i}>{li}</li>)}
                    </ol>
                  );
                }
                return <p key={index}>{paragraph}</p>;
              })}
            </div>
          </article>
        )}
      </main>
    </div>
  );
}

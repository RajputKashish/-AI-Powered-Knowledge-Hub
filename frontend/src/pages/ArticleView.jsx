import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const ArticleView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [summarizing, setSummarizing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchArticle();
  }, [id]);

  const fetchArticle = async () => {
    try {
      const response = await api.get(`/articles/${id}`);
      setArticle(response.data.article);
    } catch (error) {
      setError('Failed to load article');
    } finally {
      setLoading(false);
    }
  };

  const handleSummarize = async () => {
    setSummarizing(true);
    setError('');
    try {
      const response = await api.post(`/articles/${id}/summarize`);
      setArticle(response.data.article);
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to generate summary');
    } finally {
      setSummarizing(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this article?')) {
      return;
    }

    try {
      await api.delete(`/articles/${id}`);
      navigate('/');
    } catch (error) {
      setError('Failed to delete article');
    }
  };

  const canEdit = article && (article.createdBy._id === user?.id || isAdmin);
  const canDelete = isAdmin;

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container">
          <div className="loading">Loading article...</div>
        </div>
      </>
    );
  }

  if (!article) {
    return (
      <>
        <Navbar />
        <div className="container">
          <div className="error">Article not found</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h2>{article.title}</h2>
          <div className="meta" style={{ marginBottom: '1rem' }}>
            By {article.createdBy?.name} • {new Date(article.createdAt).toLocaleDateString()}
          </div>

          {article.tags.length > 0 && (
            <div className="tags" style={{ marginBottom: '1rem' }}>
              {article.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
          )}

          {article.summary && (
            <div className="summary-box">
              <h4>AI Summary</h4>
              <p>{article.summary}</p>
            </div>
          )}

          <div className="article-content">
            {article.content}
          </div>

          {error && <div className="error" style={{ marginTop: '1rem' }}>{error}</div>}

          <div className="actions">
            <button
              onClick={handleSummarize}
              className="btn btn-success"
              disabled={summarizing}
            >
              {summarizing ? 'Generating Summary...' : article.summary ? 'Regenerate Summary' : 'Generate Summary'}
            </button>
            {canEdit && (
              <button
                onClick={() => navigate(`/articles/${id}/edit`)}
                className="btn btn-primary"
              >
                Edit
              </button>
            )}
            {canDelete && (
              <button
                onClick={handleDelete}
                className="btn btn-danger"
              >
                Delete
              </button>
            )}
            <button
              onClick={() => navigate('/')}
              className="btn btn-secondary"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ArticleView;

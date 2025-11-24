import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';

const Dashboard = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async (searchQuery = '') => {
    try {
      const params = searchQuery ? { search: searchQuery } : {};
      const response = await api.get('/articles', { params });
      setArticles(response.data.articles);
    } catch (error) {
      console.error('Error fetching articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchArticles(search);
  };

  const handleArticleClick = (id) => {
    navigate(`/articles/${id}`);
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h2 style={{ marginBottom: '1rem' }}>My Articles</h2>
        
        <form onSubmit={handleSearch} className="search-bar">
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>

        {loading ? (
          <div className="loading">Loading articles...</div>
        ) : articles.length === 0 ? (
          <div className="card">
            <p>No articles found. Create your first article!</p>
          </div>
        ) : (
          <div className="article-grid">
            {articles.map((article) => (
              <div
                key={article._id}
                className="article-card"
                onClick={() => handleArticleClick(article._id)}
              >
                <h3>{article.title}</h3>
                <div className="meta">
                  By {article.createdBy?.name} • {new Date(article.createdAt).toLocaleDateString()}
                </div>
                <p style={{ marginTop: '0.5rem', color: '#7f8c8d' }}>
                  {article.content.substring(0, 150)}...
                </p>
                {article.tags.length > 0 && (
                  <div className="tags">
                    {article.tags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                )}
                {article.summary && (
                  <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#27ae60' }}>
                    ✓ Summary available
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;

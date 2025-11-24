import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>
          <h1>🧠 Knowledge Hub</h1>
        </Link>
        <div className="navbar-actions">
          <span>Welcome, {user?.name}</span>
          {isAdmin && (
            <Link to="/admin/users" className="btn btn-secondary">
              Users
            </Link>
          )}
          <Link to="/articles/new" className="btn btn-primary">
            New Article
          </Link>
          <button onClick={handleLogout} className="btn btn-secondary">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

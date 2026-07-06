import { Link, useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, Package, Tags } from 'lucide-react';

export default function Navbar({ setIsAuthenticated }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">InventoryPro</div>
      <div className="nav-links" style={{ display: 'flex', alignItems: 'center' }}>
        <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <LayoutDashboard size={18} /> Dashboard
        </Link>
        <Link to="/products" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Package size={18} /> Products
        </Link>
        <Link to="/categories" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Tags size={18} /> Categories
        </Link>
        <button 
          onClick={handleLogout}
          style={{ 
            marginLeft: '2rem', 
            background: 'transparent', 
            border: '1px solid var(--error-color)',
            color: 'var(--error-color)',
            width: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
          }}
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </nav>
  );
}

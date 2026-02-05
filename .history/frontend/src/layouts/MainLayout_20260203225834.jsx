import { Link, Outlet, useLocation } from 'react-router-dom';

function MainLayout() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div>
      <header style={headerStyle}>
        <div style={headerContentStyle}>
          <h1 style={titleStyle}>SDLC Task Manager</h1>
          <nav style={navStyle}>
            <Link 
              to="/" 
              style={isActive('/') ? activeNavLinkStyle : navLinkStyle}
            >
              Home
            </Link>
            <Link 
              to="/users" 
              style={isActive('/users') ? activeNavLinkStyle : navLinkStyle}
            >
              Users
            </Link>
            <Link 
              to="/dashboard" 
              style={isActive('/dashboard') ? activeNavLinkStyle : navLinkStyle}
            >
              Dashboard
            </Link>
          </nav>
        </div>
      </header>
      
      <main style={mainStyle}>
        <Outlet />
      </main>
    </div>
  );
}

const headerStyle = {
  backgroundColor: 'white',
  borderBottom: '2px solid #e1e8ed',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
};

const headerContentStyle = {
  maxWidth: '1400px',
  margin: '0 auto',
  padding: '1rem 2rem',
};

const titleStyle = {
  margin: '0 0 1rem 0',
  fontSize: '1.75rem',
  fontWeight: '600',
  color: '#1a1a1a',
};

const navStyle = {
  display: 'flex',
  gap: '0.5rem',
};

const navLinkStyle = {
  textDecoration: 'none',
  color: '#555',
  fontSize: '0.95rem',
  fontWeight: '500',
  padding: '0.5rem 1rem',
  borderRadius: '6px',
  transition: 'background-color 0.2s ease',
};

const activeNavLinkStyle = {
  ...navLinkStyle,
  backgroundColor: '#0066cc',
  color: 'white',
};

const mainStyle = {
  maxWidth: '1400px',
  margin: '0 auto',
  padding: '2rem',
};

export default MainLayout;

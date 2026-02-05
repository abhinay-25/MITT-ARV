import { Link, Outlet } from 'react-router-dom';

function MainLayout() {
  return (
    <div>
      <header style={headerStyle}>
        <h1 style={titleStyle}>SDLC Task Manager</h1>
        <nav style={navStyle}>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/users" style={linkStyle}>Users</Link>
          <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
        </nav>
      </header>
      
      <main style={mainStyle}>
        <Outlet />
      </main>
    </div>
  );
}

const headerStyle = {
  padding: '1rem 2rem',
  borderBottom: '1px solid #ddd',
  marginBottom: '2rem',
};

const titleStyle = {
  margin: '0 0 1rem 0',
  fontSize: '1.5rem',
};

const navStyle = {
  display: 'flex',
  gap: '1.5rem',
};

const linkStyle = {
  textDecoration: 'none',
  color: '#0066cc',
  fontSize: '1rem',
};

export default MainLayout;

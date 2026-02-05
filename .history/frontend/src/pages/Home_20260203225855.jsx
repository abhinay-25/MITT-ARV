function Home() {
  return (
    <div style={containerStyle}>
      <div style={heroStyle}>
        <h2 style={headingStyle}>Welcome to SDLC Task Manager</h2>
        <p style={subheadingStyle}>
          A complete solution for managing software development lifecycle tasks
        </p>
      </div>

      <div style={featuresStyle}>
        <div style={featureCardStyle}>
          <h3 style={featureTitleStyle}>User Management</h3>
          <p style={featureTextStyle}>
            Create and manage team members with different roles
          </p>
        </div>

        <div style={featureCardStyle}>
          <h3 style={featureTitleStyle}>Task Dashboard</h3>
          <p style={featureTextStyle}>
            Visualize tasks across SDLC stages with Kanban board
          </p>
        </div>

        <div style={featureCardStyle}>
          <h3 style={featureTitleStyle}>Complete History</h3>
          <p style={featureTextStyle}>
            Track every stage transition with immutable audit trail
          </p>
        </div>
      </div>
    </div>
  );
}

const containerStyle = {
  maxWidth: '900px',
  margin: '0 auto',
};

const heroStyle = {
  textAlign: 'center',
  padding: '3rem 1rem',
};

const headingStyle = {
  fontSize: '2rem',
  fontWeight: '600',
  marginBottom: '1rem',
  color: '#1a1a1a',
};

const subheadingStyle = {
  fontSize: '1.1rem',
  color: '#666',
  lineHeight: '1.6',
};

const featuresStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '1.5rem',
  marginTop: '2rem',
};

const featureCardStyle = {
  backgroundColor: 'white',
  padding: '1.5rem',
  borderRadius: '8px',
  border: '1px solid #e1e8ed',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
};

const featureTitleStyle = {
  fontSize: '1.1rem',
  fontWeight: '600',
  marginBottom: '0.75rem',
  color: '#0066cc',
};

const featureTextStyle = {
  fontSize: '0.95rem',
  color: '#666',
  lineHeight: '1.5',
};

export default Home;

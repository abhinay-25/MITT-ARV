import { useState, useEffect } from 'react';
import { getUsers, createUser } from '../services/api';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'member'
  });

  // Fetch users on page load
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await getUsers();
      setUsers(response.data || []);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      setSubmitting(true);
      await createUser(formData);
      
      // Clear form
      setFormData({
        name: '',
        email: '',
        role: 'member'
      });

      // Refresh user list
      await fetchUsers();
    } catch (error) {
      console.error('Failed to create user:', error);
      alert('Failed to create user. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2 style={pageHeadingStyle}>User Management</h2>

      {/* Create User Form */}
      <div style={formContainerStyle}>
        <h3 style={sectionHeadingStyle}>Create New User</h3>
        <form onSubmit={handleSubmit} style={formStyle}>
          <div style={fieldStyle}>
            <label htmlFor="name" style={labelStyle}>Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              disabled={submitting}
              style={inputStyle}
              placeholder="Enter user name"
            />
          </div>

          <div style={fieldStyle}>
            <label htmlFor="email" style={labelStyle}>Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              disabled={submitting}
              style={inputStyle}
              placeholder="user@example.com"
            />
          </div>

          <div style={fieldStyle}>
            <label htmlFor="role" style={labelStyle}>Role</label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              disabled={submitting}
              style={inputStyle}
            >
              <option value="member">Member</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button 
            type="submit" 
            style={buttonStyle}
            disabled={submitting}
          >
            {submitting ? 'Creating...' : 'Create User'}
          </button>
        </form>
      </div>

      {/* User List */}
      <div style={listContainerStyle}>
        <h3 style={sectionHeadingStyle}>Existing Users</h3>
        
        {loading ? (
          <div style={loadingStyle}>Loading users...</div>
        ) : users.length === 0 ? (
          <div style={emptyStateStyle}>
            <p>No users found.</p>
            <p style={emptySubtextStyle}>Create your first user using the form above.</p>
          </div>
        ) : (
          <div style={tableWrapperStyle}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>Name</th>
                  <th style={thStyle}>Email</th>
                  <th style={thStyle}>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} style={trStyle}>
                    <td style={tdStyle}>{user.name}</td>
                    <td style={tdStyle}>{user.email}</td>
                    <td style={tdStyle}>
                      <span style={user.role === 'admin' ? adminBadgeStyle : memberBadgeStyle}>
                        {user.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// Simple inline styles
const pageHeadingStyle = {
  fontSize: '1.75rem',
  fontWeight: '600',
  marginBottom: '2rem',
  color: '#1a1a1a',
};

const sectionHeadingStyle = {
  fontSize: '1.2rem',
  fontWeight: '600',
  marginBottom: '1rem',
  color: '#333',
};

const formContainerStyle = {
  marginBottom: '2.5rem',
  padding: '1.5rem',
  backgroundColor: 'white',
  border: '1px solid #e1e8ed',
  borderRadius: '8px',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem',
  maxWidth: '500px',
};

const fieldStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
};

const labelStyle = {
  fontSize: '0.9rem',
  fontWeight: '500',
  color: '#555',
};

const inputStyle = {
  padding: '0.75rem',
  fontSize: '0.95rem',
  border: '1px solid #d1d5db',
  borderRadius: '6px',
  transition: 'border-color 0.2s ease',
};

const buttonStyle = {
  padding: '0.75rem 1.5rem',
  fontSize: '1rem',
  fontWeight: '500',
  backgroundColor: '#0066cc',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  transition: 'background-color 0.2s ease',
};

const listContainerStyle = {
  marginTop: '2rem',
};

const loadingStyle = {
  padding: '3rem',
  textAlign: 'center',
  fontSize: '1rem',
  color: '#666',
  backgroundColor: 'white',
  borderRadius: '8px',
  border: '1px solid #e1e8ed',
};

const emptyStateStyle = {
  padding: '3rem',
  textAlign: 'center',
  backgroundColor: 'white',
  borderRadius: '8px',
  border: '1px solid #e1e8ed',
  color: '#666',
};

const emptySubtextStyle = {
  fontSize: '0.9rem',
  marginTop: '0.5rem',
  color: '#999',
};

const tableWrapperStyle = {
  backgroundColor: 'white',
  borderRadius: '8px',
  border: '1px solid #e1e8ed',
  overflow: 'hidden',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
};

const thStyle = {
  textAlign: 'left',
  padding: '1rem',
  backgroundColor: '#f9fafb',
  borderBottom: '2px solid #e1e8ed',
  fontWeight: '600',
  fontSize: '0.9rem',
  color: '#555',
};

const trStyle = {
  transition: 'background-color 0.15s ease',
};

const tdStyle = {
  padding: '1rem',
  borderBottom: '1px solid #e1e8ed',
  fontSize: '0.95rem',
  color: '#333',
};

const adminBadgeStyle = {
  display: 'inline-block',
  padding: '0.25rem 0.75rem',
  backgroundColor: '#fef3c7',
  color: '#92400e',
  borderRadius: '12px',
  fontSize: '0.85rem',
  fontWeight: '500',
  textTransform: 'capitalize',
};

const memberBadgeStyle = {
  display: 'inline-block',
  padding: '0.25rem 0.75rem',
  backgroundColor: '#dbeafe',
  color: '#1e40af',
  borderRadius: '12px',
  fontSize: '0.85rem',
  fontWeight: '500',
  textTransform: 'capitalize',
};

export default Users;

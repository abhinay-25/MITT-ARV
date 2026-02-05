import { useState, useEffect } from 'react';
import { createTask, getUsers } from '../services/api';

function Home() {
  const [users, setUsers] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignedTo: ''
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response.data || []);
    } catch (error) {
      console.error('Failed to fetch users:', error);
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

    if (!formData.title || !formData.assignedTo) {
      alert('Please fill in required fields (Title and Assigned To)');
      return;
    }

    try {
      setSubmitting(true);
      await createTask(formData);
      
      alert('Task created successfully! Go to Dashboard to view it.');
      
      // Clear form
      setFormData({
        title: '',
        description: '',
        assignedTo: ''
      });
    } catch (error) {
      console.error('Failed to create task:', error);
      alert('Failed to create task. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={containerStyle}>
      <div style={heroStyle}>
        <h2 style={headingStyle}>Welcome to SDLC Task Manager</h2>
        <p style={subheadingStyle}>
          A complete solution for managing software development lifecycle tasks
        </p>
      </div>

      {/* Task Creation Form */}
      <div style={createTaskSectionStyle}>
        <h3 style={sectionHeadingStyle}>Create New Task</h3>
        <form onSubmit={handleSubmit} style={formStyle}>
          <div style={fieldStyle}>
            <label htmlFor="title" style={labelStyle}>Task Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              disabled={submitting}
              style={inputStyle}
              placeholder="Enter task title"
            />
          </div>

          <div style={fieldStyle}>
            <label htmlFor="description" style={labelStyle}>Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              disabled={submitting}
              style={textareaStyle}
              placeholder="Enter task description (optional)"
              rows={4}
            />
          </div>

          <div style={fieldStyle}>
            <label htmlFor="assignedTo" style={labelStyle}>Assign To *</label>
            <select
              id="assignedTo"
              name="assignedTo"
              value={formData.assignedTo}
              onChange={handleInputChange}
              required
              disabled={submitting || users.length === 0}
              style={selectStyle}
            >
              <option value="">Select a user</option>
              {users.map(user => (
                <option key={user._id} value={user._id}>
                  {user.name} ({user.email})
                </option>
              ))}
            </select>
            {users.length === 0 && (
              <p style={helpTextStyle}>
                No users available. Please create users first in the Users page.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting || users.length === 0}
            style={submitting ? { ...buttonStyle, ...buttonDisabledStyle } : buttonStyle}
          >
            {submitting ? 'Creating...' : 'Create Task'}
          </button>
        </form>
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

const createTaskSectionStyle = {
  backgroundColor: 'white',
  padding: '2rem',
  borderRadius: '8px',
  border: '1px solid #e1e8ed',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
  marginBottom: '2rem',
};

const sectionHeadingStyle = {
  fontSize: '1.5rem',
  fontWeight: '600',
  marginBottom: '1.5rem',
  color: '#1a1a1a',
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem',
};

const fieldStyle = {
  display: 'flex',
  flexDirection: 'column',
};

const labelStyle = {
  fontSize: '0.9rem',
  fontWeight: '500',
  marginBottom: '0.5rem',
  color: '#333',
};

const inputStyle = {
  padding: '0.75rem',
  fontSize: '1rem',
  border: '1px solid #d1d5db',
  borderRadius: '6px',
  outline: 'none',
  transition: 'border-color 0.2s ease',
};

const textareaStyle = {
  padding: '0.75rem',
  fontSize: '1rem',
  border: '1px solid #d1d5db',
  borderRadius: '6px',
  outline: 'none',
  fontFamily: 'inherit',
  resize: 'vertical',
  transition: 'border-color 0.2s ease',
};

const selectStyle = {
  padding: '0.75rem',
  fontSize: '1rem',
  border: '1px solid #d1d5db',
  borderRadius: '6px',
  outline: 'none',
  backgroundColor: 'white',
  cursor: 'pointer',
};

const buttonStyle = {
  padding: '0.875rem 1.5rem',
  fontSize: '1rem',
  fontWeight: '500',
  color: 'white',
  backgroundColor: '#0066cc',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  transition: 'background-color 0.2s ease',
};

const buttonDisabledStyle = {
  backgroundColor: '#9ca3af',
  cursor: 'not-allowed',
};

const helpTextStyle = {
  fontSize: '0.85rem',
  color: '#ef4444',
  marginTop: '0.5rem',
};

export default Home;

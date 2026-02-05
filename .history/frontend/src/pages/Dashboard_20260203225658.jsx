import { useState, useEffect } from 'react';
import { getTasks, getUsers, moveTaskStage } from '../services/api';

// Define SDLC stages
const STAGES = ['Backlog', 'In Progress', 'Review', 'Done'];

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [tasksResponse, usersResponse] = await Promise.all([
        getTasks(),
        getUsers()
      ]);
      
      setTasks(tasksResponse.data || []);
      setUsers(usersResponse.data || []);
      
      // Set first user as current user for demo purposes
      if (usersResponse.data && usersResponse.data.length > 0) {
        setCurrentUser(usersResponse.data[0]._id);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getUserName = (userId) => {
    const user = users.find(u => u._id === userId);
    return user ? user.name : 'Unassigned';
  };

  const handleStageChange = async (taskId, fromStage, toStage) => {
    if (fromStage === toStage) {
      return;
    }

    if (!currentUser) {
      alert('No user available to record stage change');
      return;
    }

    try {
      await moveTaskStage(taskId, {
        toStage,
        changedBy: currentUser,
        comment: `Moved from ${fromStage} to ${toStage}`
      });

      // Refresh tasks after successful move
      fetchData();
    } catch (error) {
      console.error('Failed to move task:', error);
      alert('Failed to move task. Please try again.');
    }
  };

  const getTasksByStage = (stage) => {
    return tasks.filter(task => task.currentStage === stage);
  };

  if (loading) {
    return (
      <div>
        <h2>Task Dashboard</h2>
        <p>Loading tasks...</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Task Dashboard</h2>
      
      <div style={boardStyle}>
        {STAGES.map(stage => (
          <div key={stage} style={columnStyle}>
            <h3 style={columnHeaderStyle}>{stage}</h3>
            <div style={columnContentStyle}>
              {getTasksByStage(stage).length === 0 ? (
                <p style={emptyStateStyle}>No tasks</p>
              ) : (
                getTasksByStage(stage).map(task => (
                  <div key={task._id} style={taskCardStyle}>
                    <h4 style={taskTitleStyle}>{task.title}</h4>
                    <p style={taskAssigneeStyle}>
                      Assigned to: {getUserName(task.assignedTo)}
                    </p>
                    
                    <div style={taskActionsStyle}>
                      <label htmlFor={`stage-${task._id}`} style={labelStyle}>
                        Move to:
                      </label>
                      <select
                        id={`stage-${task._id}`}
                        value={task.currentStage}
                        onChange={(e) => handleStageChange(task._id, task.currentStage, e.target.value)}
                        style={selectStyle}
                      >
                        {STAGES.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Styles
const boardStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '1rem',
  marginTop: '1.5rem',
};

const columnStyle = {
  border: '1px solid #ddd',
  borderRadius: '4px',
  backgroundColor: '#f9f9f9',
  minHeight: '400px',
};

const columnHeaderStyle = {
  margin: 0,
  padding: '1rem',
  backgroundColor: '#e0e0e0',
  borderBottom: '1px solid #ddd',
  fontSize: '1rem',
  fontWeight: '600',
};

const columnContentStyle = {
  padding: '0.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
};

const taskCardStyle = {
  backgroundColor: 'white',
  border: '1px solid #ddd',
  borderRadius: '4px',
  padding: '0.75rem',
};

const taskTitleStyle = {
  margin: '0 0 0.5rem 0',
  fontSize: '0.95rem',
  fontWeight: '600',
};

const taskAssigneeStyle = {
  margin: '0 0 0.75rem 0',
  fontSize: '0.85rem',
  color: '#666',
};

const taskActionsStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
};

const labelStyle = {
  fontSize: '0.85rem',
  fontWeight: '500',
};

const selectStyle = {
  flex: 1,
  padding: '0.25rem',
  fontSize: '0.85rem',
  border: '1px solid #ddd',
  borderRadius: '4px',
};

const emptyStateStyle = {
  fontSize: '0.85rem',
  color: '#999',
  textAlign: 'center',
  padding: '1rem',
};

export default Dashboard;

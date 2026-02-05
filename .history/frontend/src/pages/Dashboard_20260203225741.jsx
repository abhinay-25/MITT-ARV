import { useState, useEffect } from 'react';
import { getTasks, getUsers, moveTaskStage } from '../services/api';

// Define SDLC stages
const STAGES = ['Backlog', 'In Progress', 'Review', 'Done'];

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);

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

  const openHistoryModal = (task) => {
    setSelectedTask(task);
  };

  const closeHistoryModal = () => {
    setSelectedTask(null);
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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

                    <button
                      onClick={() => openHistoryModal(task)}
                      style={historyButtonStyle}
                    >
                      View History
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {/* History Modal */}
      {selectedTask && (
        <div style={modalOverlayStyle} onClick={closeHistoryModal}>
          <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
            <div style={modalHeaderStyle}>
              <h3 style={modalTitleStyle}>Task History</h3>
              <button onClick={closeHistoryModal} style={closeButtonStyle}>
                ×
              </button>
            </div>

            <div style={modalBodyStyle}>
              <div style={taskInfoStyle}>
                <h4>{selectedTask.title}</h4>
                <p>Current Stage: <strong>{selectedTask.currentStage}</strong></p>
              </div>

              <h4 style={historyHeaderStyle}>History Timeline</h4>

              {!selectedTask.history || selectedTask.history.length === 0 ? (
                <p style={emptyHistoryStyle}>No history available for this task.</p>
              ) : (
                <div style={timelineStyle}>
                  {selectedTask.history.map((entry, index) => (
                    <div key={index} style={timelineEntryStyle}>
                      <div style={timelineDotStyle}></div>
                      <div style={timelineContentStyle}>
                        <div style={stageTransitionStyle}>
                          <span style={stageFromStyle}>{entry.fromStage}</span>
                          <span style={arrowStyle}>→</span>
                          <span style={stageToStyle}>{entry.toStage}</span>
                        </div>
                        <p style={historyMetaStyle}>
                          Changed by: <strong>{getUserName(entry.changedBy)}</strong>
                        </p>
                        <p style={historyMetaStyle}>
                          {formatTimestamp(entry.timestamp)}
                        </p>
                        {entry.comment && (
                          <p style={historyCommentStyle}>
                            <em>{entry.comment}</em>
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
const historyButtonStyle = {
  marginTop: '0.5rem',
  padding: '0.4rem',
  fontSize: '0.8rem',
  backgroundColor: '#f0f0f0',
  border: '1px solid #ddd',
  borderRadius: '4px',
  cursor: 'pointer',
  width: '100%',
};

// Modal styles
const modalOverlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1000,
};

const modalContentStyle = {
  backgroundColor: 'white',
  borderRadius: '8px',
  maxWidth: '600px',
  width: '90%',
  maxHeight: '80vh',
  overflow: 'auto',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
};

const modalHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 1.5rem',
  borderBottom: '1px solid #ddd',
};

const modalTitleStyle = {
  margin: 0,
  fontSize: '1.25rem',
};

const closeButtonStyle = {
  fontSize: '2rem',
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  color: '#666',
  lineHeight: 1,
};

const modalBodyStyle = {
  padding: '1.5rem',
};

const taskInfoStyle = {
  marginBottom: '1.5rem',
  padding: '1rem',
  backgroundColor: '#f9f9f9',
  borderRadius: '4px',
};

const historyHeaderStyle = {
  marginTop: '1.5rem',
  marginBottom: '1rem',
  fontSize: '1.1rem',
};

const emptyHistoryStyle = {
  color: '#999',
  fontStyle: 'italic',
  textAlign: 'center',
  padding: '2rem',
};

const timelineStyle = {
  position: 'relative',
  paddingLeft: '2rem',
};

const timelineEntryStyle = {
  position: 'relative',
  paddingBottom: '1.5rem',
  borderLeft: '2px solid #ddd',
};

const timelineDotStyle = {
  position: 'absolute',
  left: '-6px',
  top: '8px',
  width: '10px',
  height: '10px',
  borderRadius: '50%',
  backgroundColor: '#0066cc',
  border: '2px solid white',
};

const timelineContentStyle = {
  paddingLeft: '1rem',
};

const stageTransitionStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  marginBottom: '0.5rem',
  fontSize: '1rem',
  fontWeight: '600',
};

const stageFromStyle = {
  color: '#666',
};

const arrowStyle = {
  color: '#0066cc',
  fontSize: '1.2rem',
};

const stageToStyle = {
  color: '#0066cc',
};

const historyMetaStyle = {
  margin: '0.25rem 0',
  fontSize: '0.85rem',
  color: '#666',
};

const historyCommentStyle = {
  marginTop: '0.5rem',
  fontSize: '0.9rem',
  color: '#444',
  padding: '0.5rem',
  backgroundColor: '#f5f5f5',
  borderRadius: '4px',
};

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

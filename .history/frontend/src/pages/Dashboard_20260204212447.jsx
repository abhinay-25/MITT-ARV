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
        <h2 style={pageHeadingStyle}>Task Dashboard</h2>
        <div style={loadingContainerStyle}>
          <p>Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 style={pageHeadingStyle}>Task Dashboard</h2>
      
      {tasks.length === 0 ? (
        <div style={emptyDashboardStyle}>
          <p>No tasks available.</p>
          <p style={emptySubtextStyle}>Tasks will appear here once created.</p>
        </div>
      ) : (
        <div style={boardStyle}>
          {STAGES.map(stage => (
            <div key={stage} style={columnStyle}>
              <h3 style={columnHeaderStyle}>
                {stage}
                <span style={countBadgeStyle}>
                  {getTasksByStage(stage).length}
                </span>
              </h3>
              <div style={columnContentStyle}>
                {getTasksByStage(stage).length === 0 ? (
                  <p style={emptyStateStyle}>No tasks</p>
                ) : (
                  getTasksByStage(stage).map(task => (
                    <div key={task._id} style={taskCardStyle}>
                      <h4 style={taskTitleStyle}>{task.title}</h4>
                      <p style={taskAssigneeStyle}>
                        👤 {getUserName(task.assignedTo)}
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
                        📋 View History
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}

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
    </div>
  );
}

// Styles
const historyButtonStyle = {
  marginTop: '0.5rem',
  padding: '0.5rem',
  fontSize: '0.85rem',
  fontWeight: '500',
  backgroundColor: 'white',
  border: '1px solid #d1d5db',
  borderRadius: '6px',
  cursor: 'pointer',
  width: '100%',
  transition: 'background-color 0.2s ease',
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

const modalConten12px',
  maxWidth: '700px',
  width: '90%',
  maxHeight: '85vh',
  overflow: 'auto',
  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04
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

const taskInf.25rem',
  backgroundColor: '#f9fafb',
  borderRadius: '8px',
  border: '1px solid #e1e8ed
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
const pageHeadingStyle = {
  fontSize: '1.75rem',
  fontWeight: '600',
  marginBottom: '2rem',
  color: '#1a1a1a',
};

const loadingContainerStyle = {
  padding: '3rem',
  textAlign: 'center',
  fontSize: '1rem',
  color: '#666',
  backgroundColor: 'white',
  borderRadius: '8px',
  border: '1px solid #e1e8ed',
};

const emptyDashboardStyle = {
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

const boardStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '1.25rem',
  marginTop: '1.5rem',
};

const columnStyle = {
  border: '1px solid #e1e8ed',
  borderRadius: '8px',
  backgroundColor: 'white',
  minHeight: '500px',
  display: 'flex',
  flexDirection: 'column',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
};

const columnHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  margin: 0,
  padding: '1rem 1.25rem',
  backgroundColor: '#f9fafb',
  borderBottom: '2px solid #e1e8ed',
  fontSize: '1rem',
  fontWeight: '600',
  color: '#333',
};

const countBadgeStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: '24px',
  height: '24px',
  padding: '0 0.5rem',
  backgroundColor: '#0066cc',
  color: 'white',
  borderRadius: '12px',
  fontSize: '0.8rem',
  fontWeight: '600',
};

const columnContentStyle = {
  padding: '0.75rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  flex: 1,
};

const taskCardStyle = {
  backgroundColor: '#fafbfc',
  border: '1px solid #e1e8ed',
  borderRadius: '6px',
  padding: '1rem',
  transition: 'box-shadow 0.2s ease, transform 0.2s ease',
  cursor: 'default',
};

const taskTitleStyle = {
  margin: '0 0 0.75rem 0',
  fontSize: '1rem',
  fontWeight: '600',
  color: '#1a1a1a',
  lineHeight: '1.4',
};

const taskAssigneeStyle = {
  margin: '0 0 1rem 0',
  fontSize: '0.9rem',
  color: '#666',
};

const taskActionsStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  marginBottom: '0.75rem',
};

const labelStyle = {
  fontSize: '0.85rem',
  fontWeight: '500',
  color: '#555',
};

const selectStyle = {
  padding: '0.5rem',
  fontSize: '0.9rem',
  border: '1px solid #d1d5db',
  borderRadius: '6px',
  backgroundColor: 'white',
  cursor: 'pointer',
};

const emptyStateStyle = {
  fontSize: '0.9rem',
  color: '#999',
  textAlign: 'center',
  padding: '2rem 1rem',
  fontStyle: 'italic',
};

export default Dashboard;

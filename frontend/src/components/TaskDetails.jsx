import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTaskDetails();
  }, [id]);

  const fetchTaskDetails = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `http://localhost:9000/api/tasks/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        setTask(response.data.task);
      }
    } catch (error) {
      console.error('Error fetching task:', error);
    } finally {
      setLoading(false);
    }
  };


  // TaskDetails.jsx me yeh functions add karo (handleSubmit ke baad)

const handleDelete = async () => {
  if (!window.confirm('Are you sure you want to delete this task?')) return;
  
  try {
    const token = localStorage.getItem('token');
    await axios.delete(
      `http://localhost:9000/api/tasks/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    
    toast.success('Task deleted successfully!');
    navigate('/dashboard');
  } catch (error) {
    console.error('Error deleting task:', error);
    toast.error('Failed to delete task');
  }
};

const handleMarkComplete = async () => {
  try {
    const token = localStorage.getItem('token');
    await axios.put(
      `http://localhost:9000/api/tasks/${id}/status`,
      { status: 'completed' },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    
    toast.success('Task marked as completed!');
    fetchTaskDetails(); 
  } catch (error) {
    console.error('Error marking task complete:', error);
    toast.error('Failed to update task');
  }
};

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700">Task not found</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="mt-4 bg-teal-500 text-white px-4 py-2 rounded"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Task Details</h1>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Back to Dashboard
          </button>
        </div>

        {/* Task Card */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{task.title}</h2>
              <div className="flex gap-4 mt-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(task.priority)}`}>
                  {task.priority.toUpperCase()} Priority
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(task.status)}`}>
                  {task.status.toUpperCase()}
                </span>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-sm text-gray-500">Created By</p>
              <p className="font-medium">{task.userId?.name || 'Unknown'}</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Description</h3>
            <div className="bg-gray-50 p-4 rounded border">
              <p className="text-gray-700 whitespace-pre-line">
                {task.description || 'No description provided.'}
              </p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Due Date</h3>
              <div className="bg-gray-50 p-4 rounded border">
                <p className="text-gray-700">
                  {new Date(task.dueDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {new Date(task.dueDate) > new Date() ? 'Upcoming' : 'Overdue'}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Timestamps</h3>
              <div className="bg-gray-50 p-4 rounded border space-y-2">
                <div>
                  <p className="text-sm text-gray-500">Created</p>
                  <p className="text-gray-700">
                    {new Date(task.createdAt).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Last Updated</p>
                  <p className="text-gray-700">
                    {new Date(task.updatedAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6 border-t">
            <button
              onClick={() => navigate(`/edit-task/${task._id}`)}
              className="bg-teal-500 text-white px-6 py-2 rounded hover:bg-teal-600"
            >
              Edit Task
            </button>
            <button
                onClick={handleDelete}
                className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600"
            >
                Delete Task
            </button>


            {task.status !== 'completed' && (
                <button
                onClick={handleMarkComplete}
                className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
                >
                Mark as Complete
                </button>
            )}

            {task.status === 'completed' && (
                <span className="bg-green-100 text-green-800 px-6 py-2 rounded font-medium">
                ✓ Completed
                </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;
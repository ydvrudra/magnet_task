import React, { useState } from 'react';
import { useAuth } from '../../context/authContext';
import { useNavigate } from 'react-router-dom';
import TaskForm from '../../components/TaskForm'; 
import TaskList from '../../components/TaskList'; 
import PriorityBoard from '../../components/PriorityBoard';



const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [refreshTasks, setRefreshTasks] = useState(false);
  const [activeView, setActiveView] = useState('list');
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleTaskCreated = (newTask) => {
    console.log('Task created:', newTask);
    setShowTaskForm(false);
    setRefreshTasks(prev => !prev); 
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-lg shadow">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Task Management System</h1>
          <p className="text-gray-600">Welcome, {user?.name}!</p>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* View Toggle Buttons */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveView('list')}
          className={`px-4 py-2 rounded ${activeView === 'list' ? 'bg-teal-500 text-white' : 'bg-gray-200'}`}
        >
          📋 List View
        </button>
        <button
          onClick={() => setActiveView('board')}
          className={`px-4 py-2 rounded ${activeView === 'board' ? 'bg-teal-500 text-white' : 'bg-gray-200'}`}
        >
          🎯 Priority Board
        </button>
      </div>

      {/* Task Creation */}
      {showTaskForm && (
        <div className="mb-8">
          <TaskForm onTaskCreated={handleTaskCreated} />
          <button
            onClick={() => setShowTaskForm(false)}
            className="mt-4 text-gray-600 hover:text-gray-800"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Create Task Button */}
      {!showTaskForm && (
        <div className="mb-8 text-center">
          <button
            onClick={() => setShowTaskForm(true)}
            className="bg-teal-500 text-white px-6 py-3 rounded-lg hover:bg-teal-600"
          >
            + Create New Task
          </button>
        </div>
      )}

      {/* Conditional Rendering based on activeView */}
      {activeView === 'list' ? (
        /* Task List View */
        <div className="mb-8">
          <TaskList key={refreshTasks} />
        </div>
      ) : (
        /* Priority Board View */
        <div className="mb-8">
          <PriorityBoard />
        </div>
      )}

      {/* Optional: Always show priority summary */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Priority Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <h3 className="text-lg font-bold text-red-700 mb-2">High Priority</h3>
            <p className="text-gray-600">Urgent tasks that need immediate attention</p>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
            <h3 className="text-lg font-bold text-yellow-700 mb-2">Medium Priority</h3>
            <p className="text-gray-600">Important tasks to complete soon</p>
          </div>

          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
            <h3 className="text-lg font-bold text-green-700 mb-2">Low Priority</h3>
            <p className="text-gray-600">Tasks that can be done later</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
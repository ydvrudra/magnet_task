// frontend/src/components/TaskForm.jsx
import React, { useState } from 'react';
import axios from 'axios';

const TaskForm = ({ onTaskCreated, editingTask }) => {
  const [formData, setFormData] = useState({
    title: editingTask?.title || '',
    description: editingTask?.description || '',
    dueDate: editingTask?.dueDate ? editingTask.dueDate.split('T')[0] : '',
    priority: editingTask?.priority || 'medium'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const token = localStorage.getItem('token');
      const url = editingTask 
        ? `http://localhost:9000/api/tasks/${editingTask._id}`
        : 'http://localhost:9000/api/tasks';
      
      const method = editingTask ? 'put' : 'post';
      
      const response = await axios[method](url, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (onTaskCreated) onTaskCreated(response.data.task);
      setFormData({ title: '', description: '', dueDate: '', priority: 'medium' });
    } catch (error) {
      console.error('Error saving task:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">
        {editingTask ? 'Edit Task' : 'Create New Task'}
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Title *</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            className="w-full border rounded px-3 py-2"
            placeholder="Enter task title"
          />
        </div>
        
        <div>
          <label className="block text-gray-700 mb-1">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            className="w-full border rounded px-3 py-2"
            rows="3"
            placeholder="Enter task description"
          />
        </div>
        
        <div>
          <label className="block text-gray-700 mb-1">Due Date *</label>
          <input
            type="date"
            required
            value={formData.dueDate}
            onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
            className="w-full border rounded px-3 py-2"
          />
        </div>
        
        <div>
          <label className="block text-gray-700 mb-1">Priority</label>
          <select
            value={formData.priority}
            onChange={(e) => setFormData({...formData, priority: e.target.value})}
            className="w-full border rounded px-3 py-2"
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-teal-500 text-white py-2 rounded hover:bg-teal-600 disabled:bg-teal-300"
        >
          {loading ? 'Saving...' : (editingTask ? 'Update Task' : 'Create Task')}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
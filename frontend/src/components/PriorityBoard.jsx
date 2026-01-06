import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PriorityBoard = () => {
  const [tasks, setTasks] = useState({
    high: [],
    medium: [],
    low: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        'http://localhost:9000/api/tasks',
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        const taskList = response.data.tasks;
        const groupedTasks = {
          high: taskList.filter(task => task.priority === 'high'),
          medium: taskList.filter(task => task.priority === 'medium'),
          low: taskList.filter(task => task.priority === 'low')
        };
        setTasks(groupedTasks);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePriorityChange = async (taskId, newPriority) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:9000/api/tasks/${taskId}/priority`,
        { priority: newPriority },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasks(); // Refresh
    } catch (error) {
      console.error('Error updating priority:', error);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Priority Board</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* High Priority Column */}
        <div className="border-2 border-red-300 rounded-lg">
          <div className="bg-red-100 p-4 rounded-t">
            <h3 className="text-lg font-bold text-red-700 flex items-center">
              <span className={`w-3 h-3 ${getPriorityColor('high')} rounded-full mr-2`}></span>
              High Priority ({tasks.high.length})
            </h3>
          </div>
          <div className="p-4 space-y-4 min-h-[300px]">
            {tasks.high.map(task => (
              <TaskCard key={task._id} task={task} onPriorityChange={handlePriorityChange} />
            ))}
            {tasks.high.length === 0 && (
              <p className="text-gray-500 text-center py-8">No high priority tasks</p>
            )}
          </div>
        </div>

        {/* Medium Priority Column */}
        <div className="border-2 border-yellow-300 rounded-lg">
          <div className="bg-yellow-100 p-4 rounded-t">
            <h3 className="text-lg font-bold text-yellow-700 flex items-center">
              <span className={`w-3 h-3 ${getPriorityColor('medium')} rounded-full mr-2`}></span>
              Medium Priority ({tasks.medium.length})
            </h3>
          </div>
          <div className="p-4 space-y-4 min-h-[300px]">
            {tasks.medium.map(task => (
              <TaskCard key={task._id} task={task} onPriorityChange={handlePriorityChange} />
            ))}
            {tasks.medium.length === 0 && (
              <p className="text-gray-500 text-center py-8">No medium priority tasks</p>
            )}
          </div>
        </div>

        {/* Low Priority Column */}
        <div className="border-2 border-green-300 rounded-lg">
          <div className="bg-green-100 p-4 rounded-t">
            <h3 className="text-lg font-bold text-green-700 flex items-center">
              <span className={`w-3 h-3 ${getPriorityColor('low')} rounded-full mr-2`}></span>
              Low Priority ({tasks.low.length})
            </h3>
          </div>
          <div className="p-4 space-y-4 min-h-[300px]">
            {tasks.low.map(task => (
              <TaskCard key={task._id} task={task} onPriorityChange={handlePriorityChange} />
            ))}
            {tasks.low.length === 0 && (
              <p className="text-gray-500 text-center py-8">No low priority tasks</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Task Card Component
const TaskCard = ({ task, onPriorityChange }) => {
  return (
    <div className="bg-white border rounded-lg p-4 shadow hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h4 className="font-medium text-gray-800">{task.title}</h4>
          {task.description && (
            <p className="text-sm text-gray-600 mt-1 truncate">{task.description}</p>
          )}
          <div className="flex items-center gap-2 mt-2">
            <span className={`px-2 py-1 text-xs rounded ${task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
              {task.status}
            </span>
            <span className="text-xs text-gray-500">
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </span>
          </div>
        </div>
        
        <div className="flex flex-col gap-2">
          <select
            value={task.priority}
            onChange={(e) => onPriorityChange(task._id, e.target.value)}
            className="text-xs border rounded px-2 py-1"
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default PriorityBoard;
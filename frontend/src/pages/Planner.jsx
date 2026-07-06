import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar as CalendarIcon, CheckCircle, Circle, Plus, Trash2, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Planner = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (user) fetchTasks();
  }, [user]);

  useEffect(() => {
    if (user) fetchTasks();
  }, [user]);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to fetch tasks');
      const data = await res.json();
      setTasks(data.map(t => ({ ...t, id: t._id })));
    } catch (error) {
      console.error('Error fetching tasks', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle || !newTaskDate) return;
    
    setAdding(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/tasks', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title: newTaskTitle,
          date: newTaskDate,
          completed: false
        })
      });
      
      if (!res.ok) throw new Error('Failed to add task');
      const data = await res.json();
      
      const newTask = { ...data, id: data._id };
      setTasks(prev => [...prev, newTask].sort((a, b) => new Date(a.date) - new Date(b.date)));
      setNewTaskTitle('');
      setNewTaskDate('');
      toast.success('Task scheduled successfully');
    } catch (error) {
      console.error('Error adding task', error);
      toast.error('Failed to add task');
    } finally {
      setAdding(false);
    }
  };

  const handleToggleComplete = async (taskId, currentStatus) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ completed: !currentStatus })
      });
      
      if (!res.ok) throw new Error('Failed to update task');
      const data = await res.json();
      setTasks(prev => prev.map(t => t.id === taskId ? { ...data, id: data._id } : t));
    } catch (error) {
      console.error('Error updating task', error);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (!res.ok) throw new Error('Failed to delete task');
      setTasks(prev => prev.filter(t => t.id !== taskId));
      toast.success('Task removed');
    } catch (error) {
      console.error('Error deleting task', error);
    }
  };

  if (loading) return <div className="flex items-center justify-center p-20"><Loader2 className="w-12 h-12 text-primary animate-spin" /></div>;

  return (
    <div className="max-w-5xl mx-auto space-y-6 transition-colors">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-slate-100 flex items-center">
            <CalendarIcon className="w-8 h-8 mr-3 text-indigo-600 dark:text-indigo-400 p-1.5 bg-indigo-100 dark:bg-indigo-950/20 rounded-lg" />
            Weekly Learning Planner
          </h1>
          <p className="text-gray-500 dark:text-slate-400 mt-1">Schedule your study sessions and track your goals</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Add Task Form */}
        <div className="p-6 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl shadow-sm lg:col-span-1 h-fit sticky top-6">
          <h2 className="text-lg font-bold text-gray-800 dark:text-slate-100 mb-4">Add New Task</h2>
          <form onSubmit={handleAddTask} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Task Description</label>
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="e.g. Complete React Basics Module"
                className="w-full px-4 py-2 text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Date</label>
              <input
                type="date"
                value={newTaskDate}
                onChange={(e) => setNewTaskDate(e.target.value)}
                className="w-full px-4 py-2 text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={adding || !newTaskTitle || !newTaskDate}
              className="w-full flex items-center justify-center px-4 py-2 font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-300 transition-colors shadow-lg shadow-indigo-100 dark:shadow-none"
            >
              {adding ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Plus className="w-5 h-5 mr-1" />}
              Save Task
            </button>
          </form>
        </div>

        {/* task List */}
        <div className="lg:col-span-2">
          <div className="p-6 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 dark:text-slate-100 mb-6">Upcoming Planner Tasks</h2>
            
            {tasks.length > 0 ? (
              <div className="space-y-3">
                {tasks.map(task => {
                  const date = new Date(task.date);
                  const formattedDate = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
                  const isPast = date < new Date(new Date().setHours(0,0,0,0)) && !task.completed;
                  
                  return (
                    <div 
                      key={task.id} 
                      className={`flex items-center justify-between p-4 border rounded-xl transition-all ${
                        task.completed 
                          ? 'bg-white dark:bg-slate-800/50 border-gray-100 dark:border-slate-800 opacity-60 dark:opacity-40' 
                          : isPast 
                            ? 'bg-red-50 dark:bg-red-950/20 border-red-100 dark:border-red-900/30' 
                            : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-600 shadow-sm'
                      }`}
                    >
                      <div className="flex items-center flex-1">
                        <button 
                          onClick={() => handleToggleComplete(task.id, task.completed)}
                          className={`mr-4 focus:outline-none transition-colors ${task.completed ? 'text-green-500 dark:text-emerald-400' : 'text-gray-300 dark:text-slate-600 hover:text-indigo-400'}`}
                        >
                          {task.completed ? <CheckCircle className="w-7 h-7" /> : <Circle className="w-7 h-7" />}
                        </button>
                        
                        <div>
                          <p className={`font-medium ${task.completed ? 'text-gray-500 dark:text-slate-500 line-through' : 'text-gray-800 dark:text-slate-100'}`}>
                            {task.title}
                          </p>
                          <p className={`text-sm ${isPast ? 'text-red-500 dark:text-red-400 font-medium' : 'text-gray-500 dark:text-slate-400'}`}>
                            {isPast && !task.completed ? 'Overdue - ' : ''}{formattedDate}
                          </p>
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => handleDelete(task.id)}
                        className="p-2 ml-4 text-gray-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors focus:outline-none"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-gray-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/50">
                <CalendarIcon className="w-16 h-16 text-gray-400 dark:text-slate-600 mb-4" />
                <h3 className="text-lg font-medium text-gray-600 dark:text-slate-400 mb-2">Your planner is empty</h3>
                <p className="text-sm text-gray-500 dark:text-slate-500 max-w-sm">Use the form to schedule your learning sessions and stay on track with your career goals.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Planner;

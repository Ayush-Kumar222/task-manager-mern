import { createContext, useContext, useState, useCallback } from 'react';
import {
  fetchTasks,
  fetchStats,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
  deleteCompleted,
} from '../utils/api';
import toast from 'react-hot-toast';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    search: '',
    sort: 'newest',
    priority: '',
  });

  const loadTasks = useCallback(async (overrideFilters) => {
    setLoading(true);
    try {
      const params = overrideFilters || filters;
      const cleanParams = {};
      if (params.status && params.status !== 'all') cleanParams.status = params.status;
      if (params.search) cleanParams.search = params.search;
      if (params.sort && params.sort !== 'newest') cleanParams.sort = params.sort;
      if (params.priority) cleanParams.priority = params.priority;

      const res = await fetchTasks(cleanParams);
      setTasks(res.data.tasks);
    } catch (err) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const loadStats = useCallback(async () => {
    try {
      const res = await fetchStats();
      setStats(res.data.stats);
    } catch (err) {
      console.error('Failed to load stats');
    }
  }, []);

  const addTask = async (data) => {
    const res = await createTask(data);
    toast.success('Task created!');
    await Promise.all([loadTasks(), loadStats()]);
    return res.data.task;
  };

  const editTask = async (id, data) => {
    const res = await updateTask(id, data);
    toast.success('Task updated!');
    await Promise.all([loadTasks(), loadStats()]);
    return res.data.task;
  };

  const toggle = async (id) => {
    const res = await toggleTask(id);
    toast.success(res.data.message);
    setTasks((prev) =>
      prev.map((t) => (t._id === id ? res.data.task : t))
    );
    loadStats();
  };

  const remove = async (id) => {
    await deleteTask(id);
    toast.success('Task deleted');
    setTasks((prev) => prev.filter((t) => t._id !== id));
    loadStats();
  };

  const clearCompleted = async () => {
    const res = await deleteCompleted();
    toast.success(res.data.message);
    await Promise.all([loadTasks(), loadStats()]);
  };

  const updateFilters = (newFilters) => {
    const updated = { ...filters, ...newFilters };
    setFilters(updated);
    loadTasks(updated);
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        stats,
        loading,
        filters,
        loadTasks,
        loadStats,
        addTask,
        editTask,
        toggle,
        remove,
        clearCompleted,
        updateFilters,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
};
